import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Cloud, Loader2, Search, ShieldAlert, X } from 'lucide-react';
import type { Track } from '../data/types';
import { verifyCertificateInCloud, type CertificateRecord } from '../lib/supabase';

interface VerifyCertModalProps {
  open: boolean;
  initialCode?: string;
  tracks: Track[];
  onClose: () => void;
}

interface ParsedCert {
  valid: boolean;
  code: string;
  tracks: Track[];
  hash?: string;
  accountSuffix?: string;
  reason?: string;
  cloudStatus?: 'found' | 'not_found' | 'unavailable';
  cloudRecord?: CertificateRecord;
}

function parseCertificateCode(raw: string, tracks: Track[]): ParsedCert {
  const code = raw.trim().toUpperCase();
  if (!code) {
    return { valid: false, code, tracks: [], reason: 'Masukkan kode sertifikat terlebih dahulu.' };
  }
  const match = code.match(/^GS-([A-Z0-9]{1,3})-(\d{6})(?:-([A-Z0-9]{4}))?$/);
  if (!match) {
    return {
      valid: false,
      code,
      tracks: [],
      reason: 'Format kode tidak sesuai. Contoh format resmi: GS-PYT-123456-AB12',
    };
  }
  const [, prefix, hash, accountSuffix] = match;
  const matchedTracks = tracks.filter((t) => t.id.slice(0, 3).toUpperCase() === prefix);
  if (matchedTracks.length === 0) {
    return {
      valid: false,
      code,
      tracks: [],
      reason: `Kode jalur "${prefix}" tidak ditemukan di daftar ${tracks.length} jalur GoSchool.`,
    };
  }
  return {
    valid: true,
    code,
    tracks: matchedTracks,
    hash,
    accountSuffix,
  };
}

export function VerifyCertModal({
  open,
  initialCode = '',
  tracks,
  onClose,
}: VerifyCertModalProps) {
  const [input, setInput] = useState(initialCode);
  const [checked, setChecked] = useState<ParsedCert | null>(null);
  const [loading, setLoading] = useState(false);

  const runVerify = async (raw: string) => {
    const local = parseCertificateCode(raw, tracks);
    setChecked(local);
    if (!local.valid) return;
    setLoading(true);
    try {
      const res = await verifyCertificateInCloud(local.code);
      setChecked((prev) =>
        prev && prev.code === local.code
          ? {
              ...prev,
              cloudStatus: res.status,
              cloudRecord: res.record,
            }
          : prev,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    setInput(initialCode);
    if (initialCode.trim()) {
      void runVerify(initialCode);
    } else {
      setChecked(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialCode, tracks]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runVerify(input);
  };

  const formatIssuedDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cek & Validasi Sertifikat GoSchool"
        className="animate-pop w-full max-w-lg rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600 text-white">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-black text-[#1E293B]">Cek Sertifikat</h2>
              <p className="text-xs font-semibold text-[#64748B]">
                Validasi ID sertifikat langsung dari database GoSchool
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

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Mis. GS-PYT-123456-AB12"
            className="min-w-0 flex-1 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-sm font-bold uppercase text-[#1E293B] outline-none focus:border-teal-500 focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-black uppercase text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
            Cek
          </button>
        </form>

        {checked && (
          <div
            className={`mt-4 rounded-2xl border-2 p-4 ${
              !checked.valid
                ? 'border-[#FFC1C1] bg-[#FFF0F0]'
                : checked.cloudStatus === 'not_found'
                  ? 'border-amber-200 bg-amber-50'
                  : 'border-emerald-200 bg-emerald-50'
            }`}
          >
            {!checked.valid ? (
              <div className="flex items-start gap-2.5 text-[#B91C1C]">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <div className="text-sm font-black">Tidak Valid</div>
                  <p className="mt-0.5 text-xs font-semibold">{checked.reason}</p>
                </div>
              </div>
            ) : checked.cloudStatus === 'found' && checked.cloudRecord ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-black text-emerald-800">
                  <CheckCircle2 className="h-5 w-5" /> Terverifikasi di Database GoSchool
                </div>
                <div className="space-y-1 text-xs font-semibold text-emerald-700">
                  <div>
                    <strong>Nama Pemilik:</strong> {checked.cloudRecord.holder_name}
                  </div>
                  <div>
                    <strong>Jalur / Bahasa:</strong> {checked.cloudRecord.track_name}
                  </div>
                  <div>
                    <strong>Tanggal Terbit:</strong> {formatIssuedDate(checked.cloudRecord.issued_at)}
                  </div>
                  <div>
                    <strong>Kode:</strong> <span className="font-mono">{checked.cloudRecord.cert_code}</span>
                  </div>
                </div>
              </div>
            ) : checked.cloudStatus === 'not_found' ? (
              <div className="space-y-1.5 text-amber-900">
                <div className="flex items-center gap-2 text-sm font-black">
                  <ShieldAlert className="h-5 w-5 text-amber-600" /> Format Cocok, Belum Terdaftar di Cloud
                </div>
                <p className="text-xs font-semibold text-amber-800">
                  Kode <span className="font-mono">{checked.code}</span> sesuai format jalur{' '}
                  <strong>{checked.tracks.map((t) => t.name).join(' / ')}</strong>, tapi belum tercatat di tabel sertifikat server. Minta pemilik membuka sertifikatnya saat login agar tercatat otomatis.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-black text-emerald-800">
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin text-emerald-700" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" />
                  )}
                  Format Sertifikat Valid
                  {!loading && checked.cloudStatus === 'unavailable' && (
                    <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      <Cloud className="h-3 w-3" /> Cek Lokal
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-emerald-700">
                  <div>
                    <strong>Kode:</strong> <span className="font-mono">{checked.code}</span>
                  </div>
                  <div>
                    <strong>Jalur / Bahasa:</strong>{' '}
                    {checked.tracks.map((t) => `${t.name} (${t.lessons.length} modul)`).join(' atau ')}
                  </div>
                  {checked.accountSuffix && (
                    <div>
                      <strong>Suffix Akun:</strong> <span className="font-mono">{checked.accountSuffix}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <p className="mt-4 text-[11px] font-semibold leading-relaxed text-[#94A3B8]">
          Pemeriksaan memvalidasi ke database Supabase (<code>certificates</code>) saat online, dan otomatis fallback ke validasi format lokal bila offline. Dapat diakses langsung lewat <code>#verify/KODE</code>.
        </p>
      </div>
    </div>
  );
}
