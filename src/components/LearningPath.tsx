import {
 Award,
 Bookmark,
 BookOpen,
 Check,
 Clock,
 Layers,
 Lock,
 Play,
 RotateCcw,
 Sparkles,
 Swords,
 Zap,
} from 'lucide-react';
import type { Lesson, Track } from '../data/types';
import { BOSS_QUIZ_COUNT, isTrackCertificateUnlocked, isTrackPerfect } from '../store/progress';

interface LearningPathProps {
 track: Track;
 tracks: Track[];
 completedLessons: string[];
 perfectLessons?: string[];
 bookmarkedLessons: string[];
 bossScores?: Record<string, number>;
 wrongCount: number;
 dailyXp: number;
 dailyGoal: number;
 level: number;
 onStartLesson: (lesson: Lesson) => void;
 onReadLesson: (lesson: Lesson) => void;
 onSwitchTrack: (trackId: string) => void;
 onOpenCatalog: () => void;
 onStartMistakesReview: () => void;
 onStartDailyChallenge?: () => void;
 onStartBossQuiz: () => void;
 onOpenFlashcards: () => void;
 onOpenCertificate: () => void;
}

export function LearningPath({
 track,
 completedLessons,
 perfectLessons = [],
 bookmarkedLessons,
 bossScores,
 wrongCount,
 dailyXp,
 dailyGoal,
 level,
 onStartLesson,
 onReadLesson,
 onStartMistakesReview,
 onStartDailyChallenge,
 onStartBossQuiz,
 onOpenFlashcards,
 onOpenCertificate,
}: LearningPathProps) {
 const doneCount = track.lessons.filter((l) => completedLessons.includes(l.id)).length;
 const perfectCount = track.lessons.filter((l) => completedLessons.includes(l.id) && perfectLessons.includes(l.id)).length;
 const trackAllPerfect = isTrackPerfect(track, completedLessons, perfectLessons);
 const certUnlocked = isTrackCertificateUnlocked(track, completedLessons, perfectLessons, bossScores);
 const bestBossScore = bossScores?.[track.id] ?? 0;
 const questPct = Math.min(100, Math.round((dailyXp / Math.max(10, dailyGoal)) * 100));

 return (
 <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
 <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
 <div>
 <div
 className="mb-8 rounded-3xl border-b p-6 text-white shadow-sm sm:p-7"
 style={{ backgroundColor: track.accent, borderColor: track.accentDark }}
 >
 <div className="flex flex-wrap items-center justify-between gap-4">
 <div>
 <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
 <Sparkles className="h-3.5 w-3.5" />
 Jalur Aktif • {doneCount}/{track.lessons.length} Selesai
 </div>
 <h1 className="mt-3 text-3xl font-black tracking-tight">{track.name}</h1>
 <p className="mt-1 max-w-2xl text-sm font-semibold text-white/90">
 {track.description}
 </p>
 </div>
 <div className="flex flex-wrap items-center gap-2">
 <button
 type="button"
 onClick={onOpenFlashcards}
 className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/25"
 >
 <Layers className="h-4 w-4" />
 Flashcard
 </button>
 </div>
 </div>
 </div>

 <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 py-2">
 {track.lessons.map((lesson, idx) => {
 const isDone = completedLessons.includes(lesson.id);
 const isSaved = bookmarkedLessons.includes(lesson.id);
 const prevDone = idx === 0 || completedLessons.includes(track.lessons[idx - 1].id);
 const isUnlocked = isDone || prevDone;
 const offsetClass =
 idx % 3 === 1 ? 'sm:translate-x-8' : idx % 3 === 2 ? 'sm:-translate-x-8' : '';

 return (
 <div key={lesson.id} className={`flex w-full flex-col transition ${offsetClass}`}>
 <div
 className={`rounded-2xl border p-5 transition ${
 isDone
 ? 'border-emerald-200 bg-emerald-50/60'
 : isUnlocked
 ? 'border-teal-200 bg-white shadow-sm'
 : 'border-slate-200 bg-slate-50 opacity-85'
 }`}
 >
 <div className="flex items-start gap-4">
 <button
 type="button"
 disabled={!isUnlocked}
 onClick={() => onStartLesson(lesson)}
 className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${
 isDone
 ? 'bg-emerald-600 text-white hover:bg-emerald-700'
 : isUnlocked
 ? 'bg-teal-600 text-white hover:bg-teal-700'
 : 'cursor-not-allowed bg-slate-200 text-slate-400'
 }`}
 >
 {isDone ? (
 <Check className="h-6 w-6 stroke-[3]" />
 ) : isUnlocked ? (
 <Play className="h-5 w-5 fill-white" />
 ) : (
 <Lock className="h-5 w-5" />
 )}
 </button>

 <div className="min-w-0 flex-1">
 <div className="flex flex-wrap items-center gap-2">
 <span
 className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
 lesson.level === 'Pemula'
 ? 'bg-emerald-50 text-emerald-700'
 : lesson.level === 'Menengah'
 ? 'bg-amber-50 text-amber-700'
 : 'bg-purple-50 text-purple-700'
 }`}
 >
 {lesson.level}
 </span>
 <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
 <Clock className="h-3.5 w-3.5" /> {lesson.durationMin} mnt
 </span>
 <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
 <Zap className="h-3.5 w-3.5 fill-teal-500 text-teal-500" /> +{lesson.xp} XP
 </span>
 {isSaved && (
 <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
 <Bookmark className="h-3 w-3 fill-amber-400 text-amber-500" /> Disimpan
 </span>
 )}
 </div>
 <h3 className="mt-1.5 text-lg font-bold text-slate-900">
 {idx + 1}. {lesson.title}
 </h3>
 <p className="mt-0.5 text-sm text-slate-500">{lesson.summary}</p>

 <div className="mt-3.5 flex flex-wrap gap-2">
 <button
 type="button"
 onClick={() => onReadLesson(lesson)}
 className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
 >
 <BookOpen className="h-3.5 w-3.5" /> Baca Materi
 </button>
 <button
 type="button"
 disabled={!isUnlocked}
 onClick={() => onStartLesson(lesson)}
 className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
 >
 <Play className="h-3 w-3 fill-white" />{' '}
 {isDone ? 'Ulangi Kuis' : 'Mulai Kuis'}
 </button>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
 })}

 {/* Boss Quiz Card at the end of the track (LOCKED until all modules completed) */}
 <div
 className={`w-full rounded-3xl border p-5 transition ${
 trackAllPerfect
 ? 'border-[#FFE4B5] bg-[#FFF8EB]'
 : 'border-[#E2E8F0] bg-[#F8FAFC] opacity-90'
 }`}
 >
 <div className="flex flex-wrap items-center justify-between gap-4">
 <div className="flex items-center gap-3">
 <span
 className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b ${
 trackAllPerfect
 ? 'border-[#D97706] bg-amber-500 text-white'
 : 'border-[#CBD5E1] bg-[#E2E8F0] text-[#64748B]'
 }`}
 >
 {trackAllPerfect ? (
 <Swords className="h-6 w-6" />
 ) : (
 <Lock className="h-5 w-5" />
 )}
 </span>
 <div>
 <div className="flex flex-wrap items-center gap-2">
 <h3 className="text-lg font-black text-[#1E293B]">
 Ujian Akhir {track.name} ({BOSS_QUIZ_COUNT} Soal Acak)
 </h3>
 {bossScores?.[track.id] !== undefined && (
 <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-black text-[#B45309]">
 Skor terbaik: {bestBossScore}/{BOSS_QUIZ_COUNT}
 </span>
 )}
 </div>
 <p
 className={`text-xs font-semibold ${
 trackAllPerfect ? 'text-[#92400E]' : 'text-[#64748B]'
 }`}
 >
 {trackAllPerfect
 ? 'Semua modul 100%! Raih {BOSS_QUIZ_COUNT}/{BOSS_QUIZ_COUNT} di ujian akhir ini untuk membuka sertifikat.'
 : `Terkunci — wajib skor 100% di seluruh ${track.lessons.length} modul (${perfectCount}/${track.lessons.length} sempurna).`}
 </p>
 </div>
 </div>
 <button
 type="button"
 disabled={!trackAllPerfect}
 onClick={onStartBossQuiz}
 className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-500 px-5 py-2.5 text-xs font-black uppercase text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:border-[#CBD5E1] disabled:bg-[#E2E8F0] disabled:text-[#94A3B8]"
 >
 {trackAllPerfect ? (
 'Mulai Ujian'
 ) : (
 <>
 <Lock className="h-3.5 w-3.5" /> Terkunci
 </>
 )}
 </button>
 </div>
 </div>
 </div>
 </div>

 <aside className="space-y-4">
 <div className="rounded-2xl border border-slate-200 bg-white p-5">
 <div className="flex items-center justify-between">
 <h2 className="text-base font-bold text-slate-900">Misi Harian</h2>
 <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700">
 Level {level}
 </span>
 </div>
 <p className="mt-1 text-sm text-slate-500">
 Kumpulkan {dailyGoal} XP hari ini
 </p>
 <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
 <div
 className="h-full rounded-full bg-teal-600 transition-all duration-300"
 style={{ width: `${questPct}%` }}
 />
 </div>
 <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-500">
 <span>
 {Math.min(dailyXp, dailyGoal)}/{dailyGoal} XP
 </span>
 <span>{questPct === 100 ? 'Selesai!' : `${questPct}%`}</span>
 </div>
 {onStartDailyChallenge && (
 <button
 type="button"
 onClick={onStartDailyChallenge}
 className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700"
 >
 <Zap className="h-3.5 w-3.5 fill-white" /> Tantangan Cepat 5 Soal
 </button>
 )}
 </div>

 {certUnlocked && (
 <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
 <div className="flex items-center gap-2 text-base font-bold text-emerald-800">
 <Award className="h-5 w-5" />
 Jalur Tamat 100%!
 </div>
 <p className="mt-1 text-xs text-emerald-700">
 Selamat! Seluruh modul {track.name} (100%) dan Ujian Akhir {BOSS_QUIZ_COUNT}/{BOSS_QUIZ_COUNT} sudah tuntas.
 </p>
 <button
 type="button"
 onClick={onOpenCertificate}
 className="mt-3 w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
 >
 Unduh Sertifikat
 </button>
 </div>
 )}

 {wrongCount > 0 && (
 <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
 <div className="flex items-center gap-2 text-base font-bold text-rose-700">
 <RotateCcw className="h-4 w-4" />
 Ulasan Kesalahan
 </div>
 <p className="mt-1 text-xs text-rose-700">
 Ada {wrongCount} soal yang sempat keliru. Ulangi sekarang untuk memperkuat ingatan.
 </p>
 <button
 type="button"
 onClick={onStartMistakesReview}
 className="mt-3 w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
 >
 Latih Ulang ({wrongCount})
 </button>
 </div>
 )}
 </aside>
 </div>
 </section>
 );
}
