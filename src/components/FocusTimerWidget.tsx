import { useEffect, useRef, useState } from 'react';
import { Coffee, Pause, Play, RotateCcw, Timer, X } from 'lucide-react';

interface FocusTimerWidgetProps {
  soundEnabled: boolean;
  onCompleteFocus: () => void;
}

type Mode = 'focus' | 'short' | 'long';

const MODE_CONFIG: Record<Mode, { label: string; seconds: number }> = {
  focus: { label: 'Fokus', seconds: 25 * 60 },
  short: { label: 'Istirahat', seconds: 5 * 60 },
  long: { label: 'Rehat', seconds: 15 * 60 },
};

function playChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.7);
  } catch {
    // Ignore audio context blocks
  }
}

export function FocusTimerWidget({ soundEnabled, onCompleteFocus }: FocusTimerWidgetProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('focus');
  const [secondsLeft, setSecondsLeft] = useState(MODE_CONFIG.focus.seconds);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const onCompleteRef = useRef(onCompleteFocus);
  onCompleteRef.current = onCompleteFocus;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!running || secondsLeft > 0) return;
    setRunning(false);
    if (soundEnabled) playChime();
    if (mode === 'focus') {
      setSessions((s) => s + 1);
      onCompleteRef.current();
      setMode('short');
      setSecondsLeft(MODE_CONFIG.short.seconds);
    } else {
      setMode('focus');
      setSecondsLeft(MODE_CONFIG.focus.seconds);
    }
  }, [running, secondsLeft, mode, soundEnabled]);

  const switchMode = (next: Mode) => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(MODE_CONFIG[next].seconds);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const total = MODE_CONFIG[mode].seconds;
  const pct = Math.max(0, Math.min(100, Math.round(((total - secondsLeft) / total) * 100)));

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka Mode Fokus Pomodoro"
        className="fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-2.5 text-xs font-black text-teal-700 shadow-lg transition hover:border-teal-400 hover:bg-teal-50 lg:bottom-5"
      >
        <Timer className={`h-4 w-4 ${running ? 'animate-pulse text-amber-500' : ''}`} />
        <span>{running ? `${mm}:${ss}` : 'Fokus'}</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 w-72 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl lg:bottom-5">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
        <div className="flex items-center gap-1.5 text-xs font-black text-[#1E293B]">
          {mode === 'focus' ? (
            <Timer className="h-4 w-4 text-teal-600" />
          ) : (
            <Coffee className="h-4 w-4 text-amber-500" />
          )}
          Mode Fokus ({MODE_CONFIG[mode].label})
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Tutup panel timer"
          className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4">
        <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
          {(['focus', 'short', 'long'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`rounded-lg py-1.5 text-[11px] font-black transition ${
                mode === m
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {MODE_CONFIG[m].label}
            </button>
          ))}
        </div>

        <div className="my-3 text-center font-mono text-4xl font-black tracking-tight text-[#1E293B]">
          {mm}:{ss}
        </div>

        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all ${
              mode === 'focus' ? 'bg-teal-600' : 'bg-amber-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2 text-xs font-black text-white transition hover:bg-teal-700"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Jeda
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Mulai
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(MODE_CONFIG[mode].seconds);
            }}
            aria-label="Reset timer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="mt-3 text-center text-[11px] font-semibold text-[#64748B]">
          Sesi fokus selesai: <strong className="text-teal-700">{sessions}</strong> • +10 XP per sesi
        </p>
      </div>
    </div>
  );
}
