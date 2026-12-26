import { useState } from 'react';
import { Database, Play, RotateCcw } from 'lucide-react';
import { playTap } from '../utils/sound';

interface Row {
 [key: string]: string | number;
}

const TABLES: Record<string, Row[]> = {
 siswa: [
 { id: 1, nama: 'Nadia', kelas: 'Kelas A', kota: 'Bandung', nilai: 92 },
 { id: 2, nama: 'Raka', kelas: 'Kelas B', kota: 'Yogyakarta', nilai: 85 },
 { id: 3, nama: 'Alya', kelas: 'Kelas A', kota: 'Semarang', nilai: 88 },
 { id: 4, nama: 'Bima', kelas: 'Kelas B', kota: 'Jakarta', nilai: 76 },
 { id: 5, nama: 'Citra', kelas: 'Kelas A', kota: 'Malang', nilai: 95 },
 ],
 produk: [
 { id: 1, nama: 'Keyboard Mekanik', kategori: 'Aksesoris', harga: 450000, stok: 12 },
 { id: 2, nama: 'Mouse Wireless', kategori: 'Aksesoris', harga: 185000, stok: 30 },
 { id: 3, nama: 'Monitor 24 Inch', kategori: 'Layar', harga: 1650000, stok: 6 },
 { id: 4, nama: 'Headset Studio', kategori: 'Audio', harga: 520000, stok: 9 },
 ],
};

const PRESETS = [
 'SELECT * FROM siswa;',
 'SELECT nama, nilai FROM siswa WHERE nilai >= 88 ORDER BY nilai DESC;',
 'SELECT * FROM produk ORDER BY harga ASC LIMIT 3;',
 "SELECT COUNT(*) AS total FROM siswa WHERE kelas = 'Kelas A';",
];

function findColumnKey(row: Row, col: string): string | undefined {
 const target = col.toLowerCase();
 return Object.keys(row).find((k) => k.toLowerCase() === target);
}

