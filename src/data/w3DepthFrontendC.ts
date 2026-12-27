import type { LessonCard } from './types';

/**
 * Gelombang Konten C — Pendalaman materi ala W3Schools untuk TypeScript, React, dan Next.js.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi tipe/hook/konvensi,
 * contoh kode utuh + output/perilaku yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_FRONTEND_C: Record<string, LessonCard[]> = {
  // =========================================================================
  // TypeScript (ts-1 .. ts-8)
  // =========================================================================
  'ts-1': [
    {
      title: 'Anotasi Tipe Dasar, Inferensi & Interface',
      body: 'TypeScript menambahkan pengecekan tipe statis di atas JavaScript dan menghilang sepenuhnya setelah dikompilasi menjadi JS. Kamu tidak perlu menganotasi semua variabel—biarkan inferensi tipe bekerja untuk nilai sederhana (const nama = "Raka" otomatis bertipe string), lalu beri anotasi eksplisit pada parameter fungsi, return type penting, serta bentuk objek menggunakan interface.',
      codeLabel: 'TypeScript · Interface & Fungsi Bertipe',
      code: `interface Siswa {
  readonly id: number;
  nama: string;
  nilai?: number; // opsional (number | undefined)
}

function formatRingkas(s: Siswa): string {
  return \`#\${s.id} \${s.nama}: \${s.nilai ?? 'belum ada'}\`;
}

const raka: Siswa = { id: 1, nama: 'Raka', nilai: 90 };
console.log(formatRingkas(raka));
// Output: #1 Raka: 90`,
      tip: 'Hindari tipe any karena mematikan seluruh perlindungan TypeScript. Gunakan unknown bila bentuk data belum diketahui, lalu persempit tipenya sebelum dipakai.',
    },
    {
      title: 'Tipe unknown vs any vs never',
      body: 'Ketiganya punya peran berbeda: any menonaktifkan pemeriksaan tipe (berbahaya), unknown adalah "tipe apa pun yang aman" karena wajib dicek dulu sebelum diakses propertinya, sedangkan never mewakili nilai yang tidak mungkin terjadi (misal fungsi yang selalu melempar Error atau cabang exhaustiveness check pada switch).',
      codeLabel: 'TypeScript · Menangani Input Tak Dikenal dengan unknown',
      code: `function bacaPesan(input: unknown): string {
  if (typeof input === 'string') {
    return input.toUpperCase();
  }
  if (input instanceof Error) {
    return input.message;
  }
  return 'Format tidak dikenali';
}

console.log(bacaPesan('halo')); // Output: HALO`,
      tip: 'Pada tsconfig.json, selalu aktifkan "strict": true agar bug null, undefined, dan implicit any tertangkap sejak awal pengembangan.',
    },
  ],
  'ts-2': [
    {
      title: 'Union Type & Discriminated Union untuk State Aman',
      body: 'Union type (A | B) menyatakan sebuah nilai boleh salah satu dari beberapa tipe. Pola paling kuat di TypeScript adalah discriminated union: beberapa bentuk objek yang berbagi satu properti penanda literal (misal status: "loading" | "ok" | "error"). Saat diperiksa dengan switch atau if, TypeScript otomatis menyempitkan (narrow) properti yang tersedia di tiap cabang.',
      codeLabel: 'TypeScript · State Fetch dengan Discriminated Union',
      code: `type HasilMuat<T> =
  | { status: 'loading' }
  | { status: 'ok'; data: T }
  | { status: 'error'; pesan: string };

function tampilkan(res: HasilMuat<string[]>): string {
  switch (res.status) {
    case 'loading':
      return 'Memuat...';
    case 'ok':
      return \`Total item: \${res.data.length}\`;
    case 'error':
      return \`Gagal: \${res.pesan}\`;
  }
}

console.log(tampilkan({ status: 'ok', data: ['TS', 'React'] }));
// Output: Total item: 2`,
      tip: 'Discriminated union jauh lebih aman daripada menaruh { loading?: boolean; data?: T; error?: string } dalam satu objek karena mencegah kombinasi mustahil (misal loading true sekaligus error ada).',
    },
    {
      title: 'Teknik Narrowing: typeof, in, instanceof & Equality',
      body: 'TypeScript mempersempit union type menggunakan penjaga kontrol alur bawaan JS: typeof untuk primitif (string, number, boolean), instanceof untuk class (Date, Error), operator "kunci" in obj untuk membedakan objek berdasarkan keberadaan properti, serta perbandingan literal (x === null).',
      codeLabel: 'TypeScript · Narrowing dengan Operator in',
      code: `type Kucing = { meong: () => void };
type Anjing = { gonggong: () => void };

function bunyi(hewan: Kucing | Anjing) {
  if ('meong' in hewan) {
    hewan.meong();
  } else {
    hewan.gonggong();
  }
}`,
      tip: 'Jika nilai bisa null atau undefined, cek truthiness (if (!x) return) agar sisa kode di bawahnya otomatis bebas dari error "possibly undefined".',
    },
  ],
  'ts-3': [
    {
      title: 'Generics & Constraint extends',
      body: 'Generics (<T>) memungkinkan kita menulis fungsi atau tipe yang dapat bekerja dengan berbagai tipe data sambil tetap menjaga keamanan tipe end-to-end. Tambahkan constraint (extends) bila fungsi membutuhkan properti tertentu pada T, misalnya <T extends { id: number }>.',
      codeLabel: 'TypeScript · Generic dengan Constraint',
      code: `function cariById<T extends { id: number }>(daftar: T[], id: number): T | undefined {
  return daftar.find((item) => item.id === id);
}

const kursus = [
  { id: 1, judul: 'TypeScript' },
  { id: 2, judul: 'React' },
];

const ketemu = cariById(kursus, 2);
console.log(ketemu?.judul); // Output: React`,
      tip: 'Jangan memakai <T> bila tipe T hanya muncul satu kali di parameter dan tidak menghubungkan input dengan output—cukup pakai tipe konkret atau unknown.',
    },
    {
      title: 'Referensi Utility Types Bawaan TypeScript',
      body: 'TypeScript menyediakan transformasi tipe siap pakai: Partial<T> (semua properti jadi opsional), Required<T> (semua jadi wajib), Readonly<T> (tidak bisa diubah), Pick<T, K> (pilih beberapa properti), Omit<T, K> (buang beberapa properti), Record<K, V> (objek peta kunci-nilai), ReturnType<Fn>, dan Parameters<Fn>.',
      codeLabel: 'TypeScript · Menurunkan Tipe Tanpa Duplikasi',
      code: `interface User {
  id: number;
  nama: string;
  email: string;
  passwordHash: string;
}

type UserPublik = Omit<User, 'passwordHash'>;
type UpdateUserDto = Partial<Pick<User, 'nama' | 'email'>>;

const update: UpdateUserDto = { nama: 'Dina' };
console.log(update.nama); // Output: Dina`,
      tip: 'Selalu turunkan tipe DTO/form dari model utama memakai Pick/Omit/Partial supaya saat model utama berubah, error langsung terdeteksi otomatis.',
    },
  ],
  'ts-4': [
    {
      title: 'String Literal Union vs Enum & as const',
      body: 'Di kode TypeScript modern, union literal ("admin" | "siswa") atau objek dengan "as const" sering lebih disukai daripada enum karena tidak menghasilkan kode JavaScript tambahan saat kompilasi dan lebih mudah di-tree-shake oleh bundler.',
      codeLabel: 'TypeScript · Pola as const Pengganti Enum',
      code: `const ROLE = {
  Admin: 'admin',
  Siswa: 'siswa',
} as const;

type Role = (typeof ROLE)[keyof typeof ROLE]; // 'admin' | 'siswa'

function aksesPanel(role: Role): boolean {
  return role === ROLE.Admin;
}

console.log(aksesPanel('admin')); // Output: true`,
      tip: 'Gunakan objek "as const" bila kamu butuh daftar nilai saat runtime (misal untuk dropdown) sekaligus tipe union yang ketat.',
    },
    {
      title: 'Tuple (Panjang Tetap) & Record Type',
      body: 'Tuple ([number, number]) adalah array dengan panjang tetap dan tipe tertentu di tiap posisi—contoh klasiknya return value useState di React. Sementara Record<K, V> cocok untuk membuat kamus/mapping berkey dinamis atau memastikan seluruh anggota union sudah memiliki pasangan nilai.',
      codeLabel: 'TypeScript · Tuple & Exhaustive Record',
      code: `type Koordinat = readonly [lat: number, lng: number];
const sby: Koordinat = [-7.2575, 112.7521];

type Status = 'draft' | 'terbit' | 'arsip';
const LABEL_STATUS: Record<Status, string> = {
  draft: 'Draf',
  terbit: 'Dipublikasikan',
  arsip: 'Diarsipkan',
};

console.log(sby[0], LABEL_STATUS.terbit);
// Output: -7.2575 Dipublikasikan`,
      tip: 'Dengan Record<Status, string>, bila suatu saat kamu menambah "revisi" ke type Status, TypeScript langsung memperingatkan LABEL_STATUS belum lengkap.',
    },
  ],
  'ts-5': [
    {
      title: 'Type Assertion (as) & Operator satisfies',
      body: 'Type assertion (nilai as Tipe) memaksa TypeScript memercayai tipemu tanpa melakukan pemeriksaan runtime—jika salah, aplikasi tetap crash saat jalan. Untuk memvalidasi sebuah objek konfigurasi sambil mempertahankan inferensi literal aslinya, gunakan operator satisfies (TypeScript 4.9+).',
      codeLabel: 'TypeScript · satisfies vs Anotasi Biasa',
      code: `type PetaWarna = Record<string, string | [number, number, number]>;

const tema = {
  primer: '#14b8a6',
  aksen: [14, 165, 233],
} satisfies PetaWarna;

// Inferensi tetap tajam: tema.primer dikenali sebagai string!
console.log(tema.primer.toUpperCase()); // Output: #14B8A6`,
      tip: 'Hindari double assertion (nilai as unknown as Tipe) dan non-null assertion (!) kecuali kamu 100% yakin nilai tersebut tidak mungkin null.',
    },
    {
      title: 'Strict Null Checks, ?. dan ??',
      body: 'Dengan strictNullChecks aktif, null dan undefined tidak bisa lagi diisi sembarangan ke string atau number. Padukan optional chaining (?.) untuk akses properti aman dan nullish coalescing (??) untuk fallback khusus null/undefined (tidak menganggap 0 atau "" sebagai kosong).',
      codeLabel: 'TypeScript · ?? vs ||',
      code: `const skor: number | null = 0;

console.log(skor || 100); // Output: 100 (SALAH: 0 dianggap falsy!)
console.log(skor ?? 100); // Output: 0   (BENAR: hanya null/undefined)`,
      tip: 'Pakai ?? untuk angka, boolean, atau string kosong yang valid; pakai || hanya bila memang ingin memperlakukan semua falsy sebagai kosong.',
    },
  ],
  'ts-6': [
    {
      title: 'Kapan Pakai interface vs type Alias',
      body: 'Keduanya sama-sama bisa menggambarkan bentuk objek. Gunakan interface untuk kontrak objek publik/class karena mendukung extends dan declaration merging. Gunakan type alias untuk union (A | B), intersection (A & B), tuple, primitif, dan mapped/conditional types.',
      codeLabel: 'TypeScript · Intersection Type',
      code: `interface PunyaId {
  id: string;
}
interface PunyaWaktu {
  dibuatPada: Date;
}

type Entitas = PunyaId & PunyaWaktu & { judul: string };

const artikel: Entitas = {
  id: 'a-1',
  dibuatPada: new Date('2026-01-01'),
  judul: 'Belajar TS',
};
console.log(artikel.judul); // Output: Belajar TS`,
      tip: 'Yang terpenting adalah konsistensi dalam satu tim/proyek: banyak codebase memakai interface untuk props/model objek dan type untuk union/utility.',
    },
    {
      title: 'Declaration Merging & ReadonlyArray',
      body: 'Salah satu keunikan interface adalah jika dideklarasikan dua kali dengan nama sama di scope yang sama, propertinya otomatis digabung (dipakai oleh library untuk augmentasi tipe). Untuk mencegah mutasi tak sengaja pada array parameter fungsi, gunakan readonly T[] atau ReadonlyArray<T>.',
      codeLabel: 'TypeScript · Parameter Array Immutable',
      code: `function hitungTotal(harga: readonly number[]): number {
  // harga.push(10); // Error compile-time!
  return harga.reduce((a, b) => a + b, 0);
}

console.log(hitungTotal([10000, 25000])); // Output: 35000`,
      tip: 'Menandai array parameter sebagai readonly memberi jaminan ke pemanggil bahwa fungsi tidak akan memodifikasi array aslinya.',
    },
  ],
  'ts-7': [
    {
      title: 'Custom Type Predicate (param is Tipe)',
      body: 'Fungsi biasa yang mengembalikan boolean tidak otomatis mempersempit tipe di TypeScript (misal saat dipakai di .filter()). Tambahkan return type predicate (item is Tipe) agar compiler memahami bahwa bila fungsi mengembalikan true, nilai tersebut pasti bertipe Tipe.',
      codeLabel: 'TypeScript · Menyaring Array Tanpa Nilai null',
      code: `function bukanNullish<T>(val: T | null | undefined): val is T {
  return val !== null && val !== undefined;
}

const mentah: (string | null | undefined)[] = ['TS', null, 'React', undefined];
const bersih: string[] = mentah.filter(bukanNullish);

console.log(bersih); // Output: [ 'TS', 'React' ]`,
      tip: 'Hati-hati: TypeScript memercayai logika di dalam fungsi type predicate. Pastikan kondisi runtime di dalamnya benar-benar akurat.',
    },
    {
      title: 'Assertion Function (asserts cond)',
      body: 'Selain type predicate, kamu bisa menulis fungsi validasi ber-awalan "asserts" yang melempar Error bila data tidak valid. Setelah baris pemanggilan lolos tanpa throw, TypeScript otomatis menganggap nilai sudah valid untuk seluruh sisa blok fungsi.',
      codeLabel: 'TypeScript · Guard Validasi Runtime',
      code: `function assertAda<T>(val: T, pesan: string): asserts val is NonNullable<T> {
  if (val === null || val === undefined) {
    throw new Error(pesan);
  }
}

function proses(nama?: string) {
  assertAda(nama, 'Nama wajib diisi');
  console.log(nama.toUpperCase()); // pasti string!
}

proses('Dina'); // Output: DINA`,
      tip: 'Pola asserts sangat bersih di awal route handler API atau test untuk memvalidasi prasyarat data.',
    },
  ],
  'ts-8': [
    {
      title: 'Mapped Types & Key Remapping',
      body: 'Mapped type membuat tipe objek baru dengan mengulang setiap key dari tipe yang sudah ada memakai [K in keyof T]. Ini adalah dasar kerja Partial, Readonly, dan Record. Tambahkan modifier ? (opsional) atau readonly sesuai kebutuhan.',
      codeLabel: 'TypeScript · Membuat Tipe Error Form Otomatis',
      code: `type ErrorForm<T> = {
  [K in keyof T]?: string;
};

interface LoginForm {
  email: string;
  password: string;
}

const errors: ErrorForm<LoginForm> = {
  email: 'Format email tidak valid',
};
console.log(errors.email); // Output: Format email tidak valid`,
      tip: 'Dengan mapped type, setiap kali field baru ditambahkan ke LoginForm, tipe ErrorForm<LoginForm> otomatis ikut mengenalinya.',
    },
    {
      title: 'Conditional Types (T extends U ? X : Y) & infer',
      body: 'Conditional type bekerja seperti operator ternary di level tipe. Dipadukan dengan kata kunci infer, kamu dapat mengekstrak tipe bagian dalam dari Promise, array, atau fungsi secara dinamis.',
      codeLabel: 'TypeScript · Ekstraksi Tipe Elemen Array',
      code: `type IsiArray<T> = T extends (infer U)[] ? U : T;

type A = IsiArray<string[]>; // string
type B = IsiArray<number>;   // number

const item: A = 'Next.js';
const angka: B = 42;
console.log(item, angka); // Output: Next.js 42`,
      tip: 'Pakai conditional/mapped type di library atau helper bersama—untuk kode fitur biasa, jaga tipe tetap sederhana agar mudah dibaca tim.',
    },
  ],

  // =========================================================================
  // React (re-1 .. re-8)
  // =========================================================================
  're-1': [
    {
      title: 'Aturan JSX, Komponen & Aliran Data Satu Arah',
      body: 'Komponen React adalah fungsi JavaScript yang namanya diawali huruf kapital dan mengembalikan JSX. Aturan utama JSX: wajib mengembalikan satu elemen induk (atau Fragment <>...</>), gunakan className alih-alih class, htmlFor alih-alih for, tutup semua tag (<img />), dan bungkus ekspresi JS dengan kurung kurawal {}. Props bersifat read-only—jangan pernah mengubah objek props langsung di dalam komponen anak.',
      codeLabel: 'React + TSX · Komponen Kartu dengan Props',
      code: `interface KartuProps {
  judul: string;
  jumlahModul: number;
  aktif?: boolean;
}

export function KartuKelas({ judul, jumlahModul, aktif = false }: KartuProps) {
  return (
    <article className={aktif ? 'border-teal-500' : 'border-slate-200'}>
      <h3>{judul}</h3>
      <p>{jumlahModul} modul tersedia</p>
    </article>
  );
}`,
      tip: 'Kesalahan umum: menaruh objek mentah langsung di JSX ({user}) memicu error "Objects are not valid as a React child". Tampilkan propertinya ({user.nama}).',
    },
    {
      title: 'Event Handler di React (CamelCase & Referensi Fungsi)',
      body: 'Event di React ditulis camelCase (onClick, onChange, onSubmit). Selalu oper referensi fungsi (onClick={handleSimpan}), bukan hasil pemanggilannya (onClick={handleSimpan()})—karena pemanggilan langsung akan berjalan seketika saat render dan bisa memicu infinite loop jika mengubah state.',
      codeLabel: 'React · Mengoper Argumen ke Event Handler',
      code: `function DaftarTombol({ onPilih }: { onPilih: (id: string) => void }) {
  return (
    <>
      <button type="button" onClick={() => onPilih('html')}>HTML</button>
      <button type="button" onClick={() => onPilih('css')}>CSS</button>
    </>
  );
}`,
      tip: 'Untuk tombol biasa di dalam <form>, selalu tulis type="button" supaya tidak memicu submit form secara tidak sengaja.',
    },
  ],
  're-2': [
    {
      title: 'Update State Immutable & Functional Updater',
      body: 'React hanya merender ulang komponen ketika referensi state berubah. Jangan pernah memutasi array/objek state langsung (seperti items.push(x) atau user.nama = "Baru"). Selalu buat salinan baru memakai spread ([...prev, x] atau { ...prev, nama }) atau method immutable (.filter, .map). Jika nilai baru bergantung pada nilai sebelumnya, gunakan functional updater: setCount(prev => prev + 1).',
      codeLabel: 'React · Tambah, Ubah & Hapus Item Array State',
      code: `import { useState } from 'react';

interface Tugas { id: number; teks: string; selesai: boolean }

export function DaftarTugas() {
  const [items, setItems] = useState<Tugas[]>([]);

  const tambah = (teks: string) =>
    setItems((prev) => [...prev, { id: Date.now(), teks, selesai: false }]);

  const toggle = (id: number) =>
    setItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)),
    );

  const hapus = (id: number) =>
    setItems((prev) => prev.filter((t) => t.id !== id));

  return (
    <ul>
      {items.map((t) => (
        <li key={t.id}>
          <button onClick={() => toggle(t.id)}>{t.teks}</button>
          <button onClick={() => hapus(t.id)}>Hapus</button>
        </li>
      ))}
    </ul>
  );
}`,
      tip: 'Jangan memakai index array sebagai key ({items.map((x, i) => <li key={i}>)}) jika daftar bisa diurutkan ulang, disaring, atau dihapus.',
    },
    {
      title: 'State Turunan (Derived State) Tanpa Duplikasi',
      body: 'Jika sebuah nilai bisa dihitung langsung dari props atau state yang sudah ada (misal jumlah item selesai atau total harga keranjang), jangan simpan di useState terpisah. Hitung langsung di dalam body komponen agar selalu sinkron dan bebas bug state basi.',
      codeLabel: 'React · Menghitung Derived State',
      code: `const jumlahSelesai = items.filter((t) => t.selesai).length;
const persentase = items.length ? Math.round((jumlahSelesai / items.length) * 100) : 0;`,
      tip: 'Prinsip emas React: jaga state seminimal mungkin (minimal state), turunkan sisanya.',
    },
  ],
  're-3': [
    {
      title: 'Anatomi useEffect, Dependency Array & Cleanup',
      body: 'useEffect dipakai khusus untuk menyinkronkan komponen dengan sistem di luar React (event listener window, timer, fetch API, langganan WebSocket). Daftar dependensi [a, b] menentukan kapan efek dijalankan ulang: [] berarti sekali saat mount, [id] berarti setiap id berubah. Kembalikan fungsi cleanup untuk membatalkan request (AbortController) atau menghapus listener agar tidak terjadi memory leak.',
      codeLabel: 'React · Fetch Data Aman dengan AbortController',
      code: `import { useEffect, useState } from 'react';

export function ProfilSiswa({ userId }: { userId: string }) {
  const [nama, setNama] = useState('Memuat...');

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(\`/api/siswa/\${userId}\`, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d) => setNama(d.nama))
      .catch((err) => {
        if (err.name !== 'AbortError') setNama('Gagal memuat');
      });
    return () => ctrl.abort(); // batalkan jika userId berubah/unmount
  }, [userId]);

  return <p>{nama}</p>;
}`,
      tip: 'Di React StrictMode (mode dev), useEffect sengaja dijalankan dua kali (mount -> cleanup -> mount) untuk mendeteksi bug lupa menulis fungsi cleanup.',
    },
    {
      title: 'Dua Aturan Wajib Hook (Rules of Hooks)',
      body: 'Pertama, panggil Hook hanya di level teratas komponen atau custom hook—jangan di dalam if, loop, atau fungsi biasa karena React melacak state berdasarkan urutan pemanggilan. Kedua, jangan gunakan useEffect untuk sekadar menghitung nilai dari state lain atau merespons klik tombol (taruh langsung di event handler).',
      codeLabel: 'React · Contoh Benar vs Salah',
      code: `// SALAH: Hook di dalam kondisi
// if (aktif) { const [x, setX] = useState(0); }

// BENAR: Hook selalu di level teratas, kondisi di dalamnya
useEffect(() => {
  if (!aktif) return;
  document.title = 'Sesi Aktif';
}, [aktif]);`,
      tip: 'Jika ESLint react-hooks/exhaustive-deps memberi peringatan dependensi kurang, jangan diabaikan—perbaiki logikanya agar tidak membaca state basi (stale closure).',
    },
  ],
  're-4': [
    {
      title: 'Controlled Input & Validasi Form Terpadu',
      body: 'Pada controlled component, nilai input selalu berasal dari state (value={state}) dan perubahan diproses lewat onChange. Cara ini memudahkan validasi real-time, disable tombol saat input kosong, dan mereset form setelah submit. Jangan lupa memanggil e.preventDefault() pada onSubmit agar browser tidak reload halaman.',
      codeLabel: 'React · Form Controlled dengan Pesan Error',
      code: `import { useState, type FormEvent } from 'react';

export function FormLogin() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    setError('');
    console.log('Submit:', email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Masuk</button>
    </form>
  );
}`,
      tip: 'Untuk checkbox, gunakan checked={nilai} dan baca e.target.checked (bukan e.target.value).',
    },
    {
      title: 'Menangani Banyak Field dalam Satu State Objek',
      body: 'Saat form punya banyak kolom, simpan dalam satu state objek dan gunakan computed property name ([name]: value) agar cukup memakai satu fungsi handler.',
      codeLabel: 'React · Satu Handler untuk Banyak Input',
      code: `const [form, setForm] = useState({ nama: '', kota: '' });

const handleChange = (name: 'nama' | 'kota', value: string) => {
  setForm((prev) => ({ ...prev, [name]: value }));
};`,
      tip: 'Atau untuk form sangat kompleks (multi-step, validasi skema berat), library seperti React Hook Form + Zod membantu mengurangi render ulang.',
    },
  ],
  're-5': [
    {
      title: 'Kapan Pakai useRef vs useState & useMemo',
      body: 'useRef menyimpan nilai yang bertahan antar render TANPA memicu render ulang saat diubah—ideal untuk akses elemen DOM (fokus input), menyimpan ID timer, atau nilai sebelumnya. useMemo menyimpan hasil perhitungan berat agar tidak dihitung ulang selama dependensinya tidak berubah.',
      codeLabel: 'React · Fokus Input dengan useRef',
      code: `import { useMemo, useRef, useState } from 'react';

export function PencarianCepat({ data }: { data: string[] }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [cari, setCari] = useState('');

  const hasil = useMemo(
    () => data.filter((item) => item.toLowerCase().includes(cari.toLowerCase())),
    [data, cari],
  );

  return (
    <div>
      <input ref={inputRef} value={cari} onChange={(e) => setCari(e.target.value)} />
      <button type="button" onClick={() => inputRef.current?.focus()}>Fokus</button>
      <p>{hasil.length} hasil</p>
    </div>
  );
}`,
      tip: 'Jangan membungkus semua ekspresi ringan dengan useMemo karena memori dan perbandingan dependensi justru bisa lebih lambat dari perhitungannya sendiri.',
    },
    {
      title: 'Mengekstrak Logika Berulang ke Custom Hook',
      body: 'Custom Hook adalah fungsi berawalan "use" yang menggabungkan beberapa Hook bawaan (useState, useEffect, dll.) untuk dipakai ulang di banyak komponen. Setiap komponen yang memanggil custom hook yang sama mendapat state tersendiri yang terpisah.',
      codeLabel: 'React · Custom Hook useToggle',
      code: `import { useCallback, useState } from 'react';

export function useToggle(awal = false) {
  const [on, setOn] = useState(awal);
  const toggle = useCallback(() => setOn((v) => !v), []);
  return { on, toggle, setOn };
}`,
      tip: 'Namai custom hook sesuai fungsinya (useDebounce, useLocalStorage, useMediaQuery) dan pastikan selalu diawali kata "use".',
    },
  ],
  're-6': [
    {
      title: 'Jebakan Angka 0 pada Conditional Rendering (&&)',
      body: 'Dalam JSX, ekspresi {items.length && <List />} akan merender angka "0" di layar jika array kosong karena React hanya mengabaikan true, false, null, dan undefined—bukan angka 0! Selalu gunakan perbandingan boolean eksplisit ({items.length > 0 && ...}) atau operator ternary.',
      codeLabel: 'React · Conditional Rendering Aman',
      code: `{items.length > 0 ? (
  <ul>{items.map((x) => <li key={x.id}>{x.nama}</li>)}</ul>
) : (
  <p>Belum ada data.</p>
)}`,
      tip: 'Gunakan early return di atas komponen untuk state loading/error agar JSX utama di bawah tetap bersih tanpa ternary berlapis.',
    },
    {
      title: 'Komposisi Fleksibel dengan prop children',
      body: 'Prop children memungkinkan komponen pembungkus (seperti Card, Modal, Layout) menerima JSX apa pun dari luar tanpa harus membuat puluhan prop khusus. Ini adalah pola utama React untuk menghindari prop drilling yang tidak perlu.',
      codeLabel: 'React · Wrapper Card dengan children',
      code: `import type { ReactNode } from 'react';

export function Card({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border p-4">
      <h2>{judul}</h2>
      <div>{children}</div>
    </section>
  );
}`,
      tip: 'Gunakan tipe ReactNode dari React untuk children karena mencakup elemen JSX, string, angka, fragment, array, maupun null.',
    },
  ],
  're-7': [
    {
      title: 'useContext untuk Data Global Ringan',
      body: 'Context memecahkan masalah prop drilling (mengoper prop melewati banyak lapis komponen yang tidak memakainya) untuk data yang jarang berubah seperti tema gelap/terang, bahasa, atau status pengguna login. Buat custom hook pembungkus yang melempar error jelas bila dipakai di luar Provider.',
      codeLabel: 'React · ThemeContext dengan Guard aman',
      code: `import { createContext, useContext } from 'react';

type Tema = 'terang' | 'gelap';
const ThemeContext = createContext<Tema | null>(null);

export function useTheme(): Tema {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme harus di dalam ThemeProvider');
  return ctx;
}`,
      tip: 'Untuk state global yang berubah sangat sering (filter tabel besar, drag-and-drop), pertimbangkan memisah context atau memakai store ringan seperti Zustand.',
    },
    {
      title: 'useReducer untuk Transisi State Terstruktur',
      body: 'Saat satu komponen memiliki beberapa sub-state yang saling bergantung dan banyak aksi (tambah, hapus, reset, update), useReducer memusatkan seluruh logika perubahan dalam satu fungsi murni (reducer) yang mudah diuji dan dilacak.',
      codeLabel: 'React · Reducer Keranjang Belanja',
      code: `type Aksi =
  | { type: 'tambah'; item: string }
  | { type: 'reset' };

function reducer(state: string[], aksi: Aksi): string[] {
  switch (aksi.type) {
    case 'tambah':
      return [...state, aksi.item];
    case 'reset':
      return [];
  }
}`,
      tip: 'Fungsi reducer wajib bersifat pure: tidak boleh memodifikasi state lama, melakukan fetch API, atau menghasilkan efek samping di dalamnya.',
    },
  ],
  're-8': [
    {
      title: 'Code Splitting dengan React.lazy & Suspense',
      body: 'Untuk fitur berat yang tidak langsung dibutuhkan saat halaman pertama dibuka (misal modal chart, editor kode, atau halaman Lab), bungkus dengan React.lazy() agar bundler memecahnya menjadi chunk terpisah. Tampilkan indikator sementara menggunakan <Suspense fallback={...}>.',
      codeLabel: 'React · Memuat Komponen Berat Sesuai Kebutuhan',
      code: `import { lazy, Suspense } from 'react';

const LabView = lazy(() => import('./LabView'));

export function HalamanLab() {
  return (
    <Suspense fallback={<p>Memuat ruang latihan...</p>}>
      <LabView />
    </Suspense>
  );
}`,
      tip: 'React.lazy() secara default mengharapkan modul memiliki default export. Untuk named export, petakan lewat .then(m => ({ default: m.NamaKomponen })).',
    },
    {
      title: 'Error Boundary untuk Mencegah Layar Putih Total',
      body: 'Error saat render di satu komponen dapat merobohkan seluruh pohon React jika tidak ditangkap. Error Boundary menangkap error di komponen anaknya dan menampilkan UI fallback ramah pengguna beserta tombol coba lagi. Saat ini Error Boundary dibuat sebagai class component (atau memakai library react-error-boundary).',
      codeLabel: 'React · Class Error Boundary Minimal',
      code: `import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}`,
      tip: 'Error Boundary tidak menangkap error di dalam event handler atau setTimeout—tetap gunakan try/catch di kode asinkron dan event handler.',
    },
  ],

  // =========================================================================
  // Next.js (nx-1 .. nx-8)
  // =========================================================================
  'nx-1': [
    {
      title: 'Konvensi File App Router (layout, page, template)',
      body: 'Di App Router (folder app/), setiap folder merepresentasikan segmen URL. Hanya folder yang memiliki page.tsx yang bisa diakses sebagai halaman publik. layout.tsx membungkus seluruh halaman di folder tersebut dan state-nya tetap bertahan saat berpindah sub-halaman (misal navbar dan sidebar), sedangkan folder dengan tanda kurung seperti (marketing)/ adalah route group untuk kerapian tanpa muncul di URL.',
      codeLabel: 'Next.js · Struktur Folder App Router',
      code: `app/
├── layout.tsx          # Root layout (wajib <html> & <body>)
├── page.tsx            # Route: /
├── (auth)/
│   └── login/page.tsx  # Route: /login (tanpa "(auth)")
└── kelas/
    ├── layout.tsx      # Layout khusus semua halaman /kelas/*
    ├── page.tsx        # Route: /kelas
    └── [slug]/page.tsx # Route dinamis: /kelas/typescript`,
      tip: 'Gunakan komponen <Link href="/kelas"> untuk navigasi internal agar Next.js melakukan prefetching dan transisi instan tanpa reload browser penuh.',
    },
    {
      title: 'Colocation Komponen & File Privat (_folder)',
      body: 'Dalam App Router, aman menaruh komponen, utilitas, dan file test langsung di dalam folder app/ karena hanya file khusus (page, route, layout, dll.) yang dipublikasikan sebagai URL. Untuk menyembunyikan folder dari sistem routing sepenuhnya, awali dengan garis bawah (misal _components/).',
      codeLabel: 'Next.js · Struktur Kolokasi Bersih',
      code: `app/kelas/
├── _components/KartuKelas.tsx  # tidak menjadi route
└── page.tsx                    # route /kelas`,
      tip: 'Jangan menaruh page.tsx dan route.ts di dalam folder segmen yang sama karena keduanya akan berebut menangani URL tersebut.',
    },
  ],
  'nx-2': [
    {
      title: 'Server Component vs Client Component ("use client")',
      body: 'Secara default, semua komponen di App Router adalah Server Component (RSC): dirender di server, boleh async untuk membaca database/secret langsung, dan tidak mengirim kode JS-nya ke browser. Tambahkan "use client" di baris paling atas HANYA pada komponen daun (leaf) yang membutuhkan useState, useEffect, event klik, atau API browser seperti localStorage.',
      codeLabel: 'Next.js · Pola Komposisi Server + Client',
      code: `// app/produk/page.tsx (Server Component)
import { TombolSuka } from './TombolSuka';

export default async function ProdukPage() {
  const data = { id: 'p-1', nama: 'Buku Next.js' }; // bisa langsung query DB
  return (
    <main>
      <h1>{data.nama}</h1>
      <TombolSuka id={data.id} />
    </main>
  );
}

// app/produk/TombolSuka.tsx (Client Component)
'use client';
import { useState } from 'react';
export function TombolSuka({ id }: { id: string }) {
  const [suka, setSuka] = useState(false);
  return <button onClick={() => setSuka(!suka)}>{suka ? 'Disukai' : 'Suka'} {id}</button>;
}`,
      tip: 'Jangan menambahkan "use client" di root layout.tsx—itu memaksa hampir seluruh pohon di bawahnya ikut dibundel ke client.',
    },
    {
      title: 'Props Lintas Batas Server -> Client Wajib Serializable',
      body: 'Saat Server Component mengirim props ke Client Component, nilainya harus bisa diserialisasi (string, number, boolean, array, plain object). Kamu tidak bisa mengoper fungsi, class instance, atau simbol langsung dari Server Component ke Client Component.',
      codeLabel: 'Next.js · Meneruskan Server Data ke Client',
      code: `// BENAR: Date diubah ke string ISO, hanya data yang dipakai dikirim
<KartuJadwal tanggalIso={jadwal.tanggal.toISOString()} judul={jadwal.judul} />`,
      tip: 'Jika Client Component perlu membungkus Server Component (misal Provider tema di layout), oper Server Component tersebut lewat prop children.',
    },
  ],
  'nx-3': [
    {
      title: 'Dynamic Route, Route Handler (API) & Metadata SEO',
      body: 'Segmen dinamis memakai kurung siku: [slug] untuk satu segmen, [...slug] untuk catch-all. Di Next.js 15+, params bersifat Promise dan di-await di Server Component atau Route Handler. Untuk API endpoint, buat file route.ts yang mengekspor fungsi HTTP (GET, POST, PUT, DELETE). Untuk SEO dinamis, ekspor generateMetadata.',
      codeLabel: 'Next.js · Route Handler GET & POST',
      code: `// app/api/halo/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ status: 'ok', waktu: Date.now() });
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body?.nama) {
    return NextResponse.json({ error: 'nama wajib' }, { status: 400 });
  }
  return NextResponse.json({ halo: body.nama }, { status: 201 });
}`,
      tip: 'Di dalam Server Component, jangan memanggil Route Handler API milik sendiri via fetch("/api/...")—panggil fungsi service/query database-nya langsung.',
    },
    {
      title: 'generateMetadata untuk SEO Per Halaman',
      body: 'Ekspor objek statis metadata untuk halaman biasa, atau fungsi async generateMetadata({ params }) untuk halaman dinamis (artikel, detail produk) agar title, description, dan tag Open Graph selalu sesuai isi halaman.',
      codeLabel: 'Next.js · Metadata Dinamis',
      code: `import type { Metadata } from 'next';

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: \`Belajar \${slug} | GoSchool\`,
    description: \`Panduan lengkap \${slug} berbahasa Indonesia.\`,
  };
}`,
      tip: 'Next.js otomatis menggabungkan metadata dari layout induk dan page anak, dan menyediakan template judul lewat title.template.',
    },
  ],
  'nx-4': [
    {
      title: 'File Konvensi loading.tsx, error.tsx & not-found.tsx',
      body: 'Next.js otomatis membungkus halaman dengan Suspense dan Error Boundary dari file konvensi: loading.tsx menampilkan skeleton saat Server Component mengambil data, error.tsx (WAJIB "use client") menangani error runtime beserta tombol reset(), dan not-found.tsx tampil ketika kamu memanggil fungsi notFound().',
      codeLabel: 'Next.js · error.tsx dengan Tombol Coba Lagi',
      code: `'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section>
      <h2>Gagal memuat halaman</h2>
      <p>{error.message}</p>
      <button type="button" onClick={() => reset()}>Coba Lagi</button>
    </section>
  );
}`,
      tip: 'Untuk menangani error di root layout.tsx sendiri, buat file terpisah bernama app/global-error.tsx yang juga menyertakan tag <html> dan <body>.',
    },
    {
      title: 'Memicu Halaman 404 dengan notFound()',
      body: 'Saat data dengan ID/slug tertentu tidak ditemukan di database, panggil notFound() dari next/navigation agar Next.js mengirim status HTTP 404 yang benar untuk SEO dan menampilkan not-found.tsx terdekat.',
      codeLabel: 'Next.js · Memanggil notFound()',
      code: `import { notFound } from 'next/navigation';

export default async function DetailArtikel({ id }: { id: string }) {
  const artikel = null; // hasil query DB
  if (!artikel) notFound();
  return <article>{/* ... */}</article>;
}`,
      tip: 'Jangan memanggil redirect() atau notFound() di dalam blok try/catch karena keduanya bekerja secara internal dengan melempar error khusus.',
    },
  ],
  'nx-5': [
    {
      title: 'Optimasi Gambar dengan next/image',
      body: 'Komponen <Image> otomatis mengubah format gambar ke WebP/AVIF, menyesuaikan ukuran sesuai perangkat, dan mencegah layout shift (CLS). Untuk gambar lokal yang di-import statis, ukuran otomatis terbaca; untuk gambar dinamis atau mode fill, selalu bungkus dengan container berposisi relative dan ukuran jelas.',
      codeLabel: 'Next.js · Penggunaan next/image yang Benar',
      code: `import Image from 'next/image';

