import { useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Play, RotateCcw, Timer, Trophy, X, Zap } from 'lucide-react';
import type { QuizQuestion, Track } from '../data/types';

interface TimeAttackModalProps {
  open: boolean;
  track: Track;
  tracks: Track[];
  onClose: () => void;
  onAwardXp: (amount: number, reason: string) => void;
}

const DURATION_SECONDS = 60;
const BEST_KEY = 'goschool_time_attack_best';

function shuffleFisherYates<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function TimeAttackModal({
  open,
  track,
  tracks,
  onClose,
  onAwardXp,
}: TimeAttackModalProps) {
  const [scope, setScope] = useState<'track' | 'all'>('track');
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem(BEST_KEY) || '0') || 0;
    } catch {
      return 0;
    }
  });
  const [flash, setFlash] = useState<'correct' | 'wrong' | null>(null);
  const [pool, setPool] = useState<QuizQuestion[]>([]);
  const finishedRef = useRef(false);
  const scoreRef = useRef(0);
  scoreRef.current = score;

  const availablePool = useMemo(() => {
    if (scope === 'track') return track.lessons.flatMap((l) => l.questions);
    return tracks.flatMap((t) => t.lessons.flatMap((l) => l.questions));
  }, [scope, track, tracks]);

  useEffect(() => {
    if (!open) {
      setPhase('idle');
      setSecondsLeft(DURATION_SECONDS);
      setFlash(null);
      finishedRef.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing' && secondsLeft === 0 && !finishedRef.current) {
      finishedRef.current = true;
      setPhase('done');
      const finalScore = scoreRef.current;
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          window.localStorage.setItem(BEST_KEY, String(finalScore));
        } catch {
          // ignore storage quota errors
        }
      }
      if (finalScore > 0) {
        const xpEarned = Math.min(80, Math.max(10, finalScore * 6));
        onAwardXp(xpEarned, `Time Attack (${finalScore} benar)`);
      }
    }
  }, [phase, secondsLeft, bestScore, onAwardXp]);

  if (!open) return null;

  const startGame = () => {
    const shuffled = shuffleFisherYates(availablePool);
    if (shuffled.length === 0) return;
    finishedRef.current = false;
    setPool(shuffled);
    setQIndex(0);
    setScore(0);
    setAnswered(0);
    setCombo(0);
    setSecondsLeft(DURATION_SECONDS);
    setFlash(null);
    setPhase('playing');
  };

  const handleAnswer = (optIdx: number) => {
    if (phase !== 'playing' || pool.length === 0) return;
    const q = pool[qIndex % pool.length];
    const ok = optIdx === q.correctIndex;
    setAnswered((a) => a + 1);
    if (ok) {
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
      setFlash('correct');
    } else {
      setCombo(0);
      setFlash('wrong');
    }
    window.setTimeout(() => setFlash(null), 220);
    setQIndex((i) => i + 1);
  };

  const currentQ = pool.length > 0 ? pool[qIndex % pool.length] : null;
  const accuracy = answered > 0 ? Math.round((score / answered) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white">
              <Timer className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-black text-[#1E293B]">Kuis Time Attack (60 Detik)</h2>
              <p className="text-xs font-semibold text-[#64748B]">
                Jawab sebanyak mungkin sebelum waktu habis • Rekor terbaik: {bestScore}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Time Attack"
            className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          {phase === 'idle' && (
            <div className="space-y-4 text-center">
              <p className="text-sm font-medium text-[#475569]">
                Pilih cakupan soal untuk tantangan kilat 60 detik:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setScope('track')}
                  className={`rounded-2xl border-2 px-4 py-3 text-left transition ${
                    scope === 'track'
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700'
                  }`}
                >
                  <div className="text-xs font-black">Jalur Aktif</div>
                  <div className="text-[11px] font-semibold opacity-80">{track.name}</div>
                </button>
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`rounded-2xl border-2 px-4 py-3 text-left transition ${
                    scope === 'all'
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-slate-700'
                  }`}
                >
                  <div className="text-xs font-black">Semua Jalur</div>
                  <div className="text-[11px] font-semibold opacity-80">{tracks.length} bahasa acak</div>
                </button>
              </div>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 py-3 text-sm font-black text-white transition hover:bg-teal-700"
              >
                <Play className="h-4 w-4 fill-white" /> Mulai 60 Detik
              </button>
            </div>
          )}

          {phase === 'playing' && currentQ && (
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 text-xs font-black">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${
                    secondsLeft <= 10
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  <Timer className="h-3.5 w-3.5" /> {secondsLeft}s
                </span>
                <div className="flex items-center gap-2">
                  {combo >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-700">
                      <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> {combo}x
                    </span>
                  )}
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-teal-700">
                    Skor: {score}
                  </span>
                </div>
              </div>

              <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    secondsLeft <= 10 ? 'bg-rose-500' : 'bg-teal-600'
                  }`}
                  style={{ width: `${(secondsLeft / DURATION_SECONDS) * 100}%` }}
                />
              </div>

              <div
                className={`rounded-2xl border-2 p-4 transition ${
                  flash === 'correct'
                    ? 'border-emerald-400 bg-emerald-50/40'
                    : flash === 'wrong'
                      ? 'border-rose-400 bg-rose-50/40'
                      : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <p className="text-sm font-black leading-snug text-[#1E293B]">
                  {currentQ.prompt}
                </p>
                {currentQ.code && (
                  <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-teal-200">
                    {currentQ.code}
                  </pre>
                )}
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={`${currentQ.id}-${idx}`}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className="rounded-xl border-2 border-[#E2E8F0] bg-white px-3.5 py-2.5 text-left text-xs font-bold text-[#1E293B] transition hover:border-teal-400 hover:bg-teal-50/40"
                  >
                    <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-[10px] font-black text-slate-600">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === 'done' && (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
                <Trophy className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-[#1E293B]">{score} Jawaban Benar</h3>
                <p className="mt-1 text-xs font-semibold text-[#64748B]">
                  Dari {answered} soal dijawab • Akurasi {accuracy}% • Rekor terbaik: {bestScore}
                </p>
              </div>
              {score > 0 && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-1.5 text-xs font-black text-teal-700">
                  <Zap className="h-3.5 w-3.5" /> +{Math.min(80, Math.max(10, score * 6))} XP ditambahkan
                </div>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-teal-600 py-2.5 text-xs font-black text-white transition hover:bg-teal-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Main Lagi
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-2xl border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  Tutup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
