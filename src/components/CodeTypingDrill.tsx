import { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, RotateCcw, Shuffle, Trophy, X, Zap } from 'lucide-react';
import type { Track } from '../data/types';

interface CodeTypingDrillProps {
  open: boolean;
  track: Track;
  tracks: Track[];
  onClose: () => void;
  onAwardXp: (amount: number, reason: string) => void;
}

interface SnippetItem {
  id: string;
  trackName: string;
  lessonTitle: string;
  code: string;
}

export function CodeTypingDrill({
  open,
  track,
  tracks,
  onClose,
  onAwardXp,
}: CodeTypingDrillProps) {
  const [selectedTrackId, setSelectedTrackId] = useState(track.id);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [rewardedIds, setRewardedIds] = useState<string[]>([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      setSelectedTrackId(track.id);
      setIndex(0);
      setTyped('');
      setStartedAt(null);
      setFinishedAt(null);
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open, track.id]);

  const snippets = useMemo<SnippetItem[]>(() => {
    const active = tracks.find((t) => t.id === selectedTrackId) ?? track;
    const list: SnippetItem[] = [];
    active.lessons.forEach((l) => {
      l.cards.forEach((c, cIdx) => {
        if (!c.code) return;
        const clean = c.code
          .replace(/\r\n/g, '\n')
          .split('\n')
          .map((line) => line.replace(/\s+$/, ''))
          .filter((line, idx, arr) => line.trim() !== '' || (idx > 0 && idx < arr.length - 1))
          .slice(0, 6)
          .join('\n')
          .trim();
        if (clean.length >= 16 && clean.length <= 260) {
          list.push({
            id: `${l.id}-${cIdx}`,
            trackName: active.name,
            lessonTitle: l.title,
            code: clean,
          });
        }
      });
    });
    if (list.length === 0) {
      return [
        {
          id: 'fallback-1',
          trackName: active.name,
          lessonTitle: 'Dasar Sintaks',
          code: `const sapa = (nama) => {\n  return "Halo, " + nama + "!";\n};\nconsole.log(sapa("GoSchool"));`,
        },
      ];
    }
    return list;
  }, [selectedTrackId, track, tracks]);

  if (!open) return null;

  const current = snippets[index % snippets.length];
  const target = current.code;
  const isDone = finishedAt !== null;

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correctChars += 1;
  }
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const elapsedMin =
    startedAt !== null
      ? Math.max((finishedAt ?? Date.now()) - startedAt, 1000) / 60000
      : 0;
  const wpm = elapsedMin > 0 ? Math.round(correctChars / 5 / elapsedMin) : 0;

  const handleChange = (val: string) => {
    if (isDone) return;
    if (startedAt === null && val.length > 0) {
      setStartedAt(Date.now());
    }
    if (val.length > target.length) return;
    setTyped(val);
    if (val === target) {
      const now = Date.now();
      setFinishedAt(now);
      if (!rewardedIds.includes(current.id)) {
        setRewardedIds((prev) => [...prev, current.id]);
        onAwardXp(10, `Latihan Ketik: ${current.trackName}`);
      }
    }
  };

  const resetSnippet = (nextIndex?: number) => {
    if (typeof nextIndex === 'number') setIndex(nextIndex);
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Keyboard className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-black text-[#1E293B]">Latihan Ketik Kode</h2>
              <p className="text-xs font-semibold text-[#64748B]">
                {current.trackName} • {current.lessonTitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup latihan ketik"
            className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <select
              value={selectedTrackId}
              onChange={(e) => {
                setSelectedTrackId(e.target.value);
                resetSnippet(0);
              }}
              aria-label="Pilih jalur bahasa"
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#1E293B] outline-none focus:border-teal-500"
            >
              {tracks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-teal-700">
                {wpm} WPM
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 ${
                  accuracy >= 90
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                Akurasi {accuracy}%
              </span>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600">
                {typed.length}/{target.length}
              </span>
            </div>
          </div>

          <div
            onClick={() => inputRef.current?.focus()}
            className="cursor-text overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-sm leading-7"
          >
            <pre className="whitespace-pre-wrap break-words">
              {target.split('').map((ch, i) => {
                const isTyped = i < typed.length;
                const isCorrect = isTyped && typed[i] === ch;
                const isCursor = i === typed.length && !isDone;
                const display = ch === '\n' ? '↵\n' : ch;
                let cls = 'text-slate-500';
                if (isTyped) {
                  cls = isCorrect
                    ? 'text-teal-300'
                    : 'rounded bg-rose-500/30 text-rose-300';
                } else if (isCursor) {
                  cls = 'border-b-2 border-teal-400 text-white';
                }
                return (
                  <span key={i} className={cls}>
                    {display}
                  </span>
                );
              })}
            </pre>
          </div>

          <textarea
            ref={inputRef}
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Tab') {
                e.preventDefault();
                handleChange(typed + '  ');
              }
            }}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            placeholder="Mulai ketik kode di atas di sini... (Tab = 2 spasi)"
            className="mt-3 h-28 w-full resize-none rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-sm text-[#1E293B] outline-none transition focus:border-teal-500 focus:bg-white"
          />

          {isDone && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-emerald-600" />
                <span>
                  Selesai! <strong>{wpm} WPM</strong> • Akurasi <strong>{accuracy}%</strong>
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-black text-teal-700">
                <Zap className="h-3 w-3" /> +10 XP
              </span>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => resetSnippet()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi
              </button>
              <button
                type="button"
                onClick={() => resetSnippet((index + 1) % snippets.length)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-black text-white transition hover:bg-teal-700"
              >
                <Shuffle className="h-3.5 w-3.5" /> Snippet Berikutnya
              </button>
            </div>
            <span className="text-[11px] font-semibold text-[#64748B]">
              Snippet {(index % snippets.length) + 1} dari {snippets.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