export function BannerHero() {
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl">
      <Image
        src="/og-cover.png"
        alt="Ilustrasi kelas pemrograman GoSchool"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 1200px"
        className="object-cover"
      />
    </div>
  );
}`,
      tip: 'Tambahkan priority hanya pada gambar utama di atas lipatan layar (LCP) agar browser tidak mengunduh semua gambar sekaligus di awal.',
    },
    {
      title: 'Server Actions ("use server") & Validasi Ketat',
      body: 'Server Actions memungkinkan form atau tombol memanggil fungsi asynchronous yang berjalan eksklusif di server tanpa perlu membuat API route manual. Karena endpoint Server Action tetap dapat dipanggil lewat HTTP POST, wajib validasi input dan cek sesi autentikasi di setiap awal action.',
      codeLabel: 'Next.js · Server Action + revalidatePath',
      code: `'use server';
import { revalidatePath } from 'next/cache';

export async function tambahCatatan(formData: FormData) {
  const judul = String(formData.get('judul') ?? '').trim();
  if (judul.length < 3) {
    return { error: 'Judul minimal 3 karakter.' };
  }
  // Simpan ke database di sini...
  revalidatePath('/catatan');
  return { ok: true };
}`,
      tip: 'Panggil revalidatePath() atau revalidateTag() setelah mutasi data sukses supaya cache tampilan Next.js langsung diperbarui.',
    },
  ],
  'nx-6': [
    {
      title: 'Middleware untuk Guard Rute & Redirect Cepat',
      body: 'Middleware berjalan di depan request sebelum halaman dirender—cocok untuk redirect URL lama, mengatur header keamanan, atau pengecekan awal token sesi. Selalu tentukan config.matcher agar middleware tidak ikut berjalan pada aset statis (_next/static, favicon, gambar).',
      codeLabel: 'Next.js · middleware.ts dengan Matcher Rapi',
      code: `import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('sesi')?.value;
  if (!token && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};`,
      tip: 'Tetap lakukan verifikasi sesi penuh di server/API endpoint, jangan hanya mengandalkan keberadaan cookie di middleware.',
    },
    {
      title: 'Perbedaan redirect, rewrite & next.config Redirects',
      body: 'redirect() mengubah URL di address bar browser (status 307/308), cocok untuk pindah halaman atau habis login. rewrite() menampilkan isi route lain sementara URL di browser tetap sama (cocok untuk proxy API). Untuk redirect permanen statis, taruh di next.config.ts agar efisien.',
      codeLabel: 'Next.js · Redirect Statis di Config',
      code: `// next.config.ts
