import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw, Shuffle, Zap } from 'lucide-react';
import type { Track } from '../data/types';

interface CodeScrambleToolProps {
  tracks: Track[];
  activeTrackId: string;
  onAwardXp: (amount: number, reason: string) => void;
}

interface ScramblePuzzle {
  id: string;
  trackName: string;
  lessonTitle: string;
  lines: string[];
}

function shuffleLines(lines: string[]): string[] {
  if (lines.length <= 1) return [...lines];
  const arr = [...lines];
  for (let attempt = 0; attempt < 5; attempt++) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.some((line, i) => line !== lines[i])) break;
  }
  return arr;
}

export function CodeScrambleTool({
  tracks,
  activeTrackId,
  onAwardXp,
}: CodeScrambleToolProps) {
  const [selectedTrackId, setSelectedTrackId] = useState(activeTrackId);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [rewardedIds, setRewardedIds] = useState<string[]>([]);

  const puzzles = useMemo<ScramblePuzzle[]>(() => {
    const active = tracks.find((t) => t.id === selectedTrackId) ?? tracks[0];
    const found: ScramblePuzzle[] = [];
    active.lessons.forEach((l) => {
      l.cards.forEach((c, ci) => {
        if (!c.code) return;
        const lines = c.code
          .replace(/\r\n/g, '\n')
          .split('\n')
          .map((line) => line.replace(/\s+$/, ''))
          .filter((line) => line.trim().length > 0);
        if (lines.length >= 3 && lines.length <= 7) {
          found.push({
            id: `${l.id}-${ci}`,
            trackName: active.name,
            lessonTitle: l.title,
            lines,
          });
        }
      });
    });
    if (found.length === 0) {
      return [
        {
          id: 'fallback-scramble',
          trackName: active.name,
          lessonTitle: 'Urutan Fungsi Dasar',
          lines: [
            'function sapa(nama) {',
            '  const pesan = "Halo, " + nama;',
            '  return pesan;',
            '}',
          ],
        },
      ];
    }
    return found;
  }, [selectedTrackId, tracks]);

  const current = puzzles[puzzleIdx % puzzles.length];
  const [order, setOrder] = useState<string[]>(() => shuffleLines(current.lines));

  const loadPuzzle = (nextTrackId: string, nextIdx: number) => {
    const active = tracks.find((t) => t.id === nextTrackId) ?? tracks[0];
    const found: ScramblePuzzle[] = [];
    active.lessons.forEach((l) => {
      l.cards.forEach((c, ci) => {
        if (!c.code) return;
        const lines = c.code
          .replace(/\r\n/g, '\n')
          .split('\n')
          .map((line) => line.replace(/\s+$/, ''))
          .filter((line) => line.trim().length > 0);
        if (lines.length >= 3 && lines.length <= 7) {
          found.push({ id: `${l.id}-${ci}`, trackName: active.name, lessonTitle: l.title, lines });
        }
      });
    });
    const list = found.length > 0 ? found : [current];
    const target = list[nextIdx % list.length];
    setSelectedTrackId(nextTrackId);
    setPuzzleIdx(nextIdx);
    setOrder(shuffleLines(target.lines));
    setStatus('playing');
  };

  const moveLine = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;
    setOrder((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setStatus('playing');
  };

  const checkAnswer = () => {
    const isOk = order.length === current.lines.length && order.every((l, i) => l === current.lines[i]);
    setStatus(isOk ? 'correct' : 'wrong');
    if (isOk && !rewardedIds.includes(current.id)) {
      setRewardedIds((prev) => [...prev, current.id]);
      onAwardXp(10, `Code Scramble: ${current.trackName}`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-black text-[#1E293B]">Susun Blok Kode (Code Scramble)</h3>
          <p className="text-xs font-semibold text-[#64748B]">
            {current.trackName} • {current.lessonTitle} (Urutkan baris kode yang diacak)
          </p>
        </div>
        <select
          value={selectedTrackId}
          onChange={(e) => loadPuzzle(e.target.value, 0)}
          aria-label="Pilih jalur Code Scramble"
          className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#1E293B] outline-none focus:border-teal-500"
        >
          {tracks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2 rounded-2xl bg-slate-900 p-4">
        {order.map((line, idx) => {
          const isExact = status === 'correct' || (status === 'wrong' && line === current.lines[idx]);
          return (
            <div
              key={`${idx}-${line}`}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 font-mono text-xs transition ${
                status === 'correct'
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                  : status === 'wrong' && !isExact
                    ? 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                    : 'border-slate-700 bg-slate-800 text-slate-100'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="w-4 shrink-0 text-right text-[10px] font-bold text-slate-400">
                  {idx + 1}
                </span>
                <span className="overflow-x-auto whitespace-pre">{line}</span>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveLine(idx, idx - 1)}
                  disabled={idx === 0}
                  aria-label="Geser ke atas"
                  className="rounded-lg bg-slate-700 p-1 text-slate-200 transition hover:bg-teal-600 disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveLine(idx, idx + 1)}
                  disabled={idx === order.length - 1}
                  aria-label="Geser ke bawah"
                  className="rounded-lg bg-slate-700 p-1 text-slate-200 transition hover:bg-teal-600 disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {status === 'correct' && (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Urutan tepat! Logika kode sudah benar.
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-black text-teal-700">
            <Zap className="h-3 w-3" /> +10 XP
          </span>
        </div>
      )}

      {status === 'wrong' && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
          Belum tepat. Baris berwarna merah belum berada di posisi yang benar—coba geser lagi!
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={checkAnswer}
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-black text-white transition hover:bg-teal-700"
          >
            Cek Urutan
          </button>
          <button
            type="button"
            onClick={() => {
              setOrder(shuffleLines(current.lines));
              setStatus('playing');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Acak Ulang
          </button>
          <button
            type="button"
            onClick={() => loadPuzzle(selectedTrackId, puzzleIdx + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <Shuffle className="h-3.5 w-3.5" /> Soal Berikutnya
          </button>
        </div>
        <span className="text-[11px] font-semibold text-[#64748B]">
          Puzzle {(puzzleIdx % puzzles.length) + 1} / {puzzles.length}
        </span>
      </div>
    </div>
  );
}
