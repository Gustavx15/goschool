import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';

interface SortStep {
  arr: number[];
  compare: [number, number] | null;
  sortedFrom: number;
  note: string;
}

interface SearchStep {
  arr: number[];
  low: number;
  high: number;
  mid: number;
  foundIdx: number | null;
  note: string;
}

function buildBubbleSortSteps(initial: number[]): SortStep[] {
  const a = [...initial];
  const steps: SortStep[] = [
    { arr: [...a], compare: null, sortedFrom: a.length, note: 'Array awal siap diurutkan dengan Bubble Sort.' },
  ];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      steps.push({
        arr: [...a],
        compare: [j, j + 1],
        sortedFrom: a.length - i,
        note: `Bandingkan ${a[j]} dan ${a[j + 1]}.`,
      });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({
          arr: [...a],
          compare: [j, j + 1],
          sortedFrom: a.length - i,
          note: `Tukar posisi karena ${a[j + 1]} > ${a[j]}.`,
        });
      }
    }
  }
  steps.push({
    arr: [...a],
    compare: null,
    sortedFrom: 0,
    note: 'Selesai! Semua elemen sudah terurut dari terkecil ke terbesar.',
  });
  return steps;
}

function buildBinarySearchSteps(sorted: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] === target) {
      steps.push({
        arr: sorted,
        low,
        high,
        mid,
        foundIdx: mid,
        note: `Ketemu! Nilai ${target} ada di indeks ${mid}.`,
      });
      return steps;
    }
    if (sorted[mid] < target) {
      steps.push({
        arr: sorted,
        low,
        high,
        mid,
        foundIdx: null,
        note: `Tengah (${sorted[mid]}) < ${target}, geser batas kiri ke indeks ${mid + 1}.`,
      });
      low = mid + 1;
    } else {
      steps.push({
        arr: sorted,
        low,
        high,
        mid,
        foundIdx: null,
        note: `Tengah (${sorted[mid]}) > ${target}, geser batas kanan ke indeks ${mid - 1}.`,
      });
      high = mid - 1;
    }
  }
  steps.push({
    arr: sorted,
    low,
    high,
    mid: -1,
    foundIdx: -1,
    note: `Nilai ${target} tidak ditemukan di array.`,
  });
  return steps;
}

const DEFAULT_SORT = [42, 18, 65, 29, 88, 12, 54, 31];
const DEFAULT_SEARCH = [7, 14, 21, 28, 35, 42, 49, 56, 63, 70];

export function AlgoVisualizerTool() {
  const [algo, setAlgo] = useState<'bubble' | 'binary'>('bubble');
  const [target, setTarget] = useState(49);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const sortSteps = useMemo(() => buildBubbleSortSteps(DEFAULT_SORT), []);
  const searchSteps = useMemo(() => buildBinarySearchSteps(DEFAULT_SEARCH, target), [target]);
  const totalSteps = algo === 'bubble' ? sortSteps.length : searchSteps.length;

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo, target]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= totalSteps) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(t);
  }, [playing, totalSteps]);

  const safeIdx = Math.min(stepIdx, totalSteps - 1);
  const currentNote = algo === 'bubble' ? sortSteps[safeIdx].note : searchSteps[safeIdx].note;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setAlgo('bubble')}
            className={`rounded-lg px-3 py-1.5 text-xs font-black transition ${
              algo === 'bubble' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Bubble Sort
          </button>
          <button
            type="button"
            onClick={() => setAlgo('binary')}
            className={`rounded-lg px-3 py-1.5 text-xs font-black transition ${
              algo === 'binary' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Binary Search
          </button>
        </div>

        {algo === 'binary' && (
          <label className="flex items-center gap-2 text-xs font-bold text-[#475569]">
            Cari nilai:
            <select
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-bold text-[#1E293B]"
            >
              {[...DEFAULT_SEARCH, 99].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-slate-900 p-5">
        {algo === 'bubble' ? (
          <div className="flex h-44 items-end justify-center gap-2 sm:gap-3">
            {sortSteps[safeIdx].arr.map((val, idx) => {
              const cmp = sortSteps[safeIdx].compare;
              const isCompared = cmp && (idx === cmp[0] || idx === cmp[1]);
              const isSorted = idx >= sortSteps[safeIdx].sortedFrom;
              const bg = isCompared
                ? 'bg-amber-400'
                : isSorted
                  ? 'bg-emerald-500'
                  : 'bg-teal-500';
              return (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="font-mono text-[11px] font-bold text-slate-200">{val}</span>
                  <div
                    className={`w-full max-w-[44px] rounded-t-lg transition-all duration-300 ${bg}`}
                    style={{ height: `${Math.max(18, Math.round((val / 95) * 140))}px` }}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-2 py-6 sm:grid-cols-10">
            {searchSteps[safeIdx].arr.map((val, idx) => {
              const st = searchSteps[safeIdx];
              const inRange = idx >= st.low && idx <= st.high;
              const isMid = idx === st.mid;
              const isFound = st.foundIdx === idx;
              let cls = 'border-slate-700 bg-slate-800 text-slate-500 opacity-50';
              if (isFound) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-200 scale-105';
              else if (isMid) cls = 'border-amber-400 bg-amber-500/20 text-amber-200 scale-105';
              else if (inRange) cls = 'border-teal-500 bg-slate-800 text-white';
              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center rounded-xl border-2 px-2 py-3 font-mono transition ${cls}`}
                >
                  <span className="text-sm font-black">{val}</span>
                  <span className="mt-1 text-[10px] opacity-70">[{idx}]</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs font-bold text-[#1E293B]">
        Langkah {safeIdx + 1}/{totalSteps}: <span className="font-semibold text-[#475569]">{currentNote}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (safeIdx >= totalSteps - 1) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-black text-white transition hover:bg-teal-700"
        >
          {playing ? (
            <>
              <Pause className="h-3.5 w-3.5" /> Jeda
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" /> Putar
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStepIdx((i) => Math.min(totalSteps - 1, i + 1));
          }}
          disabled={safeIdx >= totalSteps - 1}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
        >
          <SkipForward className="h-3.5 w-3.5" /> Langkah Berikutnya
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}