const nextConfig = {
  async redirects() {
    return [
      { source: '/belajar', destination: '/kelas', permanent: true },
    ];
  },
};
export default nextConfig;`,
      tip: 'Hindari memanggil query database berat atau library Node-only di dalam middleware yang berjalan di Edge runtime.',
    },
  ],
  'nx-7': [
    {
      title: 'Strategi Caching & Revalidation (Static, ISR, Dynamic)',
      body: 'Pahami tiga pola utama Next.js: Static (dibangun saat build, super cepat), ISR (diperbarui berkala memakai revalidate waktu atau on-demand lewat revalidateTag/revalidatePath), dan Dynamic (selalu segar setiap request untuk data privat seperti dashboard akun).',
      codeLabel: 'Next.js · ISR & On-Demand Tag',
      code: `// Perbarui otomatis setiap 60 detik atau lewat revalidateTag('kelas')
export async function ambilDaftarKelas() {
  const res = await fetch('/api/kelas', {
    next: { revalidate: 60, tags: ['kelas'] },
  });
  return res.json();
}`,
      tip: 'Untuk data personal pengguna yang berubah terus, selalu gunakan cache: "no-store" atau export const dynamic = "force-dynamic" agar data satu pengguna tidak ter-cache ke pengguna lain.',
    },
    {
      title: 'Membaca Data dengan Cepat Memakai Promise.all()',
      body: 'Kesalahan performa umum di Server Component adalah request waterfall (menunggu await A selesai baru mulai await B). Jika dua query tidak saling bergantung, jalankan paralel memakai Promise.all([queryA(), queryB()]).',
      codeLabel: 'Next.js · Fetch Paralel di Server Component',
      code: `const [profil, riwayat] = await Promise.all([
  ambilProfil(userId),
  ambilRiwayat(userId),
]);`,
      tip: 'Kamu juga bisa membungkus bagian halaman yang lambat dengan <Suspense> agar bagian cepat langsung terkirim ke browser lebih dulu (streaming).',
    },
  ],
  'nx-8': [
    {
      title: 'Aturan Environment Variables (Server vs Client)',
      body: 'Variabel lingkungan di .env.local bersifat privat di server secara default. Hanya variabel berawalan NEXT_PUBLIC_ yang disisipkan ke bundle JavaScript browser. Jangan pernah menaruh secret key, service role key, atau password database dengan awalan NEXT_PUBLIC_.',
      codeLabel: 'Next.js · Pemisahan Env Privat & Publik',
      code: `// .env.local (JANGAN commit ke Git)
// DATABASE_URL=...           -> hanya terbaca di server
// SUPABASE_SERVICE_KEY=...   -> hanya terbaca di server
// NEXT_PUBLIC_APP_NAME=GoSchool -> aman terbaca di browser

export const namaApp = process.env.NEXT_PUBLIC_APP_NAME ?? 'GoSchool';`,
      tip: 'Periksa selalu file .gitignore agar .env.local tidak pernah ikut ter-commit ke repositori publik.',
    },
    {
      title: 'Checklist Produksi & Optimasi Build',
      body: 'Sebelum deploy produksi, jalankan npm run build secara lokal untuk menangkap error TypeScript, ESLint, atau halaman dinamis yang gagal di-prerender. Gunakan header keamanan dasar (X-Content-Type-Options, Referrer-Policy) di next.config.ts dan nonaktifkan source map browser bila tidak ingin kode sumber mudah diinspeksi.',
      codeLabel: 'Next.js · Header Keamanan Dasar',
      code: `// next.config.ts
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};`,
      tip: 'Hindari menyetel typescript.ignoreBuildErrors: true di produksi kecuali keadaan darurat sementara—perbaiki error tipenya agar bug tidak lolos ke pengguna.',
    },
  ],
};
