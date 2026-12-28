import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ACHIEVEMENTS, TRACKS } from './data';
import { MINI_PROJECTS } from './data/projects';
import type {
  EducationLevel,
  Lesson,
  ProgressState,
  ReadingFontSize,
  ToastItem,
  Track,
} from './data/types';
import {
  BOSS_QUIZ_COUNT,
  clearLegacyProgress,
  clearUserProgressCache,
  computeStats,
  computeStreakUpdate,
  createEmptyProgress,
  getLevel,
  isTrackCertificateUnlocked,
  isTrackPerfect,
  loadPrefs,
  loadUserProgress,
  normalizeProgress,
  savePrefs,
  saveUserProgress,
  todayKey,
} from './store/progress';
import { TopNav, type NavTab } from './components/TopNav';
import { DashboardHome } from './components/DashboardHome';
import { LanguageStrip } from './components/LanguageStrip';
import { DocsReader } from './components/DocsReader';
import { LearningPath } from './components/LearningPath';
import { TrackCatalog } from './components/TrackCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { AchievementsView } from './components/AchievementsView';
import { ProfileView } from './components/ProfileView';
import { CheatsheetView } from './components/CheatsheetView';
import { SearchModal } from './components/SearchModal';
import { FlashcardModal } from './components/FlashcardModal';
import { CertificateModal } from './components/CertificateModal';
import { VerifyCertModal } from './components/VerifyCertModal';
import { AboutPrivacyModal } from './components/AboutPrivacyModal';
import { AuthModal, type AuthModalMode, type AuthUserMeta } from './components/AuthModal';
import { CodeTypingDrill } from './components/CodeTypingDrill';
import { TimeAttackModal } from './components/TimeAttackModal';
import { FocusTimerWidget } from './components/FocusTimerWidget';
import { PlacementTestModal } from './components/PlacementTestModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { ChangelogModal } from './components/ChangelogModal';
import { FeedbackModal } from './components/FeedbackModal';
import type { RunnerSeed } from './components/LabView';
import type { RunnerLang } from './components/LiveRunnerTool';
const LabView = lazy(() => import('./components/LabView'));
import { ToastContainer } from './components/ToastContainer';
import { fetchCloudProgress, pushCloudProgress, supabase } from './lib/supabase';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function parseHashRoute(): {
  tab?: NavTab;
  trackId?: string;
  lessonId?: string;
  verifyCode?: string;
} {
  if (typeof window === 'undefined') return {};
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return {};
  if (raw.toLowerCase().startsWith('verify')) {
    const code = raw.split('/').slice(1).join('/').trim();
    return { verifyCode: decodeURIComponent(code) };
  }
  const [tab, trackId, lessonId] = raw.split('/');
  const validTabs: NavTab[] = [
    'home',
    'docs',
    'path',
    'catalog',
    'lab',
    'cheatsheet',
    'achievements',
    'profile',
  ];
  return {
    tab: validTabs.includes(tab as NavTab) ? (tab as NavTab) : undefined,
    trackId: trackId && TRACKS.some((t) => t.id === trackId) ? trackId : undefined,
    lessonId: lessonId || undefined,
  };
}

