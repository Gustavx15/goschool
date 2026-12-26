# GoSchool

Platform belajar bahasa pemrograman & teknologi modern **100% lokal / offline (PWA)** yang menggabungkan dokumentasi lengkap ala **W3Schools** dengan gamifikasi interaktif ala **Duolingo**.

## Fitur Utama

- **24 Jalur Bahasa & Teknologi (184 Modul, 562 Soal Kuis)** — tersusun rapi dari **Pemula → Menengah → Mahir**:
  Python, JavaScript, TypeScript, Java, C, C++, C#, Go, Rust, SQL, HTML, CSS, Tailwind CSS, React, Next.js, Node.js, PHP, Laravel, Kotlin, Swift, Dart, Flutter, Git & GitHub, dan Docker.
- **Logo & Desain Modern + Dark Mode Penuh** — emblem SVG gradasi topi toga & kurung kode, container lega `max-w-[1440px]`, mode terang/gelap merata sampai ke seluruh badge & banner kuis.
- **Mode Materi Lengkap (`DocsReader`)** — filter bab cepat, syntax highlighting offline (HTML, CSS, JS/TS, Python, SQL, Git, Docker), bookmark, catatan pribadi per bab, sub-checklist proyek mini + starter template, dan tracking otomatis Latihan Cepat.
- **Live Playground & SQL Sandbox Offline** — editor langsung untuk **HTML, CSS, JavaScript**, serta **Sandbox SQL** dengan tabel dummy `siswa` & `produk`.
- **Mode Peta Belajar, Ujian Akhir & Flashcard** — peta progres bertingkat, **Ujian Akhir Jalur (10 Soal Acak / Boss Quiz)**, **Mode Ketik** untuk soal *Lengkapi Kode*, shortcut keyboard (`1–4` & `Enter`), dan **Flashcard Dek** interaktif.
- **Referensi Cepat (Cheatsheet)** — tab khusus berisi sintaks inti dari 12 bahasa & teknologi dengan tombol salin cepat.
- **Ulasan Kesalahan Akurat** — mencatat soal keliru dari Kuis maupun Latihan Cepat, lengkap dengan label bahasa asal soal.
- **Gamifikasi, Profil Lokal & Sertifikat** — 16 Lencana, Toast notifikasi XP/lencana/level-up, Target Harian (30/60/100 XP), **Streak Freeze**, **Heatmap Aktivitas 28 Hari**, **Sertifikat Lokal (Cetak/PDF & SVG)**, dan backup **Ekspor/Impor JSON**.
- **Pencarian Global (`Ctrl+K`) & URL Hash Routing** — navigasi panah/Enter di pencarian, serta dukungan tombol Back/Forward browser.
- **PWA Offline & ErrorBoundary** — dilengkapi `manifest.json`, service worker `sw.js`, dan pelindung error runtime.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```

## Teknologi

- React 19 + TypeScript + Vite (`manualChunks`)
- Tailwind CSS v4
- Lucide Icons
- LocalStorage Persistence + PWA Service Worker
