import type { LessonCard } from './types';

/**
 * Panduan "Mulai dari 0 Banget" (Zero-to-Hero) — ditaruh di PALING AWAL
 * pelajaran pertama setiap bahasa agar pemula total yang belum pernah
 * menulis satu baris kode pun bisa langsung paham dan mencoba sendiri.
 *
 * Paket A: HTML, CSS, JavaScript, Python.
 */
export const ZERO_START_A: Record<string, LessonCard[]> = {
  // =========================================================================
  // HTML — Mulai dari Nol (html-1)
  // =========================================================================
  'html-1': [
    {
      title: '0.1 · Apa Itu HTML? (Analogi Rumah)',
      body: 'Bayangkan sebuah website seperti sebuah rumah. HTML adalah kerangka bangunannya: dinding, pintu, jendela, dan atap. CSS adalah cat dan dekorasinya (warna, posisi sofa). JavaScript adalah listrik dan saklarnya (lampu bisa nyala, pintu otomatis terbuka). Jadi, HTML bukan bahasa untuk "berhitung"—HTML adalah bahasa untuk memberi tahu browser: "Ini judul", "Ini paragraf", "Ini gambar", dan "Ini tombol".',
      tip: 'HTML adalah singkatan dari HyperText Markup Language. "Markup" artinya menandai teks dengan label (disebut tag) supaya browser tahu fungsinya.',
    },
    {
      title: '0.2 · Cara Membuat File HTML Pertamamu (Dari Nol)',
      body: 'Kamu tidak perlu install program berat untuk belajar HTML—cukup browser (Chrome/Edge/Firefox) dan VS Code (atau Notepad biasa). Ikuti 4 langkah ini: (1) Buat folder baru bernama belajar-html. (2) Di dalam folder itu, buat file baru bernama index.html (wajib berakhiran .html). (3) Ketik contoh kode di bawah lalu simpan (Ctrl+S). (4) Klik dua kali file index.html—ia akan langsung terbuka sebagai halaman web di browsermu!',
      codeLabel: 'HTML · File Pertama: index.html',
      code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Website Pertamaku</title>
  </head>
  <body>
    <h1>Halo Dunia!</h1>
    <p>Ini adalah halaman web pertamaku.</p>
  </body>
</html>`,
      tip: 'Output di browser: teks besar tebal "Halo Dunia!", diikuti teks biasa "Ini adalah halaman web pertamaku.", dan judul tab browser berubah menjadi "Website Pertamaku".',
    },
    {
      title: '0.3 · Arti Setiap Simbol di HTML (Bedah Karakter)',
      body: 'Jangan kaget melihat banyak tanda kurung lancip. Ini artinya: tanda < dan > membungkus sebuah "tag" (perintah label), misalnya <p> artinya mulai paragraf. Tanda garis miring / pada </p> artinya tutup/akhiri paragraf. Bagian <head> adalah ruang pengaturan (tidak terlihat di isi halaman), sedangkan <body> adalah semua isi yang benar-benar tampil di layar pengunjung. Teks <!-- ... --> adalah komentar (catatan untuk manusia, diabaikan browser).',
      codeLabel: 'HTML · Bedah 1 Baris Elemen',
      code: `<!-- Tag pembuka | Isi yang tampil | Tag penutup -->
<p>Saya sedang belajar HTML dari nol.</p>

<!-- Khusus beberapa tag seperti img dan br TIDAK punya tag penutup -->
<br>
<img src="foto.jpg" alt="Foto contoh">`,
      tip: 'Aturan emas pemula: setiap kali membuka tag seperti <h1> atau <p>, langsung biasakan menulis tag penutupnya (</h1>, </p>) agar tampilan halaman tidak berantakan.',
    },
    {
      title: '0.4 · Kesalahan Pertama Pemula & Cara Mengatasinya',
      body: 'HTML sangat pemaaf—jika ada salah ketik, layar tidak akan crash merah, tapi tampilannya bisa aneh. Tiga masalah paling sering terjadi saat baru mulai: (1) File tersimpan sebagai index.html.txt (di Windows, pastikan ekstensi file terlihat lalu hapus .txt). (2) Lupa menyimpan (Ctrl+S) sebelum refresh browser (F5). (3) Lupa menutup tanda > atau tag </p> sehingga teks berikutnya ikut berubah jadi judul besar atau tebal semua.',
      codeLabel: 'HTML · Contoh Lupa Menutup Tag vs Benar',
      code: `<!-- SALAH: tidak ada </h1>, paragraf ikut jadi besar semua -->
<h1>Judul Halaman
<p>Paragraf biasa</p>

<!-- BENAR: <h1> ditutup rapi sebelum <p> dimulai -->
<h1>Judul Halaman</h1>
<p>Paragraf biasa</p>`,
      tip: 'Tips cepat: di VS Code kamu bisa mengetik tanda seru ! lalu tekan Enter di file .html kosong—VS Code otomatis membuatkan kerangka HTML5 lengkap untukmu.',
    },
  ],

  // =========================================================================
  // CSS — Mulai dari Nol (css-1)
  // =========================================================================
  'css-1': [
    {
      title: '0.1 · Apa Itu CSS? (Analogi Cat & Tata Ruang)',
      body: 'Kalau HTML adalah kerangka rumah yang masih polos (hitam-putih di atas layar putih), maka CSS (Cascading Style Sheets) adalah cat dinding, jenis keramik, ukuran jendela, dan jarak antar perabot. Dengan CSS, kamu mengatur warna teks, warna latar, ukuran huruf, jarak (spasi), border melengkung, sampai membuat tampilan tetap rapi di layar HP maupun laptop.',
      tip: 'CSS selalu membutuhkan HTML. Kamu tidak bisa menjalankan file .css sendirian untuk tampil sebagai website—CSS ditempelkan ke file HTML.',
    },
    {
      title: '0.2 · 3 Cara Memasang CSS ke HTML (Mulai dari yang Paling Rapi)',
      body: 'Cara 1 (Inline): tulis style="..." langsung di dalam tag HTML—cepat untuk tes 1 baris, tapi berantakan untuk halaman besar. Cara 2 (Internal): taruh di dalam tag <style> di bagian <head> HTML. Cara 3 (External — paling disarankan): buat file terpisah bernama style.css lalu hubungkan dengan <link rel="stylesheet" href="style.css"> di dalam <head>.',
      codeLabel: 'HTML + CSS · File style.css Terpisah',
      code: `<!-- Di dalam index.html (di bagian <head>) -->
<link rel="stylesheet" href="style.css">

/* Di dalam file style.css */
body {
  background-color: #f8fafc;
  font-family: sans-serif;
}
h1 {
  color: #0d9488;
  font-size: 36px;
}`,
      tip: 'Output: latar halaman menjadi putih abu lembut, huruf tidak lagi kaku (Times New Roman), dan judul <h1> berubah menjadi hijau toska berukuran 36px.',
    },
    {
      title: '0.3 · Bedah Anatomi 1 Aturan CSS (Arti Setiap Simbol)',
      body: 'Setiap aturan CSS punya 3 bagian sederhana: (1) Selector (misal h1) = "bagian HTML mana yang mau dihias?". (2) Kurung kurawal { ... } = pembungkus semua perintah hiasannya. (3) Deklarasi = pasangan properti: nilai; yang diakhiri titik koma (;). Contoh color: blue; artinya properti warna diberi nilai biru. Koma (,) dipakai untuk memilih beberapa selector sekaligus (h1, h2).',
      codeLabel: 'CSS · Anatomi Aturan & Komentar',
      code: `/* Komentar CSS selalu memakai garis miring bintang */
h1, h2 {              /* Selector: pilih semua h1 dan h2 */
  color: navy;        /* properti: color | nilai: navy | tutup dengan ; */
  text-align: center; /* rata tengah */
}`,
      tip: 'Satuan dasar CSS: px (piksel tetap, misal 16px), % (persen dari ukuran wadah induk), dan rem (relatif ke ukuran teks dasar halaman—sangat ramah aksesibilitas).',
    },
    {
      title: '0.4 · Kenapa Gaya CSS Tidak Muncul? (Cek 4 Hal Ini)',
      body: 'Jika kamu sudah menulis CSS tapi tampilan di browser tidak berubah, periksa: (1) Apakah file style.css berada di folder yang sama dengan index.html dan ejaannya persis (style.css vs styles.css)? (2) Apakah kamu lupa tanda titik koma (;) di akhir baris sebelumnya? (3) Apakah nama properti ditulis ejaan Inggris-AS (color bukan colour, center bukan centre)? (4) Sudah simpan kedua file (Ctrl+S) lalu hard refresh (Ctrl+Shift+R)?',
      codeLabel: 'CSS · Salah Ketik Paling Sering',
      code: `/* SALAH: lupa titik koma & ejaan British */
p {
  colour: red
  font-size: 20px
}

/* BENAR */
p {
  color: red;
  font-size: 20px;
}`,
      tip: 'Aturan tambahan penting: nama class di CSS diawali titik (.kartu), sedangkan nama id diawali pagar (#header). Tag HTML biasa (p, h1) tanpa awalan apa pun.',
    },
  ],

  // =========================================================================
  // JavaScript — Mulai dari Nol (js-1)
  // =========================================================================
  'js-1': [
    {
      title: '0.1 · Apa Itu JavaScript? (Analogi Otak & Saklar)',
      body: 'Jika HTML adalah kerangka dan CSS adalah cat, maka JavaScript (disingkat JS) adalah otaknya. JS membuat halaman web bisa "hidup" dan bereaksi: menghitung total belanja otomatis, menampilkan pesan saat tombol diklik, memeriksa apakah kolom email sudah diisi, sampai mengambil data cuaca terbaru dari server tanpa reload halaman.',
      tip: 'JavaScript berbeda total dengan Java! Meski namanya mirip, keduanya adalah bahasa pemrograman yang berbeda fungsi dan sintaksnya.',
    },
    {
      title: '0.2 · Cara Menjalankan Kode JavaScript Pertamamu',
      body: 'Cara paling cepat tanpa install apa pun: buka browser apa saja -> tekan tombol F12 (atau klik kanan -> Inspect) -> pilih tab Console -> ketik console.log("Halo Dunia!") lalu tekan Enter. Untuk website nyata, buat file app.js di folder yang sama dengan index.html lalu sambungkan tepat sebelum </body> dengan <script src="app.js"></script>.',
      codeLabel: 'HTML + JS · File app.js Pertamamu',
      code: `<!-- Di index.html tepat sebelum </body> -->
<script src="app.js"></script>

// Di dalam file app.js
console.log("Halo Dunia! Saya mulai belajar JS.");
let nama = "Raka";
console.log("Selamat datang, " + nama);`,
      tip: 'Output di tab Console browser:\nHalo Dunia! Saya mulai belajar JS.\nSelamat datang, Raka',
    },
    {
      title: '0.3 · Variabel & Tipe Data Dasar (Kotak Penyimpanan)',
      body: 'Bayangkan variabel seperti kotak berlabel di kamarmu. Kamu menulis labelnya dengan const (kotak terkunci, isinya tidak diganti) atau let (kotak yang isinya boleh diubah nanti). Tiga tipe data paling dasar: String (teks di dalam tanda kutip "Halo"), Number (angka tanpa kutip seperti 25 atau 3.14), dan Boolean (hanya dua nilai: true atau false).',
      codeLabel: 'JavaScript · Mengenal 3 Tipe Data Dasar',
      code: `const negara = "Indonesia";  // String (teks)
let umur = 18;               // Number (angka)
const sudahMakan = true;     // Boolean (ya/tidak)

umur = 19; // boleh karena memakai let
console.log(negara, umur, sudahMakan);
// Output: Indonesia 19 true`,
      tip: 'Arti simbol: // untuk komentar satu baris, = artinya "masukkan nilai kanan ke kotak kiri" (bukan sama dengan matematika), dan === artinya "cek apakah sama persis".',
    },
    {
      title: '0.4 · Arti 3 Error Pertama di Console Browser',
      body: 'Melihat teks merah di Console itu sangat normal—programmer senior pun melihatnya setiap hari. Ini artinya: (1) ReferenceError: x is not defined -> kamu memakai nama kotak/variabel yang belum dibuat atau salah ketik huruf besar/kecil (nama berbeda dengan Nama). (2) SyntaxError -> ada tanda kutip atau kurung yang belum ditutup. (3) TypeError: Assignment to constant variable -> kamu mencoba mengubah isi kotak yang dikunci dengan const.',
      codeLabel: 'JavaScript · Contoh Case-Sensitive',
      code: `const kota = "Surabaya";
// console.log(Kota); // ReferenceError! Karena K besar != k kecil
console.log(kota);    // BENAR -> Output: Surabaya`,
      tip: 'Tip saat debugging: perhatikan angka baris di sisi kanan pesan error merah di Console—itu lokasi persis tempat browser kebingungan.',
    },
  ],

  // =========================================================================
  // Python — Mulai dari Nol (py-1)
  // =========================================================================
  'py-1': [
    {
      title: '0.1 · Apa Itu Python? (Bahasa yang Mirip Bahasa Inggris)',
      body: 'Python adalah salah satu bahasa pemrograman paling ramah untuk pemula di dunia karena kodenya pendek, bersih, dan hampir terbaca seperti kalimat Bahasa Inggris biasa. Python dipakai di mana-mana: membuat website backend, mengolah data Excel/tabel besar, otomatisasi pekerjaan harian, hingga membangun kecerdasan buatan (AI).',
      tip: 'Tidak seperti HTML/CSS/JS yang berjalan di browser, Python dijalankan lewat program interpreter Python di komputer (atau editor online).',
    },
    {
      title: '0.2 · Cara Menyiapkan & Menjalankan Python dari Nol',
      body: 'Langkah mudah di Windows: (1) Buka terminal/PowerShell dan ketik python --version untuk cek apakah Python sudah terpasang (jika belum, pasang Python 3 terbaru dan centang opsi "Add Python to PATH"). (2) Buat file bernama halo.py (akhiran .py wajib). (3) Ketik kode di bawah dan simpan. (4) Jalankan di terminal dengan perintah: python halo.py.',
      codeLabel: 'Python · Program Pertamamu (halo.py)',
      code: `# Tanda pagar artinya komentar (diabaikan komputer)
print("Halo Dunia!")
nama = input("Siapa namamu? ")
print("Senang berkenalan,", nama)`,
      tip: 'Output di terminal:\nHalo Dunia!\nSiapa namamu? Raka\nSenang berkenalan, Raka',
    },
    {
      title: '0.3 · Aturan Emas Python: Indentasi & Tanpa Titik Koma',
      body: 'Di banyak bahasa lain, blok kode dibungkus kurung kurawal { ... } dan baris diakhiri titik koma (;). Di Python, keduanya tidak dipakai! Python membaca struktur kode dari SPASI di awal baris (disebut indentasi—standarnya 4 spasi). Kode yang menjorok ke dalam dianggap "milik" baris if, for, atau def di atasnya yang diakhiri tanda titik dua (:).',
      codeLabel: 'Python · Contoh Indentasi & Percabangan',
      code: `umur = 18

if umur >= 17:
    print("Sudah boleh buat KTP")  # menjorok 4 spasi = di dalam if
else:
    print("Belum cukup umur")      # menjorok 4 spasi = di dalam else

print("Program selesai.")          # sejajar kiri = selalu jalan`,
      tip: 'Jangan mencampur tombol Tab dan Spasi di satu file—selalu gunakan 4 spasi (di VS Code, tombol Tab otomatis berubah menjadi 4 spasi).',
    },
    {
      title: '0.4 · Arti 4 Error Pertama di Python',
      body: 'Ketika Python berhenti dengan pesan error, baca BARIS PALING BAWAH dulu: (1) SyntaxError -> ada tanda kutip/kurung lupa ditutup atau lupa titik dua (:) di akhir if/for/def. (2) IndentationError -> jumlah spasi di awal baris tidak rapi. (3) NameError -> nama variabel belum dibuat atau salah eja huruf besar/kecil. (4) TypeError -> mencampur teks dan angka tanpa konversi (misal "Umur: " + 18 -> ubah jadi f"Umur: {18}").',
      codeLabel: 'Python · Cara Aman Menggabung Teks & Angka',
      code: `umur = 18
# SALAH: print("Umur saya " + umur)  -> TypeError!
# BENAR: pakai f-string (huruf f sebelum tanda kutip)
print(f"Umur saya {umur} tahun.")
# Output: Umur saya 18 tahun.`,
      tip: 'Dengan memahami f-string sejak hari pertama, kamu hampir tidak akan pernah terkena error penggabungan teks dan angka.',
    },
  ],
};
