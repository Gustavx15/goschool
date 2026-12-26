import { useEffect } from 'react';
import { ShieldCheck, Sparkles, X } from 'lucide-react';
import { GoSchoolLogo } from './GoSchoolLogo';

interface AboutPrivacyModalProps {
 open: boolean;
 onClose: () => void;
}

export function AboutPrivacyModal({ open, onClose }: AboutPrivacyModalProps) {
 useEffect(() => {
 if (!open) return;
 const onKey = (e: KeyboardEvent) => {
 if (e.key === 'Escape') onClose();
 };
 window.addEventListener('keydown', onKey);
 return () => window.removeEventListener('keydown', onKey);
 }, [open, onClose]);

 if (!open) return null;

 return (
 <div
 className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
 onClick={onClose}
 >
 <div
 role="dialog"
 aria-modal="true"
 aria-label="Tentang GoSchool & Kebijakan Privasi"
 className="animate-pop max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8"
 onClick={(e) => e.stopPropagation()}
 >
 <div className="mb-5 flex items-center justify-between gap-3">
 <div className="flex items-center gap-3">
 <GoSchoolLogo size={40} />
 <div>
 <h2 className="text-xl font-black text-[#1E293B]">
 Tentang GoSchool & Kebijakan Privasi
 </h2>
 <p className="text-xs font-semibold text-[#64748B]">
 Platform belajar pemrograman gratis • GoSchool Development
 </p>
 </div>
 </div>
 <button
 type="button"
 onClick={onClose}
 aria-label="Tutup"
 className="flex h-9 w-9 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9]"
 >
 <X className="h-4 w-4" />
 </button>
 </div>

 <div className="space-y-5 text-sm leading-relaxed text-[#475569]">
 <div className="rounded-2xl border-2 border-[#CBEBFF] bg-teal-50 p-4">
 <div className="mb-1 flex items-center gap-2 font-black text-[#0284C7]">
 <Sparkles className="h-4 w-4" /> Apa itu GoSchool?
 </div>
 <p className="text-xs font-semibold text-[#334155]">
 GoSchool menggabungkan materi terstruktur ala dokumentasi modern dengan kuis
 interaktif, streak harian, flashcard, referensi cepat, proyek mini, serta sertifikat
 kelulusan unik per bahasa — 100% gratis dan tanpa batasan nyawa belajar.
 </p>
 </div>

 <div className="space-y-3">
 <div className="flex items-center gap-2 font-black text-[#1E293B]">
 <ShieldCheck className="h-4 w-4 text-teal-600" /> Ringkasan Kebijakan Privasi
 </div>
 <ul className="list-disc space-y-2 pl-5 text-xs font-semibold text-[#475569]">
 <li>
 <strong>Data yang disimpan:</strong> nama tampilan (untuk sertifikat), jenjang
 pendidikan, bio singkat, foto profil opsional, email akun, dan progres belajar
 (XP, streak, modul selesai, catatan pribadi, bookmark, skor ujian).
 </li>
 <li>
 <strong>Keamanan akun:</strong> autentikasi dan penyimpanan cloud menggunakan
 Supabase dengan <em>Row Level Security (RLS)</em> sehingga setiap akun hanya bisa
 mengakses datanya sendiri. Password tidak pernah disimpan dalam teks biasa.
 </li>
 <li>
 <strong>Mode tamu:</strong> pengunjung yang belum masuk tetap bisa membaca materi
 dan mencoba kuis mulai dari 0 tanpa mengirimkan data pribadi ke server.
 </li>
 <li>
 <strong>Tanpa pelacakan pihak ketiga:</strong> GoSchool tidak menjual data pengguna
 dan tidak memasang iklan pelacak.
 </li>
 </ul>
 </div>
 </div>

 <div className="mt-6 flex justify-end">
 <button
 type="button"
 onClick={onClose}
 className="rounded-2xl bg-teal-600 px-6 py-2.5 text-xs font-black uppercase text-white transition hover:bg-teal-700"
 >
 Mengerti
 </button>
 </div>
 </div>
 </div>
 );
}
