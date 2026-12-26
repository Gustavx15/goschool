import { useMemo } from 'react';
import { CalendarDays, Flame, Zap } from 'lucide-react';

interface ActivityHeatmapProps {
  dailyHistory: Record<string, number>;
  currentStreak: number;
}

const WEEKS = 16;
const TOTAL_DAYS = WEEKS * 7;

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLevelClass(xp: number): string {
  if (xp <= 0) return 'bg-slate-200/70';
  if (xp < 25) return 'bg-teal-200';
  if (xp < 60) return 'bg-teal-400';
  if (xp < 100) return 'bg-teal-600';
  return 'bg-teal-800';
}

export function ActivityHeatmap({ dailyHistory, currentStreak }: ActivityHeatmapProps) {
  const { columns, totalXp, activeDays, longestStreak } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const end = new Date(today);
    const days: { key: string; xp: number; label: string; isToday: boolean }[] = [];

    for (let i = TOTAL_DAYS - 1; i >= 0; i--) {
      const d = new Date(end);
      d.setDate(end.getDate() - i);
      const key = toDateKey(d);
      const xp = dailyHistory[key] ?? 0;
      const label = d.toLocaleDateString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      });
      days.push({ key, xp, label, isToday: i === 0 });
    }

    let sumXp = 0;
    let active = 0;
    let best = 0;
    let running = 0;
    for (const day of days) {
      if (day.xp > 0) {
        sumXp += day.xp;
        active += 1;
        running += 1;
        if (running > best) best = running;
      } else {
        running = 0;
      }
    }

    const cols: (typeof days)[] = [];
    for (let w = 0; w < WEEKS; w++) {
      cols.push(days.slice(w * 7, w * 7 + 7));
    }

    return {
      columns: cols,
      totalXp: sumXp,
      activeDays: active,
      longestStreak: Math.max(best, currentStreak),
    };
  }, [dailyHistory, currentStreak]);

  return (
    <div className="mb-6 rounded-3xl border border-[#E2E8F0] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-black text-[#1E293B]">
            <CalendarDays className="h-5 w-5 text-teal-600" />
            Heatmap Aktivitas Belajar
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
            Konsistensi belajar selama {WEEKS} minggu terakhir ({TOTAL_DAYS} hari).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1 rounded-xl bg-teal-50 px-2.5 py-1 text-teal-700">
            <Zap className="h-3.5 w-3.5" /> {totalXp} XP
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1 text-slate-700">
            {activeDays} hari aktif
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1 text-amber-700">
            <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> Rekor {longestStreak} hari
          </span>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto pb-1">
        <div className="inline-flex gap-1.5">
          {columns.map((col, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1.5">
              {col.map((day) => (
                <div
                  key={day.key}
                  title={`${day.label}: ${day.xp} XP`}
                  className={`h-3.5 w-3.5 rounded-[4px] transition hover:scale-125 sm:h-4 sm:w-4 ${getLevelClass(day.xp)} ${
                    day.isToday ? 'ring-2 ring-teal-500 ring-offset-1' : ''
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] font-semibold text-[#64748B]">
        <span>Sepi</span>
        <span className="h-3 w-3 rounded-[3px] bg-slate-200/70" />
        <span className="h-3 w-3 rounded-[3px] bg-teal-200" />
        <span className="h-3 w-3 rounded-[3px] bg-teal-400" />
        <span className="h-3 w-3 rounded-[3px] bg-teal-600" />
        <span className="h-3 w-3 rounded-[3px] bg-teal-800" />
        <span>Aktif</span>
      </div>
    </div>
  );
}
