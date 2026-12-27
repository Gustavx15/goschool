import type { LessonCard } from './types';

/**
 * Gelombang Konten A — Pendalaman materi ala W3Schools untuk HTML, CSS, dan JavaScript.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi atribut/properti/method,
 * contoh kode utuh + output yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_WEB_A: Record<string, LessonCard[]> = {
  // =========================================================================
  // HTML (html-1 .. html-8)
  // =========================================================================
  'html-1': [
    {
      title: 'Anatomi Elemen & Aturan Dokumen HTML5',
      body: 'Setiap dokumen HTML5 wajib dimulai dengan deklarasi <!DOCTYPE html> agar browser merender halaman dalam Standards Mode, bukan Quirks Mode. Elemen dasar terdiri dari tag pembuka, isi, dan tag penutup (misal <p>Halo</p>), sedangkan void element seperti <img>, <br>, <hr>, <meta>, dan <input> tidak memiliki tag penutup. Selalu tulis atribut lang="id" pada <html> agar screen reader dan mesin pencari mengenali bahasa konten.',
      codeLabel: 'HTML · Struktur Lengkap',
      code: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Belajar HTML5 - GoSchool</title>
</head>
<body>
  <header>
    <h1>Portal Artikel Web</h1>
    <nav aria-label="Menu Utama">
      <a href="/beranda">Beranda</a>
      <a href="/artikel">Artikel</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Mengapa Semantik Penting?</h2>
      <p>Tag semantik menjelaskan fungsi konten bagi browser dan pembaca layar.</p>
      <figure>
        <img src="/img/semantik.webp" alt="Diagram blok header, main, dan footer" width="640" height="360">
        <figcaption>Ilustrasi pembagian landmark HTML5.</figcaption>
      </figure>
    </article>
  </main>
  <footer>
    <p>&copy; 2026 GoSchool</p>
  </footer>
</body>
</html>`,
      tip: 'Gunakan hanya satu elemen <main> yang tidak tersembunyi di setiap halaman, dan jangan melompati urutan heading (misal langsung dari <h1> ke <h4>).',
    },
    {
      title: 'Referensi Tag Semantik vs Non-Semantik',
      body: 'Tag non-semantik seperti <div> dan <span> hanya dipakai untuk kebutuhan layout atau styling CSS karena tidak membawa makna apa pun. Untuk struktur konten, pilih padanan semantiknya: <header> untuk pembuka halaman atau artikel, <nav> untuk kelompok tautan navigasi utama, <section> untuk bagian bertema dengan heading, <article> untuk konten mandiri (berita, komentar, kartu produk), <aside> untuk info sampingan, <main> untuk isi inti, dan <footer> untuk penutup.',
      codeLabel: 'HTML · Perbandingan Buruk vs Baik',
      code: `<!-- Kurang tepat: semua memakai div -->
<div class="header"><div class="judul">Berita Hari Ini</div></div>
<div class="isi">Paragraf utama...</div>

<!-- Benar: struktur jelas & ramah aksesibilitas -->
<header>
  <h1>Berita Hari Ini</h1>
</header>
<main>
  <p>Paragraf utama...</p>
</main>`,
      tip: 'Kesalahan umum: membungkus tombol aksi dengan <div onclick="..."> tanpa role/keyboard support. Gunakan <button type="button"> untuk aksi dan <a href="..."> untuk berpindah halaman.',
    },
  ],
  'html-2': [
    {
      title: 'Referensi Tipe Input & Atribut Validasi HTML5',
      body: 'HTML5 menyediakan tipe input bawaan yang otomatis menampilkan keyboard yang sesuai di ponsel dan memvalidasi format dasar sebelum form dikirim: text, email, password, number, tel, url, date, time, search, color, range, checkbox, radio, dan file. Padukan dengan atribut validasi native seperti required, minlength, maxlength, min, max, step, dan pattern (RegEx) agar pengguna langsung mendapat umpan balik tanpa menulis banyak JavaScript.',
      codeLabel: 'HTML · Form Registrasi Lengkap',
      code: `<form action="/api/daftar" method="POST" autocomplete="on">
  <fieldset>
    <legend>Data Akun</legend>

    <label for="nama">Nama Lengkap</label>
    <input id="nama" name="nama" type="text" required minlength="3" placeholder="Raka Pratama">

    <label for="email">Email</label>
    <input id="email" name="email" type="email" required autocomplete="email">

    <label for="umur">Umur (13–99)</label>
    <input id="umur" name="umur" type="number" min="13" max="99" step="1" required>

    <label for="kode">Kode Pos (5 digit)</label>
    <input id="kode" name="kode" type="text" pattern="[0-9]{5}" title="Masukkan tepat 5 angka">

    <button type="submit">Daftar Sekarang</button>
  </fieldset>
</form>`,
      tip: 'Output di browser: jika pengguna mengosongkan Nama atau mengisi kode pos "123", browser menahan pengiriman form dan menampilkan pesan peringatan native.',
    },
    {
      title: 'Kesalahan Umum Formulir: name, for, dan Validasi Server',
      body: 'Ada tiga jebakan klasik saat membuat form. Pertama, lupa menulis atribut name pada <input>—akibatnya nilai input tidak ikut terkirim saat submit. Kedua, atribut for pada <label> tidak sama persis dengan id pada <input>, sehingga klik pada label tidak memfokuskan kolom. Ketiga, mengandalkan validasi HTML saja padahal atribut HTML bisa dimatikan lewat DevTools.',
      codeLabel: 'HTML · Radio & Select yang Benar',
      code: `<fieldset>
  <legend>Pilih Paket Belajar</legend>
  <input id="p-gratis" type="radio" name="paket" value="gratis" checked>
  <label for="p-gratis">Gratis</label>

  <input id="p-pro" type="radio" name="paket" value="pro">
  <label for="p-pro">Pro</label>
</fieldset>

<label for="kota">Kota Domisili</label>
<select id="kota" name="kota" required>
  <option value="">-- Pilih kota --</option>
  <option value="sby">Surabaya</option>
  <option value="bdg">Bandung</option>
</select>`,
      tip: 'Validasi HTML hanya meningkatkan UX di sisi klien. Backend tetap wajib memvalidasi ulang seluruh data yang masuk.',
    },
  ],
  'html-3': [
    {
      title: 'Referensi Atribut ARIA yang Paling Sering Dipakai',
      body: 'ARIA (Accessible Rich Internet Applications) melengkapi semantik HTML saat kamu membuat komponen dinamis. Atribut intinya antara lain aria-label (nama teks untuk tombol ikon), aria-labelledby (menunjuk id heading sebagai label), aria-describedby (menunjuk id teks bantuan/error), aria-expanded (status buka/tutup menu atau akordeon), aria-hidden="true" (menyembunyikan ikon dekoratif dari pembaca layar), dan aria-live="polite" (mengumumkan perubahan status seperti notifikasi toast).',
      codeLabel: 'HTML · Tombol Ikon & Pesan Error Aksesibel',
      code: `<button type="button" aria-label="Tutup jendela modal">
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
  </svg>
</button>

<label for="sandi">Kata Sandi</label>
<input id="sandi" type="password" aria-invalid="true" aria-describedby="sandi-err">
<p id="sandi-err" role="alert">Minimal 8 karakter.</p>

<div aria-live="polite" class="toast">Profil berhasil disimpan.</div>`,
      tip: 'Aturan pertama ARIA: jika sudah ada elemen HTML bawaan yang tepat (misal <button>, <select>, <dialog>), gunakan elemen itu dulu sebelum menambahkan role ARIA.',
    },
    {
      title: 'Alt Text Gambar & Hierarki Heading untuk SEO',
      body: 'Mesin pencari dan screen reader sangat bergantung pada alt text dan urutan heading. Untuk gambar informatif, tulis deskripsi ringkas tentang isi gambar—bukan kata "gambar" atau "foto". Untuk gambar murni dekoratif (garis hiasan, ikon latar), isi alt="" (string kosong) agar pembaca layar melewatinya. Di sisi SEO, kombinasikan satu <h1> yang relevan, meta description 120–160 karakter, dan URL kanonis (<link rel="canonical">).',
      codeLabel: 'HTML · Meta SEO Dasar di <head>',
      code: `<title>Panduan Flexbox CSS untuk Pemula | GoSchool</title>
<meta name="description" content="Pelajari dasar CSS Flexbox, justify-content, align-items, dan contoh layout responsif lengkap dengan kode.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="/belajar/css/flexbox">`,
      tip: 'Jangan menghapus atribut alt pada <img>. Tanpa alt, pembaca layar sering membacakan nama file mentah seperti "IMG_20260412_WA0001.jpg".',
    },
  ],
  'html-4': [
    {
      title: 'Anatomi Tabel HTML5 yang Aksesibel',
      body: 'Tabel dipakai khusus untuk data tabular (baris dan kolom), bukan untuk mengatur layout halaman. Pisahkan struktur tabel dengan <caption> (judul tabel), <thead> (baris judul kolom), <tbody> (isi data), dan <tfoot> (ringkasan total). Tambahkan atribut scope="col" pada <th> header kolom dan scope="row" pada header baris agar pengguna screen reader tahu konteks setiap sel. Gunakan colspan untuk menggabung sel ke samping dan rowspan ke bawah.',
      codeLabel: 'HTML · Tabel Nilai dengan thead, tbody, tfoot',
      code: `<table>
  <caption>Rekap Nilai Kuis JavaScript</caption>
  <thead>
    <tr>
      <th scope="col">Nama</th>
      <th scope="col">Teori</th>
      <th scope="col">Praktik</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Raka</th>
      <td>88</td>
      <td>94</td>
    </tr>
    <tr>
      <th scope="row">Dina</th>
      <td>92</td>
      <td>90</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Rata-rata</th>
      <td>90</td>
      <td>92</td>
    </tr>
  </tfoot>
</table>`,
      tip: 'Output: 2 baris data rapi dengan baris rata-rata di bawah. Untuk layar kecil, bungkus <table> dengan <div style="overflow-x: auto"> agar tabel tidak merusak lebar halaman.',
    },
    {
      title: 'Daftar (ul, ol, dl) serta Audio & Video HTML5',
      body: 'Pilih jenis daftar sesuai makna: <ul> untuk item tanpa urutan, <ol> untuk langkah berurutan (mendukung atribut start dan reversed), dan <dl> (<dt> istilah, <dd> definisi) untuk glosarium atau pasangan label-nilai. Untuk media, <video> dan <audio> mendukung atribut controls, muted, loop, autoplay (biasanya hanya jalan di browser bila muted aktif), poster (thumbnail video), serta preload="metadata" agar halaman cepat terbuka.',
      codeLabel: 'HTML · Definition List & Video Responsif',
      code: `<dl>
  <dt>HTML</dt>
  <dd>Bahasa markup untuk menyusun struktur halaman web.</dd>
  <dt>CSS</dt>
  <dd>Bahasa stylesheet untuk mengatur tampilan dan tata letak.</dd>
</dl>

<video controls width="640" preload="metadata" poster="/img/thumb-js.webp">
  <source src="/media/intro-js.webm" type="video/webm">
  <source src="/media/intro-js.mp4" type="video/mp4">
  <track kind="captions" src="/media/intro-js-id.vtt" srclang="id" label="Bahasa Indonesia" default>
  Browser kamu belum mendukung pemutaran video HTML5.
</video>`,
      tip: 'Sediakan lebih dari satu <source> (WebM lalu MP4) dan <track kind="captions"> untuk subtitle agar video ramah untuk pengguna tuna rungu dan pengunjung tanpa suara.',
    },
  ],
  'html-5': [
    {
      title: 'Jenis Tautan Aman & Sandbox pada <iframe>',
      body: 'Elemen <a> dapat mengarah ke path relatif (/artikel), fragmen halaman (#bab-2), email (mailto:), atau telepon (tel:). Saat memakai target="_blank", selalu tambahkan rel="noopener noreferrer" agar tab baru tidak bisa mengakses objek window.opener halaman asal. Untuk menyematkan dokumen eksternal lewat <iframe>, wajib isi title yang deskriptif, aktifkan loading="lazy", dan batasi izin dengan atribut sandbox.',
      codeLabel: 'HTML · Link Aman & iframe Terisolasi',
      code: `<!-- Tautan aman ke tab baru & unduhan -->
<a href="/panduan-eksternal" target="_blank" rel="noopener noreferrer">Baca Panduan Lengkap</a>
<a href="/files/modul-html.pdf" download="modul-html.pdf">Unduh Modul PDF</a>
<a href="#ringkasan">Lompat ke Ringkasan</a>

<!-- iframe dengan sandbox ketat -->
<iframe
  src="/embed/kalkulator"
  title="Kalkulator Nilai Interaktif"
  width="100%"
  height="360"
  loading="lazy"
  sandbox="allow-scripts allow-same-origin">
</iframe>`,
      tip: 'Hindari menambahkan allow-scripts dan allow-same-origin bersamaan pada iframe dari sumber yang tidak kamu percaya, karena halaman iframe bisa mencoba melepaskan batasan sandbox-nya sendiri.',
    },
    {
      title: 'Menyimpan Metadata Kustom dengan data-* Attributes',
      body: 'Atribut data-* memungkinkan kita menyimpan informasi tambahan langsung pada elemen HTML tanpa membuat atribut ilegal. Di JavaScript, atribut tersebut diakses otomatis lewat properti element.dataset dengan format camelCase (misalnya data-user-id dibaca sebagai el.dataset.userId). Cocok untuk menyimpan ID produk, harga, atau status state ringan.',
      codeLabel: 'HTML + JS · Membaca dataset',
      code: `<button class="btn-beli" data-produk-id="P-104" data-harga="75000">
  Tambah ke Keranjang
</button>

<script>
  document.querySelector('.btn-beli').addEventListener('click', (e) => {
    const { produkId, harga } = e.currentTarget.dataset;
    console.log(produkId, Number(harga)); // Output: "P-104" 75000
  });
</script>`,
      tip: 'Nilai yang dibaca dari dataset selalu bertipe string—konversikan ke Number() atau Boolean jika akan dipakai untuk perhitungan matematika.',
    },
  ],
  'html-6': [
    {
      title: 'Daftar Meta Tag Penting & Favicon Multi-Ukuran',
      body: 'Tag <meta> berada di dalam <head> dan tidak terlihat langsung di halaman, tetapi menentukan cara browser merender dan cara situs dibagikan. Wajib ada charset UTF-8, viewport, description, dan theme-color. Untuk ikon tab dan perangkat mobile, sediakan favicon SVG/PNG serta apple-touch-icon agar tampilan tajam di layar Retina maupun home screen ponsel.',
      codeLabel: 'HTML · Paket Meta & Favicon Modern',
      code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#14b8a6">
  <meta name="description" content="Kursus pemrograman interaktif berbahasa Indonesia.">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.webmanifest">
</head>`,
      tip: 'Jangan menambahkan user-scalable=no pada meta viewport karena menghalangi pengguna memperbesar teks untuk membaca lebih nyaman.',
    },
    {
      title: 'Open Graph & Twitter Card untuk Preview Tautan',
      body: 'Saat link dibagikan di WhatsApp, Discord, LinkedIn, atau X, platform tersebut membaca tag Open Graph (og:*) untuk merakit kartu pratinjau. Gunakan gambar berukuran 1200×630 piksel (rasio 1.91:1) dengan ukuran file ringan agar kartu muncul tajam tanpa terpotong.',
      codeLabel: 'HTML · Tag Open Graph & Twitter Card',
      code: `<meta property="og:type" content="website">
<meta property="og:title" content="GoSchool — Belajar Coding Gratis">
<meta property="og:description" content="Materi interaktif 28 bahasa pemrograman lengkap dengan kuis.">
<meta property="og:image" content="/og-cover.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`,
      tip: 'Saat deploy ke produksi, gunakan URL gambar absolut agar crawler media sosial dapat mengunduh og:image tanpa salah path.',
    },
  ],
  'html-7': [
    {
      title: 'Akordeon & FAQ Tanpa JavaScript: <details> & <summary>',
      body: 'Elemen <details> dan <summary> membuat panel buka/tutup bawaan browser lengkap dengan dukungan keyboard Enter/Space dan status ARIA otomatis. Kamu bahkan bisa mengelompokkan beberapa <details> dengan atribut name yang sama agar hanya satu panel yang terbuka pada satu waktu (exclusive accordion).',
      codeLabel: 'HTML · Akordeon Eksklusif Native',
      code: `<details name="faq" open>
  <summary>Apakah materi GoSchool gratis?</summary>
  <p>Ya, seluruh modul dasar hingga mahir dapat diakses tanpa biaya.</p>
</details>
<details name="faq">
  <summary>Apakah progres tersimpan otomatis?</summary>
  <p>Progres tersimpan di perangkat dan disinkronkan saat kamu masuk akun.</p>
</details>`,
      tip: 'Gunakan pseudo-element ::marker pada CSS jika ingin mengganti atau merapikan ikon segitiga bawaan di samping <summary>.',
    },
    {
      title: 'Modal Native dengan <dialog> dan ::backdrop',
      body: 'Elemen <dialog> menghilangkan kebutuhan menulis logika fokus trap dan tombol Escape secara manual. Panggil dialog.showModal() agar tampil di top layer dengan latar belakang buram (::backdrop) dan mengunci interaksi di belakangnya. Gunakan dialog.close("nilai") untuk menutup sambil menyimpan hasil pilihan pengguna di properti dialog.returnValue.',
      codeLabel: 'HTML + JS · Modal Dialog Native',
      code: `<button id="buka">Hapus Catatan</button>

<dialog id="konfirmasi">
  <form method="dialog">
    <h2>Yakin ingin menghapus?</h2>
    <p>Tindakan ini tidak dapat dibatalkan.</p>
    <button value="batal">Batal</button>
    <button value="hapus">Ya, Hapus</button>
  </form>
</dialog>

<script>
  const dlg = document.getElementById('konfirmasi');
  document.getElementById('buka').onclick = () => dlg.showModal();
  dlg.addEventListener('close', () => {
    console.log('Pilihan:', dlg.returnValue); // "batal" atau "hapus"
  });
</script>`,
      tip: 'Perbedaan penting: dlg.show() membuka dialog non-modal (halaman belakang masih bisa diklik), sedangkan dlg.showModal() membuka modal sejati.',
    },
  ],
  'html-8': [
    {
      title: 'Strategi Memuat JavaScript: biasa vs defer vs async',
      body: 'Tag <script> biasa di dalam <head> menghentikan parsing HTML sampai file JS selesai diunduh dan dieksekusi—membuat layar putih lebih lama. Atribut defer mengunduh JS paralel dengan parsing HTML lalu mengeksekusinya secara berurutan tepat sebelum event DOMContentLoaded. Atribut async juga mengunduh paralel, tetapi langsung dieksekusi begitu selesai (urutan tidak dijamin)—cocok untuk skrip analitik independen.',
      codeLabel: 'HTML · Urutan Eksekusi Skrip',
      code: `<head>
  <!-- Terbaik untuk kode aplikasi utama -->
  <script defer src="/assets/vendor.js"></script>
  <script defer src="/assets/app.js"></script>

  <!-- Hanya untuk skrip mandiri tanpa ketergantungan DOM -->
  <script async src="/assets/analytics.js"></script>

  <!-- Modul ES6 otomatis bersifat defer -->
  <script type="module" src="/src/main.js"></script>
</head>`,
      tip: 'Kesalahan umum: memakai async pada dua file JS yang saling bergantung. Gunakan defer atau type="module" agar urutan eksekusi tetap terjamin.',
    },
    {
      title: 'Preload, Lazy Loading & fetchpriority untuk LCP Cepat',
      body: 'Optimalkan gambar utama (Largest Contentful Paint) dengan fetchpriority="high" dan tanpa loading="lazy". Sebaliknya, gambar di bawah lipatan layar wajib diberi loading="lazy" dan decoding="async". Gunakan <link rel="preload"> secara hemat hanya untuk font atau gambar hero yang kritis agar browser tidak berebut bandwidth.',
      codeLabel: 'HTML · Prioritas Aset Kritis',
      code: `<link rel="preload" as="image" href="/img/hero-banner.webp" fetchpriority="high">

<!-- Hero di atas layar: muat secepat mungkin -->
<img src="/img/hero-banner.webp" alt="Banner utama" width="1200" height="600" fetchpriority="high">

<!-- Gambar galeri di bawah: tunda sampai mendekati viewport -->
<img src="/img/galeri-1.webp" alt="Contoh proyek 1" width="600" height="400" loading="lazy" decoding="async">`,
      tip: 'Selalu tulis atribut width dan height asli pada <img> agar browser memesan ruang sejak awal dan mencegah Cumulative Layout Shift (CLS).',
    },
  ],

  // =========================================================================
  // CSS (css-1 .. css-8)
  // =========================================================================
  'css-1': [
    {
      title: 'Anatomi Box Model: content-box vs border-box',
      body: 'Setiap elemen HTML diperlakukan sebagai kotak dengan 4 lapis dari dalam ke luar: content, padding, border, dan margin. Secara default (box-sizing: content-box), properti width hanya mengatur lebar area konten sehingga padding dan border menambah lebar total kotak. Dengan box-sizing: border-box, width sudah mencakup content + padding + border—jauh lebih mudah diprediksi saat menyusun layout.',
      codeLabel: 'CSS · Reset Global border-box',
      code: `*, *::before, *::after {
  box-sizing: border-box;
}

.kartu {
  width: 300px;
  padding: 20px;      /* masuk ke dalam 300px */
  border: 2px solid #cbd5e1;
  margin: 16px auto;  /* memusatkan elemen blok secara horizontal */
}`,
      tip: 'Dengan content-box, .kartu di atas akan melebar menjadi 300 + 40 + 4 = 344px. Dengan border-box, lebar totalnya tetap tepat 300px.',
    },
    {
      title: 'Margin Collapsing & Shorthand TRBL',
      body: 'Shorthand padding dan margin mengikuti arah jarum jam (Top, Right, Bottom, Left): 4 nilai = atas kanan bawah kiri, 2 nilai = vertikal horizontal, 1 nilai = semua sisi. Waspadai margin collapsing: dua margin vertikal yang bersentuhan antara dua elemen blok (misal <p> margin-bottom: 20px dan <h2> margin-top: 30px) tidak dijumlahkan menjadi 50px, melainkan mengambil yang terbesar (30px).',
      codeLabel: 'CSS · Shorthand & Solusi Margin Collapsing',
      code: `.tombol {
  padding: 12px 24px;         /* atas/bawah 12px, kiri/kanan 24px */
  margin: 0 8px 16px 0;       /* atas 0, kanan 8, bawah 16, kiri 0 */
}

