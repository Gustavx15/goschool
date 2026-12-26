import { CHEATSHEETS } from './cheatsheets';
import { MINI_PROJECTS } from './projects';
import type { Lesson, LessonCard, QuizQuestion, Track } from './types';

export const TARGET_QUESTIONS_PER_LESSON = 30;

interface TrackDeepGuide {
  ecosystem: string;
  bestPractice: string;
  bestCode: string;
  pitfall: string;
  pitfallFix: string;
  production: string;
  keywords: [string, string, string, string];
}

const TRACK_DEEP_GUIDES: Record<string, TrackDeepGuide> = {
  python: {
    ecosystem:
      'Python dipakai luas di automasi skrip, analisis data (pandas, NumPy), machine learning (PyTorch, scikit-learn), hingga backend API (FastAPI, Django, Flask).',
    bestPractice:
      'Gunakan virtual environment (venv), type hints pada fungsi publik, context manager (with) untuk resource, dan ikuti pedoman gaya PEP 8.',
    bestCode: `from dataclasses import dataclass\n\n@dataclass\nclass Item:\n    nama: str\n    harga: int\n\ndef hitung_total(items: list[Item]) -> int:\n    return sum(i.harga for i in items if i.harga > 0)`,
    pitfall:
      'Default argument mutable seperti def f(data=[]): akan berbagi list yang sama di antara semua pemanggilan fungsi.',
    pitfallFix: 'Gunakan None sebagai nilai default, lalu buat list baru di dalam fungsi.',
    production:
      'Sertakan pytest untuk pengujian otomatis, linter Ruff/Flake8, logging terstruktur, dan pin versi paket lewat pyproject.toml atau requirements.txt.',
    keywords: ['PEP 8', 'with context manager', 'type hints', 'venv'],
  },
  javascript: {
    ecosystem:
      'JavaScript berjalan di semua browser modern untuk antarmuka interaktif dan di server lewat Node.js/Bun/Deno.',
    bestPractice:
      'Utamakan const secara default, gunakan let hanya jika nilai berubah, hindari var, dan pakai === agar tidak terkena konversi tipe otomatis.',
    bestCode: `const ambilAktif = (users = []) =>\n  users\n    .filter(({ aktif }) => Boolean(aktif))\n    .map(({ nama }) => nama.trim());`,
    pitfall:
      'Membandingkan dengan == dapat menghasilkan true yang mengejutkan (misal "0" == 0), dan tidak menangani rejection pada Promise.',
    pitfallFix: 'Selalu gunakan strict equality === serta blok try/catch pada async/await.',
    production:
      'Aktifkan bundler modern (Vite), ESLint, validasi input runtime, dan hindari innerHTML untuk teks dari pengguna agar terhindar dari XSS.',
    keywords: ['const/let', 'strict equality ===', 'async/await', 'ESLint'],
  },
  typescript: {
    ecosystem:
      'TypeScript adalah superset JavaScript bertipe statis yang menjadi standar di proyek React, Next.js, Vue, NestJS, hingga monorepo berskala besar.',
    bestPractice:
      'Aktifkan mode strict di tsconfig.json, gunakan unknown daripada any saat menerima data eksternal, lalu lakukan type narrowing.',
    bestCode: `type Result<T> =\n  | { ok: true; data: T }\n  | { ok: false; error: string };\n\nfunction unwrap<T>(res: Result<T>): T {\n  if (!res.ok) throw new Error(res.error);\n  return res.data;\n}`,
    pitfall:
      'Memakai tipe any atau type assertion (as Foo) secara berlebihan menghapus manfaat pemeriksaan tipe saat kompilasi.',
    pitfallFix: 'Gunakan union type, discriminated union, dan validator skema seperti Zod.',
    production:
      'Jalankan tsc --noEmit di pipeline CI agar error tipe selalu tertangkap sebelum kode digabung ke branch utama.',
    keywords: ['strict mode', 'unknown', 'discriminated union', 'tsc --noEmit'],
  },
  java: {
    ecosystem:
      'Java mendominasi backend enterprise (Spring Boot), sistem perbankan, pemrosesan data besar (Kafka, Spark), dan fondasi Android.',
    bestPractice:
      'Manfaatkan Java Record untuk DTO immutable, Optional untuk nilai yang mungkin kosong, serta interface untuk memisahkan kontrak dan implementasi.',
    bestCode: `public record Pengguna(String id, String nama) {}\n\npublic String sapa(Pengguna u) {\n    return "Halo, " + u.nama();\n}`,
    pitfall:
      'Membandingkan dua String memakai == alih-alih .equals(), yang membandingkan referensi memori bukan isi teksnya.',
    pitfallFix: 'Selalu gunakan Objects.equals(a, b) atau a.equals(b) dan cek null.',
    production:
      'Gunakan Maven/Gradle, kelola koneksi lewat connection pool (HikariCP), tulis unit test JUnit 5, dan pantau memori JVM dengan metrics.',
    keywords: ['record', 'Optional', 'Objects.equals', 'Spring Boot'],
  },
  c: {
    ecosystem:
      'C menjadi tulang punggung sistem operasi, embedded system, driver perangkat keras, kompiler, dan library berperforma tinggi.',
    bestPractice:
      'Selalu periksa ukuran buffer sebelum menyalin string, inisialisasi pointer ke NULL, dan pasangkan setiap malloc() dengan tepat satu free().',
    bestCode: `char *buf = malloc(64);\nif (buf == NULL) return 1;\nsnprintf(buf, 64, "Halo %s", "GoSchool");\nfree(buf);\nbuf = NULL;`,
    pitfall:
      'Buffer overflow, use-after-free, dan memory leak terjadi ketika batas array atau siklus hidup memori tidak dijaga manual.',
    pitfallFix: 'Gunakan snprintf/strncpy, kompilasi dengan -Wall -Wextra -Werror, dan uji dengan AddressSanitizer.',
    production:
      'Otomatisasi build via Makefile/CMake, aktifkan sanitizer di pengujian, dan audit seluruh input eksternal sebelum operasi pointer.',
    keywords: ['malloc/free', 'snprintf', 'pointer NULL', 'AddressSanitizer'],
  },
  cpp: {
    ecosystem:
      'C++ dipakai pada game engine (Unreal), grafik 3D, sistem trading berlatensi rendah, robotika, dan aplikasi desktop berat.',
    bestPractice:
      'Terapkan prinsip RAII dengan smart pointer (std::unique_ptr, std::shared_ptr) dan gunakan kontainer STL (std::vector, std::string).',
    bestCode: `#include <memory>\n#include <vector>\n\nauto buatDaftar() {\n    auto v = std::make_unique<std::vector<int>>();\n    v->push_back(42);\n    return v;\n}`,
    pitfall:
      'Memakai raw new/delete manual dan mengembalikan reference ke variabel lokal yang sudah hancur saat fungsi selesai.',
    pitfallFix: 'Utamakan pass-by-const-reference dan smart pointer otomatis.',
    production:
      'Gunakan CMake modern, C++20, clang-format/clang-tidy, serta GoogleTest dan AddressSanitizer di pipeline pengujian.',
    keywords: ['RAII', 'std::unique_ptr', 'std::vector', 'CMake'],
  },
  csharp: {
    ecosystem:
      'C# dan .NET dipakai luas untuk web API (ASP.NET Core), aplikasi desktop/mobile (MAUI), layanan cloud, dan pengembangan game Unity.',
    bestPractice:
      'Manfaatkan async/await dari hulu ke hilir, LINQ untuk transformasi data yang terbaca, serta record class untuk model data immutable.',
    bestCode: `public record Produk(string Nama, decimal Harga);\n\nvar mahal = daftar\n    .Where(p => p.Harga >= 100_000m)\n    .Select(p => p.Nama)\n    .ToList();`,
    pitfall:
      'Memanggil .Result atau .Wait() pada Task di dalam aplikasi web bisa memicu deadlock atau memblokir thread pool.',
    pitfallFix: 'Selalu gunakan await secara konsisten hingga controller/endpoint.',
    production:
      'Aktifkan nullable reference types, gunakan Dependency Injection bawaan .NET, logging terstruktur, dan pengujian xUnit.',
    keywords: ['LINQ', 'async Task', 'record', 'ASP.NET Core'],
  },
  go: {
    ecosystem:
      'Go dirancang untuk layanan backend konkuren, microservices, CLI tools, dan infrastruktur cloud modern (Docker, Kubernetes).',
    bestPractice:
      'Tangani setiap error secara eksplisit, teruskan context.Context pada operasi I/O/jaringan, dan jaga agar goroutine selalu punya kondisi berhenti.',
    bestCode: `func bacaData(ctx context.Context) error {\n    if err := ctx.Err(); err != nil {\n        return fmt.Errorf("dibatalkan: %w", err)\n    }\n    return nil\n}`,
    pitfall:
      'Goroutine leak terjadi saat goroutine menunggu channel yang tidak pernah ditutup atau tidak mendengarkan ctx.Done().',
    pitfallFix: 'Gunakan context timeout/cancel, sync.WaitGroup, dan tutup channel dari sisi pengirim.',
    production:
      'Jalankan go vet, go test -race, format otomatis gofmt, dan kompilasi binary statis kecil untuk container produksi.',
    keywords: ['goroutine', 'context.Context', 'fmt.Errorf %w', 'go test -race'],
  },
  rust: {
    ecosystem:
      'Rust unggul untuk sistem berkecepatan tinggi yang aman memori, CLI, WebAssembly, jaringan, dan komponen infrastruktur.',
    bestPractice:
      'Biarkan compiler membimbing ownership dan borrowing; pakai Result<T, E> dengan operator ? serta enum eksplisit dibanding nilai null.',
    bestCode: `fn bagi(a: f64, b: f64) -> Result<f64, &'static str> {\n    if b == 0.0 { return Err("pembagi nol"); }\n    Ok(a / b)\n}`,
    pitfall:
      'Memakai .unwrap() di jalur kode produksi menyebabkan program panic saat input tak terduga atau file tidak ditemukan.',
    pitfallFix: 'Gunakan match, unwrap_or_default(), atau teruskan error dengan ?.',
    production:
      'Jalankan cargo clippy, cargo fmt, cargo test, dan pastikan build rilis menggunakan cargo build --release.',
    keywords: ['ownership', 'borrowing', 'Result<T, E>', 'cargo clippy'],
  },
  sql: {
    ecosystem:
      'SQL adalah bahasa standar untuk query, analitik, dan manipulasi data di PostgreSQL, MySQL, MariaDB, SQLite, hingga SQL Server.',
    bestPractice:
      'Selalu gunakan parameterized query untuk mencegah SQL Injection, pilih kolom yang dibutuhkan saja, dan buat index pada kolom filter/JOIN.',
    bestCode: `SELECT u.nama, COUNT(o.id) AS total_order\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.nama\nORDER BY total_order DESC;`,
    pitfall:
      'Menjalankan UPDATE atau DELETE tanpa klausa WHERE dapat mengubah atau menghapus seluruh baris dalam tabel.',
    pitfallFix: 'Selalu uji klausa WHERE dengan SELECT terlebih dahulu dan bungkus perubahan besar dalam transaksi.',
    production:
      'Kelola skema lewat migration berversi, aktifkan backup otomatis, dan analisis query lambat memakai EXPLAIN ANALYZE.',
    keywords: ['parameterized query', 'INDEX', 'EXPLAIN ANALYZE', 'TRANSACTION'],
  },
  html: {
    ecosystem:
      'HTML5 mendefinisikan struktur dan makna seluruh halaman web, menjadi fondasi SEO, aksesibilitas screen reader, dan integrasi browser.',
    bestPractice:
      'Gunakan elemen semantik (header, nav, main, article, footer), sertakan alt deskriptif pada gambar, dan hubungkan setiap input dengan label.',
    bestCode: `<main>\n  <article>\n    <h1>Judul Artikel</h1>\n    <p>Isi ringkas yang mudah dipahami.</p>\n  </article>\n</main>`,
    pitfall:
      'Menggunakan div clickable tanpa role/tabindex/keyboard handler membuat halaman sulit dipakai pengguna keyboard dan screen reader.',
    pitfallFix: 'Pakai elemen button asli untuk aksi dan tag a dengan href untuk navigasi.',
    production:
      'Sertakan meta viewport, judul unik, Open Graph, serta validasi aksesibilitas lewat Lighthouse.',
    keywords: ['semantik HTML5', 'alt text', 'label form', 'button vs div'],
  },
  css: {
    ecosystem:
      'CSS mengatur tata letak, tipografi, animasi, dan tema responsif (mobile-first) di seluruh perangkat dan ukuran layar.',
    bestPractice:
      'Gunakan CSS Custom Properties (:root) untuk token warna/spasi, Flexbox untuk 1 dimensi, Grid untuk 2 dimensi, dan pendekatan mobile-first.',
    bestCode: `.grid-kartu {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1rem;\n}`,
    pitfall:
      'Memakai selektor terlalu spesifik atau !important terus-menerus membuat stylesheet sulit dipelihara dan merusak tema gelap.',
    pitfallFix: 'Jaga spesifisitas rendah, gunakan class terstruktur, dan hindari ukuran piksel kaku untuk container.',
    production:
      'Periksa kontras warna WCAG AA, uji responsivitas di lebar 360px–1440px, dan hormati prefers-reduced-motion.',
    keywords: ['Flexbox', 'CSS Grid', 'Custom Properties', 'mobile-first'],
  },
  react: {
    ecosystem:
      'React membangun antarmuka berbasis komponen deklaratif untuk SPA, dashboard, aplikasi enterprise, hingga mobile lewat React Native.',
    bestPractice:
      'Jaga state seminimal mungkin (hitung nilai turunan dengan logika langsung atau useMemo), dan selalu gunakan key stabil unik pada list.',
    bestCode: `function Daftar({ items }: { items: { id: string; judul: string }[] }) {\n  return (\n    <ul>\n      {items.map((item) => (\n        <li key={item.id}>{item.judul}</li>\n      ))}\n    </ul>\n  );\n}`,
    pitfall:
      'Memutasi state array/objek secara langsung (misal list.push(x)) tidak memicu re-render karena referensi objeknya sama.',
    pitfallFix: 'Buat salinan baru dengan spread [...list, x] atau .map()/.filter().',
    production:
      'Tambahkan Error Boundary, lazy loading route, pengujian komponen dengan Testing Library, dan audit performa render.',
    keywords: ['immutability', 'key stabil', 'useEffect cleanup', 'Error Boundary'],
  },
  nextjs: {
    ecosystem:
      'Next.js menyatukan React Server Components, SSR/SSG, routing berbasis folder (App Router), dan API Route Handlers untuk aplikasi full-stack.',
    bestPractice:
      'Biarkan komponen tetap menjadi Server Component secara default, dan tambahkan "use client" hanya pada komponen yang butuh state/event browser.',
    bestCode: `export default async function Page() {\n  const res = await fetch('https://api.example.com/posts', {\n    next: { revalidate: 60 },\n  });\n  const posts = await res.json();\n  return <main>{posts.length} artikel</main>;\n}`,
    pitfall:
      'Menyimpan secret key tanpa perlindungan di variabel NEXT_PUBLIC_ akan mengekspos rahasia tersebut ke bundle browser.',
    pitfallFix: 'Gunakan prefix NEXT_PUBLIC_ khusus untuk nilai publik yang memang aman terlihat pengguna.',
    production:
      'Optimalkan gambar dengan next/image, atur metadata SEO dinamis, dan uji build produksi lewat next build.',
    keywords: ['App Router', 'Server Components', 'use client', 'NEXT_PUBLIC_'],
  },
  php: {
    ecosystem:
      'PHP 8+ menggerakkan sebagian besar web server di dunia, CMS (WordPress), serta framework modern seperti Laravel dan Symfony.',
    bestPractice:
      'Aktifkan strict_types=1, manfaatkan ekspresi match PHP 8, typed properties, dan gunakan PDO prepared statement untuk semua query database.',
    bestCode: `<?php\ndeclare(strict_types=1);\n\n$stmt = $pdo->prepare('SELECT nama FROM users WHERE id = ?');\n$stmt->execute([$id]);`,
    pitfall:
      'Menggabungkan input $_GET/$_POST langsung ke query SQL atau echo tanpa htmlspecialchars membuka celah SQL Injection dan XSS.',
    pitfallFix: 'Selalu pakai prepared statement PDO dan htmlspecialchars($teks, ENT_QUOTES, "UTF-8").',
    production:
      'Kelola dependensi lewat Composer, aktifkan OPcache di server, dan matikan display_errors pada lingkungan produksi.',
    keywords: ['strict_types', 'PDO prepared', 'htmlspecialchars', 'Composer'],
  },
  laravel: {
    ecosystem:
      'Laravel mempercepat pengembangan aplikasi full-stack PHP dengan Eloquent ORM, Blade/Inertia, Queue, Scheduler, dan sistem autentikasi lengkap.',
    bestPractice:
      'Validasi request lewat Form Request class, cegah N+1 query dengan eager loading with(), dan gunakan Mass Assignment $fillable secara eksplisit.',
    bestCode: `$posts = Post::with('author')\n    ->where('published', true)\n    ->latest()\n    ->paginate(15);`,
    pitfall:
      'Menjalankan query relasi di dalam loop Blade/foreach tanpa with() memicu puluhan hingga ratusan query (N+1 problem).',
    pitfallFix: 'Selalu gunakan eager loading dan pantau query memakai Debugbar atau Telescope saat dev.',
    production:
      'Jalankan php artisan config:cache, route:cache, view:cache, dan simpan pekerjaan berat ke Queue.',
    keywords: ['Eloquent with()', 'Form Request', '$fillable', 'Artisan Queue'],
  },
  kotlin: {
    ecosystem:
      'Kotlin adalah bahasa utama pengembangan Android modern (Jetpack Compose), server backend (Ktor, Spring), dan Kotlin Multiplatform.',
    bestPractice:
      'Manfaatkan null safety (?, ?:, let), data class untuk model immutable, serta Coroutines (Flow) untuk proses asynchronous.',
    bestCode: `data class Siswa(val nama: String, val nilai: Int)\n\nfun labelLulus(s: Siswa?): String =\n    s?.takeIf { it.nilai >= 75 }?.nama ?: "Belum Lulus"`,
    pitfall:
      'Memakai operator !! secara sembarangan mengembalikan risiko NullPointerException yang seharusnya dicegah Kotlin.',
    pitfallFix: 'Gunakan safe call ?. dan Elvis operator ?: atau validasi requireNotNull yang jelas.',
    production:
      'Tulis UI deklaratif dengan Jetpack Compose, kelola state via StateFlow, dan aktifkan R8/ProGuard saat rilis APK/AAB.',
    keywords: ['null safety', 'data class', 'Coroutines', 'Jetpack Compose'],
  },
  swift: {
    ecosystem:
      'Swift adalah bahasa modern Apple untuk iOS, macOS, watchOS, tvOS, hingga visionOS dengan UI deklaratif SwiftUI.',
    bestPractice:
      'Utamakan struct (value type) dibanding class bila tidak butuh pewarisan, dan buka optional dengan guard let / if let.',
    bestCode: `func sapa(nama: String?) -> String {\n    guard let nama, !nama.isEmpty else { return "Halo, Tamu" }\n    return "Halo, \\(nama)"\n}`,
    pitfall:
      'Force unwrapping optional (!) saat data dari API kosong akan langsung menghentikan aplikasi (crash).',
    pitfallFix: 'Selalu tangani optional dengan guard let, if let, atau nil-coalescing ??.',
    production:
      'Gunakan Swift Concurrency (async/await), hindari retain cycle dengan [weak self] di closure, dan jalankan XCTest.',
    keywords: ['guard let', 'struct value type', 'async/await', '[weak self]'],
  },
  dart: {
    ecosystem:
      'Dart dirancang khusus untuk antarmuka lintas platform berkecepatan tinggi melalui Flutter, serta mendukung server CLI dan web.',
    bestPractice:
      'Gunakan final/const sebanyak mungkin, sound null safety, dan pola async/await untuk pembacaan data atau API.',
    bestCode: `Future<String> ambilNama(String? raw) async {\n  final bersih = raw?.trim() ?? '';\n  return bersih.isEmpty ? 'Pelajar' : bersih;\n}`,
    pitfall:
      'Tidak menggunakan const pada konstruktor immutable membuat Flutter/Dart mengalokasikan ulang objek saat build berulang.',
    pitfallFix: 'Aktifkan dart analyze dan tambahkan const di widget atau objek statis.',
    production:
      'Jalankan dart format, dart analyze, dan unit test paket sebelum kompilasi produksi.',
    keywords: ['null safety', 'final/const', 'Future async', 'dart analyze'],
  },
  flutter: {
    ecosystem:
      'Flutter membangun aplikasi Android, iOS, Web, dan Desktop dari satu codebase Dart dengan performa render native.',
    bestPractice:
      'Pecah widget besar menjadi komponen kecil const, pisahkan state dari UI, dan selalu buang (dispose) Controller di State.',
    bestCode: `class KartuInfo extends StatelessWidget {\n  const KartuInfo({super.key, required this.judul});\n  final String judul;\n\n  @override\n  Widget build(BuildContext context) => Card(child: Text(judul));\n}`,
    pitfall:
      'Memanggil setState() setelah widget sudah tidak terpasang (async callback selesai belakangan) menimbulkan error.',
    pitfallFix: 'Cek if (!mounted) return; setelah operasi await sebelum memanggil setState.',
    production:
      'Gunakan ListView.builder untuk daftar panjang, uji di perangkat nyata, dan optimalkan ukuran aset gambar.',
    keywords: ['const Widget', 'mounted check', 'dispose()', 'ListView.builder'],
  },
  nodejs: {
    ecosystem:
      'Node.js menjalankan JavaScript/TypeScript di sisi server untuk REST/GraphQL API, WebSocket real-time, worker, dan tooling CLI.',
    bestPractice:
      'Hindari operasi sinkron (fs.readFileSync) di jalur request HTTP, gunakan async/await, dan selalu tangani rejection serta error middleware.',
    bestCode: `import { readFile } from 'node:fs/promises';\n\nexport async function muatJson(path: string) {\n  const raw = await readFile(path, 'utf8');\n  return JSON.parse(raw);\n}`,
    pitfall:
      'Operasi CPU berat atau I/O sinkron di main thread memblokir Event Loop sehingga seluruh user lain ikut menunggu.',
    pitfallFix: 'Gunakan API asinkron (promises), stream untuk file besar, atau worker thread.',
    production:
      'Sertakan rate limiting, validasi body request, helmet header keamanan, graceful shutdown SIGTERM, dan health endpoint.',
    keywords: ['Event Loop', 'fs/promises', 'Streams', 'Graceful Shutdown'],
  },
  tailwind: {
    ecosystem:
      'Tailwind CSS menyatukan sistem desain utility-first langsung di markup sehingga komponen lebih cepat dibuat dan konsisten.',
    bestPractice:
      'Bangun skala warna/spasi konsisten, gunakan varian responsif mobile-first (sm:, md:, lg:), dan ekstrak komponen React/Vue saat pola berulang.',
    bestCode: `<button className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700">\n  Simpan Perubahan\n</button>`,
    pitfall:
      'Menyusun nama class Tailwind secara dinamis seperti bg-${color}-500 menyebabkan class tersebut terhapus saat proses tree-shaking/build.',
    pitfallFix: 'Gunakan mapping objek penuh dengan nama class literal utuh.',
    production:
      'Audit kontras mode gelap (dark:), kurangi duplikasi lewat komponen UI reusable, dan pastikan build produksi menghapus class tak terpakai.',
    keywords: ['utility-first', 'mobile-first', 'class literal', 'dark: variant'],
  },
  git: {
    ecosystem:
      'Git adalah sistem kontrol versi terdistribusi yang wajib dipakai di hampir seluruh tim perangkat lunak modern.',
    bestPractice:
      'Buat commit kecil yang fokus dengan pesan jelas (mis. feat:, fix:), gunakan feature branch, dan periksa git diff sebelum commit.',
    bestCode: `git switch -c feat/validasi-form\ngit add -p\ngit commit -m "feat: tambah validasi email form"`,
    pitfall:
      'Menjalankan git push --force ke branch utama (main) dapat menghapus histori kerja rekan tim secara permanen.',
    pitfallFix: 'Gunakan branch terpisah, Pull Request, dan --force-with-lease hanya di branch pribadi.',
    production:
      'Pasang .gitignore rapi agar file .env dan node_modules tidak pernah masuk repositori publik.',
    keywords: ['branching', 'git diff', '.gitignore', 'Pull Request'],
  },
  docker: {
    ecosystem:
      'Docker mengemas aplikasi beserta dependensinya ke dalam container agar berjalan konsisten dari laptop lokal hingga server cloud.',
    bestPractice:
      'Gunakan multi-stage build, image dasar ramping (alpine/slim), jalankan proses sebagai non-root user, dan manfaatkan layer caching.',
    bestCode: `FROM node:20-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build`,
    pitfall:
      'Menyalin file .env, node_modules, atau folder build lokal tanpa .dockerignore membuat image membengkak dan berisiko membocorkan rahasia.',
    pitfallFix: 'Sertakan file .dockerignore dan kirim rahasia lewat environment variable saat runtime.',
    production:
      'Tambahkan HEALTHCHECK, batasi versi tag image (hindari :latest di produksi), dan pindai kerentanan image secara rutin.',
    keywords: ['multi-stage build', '.dockerignore', 'non-root user', 'HEALTHCHECK'],
  },
  vue: {
    ecosystem:
      'Vue.js adalah framework JavaScript progresif yang ramah dipelajari dan tangguh untuk SPA maupun SSR lewat Nuxt.',
    bestPractice:
      'Gunakan Composition API (<script setup>), ref() untuk primitif, computed() untuk nilai turunan, dan selalu beri :key unik di v-for.',
    bestCode: `<script setup lang="ts">\nimport { ref, computed } from 'vue';\nconst hitung = ref(1);\nconst ganda = computed(() => hitung.value * 2);\n</script>`,
    pitfall:
      'Melakukan destructuring langsung pada objek reactive() tanpa toRefs() akan memutus sifat reaktivitas Vue.',
    pitfallFix: 'Gunakan ref() atau toRefs(state) saat memecah properti reactive.',
    production:
      'Kelola state global dengan Pinia, aktifkan TypeScript Volar/vue-tsc, dan pisahkan logika reusable ke composables.',
    keywords: ['script setup', 'computed()', 'toRefs()', 'Pinia'],
  },
  ruby: {
    ecosystem:
      'Ruby dikenal dengan sintaks yang ekspresif dan manusiawi, serta menggerakkan framework produktif Ruby on Rails.',
    bestPractice:
      'Manfaatkan method enumerable (.map, .select, .reduce), simbol (:aktif), dan keyword arguments agar pemanggilan method jelas.',
    bestCode: `def sapa(nama:, peran: 'Pelajar')\n  "Halo #{nama} (#{peran})"\nend`,
    pitfall:
      'Mengubah string/array secara tidak sengaja memakai method bang (!) seperti .sort! atau .gsub! dapat menimbulkan efek samping tersembunyi.',
    pitfallFix: 'Gunakan versi non-mutasi (.sort, .gsub) kecuali memang ingin mengubah objek aslinya.',
    production:
      'Kelola gem lewat Bundler, format kode dengan RuboCop, dan bangun cakupan pengujian RSpec.',
    keywords: ['Enumerable', 'keyword args', 'bang method !', 'RSpec'],
  },
  linux: {
    ecosystem:
      'Linux adalah sistem operasi utama untuk server cloud, container Docker, perangkat jaringan, dan lingkungan kerja developer profesional.',
    bestPractice:
      'Biasakan mengutip variabel shell ("$var"), pakai set -euo pipefail di skrip Bash, dan pahami hak akses chmod/chown.',
    bestCode: `#!/usr/bin/env bash\nset -euo pipefail\nTARGET="\${1:-./dist}"\nls -la "$TARGET"`,
    pitfall:
      'Perintah penghapusan dengan variabel kosong tanpa tanda kutip (mis. rm -rf $DIR/) bisa menghapus file sistem penting.',
    pitfallFix: 'Gunakan tanda kutip, validasi variabel dengan ${DIR:?}, dan uji dulu dengan echo atau ls.',
    production:
      'Otomatisasi tugas lewat systemd/cron, amankan SSH memakai key (matikan password root), dan pantau log via journalctl.',
    keywords: ['set -euo pipefail', 'chmod/chown', 'kutip "$var"', 'journalctl'],
  },
  mongodb: {
    ecosystem:
      'MongoDB adalah database NoSQL berbasis dokumen JSON/BSON yang fleksibel untuk katalog produk, analitik event, dan aplikasi berskala besar.',
    bestPractice:
      'Rancang skema berdasarkan pola query (embed untuk relasi 1-ke-sedikit, reference untuk data besar), dan pasang index pada field pencarian.',
    bestCode: `db.orders.aggregate([\n  { $match: { status: "lunas" } },\n  { $group: { _id: "$kota", total: { $sum: "$harga" } } }\n]);`,
    pitfall:
      'Memasukkan array yang tumbuh tanpa batas (unbounded array) ke satu dokumen dapat menembus batas ukuran dokumen 16 MB.',
    pitfallFix: 'Pindahkan log/riwayat berjumlah besar ke koleksi terpisah dengan reference ID.',
    production:
      'Aktifkan autentikasi, replikasi (replica set), backup berkala, dan cek efisiensi query memakai .explain("executionStats").',
    keywords: ['embed vs reference', 'aggregation', 'index', 'batas 16 MB'],
  },
};

function deterministicHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeShuffledMcq(
  id: string,
  type: QuizQuestion['type'],
  prompt: string,
  correctOption: string,
  wrongOptions: string[],
  explanation: string,
  code?: string,
): QuizQuestion {
  const uniqueWrongs = Array.from(
    new Set(wrongOptions.filter((w) => w && w.trim() !== correctOption.trim())),
  );
  const fallbacks = [
    'Mengabaikan struktur tipe data dan validasi',
    'Menjalankan kode tanpa pengujian dasar',
    'Menghapus seluruh konfigurasi proyek',
    'Mengganti semua fungsi dengan komentar kosong',
  ];
  for (const fb of fallbacks) {
    if (uniqueWrongs.length >= 3) break;
    if (fb !== correctOption.trim() && !uniqueWrongs.includes(fb)) uniqueWrongs.push(fb);
  }
  const pool = [correctOption.trim(), ...uniqueWrongs.slice(0, 3)];
  // Deterministic Fisher-Yates shuffle based on question id
  let seed = deterministicHash(id);
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return {
    id,
    type,
    prompt,
    code,
    options: pool,
    correctIndex: pool.indexOf(correctOption.trim()),
    explanation,
  };
}

function shortText(s: string, maxLen = 78): string {
  const clean = s.replace(/\s+/g, ' ').trim();
  return clean.length <= maxLen ? clean : `${clean.slice(0, maxLen - 1).trim()}…`;
}

