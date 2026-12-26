import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Track } from '../data/types';

interface LanguageStripProps {
 tracks: Track[];
 activeTrackId: string;
 onSelectTrack: (trackId: string) => void;
}

export function LanguageStrip({ tracks, activeTrackId, onSelectTrack }: LanguageStripProps) {
 const scrollRef = useRef<HTMLDivElement>(null);
 const activeBtnRef = useRef<HTMLButtonElement>(null);

 useEffect(() => {
 activeBtnRef.current?.scrollIntoView({
 behavior: 'smooth',
 inline: 'center',
 block: 'nearest',
 });
 }, [activeTrackId]);

 const scrollByAmount = (delta: number) => {
 scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
 };

 return (
 <div className="border-b border-slate-200/80 bg-white">
 <div className="mx-auto flex max-w-[1360px] items-center gap-1.5 px-3 py-2 sm:px-6">
 <button
 type="button"
 onClick={() => scrollByAmount(-260)}
 aria-label="Geser bahasa ke kiri"
 className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
 >
 <ChevronLeft className="h-4 w-4" />
 </button>

 <div
 ref={scrollRef}
 className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto scroll-smooth"
 >
 {tracks.map((track) => {
 const active = track.id === activeTrackId;
 return (
 <button
 key={track.id}
 ref={active ? activeBtnRef : undefined}
 type="button"
 onClick={() => onSelectTrack(track.id)}
 className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-bold transition ${
 active
 ? 'border-transparent text-white shadow-sm'
 : 'border-slate-200/80 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
 }`}
 style={active ? { backgroundColor: track.accent } : undefined}
 >
 {!active && (
 <span
 className="h-1.5 w-1.5 rounded-full"
 style={{ backgroundColor: track.accent }}
 />
 )}
 <span>{track.name}</span>
 </button>
 );
 })}
 </div>

 <button
 type="button"
 onClick={() => scrollByAmount(260)}
 aria-label="Geser bahasa ke kanan"
 className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
 >
 <ChevronRight className="h-4 w-4" />
 </button>
 </div>
 </div>
 );
}
