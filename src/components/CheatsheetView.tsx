import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Check, Copy, Search } from 'lucide-react';
import { CHEATSHEETS } from '../data/cheatsheets';
import { copyTextSafely } from '../utils/clipboard';
import { playTap } from '../utils/sound';

interface CheatsheetViewProps {
  soundEnabled: boolean;
  initialTrackId?: string | null;
}

const SAVED_CS_KEY = 'goschool_saved_cheatsheets';

function loadSavedItems(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_CS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function CheatsheetView({ soundEnabled, initialTrackId }: CheatsheetViewProps) {
  const [query, setQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<string>(initialTrackId || 'all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savedKeys, setSavedKeys] = useState<string[]>(() => loadSavedItems());

  useEffect(() => {
    if (initialTrackId) {
      setSelectedTrack(initialTrackId);
      setQuery('');
    }
  }, [initialTrackId]);

  const toggleSave = (key: string) => {
    setSavedKeys((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      try {
        window.localStorage.setItem(SAVED_CS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    playTap(soundEnabled);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEATSHEETS.filter(
      (cs) => selectedTrack === 'all' || selectedTrack === 'saved' || cs.trackId === selectedTrack,
    )
      .map((cs) => ({
        ...cs,
        items: cs.items
          .map((it, idx) => ({ it, key: `${cs.trackId}-${idx}` }))
          .filter(({ key }) => (selectedTrack === 'saved' ? savedKeys.includes(key) : true))
          .filter(
            ({ it }) =>
              !q ||
              it.syntax.toLowerCase().includes(q) ||
              it.desc.toLowerCase().includes(q) ||
              cs.trackName.toLowerCase().includes(q),
          ),
      }))
      .filter((cs) => cs.items.length > 0);
  }, [query, selectedTrack, savedKeys]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyTextSafely(text);
    if (!ok) return;
    setCopiedKey(key);
    playTap(soundEnabled);
    setTimeout(() => setCopiedKey(null), 1400);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
            Referensi Cepat (Cheatsheet)
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#64748B]">
            Kumpulan sintaks paling sering dipakai — simpan atau salin kapan saja.
          </p>
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari flex, JOIN, git stash, docker..."
            className="w-full rounded-2xl border-2 border-[#E2E8F0] bg-white py-2.5 pl-10 pr-4 text-sm font-bold text-[#1E293B] outline-none transition focus:border-teal-500"
          />
        </div>
      </div>

      <div className="no-scrollbar mb-6 flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedTrack('all')}
          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedTrack === 'all'
              ? 'border-teal-600 bg-teal-600 text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-700'
          }`}
        >
          Semua ({CHEATSHEETS.length})
        </button>
        <button
          type="button"
          onClick={() => setSelectedTrack('saved')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedTrack === 'saved'
              ? 'border-amber-500 bg-amber-500 text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-700'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          Tersimpan ({savedKeys.length})
        </button>
        {CHEATSHEETS.map((cs) => (
          <button
            key={cs.trackId}
            type="button"
            onClick={() => setSelectedTrack(cs.trackId)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedTrack === cs.trackId
                ? 'border-teal-600 bg-teal-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-700'
            }`}
          >
            {cs.trackName}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((cs) => (
          <div
            key={cs.trackId}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div
              className="flex items-center justify-between px-5 py-3.5 text-white"
              style={{ backgroundColor: cs.accent }}
            >
              <h2 className="text-base font-black">{cs.trackName}</h2>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-black">
                {cs.items.length} sintaks
              </span>
            </div>
            <div className="divide-y divide-[#E2E8F0]">
              {cs.items.map(({ it, key }) => {
                const copied = copiedKey === key;
                const isSaved = savedKeys.includes(key);
                return (
                  <div
                    key={key}
                    className="flex items-start justify-between gap-3 px-5 py-3.5 transition hover:bg-[#F8FAFC]"
                  >
                    <div className="min-w-0 flex-1">
                      <code className="block overflow-x-auto rounded-lg bg-[#0F172A] px-2.5 py-1.5 font-mono text-xs font-semibold text-sky-300">
                        {it.syntax}
                      </code>
                      <p className="mt-1.5 text-xs font-semibold text-[#475569]">{it.desc}</p>
                    </div>
                    <div className="mt-0.5 flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleSave(key)}
                        aria-label={isSaved ? 'Hapus bookmark sintaks' : 'Simpan sintaks'}
                        className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 transition ${
                          isSaved
                            ? 'border-amber-400 bg-amber-50 text-amber-600'
                            : 'border-[#E2E8F0] bg-white text-[#64748B] hover:border-amber-300 hover:text-amber-600'
                        }`}
                      >
                        <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-500' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(key, it.syntax)}
                        aria-label="Salin sintaks"
                        className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#E2E8F0] bg-white text-[#64748B] hover:border-teal-400 hover:text-teal-700"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-teal-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border-2 border-dashed border-[#CBD5E1] bg-white p-12 text-center text-sm font-bold text-[#64748B]">
          {selectedTrack === 'saved' && !query.trim()
            ? 'Belum ada sintaks tersimpan. Klik ikon bookmark pada sintaks yang sering dipakai.'
            : `Tidak ada sintaks yang cocok dengan "${query}".`}
        </div>
      )}
    </section>
  );
}
