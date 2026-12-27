import { Keyboard, X } from 'lucide-react';

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: ['Ctrl', 'K'], desc: 'Buka pencarian cepat lintas 28 jalur & cheatsheet' },
  { keys: ['?'], desc: 'Tampilkan atau tutup daftar pintasan keyboard ini' },
  { keys: ['Esc'], desc: 'Tutup modal atau dialog yang sedang aktif' },
  { keys: ['Ctrl', 'Enter'], desc: 'Jalankan kode di Web Playground HTML / CSS / JS' },
  { keys: ['Space'], desc: 'Balik kartu saat membuka Flashcard' },
  { keys: ['←', '→'], desc: 'Pindah kartu sebelumnya / berikutnya di Flashcard' },
  { keys: ['Tab'], desc: 'Sisipkan 2 spasi saat latihan Ketik Kode' },
];

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
            <Keyboard className="h-4 w-4 text-teal-600" />
            Pintasan Keyboard
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pintasan keyboard"
            className="rounded-xl p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0] px-5 py-2">
          {SHORTCUTS.map((s) => (
            <div key={s.desc} className="flex items-center justify-between gap-4 py-3">
              <span className="text-xs font-semibold text-[#475569]">{s.desc}</span>
              <div className="flex shrink-0 items-center gap-1">
                {s.keys.map((k) => (
                  <kbd
                    key={k}
                    className="rounded-lg border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 shadow-sm"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
