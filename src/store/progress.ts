import type {
  EducationLevel,
  ProgressState,
  ProgressStats,
  ReadingFontSize,
  Track,
} from '../data/types';

const LEGACY_STORAGE_KEY = 'goschool_progress_v1';
const PREFS_STORAGE_KEY = 'goschool_prefs_v1';
const USER_CACHE_PREFIX = 'goschool_progress_user_';

const VALID_EDU: EducationLevel[] = ['', 'SD', 'SMP', 'SMA / SMK', 'Kuliah', 'Sudah Bekerja'];
const VALID_FONT_SIZES: ReadingFontSize[] = ['sm', 'md', 'lg'];

export interface BrowserPrefs {
  darkMode: boolean;
  soundEnabled: boolean;
  fontSize?: ReadingFontSize;
}

function todayKey(offsetDays = 0): string {
  const d = new Date();
  if (offsetDays !== 0) {
    d.setDate(d.getDate() + offsetDays);
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const BOSS_QUIZ_COUNT = 50;

export const INITIAL_PROGRESS: ProgressState = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessons: [],
  perfectLessons: [],
  bookmarkedLessons: [],
  wrongQuestionIds: [],
  completedProjects: [],
  projectSteps: {},
  notes: {},
  dailyXp: 0,
  dailyGoal: 30,
  dailyDate: todayKey(),
  dailyHistory: {},
  streakFreezes: 1,
  displayName: '',
  educationLevel: '',
  avatarUrl: '',
  bio: '',
  unlockedAchievements: [],
  soundEnabled: true,
  darkMode: false,
  activeTrackId: 'python',
  totalCorrect: 0,
  totalAnswered: 0,
  bossScores: {},
  flashcardMarks: {},
  lastLessonId: null,
};

export function createEmptyProgress(prefs?: Partial<BrowserPrefs>): ProgressState {
  return {
    ...INITIAL_PROGRESS,
    completedLessons: [],
    perfectLessons: [],
    bookmarkedLessons: [],
    wrongQuestionIds: [],
    completedProjects: [],
    projectSteps: {},
    notes: {},
    dailyHistory: {},
    unlockedAchievements: [],
    bossScores: {},
    flashcardMarks: {},
    lastLessonId: null,
    dailyDate: todayKey(),
    darkMode: prefs?.darkMode ?? false,
    soundEnabled: prefs?.soundEnabled ?? true,
  };
}

export function clearLegacyProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadPrefs(): BrowserPrefs {
  if (typeof window === 'undefined') return { darkMode: false, soundEnabled: true, fontSize: 'md' };
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { darkMode: false, soundEnabled: true, fontSize: 'md' };
    const parsed = JSON.parse(raw) as Partial<BrowserPrefs>;
    const fontSize = VALID_FONT_SIZES.includes(parsed.fontSize as ReadingFontSize)
      ? (parsed.fontSize as ReadingFontSize)
      : 'md';
    return {
      darkMode: Boolean(parsed.darkMode),
      soundEnabled: parsed.soundEnabled !== false,
      fontSize,
    };
  } catch {
    return { darkMode: false, soundEnabled: true, fontSize: 'md' };
  }
}

