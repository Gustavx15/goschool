import { Sparkles, X } from 'lucide-react';

interface ChangelogModalProps {
  open: boolean;
  onClose: () => void;
}

const RELEASES = [
  {
    version: 'v1.3',
    date: 'Pembaruan Terbaru',
    title: 'Hub Lab, Dev Tools & Penguat Belajar',
    items: [
      'Tab Lab baru dengan sub-menu Latihan, Dev Tools, dan Konsep (lazy-load agar tetap ringan).',
      'Code Scramble, Daily Prompt harian, Tes Penempatan, Visualizer Algoritma, dan SQL Playground in-browser.',
      'Perbandingan Sintaks antar bahasa & Referensi Big-O interaktif.',
      'Dev Tools bawaan: JSON Formatter, RegEx Tester, Color Contrast Checker, dan Flexbox/Grid Playground.',
      'Glosarium 32 istilah coding & tombol Cetak/PDF di tab Referensi.',
      'Spaced Repetition (SRS) di Flashcard, Analisis Topik Terlemah, Ekspor/Impor JSON, Share Card PNG, dan Lapor Soal.',
    ],
  },
  {
    version: 'v1.2',
    date: 'Rilis Sebelumnya',
    title: 'Alat Latihan Aktif & Heatmap',
    items: [
      'Latihan Ketik Kode (WPM & akurasi) dengan cuplikan asli dari 28 jalur.',
      'Kuis Time Attack 60 detik dengan rekor terbaik lokal & combo.',
      'Heatmap Aktivitas 16 minggu bergaya GitHub di halaman Profil.',
      'Bookmark sintaks di Cheatsheet dengan filter Tersimpan.',
      'Widget Mode Fokus / Pomodoro (25/5/15 menit) berhadiah +10 XP per sesi.',
    ],
  },
  {
    version: 'v1.1',
    date: 'Rilis Awal',
    title: 'Cloud Sync & Web Playground',
    items: [
      'Web Playground HTML/CSS/JS aman di browser dengan tombol Salin, Console, dan mode gelap preview.',
      'Pembahasan soal yang salah langsung di layar akhir kuis.',
      'Verifikasi sertifikat online via Supabase & auto-sync progres.',
      'Roadmap Singkat Pemula di halaman Beranda.',
    ],
  },
];

export function ChangelogModal({ open, onClose }: ChangelogModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
            <Sparkles className="h-4 w-4 text-teal-600" />
            Yang Baru di GoSchool
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup changelog"
            className="rounded-xl p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-5">
          {RELEASES.map((rel) => (
            <div key={rel.version} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-2.5 py-0.5 text-[11px] font-black text-white">
                  {rel.version}
                </span>
                <span className="text-[11px] font-bold text-[#64748B]">{rel.date}</span>
              </div>
              <h3 className="mt-2 text-sm font-black text-[#1E293B]">{rel.title}</h3>
              <ul className="mt-2 space-y-1.5 text-xs font-medium text-[#475569]">
                {rel.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