function evalCondition(row: Row, cond: string): { ok: boolean; error?: string } {
 const trimmed = cond.trim();
 const match = trimmed.match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
 if (!match) {
 return {
 ok: false,
 error: `Kondisi WHERE tidak dikenali: "${trimmed}". Gunakan format: kolom operator nilai (mis. nilai >= 80).`,
 };
 }
 const [, col, op, rawVal] = match;
 const realKey = findColumnKey(row, col);
 if (!realKey) {
 return { ok: false, error: `Kolom "${col}" tidak ditemukan pada tabel ini.` };
 }
 const cell = row[realKey];
 const cleanVal = rawVal.trim().replace(/^['"]|['"]$/g, '');
 const numVal = Number(cleanVal);
 const cmpRight = Number.isNaN(numVal) ? cleanVal : numVal;

 switch (op) {
 case '=':
 return { ok: String(cell).toLowerCase() === String(cmpRight).toLowerCase() };
 case '!=':
 case '<>':
 return { ok: String(cell).toLowerCase() !== String(cmpRight).toLowerCase() };
 case '>=':
 return { ok: Number(cell) >= Number(cmpRight) };
 case '<=':
 return { ok: Number(cell) <= Number(cmpRight) };
 case '>':
 return { ok: Number(cell) > Number(cmpRight) };
 case '<':
 return { ok: Number(cell) < Number(cmpRight) };
 default:
 return { ok: false, error: `Operator "${op}" tidak didukung.` };
 }
}

export function SqlPlayground({ soundEnabled = false }: { soundEnabled?: boolean }) {
 const [query, setQuery] = useState(PRESETS[0]);
 const [result, setResult] = useState<Row[] | null>(null);
 const [error, setError] = useState<string | null>(null);

 const runQuery = (raw = query) => {
 playTap(soundEnabled);
 setError(null);
 const q = raw.trim().replace(/;+$/, '');
 const m = q.match(
 /^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i,
 );
 if (!m) {
 setResult(null);
 setError(
 'Gunakan format: SELECT kolom FROM tabel [WHERE ...] [ORDER BY kolom ASC|DESC] [LIMIT n]',
 );
 return;
 }
 const [, colsRaw, tableName, whereClause, orderCol, orderDir, limitRaw] = m;
 const source = TABLES[tableName.toLowerCase()];
 if (!source) {
 setResult(null);
 setError(`Tabel "${tableName}" tidak ditemukan. Tabel tersedia: siswa, produk.`);
 return;
 }

 let rows = [...source];
 if (whereClause) {
 const conds = whereClause.split(/\s+AND\s+/i);
 const filtered: Row[] = [];
 for (const r of rows) {
 let allOk = true;
 for (const c of conds) {
 const check = evalCondition(r, c);
 if (check.error) {
 setResult(null);
 setError(check.error);
 return;
 }
 if (!check.ok) {
 allOk = false;
 break;
 }
 }
 if (allOk) filtered.push(r);
 }
 rows = filtered;
 }

 const countMatch = colsRaw.trim().match(/^COUNT\s*\(\s*\*?\s*\)(?:\s+AS\s+(\w+))?$/i);
 if (countMatch) {
 const alias = countMatch[1] || 'jumlah';
 setResult([{ [alias]: rows.length }]);
 return;
 }

 if (orderCol && rows.length > 0) {
 const orderKey = findColumnKey(rows[0], orderCol) ?? orderCol;
 const dir = (orderDir ?? 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
 rows.sort((a, b) => {
 const av = a[orderKey];
 const bv = b[orderKey];
 if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
 return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
 });
 }

 if (limitRaw) {
 rows = rows.slice(0, Number(limitRaw));
 }

 if (colsRaw.trim() !== '*') {
 const cols = colsRaw.split(',').map((c) => c.trim());
 rows = rows.map((r) => {
 const projected: Row = {};
 cols.forEach((c) => {
 const realKey = findColumnKey(r, c);
 projected[realKey ?? c] = realKey ? r[realKey] : 'NULL';
 });
 return projected;
 });
 }
 setResult(rows);
 };

 const headers = result && result.length > 0 ? Object.keys(result[0]) : [];

 return (
 <section className="rounded-3xl border border-[#84D8FF] bg-white p-6 sm:p-8">
 <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
 <div className="flex items-center gap-2.5">
 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#336791] text-white">
 <Database className="h-5 w-5" />
 </span>
 <div>
 <h2 className="text-lg font-black text-[#1E293B]">Sandbox SQL Offline</h2>
 <p className="text-xs font-semibold text-[#64748B]">
 Tabel tersedia: <code>siswa</code> (5 baris) dan <code>produk</code> (4 baris). Nama kolom bebas huruf besar/kecil.
 </p>
 </div>
 </div>
 <div className="flex items-center gap-2">
 <button
 type="button"
 onClick={() => {
 setQuery(PRESETS[0]);
 setResult(null);
 setError(null);
 }}
 className="inline-flex items-center gap-1 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-extrabold text-[#475569]"
 >
 <RotateCcw className="h-3.5 w-3.5" /> Reset
 </button>
 <button
 type="button"
 onClick={() => runQuery()}
 className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-4 py-1.5 text-xs font-black text-white"
 >
 <Play className="h-3.5 w-3.5 fill-white" /> Jalankan
 </button>
 </div>
 </div>

 <div className="mb-3 flex flex-wrap gap-2">
 {PRESETS.map((p, i) => (
 <button
 key={p}
 type="button"
 onClick={() => {
 setQuery(p);
 runQuery(p);
 }}
 className="rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold text-[#475569] hover:border-teal-400"
 >
 Contoh {i + 1}
 </button>
 ))}
 </div>

 <textarea
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 rows={3}
 spellCheck={false}
 className="w-full rounded-2xl border-2 border-[#1E293B] bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:border-teal-500"
 />

 {error && (
 <div className="mt-3 rounded-xl border-2 border-[#FFC1C1] bg-[#FFF0F0] p-3 text-xs font-bold text-[#B91C1C]">
 {error}
 </div>
 )}

 {result && (
 <div className="mt-4 overflow-x-auto rounded-2xl border-2 border-[#E2E8F0]">
 {result.length === 0 ? (
 <p className="p-4 text-xs font-bold text-[#64748B]">Tidak ada baris yang cocok.</p>
 ) : (
 <table className="w-full text-left text-xs">
 <thead className="bg-[#F1F5F9] font-black uppercase text-[#475569]">
 <tr>
 {headers.map((h) => (
 <th key={h} className="px-3.5 py-2.5">
 {h}
 </th>
 ))}
 </tr>
 </thead>
 <tbody>
 {result.map((row, idx) => (
 <tr key={idx} className="border-t border-[#E2E8F0] font-semibold text-[#1E293B]">
 {headers.map((h) => (
 <td key={h} className="px-3.5 py-2">
 {String(row[h])}
 </td>
 ))}
 </tr>
 ))}
 </tbody>
 </table>
 )}
 </div>
 )}
 </section>
 );
}
