import { useCallback, useEffect, useMemo, useState } from 'react';
import {
 CheckCircle2,
 ChevronLeft,
 ChevronRight,
 Layers,
 RotateCcw,
 RotateCw,
 Shuffle,
 X,
} from 'lucide-react';
import type { Track } from '../data/types';
import { playTap } from '../utils/sound';

interface FlashcardModalProps {
 open: boolean;
 track: Track;
 soundEnabled: boolean;
 isLoggedIn?: boolean;
 savedMarks?: Record<string, 'known' | 'review'>;
 onUpdateMark?: (cardId: string, status: 'known' | 'review') => void;
 onClose: () => void;
}

type CardMark = 'known' | 'review';
type FilterMode = 'all' | 'due' | 'review' | 'known';

interface SrsRecord {
 intervalDays: number;
 dueAt: number;
}

const SRS_KEY = 'goschool_flashcard_srs';
const DAY_MS = 24 * 60 * 60 * 1000;

function loadSrs(): Record<string, SrsRecord> {
 try {
 const raw = window.localStorage.getItem(SRS_KEY);
 if (!raw) return {};
 const parsed = JSON.parse(raw);
 return parsed && typeof parsed === 'object' ? parsed : {};
 } catch {
 return {};
 }
}

function formatDueLabel(rec: SrsRecord | undefined): string | null {
 if (!rec) return null;
 const diffDays = Math.ceil((rec.dueAt - Date.now()) / DAY_MS);
 if (diffDays <= 0) return 'Jatuh tempo';
 if (diffDays === 1) return 'Ulang besok';
 return 'Ulang ' + diffDays + ' hari lagi';
}