export function App() {
  const initialHash = useMemo(() => parseHashRoute(), []);

  // Guest / initial load ALWAYS starts clean at 0 progress (only browser prefs persist)
  const [progress, setProgress] = useState<ProgressState>(() => {
    clearLegacyProgress();
    const prefs = loadPrefs();
    const empty = createEmptyProgress(prefs);
    return initialHash.trackId ? { ...empty, activeTrackId: initialHash.trackId } : empty;
  });

  const [tab, setTab] = useState<NavTab>(initialHash.tab ?? 'home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [docsLessonId, setDocsLessonId] = useState<string | null>(initialHash.lessonId ?? null);
  const [fontSize, setFontSize] = useState<ReadingFontSize>(() => loadPrefs().fontSize ?? 'md');
  const [searchOpen, setSearchOpen] = useState(false);
  const [cheatsheetTrackId, setCheatsheetTrackId] = useState<string | null>(null);
  const [flashcardOpen, setFlashcardOpen] = useState(false);
  const [typingOpen, setTypingOpen] = useState(false);
  const [timeAttackOpen, setTimeAttackOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(() => initialHash.verifyCode !== undefined);
  const [verifyInitialCode, setVerifyInitialCode] = useState(initialHash.verifyCode ?? '');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('login');
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [certTrack, setCertTrack] = useState<Track | null>(null);
  const [runnerSeed, setRunnerSeed] = useState<RunnerSeed | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastCounter = useRef(0);

  useEffect(() => {
    const onOpenRunner = (e: Event) => {
      const detail = (e as CustomEvent<{ lang?: string; code?: string }>).detail;
      if (!detail || typeof detail.code !== 'string') return;
      setRunnerSeed({
        lang: (detail.lang || 'javascript') as RunnerLang,
        code: detail.code,
        nonce: Date.now(),
      });
      setTab('lab');
    };
    window.addEventListener('goschool:open-runner', onOpenRunner);
    return () => window.removeEventListener('goschool:open-runner', onOpenRunner);
  }, []);

  // Guard: prevents saving empty initial state over real cloud progress before fetch completes
  const cloudLoadedRef = useRef(false);

  const pushToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${++toastCounter.current}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Load isolated account state on login or start clean 0 on new registration
  const loadAccountProgress = useCallback(
    async (
      uid: string,
      email: string,
      meta?: AuthUserMeta,
      isNewAccount = false,
    ) => {
      cloudLoadedRef.current = false;
      setUserId(uid);
      setUserEmail(email);
      setSyncStatus('syncing');

      const prefs = loadPrefs();

      if (isNewAccount) {
        // Brand new registered account ALWAYS starts at 0 progress
        const freshState: ProgressState = {
          ...createEmptyProgress(prefs),
          displayName: meta?.fullName ?? '',
          educationLevel: meta?.educationLevel ?? '',
          activeTrackId: initialHash.trackId ?? 'python',
        };
        setProgress(freshState);
        saveUserProgress(uid, freshState);
        const ok = await pushCloudProgress(uid, freshState);
        cloudLoadedRef.current = true;
        setSyncStatus(ok ? 'synced' : 'error');
        return;
      }

      // Existing account login: fetch ONLY this account's cloud progress
      const cloud = await fetchCloudProgress(uid);
      if (cloud) {
        const nextState = normalizeProgress(
          {
            ...cloud,
            displayName: cloud.displayName || meta?.fullName || '',
            educationLevel: cloud.educationLevel || meta?.educationLevel || '',
          },
          prefs,
        );
        setProgress(nextState);
        saveUserProgress(uid, nextState);
        cloudLoadedRef.current = true;
        setSyncStatus('synced');
        return;
      }

      // Fallback to this user's own local cache if cloud row hasn't been created yet
      const cached = loadUserProgress(uid, prefs);
      const resolved: ProgressState = cached
        ? {
            ...cached,
            displayName: cached.displayName || meta?.fullName || '',
            educationLevel: cached.educationLevel || meta?.educationLevel || '',
          }
        : {
            ...createEmptyProgress(prefs),
            displayName: meta?.fullName ?? '',
            educationLevel: meta?.educationLevel ?? '',
          };

      setProgress(resolved);
      saveUserProgress(uid, resolved);
      const ok = await pushCloudProgress(uid, resolved);
      cloudLoadedRef.current = true;
      setSyncStatus(ok ? 'synced' : 'error');
    },
    [initialHash.trackId],
  );

  // Auto-login ONLY if a persisted Supabase session exists; new visitors stay at 0 & logged out.
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        const meta = user.user_metadata as
          | { full_name?: string; education_level?: EducationLevel }
          | undefined;
        loadAccountProgress(
          user.id,
          user.email ?? '',
          {
            fullName: meta?.full_name,
            educationLevel: meta?.education_level,
          },
          false,
        );
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMode('recovery');
        setAuthOpen(true);
        return;
      }
      if (!session?.user) {
        cloudLoadedRef.current = false;
        setUserId(null);
        setUserEmail(null);
        setSyncStatus('idle');
      } else if (session.user.email) {
        setUserEmail(session.user.email);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, [loadAccountProgress]);

  // Persist browser preferences (darkMode, soundEnabled, fontSize) separately from user progress
  useEffect(() => {
    savePrefs({
      darkMode: progress.darkMode,
      soundEnabled: progress.soundEnabled,
      fontSize,
    });
    document.documentElement.classList.toggle('dark', progress.darkMode);
  }, [progress.darkMode, progress.soundEnabled, fontSize]);

  // Save & auto-sync progress ONLY for the logged-in account after initial cloud load completes
  useEffect(() => {
    if (!userId || !supabase || !cloudLoadedRef.current) return;
    saveUserProgress(userId, progress);
    setSyncStatus('syncing');
    const timer = window.setTimeout(() => {
      pushCloudProgress(userId, progress).then((ok) => {
        setSyncStatus(ok ? 'synced' : 'error');
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [progress, userId]);

  // URL hash sync
  useEffect(() => {
    if (verifyOpen) return;
    const nextHash =
      tab === 'docs'
        ? `#docs/${progress.activeTrackId}${docsLessonId ? `/${docsLessonId}` : ''}`
        : tab === 'path'
          ? `#path/${progress.activeTrackId}`
          : `#${tab}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [tab, progress.activeTrackId, docsLessonId, verifyOpen]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      if (parsed.verifyCode !== undefined) {
        setVerifyInitialCode(parsed.verifyCode);
        setVerifyOpen(true);
        return;
      }
      if (parsed.tab) setTab(parsed.tab);
      if (parsed.trackId) {
        setProgress((p) => ({ ...p, activeTrackId: parsed.trackId! }));
      }
      if (parsed.lessonId) setDocsLessonId(parsed.lessonId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === '?' && !['INPUT','TEXTAREA','SELECT'].includes((e.target as HTMLElement)?.tagName ?? '')) {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeTrack = useMemo(
    () => TRACKS.find((t) => t.id === progress.activeTrackId) ?? TRACKS[0],
    [progress.activeTrackId],
  );

  const activeProject = useMemo(
    () => MINI_PROJECTS.find((p) => p.trackId === activeTrack.id),
    [activeTrack.id],
  );

  const questionTrackMap = useMemo(() => {
    const map: Record<string, string> = {};
    TRACKS.forEach((t) =>
      t.lessons.forEach((l) =>
        l.questions.forEach((q) => {
          map[q.id] = t.name;
        }),
      ),
    );
    return map;
  }, []);

  const stats = useMemo(() => computeStats(progress, TRACKS), [progress]);
  const totalLessons = useMemo(
    () => TRACKS.reduce((sum, t) => sum + t.lessons.length, 0),
    [],
  );

  // Detect newly unlocked general badges & trigger toast
  useEffect(() => {
    const newlyUnlocked = ACHIEVEMENTS.filter(
      (a) => a.condition(stats) && !progress.unlockedAchievements.includes(a.id),
    );
    if (newlyUnlocked.length > 0) {
      setProgress((p) => ({
        ...p,
        unlockedAchievements: [
          ...p.unlockedAchievements,
          ...newlyUnlocked.map((a) => a.id),
        ],
      }));
      newlyUnlocked.forEach((a) => {
        pushToast({
          title: `Lencana Terbuka: ${a.title}!`,
          message: a.description,
          tone: 'badge',
        });
      });
    }
  }, [stats, progress.unlockedAchievements, pushToast]);

  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handleSignOut = async () => {
    const prevUid = userId;
    cloudLoadedRef.current = false;
    if (supabase) {
      await supabase.auth.signOut();
    }
    if (prevUid) {
      clearUserProgressCache(prevUid);
    }
    setUserId(null);
    setUserEmail(null);
    setSyncStatus('idle');
    setActiveLesson(null);
    setDocsLessonId(null);
    // Reset screen cleanly to 0 progress when logged out (account data stays safe in Supabase!)
    setProgress(createEmptyProgress(loadPrefs()));
    if (tab === 'profile') setTab('docs');
    pushToast({
      title: 'Berhasil keluar akun',
      message: 'Progres akunmu tetap aman tersimpan di cloud.',
      tone: 'info',
    });
  };

  const handleSelectTrack = (trackId: string, nextTab?: NavTab) => {
    setProgress((p) => ({ ...p, activeTrackId: trackId }));
    setDocsLessonId(null);
    setActiveLesson(null);
    if (nextTab) setTab(nextTab);
  };

  const handleJumpToLesson = (trackId: string, lessonId: string) => {
    setProgress((p) => ({ ...p, activeTrackId: trackId, lastLessonId: lessonId }));
    setDocsLessonId(lessonId);
    setActiveLesson(null);
    setTab('docs');
  };

  const handleToggleSound = () => {
    setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
  };

  const handleToggleDarkMode = () => {
    setProgress((p) => ({ ...p, darkMode: !p.darkMode }));
  };

  const handleToggleBookmark = (lessonId: string) => {
    const exists = progress.bookmarkedLessons.includes(lessonId);
    setProgress((p) => ({
      ...p,
      bookmarkedLessons: exists
        ? p.bookmarkedLessons.filter((id) => id !== lessonId)
        : [...p.bookmarkedLessons, lessonId],
    }));
    pushToast({
      title: exists ? 'Bookmark dihapus' : 'Disimpan ke Bookmark!',
      tone: 'info',
    });
  };

  const handleToggleProject = (projectId: string) => {
    setProgress((p) => ({
      ...p,
      completedProjects: p.completedProjects.includes(projectId)
        ? p.completedProjects.filter((id) => id !== projectId)
        : [...p.completedProjects, projectId],
    }));
  };

  const handleToggleProjectStep = (projectId: string, stepIndex: number, totalSteps: number) => {
    setProgress((p) => {
      const current = p.projectSteps[projectId] ?? [];
      const nextSteps = current.includes(stepIndex)
        ? current.filter((i) => i !== stepIndex)
        : [...current, stepIndex];
      const allDone = nextSteps.length >= totalSteps;
      const nextProjects = allDone
        ? p.completedProjects.includes(projectId)
          ? p.completedProjects
          : [...p.completedProjects, projectId]
        : p.completedProjects.filter((id) => id !== projectId);
      return {
        ...p,
        projectSteps: { ...p.projectSteps, [projectId]: nextSteps },
        completedProjects: nextProjects,
      };
    });
  };

  const handleSaveNote = (lessonId: string, text: string) => {
    setProgress((p) => ({
      ...p,
      notes: { ...p.notes, [lessonId]: text },
    }));
  };

  const handleAnswer = (correct: boolean, questionId: string) => {
    setProgress((p) => {
      const nextWrong = correct
        ? p.wrongQuestionIds.filter((id) => id !== questionId)
        : p.wrongQuestionIds.includes(questionId)
          ? p.wrongQuestionIds
          : [...p.wrongQuestionIds, questionId];
      return {
        ...p,
        totalAnswered: p.totalAnswered + 1,
        totalCorrect: p.totalCorrect + (correct ? 1 : 0),
        wrongQuestionIds: nextWrong,
      };
    });
  };

  const awardBonusXp = useCallback(
    (earnedXp: number, reason: string) => {
      if (earnedXp <= 0) return;
      const today = todayKey();
      setProgress((p) => {
        const streakRes = computeStreakUpdate(p.streak, p.lastActiveDate, p.streakFreezes);
        return {
          ...p,
          xp: p.xp + earnedXp,
          dailyXp: (p.dailyDate === today ? p.dailyXp : 0) + earnedXp,
          dailyDate: today,
          dailyHistory: {
            ...p.dailyHistory,
            [today]: (p.dailyHistory[today] ?? 0) + earnedXp,
          },
          streak: streakRes.streak,
          streakFreezes: streakRes.streakFreezes,
          lastActiveDate: today,
        };
      });
      pushToast({ title: `+${earnedXp} XP didapat!`, message: reason, tone: 'xp' });
    },
    [pushToast],
  );

  const markLessonCompleted = (lesson: Lesson, earnedXp: number) => {
    const today = todayKey();
    const prevLevel = getLevel(progress.xp);
    const nextLevel = getLevel(progress.xp + earnedXp);
    const streakRes = computeStreakUpdate(
      progress.streak,
      progress.lastActiveDate,
      progress.streakFreezes,
    );

    const isSpecial =
      lesson.id === 'mistakes-review' ||
      lesson.id === 'daily-challenge' ||
      lesson.id.startsWith('boss-');

    setProgress((p) => ({
      ...p,
      xp: p.xp + earnedXp,
      dailyXp: (p.dailyDate === today ? p.dailyXp : 0) + earnedXp,
      dailyDate: today,
      dailyHistory: {
        ...p.dailyHistory,
        [today]: (p.dailyHistory[today] ?? 0) + earnedXp,
      },
      streak: streakRes.streak,
      streakFreezes: streakRes.streakFreezes,
      lastActiveDate: today,
      lastLessonId: isSpecial ? p.lastLessonId : lesson.id,
      completedLessons:
        isSpecial || p.completedLessons.includes(lesson.id)
          ? p.completedLessons
          : [...p.completedLessons, lesson.id],
    }));

    pushToast({ title: `+${earnedXp} XP didapat!`, message: lesson.title, tone: 'xp' });
    if (nextLevel > prevLevel) {
      pushToast({
        title: `Naik ke Level ${nextLevel}!`,
        message: 'Teruskan konsistensi belajarmu.',
        tone: 'level',
      });
    }
    if (streakRes.usedFreeze) {
      pushToast({
        title: 'Streak Freeze dipakai!',
        message: 'Streak harianmu berhasil diselamatkan.',
        tone: 'info',
      });
    }
  };

  const handleCompleteLesson = (correctCount: number) => {
    if (!activeLesson) return;
    const isBoss = activeLesson.id.startsWith('boss-');
    const isSpecial =
      isBoss ||
      activeLesson.id === 'mistakes-review' ||
      activeLesson.id === 'daily-challenge';
    const isPerfect =
      activeLesson.questions.length > 0 &&
      correctCount === activeLesson.questions.length;

    if (isBoss) {
      const trackKey = activeLesson.id.replace(/^boss-/, '');
      setProgress((p) => ({
        ...p,
        bossScores: {
          ...(p.bossScores ?? {}),
          [trackKey]: Math.max(p.bossScores?.[trackKey] ?? 0, correctCount),
        },
      }));
      if (correctCount < BOSS_QUIZ_COUNT) {
        pushToast({
          title: `Skor Ujian Akhir ${correctCount}/${BOSS_QUIZ_COUNT}`,
          message: `Wajib raih ${BOSS_QUIZ_COUNT}/${BOSS_QUIZ_COUNT} (100%) untuk membuka sertifikat.`,
          tone: 'warn',
        });
      }
    } else if (!isSpecial) {
      if (isPerfect) {
        setProgress((p) => ({
          ...p,
          perfectLessons: p.perfectLessons.includes(activeLesson.id)
            ? p.perfectLessons
            : [...p.perfectLessons, activeLesson.id],
        }));
      } else {
        pushToast({
          title: `Belum 100% (${correctCount}/${activeLesson.questions.length})`,
          message: 'Ulangi kuis sampai benar semua untuk syarat sertifikat.',
          tone: 'warn',
        });
      }
    }

    const isRepeat = progress.completedLessons.includes(activeLesson.id);
    const earnedXp =
      activeLesson.id === 'mistakes-review'
        ? Math.max(10, correctCount * 10)
        : activeLesson.id === 'daily-challenge'
          ? Math.max(15, correctCount * 9)
          : isBoss
            ? Math.max(80, correctCount * 10)
            : isRepeat
              ? Math.round(activeLesson.xp * 0.5)
              : activeLesson.xp;
    markLessonCompleted(activeLesson, earnedXp);
  };

  const handleOpenCertificate = (track: Track) => {
    const unlocked = isTrackCertificateUnlocked(
      track,
      progress.completedLessons,
      progress.perfectLessons ?? [],
      progress.bossScores,
    );
    if (!unlocked) {
      pushToast({
        title: 'Sertifikat masih terkunci',
        message: `Wajib 100% di seluruh ${track.lessons.length} kuis modul dan ${BOSS_QUIZ_COUNT}/${BOSS_QUIZ_COUNT} di Ujian Akhir.`,
        tone: 'warn',
      });
      return;
    }
    setCertTrack(track);
  };

  const handleMarkRead = (lesson: Lesson) => {
    if (progress.completedLessons.includes(lesson.id)) return;
    markLessonCompleted(lesson, Math.round(lesson.xp * 0.5));
  };

  const handleUpdateFlashcardMark = (cardId: string, mark: 'known' | 'review' | null) => {
    setProgress((p) => {
      const next = { ...(p.flashcardMarks ?? {}) };
      if (mark === null) {
        delete next[cardId];
      } else {
        next[cardId] = mark;
      }
      return { ...p, flashcardMarks: next };
    });
  };

  const handleStartDailyChallenge = () => {
    const trackPool = activeTrack.lessons.flatMap((l) => l.questions);
    const pool =
      trackPool.length >= 5
        ? trackPool
        : TRACKS.flatMap((t) => t.lessons.flatMap((l) => l.questions));
    const shuffled = shuffleArray(pool).slice(0, 5);
    if (shuffled.length === 0) return;

    const dailyLesson: Lesson = {
      id: 'daily-challenge',
      title: 'Tantangan Cepat 5 Soal',
      level: 'Menengah',
      xp: 45,
      durationMin: 3,
      summary: '5 soal acak cepat untuk menjaga streak harianmu tetap menyala.',
      cards: [],
      questions: shuffled,
    };
    setActiveLesson(dailyLesson);
  };

  const handleStartMistakesReview = () => {
    const allQuestions = TRACKS.flatMap((t) => t.lessons.flatMap((l) => l.questions));
    const missed = allQuestions
      .filter((q) => progress.wrongQuestionIds.includes(q.id))
      .slice(0, 10);
    if (missed.length === 0) return;

    const reviewLesson: Lesson = {
      id: 'mistakes-review',
      title: 'Ulasan Kesalahan',
      level: 'Menengah',
      xp: missed.length * 10,
      durationMin: Math.max(2, missed.length),
      summary: 'Latih kembali soal yang sebelumnya keliru untuk memperkuat pemahamanmu.',
      cards: [],
      questions: missed,
    };
    setActiveLesson(reviewLesson);
  };

  const handleStartBossQuiz = () => {
    const allTrackPerfect = isTrackPerfect(
      activeTrack,
      progress.completedLessons,
      progress.perfectLessons ?? [],
    );
    if (!allTrackPerfect) {
      pushToast({
        title: 'Ujian Akhir masih terkunci',
        message: `Wajib selesaikan seluruh ${activeTrack.lessons.length} kuis ${activeTrack.name} dengan skor 100% terlebih dahulu.`,
        tone: 'warn',
      });
      return;
    }

    const rawPool = activeTrack.lessons.flatMap((l) => l.questions);
    const seenBossPrompts = new Set<string>();
    const pool = rawPool.filter((q) => {
      const key = q.prompt.trim().toLowerCase();
      if (seenBossPrompts.has(key)) return false;
      seenBossPrompts.add(key);
      return true;
    });
    const shuffled = shuffleArray(pool).slice(0, BOSS_QUIZ_COUNT);
    if (shuffled.length === 0) return;
    const bossLesson: Lesson = {
      id: `boss-${activeTrack.id}`,
      title: `Ujian Akhir ${activeTrack.name}`,
      level: 'Mahir',
      xp: 500,
      durationMin: 25,
      summary: `Campuran ${BOSS_QUIZ_COUNT} soal acak lintas bab di jalur ${activeTrack.name}. Wajib skor ${BOSS_QUIZ_COUNT}/${BOSS_QUIZ_COUNT} untuk membuka sertifikat.`,
      cards: [],
      questions: shuffled,
    };
    setActiveLesson(bossLesson);
  };

  const lastVisited = useMemo(() => {
    if (!progress.lastLessonId) return null;
    for (const t of TRACKS) {
      const l = t.lessons.find((item) => item.id === progress.lastLessonId);
      if (l) {
        const done = t.lessons.filter((item) => progress.completedLessons.includes(item.id)).length;
        const pct = t.lessons.length > 0 ? Math.round((done / t.lessons.length) * 100) : 0;
        return {
          trackId: t.id,
          trackName: t.name,
          trackAccent: t.accent,
          lessonId: l.id,
          lessonTitle: l.title,
          pct,
        };
      }
    }
    return null;
  }, [progress.lastLessonId, progress.completedLessons]);

  const handleResetProgress = () => {
    setProgress((p) => ({
      ...createEmptyProgress({ darkMode: p.darkMode, soundEnabled: p.soundEnabled }),
      displayName: p.displayName,
      educationLevel: p.educationLevel,
      avatarUrl: p.avatarUrl,
      bio: p.bio,
      activeTrackId: p.activeTrackId,
    }));
    setActiveLesson(null);
    setDocsLessonId(null);
    pushToast({ title: 'Progres belajar telah direset', tone: 'warn' });
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-slate-900">
      <TopNav
        activeTab={tab}
        onChangeTab={(next) => {
          setActiveLesson(null);
          setTab(next);
        }}
        streak={progress.streak}
        xp={progress.xp}
        totalTracks={TRACKS.length}
        totalLessons={totalLessons}
        soundEnabled={progress.soundEnabled}
        darkMode={progress.darkMode}
        userEmail={userEmail}
        syncStatus={syncStatus}
        displayName={progress.displayName}
        avatarUrl={progress.avatarUrl}
        onToggleSound={handleToggleSound}
        onToggleDarkMode={handleToggleDarkMode}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenVerifyCert={() => {
          setVerifyInitialCode('');
          setVerifyOpen(true);
        }}
        onOpenAuth={handleOpenAuth}
        onSignOut={handleSignOut}
      />

      {!activeLesson && (tab === 'docs' || tab === 'path') && (
        <LanguageStrip
          tracks={TRACKS}
          activeTrackId={activeTrack.id}
          onSelectTrack={(id) => handleSelectTrack(id)}
        />
      )}

      {activeLesson ? (() => {
        const currentIdx = activeTrack.lessons.findIndex((l) => l.id === activeLesson.id);
        const nextLesson =
          currentIdx >= 0 && currentIdx < activeTrack.lessons.length - 1
            ? activeTrack.lessons[currentIdx + 1]
            : null;
        return (
          <LessonPlayer
            key={activeLesson.id}
            track={activeTrack}
            lesson={activeLesson}
            soundEnabled={progress.soundEnabled}
            isRepeat={progress.completedLessons.includes(activeLesson.id)}
            nextLessonTitle={nextLesson?.title}
            questionTrackMap={questionTrackMap}
            onAnswer={handleAnswer}
            onComplete={handleCompleteLesson}
            onNextLesson={
              nextLesson
                ? () => {
                    setDocsLessonId(nextLesson.id);
                    setActiveLesson(nextLesson);
                  }
                : undefined
            }
            onExit={() => setActiveLesson(null)}
          />
        );
      })() : tab === 'home' ? (
        <DashboardHome
          tracks={TRACKS}
          activeTrack={activeTrack}
          progress={progress}
          stats={stats}
          userEmail={userEmail}
          onSelectTrack={(id) => handleSelectTrack(id)}
          onContinueLesson={handleJumpToLesson}
          onOpenPath={() => setTab('path')}
          onOpenCatalog={() => setTab('catalog')}
          onOpenCheatsheet={() => {
            setCheatsheetTrackId(activeTrack.id);
            setTab('cheatsheet');
          }}
          onOpenAchievements={() => setTab('achievements')}
          onOpenFlashcards={() => setFlashcardOpen(true)}
          onOpenTypingDrill={() => setTypingOpen(true)}
          onOpenTimeAttack={() => setTimeAttackOpen(true)}
          onOpenPlacementTest={() => setPlacementOpen(true)}
          onOpenVerifyCert={() => {
            setVerifyInitialCode('');
            setVerifyOpen(true);
          }}
          onOpenAuth={handleOpenAuth}
          onStartDailyChallenge={handleStartDailyChallenge}
          onStartMistakesReview={handleStartMistakesReview}
        />
      ) : tab === 'profile' ? (
        <ProfileView
          stats={stats}
          userId={userId}
          userEmail={userEmail}
          syncStatus={syncStatus}
          totalTracks={TRACKS.length}
          onUpdateProfile={(patch) => setProgress((p) => ({ ...p, ...patch }))}
          onOpenAuth={handleOpenAuth}
          onSignOut={handleSignOut}
          onGoToAchievements={() => setTab('achievements')}
          onImportProgress={(raw) => setProgress((p) => normalizeProgress(raw, { darkMode: p.darkMode, soundEnabled: p.soundEnabled }))}
          onToast={(title, message, tone = 'info') => pushToast({ title, message, tone })}
        />
      ) : tab === 'catalog' ? (
        <TrackCatalog
          tracks={TRACKS}
          completedLessons={progress.completedLessons}
          perfectLessons={progress.perfectLessons ?? []}
          bossScores={progress.bossScores}
          activeTrackId={activeTrack.id}
          onSelectTrack={(id) => handleSelectTrack(id, 'docs')}
          onOpenCertificate={handleOpenCertificate}
        />
      ) : tab === 'lab' ? (
        <Suspense fallback={<div className="p-10 text-center text-sm font-bold text-slate-500">Memuat Lab...</div>}>
          <LabView
            tracks={TRACKS}
            activeTrackId={activeTrack.id}
            onAwardXp={awardBonusXp}
            onOpenTypingDrill={() => setTypingOpen(true)}
            onOpenTimeAttack={() => setTimeAttackOpen(true)}
            onOpenPlacementTest={() => setPlacementOpen(true)}
            externalRunnerSeed={runnerSeed}
          />
        </Suspense>
      ) : tab === 'cheatsheet' ? (
        <CheatsheetView
          soundEnabled={progress.soundEnabled}
          initialTrackId={cheatsheetTrackId}
        />
      ) : tab === 'achievements' ? (
        <AchievementsView
          achievements={ACHIEVEMENTS}
          stats={stats}
          tracks={TRACKS}
          bookmarkedLessons={progress.bookmarkedLessons}
          completedProjectsCount={progress.completedProjects.length}
          totalProjects={MINI_PROJECTS.length}
          wrongCount={progress.wrongQuestionIds.length}
          totalTracks={TRACKS.length}
          totalLessons={totalLessons}
          userEmail={userEmail}
          onResetProgress={handleResetProgress}
          onJumpToLesson={handleJumpToLesson}
          onStartMistakesReview={handleStartMistakesReview}
          onOpenCertificate={handleOpenCertificate}
          onOpenTrack={(id) => handleSelectTrack(id, 'path')}
          onOpenAuth={handleOpenAuth}
        />
      ) : tab === 'path' ? (
        <LearningPath
          track={activeTrack}
          tracks={TRACKS}
          completedLessons={progress.completedLessons}
          perfectLessons={progress.perfectLessons ?? []}
          bookmarkedLessons={progress.bookmarkedLessons}
          bossScores={progress.bossScores}
          wrongCount={progress.wrongQuestionIds.length}
          dailyXp={progress.dailyXp}
          dailyGoal={progress.dailyGoal}
          level={stats.level}
          onStartLesson={(lesson) => setActiveLesson(lesson)}
          onReadLesson={(lesson) => {
            setDocsLessonId(lesson.id);
            setTab('docs');
          }}
          onSwitchTrack={(id) => handleSelectTrack(id)}
          onOpenCatalog={() => setTab('catalog')}
          onStartMistakesReview={handleStartMistakesReview}
          onStartBossQuiz={handleStartBossQuiz}
          onStartDailyChallenge={handleStartDailyChallenge}
          onOpenFlashcards={() => setFlashcardOpen(true)}
          onOpenCertificate={() => handleOpenCertificate(activeTrack)}
        />
      ) : (
        <DocsReader
          track={activeTrack}
          lessonId={docsLessonId}
          completedLessons={progress.completedLessons}
          bookmarkedLessons={progress.bookmarkedLessons}
          completedProjects={progress.completedProjects}
          projectSteps={progress.projectSteps}
          notes={progress.notes}
          project={activeProject}
          soundEnabled={progress.soundEnabled}
          fontSize={fontSize}
          onChangeFontSize={setFontSize}
          lastVisited={lastVisited}
          onOpenLastVisited={() => {
            if (!lastVisited) return;
            handleJumpToLesson(lastVisited.trackId, lastVisited.lessonId);
          }}
          userEmail={userEmail}
          onOpenAuth={handleOpenAuth}
          onSelectLesson={(nextId) => {
            setDocsLessonId(nextId);
            setProgress((p) => ({ ...p, lastLessonId: nextId }));
          }}
          onStartQuiz={(lesson) => {
            setProgress((p) => ({ ...p, lastLessonId: lesson.id }));
            setActiveLesson(lesson);
          }}
          onMarkRead={handleMarkRead}
          onToggleBookmark={handleToggleBookmark}
          onToggleProject={handleToggleProject}
          onToggleProjectStep={handleToggleProjectStep}
          onSaveNote={handleSaveNote}
          onQuickAnswer={handleAnswer}
          onOpenFlashcards={() => setFlashcardOpen(true)}
        />
      )}

      {!activeLesson && (
        <footer className="mt-10 border-t border-slate-200/80 bg-white/80 pb-24 pt-5 lg:pb-5">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 text-xs font-semibold text-slate-500 sm:px-6">
            <span>© {new Date().getFullYear()} GoSchool • {TRACKS.length} Jalur • {totalLessons} Modul</span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setVerifyInitialCode('');
                  setVerifyOpen(true);
                }}
                className="font-bold text-teal-700 transition hover:underline"
              >
                Cek Sertifikat
              </button>
              <button
                type="button"
                onClick={() => setChangelogOpen(true)}
                className="font-bold text-teal-700 transition hover:underline"
              >
                Yang Baru (v1.3)
              </button>
              <button
                type="button"
                onClick={() => setShortcutsOpen(true)}
                className="font-bold text-slate-600 transition hover:text-teal-700 hover:underline"
              >
                Pintasan (?)
              </button>
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="font-bold text-rose-600 transition hover:underline"
              >
                Lapor Soal
              </button>
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="font-bold text-slate-700 transition hover:text-teal-700 hover:underline"
              >
                Tentang &amp; Privasi
              </button>
            </div>
          </div>
        </footer>
      )}

      <SearchModal
        open={searchOpen}
        tracks={TRACKS}
        onClose={() => setSearchOpen(false)}
        onJumpToLesson={handleJumpToLesson}
        onOpenCheatsheet={(trackId) => {
          setCheatsheetTrackId(trackId ?? null);
          setTab('cheatsheet');
        }}
      />

      <FlashcardModal
        open={flashcardOpen}
        track={activeTrack}
        soundEnabled={progress.soundEnabled}
        isLoggedIn={Boolean(userId)}
        savedMarks={progress.flashcardMarks}
        onUpdateMark={handleUpdateFlashcardMark}
        onClose={() => setFlashcardOpen(false)}
      />

      <CertificateModal
        track={certTrack}
        displayName={progress.displayName}
        userId={userId}
        onGoToProfile={() => {
          setCertTrack(null);
          setTab('profile');
        }}
        onClose={() => setCertTrack(null)}
      />

      <VerifyCertModal
        open={verifyOpen}
        tracks={TRACKS}
        initialCode={verifyInitialCode}
        onClose={() => {
          setVerifyOpen(false);
          if (window.location.hash.toLowerCase().startsWith('#verify')) {
            window.history.replaceState(null, '', `#${tab}`);
          }
        }}
      />

      <AboutPrivacyModal open={aboutOpen} onClose={() => setAboutOpen(false)} />

      <AuthModal
        open={authOpen}
        initialMode={authMode}
        userEmail={userEmail}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={(uid, email, meta, isNewAccount) => {
          loadAccountProgress(uid, email, meta, isNewAccount);
          pushToast({
            title: isNewAccount ? 'Akun baru siap digunakan!' : 'Berhasil masuk kembali!',
            message: isNewAccount
              ? 'Semua progres dimulai dari 0 dan tersimpan otomatis di cloud.'
              : 'Progres akunmu berhasil dimuat dari cloud.',
            tone: 'xp',
          });
        }}
      />

      <CodeTypingDrill
        open={typingOpen}
        track={activeTrack}
        tracks={TRACKS}
        onClose={() => setTypingOpen(false)}
        onAwardXp={awardBonusXp}
      />

      <TimeAttackModal
        open={timeAttackOpen}
        track={activeTrack}
        tracks={TRACKS}
        onClose={() => setTimeAttackOpen(false)}
        onAwardXp={awardBonusXp}
      />

      <PlacementTestModal
        open={placementOpen}
        onClose={() => setPlacementOpen(false)}
        onSelectTrack={(id) => handleSelectTrack(id, 'docs')}
      />

      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <ChangelogModal open={changelogOpen} onClose={() => setChangelogOpen(false)} />
      <FeedbackModal
        open={feedbackOpen}
        tracks={TRACKS}
        activeTrackId={activeTrack.id}
        onClose={() => setFeedbackOpen(false)}
      />

      <FocusTimerWidget
        soundEnabled={progress.soundEnabled}
        onCompleteFocus={() => awardBonusXp(10, '1 sesi Fokus Pomodoro selesai!')}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
