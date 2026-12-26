import { useEffect, useMemo, useRef, useState } from 'react';
import {
 Bookmark,
 BookOpen,
 Check,
 CheckCircle2,
 ChevronLeft,
 ChevronRight,
 Clock,
 Copy,
 Hammer,
 Layers,
 Lightbulb,
 List,
 LogIn,
 NotebookPen,
 Play,
 RotateCcw,
 Search,
 Sparkles,
 Terminal,
 X,
 Zap,
} from 'lucide-react';
import type { DifficultyLevel, Lesson, MiniProject, ReadingFontSize, Track } from '../data/types';
import { copyTextSafely } from '../utils/clipboard';
import { playCorrect, playTap, playWrong } from '../utils/sound';
import { CodeBlock } from './CodeBlock';
import { SqlPlayground } from './SqlPlayground';
import { WebPlayground } from './WebPlayground';

interface LastVisitedInfo {
 trackId: string;
 trackName: string;
 trackAccent: string;
 lessonId: string;
 lessonTitle: string;
 pct: number;
}

interface DocsReaderProps {
 track: Track;
 lessonId: string | null;
 completedLessons: string[];
 bookmarkedLessons: string[];
 completedProjects: string[];
 projectSteps: Record<string, number[]>;
 notes: Record<string, string>;
 project?: MiniProject;
 soundEnabled: boolean;
 fontSize?: ReadingFontSize;
 onChangeFontSize?: (size: ReadingFontSize) => void;
 lastVisited?: LastVisitedInfo | null;
 onOpenLastVisited?: () => void;
 userEmail?: string | null;
 onOpenAuth?: (mode?: 'login' | 'register') => void;
 onSelectLesson: (lessonId: string) => void;
 onStartQuiz: (lesson: Lesson) => void;
 onMarkRead: (lesson: Lesson) => void;
 onToggleBookmark: (lessonId: string) => void;
 onToggleProject: (projectId: string) => void;
 onToggleProjectStep: (projectId: string, stepIndex: number, totalSteps: number) => void;
 onSaveNote: (lessonId: string, text: string) => void;
 onQuickAnswer: (correct: boolean, questionId: string) => void;
 onOpenFlashcards: () => void;
}

const DEFAULT_PLAYGROUND: Record<string, string> = {
 html: `<div style="font-family: sans-serif; padding: 16px; border-radius: 12px; background: #EFF8FF; border: 2px solid #84D8FF;">
 <h2 style="margin: 0 0 8px; color: #0d9488;">Halo dari GoSchool!</h2>
 <p style="margin: 0; color: #334155;">Ubah teks atau tag HTML ini lalu lihat hasilnya langsung.</p>
</div>`,
 css: `<style>
 .kartu {
 font-family: sans-serif;
 padding: 20px;
 border-radius: 16px;
 background: #0d9488;
 color: white;
 font-weight: 800;
 border-bottom: 5px solid #0f766e;
 text-align: center;
 }
</style>
<div class="kartu">Coba ubah warna & border-radius CSS di atas!</div>`,
 javascript: `const bahasa = ["Python", "JavaScript", "SQL", "Rust", "Go"];
const hasil = bahasa
 .filter((b) => b.length >= 4)
 .map((b) => b.toUpperCase());

console.log("Jumlah bahasa:", hasil.length);
console.log("Daftar:", hasil.join(" • "));`,
};

const LEVELS: DifficultyLevel[] = ['Pemula', 'Menengah', 'Mahir'];

const FONT_SIZE_OPTIONS: { value: ReadingFontSize; label: string; title: string }[] = [
 { value: 'sm', label: 'A-', title: 'Teks kecil' },
 { value: 'md', label: 'A', title: 'Teks normal' },
 { value: 'lg', label: 'A+', title: 'Teks besar' },
];

