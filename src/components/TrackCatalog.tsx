import { useMemo, useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Search, X } from 'lucide-react';
import type { Track, TrackCategory } from '../data/types';
import { CATEGORY_LABELS } from '../data';
import { isTrackCertificateUnlocked } from '../store/progress';

interface TrackCatalogProps {
 tracks: Track[];
 completedLessons: string[];
 perfectLessons?: string[];
 bossScores?: Record<string, number>;
 activeTrackId: string;
 onSelectTrack: (trackId: string) => void;
 onOpenCertificate: (track: Track) => void;
}

export function TrackCatalog({
 tracks,
 completedLessons,
 perfectLessons = [],
 bossScores,
 activeTrackId,
 onSelectTrack,
 onOpenCertificate,
}: TrackCatalogProps) {
 const [query, setQuery] = useState('');
 const [category, setCategory] = useState<'all' | TrackCategory>('all');

 const categories: ('all' | TrackCategory)[] = [
 'all',
 'web',
 'backend',
 'mobile',
 'system',
 'data',
 'tools',
 ];

 const filtered = useMemo(() => {
 const q = query.trim().toLowerCase();
 return tracks.filter((t) => {
 const catOk = category === 'all' || t.category === category;
 const qOk =
 !q ||
 t.name.toLowerCase().includes(q) ||
 t.tagline.toLowerCase().includes(q) ||
 t.category.toLowerCase().includes(q);
 return catOk && qOk;
 });
 }, [tracks, query, category]);

 return (
 <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
 <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
 <div>
 <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
 Pilih Bahasa & Teknologi
 </h1>
 <p className="mt-1 text-sm font-semibold text-[#64748B]">
 {tracks.length} jalur lengkap dari Pemula sampai Mahir — masing-masing punya sertifikat kelulusan unik.
 </p>
 </div>
 <div className="relative w-full sm:w-80">
 <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
 <input
 type="text"
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 placeholder="Cari bahasa..."
 className="w-full rounded-2xl border-2 border-[#E2E8F0] bg-white py-2.5 pl-10 pr-9 text-sm font-bold text-[#1E293B] outline-none transition focus:border-teal-500"
 />
 {query && (
 <button
 type="button"
 onClick={() => setQuery('')}
 aria-label="Hapus pencarian"
 className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#334155]"
 >
 <X className="h-3.5 w-3.5" />
 </button>
 )}
 </div>
 </div>

 <div className="mb-6 flex flex-wrap gap-2">
 {categories.map((cat) => {
 const active = category === cat;
 return (
 <button
 key={cat}
 type="button"
 onClick={() => setCategory(cat)}
 className={`rounded-2xl border-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition ${
 active
 ? 'border-teal-600 border-b bg-teal-600 text-white'
 : 'border-[#E2E8F0] border-b bg-white text-[#475569] hover:bg-[#F8FAFC]'
 }`}
 >
 {CATEGORY_LABELS[cat]}
 </button>
 );
 })}
 </div>

 <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
 {filtered.map((track) => {
 const doneCount = track.lessons.filter((l) => completedLessons.includes(l.id)).length;
 const total = track.lessons.length;
 const pct = Math.round((doneCount / total) * 100);
 const isCurrent = track.id === activeTrackId;
 const isDone = isTrackCertificateUnlocked(track, completedLessons, perfectLessons, bossScores);

 return (
 <div
 key={track.id}
 onClick={() => onSelectTrack(track.id)}
 role="button"
 tabIndex={0}
 onKeyDown={(e) => {
 if (e.key === 'Enter' || e.key === ' ') {
 e.preventDefault();
 onSelectTrack(track.id);
 }
 }}
 className={`group flex h-full cursor-pointer flex-col rounded-3xl border bg-white p-5 text-left transition hover:-translate-y-0.5 ${
 isCurrent ? 'border-teal-500' : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
 }`}
 >
 <div className="flex items-start justify-between gap-3">
 <div
 className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-white p-2 shadow-sm transition group-hover:scale-105"
 style={{ borderColor: `${track.accent}33`, backgroundColor: `${track.accent}0D` }}
 >
 <img
 src={`/track-icons/${track.id}.svg`}
 alt={`Logo ${track.name}`}
 loading="lazy"
 className="h-8 w-8 object-contain"
 />
 </div>
 <div className="flex items-center gap-1.5">
 {isDone ? (
 <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
 <CheckCircle2 className="h-3.5 w-3.5" /> Tamat
 </span>
 ) : isCurrent ? (
 <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-extrabold text-teal-700">
 Aktif
 </span>
 ) : (
 <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-extrabold text-[#64748B]">
 {CATEGORY_LABELS[track.category]}
 </span>
 )}
 </div>
 </div>

 <h2 className="mt-4 text-xl font-black text-[#1E293B]">{track.name}</h2>
 <p className="mt-1 flex-1 text-sm font-medium leading-relaxed text-[#64748B]">
 {track.tagline}
 </p>

 <div className="mt-4">
 <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold text-[#64748B]">
 <span>
 {doneCount}/{total} pelajaran
 </span>
 <span>{pct}%</span>
 </div>
 <div className="h-3 overflow-hidden rounded-full bg-[#E2E8F0]">
 <div
 className="h-full rounded-full transition-all duration-300"
 style={{ width: `${pct}%`, backgroundColor: isDone ? '#0d9488' : track.accent }}
 />
 </div>
 </div>

 <div className="mt-4 flex items-center justify-between gap-2">
 <div className="flex items-center gap-1 text-sm font-extrabold text-teal-600 transition group-hover:translate-x-0.5">
 <span>
 {doneCount === 0 ? 'Mulai jalur' : isDone ? 'Ulas materi' : 'Lanjut belajar'}
 </span>
 <ArrowRight className="h-4 w-4" />
 </div>

 {isDone && (
 <button
 type="button"
 onClick={(e) => {
 e.stopPropagation();
 onOpenCertificate(track);
 }}
 className="inline-flex items-center gap-1 rounded-xl border-b-2 border-emerald-300 bg-teal-600 px-3 py-1.5 text-[11px] font-black text-white transition hover:bg-teal-700"
 >
 <Award className="h-3.5 w-3.5" /> Sertifikat
 </button>
 )}
 </div>
 </div>
 );
 })}
 </div>

 {filtered.length === 0 && (
 <div className="rounded-3xl border-2 border-dashed border-[#CBD5E1] bg-white p-10 text-center">
 <p className="text-base font-extrabold text-[#475569]">
 Tidak ada bahasa yang cocok dengan pencarianmu.
 </p>
 <p className="mt-1 text-xs font-semibold text-[#94A3B8]">
 Coba kata kunci lain atau tampilkan semua kategori.
 </p>
 <button
 type="button"
 onClick={() => {
 setQuery('');
 setCategory('all');
 }}
 className="mt-4 inline-flex items-center gap-1.5 rounded-xl border-b-2 border-teal-600 bg-teal-600 px-4 py-2 text-xs font-black text-white transition hover:bg-teal-700"
 >
 Reset Filter
 </button>
 </div>
 )}
 </section>
 );
}