export function FlashcardModal({
 open,
 track,
 soundEnabled,
 isLoggedIn = false,
 savedMarks,
 onUpdateMark,
 onClose,
}: FlashcardModalProps) {
 const baseCards = useMemo(
 () =>
 track.lessons.flatMap((l) =>
 l.cards.map((c, ci) => ({
 id: `${l.id}-${ci}`,
 lessonTitle: l.title,
 level: l.level,
 front: c.title,
 back: c.body,
 tip: c.tip,
 code: c.code,
 })),
 ),
 [track],
 );

 const [localMarks, setLocalMarks] = useState<Record<string, CardMark>>({});
 const [srsMap, setSrsMap] = useState<Record<string, SrsRecord>>(() => loadSrs());
 const marks = savedMarks ?? localMarks;

 const [filterMode, setFilterMode] = useState<FilterMode>('all');
 const [order, setOrder] = useState<number[]>([]);
 const [index, setIndex] = useState(0);
 const [flipped, setFlipped] = useState(false);

 const filteredIndices = useMemo(() => {
 const all = baseCards.map((_, i) => i);
 if (filterMode === 'all') return all;
 if (filterMode === 'due') {
 const now = Date.now();
 return all.filter((i) => {
 const rec = srsMap[baseCards[i].id];
 return rec ? rec.dueAt <= now : marks[baseCards[i].id] === 'review';
 });
 }
 return all.filter((i) => marks[baseCards[i].id] === filterMode);
 }, [baseCards, filterMode, marks, srsMap]);

 useEffect(() => {
 setFilterMode('all');
 }, [track.id, open]);

 useEffect(() => {
 setOrder(filteredIndices);
 setIndex(0);
 setFlipped(false);
 }, [track.id, filterMode, open, filteredIndices.length]);

 const safeOrder =
 order.length === filteredIndices.length && order.every((i) => i < baseCards.length)
 ? order
 : filteredIndices;

 const handlePrev = useCallback(() => {
 if (safeOrder.length === 0) return;
 setIndex((i) => (i - 1 + safeOrder.length) % safeOrder.length);
 setFlipped(false);
 playTap(soundEnabled);
 }, [safeOrder.length, soundEnabled]);

 const handleNext = useCallback(() => {
 if (safeOrder.length === 0) return;
 setIndex((i) => (i + 1) % safeOrder.length);
 setFlipped(false);
 playTap(soundEnabled);
 }, [safeOrder.length, soundEnabled]);

 useEffect(() => {
 if (!open) return;
 const onKey = (e: KeyboardEvent) => {
 if (e.key === 'Escape') {
 onClose();
 } else if (e.key === 'ArrowRight') {
 e.preventDefault();
 handleNext();
 } else if (e.key === 'ArrowLeft') {
 e.preventDefault();
 handlePrev();
 } else if (e.key === ' ') {
 e.preventDefault();
 setFlipped((f) => !f);
 playTap(soundEnabled);
 }
 };
 window.addEventListener('keydown', onKey);
 return () => window.removeEventListener('keydown', onKey);
 }, [open, onClose, handleNext, handlePrev, soundEnabled]);

 if (!open || baseCards.length === 0) return null;

 const knownCount = baseCards.filter((c) => marks[c.id] === 'known').length;
 const reviewCount = baseCards.filter((c) => marks[c.id] === 'review').length;
 const dueCount = baseCards.filter((c) => { const rec = srsMap[c.id]; return rec ? rec.dueAt <= Date.now() : marks[c.id] === 'review'; }).length;
 const hasActiveCard = safeOrder.length > 0;
 const card = hasActiveCard ? baseCards[safeOrder[index % safeOrder.length]] : null;
 const currentMark = card ? marks[card.id] : undefined;
 const currentDueLabel = card ? formatDueLabel(srsMap[card.id]) : null;

 const handleShuffle = () => {
 const next = [...safeOrder];
 for (let i = next.length - 1; i > 0; i--) {
 const j = Math.floor(Math.random() * (i + 1));
 [next[i], next[j]] = [next[j], next[i]];
 }
 setOrder(next);
 setIndex(0);
 setFlipped(false);
 playTap(soundEnabled);
 };

 const handleMark = (status: CardMark) => {
 if (!card) return;
 if (onUpdateMark) {
 onUpdateMark(card.id, status);
 } else {
 setLocalMarks((prev) => ({ ...prev, [card.id]: status }));
 }
 setSrsMap((prev) => {
 const old = prev[card.id];
 const nextInterval =
 status === 'review'
 ? 1
 : !old || old.intervalDays < 1
 ? 3
 : old.intervalDays < 3
 ? 3
 : old.intervalDays < 7
 ? 7
 : 14;
 const next = {
 ...prev,
 [card.id]: {
 intervalDays: nextInterval,
 dueAt: Date.now() + nextInterval * DAY_MS,
 },
 };
 try {
 window.localStorage.setItem(SRS_KEY, JSON.stringify(next));
 } catch {
 // ignore quota errors
 }
 return next;
 });
 playTap(soundEnabled);
 if (filterMode === 'all') {
 handleNext();
 } else {
 setFlipped(false);
 }
 };

 return (
 <div
 className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
 onClick={onClose}
 >
 <div
 role="dialog"
 aria-modal="true"
 aria-label={`Flashcard ${track.name}`}
 className="animate-pop w-full max-w-xl rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
 onClick={(e) => e.stopPropagation()}
 >
 <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
 <div className="flex items-center gap-2">
 <span
 className="flex h-8 w-8 items-center justify-center rounded-xl text-white"
 style={{ backgroundColor: track.accent }}
 >
 <Layers className="h-4 w-4" />
 </span>
 <div>
 <h2 className="text-base font-black text-[#1E293B]">Flashcard {track.name}</h2>
 <p className="text-[11px] font-bold text-[#64748B]">
 {hasActiveCard
 ? `Kartu ${(index % safeOrder.length) + 1}/${safeOrder.length}`
 : '0 kartu'}{' '}
 • {isLoggedIn ? 'Tersimpan di akun' : 'Sesi aktif'}
 </p>
 </div>
 </div>
 <div className="flex items-center gap-2">
 <button
 type="button"
 disabled={!hasActiveCard}
 onClick={handleShuffle}
 className="inline-flex items-center gap-1 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-extrabold text-[#475569] hover:border-teal-400 disabled:opacity-40"
 >
 <Shuffle className="h-3.5 w-3.5" /> Acak
 </button>
 <button
 type="button"
 onClick={onClose}
 aria-label="Tutup flashcard"
 className="flex h-8 w-8 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9]"
 >
 <X className="h-4 w-4" />
 </button>
 </div>
 </div>

 {/* Filter pills */}
 <div className="mb-3 flex flex-wrap gap-1.5">
 {(
 [
 { id: 'all' as FilterMode, label: `Semua (${baseCards.length})` },
 { id: 'due' as FilterMode, label: `Jatuh Tempo (${dueCount})` },
 { id: 'review' as FilterMode, label: `Perlu Ulangi (${reviewCount})` },
 { id: 'known' as FilterMode, label: `Sudah Paham (${knownCount})` },
 ]
 ).map((tab) => (
 <button
 key={tab.id}
 type="button"
 onClick={() => {
 setFilterMode(tab.id);
 playTap(soundEnabled);
 }}
 className={`rounded-xl border-2 px-3 py-1 text-[11px] font-black transition ${
 filterMode === tab.id
 ? tab.id === 'review'
 ? 'border-[#D97706] bg-[#FFF3D6] text-[#B45309]'
 : tab.id === 'known'
 ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
 : 'border-teal-600 bg-teal-50 text-teal-700'
 : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] hover:border-[#CBD5E1]'
 }`}
 >
 {tab.label}
 </button>
 ))}
 </div>

 {!card ? (
 <div className="flex min-h-[220px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center">
 <p className="text-sm font-black text-[#475569]">
 Belum ada kartu di kategori{' '}
 {filterMode === 'due' ? 'Jatuh Tempo' : filterMode === 'review' ? 'Perlu Ulangi' : 'Sudah Paham'}.
 </p>
 <button
 type="button"
 onClick={() => setFilterMode('all')}
 className="mt-3 rounded-xl border-b-2 border-teal-600 bg-teal-600 px-4 py-2 text-xs font-black text-white"
 >
 Tampilkan Semua Kartu
 </button>
 </div>
 ) : (
 <>
 <button
 type="button"
 onClick={() => {
 setFlipped((f) => !f);
 playTap(soundEnabled);
 }}
 className={`flex min-h-[240px] w-full flex-col items-center justify-center rounded-3xl border p-6 text-center transition ${
 flipped
 ? 'border-[#84D8FF] bg-teal-50'
 : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-teal-400'
 }`}
 >
 <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
 <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#64748B]">
 {flipped ? 'Penjelasan Ringkas' : `${card.level} • ${card.lessonTitle}`}
 </span>
 {currentMark && (
 <span
 className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${
 currentMark === 'known'
 ? 'bg-emerald-50 text-emerald-800'
 : 'bg-[#FFF3D6] text-[#B45309]'
 }`}
 >
 {currentMark === 'known' ? 'Paham' : 'Perlu Ulangi'}
 </span>
 )}
 {currentDueLabel && (
 <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
 {currentDueLabel}
 </span>
 )}
 </div>
 {!flipped ? (
 <>
 <h3 className="text-2xl font-black text-[#1E293B]">{card.front}</h3>
 <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
 <RotateCw className="h-3.5 w-3.5" /> Klik atau tekan Spasi untuk membalik
 </p>
 </>
 ) : (
 <div className="space-y-3 text-left">
 <p className="text-sm font-semibold leading-relaxed text-[#1E293B]">
 {card.back}
 </p>
 {card.code && (
 <pre className="max-h-28 overflow-auto rounded-xl bg-[#0F172A] p-3 font-mono text-[11px] text-sky-300">
 <code>{card.code}</code>
 </pre>
 )}
 {card.tip && (
 <p className="rounded-xl bg-[#FFF8EB] p-2.5 text-xs font-bold text-[#92400E]">
 Tips: {card.tip}
 </p>
 )}
 </div>
 )}
 </button>

 <div className="mt-3 grid grid-cols-2 gap-2">
 <button
 type="button"
 onClick={() => handleMark('review')}
 className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-black transition ${
 currentMark === 'review'
 ? 'border-[#D97706] bg-[#FFF3D6] text-[#B45309]'
 : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F59E0B] hover:text-[#B45309]'
 }`}
 >
 <RotateCcw className="h-3.5 w-3.5" /> Perlu Ulangi
 </button>
 <button
 type="button"
 onClick={() => handleMark('known')}
 className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-black transition ${
 currentMark === 'known'
 ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
 : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0d9488] hover:text-emerald-800'
 }`}
 >
 <CheckCircle2 className="h-3.5 w-3.5" /> Sudah Paham
 </button>
 </div>

 <div className="mt-4 flex items-center justify-between gap-2">
 <button
 type="button"
 onClick={handlePrev}
 className="inline-flex items-center gap-1 rounded-2xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-extrabold text-[#334155] hover:bg-[#F8FAFC]"
 >
 <ChevronLeft className="h-4 w-4" /> Sebelumnya
 </button>
 <button
 type="button"
 onClick={() => {
 setFlipped((f) => !f);
 playTap(soundEnabled);
 }}
 className="rounded-2xl bg-teal-600 px-4 py-2 text-xs font-black text-white"
 >
 {flipped ? 'Lihat Judul' : 'Balik Kartu'}
 </button>
 <button
 type="button"
 onClick={handleNext}
 className="inline-flex items-center gap-1 rounded-2xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-extrabold text-[#334155] hover:bg-[#F8FAFC]"
 >
 Berikutnya <ChevronRight className="h-4 w-4" />
 </button>
 </div>
 </>
 )}
 <p className="mt-2.5 text-center text-[11px] font-bold text-[#94A3B8]">
 Pintasan: ← / → pindah kartu • Spasi balik • Esc tutup
 </p>
 </div>
 </div>
 );
}
