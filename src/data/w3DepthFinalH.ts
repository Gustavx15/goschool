import type { LessonCard } from './types';

/**
 * Gelombang Konten H (Final) — Pendalaman materi ala W3Schools untuk
 * Node.js, Git & GitHub, Docker, Ruby, Linux & Bash, dan MongoDB.
 * Setiap lesson mendapat 2 kartu tambahan berisi anatomi sintaks, referensi perintah/API,
 * contoh kode utuh + output yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_FINAL_H: Record<string, LessonCard[]> = {
  // =========================================================================
  // Node.js (nj-1 .. nj-6)
  // =========================================================================
  'nj-1': [
    {
      title: 'Modul ESM (node:*) & File System Asinkron',
      body: 'Aktifkan "type": "module" di package.json agar Node.js memakai ES Modules (import/export). Gunakan prefiks "node:" untuk modul bawaan (node:fs/promises, node:path, node:url) agar jelas dan bebas konflik nama paket npm. Selalu gunakan path.join() atau path.resolve() supaya path aman di Windows, macOS, dan Linux.',
      codeLabel: 'Node.js · Baca JSON Lintas OS',
      code: `import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pathFile = join(__dirname, 'data', 'config.json');

const isi = await readFile(pathFile, 'utf8');
console.log(JSON.parse(isi));`,
      tip: 'Hindari readFileSync() di dalam request handler server karena akan memblokir seluruh Event Loop untuk semua pengguna lain.',
    },
    {
      title: 'process.env & File .env Bawaan Node 20+',
      body: 'Simpan konfigurasi sensitif (port, URL database, secret key) di environment variable dan baca melalui process.env. Di Node.js 20+, kamu bisa menjalankan skrip dengan flag --env-file=.env tanpa perlu memasang paket dotenv tambahan.',
      codeLabel: 'Terminal · Menjalankan Node dengan .env',
      code: `node --env-file=.env --watch src/server.js`,
      tip: 'Flag --watch otomatis me-restart server saat file berubah—praktis saat development tanpa nodemon.',
    },
  ],
  'nj-2': [
    {
      title: 'HTTP Server Bawaan & Header Respons yang Benar',
      body: 'Modul node:http memungkinkan membuat server tanpa framework. Selalu atur header Content-Type dan kode status HTTP yang sesuai, serta tangani kasus 404 untuk URL yang tidak dikenal.',
      codeLabel: 'Node.js · Server JSON Minimal',
      code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.url === '/api/ping' && req.method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify({ ok: true }));
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Rute tidak ditemukan' }));
});

server.listen(process.env.PORT ?? 3000);`,
      tip: 'Selalu panggil return setelah res.end() agar baris di bawahnya tidak mencoba mengirim respons kedua (ERR_HTTP_HEADERS_SENT).',
    },
    {
      title: 'Graceful Shutdown (SIGTERM / SIGINT)',
      body: 'Saat container atau server di-restart, tangkap sinyal SIGTERM/SIGINT lalu panggil server.close() agar request yang sedang berjalan diselesaikan rapi sebelum proses berhenti.',
      codeLabel: 'Node.js · Shutdown Rapi',
      code: `process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});`,
      tip: 'Tambahkan batas waktu paksa (misal setTimeout 10 detik) jika ada koneksi keep-alive yang menggantung.',
    },
  ],
  'nj-3': [
    {
      title: 'Alur Middleware Express & Urutan Eksekusi',
      body: 'Middleware di Express adalah fungsi (req, res, next) yang dijalankan berurutan dari atas ke bawah. Wajib daftarkan express.json() sebelum route yang membaca req.body, dan panggil next() bila request dilanjutkan ke handler berikutnya.',
      codeLabel: 'Node.js · Express Logger & Route CRUD',
      code: `import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));

app.use((req, _res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

app.get('/api/siswa/:id', (req, res) => {
  res.json({ id: req.params.id });
});`,
      tip: 'Urutan itu penting: middleware autentikasi atau parser JSON yang ditaruh di bawah route tidak akan pernah dijalankan untuk route tersebut.',
    },
    {
      title: 'Route Parameter vs Query String',
      body: 'Gunakan req.params.id untuk mengidentifikasi resource spesifik (/siswa/42) dan req.query untuk filter/paginasi opsional (/siswa?kelas=10A&page=2).',
      codeLabel: 'Node.js · Membaca Query Default',
      code: `const page = Math.max(1, Number(req.query.page ?? 1));
const limit = Math.min(50, Number(req.query.limit ?? 10));`,
      tip: 'Selalu batasi nilai maksimum limit dari query string agar klien tidak bisa meminta jutaan baris sekaligus.',
    },
  ],
  'nj-4': [
    {
      title: 'Memproses File Besar Hemat RAM dengan Stream & pipeline()',
      body: 'Membaca file 2 GB dengan readFile() akan menghabiskan RAM dan bisa membuat proses crash. Gunakan createReadStream() + pipeline() dari node:stream/promises agar data mengalir per potongan kecil (chunk) dengan manajemen backpressure dan cleanup error otomatis.',
      codeLabel: 'Node.js · Menyalin File Besar dengan pipeline()',
      code: `import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

await pipeline(
  createReadStream('akses.log'),
  createWriteStream('akses-salin.log'),
);`,
      tip: 'Utamakan pipeline() daripada .pipe() manual karena pipeline() otomatis menutup semua stream bila terjadi error di tengah jalan.',
    },
    {
      title: 'Buffer untuk Data Biner & Encoding Aman',
      body: 'Buffer menyimpan byte mentah di luar heap V8 string. Gunakan Buffer.from(teks, "utf8").toString("base64") untuk konversi encoding dan selalu hindari new Buffer() lama yang tidak aman.',
      codeLabel: 'Node.js · Konversi Base64',
      code: `const b64 = Buffer.from('GoSchool', 'utf8').toString('base64');
const asli = Buffer.from(b64, 'base64').toString('utf8');
console.log(b64, asli); // Output: R29TY2hvb2w= GoSchool`,
      tip: 'Cek ukuran payload byte dengan Buffer.byteLength(teks, "utf8"), bukan teks.length (karena karakter emoji memakan lebih dari 1 byte).',
    },
  ],
  'nj-5': [
    {
      title: 'Event Loop & Non-Blocking I/O Node.js',
      body: 'JavaScript di Node.js berjalan pada satu main thread, sementara operasi I/O (file, jaringan, DNS) didelegasikan ke OS/libuv thread pool. Karena itu Node.js sangat unggul menangani ribuan koneksi I/O bersamaan, tetapi rentan lambat bila ada loop CPU berat sinkron di main thread.',
      codeLabel: 'Node.js · Urutan Microtask vs Macrotask',
      code: `console.log('1');
setTimeout(() => console.log('4'), 0);
Promise.resolve().then(() => console.log('3'));
process.nextTick(() => console.log('2'));
// Output: 1 -> 2 -> 3 -> 4`,
      tip: 'Untuk komputasi CPU berat (enkripsi besar, olah gambar), pindahkan ke Worker Threads (node:worker_threads) atau layanan terpisah.',
    },
    {
      title: 'Menjalankan Beberapa I/O Sekaligus dengan Promise.all()',
      body: 'Hindari await berurutan untuk dua query yang tidak saling bergantung; jalankan paralel memakai Promise.all() atau Promise.allSettled() (bila satu gagal tapi lainnya tetap ingin dipakai).',
      codeLabel: 'Node.js · Promise.allSettled Aman',
      code: `const hasil = await Promise.allSettled([
  Promise.resolve('OK'),
  Promise.reject(new Error('timeout')),
]);`,
      tip: 'Promise.all() langsung reject bila satu saja gagal; Promise.allSettled() selalu menunggu semuanya selesai.',
    },
  ],
  'nj-6': [
    {
      title: 'Error Handler Global Express (4 Parameter)',
      body: 'Error handler di Express wajib memiliki tepat 4 parameter (err, req, res, next) dan didaftarkan PALING BAWAH setelah semua route. Jangan bocorkan stack trace ke klien pada NODE_ENV=production.',
      codeLabel: 'Node.js · Middleware Error Global Aman',
      code: `app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.statusCode ?? 500;
  res.status(status).json({
    error: status >= 500 ? 'Terjadi gangguan pada server.' : err.message,
  });
});`,
      tip: 'Pada Express 4, pastikan error dari route async diteruskan ke next(err) (atau gunakan Express 5 yang otomatis menangkap Promise rejection).',
    },
    {
      title: 'Keamanan API Dasar: Helmet, CORS & Validasi Skema',
      body: 'Pasang header keamanan (helmet), batasi origin CORS secara eksplisit (jangan "*" untuk API berkredensial/cookie), terapkan rate limit pada endpoint login, dan validasi seluruh req.body memakai Zod/Joi sebelum diproses.',
      codeLabel: 'Node.js · Checklist Middleware Keamanan',
      code: `// app.use(helmet());
// app.use(cors({ origin: ['domain-resmi'], credentials: true }));`,
      tip: 'Selalu jalankan npm audit secara berkala untuk mendeteksi kerentanan keamanan pada dependensi.',
    },
  ],

  // =========================================================================
  // Git & GitHub (gt-1 .. gt-6)
  // =========================================================================
  'gt-1': [
    {
      title: '3 Area Git: Working Directory, Staging & Repository',
      body: 'Setiap perubahan melewati 3 tahap: Working Directory (edit file), Staging Area (dipilih lewat git add), dan Local Repository (terekam permanen lewat git commit). Gunakan git status dan git diff --staged untuk meninjau perubahan persis sebelum commit.',
      codeLabel: 'Terminal · Alur Harian Git Bersih',
      code: `git status -s
git add src/data/index.ts
git diff --staged
git commit -m "feat: tambah materi gelombang H"`,
      tip: 'Gunakan konvensi pesan commit seperti feat:, fix:, docs:, refactor:, test: agar riwayat proyek mudah dicari dan dibaca tim.',
    },
    {
      title: 'File .gitignore untuk Mencegah File Sensitif Bocor',
      body: 'Selalu siapkan .gitignore sejak commit pertama agar node_modules/, dist/, .env, .env.local, dan file OS (.DS_Store, Thumbs.db) tidak ikut masuk repositori.',
      codeLabel: 'Text · Contoh .gitignore Proyek Web',
      code: `node_modules/
dist/
.env
.env.local
*.log`,
      tip: 'Jika .env terlanjur di-commit, hapus dari tracking dengan git rm --cached .env dan segera ganti (rotate) semua secret key di dalamnya.',
    },
  ],
  'gt-2': [
    {
      title: 'Branching Modern dengan git switch & Mengatasi Conflict',
      body: 'Gunakan git switch -c nama-fitur untuk membuat dan langsung pindah branch (pengganti modern git checkout -b). Saat terjadi merge conflict, buka file yang ditandai <<<<<<<, =======, dan >>>>>>>, pilih kode yang benar, hapus seluruh penanda conflict, lalu git add dan git commit.',
      codeLabel: 'Terminal · Membuat & Menggabung Branch Fitur',
      code: `git switch -c feat/pencarian
# ... edit & commit ...
git switch main
git merge feat/pencarian
git branch -d feat/pencarian`,
      tip: 'Jaga satu branch hanya untuk satu fitur atau perbaikan bug agar review Pull Request cepat dan konflik minimal.',
    },
    {
      title: 'Melihat Grafik Riwayat Branch Ringkas',
      body: 'Perintah log ringkas satu baris menampilkan pohon percabangan branch secara visual langsung di terminal.',
      codeLabel: 'Terminal · Grafik Log Git',
      code: `git log --oneline --graph --decorate -n 15`,
      tip: 'Gunakan git switch - untuk bolak-balik cepat ke branch sebelumnya.',
    },
  ],
  'gt-3': [
    {
      title: 'Remote, Fetch vs Pull & Pull Request Berkualitas',
      body: 'git fetch hanya mengunduh informasi terbaru dari remote tanpa menyentuh file kerjamu (aman untuk mengecek dulu), sedangkan git pull adalah fetch + merge sekaligus. Saat mendorong branch baru pertama kali, gunakan git push -u origin nama-branch.',
      codeLabel: 'Terminal · Sinkronisasi Aman',
      code: `git fetch origin
git status
git pull --ff-only origin main`,
      tip: 'Gunakan --ff-only saat menarik main agar Git tidak diam-diam membuat merge commit tak diinginkan di branch utama.',
    },
    {
      title: 'Checklist Sebelum Membuka Pull Request (PR)',
      body: 'Pastikan build/test lokal lulus, tidak ada console.log debugging sisa atau perubahan file tak terkait, lalu tulis deskripsi singkat tentang apa yang berubah dan cara mengujinya.',
      codeLabel: 'Terminal · Cek Perubahan PR',
      code: `git diff --stat origin/main...HEAD`,
      tip: 'PR kecil (di bawah 300 baris perubahan) jauh lebih mudah ditinjau dan lebih cepat di-merge daripada satu PR raksasa.',
    },
  ],
  'gt-4': [
    {
      title: 'Stash, Restore & Perbedaan Reset (--soft / --mixed / --hard)',
      body: 'git stash menyimpan perubahan sementara agar kamu bisa pindah branch dengan bersih. git restore membatalkan perubahan di working directory. Pada git reset: --soft membatalkan commit tapi menyimpan perubahan di Staging, --mixed (default) menyimpannya di Working Directory, dan --hard menghapus perubahan permanen.',
      codeLabel: 'Terminal · Stash & Undo Aman',
      code: `git stash push -m "wip: form profil"
git stash list
git stash pop

# Batalkan 1 commit terakhir tanpa menghapus kode yang ditulis:
git reset --soft HEAD~1`,
      tip: 'Untuk commit yang sudah di-push ke branch bersama, jangan pakai reset—gunakan git revert <hash> yang membuat commit kebalikan baru secara aman.',
    },
    {
      title: 'Menarik Kembali File dari Staging',
      body: 'Jika tidak sengaja melakukan git add pada file yang belum siap di-commit, keluarkan dengan git restore --staged <file>.',
      codeLabel: 'Terminal · Unstage File',
      code: `git restore --staged .env.example`,
      tip: 'Biasakan memeriksa git diff sebelum menjalankan perintah destruktif seperti git reset --hard atau git clean -fd.',
    },
  ],
  'gt-5': [
    {
      title: 'Rebase untuk Riwayat Lurus & Bersih',
      body: 'git rebase memindahkan commit branch fiturmu agar berdiri di atas commit terbaru main. Aturan emas rebase: HANYA lakukan rebase pada branch lokal milikmu sendiri—jangan pernah me-rebase branch bersama (main/develop) yang sudah dipakai rekan tim.',
      codeLabel: 'Terminal · Memperbarui Branch Fitur dengan Rebase',
      code: `git fetch origin
git rebase origin/main
git push --force-with-lease`,
      tip: 'Selalu gunakan --force-with-lease (bukan --force) agar kamu tidak menimpa commit rekan tim bila ada update baru di remote.',
    },
    {
      title: 'Squash Commit Berantakan dengan Interactive Rebase',
      body: 'Gabungkan beberapa commit kecil seperti "wip", "typo", "fix lagi" menjadi satu commit rapi sebelum PR di-merge menggunakan git rebase -i HEAD~3.',
      codeLabel: 'Terminal · Interactive Rebase',
      code: `git rebase -i HEAD~3
# Ubah kata "pick" di baris ke-2 & ke-3 menjadi "squash" (atau "s")`,
      tip: 'Jika rebase terasa kacau di tengah konflik, selalu bisa dibatalkan penuh dengan git rebase --abort.',
    },
  ],
  'gt-6': [
    {
      title: 'Menyelamatkan Commit yang Hilang dengan git reflog',
      body: 'Git menyimpan catatan perpindahan HEAD di reflog selama puluhan hari. Jika kamu tak sengaja menjalankan git reset --hard atau menghapus branch yang berisi commit penting, cukup cari hash-nya di git reflog lalu pulihkan.',
      codeLabel: 'Terminal · Pemulihan dengan Reflog',
      code: `git reflog -n 10
git switch -c pulih <hash-commit-lama>`,
      tip: 'Selama perubahan sempat di-commit (bukan hanya diedit tanpa add/commit), git reflog hampir selalu bisa menyelamatkannya.',
    },
    {
      title: 'Mencari Commit Penyebab Bug dengan git bisect',
      body: 'git bisect memakai pencarian biner (O(log n)) di antara ratusan commit untuk menemukan commit persis yang pertama kali memicu bug.',
      codeLabel: 'Terminal · Binary Search Bug',
      code: `git bisect start
git bisect bad HEAD
git bisect good v1.0.0
# Uji tiap commit yang dipilih lalu tandai good/bad, akhiri dengan:
git bisect reset`,
      tip: 'Bahkan kamu bisa menjalankan git bisect run npm test agar Git mencari commit penyebab gagalnya test secara 100% otomatis.',
    },
  ],

  // =========================================================================
  // Docker (dk-1 .. dk-6)
  // =========================================================================
  'dk-1': [
    {
      title: 'Perbedaan Image vs Container & Perintah Harian',
      body: 'Image adalah cetak biru read-only (seperti class), sedangkan Container adalah instance berjalan dari image tersebut (seperti objek). Satu image bisa dijalankan menjadi banyak container terisolasi dengan port berbeda.',
      codeLabel: 'Terminal · Siklus Hidup Container',
      code: `docker run -d --name web -p 8080:80 nginx:alpine
docker ps
docker logs -f web
docker exec -it web sh
docker rm -f web`,
      tip: 'Pada flag -p 8080:80, angka kiri adalah port di komputer host dan angka kanan adalah port di dalam container.',
    },
    {
      title: 'Membersihkan Disk dari Image & Container Sisa',
      body: 'Image lama dan build cache cepat memakan gigabyte disk. Gunakan docker system df untuk memeriksa pemakaian dan docker system prune -f untuk membersihkan sisa yang tidak terpakai.',
      codeLabel: 'Terminal · Inspeksi & Bersih-Bersih',
      code: `docker system df
docker image ls
docker system prune -f`,
      tip: 'Tambahkan .dockerignore (isi node_modules, .git, .env, dist) supaya konteks build kecil, cepat, dan secret tidak ikut tersalin ke image.',
    },
  ],
  'dk-2': [
    {
      title: 'Anatomi Dockerfile & Optimasi Layer Cache',
      body: 'Setiap instruksi (FROM, RUN, COPY) membentuk satu layer ter-cache. Selalu salin file dependensi (package.json, package-lock.json) dan jalankan install SEBELUM menyalin seluruh kode sumber (COPY . .). Dengan begitu, saat kamu hanya mengedit kode aplikasi, Docker memakai cache layer node_modules tanpa install ulang.',
      codeLabel: 'Dockerfile · Node.js Build Cepat & Rapi',
      code: `FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "src/server.js"]`,
      tip: 'Gunakan npm ci (bukan npm install) di Dockerfile agar versi dependensi 100% deterministik mengikuti package-lock.json.',
    },
    {
      title: 'Gunakan Tag Versi Spesifik (Bukan :latest)',
      body: 'Tag :latest bisa berubah sewaktu-waktu dan merusak build di produksi. Kunci ke versi minor/patch jelas seperti node:22-alpine atau postgres:16-alpine.',
      codeLabel: 'Terminal · Build & Tag Image',
      code: `docker build -t app-api:1.0.0 .`,
      tip: 'Pakai bentuk exec array pada CMD ["node", "app.js"] agar proses aplikasi menerima sinyal SIGTERM langsung dari Docker.',
    },
  ],
  'dk-3': [
    {
      title: 'Volume vs Bind Mount untuk Persistensi Data',
      body: 'Filesystem di dalam container bersifat sementara (ephemeral)—saat container dihapus, datanya ikut hilang. Gunakan Named Volume untuk data produksi/database (dikelola Docker), dan Bind Mount (./src:/app/src) untuk sinkronisasi kode langsung saat development.',
      codeLabel: 'Terminal · Volume Persisten & Backup Cepat',
      code: `docker volume create pg_data
docker run -d -v pg_data:/var/lib/postgresql/data -e POSTGRES_PASSWORD=rahasia postgres:16-alpine`,
      tip: 'Jangan pernah menyimpan data database produksi hanya di layer container tanpa volume.',
    },
    {
      title: 'Inspeksi & Keamanan Mount',
      body: 'Jika container hanya perlu membaca file konfigurasi dari host, tambahkan opsi :ro (read-only) pada mount: ./nginx.conf:/etc/nginx/conf.d/default.conf:ro.',
      codeLabel: 'Terminal · Daftar Volume',
      code: `docker volume ls
docker volume inspect pg_data`,
      tip: 'Perintah docker compose down -v ikut menghapus seluruh volume database—hati-hati jangan tambahkan flag -v kecuali memang ingin mereset data.',
    },
  ],
  'dk-4': [
    {
      title: 'Docker Compose Multi-Service & Healthcheck',
      body: 'docker-compose.yml (atau compose.yaml) mendefinisikan banyak service (app, database, cache) dalam satu jaringan internal otomatis. Gunakan nama service sebagai hostname koneksi (misal DB_HOST=db). Padukan depends_on + healthcheck agar service backend baru mulai setelah database benar-benar siap menerima koneksi.',
      codeLabel: 'YAML · compose.yaml dengan Healthcheck',
      code: `services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: \${DB_PASS}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5
    volumes:
      - pg_data:/var/lib/postgresql/data
  api:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      db:
        condition: service_healthy
volumes:
  pg_data:`,
      tip: 'Jalankan docker compose up -d --build saat ada perubahan pada Dockerfile atau package.json.',
    },
    {
      title: 'Memantau Log Semua Service Secara Bersamaan',
      body: 'Gunakan docker compose logs -f api db untuk memantau output kedua layanan secara real-time, dan docker compose ps untuk memeriksa status healthy.',
      codeLabel: 'Terminal · Operasional Compose',
      code: `docker compose up -d --build
docker compose ps
docker compose logs -f --tail=50 api`,
      tip: 'Gunakan file .env lokal (yang masuk .gitignore) untuk menyuplai nilai \${DB_PASS} ke compose.yaml.',
    },
  ],
  'dk-5': [
    {
      title: 'Multi-Stage Build untuk Image Produksi Ramping',
      body: 'Multi-stage build memakai satu stage "builder" (berisi compiler, devDependencies, source TypeScript) lalu hanya menyalin hasil build akhir (dist/) ke stage runtime yang super ringan (alpine atau nginx:alpine). Ukuran image bisa menyusut dari >1 GB menjadi puluhan MB saja.',
      codeLabel: 'Dockerfile · Multi-Stage Build Vite/React',
      code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80`,
      tip: 'Image yang lebih kecil berarti waktu deploy lebih cepat, biaya storage lebih rendah, dan permukaan serangan (attack surface) jauh lebih sempit.',
    },
    {
      title: 'Menyertakan Hanya Aset yang Dibutuhkan',
      body: 'Pada aplikasi Go atau Rust, stage akhir bahkan bisa memakai base image minimal seperti alpine atau distroless tanpa shell maupun package manager.',
      codeLabel: 'Terminal · Cek Ukuran Image',
      code: `docker images --format "table {{.Repository}}:{{.Tag}}\\t{{.Size}}"`,
      tip: 'Gabungkan perintah apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/* dalam satu RUN agar sisa cache tidak menumpuk di layer.',
    },
  ],
  'dk-6': [
    {
      title: 'Menjalankan Container sebagai Non-Root User',
      body: 'Secara default container berjalan sebagai root (UID 0). Jika terjadi celah keamanan di aplikasi, risiko eskalasi jauh lebih tinggi. Buat user khusus atau gunakan user "node" bawaan image node:alpine sebelum perintah CMD.',
      codeLabel: 'Dockerfile · Non-Root User',
      code: `FROM node:22-alpine
WORKDIR /app
COPY --chown=node:node . .
USER node
CMD ["node", "src/server.js"]`,
      tip: 'Jangan pernah menanam API key atau password langsung di dalam ENV/ARG Dockerfile karena nilainya terekam di riwayat layer (docker history).',
    },
    {
      title: 'Prinsip Least Privilege & Scan Kerentanan',
      body: 'Hanya ekspos port yang benar-benar diperlukan, batasi memori/CPU bila perlu, dan perbarui base image secara berkala untuk mendapatkan patch keamanan OS.',
      codeLabel: 'Terminal · Verifikasi User Aktif di Container',
      code: `docker exec web id
# Pastikan bukan uid=0(root)!`,
      tip: 'Gunakan Docker secrets atau environment variable saat runtime dari platform cloud/orchestrator.',
    },
  ],

  // =========================================================================
  // Ruby (rb-1 .. rb-6)
  // =========================================================================
  'rb-1': [
    {
      title: 'Sintaks Ekspresif, Symbol & String Interpolation',
      body: 'Ruby dirancang agar kode terasa alami dan enak dibaca. Gunakan kutip ganda untuk interpolasi ("Halo #{nama}") dan kutip tunggal untuk teks statis. Symbol (:nama, :aktif) bersifat immutable dan hemat memori—ideal untuk key Hash dan opsi konfigurasi.',
      codeLabel: 'Ruby · Interpolasi & Truthiness',
      code: `nama = 'Raka'
skor = 90
puts "Halo #{nama}, skor kamu #{skor}!"
# Output: Halo Raka, skor kamu 90!

# HANYA false dan nil yang falsy di Ruby (0 dan "" tetap TRUTHY!)
puts '0 dianggap benar' if 0`,
      tip: 'Berbeda dari Python dan JavaScript, di Ruby angka 0 dan string kosong "" bernilai truthy—hanya false dan nil yang falsy.',
    },
    {
      title: 'Konvensi Penamaan ? dan ! di Method Ruby',
      body: 'Method berakhiran ? mengembalikan boolean (user.admin?, arr.empty?), sedangkan akhiran ! (bang method) menandakan efek samping destruktif/mengubah objek asli atau melempar exception (teks.strip!).',
      codeLabel: 'Ruby · Predikat & Bang Method',
      code: `kata = "  ruby  "
puts kata.strip      # "ruby" (asli tetap)
puts kata.empty?     # false`,
      tip: 'Gunakan safe navigation operator (&.) untuk memanggil method pada objek yang mungkin nil: user&.profil&.kota.',
    },
  ],
  'rb-2': [
    {
      title: 'Enumerable Magic: select, reject, map & reduce',
      body: 'Modul Enumerable adalah kekuatan terbesar Ruby. Gunakan select (filter yang cocok), reject (kebalikan select), map (transformasi), find (item pertama), sum, serta tally (hitung frekuensi di Ruby 2.7+).',
      codeLabel: 'Ruby · Pipeline Enumerable',
      code: `nilai = [55, 80, 92, 68, 85]
lulus = nilai.select { |n| n >= 75 }.map { |n| n + 5 }.sort.reverse
puts lulus.inspect # Output: [97, 90, 85]

puts %w[rb py rb js rb].tally.inspect
# Output: {"rb"=>3, "py"=>1, "js"=>1}`,
      tip: 'Gunakan hash.fetch(:kunci, "default") saat membaca Hash agar langsung tahu bila kunci hilang atau memberi fallback yang jelas.',
    },
    {
      title: 'Shorthand Block &:method',
      body: 'Saat block hanya memanggil satu method tanpa argumen pada tiap elemen, ringkas menjadi &:nama_method.',
      codeLabel: 'Ruby · Shorthand &:upcase',
      code: `p %w[html css js].map(&:upcase)
# Output: ["HTML", "CSS", "JS"]`,
      tip: 'Sintaks %w[a b c] membuat array string cepat tanpa menulis banyak tanda kutip.',
    },
  ],
  'rb-3': [
    {
      title: 'Implicit Return, Default & Keyword Argument',
      body: 'Di Ruby, ekspresi terakhir sebuah method otomatis menjadi nilai kembalian tanpa menulis return. Gunakan keyword argument (def sapa(nama:, peran: :siswa)) agar pemanggilan method jelas dan tidak bergantung urutan.',
      codeLabel: 'Ruby · Keyword Argument & Implicit Return',
      code: `def sapa(nama:, peran: :siswa)
  "Halo #{nama} (#{peran})"
end

puts sapa(nama: 'Dina') # Output: Halo Dina (siswa)`,
      tip: 'Gunakan kata kunci return eksplisit hanya untuk early return (guard clause) di bagian atas method.',
    },
    {
      title: 'Splat (*args) & Double Splat (**kwargs)',
      body: 'Gunakan *args untuk menangkap argumen posisi tambahan menjadi Array, dan **kwargs untuk argumen bernama menjadi Hash.',
      codeLabel: 'Ruby · Penjumlahan Fleksibel',
      code: `def jumlah(*angka)
  angka.sum
end
puts jumlah(10, 20, 30) # Output: 60`,
      tip: 'Tulis guard clause satu baris dengan postfix if: return 0 if angka.empty?.',
    },
  ],
  'rb-4': [
    {
      title: 'Class, attr_accessor & Enkapsulasi',
      body: 'Gunakan attr_reader (getter saja), attr_writer (setter saja), atau attr_accessor (keduanya) alih-alih menulis method pembaca/penulis field secara manual. Variabel instance diawali @.',
      codeLabel: 'Ruby · Class & Module Mixin',
      code: `module Loggable
  def log(pesan)
    puts "[LOG] #{pesan}"
  end
end

class Akun
  include Loggable
  attr_reader :nama

  def initialize(nama)
    @nama = nama
  end
end

a = Akun.new('Raka')
a.log("Masuk sebagai #{a.nama}") # Output: [LOG] Masuk sebagai Raka`,
      tip: 'Gunakan module + include untuk berbagi perilaku lintas class (Ruby mendukung single inheritance).',
    },
    {
      title: 'Method private untuk Menyembunyikan Detail Internal',
      body: 'Semua method yang ditulis di bawah kata kunci private hanya dapat dipanggil dari dalam class itu sendiri—membantu menjaga API publik tetap ramping.',
      codeLabel: 'Ruby · Struct Ringkas',
      code: `Titik = Struct.new(:x, :y)
p Titik.new(3, 4).x # Output: 3`,
      tip: 'Data.define(:x, :y) (Ruby 3.2+) menghasilkan value object immutable mirip record di Java/C#.',
    },
  ],
  'rb-5': [
    {
      title: 'Exception Handling: begin / rescue / ensure',
      body: 'Tangkap class error spesifik (seperti ZeroDivisionError atau ArgumentError) atau StandardError—hindari rescue Exception karena ikut menangkap sinyal sistem seperti Ctrl+C (Interrupt). Blok ensure selalu dieksekusi untuk cleanup.',
      codeLabel: 'Ruby · Rescue Spesifik',
      code: `def bagi(a, b)
  a / b
rescue ZeroDivisionError
  nil
ensure
  # selalu dijalankan
end

puts bagi(10, 0).inspect # Output: nil`,
      tip: 'Untuk validasi input bisnis, lempar ArgumentError dengan pesan jelas memakai raise ArgumentError, "pesan".',
    },
    {
      title: 'Mencegah Error Nil Lebih Awal',
      body: 'Gunakan guard clause atau safe navigation (&.) agar kode tidak penuh blok rescue yang menyembunyikan bug.',
      codeLabel: 'Ruby · Validasi Sebelum Proses',
      code: `def kapital(teks)
  raise ArgumentError, 'teks kosong' if teks.to_s.strip.empty?
  teks.strip.capitalize
end`,
      tip: 'Inline rescue (expr rescue nil) sebaiknya dihindari karena sering menelan error tak terduga diam-diam.',
    },
  ],
  'rb-6': [
    {
      title: 'Bundler, Gemfile & Perintah Dasar Rails',
      body: 'Gemfile mendefinisikan library (gem) proyek, dan Gemfile.lock mengunci versi eksaknya. Selalu jalankan skrip proyek memakai bundle exec agar memakai versi gem dari proyek, bukan versi global.',
      codeLabel: 'Terminal · Alur Kerja Bundler & Rails',
      code: `bundle install
bundle exec rspec
bin/rails db:migrate
bin/rails routes`,
      tip: 'Di Rails, pegang konvensi MVC: Model (ActiveRecord validasi/relasi), Controller (tipis, hanya alur request/respons), dan View/Serializer.',
    },
    {
      title: 'Strong Parameters & Eager Loading di Rails',
      body: 'Wajib saring input form dengan params.require(:siswa).permit(:nama, :kelas) untuk mencegah mass assignment, dan pakai includes(:kelas) untuk menghindari query N+1.',
      codeLabel: 'Ruby · Strong Parameters Rails',
      code: `def siswa_params
  params.require(:siswa).permit(:nama, :kelas_id)
end`,
      tip: 'Gunakan bin/rails console untuk menguji query ActiveRecord dan method model secara interaktif.',
    },
  ],

  // =========================================================================
  // Linux & Bash (lnx-1 .. lnx-6)
  // =========================================================================
  'lnx-1': [
    {
      title: 'Navigasi File & Manajemen Direktori Aman',
      body: 'Perintah dasar wajib hafal: pwd (lokasi sekarang), ls -lah (daftar detail + file tersembunyi + ukuran terbaca manusia), cd (pindah folder, cd - kembali ke folder sebelumnya), mkdir -p a/b/c (buat folder bertingkat), cp -r (salin folder), mv (pindah/ganti nama), dan rm (hapus).',
      codeLabel: 'Bash · Perintah Navigasi & Cari File',
      code: `pwd
ls -lah src/
mkdir -p backups/2026
find . -maxdepth 2 -name "*.ts"`,
      tip: 'Sangat hati-hati dengan rm -rf: di Linux tidak ada Recycle Bin! Selalu pastikan variabel path tidak kosong sebelum memakai rm -rf "$DIR".',
    },
    {
      title: 'Perbedaan Path Absolut vs Relatif & Wildcard',
      body: 'Path absolut selalu dimulai dari root (/var/log), sedangkan relatif dimulai dari folder aktif (./src atau ../config). Tanda ~ merujuk ke home directory pengguna saat ini.',
      codeLabel: 'Bash · Membaca Ukuran Folder',
      code: `du -sh node_modules dist src`,
      tip: 'Tekan tombol Tab di terminal untuk autocomplete nama file/folder dan mencegah salah ketik.',
    },
  ],
  'lnx-2': [
    {
      title: 'Pipe (|), Redirection (>, >>, 2>&1) & Pengolahan Teks',
      body: 'Filosofi Unix: rangkai perintah kecil memakai pipe (|) yang mengirim stdout perintah kiri menjadi stdin perintah kanan. Operator > menimpa isi file, >> menambahkan di akhir file, dan 2>&1 menggabungkan pesan error (stderr) ke stdout.',
      codeLabel: 'Bash · Analisis Log Cepat',
      code: `grep -i "ERROR" app.log | sort | uniq -c | sort -nr | head -n 5
# Menyimpan output sekaligus error ke file log:
./deploy.sh > deploy.log 2>&1`,
      tip: 'Gunakan less app.log (bukan cat) untuk membaca file log berukuran besar tanpa membanjiri terminal.',
    },
    {
      title: 'Alat Teks Andal: head, tail -f, cut & awk',
      body: 'tail -f memantau baris log baru secara real-time, wc -l menghitung jumlah baris, dan awk "{print $1}" mudah mengambil kolom tertentu.',
      codeLabel: 'Bash · Memantau Log Live',
      code: `tail -n 50 -f /var/log/nginx/error.log`,
      tip: 'Tekan Ctrl+C untuk menghentikan tail -f.',
    },
  ],
  'lnx-3': [
    {
      title: 'Membaca & Mengubah Permission (chmod & chown)',
      body: 'Tiga golongan: User (u), Group (g), Others (o). Nilai angka: r (read)=4, w (write)=2, x (execute)=1. Jadi 755 = rwxr-xr-x (umum untuk folder/skrip), 644 = rw-r--r-- (file teks biasa), dan 600 = rw------- (kunci privat SSH).',
      codeLabel: 'Bash · Permission Aman',
      code: `chmod +x backup.sh
chmod 600 ~/.ssh/id_ed25519
sudo chown -R www-data:www-data /var/www/app`,
      tip: 'Hindari memakai chmod 777 sebagai jalan pintas karena membuka akses tulis & eksekusi ke semua user di server.',
    },
    {
      title: 'Cek Kepemilikan & File Tersembunyi',
      body: 'Jalankan ls -l namafile untuk memeriksa siapa pemilik, grup, dan mode izin file saat terjadi error "Permission denied".',
      codeLabel: 'Bash · Inspeksi Detail Izin',
      code: `ls -ld /var/www/app`,
      tip: 'Di direktori, izin execute (x) dibutuhkan agar user bisa masuk (cd) ke dalam direktori tersebut.',
    },
  ],
  'lnx-4': [
    {
      title: 'Manajemen Proses & Pemeriksaan Port/Jaringan',
      body: 'Gunakan ps aux | grep node untuk mencari PID proses, kill <PID> untuk menghentikan rapi (SIGTERM), ss -tulpn untuk melihat port mana yang sedang dipakai, dan curl -sI untuk memeriksa status HTTP & header tanpa mengunduh body.',
      codeLabel: 'Bash · Cek Port & Endpoint',
      code: `ss -tulpn | grep 3000
curl -sI localhost:3000/api/ping | head -n 5
df -h && free -h`,
      tip: 'Gunakan kill -9 <PID> hanya sebagai pilihan terakhir karena menghentikan proses paksa tanpa sempat cleanup.',
    },
    {
      title: 'Memantau Service dengan systemctl & journalctl',
      body: 'Pada server Linux berbasis systemd, kelola aplikasi backend atau nginx lewat systemctl status/restart dan baca lognya dengan journalctl -u nama-service -f.',
      codeLabel: 'Bash · Cek Status Service',
      code: `sudo systemctl status nginx
sudo journalctl -u nginx -n 50 --no-pager`,
      tip: 'Gunakan Ctrl+R di Bash untuk mencari ulang perintah panjang yang pernah dijalankan sebelumnya.',
    },
  ],
  'lnx-5': [
    {
      title: 'Skrip Otomatisasi Bash yang Aman (Strict Mode)',
      body: 'Awali skrip dengan shebang #!/usr/bin/env bash dan mode ketat set -euo pipefail: -e berhenti otomatis jika ada perintah gagal, -u menolak variabel yang belum didefinisikan, dan -o pipefail menangkap error di dalam pipe. Selalu bungkus variabel dengan kutip ganda ("$VAR") agar aman dari spasi.',
      codeLabel: 'Bash · Template Skrip Backup Aman',
      code: `#!/usr/bin/env bash
set -euo pipefail

SUMBER="\${1:-./data}"
TUJUAN="./backups/data-$(date +%Y%m%d).tar.gz"

mkdir -p ./backups
tar -czf "$TUJUAN" "$SUMBER"
echo "Backup selesai: $TUJUAN"`,
      tip: 'Uji sintaks skrip tanpa menjalankannya memakai bash -n skrip.sh.',
    },
    {
      title: 'Loop File & Kondisi [[ ... ]]',
      body: 'Di Bash modern, utamakan [[ -f "$file" ]] dibanding [ ... ] karena lebih aman terhadap spasi dan mendukung pencocokan pola.',
      codeLabel: 'Bash · Cek File Ada',
      code: `if [[ -f ".env" ]]; then
  echo "Konfigurasi ditemukan"
fi`,
      tip: 'Pastikan selalu ada spasi di dalam kurung siku [[ ... ]]—menulis [["a" == "b"]] tanpa spasi akan menghasilkan syntax error.',
    },
  ],
  'lnx-6': [
    {
      title: 'SSH Key & Praktik Aman Remote Server',
      body: 'Gunakan autentikasi SSH key Ed25519 (lebih aman dan cepat daripada password biasa) dan salin public key ke server dengan ssh-copy-id. Simpan shortcut koneksi host di ~/.ssh/config.',
      codeLabel: 'Bash · Membuat & Menyalin SSH Key',
      code: `ssh-keygen -t ed25519 -C "laptop-kerja"
ssh-copy-id user@server-anda`,
      tip: 'Jangan pernah membagikan file kunci privat (id_ed25519 tanpa ekstensi .pub).',
    },
    {
      title: 'Format Cron Job (Menit Jam Hari Bulan HariMinggu)',
      body: 'Urutan 5 bintang cron adalah: menit (0–59), jam (0–23), tanggal (1–31), bulan (1–12), hari minggu (0–6, 0=Minggu). Selalu pakai path absolut di dalam crontab dan arahkan log output ke file agar mudah diaudit.',
      codeLabel: 'Crontab · Contoh Jadwal Harian',
      code: `# Setiap hari pukul 02:30 WIB (sesuaikan timezone server)
30 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1`,
      tip: 'Edit crontab aman memakai crontab -e dan lihat daftar jadwal aktif dengan crontab -l.',
    },
  ],

  // =========================================================================
  // MongoDB (mdb-1 .. mdb-6)
  // =========================================================================
  'mdb-1': [
    {
      title: 'Perbandingan Konsep SQL vs MongoDB (Document NoSQL)',
      body: 'Jika di SQL ada Table -> Row -> Column, di MongoDB ada Collection -> Document (BSON/JSON) -> Field. Setiap dokumen otomatis mendapat primary key unik _id (umumnya ObjectId). Dokumen dalam satu collection fleksibel namun tetap sebaiknya mengikuti skema yang konsisten (misal divalidasi lewat Mongoose/Zod/JSON Schema).',
      codeLabel: 'JSON · Contoh Dokumen Siswa',
      code: `{
  "_id": "660f1a2b3c4d5e6f7a8b9c0d",
  "nama": "Dina",
  "kelas": "10A",
  "nilai": 92,
  "minat": ["web", "data"]
}`,
      tip: 'Cocokkan pilihan database dengan pola akses data: MongoDB unggul untuk dokumen hierarkis/fleksibel, sedangkan SQL (PostgreSQL/MySQL) unggul untuk transaksi multi-tabel relasional ketat.',
    },
    {
      title: 'Tipe Data BSON Penting',
      body: 'Selain tipe JSON standar, BSON mendukung ObjectId, Date asli, Decimal128 (presisi tinggi untuk uang), Int32/Int64, dan Binary.',
      codeLabel: 'MongoSH · Cek Database & Collection',
      code: `show dbs
show collections`,
      tip: 'Simpan nilai finansial sebagai Decimal128 atau integer satuan terkecil (rupiah bulat), jangan float biasa.',
    },
  ],
  'mdb-2': [
    {
      title: 'Operasi CRUD: Insert, Find, Projection & Operator Filter',
      body: 'Gunakan insertOne/insertMany untuk menambah data. Pada find(filter, projection), gunakan operator perbandingan ($eq, $gt, $gte, $lt, $lte, $in) dan logika ($and, $or). Selalu sertakan projection (misal { passwordHash: 0 }) agar field sensitif tidak terkirim ke aplikasi.',
      codeLabel: 'MongoSH · Query Filter + Sort + Paginasi',
      code: `db.siswa.insertOne({ nama: 'Raka', kelas: '10A', nilai: 88, aktif: true });

db.siswa
  .find(
    { kelas: { $in: ['10A', '10B'] }, nilai: { $gte: 80 } },
    { nama: 1, nilai: 1, _id: 0 }
  )
  .sort({ nilai: -1 })
  .limit(10);`,
      tip: 'Jangan mencampur inklusi (1) dan eksklusi (0) pada objek projection yang sama, kecuali untuk menyembunyikan _id: 0.',
    },
    {
      title: 'countDocuments() & findOne()',
      body: 'Gunakan findOne() saat memang hanya membutuhkan satu dokumen unik (misal berdasarkan _id atau email), dan countDocuments(filter) untuk menghitung total data akurat.',
      codeLabel: 'MongoSH · Hitung Dokumen Aktif',
      code: `db.siswa.countDocuments({ aktif: true });`,
      tip: 'Untuk estimasi jumlah total seluruh dokumen di collection jutaan baris secara instan, pakai estimatedDocumentCount().',
    },
  ],
  'mdb-3': [
    {
      title: 'Update Aman Wajib Menggunakan Operator ($set, $inc, $push)',
      body: 'Selalu bungkus perubahan field di dalam operator update: $set (ubah nilai field), $inc (tambah/kurang angka atomik), $push / $addToSet (tambah ke array; $addToSet cegah duplikat), $pull (hapus item array), dan $unset (hapus field). Tanpa $set, dokumen bisa tertimpa atau ditolak driver modern.',
      codeLabel: 'MongoSH · Update Atomik',
      code: `db.siswa.updateOne(
  { nama: 'Raka' },
  {
    $set: { kelas: '11A' },
    $inc: { xp: 50 },
    $addToSet: { lencana: 'Rajin' }
  }
);`,
      tip: 'Opsi { upsert: true } berguna bila ingin meng-update dokumen yang ada atau otomatis membuat dokumen baru jika belum ditemukan.',
    },
    {
      title: 'Delete Aman dengan deleteOne vs deleteMany',
      body: 'Selalu uji filter dengan db.collection.find(filter) terlebih dahulu sebelum menjalankan deleteMany(filter) agar tidak menghapus lebih banyak dokumen dari rencana.',
      codeLabel: 'MongoSH · Hapus Dokumen Spesifik',
      code: `db.siswa.deleteOne({ _id: ObjectId('660f1a2b3c4d5e6f7a8b9c0d') });`,
      tip: 'Untuk data bisnis penting (order, akun), pertimbangkan soft delete (menyimpan field dihapusPada: new Date()) daripada menghapus fisik.',
    },
  ],
  'mdb-4': [
    {
      title: 'Aggregation Pipeline ($match, $group, $sort, $project)',
      body: 'Aggregation pipeline memproses dokumen melalui serangkaian tahap berurutan. Selalu taruh $match sedini mungkin di awal pipeline untuk menyaring dokumen agar tahap $group berikutnya bekerja pada dataset sekecil mungkin dan bisa memanfaatkan index.',
      codeLabel: 'MongoSH · Statistik Nilai per Kelas',
      code: `db.siswa.aggregate([
  { $match: { aktif: true } },
  {
    $group: {
      _id: '$kelas',
      jumlah: { $sum: 1 },
      rataNilai: { $avg: '$nilai' }
    }
  },
  { $sort: { rataNilai: -1 } }
]);`,
      tip: 'Gunakan $unwind sebelum $group jika kamu ingin mengelompokkan atau menghitung elemen di dalam sebuah array.',
    },
    {
      title: 'Gabung Collection dengan $lookup (Mirip LEFT JOIN)',
      body: 'Tahap $lookup menggabungkan dokumen dari collection lain saat diperlukan. Namun bila dua data hampir selalu dibaca bersama, pertimbangkan embedding daripada sering melakukan $lookup.',
      codeLabel: 'MongoSH · $lookup Dasar',
      code: `{
  $lookup: {
    from: 'kelas',
    localField: 'kelasId',
    foreignField: '_id',
    as: 'detailKelas'
  }
}`,
      tip: 'Pastikan field foreignField di collection tujuan sudah memiliki index agar $lookup tidak melakukan scan penuh berulang.',
    },
  ],
  'mdb-5': [
    {
      title: 'Indexing, Unique Index & Membaca explain("executionStats")',
      body: 'Gunakan .explain("executionStats") untuk memeriksa apakah query memakai IXSCAN (cepat via index) atau COLLSCAN (lambat memindai seluruh collection). Untuk composite index, ikuti aturan ESR: Equality dulu, baru Sort, lalu Range.',
      codeLabel: 'MongoSH · Buat Index & Uji Performa',
      code: `db.users.createIndex({ email: 1 }, { unique: true });
db.siswa.createIndex({ kelas: 1, nilai: -1 });

db.siswa
  .find({ kelas: '10A' })
  .sort({ nilai: -1 })
  .explain('executionStats');`,
      tip: 'Perhatikan rasio totalDocsExamined vs nReturned pada executionStats—makin dekat angkanya, makin efisien index yang dibuat.',
    },
    {
      title: 'TTL Index untuk Menghapus Data Sementara Otomatis',
      body: 'Tambahkan expireAfterSeconds pada index kolom Date (misal sesi login, OTP, atau log sementara) agar MongoDB menghapus dokumen kedaluwarsa secara otomatis.',
      codeLabel: 'MongoSH · TTL Index 1 Jam',
      code: `db.otp.createIndex({ dibuatPada: 1 }, { expireAfterSeconds: 3600 });`,
      tip: 'Setiap index memperlambat operasi tulis (insert/update), jadi buat index hanya untuk pola query yang benar-benar dipakai.',
    },
  ],
  'mdb-6': [
    {
      title: 'Desain Skema: Embedding vs Referencing',
      body: 'Aturan praktis NoSQL: data yang diakses bersama dan ukurannya kecil/terbatas lebih baik di-EMBED (misal alamat profil atau 3–5 item konfigurasi). Data yang tumbuh tanpa batas (komentar, log transaksi) atau sering berubah/dipakai lintas banyak dokumen lebih baik di-REFERENCE memakai ObjectId.',
      codeLabel: 'JSON · Contoh Embedding Terbatas',
      code: `{
  "nama": "Budi",
  "alamat": { "kota": "Surabaya", "kodePos": "60111" }
}`,
      tip: 'MongoDB memiliki batas ukuran 16 MB per dokumen—jangan pernah menumpuk array riwayat tak terbatas di dalam satu dokumen.',
    },
    {
      title: 'Pola Bucket & Schema Versioning',
      body: 'Untuk data deret waktu atau log yang tinggi, kelompokkan per jam/hari (bucket pattern) daripada satu dokumen per event. Tambahkan field schemaVersion bila struktur dokumen berevolusi agar aplikasi lama dan baru tetap kompatibel.',
      codeLabel: 'JSON · Referencing yang Rapi',
      code: `{ "kode": "ORD-101", "userId": "660f...", "total": 125000, "schemaVersion": 2 }`,
      tip: 'Rancang skema MongoDB mengikuti pola query aplikasi (read patterns), bukan sekadar menyalin mentah diagram tabel SQL.',
    },
  ],
};
