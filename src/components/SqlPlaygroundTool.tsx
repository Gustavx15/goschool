import { useState } from 'react';
import { Database, Play } from 'lucide-react';

type Row = Record<string, string | number>;

const TABLES: Record<string, Row[]> = {
  siswa: [
    { id: 1, nama: 'Raka', kota: 'Surabaya', level: 4 },
    { id: 2, nama: 'Nadia', kota: 'Bandung', level: 6 },
    { id: 3, nama: 'Bima', kota: 'Jakarta', level: 3 },
    { id: 4, nama: 'Dina', kota: 'Surabaya', level: 5 },
    { id: 5, nama: 'Tio', kota: 'Yogyakarta', level: 2 },
  ],
  nilai: [
    { id: 1, siswa_id: 1, kursus: 'Python', skor: 92 },
    { id: 2, siswa_id: 2, kursus: 'JavaScript', skor: 98 },
    { id: 3, siswa_id: 3, kursus: 'SQL', skor: 84 },
    { id: 4, siswa_id: 4, kursus: 'Go', skor: 95 },
    { id: 5, siswa_id: 5, kursus: 'HTML', skor: 78 },
  ],
};

const PRESETS = [
  { label: 'Semua siswa', sql: 'SELECT * FROM siswa;' },
  { label: 'Filter WHERE', sql: "SELECT nama, level FROM siswa WHERE kota = 'Surabaya' ORDER BY level DESC;" },
  { label: 'JOIN siswa & nilai', sql: 'SELECT siswa.nama, nilai.kursus, nilai.skor FROM siswa JOIN nilai ON siswa.id = nilai.siswa_id ORDER BY skor DESC;' },
  { label: 'Rata-rata skor', sql: 'SELECT COUNT(*) AS total, AVG(skor) AS rata_rata FROM nilai;' },
];

