import { useState } from 'react';

interface BigOEntry {
  notation: string;
  name: string;
  badge: string;
  badgeClass: string;
  example: string;
  compute: (n: number) => number;
}

const ENTRIES: BigOEntry[] = [
  {
    notation: 'O(1)',
    name: 'Konstan',
    badge: 'Sangat Cepat',
    badgeClass: 'bg-emerald-50 text-emerald-700',
    example: 'Akses elemen array via indeks: arr[0]',
    compute: () => 1,
  },
  {
    notation: 'O(log n)',
    name: 'Logaritmik',
    badge: 'Sangat Baik',
    badgeClass: 'bg-teal-50 text-teal-700',
    example: 'Binary Search pada array terurut',
    compute: (n) => Math.max(1, Math.round(Math.log2(n))),
  },
  {
    notation: 'O(n)',
    name: 'Linear',
    badge: 'Baik',
    badgeClass: 'bg-sky-50 text-sky-700',
    example: 'Loop satu kali mencari nilai di array',
    compute: (n) => n,
  },
  {
    notation: 'O(n log n)',
    name: 'Linearitmik',
    badge: 'Efisien',
    badgeClass: 'bg-amber-50 text-amber-700',
    example: 'Merge Sort / Quick Sort rata-rata',
    compute: (n) => Math.round(n * Math.log2(n)),
  },
  {
    notation: 'O(n²)',
    name: 'Kuadratik',
    badge: 'Lambat di n besar',
    badgeClass: 'bg-rose-50 text-rose-700',
    example: 'Nested loop (mis. Bubble Sort)',
    compute: (n) => n * n,
  },
];

export function BigOReferenceTool() {
  const [n, setN] = useState(32);
  const maxOps = ENTRIES[ENTRIES.length - 1].compute(n);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-black text-[#1E293B]">Simulasi Ukuran Input (n)</div>
            <div className="text-xs font-semibold text-[#64748B]">
              Geser slider untuk melihat lonjakan jumlah langkah setiap kompleksitas.
            </div>
          </div>
          <span className="rounded-xl bg-teal-600 px-3 py-1 font-mono text-sm font-black text-white">
            n = {n}
          </span>
        </div>
        <input
          type="range"
          min={4}
          max={128}
          step={4}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          aria-label="Ukuran input n"
          className="mt-3 w-full accent-teal-600"
        />
      </div>

      <div className="space-y-2.5">
        {ENTRIES.map((e) => {
          const ops = e.compute(n);
          const pct = Math.max(3, Math.round((ops / maxOps) * 100));
          return (
            <div key={e.notation} className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-black text-teal-300">
                    {e.notation}
                  </span>
                  <span className="text-sm font-black text-[#1E293B]">{e.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${e.badgeClass}`}>
                    {e.badge}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#475569]">
                  ~{ops.toLocaleString('id-ID')} operasi
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-medium text-[#64748B]">{e.example}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
