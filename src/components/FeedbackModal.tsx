import { useState } from 'react';
import { CheckCircle2, Flag, X } from 'lucide-react';
import type { Track } from '../data/types';

interface FeedbackModalProps {
  open: boolean;
  tracks: Track[];
  activeTrackId: string;
  onClose: () => void;
}

const FEEDBACK_KEY = 'goschool_feedback_reports';

export function FeedbackModal({ open, tracks, activeTrackId, onClose }: FeedbackModalProps) {
  const [trackId, setTrackId] = useState(activeTrackId);
  const [category, setCategory] = useState('Typo / Materi');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    try {
      const raw = window.localStorage.getItem(FEEDBACK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.push({
        id: Date.now(),
        trackId,
        category,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      window.localStorage.setItem(FEEDBACK_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
    setSent(true);
    setMessage('');
  };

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
            <Flag className="h-4 w-4 text-rose-500" />
            Lapor Soal / Koreksi Materi
          </div>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              onClose();
            }}
            aria-label="Tutup form laporan"
            className="rounded-xl p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {sent ? (
            <div className="space-y-3 py-4 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <div className="text-sm font-black text-[#1E293B]">Laporan tersimpan!</div>
              <p className="text-xs font-medium text-[#64748B]">
                Terima kasih sudah membantu menjaga kualitas materi GoSchool.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  onClose();
                }}
                className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-black text-white"
              >
                Tutup
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#64748B]">Jalur Bahasa</label>
                <select
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#1E293B]"
                >
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#64748B]">Jenis Laporan</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#1E293B]"
                >
                  <option>Typo / Materi</option>
                  <option>Kunci Jawaban Kuis</option>
                  <option>Bug Tampilan / Fitur</option>
                  <option>Saran Tambahan</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#64748B]">Detail Laporan</label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Contoh: Di bab Array Python, contoh kode baris 3 kurang tanda kurung..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs font-medium text-[#1E293B] outline-none focus:border-teal-500"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-teal-600 py-2.5 text-xs font-black text-white transition hover:bg-teal-700"
              >
                Kirim Laporan
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
