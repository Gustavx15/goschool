import type { LessonCard } from './types';

/**
 * Panduan "Mulai dari 0 Banget" (Zero-to-Hero) — Paket C:
 * TypeScript, React, Next.js, Tailwind CSS, Vue.js, Laravel, Node.js, dan Ruby.
 * Ditaruh di PALING AWAL pelajaran pertama tiap bahasa/framework agar pemula total bisa langsung paham.
 */
export const ZERO_START_C: Record<string, LessonCard[]> = {
  // =========================================================================
  // TypeScript — Mulai dari Nol (ts-1)
  // =========================================================================
  'ts-1': [
    {
      title: '0.1 · Apa Itu TypeScript? (Analogi Label Kotak Penyimpanan)',
      body: 'Di JavaScript biasa, sebuah kotak (variabel) boleh diisi angka lalu tiba-tiba diganti teks tanpa ada yang menegur—baru ketahuan error saat aplikasi sudah dipakai pengunjung. TypeScript adalah JavaScript yang diberi "label aturan tipe" sejak awal. Jika kotak diberi label angka, editor langsung memberi garis merah saat kamu tidak sengaja mengisinya teks.',
      tip: 'Browser tidak mengerti file .ts secara langsung. TypeScript selalu dicek dulu lalu diubah otomatis menjadi file JavaScript (.js) biasa saat dijalankan atau di-build.',
    },
    {
      title: '0.2 · Cara Menjalankan File TypeScript Pertamamu',
      body: 'Buat folder latihan baru, buka terminal di dalamnya, lalu jalankan perintah "npm install -D typescript" dan "npx tsc --init". Buat file halo.ts, ketik kode di bawah, lalu jalankan "npx tsc halo.ts" (menghasilkan halo.js) dan "node halo.js" untuk melihat hasilnya.',
      codeLabel: 'TypeScript · halo.ts',
      code: `const nama: string = "Dina";
const umur: number = 20;
const aktif: boolean = true;

console.log(\`Halo \${nama}, umur \${umur}, aktif: \${aktif}\`);`,
      tip: 'Jika memakai editor VS Code, garis merah error TypeScript akan muncul bahkan sebelum kamu menjalankan program—jadi salah ketik bisa diperbaiki lebih cepat.',
    },
    {
      title: '0.3 · Arti Setiap Simbol & Kata Dasar TypeScript',
      body: 'Titik dua setelah nama variabel (: string, : number, : boolean) berarti "wajib bertipe ini". Tanda panah pada fungsi (->) di sini ditulis dengan (: tipe) setelah tanda kurung parameter untuk mengatur tipe hasil kembalian. Kata interface dipakai seperti formulir cetakan untuk menjelaskan isi sebuah objek.',
      codeLabel: 'TypeScript · Bedah Tipe Objek & Fungsi',
      code: `interface Siswa {
  nama: string;      // wajib berupa teks
  nilai: number;     // wajib berupa angka
}

function sapa(s: Siswa): string {
  return \`Halo \${s.nama}, nilaimu \${s.nilai}\`;
}

console.log(sapa({ nama: "Raka", nilai: 90 }));`,
      tip: 'Hindari memakai tipe "any" di mana-mana karena "any" mematikan pemeriksaan TypeScript sehingga kamu kehilangan manfaat utamanya.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di TypeScript',
      body: 'Tiga pesan merah yang paling sering muncul: (1) "Type \'string\' is not assignable to type \'number\'" -> kamu memasukkan teks ke variabel yang berlabel angka. (2) "Property \'x\' does not exist on type ..." -> nama properti objek salah ketik atau belum didaftarkan di interface. (3) "Parameter \'x\' implicitly has an \'any\' type" -> tambahkan label tipe pada parameter fungsi.',
      codeLabel: 'TypeScript · Salah Tipe vs Benar',
      code: `// SALAH: kotak berlabel angka diisi teks
// const skor: number = "100";

// BENAR: isi sesuai label tipenya
const skor: number = 100;`,
      tip: 'Jangan takut dengan pesan error TypeScript yang panjang. Baca baris paling bawah dulu—biasanya inti masalahnya tertulis di sana.',
    },
  ],

  // =========================================================================
  // React — Mulai dari Nol (re-1)
  // =========================================================================
  're-1': [
    {
      title: '0.1 · Apa Itu React? (Analogi Balok Lego UI)',
      body: 'Jika membangun website besar hanya dengan HTML biasa, kamu harus menyalin-tempel kode tombol, kartu produk, dan navbar di banyak tempat. React mengajakmu memecah tampilan menjadi potongan kecil yang bisa dipakai ulang bernama "Komponen"—seperti balok Lego (Navbar, KartuProduk, Tombol). Ubah satu balok, semua halaman yang memakainya ikut berubah.',
      tip: 'React adalah pustaka JavaScript untuk membuat antarmuka (UI). Saat data di dalamnya berubah, React otomatis memperbarui bagian layar yang berubah saja tanpa me-reload halaman.',
    },
    {
      title: '0.2 · Cara Membuat Proyek React Pertamamu',
      body: 'Pastikan Node.js sudah terpasang. Buka terminal lalu ketik "npm create vite@latest belajar-react -- --template react", masuk folder dengan "cd belajar-react", jalankan "npm install", lalu "npm run dev". Buka alamat lokal yang muncul di terminal untuk melihat tampilan React pertamamu.',
      codeLabel: 'React · App.jsx Pertamamu',
      code: `function App() {
  const nama = "Budi";
  return (
    <div>
      <h1>Halo, {nama}!</h1>
      <p>Ini komponen React pertamaku.</p>
    </div>
  );
}

export default App;`,
      tip: 'Di React, satu file komponen bisa langsung menggabungkan logika JavaScript dan tampilan mirip HTML yang disebut JSX.',
    },
    {
      title: '0.3 · Arti Setiap Simbol Dasar di React (JSX)',
      body: 'Nama fungsi komponen WAJIB diawali huruf besar (App, KartuSiswa) agar React bisa membedakannya dari tag HTML biasa (div, p). Kurung kurawal {nama} artinya "keluar sebentar ke dunia JavaScript untuk menampilkan isi variabel". Atribut CSS ditulis className (bukan class), dan setiap komponen harus mengembalikan satu elemen pembungkus teratas (bisa <>...</>).',
      codeLabel: 'React · State & Tombol Interaktif',
      code: `import { useState } from "react";

export default function Penghitung() {
  const [angka, setAngka] = useState(0); // memori sementara

  return (
    <button onClick={() => setAngka(angka + 1)}>
      Diklik {angka} kali
    </button>
  );
}`,
      tip: 'Gunakan useState jika ingin angka atau teks di layar ikut berubah saat tombol diklik. Variabel biasa tidak akan memicu tampilan diperbarui.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di React',
      body: 'Tiga jebakan klasik pemula: (1) "Adjacent JSX elements must be wrapped" -> dua tag berdampingan tanpa pembungkus; bungkus dengan <> ... </> atau <div> ... </div>. (2) "Too many re-renders" -> biasanya menulis onClick={setAngka(1)} tanpa panah; seharusnya onClick={() => setAngka(1)}. (3) Komponen tidak muncul di layar -> lupa huruf besar di awal nama fungsi atau lupa menulis "export default".',
      codeLabel: 'React · Salah onClick vs Benar',
      code: `// SALAH: langsung memanggil fungsi saat halaman dibuka
// <button onClick={setAngka(angka + 1)}>Tambah</button>

// BENAR: bungkus dengan arrow function () =>
<button onClick={() => setAngka(angka + 1)}>Tambah</button>`,
      tip: 'Pesan warning kuning soal "Each child in a list should have a unique key prop" artinya setiap elemen hasil .map() wajib diberi atribut key={item.id}.',
    },
  ],

  // =========================================================================
  // Next.js — Mulai dari Nol (nx-1)
  // =========================================================================
  'nx-1': [
    {
      title: '0.1 · Apa Itu Next.js? (Analogi Rumah Siap Huni Berbasis React)',
      body: 'React itu ibarat bahan bangunan UI yang sangat bagus, tapi kamu masih harus memasang sendiri navigasi halaman (routing), optimasi gambar, dan urusan server. Next.js adalah kerangka kerja (framework) lengkap di atas React: cukup buat folder dan file page.tsx, halaman website otomatis punya alamat URL sendiri, cepat dimuat, dan ramah SEO Google.',
      tip: 'GoSchool juga bisa dipadukan dengan Next.js untuk proyek skala penuh yang butuh halaman server, API route (/api/produk), dan rendering cepat.',
    },
    {
      title: '0.2 · Cara Membuat Proyek Next.js Pertamamu',
      body: 'Buka terminal lalu jalankan "npx create-next-app@latest belajar-next". Pilih opsi default (TypeScript: Yes, Tailwind CSS: Yes, App Router: Yes). Masuk ke folder dengan "cd belajar-next" lalu jalankan "npm run dev" dan buka alamat lokal port 3000 di browser.',
      codeLabel: 'Next.js · app/page.tsx',
      code: `export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Halo dari Next.js!</h1>
      <p>File ini otomatis menjadi halaman utama (/).</p>
    </main>
  );
}`,
      tip: 'Di App Router, nama file wajib tepat "page.tsx" (huruf kecil semua). Folder "app/tentang/page.tsx" otomatis menjadi alamat "/tentang".',
    },
    {
      title: '0.3 · Arti File Khusus & Server vs Client Component',
      body: 'Next.js mengenal beberapa nama file sakti di dalam folder app/: page.tsx (isi halaman), layout.tsx (bingkai yang dipakai bersama seperti navbar/footer), loading.tsx (tampilan saat memuat), dan error.tsx (saat terjadi kesalahan). Secara bawaan semua komponen berjalan di server (Server Component). Jika butuh useState atau onClick, taruh baris \'use client\'; di baris PALING ATAS file.',
      codeLabel: 'Next.js · Komponen Interaktif dengan \'use client\'',
      code: `'use client';

import { useState } from 'react';

export default function TombolSuka() {
  const [suka, setSuka] = useState(0);
  return <button onClick={() => setSuka(suka + 1)}>Suka ({suka})</button>;
}`,
      tip: 'Pakai tag <Link href="/tentang"> dari "next/link" untuk berpindah halaman internal supaya transisi terasa instan tanpa memuat ulang seluruh browser.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Next.js',
      body: 'Error paling umum: (1) "You\'re importing a component that needs useState" -> tambahkan \'use client\'; di baris pertama file komponen tersebut. (2) "404 This page could not be found" -> cek nama file, pastikan "page.tsx" berada di dalam folder sesuai URL. (3) "Hydration failed" -> isi HTML yang dibuat server berbeda dengan browser (misalnya memanggil Math.random() atau Date.now() langsung di dalam JSX).',
      codeLabel: 'Next.js · Salah Posisi \'use client\' vs Benar',
      code: `// SALAH: import di atas 'use client'
// import { useState } from 'react';
// 'use client';

// BENAR: 'use client' WAJIB di baris 1 paling atas
'use client';
import { useState } from 'react';`,
      tip: 'Jangan taruh \'use client\' di seluruh halaman bila hanya satu tombol kecil yang interaktif—pisahkan tombolnya jadi file komponen kecil.',
    },
  ],

  // =========================================================================
  // Tailwind CSS — Mulai dari Nol (tw-1)
  // =========================================================================
  'tw-1': [
    {
      title: '0.1 · Apa Itu Tailwind CSS? (Analogi Bumbu Siap Pakai)',
      body: 'Di CSS biasa, untuk memberi warna tombol kamu harus membuka file style.css, mengarang nama class seperti .tombol-biru-utama, lalu bolak-balik antara file HTML dan CSS. Tailwind CSS memberi ribuan "class bumbu kecil" langsung di dalam HTML (utility-first): bg-blue-600 untuk latar biru, text-white untuk teks putih, p-4 untuk ruang dalam.',
      tip: 'Tailwind tidak membuat kodemu lebih lambat: saat di-build, Tailwind otomatis membuang semua class yang tidak kamu pakai sehingga file CSS akhirnya sangat kecil.',
    },
    {
      title: '0.2 · Cara Mencoba Tailwind CSS Pertamamu',
      body: 'Tailwind paling nyaman dipakai di dalam proyek Vite/React/Next.js yang sudah terpasang paket tailwindcss. Kamu cukup menuliskan daftar nama class langsung di atribut class (HTML) atau className (React/Next.js) dipisahkan spasi—perubahan langsung terlihat di browser.',
      codeLabel: 'Tailwind CSS · Tombol & Kartu Pertamamu',
      code: `<div class="max-w-sm rounded-xl bg-white p-6 shadow-md">
  <h2 class="text-lg font-bold text-slate-900">Halo Tailwind!</h2>
  <p class="mt-2 text-sm text-slate-600">
    Tanpa menulis satu baris pun di file .css terpisah.
  </p>
  <button class="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
    Coba Klik
  </button>
</div>`,
      tip: 'Satu unit angka di Tailwind (seperti p-4 atau mt-2) kelipatan 4 piksel: p-1 = 4px, p-2 = 8px, p-4 = 16px, p-6 = 24px.',
    },
    {
      title: '0.3 · Arti Prefiks Populer & Responsif Mobile-First',
      body: 'Baca class Tailwind seperti rumus "tujuan-nilai": bg- (latar), text- (ukuran/warna huruf), p- (padding/ruang dalam), m- (margin/jarak luar), rounded- (sudut membulat), flex (susunan sejajar). Awalan seperti hover: aktif saat disentuh kursor, dan awalan md: / lg: aktif di layar tablet atau laptop (default tanpa awalan berlaku untuk layar HP).',
      codeLabel: 'Tailwind CSS · Responsif HP -> Laptop',
      code: `<!-- 1 kolom di HP, 2 kolom di tablet (md), 3 kolom di laptop (lg) -->
<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <div class="rounded bg-emerald-100 p-4">Kotak 1</div>
  <div class="rounded bg-emerald-100 p-4">Kotak 2</div>
  <div class="rounded bg-emerald-100 p-4">Kotak 3</div>
</div>`,
      tip: 'Pasang ekstensi "Tailwind CSS IntelliSense" di VS Code agar muncul saran otomatis lengkap dengan kotak preview warna dan nilai piksel.',
    },
    {
      title: '0.4 · 3 Kesalahan Pertama Pemula di Tailwind CSS',
      body: 'Tiga penyebab umum kenapa gaya Tailwind terasa "tidak jalan": (1) Salah ketik nama class (misal text-bold padahal yang benar font-bold, atau bg-grey-500 padahal Tailwind pakai ejaan Amerika gray: bg-gray-500). (2) Menyusun nama class dinamis terpotong seperti `bg-${warna}-500`—Tailwind tidak bisa mendeteksinya saat build. (3) Lupa menambahkan @import "tailwindcss"; (v4) atau direktif @tailwind di file CSS utama.',
      codeLabel: 'Tailwind CSS · Salah Dinamis vs Benar',
      code: `// SALAH: string class dipotong dinamis
// const cls = \`bg-\${warna}-500\`;

// BENAR: tulis nama class secara utuh di dalam objek
const WARNA = {
  merah: 'bg-red-500',
  biru: 'bg-blue-500',
};`,
      tip: 'Selalu cek apakah class yang kamu tulis benar-benar muncul di dropdown autocomplete editor. Kalau tidak muncul, besar kemungkinan salah eja.',
    },
  ],

  // =========================================================================
  // Vue.js — Mulai dari Nol (vue-1)
  // =========================================================================
  'vue-1': [
    {
      title: '0.1 · Apa Itu Vue.js? (Analogi Kartu Menu Restoran yang Terpisah Rapi)',
      body: 'Vue.js adalah framework JavaScript yang ramah pemula untuk membuat antarmuka website interaktif. Keunggulannya adalah satu file komponen (.vue) dibagi menjadi 3 bagian yang sangat rapi dan mudah dibaca: <script setup> untuk logika, <template> untuk HTML tampilan, dan <style scoped> untuk CSS yang tidak akan bocor ke komponen lain.',
      tip: 'Jika kamu sudah paham HTML, CSS, dan sedikit JavaScript, kurva belajar Vue.js terasa sangat mulus karena template-nya mirip sekali dengan HTML biasa.',
    },
    {
      title: '0.2 · Cara Membuat Proyek Vue.js Pertamamu',
      body: 'Buka terminal lalu jalankan "npm create vue@latest belajar-vue". Pilih opsi minimal (Enter untuk default), lalu masuk folder dengan "cd belajar-vue", jalankan "npm install", dan "npm run dev". Buka file src/App.vue lalu coba ubah teksnya dan simpan.',
      codeLabel: 'Vue.js · HaloVue.vue',
      code: `<script setup>
import { ref } from 'vue'
const hitung = ref(0)
</script>

<template>
  <button @click="hitung++">
    Tombol diklik {{ hitung }} kali
  </button>
</template>

<style scoped>
button { padding: 8px 16px; border-radius: 8px; }
</style>`,
      tip: 'Atribut "scoped" pada <style> memastikan CSS yang kamu tulis hanya berlaku di file komponen ini saja, tidak merusak tampilan file lain.',
    },
    {
      title: '0.3 · Arti Simbol & Direktif Sakti di Vue.js',
      body: 'Kurung kurawal ganda {{ variabel }} dipakai untuk mencetak teks ke HTML. Simbol @ (singkatan v-on:) mendengarkan aksi seperti @click. Simbol : (singkatan v-bind:) menghubungkan atribut HTML ke data JavaScript seperti :src="foto". Direktif v-if menampilkan/menyembunyikan elemen, v-for mengulang daftar, dan v-model menghubungkan input form secara dua arah.',
      codeLabel: 'Vue.js · Input Dua Arah (v-model)',
      code: `<script setup>
import { ref } from 'vue'
const nama = ref('Sari')
</script>

<template>
  <input v-model="nama" placeholder="Ketik namamu" />
  <p>Halo, {{ nama }}!</p>
</template>`,
      tip: 'Di dalam <script setup>, isi ref harus diakses lewat nama.value (contoh: hitung.value++). Namun di dalam <template>, Vue otomatis membukanya jadi cukup {{ hitung }}.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Vue.js',
      body: 'Kesalahan yang sering terjadi: (1) Angka tidak mau berubah di layar -> lupa membungkus variabel dengan ref(...) di <script setup>. (2) Mengubah ref di dalam JavaScript dengan hitung++ alih-alih hitung.value++. (3) Memakai tanda : terlalu sering (contoh :class="btn-merah")—kalau ada tanda :, Vue mengira btn-merah adalah nama variabel JavaScript, bukan teks.',
      codeLabel: 'Vue.js · Salah ref vs Benar',
      code: `<script setup>
import { ref } from 'vue'
const skor = ref(0)

// SALAH: skor = skor + 1 (menimpa objek ref)
// BENAR: ubah properti .value-nya
function tambah() { skor.value += 1 }
</script>`,
      tip: 'Saat melakukan perulangan v-for="item in daftar", selalu pasangkan dengan :key="item.id" supaya Vue tidak bingung saat urutan data berubah.',
    },
  ],

  // =========================================================================
  // Laravel — Mulai dari Nol (lv-1)
  // =========================================================================
  'lv-1': [
    {
      title: '0.1 · Apa Itu Laravel? (Analogi Restoran Profesional dengan Sistem MVC)',
      body: 'Membuat backend website hanya dengan PHP mentah lama-lama berantakan karena kode HTML, logika, dan SQL tercampur dalam satu file. Laravel adalah framework PHP yang menata proyek dengan sistem MVC: Model (mengurus database), View (Blade HTML tampilan), dan Controller (mengatur alur logika). Fitur login, keamanan, dan migrasi tabel sudah tersedia siap pakai.',
      tip: 'Laravel menggunakan tool bernama Composer untuk mengunduh paket PHP dan perintah terminal sakti bernama "php artisan".',
    },
    {
      title: '0.2 · Cara Menjalankan Proyek Laravel Pertamamu',
      body: 'Pastikan PHP dan Composer sudah terpasang (di Windows bisa memakai Laragon agar sangat mudah). Buka terminal lalu jalankan "composer create-project laravel/laravel belajar-laravel". Masuk folder "cd belajar-laravel" lalu jalankan "php artisan serve" untuk menyalakan server lokal.',
      codeLabel: 'Laravel · routes/web.php',
      code: `<?php
use Illuminate\\Support\\Facades\\Route;

Route::get('/halo', function () {
    return 'Halo dari Laravel!';
});`,
      tip: 'Saat membuka alamat lokal diikuti "/halo", Laravel akan menjalankan kode di dalam rute tersebut dan menampilkan teksnya di browser.',
    },
    {
      title: '0.3 · Arti Alur Route -> Controller -> Blade View',
      body: 'Setiap pengunjung membuka URL, Laravel membaca peta alamat di routes/web.php. Rute itu memanggil sebuah fungsi di dalam Controller (app/Http/Controllers/). Controller meminta data ke Model (app/Models/), lalu mengirimkannya ke file tampilan Blade (resources/views/nama.blade.php). Di Blade, {{ $nama }} dipakai untuk mencetak teks dengan aman dari serangan XSS.',
      codeLabel: 'Laravel · Blade View (halo.blade.php)',
      code: `<h1>Halo, {{ $nama }}!</h1>

@if ($nilai >= 80)
  <p>Status: Lulus dengan baik</p>
@else
  <p>Status: Yuk belajar lagi</p>
@endif`,
      tip: 'Perintah cepat pemula: "php artisan make:controller SiswaController" untuk membuat Controller baru, dan "php artisan migrate" untuk membuat tabel database otomatis.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Laravel',
      body: 'Tiga layar merah paling populer: (1) "404 Not Found" -> rute URL belum didaftarkan di routes/web.php atau salah ketik metode get/post. (2) "Undefined variable $nama" -> file Blade meminta $nama tapi Controller lupa mengirimnya lewat view(\'halo\', [\'nama\' => \'Dina\']). (3) "SQLSTATE table not found" -> database belum dihubungkan di file .env atau kamu lupa menjalankan "php artisan migrate".',
      codeLabel: 'Laravel · Salah Mengirim Data vs Benar',
      code: `// SALAH: view dipanggil tanpa variabel yang dibutuhkan Blade
// return view('halo');

// BENAR: kirim array asosiatif sesuai nama variabel di Blade
return view('halo', ['nama' => 'Dina', 'nilai' => 88]);`,
      tip: 'Saat menerima data dari <form method="POST">, jangan lupa menaruh @csrf di dalam form tersebut—kalau lupa, Laravel menolak kiriman dengan error "419 Page Expired".',
    },
  ],

  // =========================================================================
  // Node.js — Mulai dari Nol (nj-1)
  // =========================================================================
  'nj-1': [
    {
      title: '0.1 · Apa Itu Node.js? (Analogi JavaScript Keluar dari Browser)',
      body: 'Dulu JavaScript hanya bisa hidup di dalam browser (Chrome/Firefox). Node.js adalah mesin (runtime) yang membuat JavaScript bisa dijalankan langsung di komputer atau server—seperti Python atau PHP. Dengan Node.js, kamu bisa membaca file di laptop, membuat server REST API, sampai menjalankan perintah npm untuk Vite, React, dan Next.js.',
      tip: 'Keuntungan besar Node.js: satu bahasa (JavaScript) bisa dipakai untuk frontend (tampilan) sekaligus backend (server & API).',
    },
    {
      title: '0.2 · Cara Menjalankan Kode Node.js Pertamamu',
      body: 'Pasang Node.js versi LTS (Long Term Support). Pastikan berhasil dengan mengetik "node -v" di terminal. Buat file server.js, tulis kode di bawah, lalu jalankan dengan perintah "node server.js".',
      codeLabel: 'Node.js · halo.js',
      code: `console.log("Halo dari Node.js!");
console.log("Versi Node:", process.version);
console.log("Hasil 5 + 7 =", 5 + 7);`,
      tip: 'Di Node.js tidak ada jendela browser, jadi perintah seperti alert() atau document.getElementById() tidak tersedia dan akan error.',
    },
    {
      title: '0.3 · Arti Modul (import/require), npm, dan package.json',
      body: 'Node.js punya modul bawaan seperti "fs" (mengurus file) dan "path" (mengatur alamat folder). Untuk mengambil paket buatan orang lain (seperti Express untuk server API), kamu menggunakan "npm install nama-paket". Semua daftar paket yang dipasang otomatis dicatat rapi di file package.json.',
      codeLabel: 'Node.js · Membaca File Teks (ESM)',
      code: `import fs from 'node:fs';

// Menulis file baru lalu membacanya kembali
fs.writeFileSync('catatan.txt', 'Belajar Node.js itu seru!');
const isi = fs.readFileSync('catatan.txt', 'utf8');
console.log(isi);`,
      tip: 'Jika proyek memakai "import" (ES Module), pastikan di package.json tertulis "type": "module". Kalau tidak, Node.js memakai gaya lama require(...).',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Node.js',
      body: 'Tiga error paling sering muncul: (1) "Cannot find module \'express\'" -> paket belum dipasang dengan "npm install express" atau salah ketik nama paket. (2) "EADDRINUSE: address already in use" -> server lamamu masih menyala di port yang sama; matikan terminal lama dengan Ctrl + C lalu jalankan lagi. (3) "ReferenceError: document is not defined" -> kamu mencoba menjalankan kode HTML/DOM browser di dalam Node.js.',
      codeLabel: 'Node.js · Cek Port Aman dengan Env',
      code: `// Jika PORT sibuk atau ditentukan hosting, gunakan fallback 3000
const PORT = process.env.PORT || 3000;
console.log(\`Server siap berjalan di port \${PORT}\`);`,
      tip: 'Biasakan menekan Ctrl + C di terminal setiap selesai mencoba server lokal agar tidak menumpuk di latar belakang.',
    },
  ],

  // =========================================================================
  // Ruby — Mulai dari Nol (rb-1)
  // =========================================================================
  'rb-1': [
    {
      title: '0.1 · Apa Itu Ruby? (Analogi Menulis Kode Seperti Kalimat Manusia)',
      body: 'Ruby diciptakan dengan satu filosofi unik: "membuat programmer bahagia". Kodenya dirancang sealami mungkin seperti membaca kalimat Bahasa Inggris sederhana tanpa banyak tanda kurung kurawal atau titik koma yang melelahkan. Ruby sangat terkenal karena framework webnya, Ruby on Rails.',
      tip: 'Di Ruby, hampir segala sesuatu—bahkan angka seperti 5 atau teks "halo"—adalah objek yang punya kemampuan bawaan (contoh: 5.times atau "halo".upcase).',
    },
    {
      title: '0.2 · Cara Menjalankan Kode Ruby Pertamamu',
      body: 'Setelah memasang Ruby (di Windows lewat RubyInstaller, di macOS/Linux sudah sering tersedia), cek dengan "ruby -v" di terminal. Buat file halo.rb, ketik kode di bawah, lalu jalankan dengan "ruby halo.rb". Kamu juga bisa mengetik "irb" di terminal untuk mencoba baris Ruby satu per satu secara langsung.',
      codeLabel: 'Ruby · halo.rb',
      code: `nama = "Raka"
puts "Halo, #{nama}!"
puts "Panjang nama: #{nama.length} huruf"

3.times do
  puts "Semangat belajar Ruby!"
end`,
      tip: 'Perintah puts mencetak teks lalu otomatis pindah baris baru. Tanda # di awal baris adalah komentar (catatan untuk manusia).',
    },
    {
      title: '0.3 · Arti Simbol & Aturan Dasar di Ruby',
      body: 'Di Ruby tidak wajib titik koma (;) dan tidak memakai kurung kurawal { } untuk membatasi blok if atau def—cukup ditutup dengan kata "end". Untuk menyelipkan variabel di dalam teks, pakai kutip ganda "..." dengan format #{variabel} (kutip tunggal \'...\' tidak memproses interpolasi). Tanda titik dua di depan kata (:nama) disebut Symbol, sering dipakai sebagai kunci ringan di Hash.',
      codeLabel: 'Ruby · Fungsi (def) & Kondisi (if)',
      code: `def sapa(nama)
  if nama.empty?
    "Halo, tamu!"
  else
    "Halo, #{nama}!"
  end
end

puts sapa("Dina")`,
      tip: 'Ruby otomatis mengembalikan nilai dari baris terakhir sebuah fungsi—jadi kata "return" sering tidak perlu ditulis.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Ruby',
      body: 'Tiga pesan error yang paling sering ditemui: (1) "syntax error, unexpected end-of-input" -> kamu lupa menulis kata "end" penutup untuk blok if, def, atau do. (2) "undefined local variable or method" -> salah ketik nama variabel/fungsi, atau menulis variabel sebelum diberi nilai. (3) "no implicit conversion of Integer into String" -> mencoba menggabung teks + angka secara langsung; ubah angkanya jadi teks dengan .to_s atau pakai "#{angka}".',
      codeLabel: 'Ruby · Salah Gabung Teks & Angka vs Benar',
      code: `umur = 20
# SALAH: puts "Umur: " + umur
# BENAR: pakai interpolasi #{...} atau .to_s
puts "Umur: #{umur}"
puts "Umur: " + umur.to_s`,
      tip: 'Jika teks "#{nama}" tercetak apa adanya tanpa diganti nilainya, cek tanda kutipnya: pasti kamu memakai kutip tunggal (\') bukan kutip ganda (").',
    },
  ],
};