function runMiniSql(rawSql: string): { columns: string[]; rows: Row[]; error?: string } {
  const clean = rawSql.trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');
  if (!/^select\s+/i.test(clean)) {
    return { columns: [], rows: [], error: 'Gunakan perintah SELECT untuk simulator ini.' };
  }

  const fromMatch = clean.match(/\bfrom\s+(\w+)/i);
  if (!fromMatch) return { columns: [], rows: [], error: 'Klausa FROM tidak ditemukan.' };
  const baseName = fromMatch[1].toLowerCase();
  if (!TABLES[baseName]) {
    return { columns: [], rows: [], error: `Tabel "${baseName}" tidak tersedia (gunakan: siswa, nilai).` };
  }

  let working: Row[] = TABLES[baseName].map((r) => ({ ...r }));

  // Simple JOIN support: JOIN nilai ON siswa.id = nilai.siswa_id
  const joinMatch = clean.match(/\bjoin\s+(\w+)\s+on\s+([\w.]+)\s*=\s*([\w.]+)/i);
  if (joinMatch) {
    const jTable = joinMatch[1].toLowerCase();
    if (!TABLES[jTable]) {
      return { columns: [], rows: [], error: `Tabel JOIN "${jTable}" tidak ditemukan.` };
    }
    const leftKey = joinMatch[2].split('.').pop() || 'id';
    const rightKey = joinMatch[3].split('.').pop() || 'id';
    const joined: Row[] = [];
    for (const r1 of working) {
      for (const r2 of TABLES[jTable]) {
        const keyA = baseName === 'siswa' ? r1[leftKey] : r1[rightKey];
        const keyB = baseName === 'siswa' ? r2[rightKey] : r2[leftKey];
        if (keyA !== undefined && keyA === keyB) {
          const merged: Row = { ...r1 };
          for (const [k, v] of Object.entries(r2)) {
            merged[`${jTable}.${k}`] = v;
            if (!(k in merged)) merged[k] = v;
          }
          for (const [k, v] of Object.entries(r1)) {
            merged[`${baseName}.${k}`] = v;
          }
          joined.push(merged);
        }
      }
    }
    working = joined;
  }

  // WHERE support: col = 'val' or col >= num
  const whereMatch = clean.match(/\bwhere\s+(.+?)(?=\s+order\s+by|\s+limit|$)/i);
  if (whereMatch) {
    const cond = whereMatch[1].trim();
    const m = cond.match(/^([\w.]+)\s*(=|!=|>=|<=|>|<|like)\s*(?:'([^']*)'|"([^"]*)"|(-?\d+(?:\.\d+)?))$/i);
    if (!m) {
      return { columns: [], rows: [], error: `Kondisi WHERE belum didukung: "${cond}".` };
    }
    const col = m[1].includes('.') ? m[1].split('.').pop()! : m[1];
    const op = m[2].toLowerCase();
    const rawVal = m[3] ?? m[4] ?? m[5];
    working = working.filter((row) => {
      const cell = row[col];
      if (cell === undefined) return false;
      if (op === 'like') {
        const needle = rawVal.replace(/%/g, '').toLowerCase();
        return String(cell).toLowerCase().includes(needle);
      }
      const numCell = Number(cell);
      const numVal = Number(rawVal);
      const isNum = !Number.isNaN(numCell) && !Number.isNaN(numVal) && m[5] !== undefined;
      if (op === '=') return isNum ? numCell === numVal : String(cell).toLowerCase() === rawVal.toLowerCase();
      if (op === '!=') return isNum ? numCell !== numVal : String(cell).toLowerCase() !== rawVal.toLowerCase();
      if (op === '>') return numCell > numVal;
      if (op === '<') return numCell < numVal;
      if (op === '>=') return numCell >= numVal;
      if (op === '<=') return numCell <= numVal;
      return false;
    });
  }

  // ORDER BY
  const orderMatch = clean.match(/\border\s+by\s+([\w.]+)(?:\s+(asc|desc))?/i);
  if (orderMatch) {
    const col = orderMatch[1].includes('.') ? orderMatch[1].split('.').pop()! : orderMatch[1];
    const desc = (orderMatch[2] || '').toLowerCase() === 'desc';
    working.sort((a, b) => {
      const va = a[col];
      const vb = b[col];
      if (va === vb) return 0;
      if (typeof va === 'number' && typeof vb === 'number') return desc ? vb - va : va - vb;
      return desc ? String(vb).localeCompare(String(va)) : String(va).localeCompare(String(vb));
    });
  }

  // LIMIT
  const limitMatch = clean.match(/\blimit\s+(\d+)/i);
  if (limitMatch) {
    working = working.slice(0, Number(limitMatch[1]));
  }

  // SELECT projection
  const selectMatch = clean.match(/^select\s+(.+?)\s+from\b/i);
  const selectRaw = (selectMatch?.[1] || '*').trim();

  if (/\b(count|avg|max|min|sum)\s*\(/i.test(selectRaw)) {
    const parts = selectRaw.split(',').map((s) => s.trim());
    const out: Row = {};
    for (const part of parts) {
      const agg = part.match(/^(count|avg|max|min|sum)\s*\(\s*([\w.*]+)\s*\)(?:\s+as\s+(\w+))?$/i);
      if (!agg) continue;
      const fn = agg[1].toLowerCase();
      const col = agg[2];
      const alias = agg[3] || `${fn}_${col === '*' ? 'all' : col}`;
      if (fn === 'count') {
        out[alias] = working.length;
      } else {
        const nums = working.map((r) => Number(r[col])).filter((n) => !Number.isNaN(n));
        if (nums.length === 0) out[alias] = 0;
        else if (fn === 'avg') out[alias] = Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
        else if (fn === 'sum') out[alias] = nums.reduce((a, b) => a + b, 0);
        else if (fn === 'max') out[alias] = Math.max(...nums);
        else if (fn === 'min') out[alias] = Math.min(...nums);
      }
    }
    return { columns: Object.keys(out), rows: [out] };
  }

  if (selectRaw === '*') {
    const safeCols =
      working[0]
        ? Object.keys(working[0]).filter((k) => !k.includes('.'))
        : Object.keys(TABLES[baseName][0] ?? {});
    return {
      columns: safeCols,
      rows: working.map((r) => {
        const obj: Row = {};
        safeCols.forEach((c) => {
          obj[c] = r[c];
        });
        return obj;
      }),
    };
  }

  const reqCols = selectRaw.split(',').map((s) => s.trim());
  const displayCols = reqCols.map((c) => {
    const asMatch = c.match(/\s+as\s+(\w+)$/i);
    return asMatch ? asMatch[1] : c.includes('.') ? c : c;
  });

  return {
    columns: displayCols,
    rows: working.map((r) => {
      const obj: Row = {};
      reqCols.forEach((c, idx) => {
        const bare = c.replace(/\s+as\s+\w+$/i, '').trim();
        const key = bare in r ? bare : bare.split('.').pop()!;
        obj[displayCols[idx]] = r[key] ?? '';
      });
      return obj;
    }),
  };
}

export function SqlPlaygroundTool() {
  const [sql, setSql] = useState(PRESETS[0].sql);
  const [result, setResult] = useState(() => runMiniSql(PRESETS[0].sql));

  const execute = (query = sql) => {
    setResult(runMiniSql(query));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
          <Database className="h-4 w-4 text-teal-600" />
          SQL Playground (In-Browser)
        </div>
        <span className="text-[11px] font-semibold text-[#64748B]">
          Tabel tersedia: <code>siswa</code> (id, nama, kota, level) &amp; <code>nilai</code> (id, siswa_id, kursus, skor)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setSql(p.sql);
              execute(p.sql);
            }}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold text-[#475569] transition hover:border-teal-400 hover:text-teal-700"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-slate-900">
        <textarea
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          spellCheck={false}
          rows={3}
          className="w-full resize-none bg-slate-900 p-3.5 font-mono text-xs text-teal-200 outline-none"
        />
        <div className="flex justify-end border-t border-slate-800 px-3 py-2">
          <button
            type="button"
            onClick={() => execute()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-black text-white transition hover:bg-teal-700"
          >
            <Play className="h-3.5 w-3.5" /> Jalankan Query
          </button>
        </div>
      </div>

      {result.error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
          {result.error}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <tr>
                {result.columns.map((c) => (
                  <th key={c} className="px-3.5 py-2.5 font-black text-[#1E293B]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {result.rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8FAFC]">
                  {result.columns.map((c) => (
                    <td key={c} className="px-3.5 py-2 font-mono font-semibold text-[#475569]">
                      {String(row[c] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
              {result.rows.length === 0 && (
                <tr>
                  <td colSpan={Math.max(1, result.columns.length)} className="px-3.5 py-6 text-center text-[#64748B]">
                    0 baris cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
