import { useMemo } from 'react';
import {
 ArrowRight,
 Award,
 BookMarked,
 BookOpen,
 Compass,
 Database,
 Flame,
 Globe,
 Keyboard,
 Layers,
 LogIn,
 NotebookPen,
 Play,
 RotateCcw,
 Server,
 ShieldCheck,
 Smartphone,
 Timer,
 Trophy,
} from 'lucide-react';
import type { Lesson, ProgressState, ProgressStats, Track } from '../data/types';

interface DashboardHomeProps {
 tracks: Track[];
 activeTrack: Track;
 progress: ProgressState;
 stats: ProgressStats;
 userEmail: string | null;
 onSelectTrack: (trackId: string) => void;
 onContinueLesson: (trackId: string, lessonId: string) => void;
 onOpenPath: () => void;
 onOpenCatalog: () => void;
 onOpenCheatsheet: () => void;
 onOpenAchievements: () => void;
 onOpenFlashcards: () => void;
 onOpenTypingDrill: () => void;
 onOpenTimeAttack: () => void;
 onOpenPlacementTest?: () => void;
 onOpenVerifyCert: () => void;
 onOpenAuth: (mode?: 'login' | 'register') => void;
 onStartDailyChallenge: () => void;
 onStartMistakesReview: () => void;
}

const FEATURED_IDS = ['python', 'javascript', 'typescript', 'go', 'sql', 'html', 'css', 'rust'];
const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const ROADMAPS = [
 {
  id: 'frontend',
  title: 'Web Frontend',
  desc: 'Bangun tampilan web interaktif dari nol.',
  trackIds: ['html', 'css', 'javascript', 'react'],
  icon: Globe,
  accentClass: 'bg-teal-50 text-teal-600',
 },
 {
  id: 'backend',
  title: 'Backend',
  desc: 'Kelola server, API, dan logika aplikasi.',
  trackIds: ['nodejs', 'php', 'python', 'go'],
  icon: Server,
  accentClass: 'bg-sky-50 text-sky-600',
 },
 {
  id: 'mobile',
  title: 'Mobile',
  desc: 'Buat aplikasi Android dan iOS modern.',
  trackIds: ['dart', 'flutter', 'kotlin', 'swift'],
  icon: Smartphone,
  accentClass: 'bg-violet-50 text-violet-600',
 },
 {
  id: 'data-infra',
  title: 'Database & DevOps',
  desc: 'Atur basis data, Git, dan deployment.',
  trackIds: ['sql', 'mongodb', 'git', 'docker'],
  icon: Database,
  accentClass: 'bg-amber-50 text-amber-600',
 },
] as const;

function toDateKey(d: Date): string {
 const y = d.getFullYear();
 const m = String(d.getMonth() + 1).padStart(2, '0');
 const day = String(d.getDate()).padStart(2, '0');
 return `${y}-${m}-${day}`;
}

