import type { LessonCard } from './types';

/**
 * Panduan "Mulai dari 0 Banget" (Zero-to-Hero) — Paket D (Penutup 28/28 Track):
 * Kotlin, Swift, Dart, Flutter, MongoDB, Git & GitHub, Docker, dan Linux & Bash.
 * Ditaruh di PALING AWAL pelajaran pertama tiap bahasa/tool agar pemula total bisa langsung paham.
 */
export const ZERO_START_D: Record<string, LessonCard[]> = {
  // =========================================================================
  // Kotlin — Mulai dari Nol (kt-1)
  // =========================================================================
  'kt-1': [
    {
      title: '0.1 · Apa Itu Kotlin? (Analogi Java Versi Ringkas & Lebih Aman)',
      body: 'Kotlin adalah bahasa pemrograman modern yang dipilih Google sebagai bahasa utama untuk membuat aplikasi Android. Jika Java terasa panjang dan banyak kode berulang, Kotlin memangkasnya jadi jauh lebih singkat, mudah dibaca, dan melindungi kamu dari salah satu bug paling terkenal di dunia coding: NullPointerException (variabel kosong yang tidak sengaja dipakai).',
      tip: 'Kotlin berjalan di mesin yang sama dengan Java (JVM), jadi ia bisa langsung bekerja berdampingan dengan pustaka Java yang sudah ada.',
    },
    {
      title: '0.2 · Cara Menjalankan Kode Kotlin Pertamamu',
      body: 'Untuk mencoba tanpa install berat, gunakan Kotlin Playground di browser. Jika ingin di laptop, pasang Android Studio atau IntelliJ IDEA. Setiap program Kotlin dimulai dari fungsi bernama fun main()—di situlah komputer mulai membaca baris kodemu.',
      codeLabel: 'Kotlin · Main.kt',
      code: `fun main() {
    val nama = "Raka"
    var skor = 10
    skor += 5
    println("Halo $nama, skormu sekarang $skor")
}`,
      tip: 'Di Kotlin kamu tidak wajib menulis titik koma (;) di akhir baris. Perintah println mencetak teks lalu pindah ke baris baru.',
    },
    {
      title: '0.3 · Arti val vs var & Tanda Tanya Null Safety',
      body: 'Gunakan val untuk kotak nilai yang TIDAK boleh diganti (tetap/permanen, seperti nama lahir). Gunakan var untuk kotak yang BOLEH berubah (seperti skor game atau keranjang belanja). Untuk menyelipkan variabel di teks, tulis $nama. Tanda tanya setelah tipe (String?) artinya "kotak ini boleh kosong (null)"—kalau tidak ada ?, Kotlin melarang mengisinya null.',
      codeLabel: 'Kotlin · Aman dari Null',
      code: `val kota: String = "Surabaya"   // tidak boleh null
var catatan: String? = null     // boleh null

println(kota.length)            // aman
println(catatan?.length ?: 0)   // jika null, tampilkan 0`,
      tip: 'Operator ?. (safe call) artinya "kalau tidak kosong, baru akses". Operator ?: (Elvis) memberi nilai cadangan saat isinya kosong.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Kotlin',
      body: 'Tiga error paling umum: (1) "Val cannot be reassigned" -> kamu mencoba mengubah variabel yang dibuat dengan val; ganti menjadi var. (2) "Null can not be a value of a non-null type String" -> kamu mengisi null ke variabel biasa; tambahkan tanda ? di tipenya (String?). (3) "Unresolved reference: ..." -> salah eja nama variabel/fungsi atau lupa impor.',
      codeLabel: 'Kotlin · Salah val vs Benar var',
      code: `// SALAH: val tidak bisa diubah nilainya
// val umur = 18
// umur = 19

// BENAR: pakai var jika nilainya akan berubah
var umur = 18
umur = 19`,
      tip: 'Biasakan selalu memakai val dulu. Ganti ke var hanya ketika kamu benar-benar butuh mengubah isi variabelnya.',
    },
  ],

  // =========================================================================
  // Swift — Mulai dari Nol (sw-1)
  // =========================================================================
  'sw-1': [
    {
      title: '0.1 · Apa Itu Swift? (Bahasa Resmi Aplikasi Apple)',
      body: 'Swift adalah bahasa pemrograman buatan Apple untuk membangun aplikasi iPhone (iOS), iPad, Mac (macOS), Apple Watch, dan Apple TV. Swift dirancang agar cepat seperti bahasa sistem, namun sintaksnya tetap bersih dan mudah dibaca pemula seperti bahasa skrip modern.',
      tip: 'Jika kamu ingin membuat aplikasi di ekosistem Apple memakai SwiftUI, Swift adalah pintu masuk wajibnya.',
    },
    {
      title: '0.2 · Cara Menjalankan Kode Swift Pertamamu',
      body: 'Di Mac, buka aplikasi Xcode lalu pilih "New Playground" atau buat proyek Command Line Tool. Di Windows/Linux, kamu bisa mencoba Swift langsung lewat compiler online SwiftFiddle. Ketik kode di bawah lalu jalankan untuk melihat output di panel konsol.',
      codeLabel: 'Swift · halo.swift',
      code: `let nama = "Dina"
var level = 1
level += 1

print("Halo \\(nama), sekarang kamu level \\(level)!")`,
      tip: 'Perhatikan cara menyisipkan variabel di dalam teks Swift: pakai garis miring terbalik dan kurung \\(variabel).',
    },
    {
      title: '0.3 · Arti let vs var & Optional (?)',
      body: 'Swift memakai let untuk konstanta (nilai tetap, mirip val di Kotlin) dan var untuk variabel yang bisa diubah. Tidak perlu titik koma di akhir baris. Untuk nilai yang mungkin kosong (nil), Swift memakai Optional dengan tanda tanya (Int? atau String?). Kamu bisa membukanya dengan aman menggunakan if let.',
      codeLabel: 'Swift · Membuka Optional dengan Aman',
      code: `var telepon: String? = nil

if let nomor = telepon {
    print("Nomor: \\(nomor)")
} else {
    print("Nomor belum diisi")
}`,
      tip: 'Hindari memakai tanda seru (!) untuk memaksa membuka Optional (force unwrap) kecuali kamu 100% yakin nilainya tidak nil, karena akan membuat aplikasi langsung crash.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Swift',
      body: 'Error paling sering ditemui: (1) "Cannot assign to value: \'x\' is a \'let\' constant" -> ganti let menjadi var. (2) "Value of optional type \'String?\' must be unwrapped" -> buka dulu pakai if let atau beri nilai cadangan dengan ??. (3) "Cannot convert value of type \'Int\' to expected argument type \'String\'" -> Swift ketat soal tipe data; ubah angka jadi teks dengan String(angka).',
      codeLabel: 'Swift · Nilai Cadangan dengan ??',
      code: `let namaPanggilan: String? = nil
// BENAR: jika nil, otomatis pakai "Tamu"
print("Halo, \\(namaPanggilan ?? "Tamu")")`,
      tip: 'Operator ?? (nil-coalescing) adalah cara terpendek memberi nilai cadangan jika variabel Optional sedang nil.',
    },
  ],

  // =========================================================================
  // Dart — Mulai dari Nol (dt-1)
  // =========================================================================
  'dt-1': [
    {
      title: '0.1 · Apa Itu Dart? (Mesin di Balik Aplikasi Flutter)',
      body: 'Dart adalah bahasa pemrograman buatan Google yang dirancang khusus untuk membangun antarmuka aplikasi super cepat. Jika kamu pernah mendengar Flutter (satu kode bisa jadi aplikasi Android, iOS, web, dan desktop), bahasa yang dipakai untuk menulis semua kode Flutter itu adalah Dart.',
      tip: 'Kalau kamu sudah pernah melihat JavaScript atau Java, Dart akan terasa sangat akrab karena gaya kurung kurawal dan titik komanya mirip.',
    },
    {
      title: '0.2 · Cara Menjalankan Kode Dart Pertamamu',
      body: 'Cara paling cepat tanpa install apa pun adalah membuka DartPad di browser. Hapus kode contohnya, tulis kode di bawah, lalu klik tombol Run. Semua program Dart dimulai dari fungsi void main().',
      codeLabel: 'Dart · main.dart',
      code: `void main() {
  final nama = 'Budi';
  var umur = 21;
  print('Halo \$nama, umurmu \$umur tahun.');
}`,
      tip: 'Setiap perintah di Dart WAJIB diakhiri titik koma (;). Fungsi void main() artinya fungsi utama ini tidak mengembalikan nilai.',
    },
    {
      title: '0.3 · Arti final vs const vs var & Null Safety',
      body: 'Dart punya tiga kata kunci deklarasi: var (nilainya boleh berubah), final (diisi sekali saat aplikasi berjalan, tidak boleh diubah lagi), dan const (nilai tetap yang sudah pasti sejak kode ditulis, sangat hemat memori). Untuk menyisipkan variabel di teks pakai \$nama atau \${ekspresi}. Tanda ? (String?) menandakan variabel boleh bernilai null.',
      codeLabel: 'Dart · Tipe Dasar & Fungsi',
      code: `int tambah(int a, int b) {
  return a + b;
}

void main() {
  String? catatan; // boleh null
  print(catatan ?? 'Belum ada catatan');
  print('Hasil: \${tambah(4, 6)}');
}`,
      tip: 'Untuk teks sederhana, di Dart lebih sering dipakai kutip tunggal (\'halo\') daripada kutip ganda, meski keduanya valid.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Dart',
      body: 'Tiga error yang hampir pasti muncul di awal: (1) "Expected to find \';\'" -> lupa titik koma di akhir baris sebelumnya. (2) "The final variable \'x\' can only be set once" -> kamu mengubah nilai variabel final; ubah menjadi var. (3) "A value of type \'Null\' can\'t be assigned to a variable of type \'String\'" -> tambahkan tanda tanya (?) pada tipenya.',
      codeLabel: 'Dart · Salah Lupa Titik Koma vs Benar',
      code: `void main() {
  // SALAH: print('Halo')  <- lupa titik koma
  // BENAR:
  print('Halo Dart!');
}`,
      tip: 'Gunakan pintasan Format Document di VS Code (Shift + Alt + F) untuk merapikan indentasi Dart secara otomatis—Flutter sangat rapi jika diformat terus.',
    },
  ],

  // =========================================================================
  // Flutter — Mulai dari Nol (fl-1)
  // =========================================================================
  'fl-1': [
    {
      title: '0.1 · Apa Itu Flutter? (Analogi Kanvas & Tumpukan Widget)',
      body: 'Flutter adalah toolkit UI buatan Google yang memungkinkanmu menulis SATU kode Dart lalu menjadikannya aplikasi Android, iOS, web, dan desktop sekaligus. Aturan emas di Flutter cuma satu kalimat: "SEMUANYA adalah Widget". Teks adalah Widget, tombol adalah Widget, gambar adalah Widget, bahkan jarak kosong (SizedBox) pun adalah Widget.',
      tip: 'Fitur favorit developer di Flutter adalah Hot Reload: ubah warna atau teks, tekan simpan (Ctrl + S), dan tampilan di HP/emulator langsung berubah dalam hitungan detik.',
    },
    {
      title: '0.2 · Cara Membuat Proyek Flutter Pertamamu',
      body: 'Setelah memasang Flutter SDK, jalankan "flutter doctor" di terminal untuk mengecek apa yang masih kurang. Lalu buat proyek baru dengan "flutter create belajar_flutter", masuk folder dengan "cd belajar_flutter", dan jalankan "flutter run". File utama yang pertama dibaca Flutter ada di lib/main.dart.',
      codeLabel: 'Flutter · lib/main.dart Minimal',
      code: `import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(
  home: Scaffold(
    body: Center(child: Text('Halo Flutter!')),
  ),
));`,
      tip: 'Bayangkan Scaffold seperti kertas halaman kosong: ia sudah menyediakan tempat untuk appBar (kepala atas), body (isi tengah), dan floatingActionButton (tombol bulat di pojok).',
    },
    {
      title: '0.3 · Arti StatelessWidget vs StatefulWidget & Layout',
      body: 'Gunakan StatelessWidget jika tampilan tidak berubah-ubah (seperti teks judul atau logo). Gunakan StatefulWidget jika isi layar perlu berubah saat diklik (seperti angka penghitung) lalu panggil setState(() { ... }) untuk memberi tahu Flutter agar menggambar ulang layar. Untuk menata posisi: Column menyusun ke bawah, Row menyusun ke samping, dan Padding memberi ruang dalam.',
      codeLabel: 'Flutter · Menyusun Widget ke Bawah',
      code: `Column(
  mainAxisAlignment: MainAxisAlignment.center,
  children: [
    const Text('Selamat Datang!'),
    const SizedBox(height: 12), // jarak kosong 12px
    ElevatedButton(
      onPressed: () { /* aksi saat diklik */ },
      child: const Text('Mulai Belajar'),
    ),
  ],
)`,
      tip: 'Jangan lupa koma (,) di akhir setiap widget di dalam children: [...]—koma penutup juga membantu auto-format VS Code membuat susunan pohon widget yang rapi.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Flutter',
      body: 'Tiga error visual yang paling sering bikin bingung: (1) Garis kuning-hitam bertuliskan "A RenderFlex overflowed by XX pixels" -> isi Column/Row terlalu besar untuk layar; bungkus dengan SingleChildScrollView atau pakai Expanded. (2) "setState() called after dispose()" -> mengubah layar setelah halaman ditutup. (3) "No Material widget found" -> menaruh tombol/TextField di luar Scaffold atau MaterialApp.',
      codeLabel: 'Flutter · Mengatasi Overflow dengan Expanded',
      code: `Row(
  children: [
    const Icon(Icons.person),
    const SizedBox(width: 8),
    // Expanded mencegah teks panjang menabrak tepi layar
    const Expanded(child: Text('Nama lengkap yang sangat panjang sekali')),
  ],
)`,
      tip: 'Jika setelah install paket baru di pubspec.yaml aplikasi error aneh, jalankan "flutter pub get" lalu hentikan dan jalankan ulang aplikasi (full restart, bukan hot reload).',
    },
  ],

  // =========================================================================
  // MongoDB — Mulai dari Nol (mdb-1)
  // =========================================================================
  'mdb-1': [
    {
      title: '0.1 · Apa Itu MongoDB? (Analogi Folder Berisi Kertas Formulir JSON)',
      body: 'Berbeda dari SQL yang menyimpan data dalam tabel kaku seperti Excel, MongoDB adalah database NoSQL (berbasis dokumen). Data disimpan seperti objek JSON yang fleksibel: satu Database berisi banyak Collection (ibarat map folder), dan tiap Collection berisi banyak Document (ibarat lembaran kertas data). Satu dokumen bahkan boleh punya kolom berbeda dari dokumen lain.',
      tip: 'Bandingkan istilahnya: Tabel (SQL) = Collection (MongoDB), Baris (SQL) = Document (MongoDB), Kolom (SQL) = Field (MongoDB).',
    },
    {
      title: '0.2 · Cara Mencoba MongoDB Pertamamu',
      body: 'Kamu bisa memakai MongoDB Atlas (gratis di cloud) atau memasang MongoDB lokal lalu membukanya lewat aplikasi tampilan MongoDB Compass / terminal "mongosh". Ketik perintah di bawah untuk menambah dan melihat satu dokumen siswa.',
      codeLabel: 'MongoDB · Menambah & Mencari Data',
      code: `// Menambah 1 dokumen ke collection "siswa"
db.siswa.insertOne({ nama: "Sari", kota: "Surabaya", nilai: 92 });

// Menampilkan semua dokumen di collection "siswa"
db.siswa.find();`,
      tip: 'MongoDB otomatis menambahkan field unik bernama "_id" pada setiap dokumen yang baru disimpan—jadi kamu tidak wajib membuat ID manual.',
    },
    {
      title: '0.3 · Arti Simbol $set, $gt, dan Format Filter MongoDB',
      body: 'Hampir semua perintah MongoDB ditulis dalam bentuk objek kurung kurawal { kunci: nilai }. Tanda kurawal pertama pada find({ kota: "Surabaya" }) adalah syarat pencarian (filter). Kata kunci yang diawali tanda dolar ($) adalah operator khusus: $gt (lebih besar dari), $lt (lebih kecil dari), $set (ubah field tertentu saja tanpa menghapus field lain).',
      codeLabel: 'MongoDB · Filter & Update dengan Operator $',
      code: `// Cari siswa dengan nilai lebih dari 80
db.siswa.find({ nilai: { $gt: 80 } });

// Ubah kota milik Sari saja tanpa menghapus field lain
db.siswa.updateOne(
  { nama: "Sari" },
  { $set: { kota: "Malang" } }
);`,
      tip: 'Waspada saat updateOne/updateMany: SELALU pakai $set untuk mengubah satu kolom. Tanpa $set, MongoDB menolak perintah atau bisa menimpa seluruh isi dokumen.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di MongoDB',
      body: 'Tiga jebakan klasik: (1) Hasil find() kosong padahal data ada -> cek besar/kecil huruf (MongoDB sensitif huruf: "surabaya" != "Surabaya") dan pastikan nama collection tepat. (2) "ECONNREFUSED" -> server MongoDB lokal belum dinyalakan atau IP belum diizinkan di Atlas Network Access. (3) "Update document requires atomic operators" -> lupa membungkus data baru dengan { $set: { ... } }.',
      codeLabel: 'MongoDB · Salah Update vs Benar',
      code: `// SALAH: lupa $set
// db.siswa.updateOne({ nama: "Sari" }, { nilai: 95 });

// BENAR: bungkus dengan $set
db.siswa.updateOne({ nama: "Sari" }, { $set: { nilai: 95 } });`,
      tip: 'Saat baru belajar hapus data, selalu pakai deleteOne({ ... }) dengan filter spesifik sebelum pernah mencoba deleteMany({}).',
    },
  ],

  // =========================================================================
  // Git & GitHub — Mulai dari Nol (gt-1)
  // =========================================================================
  'gt-1': [
    {
      title: '0.1 · Apa Itu Git & GitHub? (Analogi Mesin Waktu Save Game)',
      body: 'Pernah menyimpan file tugas dengan nama "skripsi_final_revisi2_FIX.docx"? Git menyelesaikan masalah itu dengan menjadi "mesin waktu / save point" untuk folder kodemu di laptop. Setiap kali fitur selesai, kamu menyimpan snapshot (commit) lengkap dengan catatan. GitHub adalah layanan cloud untuk mengunggah save point Git-mu agar aman di internet dan bisa dikerjakan ramai-ramai.',
      tip: 'Ingat bedanya: Git = alat pencatat versi di laptopmu (bisa jalan offline). GitHub = website tempat menyimpan repositori Git secara online.',
    },
    {
      title: '0.2 · Alur 4 Perintah Wajib Git Pertamamu',
      body: 'Hampir 80% aktivitas harian programmer cuma memakai 4 perintah ini di terminal folder proyek: git init (aktifkan Git sekali saja di proyek baru), git add . (pilih semua file yang berubah ke keranjang staging), git commit -m "pesan" (simpan save point), dan git push (kirim ke GitHub).',
      codeLabel: 'Terminal · 4 Langkah Simpan Perubahan',
      code: `git init
git add .
git commit -m "feat: buat halaman utama pertama"
git push origin main`,
      tip: 'Selalu tulis pesan commit yang singkat dan jelas apa yang berubah (misal "fix: perbaiki warna tombol login"), bukan "update" atau "asdfg".',
    },
    {
      title: '0.3 · Arti Status, Branch, dan File .gitignore',
      body: 'Gunakan git status kapan saja untuk mengecek file mana yang sudah diubah atau belum disimpan—perintah ini 100% aman dan tidak mengubah apa pun. Branch (cabang) ibarat salinan paralel agar kamu bisa mencoba fitur baru tanpa merusak versi utama (main). File .gitignore berisi daftar folder/file yang TIDAK boleh diunggah ke GitHub (seperti node_modules dan .env yang berisi password/secret key).',
      codeLabel: 'Contoh .gitignore Aman',
      code: `node_modules/
dist/
.env
.env.local`,
      tip: 'Aturan emas keamanan: JANGAN PERNAH commit file .env, password database, atau API key rahasia ke GitHub publik.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Git & GitHub',
      body: 'Tiga pesan yang sering bikin kaget: (1) "Author identity unknown" -> kamu belum mengenalkan diri ke Git; jalankan git config --global user.name "Nama" dan user.email "email@contoh.com". (2) "rejected ... non-fast-forward" -> di GitHub ada perubahan yang belum ada di laptopmu; jalankan git pull dulu lalu git push lagi. (3) "not a git repository" -> kamu belum masuk ke folder proyek yang benar (cek dengan cd nama-folder).',
      codeLabel: 'Terminal · Identitas Awal Git (Cukup Sekali)',
      code: `git config --global user.name "Raka Pratama"
git config --global user.email "raka@contoh.com"`,
      tip: 'Sebelum panik menghapus apa pun, selalu jalankan git status terlebih dulu untuk membaca kondisi folder proyekmu secara akurat.',
    },
  ],

  // =========================================================================
  // Docker — Mulai dari Nol (dk-1)
  // =========================================================================
  'dk-1': [
    {
      title: '0.1 · Apa Itu Docker? (Analogi Kontainer Kapal Kargo)',
      body: 'Masalah paling klasik developer adalah kalimat: "Di laptopku jalan kok, kenapa di server error?"—biasanya karena beda versi Node.js, PHP, atau sistem operasi. Docker membungkus aplikasimu beserta SEMUA kebutuhannya ke dalam satu kotak tertutup bernama Container (seperti kontainer kapal kargo). Di laptopmu, di laptop teman, atau di server cloud, isinya dijamin sama persis.',
      tip: 'Pahami dua istilah inti: Image = cetakan/resep mati (mirip installer). Container = aplikasi yang sedang HIDUP dan berjalan dari Image tersebut.',
    },
    {
      title: '0.2 · Cara Menjalankan Container Pertamamu',
      body: 'Pasang Docker Desktop dan pastikan statusnya Running. Buka terminal lalu ketik "docker --version". Untuk menguji, jalankan perintah di bawah—Docker otomatis mengunduh image kecil "hello-world", menjalankannya, lalu mencetak pesan selamat datang.',
      codeLabel: 'Terminal · Uji Docker Pertama',
      code: `docker --version
docker run hello-world
docker ps -a`,
      tip: 'Perintah "docker ps" menampilkan container yang sedang aktif menyala. Tambahkan "-a" (all) untuk melihat juga container yang sudah berhenti.',
    },
    {
      title: '0.3 · Arti File Dockerfile & Mapping Port (-p)',
      body: 'Dockerfile adalah resep teks untuk membangun Image aplikasimu sendiri: FROM (pilih sistem dasar, misal node:20-alpine), WORKDIR (folder kerja di dalam container), COPY (salin file proyekmu), RUN (pasang paket), dan CMD (perintah saat container dinyalakan). Tanda -p 3000:3000 artinya hubungkan port 3000 di laptopmu ke port 3000 di dalam container.',
      codeLabel: 'Dockerfile · Contoh Node.js Sederhana',
      code: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`,
      tip: 'Flag "-d" (detached) membuat container berjalan di latar belakang sehingga terminalmu tetap bisa dipakai untuk mengetik perintah lain.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Docker',
      body: 'Tiga error paling umum: (1) "Cannot connect to the Docker daemon" -> aplikasi Docker Desktop belum dibuka atau masih loading. (2) "port is already allocated" -> ada aplikasi atau container lain yang sudah memakai port tersebut; ganti port laptopnya misal -p 3001:3000. (3) "No such file or directory: Dockerfile" -> terminal tidak berada di folder yang berisi file Dockerfile.',
      codeLabel: 'Terminal · Melihat & Menghentikan Container',
      code: `# Lihat daftar container yang sedang jalan
docker ps

# Hentikan container tertentu
docker stop <nama_atau_id_container>`,
      tip: 'Tambahkan file .dockerignore (isi node_modules dan .env) agar ukuran Image Docker tetap kecil dan proses build jauh lebih cepat.',
    },
  ],

  // =========================================================================
  // Linux & Bash — Mulai dari Nol (lnx-1)
  // =========================================================================
  'lnx-1': [
    {
      title: '0.1 · Apa Itu Linux & Bash? (Analogi Mengemudi Langsung Tanpa Mouse)',
      body: 'Hampir semua server website, cloud, dan container Docker di dunia berjalan di atas sistem operasi Linux (seperti Ubuntu). Di server biasanya tidak ada tombol desktop atau mouse—kamu memberi perintah lewat layar teks hitam bernama Terminal. Bash adalah bahasa perintah di dalam Terminal itu untuk berpindah folder, membuat file, dan menjalankan aplikasi.',
      tip: 'Di Windows, kamu bisa berlatih perintah Linux/Bash memakai Git Bash atau WSL (Windows Subsystem for Linux).',
    },
    {
      title: '0.2 · 5 Perintah Navigasi Pertama yang Wajib Hafal',
      body: 'Mulailah dengan 5 perintah dasar ini: pwd (print working directory — "aku sedang di folder mana?"), ls (lihat daftar file di sini), cd nama-folder (masuk ke folder), cd .. (naik satu folder ke atas), dan mkdir latihan (buat folder baru).',
      codeLabel: 'Bash · Navigasi Dasar',
      code: `pwd                 # cek posisi folder saat ini
mkdir belajar-bash  # buat folder baru
cd belajar-bash     # masuk ke folder itu
touch catatan.txt   # buat file teks kosong
ls -la              # lihat semua file (termasuk yang tersembunyi)`,
      tip: 'Tekan tombol Tab saat mengetik nama folder atau file—terminal akan melengkapinya otomatis sehingga kamu tidak perlu mengetik panjang dan bebas salah eja.',
    },
    {
      title: '0.3 · Arti Simbol Sakti di Bash (/, ~, .., |, >)',
      body: 'Tanda garis miring / di awal path berarti folder akar paling atas (root). Tanda tilde ~ berarti folder rumah (home) milikmu. Titik dua .. berarti folder induk di atas. Tanda pipa | menyambungkan output perintah kiri ke perintah kanan (contoh: cat log.txt | grep "error"). Tanda > menyimpan output teks ke dalam file (hati-hati: menimpa isi lama; pakai >> untuk menambah di bawah).',
      codeLabel: 'Bash · Menulis & Membaca File Teks',
      code: `echo "Halo Linux!" > halo.txt
echo "Baris kedua" >> halo.txt
cat halo.txt`,
      tip: 'Gunakan tanda panah Atas/Bawah di keyboard untuk memanggil kembali perintah yang baru saja kamu ketik.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Linux & Bash',
      body: 'Tiga pesan klasik pemula: (1) "command not found" -> salah ketik perintah atau programnya memang belum terpasang. (2) "No such file or directory" -> nama file salah besar/kecil huruf (Linux SANGAT sensitif huruf: File.txt != file.txt) atau kamu berada di folder yang salah. (3) "Permission denied" -> file/folder butuh izin khusus; untuk script yang ingin dijalankan, beri izin eksekusi dengan chmod +x script.sh.',
      codeLabel: 'Bash · Cek Lokasi Sebelum Menghapus',
      code: `# Selalu cek isi folder dulu sebelum rm
ls
# Hapus 1 file dengan aman
rm halo.txt`,
      tip: 'Di Linux/Bash, file yang dihapus dengan perintah rm TIDAK masuk Recycle Bin—ia langsung hilang permanen. Selalu cek dua kali sebelum menekan Enter.',
    },
  ],
};
