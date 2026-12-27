import { useState } from 'react';
import {
 Award,
 Bookmark,
 BookOpen,
 CheckCircle2,
 Cloud,
 Code2,
 Download,
 Flame,
 Hammer,
 Lock,
 LogIn,
 NotebookPen,
 RotateCcw,
 Search,
 Shield,
 Snowflake,
 Star,
 Target,
 Trophy,
 X,
 Zap,
} from 'lucide-react';
import type { Achievement, ProgressStats, Track } from '../data/types';
import { todayKey } from '../store/progress';

interface AchievementsViewProps {
 achievements: Achievement[];
 stats: ProgressStats;
 tracks: Track[];
 bookmarkedLessons: string[];
 completedProjectsCount: number;
 totalProjects: number;
 wrongCount: number;
 totalTracks: number;
 totalLessons: number;
 userEmail: string | null;
 onResetProgress: () => void;
 onJumpToLesson: (trackId: string, lessonId: string) => void;
 onStartMistakesReview: () => void;
 onOpenCertificate: (track: Track) => void;
 onOpenTrack: (trackId: string) => void;
 onOpenAuth: (mode?: 'login' | 'register') => void;
}

const ICON_MAP = {
 flame: Flame,
 zap: Zap,
 trophy: Trophy,
 book: BookOpen,
 target: Target,
 star: Star,
 code: Code2,
 award: Award,
 hammer: Hammer,
 bookmark: Bookmark,
 note: NotebookPen,
 shield: Shield,
};

