import { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, XCircle, Zap } from 'lucide-react';
import type { Track } from '../data/types';
import { todayKey } from '../store/progress';

interface DailyPromptToolProps {
  tracks: Track[];
  onAwardXp: (amount: number, reason: string) => void;
}

const DONE_KEY_PREFIX = 'goschool_daily_prompt_';

function hashDate(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function DailyPromptTool({ tracks, onAwardXp }: DailyPromptToolProps) {
  const dateStr = todayKey();
  const storageKey = `${DONE_KEY_PREFIX}${dateStr}`;

  const [savedChoice, setSavedChoice] = useState<number | null>(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null) return null;
      const n = Number(raw);
      return Number.isInteger(n) ? n : null;
    } catch {
      return null;
    }
  });

  const dailyItem = useMemo(() => {
    const all: { trackName: string; lessonTitle: string; q: Track['lessons'][0]['questions'][0] }[] = [];
    tracks.forEach((t) =>
      t.lessons.forEach((l) =>
        l.questions.forEach((q) => {
          all.push({ trackName: t.name, lessonTitle: l.title, q });
        }),
      ),
    );
    if (all.length === 0) return null;
    const idx = hashDate(dateStr) % all.length;
    return all[idx];
  }, [tracks, dateStr]);

  if (!dailyItem) return null;

  const { trackName, lessonTitle, q } = dailyItem;
  const answered = savedChoice !== null;
  const isCorrect = answered && savedChoice === q.correctIndex;

  const handlePick = (idx: number) => {
    if (answered) return;
    setSavedChoice(idx);
    try {
      window.localStorage.setItem(storageKey, String(idx));
    } catch {
      // ignore storage errors
    }
    if (idx === q.correctIndex) {
      onAwardXp(15, `Tantangan Harian (${dateStr})`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
            <CalendarCheck className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-black text-[#1E293B]">Tantangan Harian • {dateStr}</h3>
            <p className="text-xs font-semibold text-[#64748B]">
              1 soal yang sama untuk semua pelajar hari ini • {trackName} ({lessonTitle})
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-black text-amber-700">
          <Zap className="h-3.5 w-3.5" /> +15 XP jika benar
        </span>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
        <p className="text-sm font-black leading-relaxed text-[#1E293B]">{q.prompt}</p>
        {q.code && (
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-teal-200">
            {q.code}
          </pre>
        )}

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {q.options.map((opt, idx) => {
            const isPicked = savedChoice === idx;
            const isRight = idx === q.correctIndex;
            let cls = 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] hover:border-teal-400';
            if (answered) {
              if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
              else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
              else cls = 'border-[#E2E8F0] bg-white text-slate-400';
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={answered}
                onClick={() => handlePick(idx)}
                className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition ${cls}`}
              >
                <span className="mr-2 font-black opacity-60">{String.fromCharCode(65 + idx)}.</span>
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`mt-4 rounded-2xl border p-4 text-xs ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-1.5 font-black">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Benar! Sampai jumpa di tantangan besok.
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600" /> Belum tepat. Jawaban benar: {String.fromCharCode(65 + q.correctIndex)}.
                </>
              )}
            </div>
            <p className="mt-1.5 font-medium leading-relaxed opacity-90">{q.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