export function enrichTrackCurriculum(track: Track): Track {
  const guide = TRACK_DEEP_GUIDES[track.id] ?? {
    ecosystem: `${track.name} dipakai secara luas untuk membangun aplikasi modern yang terstruktur dan mudah dirawat.`,
    bestPractice: `Gunakan struktur kode bersih, penamaan variabel jelas, dan validasi input saat bekerja dengan ${track.name}.`,
    bestCode: `// Praktik bersih pada ${track.name}`,
    pitfall: `Menulis kode ${track.name} tanpa pengujian atau penanganan error sering menimbulkan bug tersembunyi.`,
    pitfallFix: 'Pisahkan logika kecil, tangani error secara eksplisit, dan uji tiap perubahan.',
    production: `Terapkan linter, pengujian otomatis, dan dokumentasi singkat sebelum merilis proyek ${track.name}.`,
    keywords: [track.name, 'best practice', 'testing', 'error handling'] as [
      string,
      string,
      string,
      string,
    ],
  };

  const csItems = CHEATSHEETS.find((c) => c.trackId === track.id)?.items ?? [];
  const otherCsItems = CHEATSHEETS.filter((c) => c.trackId !== track.id).flatMap((c) => c.items);
  const project = MINI_PROJECTS.find((p) => p.trackId === track.id);
  const otherTrackNames = ['Python', 'JavaScript', 'SQL', 'Rust', 'Docker', 'Go', 'CSS', 'Git'].filter(
    (n) => n !== track.name,
  );
  const allLessonTitles = track.lessons.map((l) => l.title);

  const enrichedLessons: Lesson[] = track.lessons.map((lesson, lessonIdx) => {
    // 1. Add deep reference cards to make every track comprehensive
    const extraCards: LessonCard[] = [
      {
        title: `Best Practice ${track.name}: ${lesson.title}`,
        body: `${guide.bestPractice} Terapkan prinsip ini saat mempraktikkan materi "${lesson.title}" agar kode tetap rapi ketika proyek membesar.`,
        code: guide.bestCode,
        codeLabel: `${track.name} • Pola Bersih`,
        tip: `Kata kunci penting: ${guide.keywords.join(' • ')}.`,
      },
      {
        title: `Jebakan Umum & Debugging di ${track.name}`,
        body: `${guide.pitfall} Solusi: ${guide.pitfallFix}`,
        tip: guide.production,
      },
    ];

    if (lessonIdx === 0) {
      extraCards.unshift({
        title: `Peta Ekosistem ${track.name}`,
        body: guide.ecosystem,
        tip: `Jalur ${track.name} terdiri dari ${track.lessons.length} modul dari Pemula hingga Mahir. Untuk membuka sertifikat, capai skor 100% di seluruh kuis modul dan 50/50 pada Ujian Akhir.`,
      });
    }

    const cards = [...lesson.cards, ...extraCards];

    // 2. Preserve all existing curated questions first, then expand deterministically to 30
    const seenIds = new Set<string>();
    const seenPrompts = new Set<string>();
    const questions: QuizQuestion[] = [];

    for (const q of lesson.questions) {
      if (!seenIds.has(q.id)) {
        seenIds.add(q.id);
        seenPrompts.add(q.prompt.trim().toLowerCase());
        questions.push(q);
      }
    }

    const pushCandidate = (q: QuizQuestion) => {
      if (questions.length >= TARGET_QUESTIONS_PER_LESSON) return;
      const pKey = q.prompt.trim().toLowerCase();
      if (seenIds.has(q.id) || seenPrompts.has(pKey)) return;
      seenIds.add(q.id);
      seenPrompts.add(pKey);
      questions.push(q);
    };

    const nextId = () => `${lesson.id}-x${questions.length + 1}`;
    const otherLessonTitles = allLessonTitles.filter((t) => t !== lesson.title);

    // 2a. Questions derived directly from this lesson's own cards
    lesson.cards.forEach((card, ci) => {
      const siblingCardTitles = lesson.cards
        .filter((_, idx) => idx !== ci)
        .map((c) => shortText(c.title, 65));

      pushCandidate(
        makeShuffledMcq(
          nextId(),
          'mcq',
          `Pada modul "${lesson.title}", konsep mana yang menjelaskan ringkasan berikut: "${shortText(card.body, 95)}"?`,
          shortText(card.title, 65),
          [...siblingCardTitles, ...otherLessonTitles.slice(0, 3)],
          `Bagian "${card.title}" pada ${track.name} membahas: ${shortText(card.body, 110)}`,
        ),
      );

      if (card.tip) {
        const otherTips = track.lessons
          .flatMap((l) => l.cards)
          .filter((c) => c.tip && c.tip !== card.tip)
          .map((c) => shortText(c.tip as string, 74));
        pushCandidate(
          makeShuffledMcq(
            nextId(),
            'mcq',
            `Manakah saran praktik terbaik yang tepat terkait "${card.title}" di ${track.name}?`,
            shortText(card.tip, 74),
            otherTips.slice(ci % Math.max(1, otherTips.length), (ci % Math.max(1, otherTips.length)) + 3).length >= 3
              ? otherTips.slice(ci % Math.max(1, otherTips.length), (ci % Math.max(1, otherTips.length)) + 3)
              : [
                  `Selalu hindari dokumentasi dan pengujian pada ${track.name}`,
                  'Biarkan error runtime tanpa penanganan apa pun',
                  'Duplikasi kode yang sama di seluruh file proyek',
                ],
            card.tip,
          ),
        );
      }

      if (card.code) {
        const firstLine = card.code
          .split('\n')
          .map((l) => l.trim())
          .find((l) => l.length > 0 && !l.startsWith('//') && !l.startsWith('#'));
        if (firstLine) {
          const otherCodes = track.lessons
            .flatMap((l) => l.cards)
            .filter((c) => c.code && c.code !== card.code)
            .map((c) =>
              (c.code as string)
                .split('\n')
                .map((x) => x.trim())
                .find((x) => x.length > 0 && !x.startsWith('//') && !x.startsWith('#')),
            )
            .filter((x): x is string => Boolean(x) && x !== firstLine)
            .map((x) => shortText(x, 60));

          pushCandidate(
            makeShuffledMcq(
              nextId(),
              'output',
              `Cuplikan kode ${track.name} di bawah paling tepat berkaitan dengan topik apa?`,
              shortText(card.title, 65),
              [...siblingCardTitles, ...otherLessonTitles.slice(0, 3)],
              `Contoh kode tersebut digunakan untuk mendemonstrasikan "${card.title}".`,
              card.code,
            ),
          );

          if (otherCodes.length >= 2) {
            pushCandidate(
              makeShuffledMcq(
                nextId(),
                'fill',
                `Baris sintaks awal mana yang sesuai dengan contoh "${card.title}" pada ${track.name}?`,
                shortText(firstLine, 60),
                otherCodes.slice(0, 3),
                `Sintaks "${shortText(firstLine, 60)}" muncul langsung pada contoh "${card.title}".`,
              ),
            );
          }
        }
      }
    });

    // 2b. Questions derived from this track's official cheatsheet items
    csItems.forEach((item, ci) => {
      const otherDescs = csItems
        .filter((_, idx) => idx !== ci)
        .map((x) => shortText(x.desc, 72));
      const otherSyntax = [
        ...csItems.filter((_, idx) => idx !== ci).map((x) => shortText(x.syntax, 56)),
        ...otherCsItems.slice(ci, ci + 3).map((x) => shortText(x.syntax, 56)),
      ];

      pushCandidate(
        makeShuffledMcq(
          nextId(),
          'mcq',
          `Dalam ${track.name} (konteks "${lesson.title}"), apa kegunaan sintaks berikut?`,
          shortText(item.desc, 72),
          otherDescs.slice(0, 3),
          `${item.syntax} digunakan untuk: ${item.desc}`,
          item.syntax,
        ),
      );

      pushCandidate(
        makeShuffledMcq(
          nextId(),
          'fill',
          `Sintaks ${track.name} mana yang tepat untuk: "${shortText(item.desc, 80)}"?`,
          shortText(item.syntax, 56),
          otherSyntax.slice(0, 3),
          `Gunakan sintaks ${item.syntax} di ${track.name}.`,
        ),
      );
    });

    // 2c. Questions derived from track deep guide (ecosystem, best practices, pitfalls, production)
    pushCandidate(
      makeShuffledMcq(
        nextId(),
        'mcq',
        `Manakah praktik terbaik yang disarankan saat menulis kode ${track.name} pada modul "${lesson.title}"?`,
        shortText(guide.bestPractice, 86),
        [
          `Mengabaikan aturan gaya dan tipe data pada ${track.name}`,
          'Menyalin kredensial rahasia langsung ke kode sumber publik',
          'Menghapus seluruh penanganan error agar file lebih pendek',
        ],
        guide.bestPractice,
      ),
    );

    pushCandidate(
      makeShuffledMcq(
        nextId(),
        'mcq',
        `Apa jebakan umum (pitfall) yang harus diwaspadai developer ${track.name}?`,
        shortText(guide.pitfall, 86),
        [
          'Menggunakan version control Git untuk menyimpan perubahan',
          'Menulis unit test otomatis sebelum merilis ke produksi',
          'Memecah fungsi besar menjadi modul kecil yang jelas',
        ],
        `Pitfall: ${guide.pitfall} Solusi: ${guide.pitfallFix}`,
      ),
    );

    pushCandidate(
      makeShuffledMcq(
        nextId(),
        'mcq',
        `Bagaimana cara tepat mengatasi jebakan umum di ${track.name} pada konteks "${lesson.title}"?`,
        shortText(guide.pitfallFix, 86),
        [
          'Membiarkan bug tersebut muncul di pengguna produksi',
          'Menghapus seluruh log error agar tidak terlihat',
          'Menonaktifkan linter dan compiler warning selamanya',
        ],
        guide.pitfallFix,
      ),
    );

    pushCandidate(
      makeShuffledMcq(
        nextId(),
        'mcq',
        `Manakah kesiapan produksi (production readiness) yang direkomendasikan untuk proyek ${track.name}?`,
        shortText(guide.production, 86),
        [
          'Langsung upload kode tanpa build atau uji lokal',
          'Menyimpan password database dalam teks biasa di frontend',
          'Mematikan seluruh sistem monitoring dan backup data',
        ],
        guide.production,
      ),
    );

    pushCandidate(
      makeShuffledMcq(
        nextId(),
        'mcq',
        `Bidang penggunaan utama yang paling identik dengan ekosistem ${track.name} adalah...`,
        shortText(guide.ecosystem, 88),
        [
          'Hanya digunakan untuk mengedit gambar bitmap secara manual',
          'Hanya berfungsi sebagai pengganti spreadsheet offline tanpa kode',
          'Tidak mendukung pengelolaan proyek modern sama sekali',
        ],
        guide.ecosystem,
      ),
    );

    // 2d. Questions derived from this track's mini-project
    if (project) {
      pushCandidate(
        makeShuffledMcq(
          nextId(),
          'mcq',
          `Pada proyek mini ${track.name} "${project.title}", apa tujuan utamanya?`,
          shortText(project.goal, 82),
          [
            'Menghapus seluruh file kode sumber tanpa hasil aplikasi',
            'Membuat teks acak tanpa struktur atau fungsi',
            'Menghindari penerapan konsep dasar bahasa pemrograman',
          ],
          `Proyek mini "${project.title}" bertujuan: ${project.goal}`,
        ),
      );
      project.steps.forEach((step, si) => {
        pushCandidate(
          makeShuffledMcq(
            nextId(),
            'mcq',
            `Salah satu langkah valid (tahap ${si + 1}) pada proyek mini "${project.title}" di ${track.name} adalah...`,
            shortText(step, 80),
            [
              'Menghapus semua dependensi sebelum memulai',
              'Mengubah ekstensi file secara acak tanpa isi',
              'Melewati seluruh proses verifikasi hasil',
            ],
            `Langkah ${si + 1} proyek "${project.title}": ${step}`,
          ),
        );
      });
    }

    // 2e. Guaranteed fill up to EXACTLY 30 unique questions per lesson using track metadata & cross-lesson checks
    guide.keywords.forEach((kw, ki) => {
      pushCandidate(
        makeShuffledMcq(
          nextId(),
          'mcq',
          `Manakah istilah atau praktik kunci yang lekat dengan jalur ${track.name} (bagian "${lesson.title}", cek #${ki + 1})?`,
          kw,
          [
            'skip-all-tests',
            'ignore-all-errors',
            'disable-security',
          ],
          `"${kw}" adalah bagian dari konsep penting di jalur ${track.name}.`,
        ),
      );
    });

    // Cross-module ordering & level questions to fill any remaining slots cleanly
    let fillerIdx = 0;
    while (questions.length < TARGET_QUESTIONS_PER_LESSON) {
      fillerIdx++;
      const mod = track.lessons[(lessonIdx + fillerIdx) % track.lessons.length];
      if (fillerIdx % 3 === 1) {
        pushCandidate(
          makeShuffledMcq(
            nextId(),
            'mcq',
            `Modul "${lesson.title}" pada jalur ${track.name} termasuk dalam tingkat kesulitan apa?`,
            lesson.level,
            ['Pemula', 'Menengah', 'Mahir', 'Eksperimental'].filter((x) => x !== lesson.level),
            `Di kurikulum GoSchool, "${lesson.title}" berada pada level ${lesson.level}.`,
          ),
        );
      } else if (fillerIdx % 3 === 2) {
        pushCandidate(
          makeShuffledMcq(
            nextId(),
            'mcq',
            `Topik "${mod.title}" merupakan bagian dari kurikulum resmi jalur teknologi...`,
            track.name,
            otherTrackNames.slice(0, 3),
            `"${mod.title}" ada pada jalur ${track.name} di GoSchool.`,
          ),
        );
      } else {
        const refCard = lesson.cards[fillerIdx % lesson.cards.length];
        pushCandidate(
          makeShuffledMcq(
            nextId(),
            'mcq',
            `Review cepat #${fillerIdx}: Pernyataan mana yang benar tentang "${shortText(refCard?.title ?? lesson.title, 58)}" di ${track.name}?`,
            shortText(refCard?.body ?? lesson.summary, 86),
            [
              `Fitur ini hanya berlaku jika seluruh kode dikomentari`,
              `Konsep ini tidak pernah dipakai pada proyek ${track.name} nyata`,
              `Sebaiknya seluruh logika ditulis tanpa struktur sama sekali`,
            ],
            refCard?.body ?? lesson.summary,
          ),
        );
      }

      // Safety fallback to ensure loop always terminates strictly at 30
      if (fillerIdx > 60) {
        pushCandidate(
          makeShuffledMcq(
            `${lesson.id}-xpad-${fillerIdx}`,
            'mcq',
            `Evaluasi penguasaan #${fillerIdx} jalur ${track.name} — "${lesson.title}": apa target utama sebelum sertifikat terbuka?`,
            'Menjawab benar 100% seluruh soal modul & 50/50 Ujian Akhir',
            [
              'Hanya membuka halaman beranda sekali',
              'Melewati semua kuis tanpa menjawab',
              'Mengubah nama profil saja',
            ],
            'Sertifikat GoSchool hanya terbuka jika seluruh modul bernilai 100% dan Ujian Akhir mencapai 50/50.',
          ),
        );
      }
    }

    return {
      ...lesson,
      cards,
      questions: questions.slice(0, TARGET_QUESTIONS_PER_LESSON),
    };
  });

  return { ...track, lessons: enrichedLessons };
}