export function savePrefs(prefs: BrowserPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    const prev = loadPrefs();
    window.localStorage.setItem(
      PREFS_STORAGE_KEY,
      JSON.stringify({ ...prev, ...prefs }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function nonNegInt(value: unknown, fallback = 0): number {
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? Math.floor(num) : fallback;
}

export function normalizeProgress(
  parsed: Partial<ProgressState> | null | undefined,
  prefs?: Partial<BrowserPrefs>,
): ProgressState {
  const base = createEmptyProgress(prefs);
  if (!parsed || typeof parsed !== 'object') return base;
  const today = todayKey();
  const edu = VALID_EDU.includes(parsed.educationLevel as EducationLevel)
    ? (parsed.educationLevel as EducationLevel)
    : '';
  return {
    ...base,
    ...parsed,
    xp: nonNegInt(parsed.xp, 0),
    streak: nonNegInt(parsed.streak, 0),
    totalCorrect: nonNegInt(parsed.totalCorrect, 0),
    totalAnswered: nonNegInt(parsed.totalAnswered, 0),
    dailyXp: parsed.dailyDate === today ? nonNegInt(parsed.dailyXp, 0) : 0,
    dailyGoal:
      typeof parsed.dailyGoal === 'number' && Number.isFinite(parsed.dailyGoal) && parsed.dailyGoal >= 10
        ? Math.floor(parsed.dailyGoal)
        : 30,
    dailyDate: today,
    dailyHistory:
      parsed.dailyHistory && typeof parsed.dailyHistory === 'object' ? parsed.dailyHistory : {},
    completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    perfectLessons: Array.isArray(parsed.perfectLessons) ? parsed.perfectLessons : [],
    bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
    wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
    completedProjects: Array.isArray(parsed.completedProjects) ? parsed.completedProjects : [],
    projectSteps:
      parsed.projectSteps && typeof parsed.projectSteps === 'object' ? parsed.projectSteps : {},
    notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    streakFreezes: nonNegInt(parsed.streakFreezes, 1),
    displayName: typeof parsed.displayName === 'string' ? parsed.displayName : '',
    educationLevel: edu,
    avatarUrl: typeof parsed.avatarUrl === 'string' ? parsed.avatarUrl : '',
    bio: typeof parsed.bio === 'string' ? parsed.bio : '',
    unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
      ? parsed.unlockedAchievements
      : [],
    bossScores:
      parsed.bossScores && typeof parsed.bossScores === 'object' ? parsed.bossScores : {},
    flashcardMarks:
      parsed.flashcardMarks && typeof parsed.flashcardMarks === 'object'
        ? parsed.flashcardMarks
        : {},
    lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
    darkMode: prefs?.darkMode ?? Boolean(parsed.darkMode),
    soundEnabled: prefs?.soundEnabled ?? parsed.soundEnabled !== false,
  };
}

export function clearUserProgressCache(userId: string): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.removeItem(`${USER_CACHE_PREFIX}${userId}`);
  } catch {
    // Ignore storage errors
  }
}

export function loadUserProgress(userId: string, prefs?: Partial<BrowserPrefs>): ProgressState | null {
  if (typeof window === 'undefined' || !userId) return null;
  try {
    const raw = window.localStorage.getItem(`${USER_CACHE_PREFIX}${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return normalizeProgress(parsed, prefs);
  } catch {
    return null;
  }
}

export function saveUserProgress(userId: string, state: ProgressState): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.setItem(`${USER_CACHE_PREFIX}${userId}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeStreakUpdate(
  prevStreak: number,
  lastActive: string | null,
  prevFreezes: number,
): { streak: number; streakFreezes: number; usedFreeze: boolean } {
  const today = todayKey();
  if (lastActive === today) {
    return { streak: Math.max(1, prevStreak), streakFreezes: prevFreezes, usedFreeze: false };
  }
  if (!lastActive) {
    return { streak: 1, streakFreezes: prevFreezes, usedFreeze: false };
  }
  const last = new Date(lastActive + 'T00:00:00');
  const now = new Date(today + 'T00:00:00');
  const diffDays = Math.round((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { streak: prevStreak + 1, streakFreezes: prevFreezes, usedFreeze: false };
  }
  if (diffDays === 2 && prevFreezes > 0) {
    return { streak: prevStreak + 1, streakFreezes: prevFreezes - 1, usedFreeze: true };
  }
  return { streak: 1, streakFreezes: prevFreezes, usedFreeze: false };
}

export function getLevel(xp: number): number {
  return Math.floor(xp / 100) + 1;
}

export function isTrackPerfect(
  track: Track,
  completedLessons: string[],
  perfectLessons: string[],
): boolean {
  return (
    track.lessons.length > 0 &&
    track.lessons.every(
      (l) => completedLessons.includes(l.id) && perfectLessons.includes(l.id),
    )
  );
}

export function isTrackCertificateUnlocked(
  track: Track,
  completedLessons: string[],
  perfectLessons: string[],
  bossScores: Record<string, number> | undefined,
): boolean {
  return (
    isTrackPerfect(track, completedLessons, perfectLessons) &&
    (bossScores?.[track.id] ?? 0) >= BOSS_QUIZ_COUNT
  );
}

export function computeStats(state: ProgressState, tracks: Track[]): ProgressStats {
  const completedTracks = tracks.filter((t) =>
    isTrackCertificateUnlocked(
      t,
      state.completedLessons,
      state.perfectLessons ?? [],
      state.bossScores,
    ),
  ).length;
  const accuracy =
    state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 100;
  return {
    ...state,
    level: getLevel(state.xp),
    completedTracks,
    accuracy,
  };
}

export { todayKey };
