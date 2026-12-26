import { useEffect, useMemo, useRef, useState } from 'react';
import { BookMarked, BookOpen, Search, X } from 'lucide-react';
import { CHEATSHEETS } from '../data/cheatsheets';
import type { Track } from '../data/types';

interface SearchModalProps {
 open: boolean;
 tracks: Track[];
 onClose: () => void;
 onJumpToLesson: (trackId: string, lessonId: string) => void;
 onOpenCheatsheet?: (trackId?: string) => void;
}

interface SearchHit {
 kind: 'lesson' | 'cheatsheet';
 key: string;
 trackId: string;
 trackName: string;
 trackAccent: string;
 lessonId?: string;
 title: string;
 meta: string;
 summary: string;
}

export function SearchModal({
 open,
 tracks,
 onClose,
 onJumpToLesson,
 onOpenCheatsheet,
}: SearchModalProps) {
 const [query, setQuery] = useState('');
 const [activeIndex, setActiveIndex] = useState(0);
 const inputRef = useRef<HTMLInputElement>(null);

 const allLessons = useMemo<SearchHit[]>(() => {
 return tracks.flatMap((t) =>
 t.lessons.map((l) => ({
 kind: 'lesson' as const,
 key: `lesson-${t.id}-${l.id}`,
 trackId: t.id,
 trackName: t.name,
 trackAccent: t.accent,
 lessonId: l.id,
 title: l.title,
 meta: l.level,
 summary: l.summary,
 })),
 );
 }, [tracks]);

 const allCheatsheets = useMemo<SearchHit[]>(() => {
 return CHEATSHEETS.map((cs) => ({
 kind: 'cheatsheet' as const,
 key: `cs-${cs.trackId}`,
 trackId: cs.trackId,
 trackName: cs.trackName,
 trackAccent: cs.accent,
 title: `Referensi / Cheatsheet ${cs.trackName}`,
 meta: `${cs.items.length} sintaks`,
 summary: cs.items
 .slice(0, 3)
 .map((i) => i.syntax)
 .join(' • '),
 }));
 }, []);

 const results = useMemo<SearchHit[]>(() => {
 const q = query.trim().toLowerCase();
 if (!q) return [...allLessons.slice(0, 10), ...allCheatsheets.slice(0, 4)];

 const lessonHits = tracks.flatMap((t) =>
 t.lessons
 .filter((l) => {
 const hay = [t.name, l.title, l.summary, l.level, ...l.cards.map((c) => c.title)]
 .join(' ')
 .toLowerCase();
 return hay.includes(q);
 })
 .map((l) => ({
 kind: 'lesson' as const,
 key: `lesson-${t.id}-${l.id}`,
 trackId: t.id,
 trackName: t.name,
 trackAccent: t.accent,
 lessonId: l.id,
 title: l.title,
 meta: l.level,
 summary: l.summary,
 })),
 );

 const csHits = CHEATSHEETS.filter((cs) => {
 const hay = [
 cs.trackName,
 'cheatsheet referensi',
 ...cs.items.map((i) => `${i.syntax} ${i.desc}`),
 ]
 .join(' ')
 .toLowerCase();
 return hay.includes(q);
 }).map((cs) => ({
 kind: 'cheatsheet' as const,
 key: `cs-${cs.trackId}`,
 trackId: cs.trackId,
 trackName: cs.trackName,
 trackAccent: cs.accent,
 title: `Referensi / Cheatsheet ${cs.trackName}`,
 meta: `${cs.items.length} sintaks`,
 summary: cs.items
 .slice(0, 3)
 .map((i) => i.syntax)
 .join(' • '),
 }));

 return [...lessonHits, ...csHits].slice(0, 24);
 }, [allLessons, query, tracks]);

 useEffect(() => {
 if (open) {
 setQuery('');
 setActiveIndex(0);
 setTimeout(() => inputRef.current?.focus(), 40);
 }
 }, [open]);

 useEffect(() => {
 setActiveIndex(0);
 }, [query]);

 const handleSelect = (hit: SearchHit) => {
 if (hit.kind === 'lesson' && hit.lessonId) {
 onJumpToLesson(hit.trackId, hit.lessonId);
 } else if (hit.kind === 'cheatsheet' && onOpenCheatsheet) {
 onOpenCheatsheet(hit.trackId);
 }
 onClose();
 };

 useEffect(() => {
 if (!open) return;
 const onKey = (e: KeyboardEvent) => {
 if (e.key === 'Escape') {
 onClose();
 } else if (e.key === 'ArrowDown' && results.length > 0) {
 e.preventDefault();
 setActiveIndex((i) => (i + 1) % results.length);
 } else if (e.key === 'ArrowUp' && results.length > 0) {
 e.preventDefault();
 setActiveIndex((i) => (i - 1 + results.length) % results.length);
 } else if (e.key === 'Enter' && results[activeIndex]) {
 e.preventDefault();
 handleSelect(results[activeIndex]);
 }
 };
 window.addEventListener('keydown', onKey);
 return () => window.removeEventListener('keydown', onKey);
 }, [open, onClose, results, activeIndex]);

 if (!open) return null;

 return (
 <div
 className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/55 px-4 pt-16 backdrop-blur-sm"
 onClick={onClose}
 >
 <div
 role="dialog"
 aria-modal="true"
 aria-label="Pencarian global GoSchool"
 className="animate-pop w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
 onClick={(e) => e.stopPropagation()}
 >
 <div className="flex items-center gap-3 border-b-2 border-[#E2E8F0] px-5 py-4">
 <Search className="h-5 w-5 shrink-0 text-[#94A3B8]" />
 <input
 ref={inputRef}
 type="text"
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 placeholder={`Cari di ${allLessons.length} modul & ${allCheatsheets.length} referensi...`}
 className="w-full bg-transparent text-sm font-bold text-[#1E293B] outline-none placeholder:text-[#94A3B8]"
 />
 <button
 type="button"
 onClick={onClose}
 aria-label="Tutup pencarian"
 className="flex h-8 w-8 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9]"
 >
 <X className="h-4 w-4" />
 </button>
 </div>

 <div className="max-h-[60vh] overflow-y-auto p-3">
 {results.length === 0 ? (
 <div className="px-4 py-10 text-center text-sm font-bold text-[#64748B]">
 Tidak ditemukan materi atau referensi untuk "{query}".
 </div>
 ) : (
 <div className="space-y-1.5">
 {results.map((hit, idx) => (
 <button
 key={hit.key}
 type="button"
 onMouseEnter={() => setActiveIndex(idx)}
 onClick={() => handleSelect(hit)}
 className={`flex w-full items-start gap-3 rounded-2xl px-3.5 py-3 text-left transition ${
 idx === activeIndex ? 'bg-teal-50' : 'hover:bg-[#F1F5F9]'
 }`}
 >
 <span
 className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white"
 style={{ backgroundColor: hit.trackAccent }}
 >
 {hit.kind === 'cheatsheet' ? (
 <BookMarked className="h-4 w-4" />
 ) : (
 <BookOpen className="h-4 w-4" />
 )}
 </span>
 <div className="min-w-0 flex-1">
 <div className="flex flex-wrap items-center gap-2">
 <span className="text-sm font-black text-[#1E293B]">{hit.title}</span>
 <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-black uppercase text-[#475569]">
 {hit.kind === 'cheatsheet' ? 'Referensi' : hit.trackName}
 </span>
 <span className="text-[10px] font-bold text-[#94A3B8]">{hit.meta}</span>
 </div>
 <p className="mt-0.5 truncate text-xs font-medium text-[#64748B]">
 {hit.summary}
 </p>
 </div>
 </button>
 ))}
 </div>
 )}
 </div>

 <div className="flex items-center justify-between border-t-2 border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2 text-[11px] font-bold text-[#64748B]">
 <span>↑ ↓ pilih • Enter buka • Esc tutup</span>
 <span>{results.length} hasil</span>
 </div>
 </div>
 </div>
 );
}