export function DashboardHome({
 tracks,
 activeTrack,
 progress,
 stats,
 userEmail,
 onSelectTrack,
 onContinueLesson,
 onOpenPath,
 onOpenCatalog,
 onOpenCheatsheet,
 onOpenAchievements,
 onOpenFlashcards,
 onOpenTypingDrill,
 onOpenTimeAttack,
 onOpenPlacementTest,
 onOpenVerifyCert,
 onOpenAuth,
 onStartDailyChallenge,
 onStartMistakesReview,
}: DashboardHomeProps) {
 const { targetTrack, targetLesson, doneCount, pct } = useMemo(() => {
 let foundTrack = activeTrack;
 let foundLesson: Lesson | undefined;

 if (progress.lastLessonId) {
 for (const t of tracks) {
 const l = t.lessons.find((item) => item.id === progress.lastLessonId);
 if (l) {
 foundTrack = t;
 foundLesson = l;
 break;
 }
 }
 }
 if (!foundLesson) {
 foundLesson =
 foundTrack.lessons.find((l) => !progress.completedLessons.includes(l.id)) ??
 foundTrack.lessons[0];
 }

 const done = foundTrack.lessons.filter((l) =>
 progress.completedLessons.includes(l.id),
 ).length;
 const ratio = foundTrack.lessons.length > 0 ? Math.round((done / foundTrack.lessons.length) * 100) : 0;
 return { targetTrack: foundTrack, targetLesson: foundLesson, doneCount: done, pct: ratio };
 }, [activeTrack, progress.completedLessons, progress.lastLessonId, tracks]);

 const previewCode = useMemo(() => {
 if (!targetLesson) return '';
 const cardWithCode = targetLesson.cards.find((c) => c.code?.trim());
 if (!cardWithCode?.code) return '';
 return cardWithCode.code.split('\n').slice(0, 4).join('\n');
 }, [targetLesson]);

 const featuredTracks = useMemo(() => {
 const picked = FEATURED_IDS.map((id) => tracks.find((t) => t.id === id)).filter(
 (t): t is Track => Boolean(t),
 );
 return picked.length >= 6 ? picked : tracks.slice(0, 8);
 }, [tracks]);

 const latestNote = useMemo(() => {
 const entries = Object.entries(progress.notes).filter(([, text]) => text.trim().length > 0);
 if (entries.length === 0) return null;
 const [lessonId, text] = entries[entries.length - 1];
 for (const t of tracks) {
 const l = t.lessons.find((item) => item.id === lessonId);
 if (l) {
 return { trackName: t.name, trackAccent: t.accent, title: l.title, text: text.trim() };
 }
 }
 return null;
 }, [progress.notes, tracks]);

 const last7Days = useMemo(() => {
 const result: { label: string; xp: number; isToday: boolean }[] = [];
 const now = new Date();
 for (let i = 6; i >= 0; i--) {
 const d = new Date(now);
 d.setDate(now.getDate() - i);
 const key = toDateKey(d);
 result.push({
 label: DAY_LABELS[d.getDay()],
 xp: progress.dailyHistory[key] ?? 0,
 isToday: i === 0,
 });
 }
 return result;
 }, [progress.dailyHistory]);

 const maxDayXp = Math.max(10, ...last7Days.map((d) => d.xp));
 const weeklyXp = last7Days.reduce((sum, d) => sum + d.xp, 0);

 const dailyRatio = Math.min(1, progress.dailyGoal > 0 ? progress.dailyXp / progress.dailyGoal : 0);
 const dailyPct = Math.round(dailyRatio * 100);
 const remainingXp = Math.max(0, progress.dailyGoal - progress.dailyXp);
 const ringRadius = 40;
 const ringCircumference = 2 * Math.PI * ringRadius;
 const ringOffset = ringCircumference * (1 - dailyRatio);

 const firstName = (progress.displayName.trim() || userEmail?.split('@')[0] || '').split(/\s+/)[0];

 return (
 <main className="mx-auto max-w-[1360px] px-4 pb-24 pt-5 sm:px-6 sm:pt-7 lg:pb-10">
 {/* Compact greeting line */}
 <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
 <div>
 <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
 {firstName ? `Halo, ${firstName}` : 'Beranda Belajar'}
 </h1>
 <p className="mt-0.5 text-sm font-medium text-slate-500">
 {stats.completedLessons.length}/
 {tracks.reduce((sum, t) => sum + t.lessons.length, 0)} modul selesai dari{' '}
 {tracks.length} jalur bahasa.
 </p>
 </div>
 {!userEmail && (
 <button
 type="button"
 onClick={() => onOpenAuth('register')}
 className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-bold text-teal-800 transition hover:bg-teal-100"
 >
 <LogIn className="h-3.5 w-3.5" />
 Simpan progres ke akun
 </button>
 )}
 </div>

 {stats.completedLessons.length === 0 && onOpenPlacementTest && (
 <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-3">
 <div className="flex items-center gap-2.5">
 <Compass className="h-5 w-5 shrink-0 text-teal-600" />
 <div className="text-xs font-bold text-teal-900">
 Baru mulai belajar? Ikuti <strong>Tes Penempatan 1 menit</strong> agar sistem merekomendasikan jalur awal yang paling pas.
 </div>
 </div>
 <button
 type="button"
 onClick={onOpenPlacementTest}
 className="rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-black text-white transition hover:bg-teal-700"
 >
 Mulai Tes
 </button>
 </div>
 )}

 {/* Bento Grid */}
 <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
 {/* 1. Hero: Lanjutkan Terakhir */}
 <section className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-8">
 <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
 <div className="min-w-0 flex-1">
 <div className="flex flex-wrap items-center gap-2">
 <span
 className="inline-flex h-8 w-8 items-center justify-center rounded-xl border bg-white p-1 shadow-sm"
 style={{ borderColor: `${targetTrack.accent}33`, backgroundColor: `${targetTrack.accent}0D` }}
 >
 <img
 src={`/track-icons/${targetTrack.id}.svg`}
 alt={`Logo ${targetTrack.name}`}
 className="h-5 w-5 object-contain"
 />
 </span>
 <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
 Lanjutkan terakhir • {targetTrack.name}
 </span>
 </div>

 <h2 className="mt-3 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
 {targetLesson?.title ?? `Tutorial ${targetTrack.name}`}
 </h2>
 {targetLesson && (
 <p className="mt-1.5 line-clamp-2 max-w-xl text-sm font-medium leading-relaxed text-slate-600">
 {targetLesson.summary}
 </p>
 )}

 <div className="mt-5">
 <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-600">
 <span>Progres {targetTrack.name}</span>
 <span>
 {pct}% ({doneCount}/{targetTrack.lessons.length} modul)
 </span>
 </div>
 <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
 <div
 className="h-full rounded-full transition-all duration-300"
 style={{ width: `${pct}%`, backgroundColor: targetTrack.accent }}
 />
 </div>
 </div>
 </div>

 {previewCode && (
 <div className="hidden w-64 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 p-3.5 text-left xl:block">
 <div className="mb-2 flex items-center gap-1.5">
 <span className="h-2 w-2 rounded-full bg-rose-400" />
 <span className="h-2 w-2 rounded-full bg-amber-400" />
 <span className="h-2 w-2 rounded-full bg-emerald-400" />
 <span className="ml-auto text-[10px] font-semibold text-slate-400">
 {targetTrack.id}
 </span>
 </div>
 <pre className="overflow-hidden whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-teal-200">
 {previewCode}
 </pre>
 </div>
 )}
 </div>

 <div className="mt-6 flex flex-wrap items-center gap-2.5">
 {targetLesson && (
 <button
 type="button"
 onClick={() => onContinueLesson(targetTrack.id, targetLesson.id)}
 className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700"
 >
 <Play className="h-4 w-4 fill-white" />
 Lanjutkan Belajar
 </button>
 )}
 <button
 type="button"
 onClick={onOpenPath}
 className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
 >
 Peta Belajar
 <ArrowRight className="h-4 w-4" />
 </button>
 </div>
 </section>

 {/* 2. Aktivitas Hari Ini */}
 <section className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-4">
 <div className="flex items-center justify-between">
 <h2 className="text-sm font-black text-slate-900">Aktivitas Hari Ini</h2>
 <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
 <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
 {progress.streak} hari
 </span>
 </div>

 <div className="my-5 flex items-center gap-5">
 <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
 <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
 <circle
 cx="50"
 cy="50"
 r={ringRadius}
 fill="none"
 stroke="#E2E8F0"
 strokeWidth="10"
 />
 <circle
 cx="50"
 cy="50"
 r={ringRadius}
 fill="none"
 stroke="#0D9488"
 strokeWidth="10"
 strokeLinecap="round"
 strokeDasharray={ringCircumference}
 strokeDashoffset={ringOffset}
 className="transition-all duration-500"
 />
 </svg>
 <span className="absolute text-lg font-black text-slate-900">{dailyPct}%</span>
 </div>

 <div className="min-w-0">
 <div className="text-2xl font-black tracking-tight text-slate-900">
 {progress.dailyXp}
 <span className="text-sm font-bold text-slate-400"> / {progress.dailyGoal} XP</span>
 </div>
 <p className="mt-1 text-xs font-semibold text-slate-500">
 {remainingXp > 0
 ? `Kurang ${remainingXp} XP untuk target harian.`
 : 'Target harian tercapai.'}
 </p>
 <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700">
 <Trophy className="h-3 w-3 text-teal-600" />
 Level {stats.level} • {progress.xp} XP total
 </div>
 </div>
 </div>
 </section>

 {/* 3. Jalur Bahasa */}
 <section className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-5">
 <div>
 <div className="flex items-center justify-between">
 <h2 className="text-sm font-black text-slate-900">Jalur Bahasa ({tracks.length})</h2>
 <BookOpen className="h-4 w-4 text-slate-400" />
 </div>
 <div className="mt-4 flex flex-wrap gap-2">
 {featuredTracks.map((t) => {
 const isActive = t.id === activeTrack.id;
 return (
 <button
 key={t.id}
 type="button"
 onClick={() => onSelectTrack(t.id)}
 className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
 isActive
 ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
 : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
 }`}
 >
 <span
 className="h-2 w-2 rounded-full"
 style={{ backgroundColor: isActive ? '#FFFFFF' : t.accent }}
 />
 {t.name}
 </button>
 );
 })}
 </div>
 </div>

 <button
 type="button"
 onClick={onOpenCatalog}
 className="mt-5 inline-flex items-center gap-1 self-start text-xs font-extrabold text-teal-700 transition hover:text-teal-800 hover:underline"
 >
 Lihat semua {tracks.length} jalur
 <ArrowRight className="h-3.5 w-3.5" />
 </button>
 </section>

 {/* 4. Tantangan Cepat 5 Soal */}
 <section className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-4">
 <div>
 <div className="flex items-center justify-between">
 <h2 className="text-sm font-black text-slate-900">Tantangan Cepat</h2>
 <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
 <Timer className="h-4 w-4" />
 </span>
 </div>
 <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
 5 soal acak dari jalur <strong>{activeTrack.name}</strong> untuk menjaga streak harian.
 </p>
 <div className="mt-3 inline-flex items-center rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
 Estimasi 3 menit • +15 hingga 45 XP
 </div>
 </div>

 <div className="mt-5 flex flex-wrap gap-2">
 <button
 type="button"
 onClick={onStartDailyChallenge}
 className="flex-1 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-teal-700"
 >
 Mulai 5 Soal
 </button>
 {progress.wrongQuestionIds.length > 0 && (
 <button
 type="button"
 onClick={onStartMistakesReview}
 className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
 >
 <RotateCcw className="h-3.5 w-3.5" />
 Ulas ({progress.wrongQuestionIds.length})
 </button>
 )}
 </div>
 </section>

 {/* 5. Catatan Saya */}
 <section className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-3">
 <div>
 <div className="flex items-center justify-between">
 <h2 className="text-sm font-black text-slate-900">Catatan Saya</h2>
 <NotebookPen className="h-4 w-4 text-slate-400" />
 </div>

 {latestNote ? (
 <div className="mt-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
 <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-500">
 <span
 className="h-2 w-2 rounded-full"
 style={{ backgroundColor: latestNote.trackAccent }}
 />
 {latestNote.trackName}
 </div>
 <div className="mt-1 truncate text-xs font-bold text-slate-800">
 {latestNote.title}
 </div>
 <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-600">
 {latestNote.text}
 </p>
 </div>
 ) : (
 <p className="mt-3 text-xs font-medium leading-relaxed text-slate-500">
 Belum ada catatan. Tulis rangkuman di kolom Catatan Pribadi saat membaca materi.
 </p>
 )}
 </div>

 <button
 type="button"
 onClick={onOpenAchievements}
 className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
 >
 Buka Semua Catatan
 </button>
 </section>

 {/* 6. Aktivitas 7 Hari */}
 <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-7">
 <div className="flex items-center justify-between gap-2">
 <div>
 <h2 className="text-sm font-black text-slate-900">Aktivitas 7 Hari Terakhir</h2>
 <p className="text-xs font-medium text-slate-500">
 {weeklyXp > 0
 ? `Total ${weeklyXp} XP dalam seminggu terakhir`
 : 'Selesaikan 1 kuis untuk mulai mencatat progres mingguan'}
 </p>
 </div>
 <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
 {progress.totalAnswered > 0 ? `Akurasi ${stats.accuracy}%` : 'Akurasi —'}
 </span>
 </div>

 <div className="mt-5 grid grid-cols-7 items-end gap-2 border-b border-dashed border-slate-200 pb-2 sm:gap-3">
 {last7Days.map((d, idx) => {
 const barPct = d.xp > 0 ? Math.max(14, Math.round((d.xp / maxDayXp) * 100)) : 8;
 return (
 <div key={`${d.label}-${idx}`} className="flex flex-col items-center gap-2">
 <div className="flex h-20 w-full items-end justify-center">
 <div
 title={`${d.label}: ${d.xp} XP`}
 className={`w-full max-w-[34px] rounded-t-lg transition-all ${
 d.isToday
 ? 'bg-teal-600'
 : d.xp > 0
 ? 'bg-teal-200'
 : 'bg-slate-200/80'
 }`}
 style={{ height: `${barPct}%` }}
 />
 </div>
 </div>
 );
 })}
 </div>
 <div className="mt-2 grid grid-cols-7 gap-2 text-center sm:gap-3">
 {last7Days.map((d, idx) => (
 <span
 key={`lbl-${d.label}-${idx}`}
 className={`text-[11px] font-bold ${
 d.isToday ? 'text-teal-700' : 'text-slate-400'
 }`}
 >
 {d.label}
 </span>
 ))}
 </div>
 </section>

 {/* 7. Pintasan Alat Belajar */}
 <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-5">
 <h2 className="text-sm font-black text-slate-900">Alat Belajar</h2>
 <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
 <button
 type="button"
 onClick={onOpenTypingDrill}
 className="flex flex-col items-start gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-teal-300 hover:bg-teal-50/40"
 >
 <Keyboard className="h-4 w-4 text-teal-600" />
 <span className="text-xs font-black text-slate-800">Ketik Kode</span>
 <span className="text-[11px] font-medium text-slate-500">Latih WPM sintaks</span>
 </button>

 <button
 type="button"
 onClick={onOpenTimeAttack}
 className="flex flex-col items-start gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-amber-300 hover:bg-amber-50/40"
 >
 <Timer className="h-4 w-4 text-amber-600" />
 <span className="text-xs font-black text-slate-800">Time Attack</span>
 <span className="text-[11px] font-medium text-slate-500">Kuis cepat 60 detik</span>
 </button>

 <button
 type="button"
 onClick={onOpenFlashcards}
 className="flex flex-col items-start gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-teal-300 hover:bg-teal-50/40"
 >
 <Layers className="h-4 w-4 text-teal-600" />
 <span className="text-xs font-black text-slate-800">Flashcard</span>
 <span className="text-[11px] font-medium text-slate-500">Hafalan {activeTrack.name}</span>
 </button>

 <button
 type="button"
 onClick={onOpenCheatsheet}
 className="flex flex-col items-start gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-sky-300 hover:bg-sky-50/40"
 >
 <BookMarked className="h-4 w-4 text-sky-600" />
 <span className="text-xs font-black text-slate-800">Referensi</span>
 <span className="text-[11px] font-medium text-slate-500">Cheatsheet sintaks</span>
 </button>

 <button
 type="button"
 onClick={onOpenVerifyCert}
 className="flex flex-col items-start gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-emerald-300 hover:bg-emerald-50/40"
 >
 <ShieldCheck className="h-4 w-4 text-emerald-600" />
 <span className="text-xs font-black text-slate-800">Cek Sertifikat</span>
 <span className="text-[11px] font-medium text-slate-500">Validasi kode ID</span>
 </button>

 <button
 type="button"
 onClick={onOpenAchievements}
 className="flex flex-col items-start gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-amber-300 hover:bg-amber-50/40"
 >
 <Award className="h-4 w-4 text-amber-600" />
 <span className="text-xs font-black text-slate-800">Pencapaian</span>
 <span className="text-[11px] font-medium text-slate-500">
 {stats.completedTracks} sertifikat
 </span>
 </button>
 </div>
 </section>

 {/* 8. Roadmap Singkat Pemula */}
 <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 md:col-span-12">
 <div className="flex flex-wrap items-center justify-between gap-2">
 <div>
 <div className="flex items-center gap-2">
 <Compass className="h-4 w-4 text-teal-600" />
 <h2 className="text-sm font-black text-slate-900">Roadmap Singkat untuk Pemula</h2>
 </div>
 <p className="mt-0.5 text-xs font-medium text-slate-500">
 Bingung mulai dari mana? Pilih satu jalur terarah di bawah ini.
 </p>
 </div>
 <button
 type="button"
 onClick={onOpenCatalog}
 className="inline-flex items-center gap-1 text-xs font-extrabold text-teal-700 transition hover:text-teal-800 hover:underline"
 >
 Lihat 28 jalur
 <ArrowRight className="h-3.5 w-3.5" />
 </button>
 </div>

 <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
 {ROADMAPS.map((rm) => {
 const Icon = rm.icon;
 const rmTracks = rm.trackIds
 .map((id) => tracks.find((t) => t.id === id))
 .filter((t): t is Track => Boolean(t));
 const totalLessons = rmTracks.reduce((sum, t) => sum + t.lessons.length, 0);
 const doneLessons = rmTracks.reduce(
 (sum, t) =>
 sum + t.lessons.filter((l) => progress.completedLessons.includes(l.id)).length,
 0,
 );
 const rmPct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;
 const nextTrack =
 rmTracks.find((t) => t.lessons.some((l) => !progress.completedLessons.includes(l.id))) ??
 rmTracks[0];
 return (
 <div
 key={rm.id}
 className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-teal-300"
 >
 <div>
 <div className="flex items-center justify-between gap-2">
 <span className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${rm.accentClass}`}>
 <Icon className="h-4 w-4" />
 </span>
 <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600">
 {doneLessons}/{totalLessons} modul
 </span>
 </div>
 <h3 className="mt-3 text-sm font-black text-slate-900">{rm.title}</h3>
 <p className="mt-0.5 text-xs font-medium text-slate-500">{rm.desc}</p>

 <div className="mt-3 flex flex-wrap gap-1.5">
 {rmTracks.map((t) => (
 <button
 key={t.id}
 type="button"
 onClick={() => onSelectTrack(t.id)}
 title={`Buka ${t.name}`}
 className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 transition hover:border-teal-400"
 >
 <img
 src={`/track-icons/${t.id}.svg`}
 alt={t.name}
 className="h-3.5 w-3.5 object-contain"
 />
 {t.name}
 </button>
 ))}
 </div>
 </div>

 <div className="mt-4">
 <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
 <div
 className="h-full rounded-full bg-teal-600 transition-all duration-300"
 style={{ width: `${rmPct}%` }}
 />
 </div>
 {nextTrack && (
 <button
 type="button"
 onClick={() => onSelectTrack(nextTrack.id)}
 className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200 transition hover:bg-teal-600 hover:text-white hover:ring-teal-600"
 >
 {doneLessons > 0 ? `Lanjut ${nextTrack.name}` : `Mulai ${nextTrack.name}`}
 <ArrowRight className="h-3.5 w-3.5" />
 </button>
 )}
 </div>
 </div>
 );
 })}
 </div>
 </section>
 </div>
 </main>
 );
}