/* Flexbox & Grid TIDAK mengalami margin collapsing */
.daftar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}`,
      tip: 'Gunakan properti gap di dalam container Flex/Grid untuk jarak antar elemen alih-alih memberi margin-bottom manual pada setiap anak.',
    },
  ],
  'css-2': [
    {
      title: 'Panduan Lengkap Flexbox (Tata Letak 1 Dimensi)',
      body: 'Flexbox mengatur item dalam satu baris (row) atau satu kolom (column). Di container, justify-content mengatur distribusi di sumbu utama (main axis), align-items mengatur perataan di sumbu silang (cross axis), flex-wrap: wrap mengizinkan item turun ke baris baru, dan gap memberi jarak. Di item anak, flex: 1 membuat item membagi ruang sisa secara merata.',
      codeLabel: 'CSS · Navbar & Baris Kartu Flexbox',
      code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
}

.baris-kartu {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.baris-kartu > .kartu {
  flex: 1 1 240px; /* grow 1, shrink 1, basis 240px */
}`,
      tip: 'Ingat: saat flex-direction berubah menjadi column, fungsi sumbu bertukar! justify-content menjadi vertikal, dan align-items menjadi horizontal.',
    },
    {
      title: 'CSS Grid (Tata Letak 2 Dimensi) & auto-fit',
      body: 'CSS Grid unggul saat kamu harus mengatur baris dan kolom sekaligus. Unit fr (fraction) membagi ruang tersisa secara proporsional. Kombinasi repeat(auto-fit, minmax(220px, 1fr)) menciptakan grid kartu responsif otomatis tanpa perlu menulis banyak media query. Untuk tata letak halaman penuh, grid-template-areas membuat struktur kode sangat mudah dibaca.',
      codeLabel: 'CSS · Grid Responsif & Template Area',
      code: `.galeri {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.layout-app {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main";
  min-height: 100vh;
}
.layout-app > header  { grid-area: header; }
.layout-app > aside   { grid-area: sidebar; }
.layout-app > main    { grid-area: main; }`,
      tip: 'Gunakan Flexbox untuk komponen baris/kolom tunggal (navbar, tombol grup), dan CSS Grid untuk kerangka halaman atau galeri kartu 2D.',
    },
  ],
  'css-3': [
    {
      title: 'CSS Custom Properties (Variabel) & Theming Gelap/Terang',
      body: 'Custom properties dideklarasikan dengan awalan dua tanda hubung (--nama) dan dibaca memakai var(--nama, nilai-fallback). Karena mengikuti cascade DOM, kamu cukup mendefinisikan ulang variabel warna pada [data-theme="dark"] atau @media (prefers-color-scheme: dark) untuk mengganti tema seluruh aplikasi tanpa duplikasi selector.',
      codeLabel: 'CSS · Design Token Tema Gelap & Terang',
      code: `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --brand: #14b8a6;
  --radius: 12px;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --surface: #1e293b;
  --text: #f1f5f9;
}

body {
  background: var(--bg);
  color: var(--text);
}
.kartu {
  background: var(--surface);
  border-radius: var(--radius);
}`,
      tip: 'Berbeda dengan variabel Sass, variabel CSS hidup di runtime—kamu bisa mengubahnya langsung lewat JavaScript dengan document.documentElement.style.setProperty().',
    },
    {
      title: 'Animasi 60fps: transform, opacity & prefers-reduced-motion',
      body: 'Tidak semua properti CSS murah untuk dianimasikan. Menganimasikan width, height, top, atau left memicu layout reflow yang berat. Fokuskan animasi pada transform (translate, scale, rotate) dan opacity karena keduanya diproses langsung oleh GPU compositor. Selalu hormati preferensi pengguna sensitif gerak melalui media query prefers-reduced-motion.',
      codeLabel: 'CSS · Keyframes Halus & Aksesibel',
      code: `@keyframes masukHalus {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-isi {
  animation: masukHalus 220ms ease-out both;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
      tip: 'Hindari memasang will-change: transform di terlalu banyak elemen sekaligus karena justru menghabiskan memori GPU.',
    },
  ],
  'css-4': [
    {
      title: 'Referensi 5 Nilai position & Aturan Stacking Context',
      body: 'Nilai position menentukan cara elemen ditempatkan: static (default, tidak terpengaruh top/left), relative (bergeser dari posisi aslinya tanpa mengganggu tetangga), absolute (keluar dari alur normal, menempel ke leluhur terdekat yang bukan static), fixed (menempel ke layar/viewport), dan sticky (bergerak normal lalu menempel saat mencapai ambang scroll). Properti z-index hanya bekerja pada elemen non-static atau item Flex/Grid.',
      codeLabel: 'CSS · Badge di Sudut Kartu & Header Sticky',
      code: `.kartu {
  position: relative; /* menjadi patokan untuk .badge */
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #ef4444;
  color: #fff;
  padding: 2px 8px;
  border-radius: 999px;
}

.header-atas {
  position: sticky;
  top: 0;
  z-index: 40;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}`,
      tip: 'Kesalahan umum: position: sticky tidak mau menempel! Penyebab paling sering adalah lupa menulis top: 0 atau adanya overflow: hidden pada elemen induknya.',
    },
    {
      title: 'Mengatasi Perang z-index dengan isolation: isolate',
      body: 'Menulis z-index: 999999 bukan solusi karena z-index hanya dibandingkan di dalam stacking context yang sama. Jika sebuah komponen (seperti modal atau dropdown) perlu mengunci lapisan internalnya sendiri tanpa bocor ke komponen luar, gunakan isolation: isolate pada pembungkusnya.',
      codeLabel: 'CSS · Skala Lapisan Terstruktur',
      code: `:root {
  --z-header: 20;
  --z-dropdown: 30;
  --z-modal: 50;
  --z-toast: 70;
}

.komponen-kartu {
  isolation: isolate; /* membuat stacking context baru yang bersih */
}`,
      tip: 'Gunakan variabel CSS untuk lapisan z-index agar urutan header, dropdown, modal, dan toast selalu konsisten di seluruh aplikasi.',
    },
  ],
  'css-5': [
    {
      title: 'Strategi Mobile-First Media Query',
      body: 'Dalam pendekatan mobile-first, gaya dasar (tanpa @media) ditulis untuk layar ponsel terkecil, lalu diperluas bertahap menggunakan min-width untuk tablet dan desktop. Cara ini membuat CSS lebih ringkas, sedikit override, dan perangkat mobile tidak perlu memuat aturan desktop yang tidak dipakai.',
      codeLabel: 'CSS · Breakpoint Mobile-First Bersih',
      code: `/* Default: layar kecil (ponsel) */
.grid-produk {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* Tablet (>= 640px) */
@media (min-width: 640px) {
  .grid-produk {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop (>= 1024px) */
@media (min-width: 1024px) {
  .grid-produk {
    grid-template-columns: repeat(4, 1fr);
  }
}`,
      tip: 'Kamu juga bisa menulis sintaks rentang modern @media (width >= 768px) yang lebih mudah dibaca daripada min-width.',
    },
    {
      title: 'Tipografi Cair dengan clamp(), min(), dan max()',
      body: 'Fungsi clamp(minimum, pilihan-ideal, maksimum) membuat ukuran font, padding, atau lebar container menyesuaikan layar secara mulus tanpa lompatan patah di setiap breakpoint. Kombinasikan nilai rem untuk batas bawah/atas (agar tetap menghormati zoom browser) dan vw untuk nilai tengah.',
      codeLabel: 'CSS · Heading & Container Fluid',
      code: `h1 {
  /* Minimal 1.75rem, ideal 4vw, maksimal 3.25rem */
  font-size: clamp(1.75rem, 4vw, 3.25rem);
  line-height: 1.15;
}

.kontainer {
  /* Lebar maksimal 1120px, otomatis menyisakan margin 2rem di layar kecil */
  width: min(1120px, 100% - 2rem);
  margin-inline: auto;
}`,
      tip: 'Jangan hanya memakai font-size: 4vw tanpa clamp(), karena teks bisa menjadi sangat kecil di ponsel dan raksasa di monitor ultrawide.',
    },
  ],
  'css-6': [
    {
      title: 'Rumus Skor Specificity (A, B, C) & Combinator',
      body: 'Saat dua aturan CSS menarget elemen yang sama, browser memilih yang memiliki specificity tertinggi dengan rumus (ID, Class/Pseudo-class/Atribut, Elemen/Pseudo-element). Inline style mengalahkan ketiganya, sedangkan !important menimpa semua (sebaiknya dihindari). Selector universal (*) dan combinator (spasi, >, +, ~) tidak menambah skor specificity.',
      codeLabel: 'CSS · Contoh Perhitungan Skor & Combinator',
      code: `p { color: gray; }                  /* (0, 0, 1) */
.artikel p { color: slateblue; }    /* (0, 1, 1) */
#utama .artikel p { color: black; } /* (1, 1, 1) -> MENANG */

/* 4 Combinator CSS */
.box p { }      /* Descendant: semua <p> di dalam .box */
.box > p { }    /* Child: hanya <p> anak langsung .box */
h2 + p { }      /* Adjacent sibling: 1 <p> tepat setelah <h2> */
h2 ~ p { }      /* General sibling: semua <p> setelah <h2> di induk sama */`,
      tip: 'Gunakan :where(...) jika ingin membungkus selector dengan specificity 0 agar mudah ditimpa oleh kelas utilitas.',
    },
    {
      title: 'Mengelola Cascade dengan @layer',
      body: 'Aturan modern @layer membagi stylesheet ke dalam lapisan prioritas eksplisit (misal reset, base, components, utilities). Aturan pada lapisan yang dideklarasikan lebih akhir selalu menang terhadap lapisan sebelumnya, meskipun specificity selector-nya lebih rendah—sangat efektif mencegah perang !important di proyek besar.',
      codeLabel: 'CSS · Urutan Lapisan @layer',
      code: `@layer reset, base, components, utilities;

@layer base {
  button { padding: 8px 14px; border-radius: 8px; }
}

@layer utilities {
  .p-lg { padding: 18px 28px; } /* selalu menang atas @layer base */
}`,
      tip: 'Biasakan menulis selector sedatar mungkin (1–2 level class) daripada merantai .page .section .card .body .title yang sulit dirawat.',
    },
  ],
  'css-7': [
    {
      title: 'Pseudo-Class Interaktif & Urutan LVHA',
      body: 'Untuk tautan (<a>), urutan penulisan pseudo-class klasik adalah :link, :visited, :hover, :active (LVHA) agar efek hover tidak tertimpa. Untuk aksesibilitas keyboard, gunakan :focus-visible alih-alih menghapus outline sepenuhnya—indikator fokus hanya muncul saat pengguna menekan Tab, bukan saat mengklik dengan mouse.',
      codeLabel: 'CSS · Fokus Keyboard Rapi & Transition Halus',
      code: `.btn {
  background: #14b8a6;
  color: #ffffff;
  transition: background-color 180ms ease, transform 120ms ease;
}

.btn:hover {
  background: #0d9488;
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(1px);
}

.btn:focus-visible {
  outline: 3px solid #0284c7;
  outline-offset: 2px;
}`,
      tip: 'Jangan pernah menulis outline: none tanpa menyediakan pengganti :focus-visible yang kontras. Pengguna keyboard akan kehilangan arah navigasi.',
    },
    {
      title: 'Pseudo-Class Struktural & Pseudo-Element ::before / ::after',
      body: 'Pseudo-class struktural seperti :first-child, :last-child, dan :nth-child(even) memudahkan styling tabel atau daftar tanpa menambahkan class ekstra. Sementara itu, pseudo-element memakai titik dua ganda (::before, ::after, ::placeholder, ::selection) untuk menyisipkan dekorasi visual. Wajib sertakan properti content: "" agar ::before atau ::after tampil.',
      codeLabel: 'CSS · Garis Tabel Zebra & Indikator Eksternal',
      code: `tbody tr:nth-child(even) {
  background-color: #f8fafc;
}

a[target="_blank"]::after {
  content: " ↗";
  font-size: 0.85em;
  opacity: 0.7;
}`,
      tip: 'Perbedaan cepat: pseudo-class (:) memilih kondisi elemen yang sudah ada, sedangkan pseudo-element (::) membuat/menata bagian virtual dari elemen.',
    },
  ],
  'css-8': [
    {
      title: 'Container Queries: Komponen yang Sadar Ruang Sendiri',
      body: 'Berbeda dengan @media yang hanya melihat lebar seluruh layar (viewport), @container melihat lebar wadah induknya. Ini membuat satu komponen kartu yang sama bisa tampil vertikal di sidebar sempit dan otomatis berubah horizontal di area konten utama yang lebar tanpa membuat class varian tambahan.',
      codeLabel: 'CSS · Kartu Adaptif dengan @container',
      code: `.wadah-kartu {
  container-type: inline-size;
  container-name: kartu;
}

.kartu-artikel {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@container kartu (min-width: 480px) {
  .kartu-artikel {
    grid-template-columns: 180px 1fr;
    align-items: center;
  }
}`,
      tip: 'Jangan memberi container-type: inline-size langsung pada elemen yang ingin kamu ubah stylenya—selalu taruh pada elemen pembungkusnya (parent).',
    },
    {
      title: 'Parent Selector Modern dengan :has()',
      body: 'Pseudo-class :has() sering disebut "parent selector" karena memungkinkan kita menata elemen induk berdasarkan kondisi elemen anaknya. Contohnya: memberi border merah pada label/form ketika input di dalamnya invalid, atau mengubah layout kartu hanya jika kartu tersebut memiliki gambar.',
      codeLabel: 'CSS · Styling Induk Dinamis Tanpa JS',
      code: `/* Kartu dengan gambar otomatis mendapat layout 2 kolom */
.kartu:has(> img) {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 16px;
}

/* Form group ikut berubah warna jika input tidak valid */
.field:has(input:user-invalid) {
  border-color: #ef4444;
  background-color: #fef2f2;
}`,
      tip: 'Gunakan :user-invalid (bukan :invalid saja) agar pesan merah tidak langsung muncul sebelum pengguna sempat mengetik atau keluar dari kolom input.',
    },
  ],

  // =========================================================================
  // JavaScript (js-1 .. js-8)
  // =========================================================================
  'js-1': [
    {
      title: 'var vs let vs const & Perilaku this di Arrow Function',
      body: 'Selalu mulai dengan const (referensi tidak boleh di-assign ulang). Pakai let hanya bila nilainya memang akan berubah (misal counter loop). Hindari var karena berscope fungsi (function-scoped), bisa dideklarasikan ulang diam-diam, dan rawan bug hoisting. Arrow function (=>) menawarkan sintaks ringkas dan implicit return untuk ekspresi tunggal, tetapi tidak memiliki nilai this sendiri—ia mewarisi this dari scope luarnya.',
      codeLabel: 'JavaScript · Deklarasi & Arrow Function',
      code: `const pajak = 0.11;
let subtotal = 100000;
subtotal += 50000;

// Implicit return (bungkus object dengan tanda kurung)
const buatItem = (nama, harga) => ({
  nama,
  total: Math.round(harga * (1 + pajak)),
});

console.log(buatItem('Buku JS', subtotal));
// Output: { nama: 'Buku JS', total: 166500 }`,
      tip: 'Jebakan umum: const user = { nama: "Raka" } tetap membolehkan user.nama = "Dina" karena const mengunci ikatan variabelnya, bukan isi properti objeknya.',
    },
    {
      title: 'Template Literal, Default Parameter & Equality Ketat',
      body: 'Gunakan backtick (`...`) untuk menyisipkan variabel dan ekspresi langsung lewat ${...} serta menulis teks multi-baris rapi. Selalu gunakan operator perbandingan ketat === dan !== (cek nilai + tipe data) daripada == agar terhindar dari konversi tipe mengejutkan seperti "0" == false bernilai true.',
      codeLabel: 'JavaScript · Default Param & Template Literal',
      code: `const sapa = (nama = 'Tamu', skor = 0) =>
  \`Halo \${nama}, skor kamu saat ini \${skor} XP.\`;

console.log(sapa());               // Output: Halo Tamu, skor kamu saat ini 0 XP.
console.log(sapa('Sari', 240));    // Output: Halo Sari, skor kamu saat ini 240 XP.
console.log(5 === '5', 5 == '5');  // Output: false true`,
      tip: 'Jangan gunakan arrow function sebagai method objek jika di dalamnya kamu mengakses this.nama—gunakan sintaks method biasa nama() { ... }.',
    },
  ],
  'js-2': [
    {
      title: 'Referensi Method Array Penting (Immutable vs Mutating)',
      body: 'Bedakan method yang mengembalikan array baru (aman untuk React/state) dan yang mengubah array asli secara langsung. Yang aman (non-mutating): map, filter, reduce, slice, find, findIndex, some, every, includes, flat, toSorted. Yang memodifikasi array asli (mutating): push, pop, shift, unshift, splice, sort, reverse.',
      codeLabel: 'JavaScript · Chaining filter + map + reduce',
      code: `const pesanan = [
  { nama: 'Kopi', harga: 25000, bayar: true },
  { nama: 'Roti', harga: 15000, bayar: false },
  { nama: 'Teh',  harga: 12000, bayar: true },
];

const totalLunas = pesanan
  .filter((item) => item.bayar)
  .map((item) => item.harga)
  .reduce((acc, harga) => acc + harga, 0);

console.log(totalLunas); // Output: 37000`,
      tip: 'Kesalahan klasik sort(): [10, 2, 1].sort() menghasilkan [1, 10, 2] karena diurutkan sebagai teks! Selalu beri komparator: .sort((a, b) => a - b).',
    },
    {
      title: 'Destructuring Array/Objek & Rest Operator',
      body: 'Destructuring mengekstrak nilai langsung ke variabel, termasuk memberi alias, nilai default, dan menangkap sisa item memakai rest operator (...). Sangat memperjelas kode saat memproses respons API atau parameter fungsi.',
      codeLabel: 'JavaScript · Destructuring dengan Alias & Default',
      code: `const siswa = { id: 7, nama: 'Budi', skor: { kuis: 90 } };
const { nama: namaSiswa, kelas = '10A', skor: { kuis } } = siswa;

const [juara1, ...lainnya] = ['Dina', 'Raka', 'Sari'];
console.log(namaSiswa, kelas, kuis); // Output: Budi 10A 90
console.log(juara1, lainnya);        // Output: Dina [ 'Raka', 'Sari' ]`,
      tip: 'Hindari destructuring properti bersarang yang bisa bernilai null/undefined tanpa fallback (= {}) karena akan melempar TypeError.',
    },
  ],
  'js-3': [
    {
      title: 'Closure: Fungsi yang Mengingat Lingkungan Asalnya',
      body: 'Closure terjadi ketika sebuah fungsi di dalam fungsi lain tetap bisa mengakses variabel dari fungsi induknya meski fungsi induk sudah selesai dieksekusi. Pola ini dipakai untuk membuat state privat (tanpa variabel global), factory function, debounce, dan memoization.',
      codeLabel: 'JavaScript · Counter Privat dengan Closure',
      code: `function buatCounter(awal = 0) {
  let hitung = awal;
  return {
    tambah: () => ++hitung,
    nilai: () => hitung,
  };
}

const c = buatCounter(10);
console.log(c.tambah()); // Output: 11
console.log(c.tambah()); // Output: 12
console.log(c.hitung);   // Output: undefined (terlindungi privat)`,
      tip: 'Setiap panggilan buatCounter() menciptakan closure baru yang terpisah, sehingga dua counter tidak akan saling menimpa nilai.',
    },
    {
      title: 'Promise, async/await, dan Urutan Event Loop',
      body: 'Promise memiliki 3 status: pending, fulfilled, dan rejected. Sintaks async/await membuat kode asinkron terbaca seolah sinkron, namun tetap wajib dibungkus try/catch untuk menangani error jaringan. Di Event Loop, Call Stack dieksekusi dulu, lalu antrean Microtask (Promise.then, await), baru Macrotask (setTimeout, setInterval).',
      codeLabel: 'JavaScript · Fetch Paralel & Urutan Event Loop',
      code: `async function ambilRingkasan(id) {
  try {
    const [profil, nilai] = await Promise.all([
      fetch(\`/api/siswa/\${id}\`).then((r) => r.json()),
      fetch(\`/api/nilai/\${id}\`).then((r) => r.json()),
    ]);
    return { profil, nilai };
  } catch (err) {
    console.error('Gagal memuat data:', err.message);
    return null;
  }
}

console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Output berurutan: 1 -> 4 -> 3 -> 2`,
      tip: 'Jangan lupa mengecek if (!res.ok) throw new Error(...) saat memakai fetch(), karena status HTTP 404 atau 500 tidak otomatis melempar error ke catch.',
    },
  ],
  'js-4': [
    {
      title: 'Seleksi DOM, Ubah Konten Aman & Event Delegation',
      body: 'Gunakan document.querySelector (elemen pertama) dan querySelectorAll (NodeList semua elemen). Saat menampilkan teks dari input pengguna, selalu pakai textContent—bukan innerHTML—untuk mencegah celah XSS. Jika kamu punya banyak item dinamis dalam daftar, pasang satu event listener di elemen induk (event delegation) lalu cek e.target.closest(...).',
      codeLabel: 'JavaScript · Event Delegation Aman',
      code: `const daftar = document.querySelector('#daftar-tugas');

daftar.addEventListener('click', (e) => {
  const tombolHapus = e.target.closest('.btn-hapus');
  if (!tombolHapus) return;

  const item = tombolHapus.closest('li');
  item?.remove();
});

function tambahTugas(judul) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = judul; // aman dari HTML/script injection
  li.appendChild(span);
  daftar.appendChild(li);
}`,
      tip: 'Keuntungan event delegation: hemat memori dan tetap otomatis bekerja untuk elemen <li> baru yang ditambahkan belakangan.',
    },
    {
      title: 'Mengelola Class, Form Submit & preventDefault()',
      body: 'Atur tampilan lewat classList.add, remove, toggle, atau contains agar styling tetap rapi di file CSS. Saat menangani form, pasang listener pada event submit (bukan hanya click pada tombol) dan panggil e.preventDefault() jika kamu memproses form lewat JavaScript agar halaman tidak reload.',
      codeLabel: 'JavaScript · Submit Form dengan FormData',
      code: `const form = document.querySelector('#form-pesan');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  console.log('Terkirim:', data);
  form.reset();
});`,
      tip: 'Object.fromEntries(new FormData(form)) otomatis membaca semua input yang memiliki atribut name menjadi satu objek JavaScript bersih.',
    },
  ],
  'js-5': [
    {
      title: 'Inspeksi & Immutability Objek (keys, entries, spread)',
      body: 'Untuk mengiterasi isi objek biasa, ubah menjadi array memakai Object.keys(obj), Object.values(obj), atau Object.entries(obj). Gunakan spread operator ({ ...obj }) untuk membuat salinan dangkal (shallow copy) sekaligus menimpa properti tertentu tanpa merusak objek asli. Untuk salinan dalam (deep copy) objek bersarang, gunakan structuredClone(obj).',
      codeLabel: 'JavaScript · Shallow vs Deep Copy & Object.entries',
      code: `const konfigurasi = { tema: 'terang', notif: { suara: true } };
const baru = { ...konfigurasi, tema: 'gelap' };
const dalam = structuredClone(konfigurasi);
dalam.notif.suara = false;

console.log(konfigurasi.tema, konfigurasi.notif.suara); // Output: terang true

for (const [kunci, nilai] of Object.entries(baru)) {
  console.log(\`\${kunci}: \${JSON.stringify(nilai)}\`);
}`,
      tip: 'Hati-hati: { ...konfigurasi } hanya menyalin level pertama. Mengubah baru.notif.suara ikut mengubah konfigurasi.notif.suara!',
    },
    {
      title: 'Serialisasi JSON & Penyimpanan Aman di localStorage',
      body: 'JSON.stringify(data, null, 2) mengubah objek menjadi teks JSON terformat rapi, sedangkan JSON.parse(teks) mengembalikannya menjadi objek. Bungkus JSON.parse di dalam try/catch karena data di localStorage bisa rusak atau teredit manual oleh pengguna. Ingat: JSON tidak bisa menyimpan fungsi, undefined, Symbol, atau Date asli (Date berubah menjadi string ISO).',
      codeLabel: 'JavaScript · Helper Baca/Tulis localStorage Aman',
      code: `function bacaStorage(kunci, fallback) {
  try {
    const raw = localStorage.getItem(kunci);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const preferensi = bacaStorage('app_prefs', { tema: 'terang' });
console.log(preferensi.tema); // Output: terang`,
      tip: 'Jangan pernah menyimpan token rahasia sensitif atau password di localStorage karena dapat dibaca oleh skrip mana pun yang berjalan di halaman yang sama.',
    },
  ],
  'js-6': [
    {
      title: 'Scope, Hoisting & Temporal Dead Zone (TDZ)',
      body: 'Function declaration (function halo() {}) di-hoist utuh sehingga bisa dipanggil sebelum baris deklarasinya. Sebaliknya, variabel let dan const tetap berada di Temporal Dead Zone (TDZ) sejak awal blok sampai baris deklarasinya tercapai—mengaksesnya lebih awal akan langsung melempar ReferenceError. Ini membantu menangkap bug urutan kode lebih cepat.',
      codeLabel: 'JavaScript · Perilaku Hoisting & TDZ',
      code: `console.log(sapa('Raka')); // Output: Halo Raka (berhasil karena hoisted)

function sapa(nama) {
  return \`Halo \${nama}\`;
}

// console.log(umur); // ReferenceError: Cannot access 'umur' before initialization
const umur = 21;
console.log(umur);    // Output: 21`,
      tip: 'Untuk kode modern yang konsisten, biasakan selalu mendeklarasikan variabel dan fungsi di atas sebelum dipakai.',
    },
    {
      title: 'Modularitas ES Modules (Named vs Default Export)',
      body: 'ES Modules memecah kode besar menjadi file kecil yang mudah diuji. Satu file dapat memiliki banyak named export (import dengan nama tepat di dalam kurung kurawal) dan maksimal satu default export (import tanpa kurung kurawal dengan nama bebas). Semua modul ES otomatis berjalan dalam strict mode ("use strict").',
      codeLabel: 'JavaScript · utils/format.js & main.js',
      code: `// File: utils/format.js
export const rupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(n);

export default function kapital(teks) {
  return teks.charAt(0).toUpperCase() + teks.slice(1);
}

// File: main.js
import kapital, { rupiah } from './utils/format.js';
console.log(kapital('total'), rupiah(75000));
// Output: Total Rp 75.000,00`,
      tip: 'Pilih named export untuk kumpulan utility dan fungsi agar autocomplete serta rename refactoring di editor jauh lebih akurat.',
    },
  ],
  'js-7': [
    {
      title: 'Kapan Memilih Set dan Map Dibanding Array / Object',
      body: 'Set menyimpan kumpulan nilai unik dengan pencarian has() berkecepatan O(1)—sangat cocok untuk menghapus duplikat dari array ([...new Set(arr)]). Map menyimpan pasangan key-value seperti objek, tetapi mendukung tipe key apa pun (angka, objek, DOM node), menjaga urutan penyisipan, dan memiliki properti .size langsung.',
      codeLabel: 'JavaScript · Deduplikasi Set & Penghitung Map',
      code: `const tags = ['js', 'css', 'js', 'html', 'css'];
const unik = [...new Set(tags)];
console.log(unik); // Output: [ 'js', 'css', 'html' ]

const hitung = new Map();
for (const tag of tags) {
  hitung.set(tag, (hitung.get(tag) ?? 0) + 1);
}
console.log(hitung.get('js'), hitung.size); // Output: 2 3`,
      tip: 'Gunakan objek biasa untuk struktur data statis yang akan dikirim sebagai JSON; gunakan Map saat key bersifat dinamis dan sering ditambah/dihapus.',
    },
    {
      title: 'Error Handling Terstruktur & Custom Error',
      body: 'Gunakan try/catch/finally saat berhadapan dengan kode yang berisiko gagal (parsing JSON, request jaringan, validasi input). Blok finally selalu dieksekusi baik sukses maupun gagal—ideal untuk mematikan indikator loading. Buat subclass Error khusus jika aplikasi perlu membedakan jenis kesalahan (misal validasi vs otorisasi).',
      codeLabel: 'JavaScript · Custom Error & Blok finally',
      code: `class ValidationError extends Error {
  constructor(pesan) {
    super(pesan);
    this.name = 'ValidationError';
  }
}

function validasiUsia(usia) {
  if (usia < 13) throw new ValidationError('Minimal usia 13 tahun.');
  return true;
}

try {
  validasiUsia(10);
} catch (err) {
  if (err instanceof ValidationError) {
    console.warn('Validasi:', err.message); // Output: Validasi: Minimal usia 13 tahun.
  } else {
    throw err;
  }
} finally {
  console.log('Selesai memeriksa usia.');
}`,
      tip: 'Jangan pernah menulis catch (err) {} kosong yang menelan error diam-diam, karena bug akan menjadi sangat sulit dilacak.',
    },
  ],
  'js-8': [
    {
      title: 'Perbedaan Debounce vs Throttle untuk Performa UI',
      body: 'Keduanya membatasi seberapa sering fungsi mahal dijalankan pada event berfrekuensi tinggi (input ketikan, scroll, resize). Debounce menunggu hingga pengguna berhenti beraksi selama X milidetik sebelum memanggil fungsi sekali—ideal untuk kotak pencarian. Throttle memanggil fungsi maksimal satu kali setiap X milidetik selama event masih berlangsung—ideal untuk scroll spy atau resize.',
      codeLabel: 'JavaScript · Implementasi Debounce & Throttle Bersih',
      code: `function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit = 200) {
  let tunggu = false;
  return (...args) => {
    if (tunggu) return;
    fn(...args);
    tunggu = true;
    setTimeout(() => { tunggu = false; }, limit);
  };
}

const cariDebounced = debounce((q) => console.log('Cari:', q), 400);
const scrollThrottled = throttle(() => console.log('Posisi Y:', window.scrollY), 250);`,
      tip: 'Aturan praktis: gunakan debounce untuk input pencarian/autosave, dan throttle untuk event scroll/drag/resize.',
    },
    {
      title: 'Clean Code: Early Return & Fungsi Satu Tanggung Jawab',
      body: 'Kurangi nested if/else berlapis dengan pola guard clause (early return)—tangani kasus tidak valid atau kosong di awal fungsi lalu segera return. Pecah fungsi panjang menjadi helper kecil dengan nama kata kerja yang jelas agar kode mudah dibaca ulang beberapa bulan kemudian.',
      codeLabel: 'JavaScript · Refactor dengan Guard Clause',
      code: `// Lebih rapi: alur utama lurus di level atas
function hitungDiskon(user, total) {
  if (!user || total <= 0) return 0;
  if (!user.isMember) return 0;
  if (total >= 200000) return Math.round(total * 0.15);
  return Math.round(total * 0.05);
}

console.log(hitungDiskon({ isMember: true }, 250000)); // Output: 37500`,
      tip: 'Jika sebuah fungsi membutuhkan komentar panjang untuk menjelaskan bagian-bagiannya, biasanya itu tanda fungsi tersebut perlu dipecah menjadi fungsi kecil yang bernama deskriptif.',
    },
  ],
};