export function AchievementsView({
 achievements,
 stats,
 tracks,
 bookmarkedLessons,
 completedProjectsCount,
 totalProjects,
 wrongCount,
 totalTracks,
 totalLessons,
 userEmail,
 onResetProgress,
 onJumpToLesson,
 onStartMistakesReview,
 onOpenCertificate,
 onOpenTrack,
 onOpenAuth,
}: AchievementsViewProps) {
 const [confirmReset, setConfirmReset] = useState(false);
 const [viewMode, setViewMode] = useState<'cert' | 'badge'>('cert');
 const [noteQuery, setNoteQuery] = useState('');
 const [showAllNotes, setShowAllNotes] = useState(false);

 const questPct = Math.min(100, Math.round((stats.dailyXp / Math.max(10, stats.dailyGoal)) * 100));

 const savedItems = tracks.flatMap((t) =>
 t.lessons
 .filter((l) => bookmarkedLessons.includes(l.id))
 .map((l) => ({
 trackId: t.id,
 trackName: t.name,
 trackAccent: t.accent,
 lessonId: l.id,
 title: l.title,
 })),
 );

 const noteItems = tracks.flatMap((t) =>
 t.lessons
 .filter((l) => (stats.notes[l.id] ?? '').trim().length > 0)
 .map((l) => ({
 trackId: t.id,
 trackName: t.name,
 trackAccent: t.accent,
 lessonId: l.id,
 title: l.title,
 text: stats.notes[l.id].trim(),
 })),
 );

 const handleExportNotes = () => {
 if (noteItems.length === 0) return;
 const lines = [
 '# Catatan Belajar GoSchool',
 '',
 ...noteItems.flatMap((item) => [
 `## ${item.trackName} — ${item.title}`,
 item.text,
 '',
 ]),
 ];
 const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
 const url = URL.createObjectURL(blob);
 const a = document.createElement('a');
 a.href = url;
 a.download = `catatan-goschool-${todayKey()}.md`;
 a.click();
 setTimeout(() => URL.revokeObjectURL(url), 1000);
 };

 const weaknessStats = (() => {
 const byTrack: Record<string, { name: string; accent: string; count: number }> = {};
 const byType: Record<string, number> = { mcq: 0, output: 0, fill: 0 };
 const wrongSet = new Set(stats.wrongQuestionIds ?? []);
 if (wrongSet.size > 0) {
 tracks.forEach((t) => {
 t.lessons.forEach((l) => {
 l.questions.forEach((q) => {
 if (!wrongSet.has(q.id)) return;
 if (!byTrack[t.id]) byTrack[t.id] = { name: t.name, accent: t.accent, count: 0 };
 byTrack[t.id].count += 1;
 byType[q.type] = (byType[q.type] ?? 0) + 1;
 });
 });
 });
 }
 const topTracks = Object.entries(byTrack)
 .map(([id, v]) => ({ id, ...v }))
 .sort((a, b) => b.count - a.count)
 .slice(0, 4);
 const maxCount = Math.max(1, ...topTracks.map((t) => t.count));
 return { totalWrong: wrongSet.size, topTracks, byType, maxCount };
 })();
 const unlockedBadgesCount = achievements.filter((a) => a.condition(stats)).length;

 const heatmapDays = Array.from({ length: 28 }, (_, i) => {
 const key = todayKey(-(27 - i));
 const xp = stats.dailyHistory[key] ?? 0;
 return { key, xp };
 });

 return (
 <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
 {weaknessStats.totalWrong > 0 && (
 <div className="mb-8 rounded-3xl border border-[#E2E8F0] bg-white p-6">
 <div className="flex flex-wrap items-center justify-between gap-3">
 <div>
 <h2 className="flex items-center gap-2 text-lg font-black text-[#1E293B]">
 <Target className="h-5 w-5 text-rose-500" />
 Analisis Topik Terlemah
 </h2>
 <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
 Berdasarkan {weaknessStats.totalWrong} soal yang perlu kamu ulas kembali.
 </p>
 </div>
 <button
 type="button"
 onClick={onStartMistakesReview}
 className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-black text-white transition hover:bg-rose-700"
 >
 <RotateCcw className="h-3.5 w-3.5" /> Ulas Sekarang
 </button>
 </div>

 <div className="mt-4 grid gap-4 md:grid-cols-2">
 <div className="space-y-2.5">
 <div className="text-[11px] font-black uppercase tracking-wide text-[#64748B]">
 Jalur Paling Sering Salah
 </div>
 {weaknessStats.topTracks.map((t) => (
 <div key={t.id} className="space-y-1">
 <div className="flex items-center justify-between text-xs font-bold text-[#1E293B]">
 <span>{t.name}</span>
 <span className="text-rose-600">{t.count} soal</span>
 </div>
 <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
 <div
 className="h-full rounded-full transition-all"
 style={{
 width: Math.max(10, Math.round((t.count / weaknessStats.maxCount) * 100)) + '%',
 backgroundColor: t.accent,
 }}
 />
 </div>
 </div>
 ))}
 </div>

 <div>
 <div className="mb-2.5 text-[11px] font-black uppercase tracking-wide text-[#64748B]">
 Berdasarkan Tipe Soal
 </div>
 <div className="grid grid-cols-3 gap-2">
 {(
 [
 { key: 'mcq', label: 'Pilihan Ganda' },
 { key: 'output', label: 'Tebak Output' },
 { key: 'fill', label: 'Isi Kode' },
 ] as const
 ).map((tp) => (
 <div key={tp.key} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-center">
 <div className="text-lg font-black text-[#1E293B]">
 {weaknessStats.byType[tp.key] ?? 0}
 </div>
 <div className="mt-0.5 text-[10px] font-bold text-[#64748B]">{tp.label}</div>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 )}

 <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
 <div>
 <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
 Pencapaian & Sertifikat
 </h1>
 <p className="mt-1 text-sm font-semibold text-[#64748B]">
 Terbagi menjadi 2 tipe: <strong>Pencapaian Bahasa (Bersertifikat)</strong> dan{' '}
 <strong>Lencana Umum (Tanpa Sertifikat)</strong>.
 </p>
 </div>

 <div className="flex items-center gap-2">
 {!confirmReset ? (
 <button
 type="button"
 onClick={() => setConfirmReset(true)}
 className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-extrabold text-[#64748B] transition hover:border-[#FFC1C1] hover:text-[#DC2626]"
 >
 <RotateCcw className="h-3.5 w-3.5" />
 Reset Progres
 </button>
 ) : (
 <div className="flex items-center gap-2 rounded-2xl border-2 border-[#FFC1C1] bg-[#FFF0F0] px-3 py-2">
 <span className="text-xs font-extrabold text-[#B91C1C]">Yakin hapus semua?</span>
 <button
 type="button"
 onClick={() => {
 onResetProgress();
 setConfirmReset(false);
 }}
 className="rounded-xl bg-[#FF4B4B] px-3 py-1 text-xs font-black text-white"
 >
 Ya, Reset
 </button>
 <button
 type="button"
 onClick={() => setConfirmReset(false)}
 className="rounded-xl bg-white px-3 py-1 text-xs font-black text-[#475569]"
 >
 Batal
 </button>
 </div>
 )}
 </div>
 </div>

 {!userEmail && (
 <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#84D8FF] bg-teal-50 p-5">
 <div className="flex items-start gap-3">
 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white">
 <Cloud className="h-5 w-5" />
 </span>
 <div>
 <h2 className="text-sm font-black text-[#1E293B]">
 Kamu sedang berada di mode tamu
 </h2>
 <p className="mt-0.5 text-xs font-semibold text-[#475569]">
 Daftar atau masuk akun agar pencapaian, XP, dan nama di sertifikatmu tersimpan otomatis selamanya di cloud.
 </p>
 </div>
 </div>
 <div className="flex items-center gap-2">
 <button
 type="button"
 onClick={() => onOpenAuth('register')}
 className="rounded-xl border-b-2 border-emerald-300 bg-teal-600 px-4 py-2 text-xs font-black text-white transition hover:bg-teal-700"
 >
 Daftar Gratis
 </button>
 <button
 type="button"
 onClick={() => onOpenAuth('login')}
 className="inline-flex items-center gap-1 rounded-xl border-2 border-[#CBD5E1] bg-white px-4 py-2 text-xs font-extrabold text-[#334155]"
 >
 <LogIn className="h-3.5 w-3.5" /> Masuk
 </button>
 </div>
 </div>
 )}

 {/* Key metrics */}
 <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="text-xs font-extrabold uppercase text-[#64748B]">Level Saat Ini</div>
 <div className="mt-1 text-3xl font-black text-[#1E293B]">Lv. {stats.level}</div>
 <div className="mt-1 text-xs font-bold text-teal-700">{stats.xp} total XP</div>
 </div>
 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="text-xs font-extrabold uppercase text-[#64748B]">Pelajaran Selesai</div>
 <div className="mt-1 text-3xl font-black text-teal-600">
 {stats.completedLessons.length}
 <span className="text-base font-bold text-[#94A3B8]">/{totalLessons}</span>
 </div>
 <div className="mt-1 text-xs font-bold text-[#64748B]">
 {stats.completedTracks}/{totalTracks} jalur tamat
 </div>
 </div>
 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="text-xs font-extrabold uppercase text-[#64748B]">Streak Harian</div>
 <div className="mt-1 text-3xl font-black text-amber-600">{stats.streak} hari</div>
 <div className="mt-1 text-xs font-bold text-[#64748B]">Misi hari ini {questPct}%</div>
 </div>
 <div className="rounded-2xl border border-slate-200 bg-white p-5">
 <div className="text-xs font-bold uppercase text-slate-500">Akurasi Kuis</div>
 <div className="mt-1 text-3xl font-black text-teal-600">
 {stats.totalAnswered === 0 ? '—' : `${stats.accuracy}%`}
 </div>
 <div className="mt-1 text-xs font-medium text-slate-500">
 {stats.totalAnswered === 0
 ? 'Belum ada data'
 : `${stats.totalCorrect}/${stats.totalAnswered} benar`}
 </div>
 </div>
 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="inline-flex items-center gap-1 text-xs font-extrabold uppercase text-[#64748B]">
 <Hammer className="h-3.5 w-3.5" /> Proyek Mini
 </div>
 <div className="mt-1 text-3xl font-black text-teal-600">
 {completedProjectsCount}
 <span className="text-base font-bold text-[#94A3B8]">/{totalProjects}</span>
 </div>
 <div className="mt-1 text-xs font-bold text-[#64748B]">Tantangan praktik</div>
 </div>
 </div>

 {/* Activity Heatmap + Mistakes/Bookmarks */}
 <div className="mb-8 grid gap-5 lg:grid-cols-3">
 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="mb-3 flex items-center justify-between">
 <span className="text-sm font-black text-[#1E293B]">Aktivitas 28 Hari</span>
 <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-black text-teal-700">
 <Snowflake className="h-3 w-3" /> {stats.streakFreezes} Freeze
 </span>
 </div>
 <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
 {heatmapDays.map((d) => {
 const cls =
 d.xp >= 60
 ? 'bg-emerald-700'
 : d.xp >= 30
 ? 'bg-teal-600'
 : d.xp > 0
 ? 'bg-[#A5E874]'
 : 'bg-[#E2E8F0]';
 return (
 <div
 key={d.key}
 title={`${d.key}: ${d.xp} XP`}
 className={`h-4 w-full rounded-md transition sm:h-5 ${cls}`}
 />
 );
 })}
 </div>
 <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-[#94A3B8]">
 <span>28 hari lalu</span>
 <span>Hari ini ({stats.dailyXp} XP)</span>
 </div>
 </div>

 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="flex items-center justify-between gap-2">
 <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
 <RotateCcw className="h-4 w-4 text-[#FF4B4B]" />
 Ulasan Kesalahan ({wrongCount})
 </div>
 {wrongCount > 0 && (
 <button
 type="button"
 onClick={onStartMistakesReview}
 className="rounded-xl border-b-2 border-[#CC3232] bg-[#FF4B4B] px-3 py-1 text-[11px] font-black uppercase text-white"
 >
 Latih
 </button>
 )}
 </div>
 <p className="mt-2 text-xs font-semibold leading-relaxed text-[#64748B]">
 {wrongCount > 0
 ? `Ada ${wrongCount} soal yang perlu diulang. Jawab benar agar terhapus otomatis.`
 : 'Belum ada kesalahan tercatat. Pertahankan akurasi kuismu!'}
 </p>
 </div>

 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
 <Bookmark className="h-4 w-4 fill-amber-400 text-amber-500" />
 Materi Tersimpan ({savedItems.length})
 </div>
 {savedItems.length === 0 ? (
 <p className="mt-2 text-xs font-semibold leading-relaxed text-[#64748B]">
 Klik tombol <strong>Simpan</strong> di halaman materi untuk menandai bab favoritmu.
 </p>
 ) : (
 <div className="mt-2.5 flex flex-wrap gap-1.5">
 {savedItems.slice(0, 6).map((item) => (
 <button
 key={item.lessonId}
 type="button"
 onClick={() => onJumpToLesson(item.trackId, item.lessonId)}
 className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-extrabold text-[#334155] hover:border-teal-400"
 >
 <span
 className="h-2 w-2 rounded-full"
 style={{ backgroundColor: item.trackAccent }}
 />
 {item.title}
 </button>
 ))}
 </div>
 )}
 </div>
 </div>

 {/* FIT-B & FIT-E: Personal Notes collection + search + export */}
 <div className="mb-8 rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="flex flex-wrap items-center justify-between gap-2">
 <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
 <NotebookPen className="h-4 w-4 text-teal-700" />
 Catatan Saya ({noteItems.length})
 </div>
 <div className="flex flex-wrap items-center gap-2">
 {noteItems.length > 0 && (
 <div className="relative">
 <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type="text"
 value={noteQuery}
 onChange={(e) => setNoteQuery(e.target.value)}
 placeholder="Cari catatan..."
 aria-label="Cari catatan pribadi"
 className="w-44 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-1 pl-8 pr-7 text-[11px] font-bold text-[#1E293B] outline-none transition placeholder:text-[#94A3B8] focus:border-teal-500 sm:w-52"
 />
 {noteQuery && (
 <button
 type="button"
 onClick={() => setNoteQuery('')}
 aria-label="Hapus pencarian catatan"
 className="absolute right-2 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569]"
 >
 <X className="h-3.5 w-3.5" />
 </button>
 )}
 </div>
 )}
 {noteItems.length > 0 && (
 <button
 type="button"
 onClick={handleExportNotes}
 className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#84D8FF] bg-teal-50 px-3 py-1 text-[11px] font-black text-teal-700 transition hover:bg-teal-50"
 >
 <Download className="h-3.5 w-3.5" /> Unduh (.md)
 </button>
 )}
 </div>
 </div>
 {(() => {
 const q = noteQuery.trim().toLowerCase();
 const filteredNotes = q
 ? noteItems.filter(
 (item) =>
 item.trackName.toLowerCase().includes(q) ||
 item.title.toLowerCase().includes(q) ||
 item.text.toLowerCase().includes(q),
 )
 : noteItems;
 const visibleNotes = showAllNotes ? filteredNotes : filteredNotes.slice(0, 6);

 if (noteItems.length === 0) {
 return (
 <p className="mt-2 text-xs font-semibold leading-relaxed text-[#64748B]">
 Belum ada catatan pribadi. Tulis rangkuman versimu di kolom <strong>Catatan Pribadi</strong> pada halaman materi mana pun agar terkumpul di sini.
 </p>
 );
 }
 if (filteredNotes.length === 0) {
 return (
 <p className="mt-3 text-xs font-semibold text-[#64748B]">
 Tidak ada catatan yang cocok dengan &ldquo;{noteQuery}&rdquo;.
 </p>
 );
 }
 return (
 <>
 <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
 {visibleNotes.map((item) => (
 <button
 key={item.lessonId}
 type="button"
 onClick={() => onJumpToLesson(item.trackId, item.lessonId)}
 className="flex flex-col rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] p-3 text-left transition hover:border-teal-400"
 >
 <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wide text-[#64748B]">
 <span
 className="h-2 w-2 rounded-full"
 style={{ backgroundColor: item.trackAccent }}
 />
 <span>{item.trackName}</span>
 </div>
 <div className="mt-1 line-clamp-1 text-xs font-black text-[#1E293B]">
 {item.title}
 </div>
 <p className="mt-1 line-clamp-2 text-[11px] font-medium text-[#475569]">
 {item.text}
 </p>
 </button>
 ))}
 </div>
 {filteredNotes.length > 6 && (
 <div className="mt-3 flex justify-center">
 <button
 type="button"
 onClick={() => setShowAllNotes((v) => !v)}
 className="rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 text-xs font-black text-[#475569] transition hover:border-teal-400 hover:text-teal-700"
 >
 {showAllNotes ? 'Ringkas' : `Lihat Semua (${filteredNotes.length})`}
 </button>
 </div>
 )}
 </>
 );
 })()}
 </div>

 {/* 2-Type Achievement Switcher */}
 <div className="mb-6 flex flex-wrap items-center gap-2">
 <button
 type="button"
 onClick={() => setViewMode('cert')}
 className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-2.5 text-sm font-black transition ${
 viewMode === 'cert'
 ? 'border-emerald-300 bg-teal-600 text-white'
 : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]'
 }`}
 >
 <Award className="h-4 w-4" />
 Tipe 1: Jalur Bahasa • Bersertifikat ({stats.completedTracks}/{totalTracks})
 </button>

 <button
 type="button"
 onClick={() => setViewMode('badge')}
 className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-2.5 text-sm font-black transition ${
 viewMode === 'badge'
 ? 'border-teal-600 bg-teal-600 text-white'
 : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]'
 }`}
 >
 <Trophy className="h-4 w-4" />
 Tipe 2: Lencana Umum • Tanpa Sertifikat ({unlockedBadgesCount}/{achievements.length})
 </button>
 </div>

 {viewMode === 'cert' ? (
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
 {tracks.map((track) => {
 const doneCount = track.lessons.filter((l) =>
 stats.completedLessons.includes(l.id),
 ).length;
 const total = track.lessons.length;
 const pct = Math.round((doneCount / total) * 100);
 const perfect = track.lessons.filter(
 (l) => stats.completedLessons.includes(l.id) && (stats.perfectLessons ?? []).includes(l.id),
 ).length;
 const bossScore = stats.bossScores?.[track.id] ?? 0;
 const completed = total > 0 && perfect === total && bossScore >= 50;

 return (
 <div
 key={track.id}
 className={`flex flex-col rounded-3xl border p-5 transition ${
 completed
 ? 'border-emerald-200 bg-emerald-50'
 : 'border-[#E2E8F0] bg-white'
 }`}
 >
 <div className="flex items-start justify-between gap-2">
 <div
 className="flex h-11 w-11 items-center justify-center rounded-2xl border bg-white p-1.5 shadow-sm"
 style={{ borderColor: `${track.accent}33`, backgroundColor: `${track.accent}0D` }}
 >
 <img
 src={`/track-icons/${track.id}.svg`}
 alt={`Logo ${track.name}`}
 loading="lazy"
 className="h-7 w-7 object-contain"
 />
 </div>
 <span
 className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
 completed
 ? 'bg-emerald-50 text-emerald-800'
 : 'bg-teal-50 text-teal-700'
 }`}
 >
 Bersertifikat
 </span>
 </div>

 <h3 className="mt-3 text-lg font-black text-[#1E293B]">{track.name}</h3>
 <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
 {completed
 ? `Seluruh ${total} modul 100% & Ujian Akhir 50/50! Sertifikat siap.`
 : `${doneCount}/${total} dibaca • ${perfect}/${total} skor 100% • Ujian ${bossScore}/50`}
 </p>

 <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#E2E8F0]">
 <div
 className="h-full rounded-full transition-all"
 style={{
 width: `${pct}%`,
 backgroundColor: completed ? '#0d9488' : track.accent,
 }}
 />
 </div>

 {completed && (
 <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-gradient-to-r from-[#E8FAD8] via-white to-[#EFF8FF] px-3 py-1.5">
 <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">
 <Award className="h-3.5 w-3.5 text-emerald-700" /> Sertifikat Siap
 </span>
 <span className="rounded bg-[#0F766E] px-1.5 py-0.5 text-[9px] font-black uppercase text-white">
 {track.badge}
 </span>
 </div>
 )}

 <div className="mt-4">
 {completed ? (
 <button
 type="button"
 onClick={() => onOpenCertificate(track)}
 className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-teal-600 py-2.5 text-xs font-black uppercase text-white transition hover:bg-teal-700"
 >
 <Download className="h-4 w-4" /> Unduh Sertifikat
 </button>
 ) : (
 <button
 type="button"
 onClick={() => onOpenTrack(track.id)}
 className="flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-2 text-xs font-extrabold text-[#475569] transition hover:border-teal-400 hover:text-teal-700"
 >
 <Lock className="h-3.5 w-3.5" /> {perfect}/{track.lessons.length} (100%) • Ujian {bossScore}/50
 </button>
 )}
 </div>
 </div>
 );
 })}
 </div>
 ) : (
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
 {achievements.map((ach) => {
 const unlocked = ach.condition(stats);
 const Icon = ICON_MAP[ach.icon];
 return (
 <div
 key={ach.id}
 className={`rounded-3xl border p-5 transition ${
 unlocked
 ? 'border-[#E2E8F0] bg-white'
 : 'border-[#E2E8F0] bg-[#F8FAFC] opacity-65 grayscale'
 }`}
 >
 <div className="flex items-start justify-between gap-2">
 <div
 className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
 style={{ backgroundColor: unlocked ? ach.color : '#94A3B8' }}
 >
 <Icon className="h-6 w-6" />
 </div>
 <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-extrabold text-[#64748B]">
 Lencana
 </span>
 </div>
 <h3 className="mt-3 text-base font-black text-[#1E293B]">{ach.title}</h3>
 <p className="mt-1 text-xs font-semibold leading-relaxed text-[#64748B]">
 {ach.description}
 </p>
 <div
 className={`mt-3 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider ${
 unlocked ? 'text-emerald-700' : 'text-[#94A3B8]'
 }`}
 >
 {unlocked ? (
 <>
 <CheckCircle2 className="h-3.5 w-3.5" /> Terbuka
 </>
 ) : (
 'Terkunci'
 )}
 </div>
 </div>
 );
 })}
 </div>
 )}
 </section>
 );
}