export function DocsReader({
 track,
 lessonId,
 completedLessons,
 bookmarkedLessons,
 completedProjects,
 projectSteps,
 notes,
 project,
 soundEnabled,
 fontSize = 'md',
 onChangeFontSize,
 lastVisited,
 onOpenLastVisited,
 userEmail,
 onOpenAuth,
 onSelectLesson,
 onStartQuiz,
 onMarkRead,
 onToggleBookmark,
 onToggleProject,
 onToggleProjectStep,
 onSaveNote,
 onQuickAnswer,
 onOpenFlashcards,
}: DocsReaderProps) {
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const [sidebarQuery, setSidebarQuery] = useState('');
 const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});
 const [playgroundCode, setPlaygroundCode] = useState('');
 const [jsOutput, setJsOutput] = useState<string[]>([]);
 const [jsSrcDoc, setJsSrcDoc] = useState('');
 const [copiedStarter, setCopiedStarter] = useState(false);
 const [showWelcome, setShowWelcome] = useState(true);
 const jsIframeRef = useRef<HTMLIFrameElement>(null);
 const jsRunNonceRef = useRef('');

 const currentIndex = useMemo(() => {
 const idx = track.lessons.findIndex((l) => l.id === lessonId);
 return idx >= 0 ? idx : 0;
 }, [track.lessons, lessonId]);

 const lesson = track.lessons[currentIndex];
 const prevLesson = currentIndex > 0 ? track.lessons[currentIndex - 1] : null;
 const nextLesson = currentIndex < track.lessons.length - 1 ? track.lessons[currentIndex + 1] : null;
 const isDone = completedLessons.includes(lesson.id);
 const isBookmarked = bookmarkedLessons.includes(lesson.id);
 const doneCount = track.lessons.filter((l) => completedLessons.includes(l.id)).length;
 const trackPct = Math.round((doneCount / track.lessons.length) * 100);
 const projectDone = project ? completedProjects.includes(project.id) : false;
 const checkedSteps = project ? (projectSteps[project.id] ?? []) : [];

 const supportsWebPlayground =
 track.id === 'html' || track.id === 'css' || track.id === 'javascript';

 const getStarterPlayground = (trackId: string, lessonTitle: string): string => {
 const base = DEFAULT_PLAYGROUND[trackId] ?? '';
 if (!base) return '';
 return trackId === 'javascript'
 ? `// Bab: ${lessonTitle}\n${base}`
 : `<!-- Bab: ${lessonTitle} -->\n${base}`;
 };

 useEffect(() => {
 setQuickAnswers({});
 setJsOutput([]);
 setJsSrcDoc('');
 setCopiedStarter(false);
 if (supportsWebPlayground) {
 setPlaygroundCode(getStarterPlayground(track.id, lesson.title));
 }
 }, [track.id, lesson.id, lesson.title, supportsWebPlayground]);

 useEffect(() => {
 setSidebarQuery('');
 }, [track.id]);

 useEffect(() => {
 const onMessage = (e: MessageEvent) => {
 if (e.source !== jsIframeRef.current?.contentWindow) return;
 const data = e.data as { type?: string; nonce?: string; logs?: string[] } | null;
 if (!data || data.type !== 'goschool-js-output' || data.nonce !== jsRunNonceRef.current) {
 return;
 }
 const logs = Array.isArray(data.logs) ? data.logs : [];
 setJsOutput(logs.length > 0 ? logs : ['(Kode berjalan tanpa output console.log)']);
 };
 window.addEventListener('message', onMessage);
 return () => window.removeEventListener('message', onMessage);
 }, []);

 const handleRunJs = () => {
 playTap(soundEnabled);
 const nonce = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
 jsRunNonceRef.current = nonce;
 setJsOutput(['Menjalankan kode di sandbox aman...']);
 const safeUserCode = playgroundCode.replace(/<\/script/gi, '<\\/script');
 const runnerDoc = `<!doctype html><html><body><script>
 (function () {
 var logs = [];
 var format = function (a) {
 if (typeof a === 'object' && a !== null) {
 try { return JSON.stringify(a); } catch (_) { return String(a); }
 }
 return String(a);
 };
 var console = {
 log: function () { logs.push(Array.prototype.map.call(arguments, format).join(' ')); },
 error: function () { logs.push('Error: ' + Array.prototype.map.call(arguments, format).join(' ')); },
 warn: function () { logs.push('Warn: ' + Array.prototype.map.call(arguments, format).join(' ')); }
 };
 try {
 ${safeUserCode}
 } catch (err) {
 logs.push('Error: ' + (err && err.message ? err.message : String(err)));
 }
 window.parent.postMessage({ type: 'goschool-js-output', nonce: ${JSON.stringify(nonce)}, logs: logs }, '*');
 })();
 <\/script></body></html>`;
 setJsSrcDoc(runnerDoc);
 };

 const handleSelectQuickAnswer = (qId: string, idx: number, correctIdx: number) => {
 if (quickAnswers[qId] !== undefined) return;
 setQuickAnswers((prev) => ({ ...prev, [qId]: idx }));
 const ok = idx === correctIdx;
 if (ok) {
 playCorrect(soundEnabled);
 } else {
 playWrong(soundEnabled);
 }
 onQuickAnswer(ok, qId);
 };

 const handleCopyStarter = (text: string) => {
 copyTextSafely(text).then((ok) => {
 if (ok) {
 setCopiedStarter(true);
 playTap(soundEnabled);
 setTimeout(() => setCopiedStarter(false), 1500);
 }
 });
 };

 const normalizedQuery = sidebarQuery.trim().toLowerCase();

 return (
 <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8">
 <div className="mb-4 flex items-center justify-between lg:hidden">
 <button
 type="button"
 onClick={() => setSidebarOpen((v) => !v)}
 className="inline-flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-extrabold text-[#334155]"
 >
 <List className="h-4 w-4" />
 {sidebarOpen ? 'Tutup Daftar Materi' : `Daftar Materi ${track.name}`}
 </button>
 <span className="text-xs font-extrabold text-[#64748B]">
 {doneCount}/{track.lessons.length} selesai
 </span>
 </div>

 <div className="grid gap-7 lg:grid-cols-[296px_1fr]">
 <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
 <div className="sticky top-[88px] max-h-[calc(100vh-110px)] overflow-y-auto rounded-3xl border border-[#E2E8F0] bg-white p-5">
 <div className="mb-4 flex items-center gap-3">
 <div
 className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white p-1.5 shadow-sm"
 style={{ borderColor: `${track.accent}33`, backgroundColor: `${track.accent}0D` }}
 >
 <img
 src={`/track-icons/${track.id}.svg`}
 alt={`Logo ${track.name}`}
 className="h-7 w-7 object-contain"
 />
 </div>
 <div className="min-w-0">
 <div className="truncate text-base font-black text-[#1E293B]">
 Tutorial {track.name}
 </div>
 <div className="text-xs font-bold text-[#64748B]">
 {doneCount}/{track.lessons.length} modul selesai
 </div>
 </div>
 </div>

 <div className="mb-3 h-2.5 overflow-hidden rounded-full bg-[#E2E8F0]">
 <div
 className="h-full rounded-full transition-all duration-300"
 style={{ width: `${trackPct}%`, backgroundColor: trackPct === 100 ? '#0d9488' : track.accent }}
 />
 </div>

 <button
 type="button"
 onClick={onOpenFlashcards}
 className="mb-4 flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-1.5 text-xs font-extrabold text-[#334155] transition hover:border-teal-400 hover:text-teal-700"
 >
 <Layers className="h-3.5 w-3.5" /> Buka Flashcard {track.name}
 </button>

 <div className="relative mb-4">
 <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type="text"
 value={sidebarQuery}
 onChange={(e) => setSidebarQuery(e.target.value)}
 placeholder="Saring bab..."
 className="w-full rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pl-8 pr-8 text-xs font-bold text-[#1E293B] outline-none transition focus:border-teal-500 focus:bg-white"
 />
 {sidebarQuery && (
 <button
 type="button"
 onClick={() => setSidebarQuery('')}
 aria-label="Hapus saringan bab"
 className="absolute right-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#E2E8F0] hover:text-[#334155]"
 >
 <X className="h-3 w-3" />
 </button>
 )}
 </div>

 <div className="space-y-4">
 {LEVELS.map((lvl) => {
 const group = track.lessons.filter((l) => {
 if (l.level !== lvl) return false;
 if (!normalizedQuery) return true;
 return (
 l.title.toLowerCase().includes(normalizedQuery) ||
 l.summary.toLowerCase().includes(normalizedQuery)
 );
 });
 if (group.length === 0) return null;
 return (
 <div key={lvl}>
 <div className="mb-1.5 px-2 text-[11px] font-black uppercase tracking-wider text-[#94A3B8]">
 {lvl}
 </div>
 <div className="space-y-1">
 {group.map((item) => {
 const active = item.id === lesson.id;
 const itemDone = completedLessons.includes(item.id);
 const itemSaved = bookmarkedLessons.includes(item.id);
 return (
 <button
 key={item.id}
 type="button"
 onClick={() => {
 onSelectLesson(item.id);
 setSidebarOpen(false);
 playTap(soundEnabled);
 }}
 className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-extrabold transition ${
 active
 ? 'text-white shadow-sm'
 : itemDone
 ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-50'
 : 'text-[#475569] hover:bg-[#F1F5F9]'
 }`}
 style={active ? { backgroundColor: track.accent } : undefined}
 >
 <span className="shrink-0">
 {itemDone ? (
 <CheckCircle2
 className={`h-4 w-4 ${active ? 'text-white' : 'text-teal-600'}`}
 />
 ) : (
 <BookOpen
 className={`h-3.5 w-3.5 ${active ? 'text-white' : 'text-[#94A3B8]'}`}
 />
 )}
 </span>
 <span className="line-clamp-2 flex-1 leading-snug">{item.title}</span>
 {itemSaved && (
 <Bookmark
 className={`h-3.5 w-3.5 shrink-0 ${
 active ? 'fill-white text-white' : 'fill-amber-400 text-amber-500'
 }`}
 />
 )}
 </button>
 );
 })}
 </div>
 </div>
 );
 })}
 </div>
 </div>
 </aside>

 <article className="min-w-0 space-y-6">
 {!userEmail && showWelcome && (
 <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-teal-900">
 <div className="flex min-w-0 items-center gap-2 text-xs font-semibold">
 <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-600" />
 <span className="truncate">
 Simpan XP, catatan, dan sertifikat ke akun gratis.
 </span>
 </div>
 <div className="flex shrink-0 items-center gap-2">
 {onOpenAuth && (
 <button
 type="button"
 onClick={() => onOpenAuth('register')}
 className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-teal-700"
 >
 <LogIn className="h-3 w-3" /> Daftar
 </button>
 )}
 <button
 type="button"
 onClick={() => setShowWelcome(false)}
 aria-label="Tutup sambutan"
 className="flex h-7 w-7 items-center justify-center rounded-lg text-teal-700 transition hover:bg-teal-100"
 >
 <X className="h-3.5 w-3.5" />
 </button>
 </div>
 </div>
 )}

 {lastVisited && lastVisited.lessonId !== lesson.id && onOpenLastVisited && (
 <button
 type="button"
 onClick={onOpenLastVisited}
 className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#84D8FF] bg-teal-50 px-4 py-3 text-left transition hover:bg-teal-50"
 >
 <div className="flex min-w-0 items-center gap-3">
 <span
 className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black text-white"
 style={{ backgroundColor: lastVisited.trackAccent }}
 >
 <BookOpen className="h-4 w-4" />
 </span>
 <div className="min-w-0">
 <div className="text-[10px] font-black uppercase tracking-wider text-teal-700">
 Lanjutkan Terakhir • {lastVisited.trackName} ({lastVisited.pct}%)
 </div>
 <div className="truncate text-sm font-black text-[#1E293B]">
 {lastVisited.lessonTitle}
 </div>
 </div>
 </div>
 <ChevronRight className="h-5 w-5 shrink-0 text-teal-700" />
 </button>
 )}

 <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9">
 <div className="flex flex-wrap items-center justify-between gap-3">
 <div className="flex flex-wrap items-center gap-2">
 <span
 className="rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white"
 style={{ backgroundColor: track.accent }}
 >
 {track.name} • Bab {currentIndex + 1}/{track.lessons.length}
 </span>
 <span
 className={`rounded-full px-2.5 py-1 text-[11px] font-black uppercase ${
 lesson.level === 'Pemula'
 ? 'bg-emerald-50 text-emerald-700'
 : lesson.level === 'Menengah'
 ? 'bg-[#FFF3D6] text-[#B45309]'
 : 'bg-[#F3E8FF] text-[#7E22CE]'
 }`}
 >
 {lesson.level}
 </span>
 <span className="inline-flex items-center gap-1 text-xs font-bold text-[#64748B]">
 <Clock className="h-3.5 w-3.5" /> {lesson.durationMin} mnt baca
 </span>
 <span className="inline-flex items-center gap-1 text-xs font-extrabold text-teal-700">
 <Zap className="h-3.5 w-3.5 fill-teal-500 text-teal-600" /> +{lesson.xp} XP
 </span>
 </div>

 <div className="flex flex-wrap items-center gap-2">
 {onChangeFontSize && (
 <div
 className="inline-flex items-center overflow-hidden rounded-full border-2 border-[#E2E8F0] bg-[#F8FAFC]"
 role="group"
 aria-label="Ukuran teks bacaan"
 >
 {FONT_SIZE_OPTIONS.map((opt) => (
 <button
 key={opt.value}
 type="button"
 onClick={() => {
 onChangeFontSize(opt.value);
 playTap(soundEnabled);
 }}
 title={opt.title}
 aria-label={opt.title}
 aria-pressed={fontSize === opt.value}
 className={`px-2.5 py-1 text-[11px] font-black transition ${
 fontSize === opt.value
 ? 'bg-teal-600 text-white'
 : 'text-[#475569] hover:bg-[#E2E8F0]/60'
 }`}
 >
 {opt.label}
 </button>
 ))}
 </div>
 )}
 <button
 type="button"
 onClick={() => {
 onToggleBookmark(lesson.id);
 playTap(soundEnabled);
 }}
 aria-label={isBookmarked ? 'Hapus bookmark' : 'Simpan bookmark'}
 className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-black transition ${
 isBookmarked
 ? 'border-amber-300 bg-amber-50 text-amber-700'
 : 'border-[#E2E8F0] bg-white text-[#64748B] hover:border-amber-300 hover:text-amber-600'
 }`}
 >
 <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
 {isBookmarked ? 'Tersimpan' : 'Simpan'}
 </button>
 {isDone && (
 <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
 <CheckCircle2 className="h-4 w-4" /> Selesai
 </span>
 )}
 </div>
 </div>

 <h1 className="mt-5 text-3xl font-black tracking-tight text-[#1E293B] sm:text-4xl">
 {lesson.title}
 </h1>
 <p
 className={`mt-2.5 max-w-3xl font-medium text-[#475569] ${
 fontSize === 'sm'
 ? 'text-sm leading-6'
 : fontSize === 'lg'
 ? 'text-[17.5px] leading-8'
 : 'text-base leading-relaxed'
 }`}
 >
 {lesson.summary}
 </p>

 <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#F1F5F9] pt-5">
 <button
 type="button"
 disabled={!prevLesson}
 onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
 className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-extrabold text-[#334155] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
 >
 <ChevronLeft className="h-4 w-4" /> Sebelumnya
 </button>

 <div className="flex flex-wrap items-center gap-2">
 {!isDone && (
 <button
 type="button"
 onClick={() => onMarkRead(lesson)}
 className="inline-flex items-center gap-1.5 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-xs font-extrabold text-[#334155] transition hover:bg-[#F1F5F9]"
 >
 <Check className="h-4 w-4 text-teal-600" /> Tandai Sudah Dibaca
 </button>
 )}
 <button
 type="button"
 onClick={() => onStartQuiz(lesson)}
 className="inline-flex items-center gap-1.5 rounded-2xl bg-teal-600 px-5 py-2 text-xs font-black uppercase tracking-wide text-white transition hover:bg-teal-700"
 >
 <Play className="h-3.5 w-3.5 fill-white" /> Mulai Kuis (+{lesson.xp} XP)
 </button>
 </div>

 <button
 type="button"
 disabled={!nextLesson}
 onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
 className="inline-flex items-center gap-1.5 rounded-2xl border border-teal-600 bg-teal-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
 >
 Berikutnya <ChevronRight className="h-4 w-4" />
 </button>
 </div>
 </div>

 <div className="space-y-6">
 {lesson.cards.map((card, idx) => (
 <section
 key={card.title}
 className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
 >
 <div className="flex items-center gap-3">
 <span
 className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white"
 style={{ backgroundColor: track.accent }}
 >
 {idx + 1}
 </span>
 <h2 className="text-xl font-black text-[#1E293B]">{card.title}</h2>
 </div>
 <p
 className={`mt-3 max-w-3xl font-medium text-[#475569] ${
 fontSize === 'sm'
 ? 'text-sm leading-6'
 : fontSize === 'lg'
 ? 'text-[17.5px] leading-8'
 : 'text-[15.5px] leading-7'
 }`}
 >
 {card.body}
 </p>

 {card.code && (
 <div className="mt-5">
 <CodeBlock
 code={card.code}
 label={card.codeLabel ?? 'contoh'}
 soundEnabled={soundEnabled}
 />
 </div>
 )}

 {card.tip && (
 <div className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-[#FFE4B5] bg-[#FFF8EB] p-4 text-sm font-semibold text-[#92400E]">
 <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
 <span>{card.tip}</span>
 </div>
 )}
 </section>
 ))}
 </div>

 {supportsWebPlayground && (
 <section className="rounded-3xl border border-[#84D8FF] bg-white p-6 sm:p-8">
 <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
 <div className="flex items-center gap-2.5">
 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
 <Terminal className="h-5 w-5" />
 </span>
 <div>
 <h2 className="text-lg font-black text-[#1E293B]">
 Coba Sendiri ({track.name})
 </h2>
 <p className="text-xs font-semibold text-[#64748B]">
 Edit kode langsung di bawah dan lihat hasilnya secara instan ala W3Schools.
 </p>
 </div>
 </div>
 <div className="flex items-center gap-2">
 <button
 type="button"
 onClick={() => {
 setPlaygroundCode(getStarterPlayground(track.id, lesson.title));
 setJsOutput([]);
 setJsSrcDoc('');
 }}
 className="inline-flex items-center gap-1 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-extrabold text-[#475569] hover:bg-[#F1F5F9]"
 >
 <RotateCcw className="h-3.5 w-3.5" /> Reset
 </button>
 {track.id === 'javascript' && (
 <button
 type="button"
 onClick={handleRunJs}
 className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-4 py-1.5 text-xs font-black text-white hover:bg-teal-700"
 >
 <Play className="h-3.5 w-3.5 fill-white" /> Jalankan
 </button>
 )}
 </div>
 </div>

 <div className="grid gap-4 md:grid-cols-2">
 <textarea
 value={playgroundCode}
 onChange={(e) => setPlaygroundCode(e.target.value)}
 spellCheck={false}
 rows={8}
 className="w-full rounded-2xl border-2 border-[#1E293B] bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:border-teal-500"
 />
 {track.id === 'javascript' ? (
 <div className="flex min-h-[190px] flex-col rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] p-4">
 <div className="mb-2 text-[11px] font-black uppercase tracking-wider text-[#94A3B8]">
 Output Console (Sandbox Aman)
 </div>
 {jsOutput.length === 0 ? (
 <p className="text-xs font-semibold text-[#94A3B8]">
 Klik tombol <strong>Jalankan</strong> untuk melihat hasil console.log().
 </p>
 ) : (
 <pre className="whitespace-pre-wrap font-mono text-xs font-semibold text-[#1E293B]">
 {jsOutput.join('\n')}
 </pre>
 )}
 <p className="mt-auto pt-3 text-[10px] font-bold text-[#94A3B8]">
 Catatan: hindari perulangan tanpa henti (mis. <code>while (true)</code>) agar tab browser tetap lancar.
 </p>
 {jsSrcDoc && (
 <iframe
 ref={jsIframeRef}
 title="Sandbox JavaScript GoSchool"
 sandbox="allow-scripts"
 srcDoc={jsSrcDoc}
 className="hidden"
 />
 )}
 </div>
 ) : (
 <iframe
 title="Pratinjau Live GoSchool"
 sandbox=""
 srcDoc={playgroundCode}
 className="h-full min-h-[190px] w-full rounded-2xl border-2 border-[#E2E8F0] bg-white"
 />
 )}
 </div>
 </section>
 )}

 {track.id === 'sql' && <SqlPlayground soundEnabled={soundEnabled} />}
 {(track.id === 'html' || track.id === 'css' || track.id === 'javascript') && (
 <WebPlayground trackId={track.id} />
 )}

 {/* Personal Notes per lesson */}
 <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
 <div className="mb-3 flex items-center gap-2">
 <NotebookPen className="h-5 w-5 text-teal-700" />
 <h2 className="text-lg font-black text-[#1E293B]">Catatan Pribadi Bab Ini</h2>
 </div>
 <textarea
 value={notes[lesson.id] ?? ''}
 onChange={(e) => onSaveNote(lesson.id, e.target.value)}
 rows={3}
 placeholder="Tulis rangkuman, trik, atau hal penting versimu sendiri (tersimpan otomatis di akun cloud-mu)..."
 className="w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#1E293B] outline-none transition focus:border-teal-500 focus:bg-white"
 />
 </section>

 {project && (
 <section
 className={`rounded-3xl border p-6 sm:p-8 ${
 projectDone ? 'border-emerald-200 bg-emerald-50' : 'border-[#E2E8F0] bg-white'
 }`}
 >
 <div className="flex flex-wrap items-start justify-between gap-4">
 <div className="flex items-start gap-3">
 <span
 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
 style={{ backgroundColor: projectDone ? '#0d9488' : track.accent }}
 >
 <Hammer className="h-5 w-5" />
 </span>
 <div>
 <div className="flex flex-wrap items-center gap-2">
 <span className="text-[11px] font-black uppercase tracking-wider text-[#64748B]">
 Proyek Mini {track.name}
 </span>
 <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-black uppercase text-[#475569]">
 {project.level}
 </span>
 <span className="text-[11px] font-bold text-[#64748B]">
 ({checkedSteps.length}/{project.steps.length} langkah)
 </span>
 </div>
 <h2 className="mt-1 text-xl font-black text-[#1E293B]">{project.title}</h2>
 <p className="mt-1 text-sm font-medium text-[#475569]">{project.goal}</p>
 </div>
 </div>
 <div className="flex flex-wrap items-center gap-2">
 {project.starter && (
 <button
 type="button"
 onClick={() => handleCopyStarter(project.starter!)}
 className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-extrabold text-[#334155]"
 >
 {copiedStarter ? (
 <>
 <Check className="h-3.5 w-3.5 text-teal-600" /> Tersalin
 </>
 ) : (
 <>
 <Copy className="h-3.5 w-3.5" /> Salin Starter
 </>
 )}
 </button>
 )}
 <button
 type="button"
 onClick={() => {
 onToggleProject(project.id);
 playTap(soundEnabled);
 }}
 className={`inline-flex items-center gap-1.5 rounded-2xl border-b px-4 py-2 text-xs font-black transition ${
 projectDone
 ? 'border-emerald-300 bg-teal-600 text-white'
 : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:bg-[#F1F5F9]'
 }`}
 >
 <CheckCircle2 className="h-4 w-4" />
 {projectDone ? 'Proyek Selesai' : 'Tandai Selesai'}
 </button>
 </div>
 </div>
 <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
 {project.steps.map((s, i) => {
 const stepDone = checkedSteps.includes(i);
 return (
 <li key={s}>
 <button
 type="button"
 onClick={() => {
 onToggleProjectStep(project.id, i, project.steps.length);
 playTap(soundEnabled);
 }}
 className={`flex h-full w-full items-start gap-2.5 rounded-2xl border-2 p-3 text-left text-xs font-bold transition ${
 stepDone
 ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
 : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-teal-400'
 }`}
 >
 <span
 className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-black text-white"
 style={{ backgroundColor: stepDone ? '#0d9488' : track.accent }}
 >
 {stepDone ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : i + 1}
 </span>
 <span className={stepDone ? 'line-through opacity-80' : ''}>{s}</span>
 </button>
 </li>
 );
 })}
 </ul>
 </section>
 )}

 <section className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
 <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
 <div>
 <h2 className="text-xl font-black text-[#1E293B]">Latihan Cepat</h2>
 <p className="text-xs font-semibold text-[#64748B]">
 Jawabanmu otomatis tercatat ke statistik akurasi & Ulasan Kesalahan.
 </p>
 </div>
 <button
 type="button"
 onClick={() => onStartQuiz(lesson)}
 className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-5 py-2.5 text-xs font-black uppercase tracking-wide text-white hover:bg-teal-700"
 >
 <Zap className="h-4 w-4 fill-white" /> Mode Kuis (+{lesson.xp} XP)
 </button>
 </div>

 <div className="space-y-4">
 {lesson.questions.map((q, qi) => {
 const picked = quickAnswers[q.id];
 const answered = picked !== undefined;
 const ok = picked === q.correctIndex;
 return (
 <div
 key={q.id}
 className="rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] p-5"
 >
 <div className="text-sm font-black text-[#1E293B]">
 {qi + 1}. {q.prompt}
 </div>
 {q.code && (
 <div className="mt-3">
 <CodeBlock code={q.code} soundEnabled={soundEnabled} />
 </div>
 )}
 <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
 {q.options.map((opt, oi) => {
 const isPicked = picked === oi;
 const isRight = answered && oi === q.correctIndex;
 const isWrong = answered && isPicked && !isRight;
 return (
 <button
 key={opt}
 type="button"
 disabled={answered}
 onClick={() => handleSelectQuickAnswer(q.id, oi, q.correctIndex)}
 className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition ${
 isRight
 ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
 : isWrong
 ? 'border-[#CC3232] bg-[#FFE8E8] text-[#B91C1C]'
 : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-teal-400'
 }`}
 >
 {opt}
 </button>
 );
 })}
 </div>
 {answered && (
 <p
 className={`mt-3 text-xs font-bold ${
 ok ? 'text-emerald-700' : 'text-[#B91C1C]'
 }`}
 >
 {ok ? 'Benar! ' : 'Kurang tepat. '}
 {q.explanation}
 </p>
 )}
 </div>
 );
 })}
 </div>
 </section>

 <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
 <button
 type="button"
 disabled={!prevLesson}
 onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
 className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-extrabold text-[#334155] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
 >
 <ChevronLeft className="h-4 w-4" />
 {prevLesson ? prevLesson.title : 'Awal Modul'}
 </button>
 <button
 type="button"
 disabled={!nextLesson}
 onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
 className="inline-flex items-center gap-1.5 rounded-2xl border border-teal-600 bg-teal-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
 >
 {nextLesson ? nextLesson.title : 'Akhir Modul'}
 <ChevronRight className="h-4 w-4" />
 </button>
 </div>
 </article>
 </div>
 </div>
 );
}
