import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Download, Printer, X } from 'lucide-react';
import type { Track } from '../data/types';
import { registerCertificateInCloud } from '../lib/supabase';
import { GoSchoolLogo } from './GoSchoolLogo';

interface CertificateModalProps {
  track: Track | null;
  displayName: string;
  userId?: string | null;
  onGoToProfile?: () => void;
  onClose: () => void;
}

type MotifType =
  | 'hex'
  | 'brackets'
  | 'circuit'
  | 'waves'
  | 'grid'
  | 'nodes'
  | 'terminal'
  | 'containers'
  | 'orbit'
  | 'diamond';

interface CertTheme {
  bg1: string;
  bg2: string;
  frame: string;
  accent: string;
  ribbon: string;
  motif: MotifType;
  token: string;
  label: string;
  quote: string;
}

const TRACK_IDENTITIES: Record<
  string,
  { motif: MotifType; token: string; label: string; quote: string }
> = {
  python: {
    motif: 'hex',
    token: 'def pythonic():',
    label: 'Data • AI • Backend',
    quote: 'Teruslah menyederhanakan masalah kompleks dengan kode yang bersih dan Pythonic.',
  },
  javascript: {
    motif: 'brackets',
    token: 'const app = () => {}',
    label: 'Interactive Web',
    quote: 'Hidupkan setiap ide interaktif di web dan terus berkarya tanpa batas.',
  },
  typescript: {
    motif: 'brackets',
    token: 'type Safe<T> = T',
    label: 'Typed JavaScript',
    quote: 'Tipe yang kuat membangun aplikasi yang tangguh, aman, dan siap tumbuh besar.',
  },
  java: {
    motif: 'circuit',
    token: 'public class Main',
    label: 'JVM • Enterprise',
    quote: 'Fondasi OOP yang kokoh membuka pintu ke sistem enterprise skala dunia.',
  },
  c: {
    motif: 'terminal',
    token: '#include <stdio.h>',
    label: 'System Programming',
    quote: 'Memahami cara kerja memori membuatmu melangkah lebih dalam sebagai engineer.',
  },
  cpp: {
    motif: 'circuit',
    token: 'std::unique_ptr<T>',
    label: 'High Performance',
    quote: 'Presisi dan performa tinggi kini ada di tanganmu.',
  },
  csharp: {
    motif: 'hex',
    token: 'namespace App {}',
    label: '.NET • Modern Dev',
    quote: 'Siap merancang layanan modern, aplikasi desktop, hingga game berkelas.',
  },
  go: {
    motif: 'waves',
    token: 'go func() {}()',
    label: 'Cloud • Concurrency',
    quote: 'Sederhana, cepat, dan konkuren — terus bangun backend yang andal.',
  },
  rust: {
    motif: 'hex',
    token: 'fn main() -> Result',
    label: 'Memory Safety',
    quote: 'Aman tanpa kompromi kecepatan adalah kekuatan barumu di dunia sistem.',
  },
  sql: {
    motif: 'grid',
    token: 'SELECT * FROM data;',
    label: 'Relational Database',
    quote: 'Data yang terstruktur dengan baik menghasilkan keputusan yang jauh lebih tajam.',
  },
  html: {
    motif: 'brackets',
    token: '<main></main>',
    label: 'Semantic Markup',
    quote: 'Struktur semantik adalah fondasi web yang inklusif dan mudah diakses semua orang.',
  },
  css: {
    motif: 'grid',
    token: 'display: grid;',
    label: 'Layout & Styling',
    quote: 'Kreativitas visual dan kerapian layout menjadikan web terasa hidup.',
  },
  react: {
    motif: 'orbit',
    token: 'useState<UI>()',
    label: 'UI Components',
    quote: 'Komponen rapi membuat antarmuka kompleks menjadi ringan dikelola.',
  },
  nextjs: {
    motif: 'grid',
    token: 'app/page.tsx',
    label: 'Full-Stack React',
    quote: 'Dari frontend cepat hingga full-stack produksi — siap meluncur ke internet.',
  },
  php: {
    motif: 'waves',
    token: '<?php echo $web; ?>',
    label: 'Web Server Side',
    quote: 'Terus kembangkan aplikasi web praktis yang memberi dampak nyata bagi pengguna.',
  },
  laravel: {
    motif: 'diamond',
    token: 'Route::get("/app")',
    label: 'Artisan PHP',
    quote: 'Elegansi sintaks mempercepat lahirnya produk digital berkualitas tinggi.',
  },
  kotlin: {
    motif: 'diamond',
    token: 'fun main() = Unit',
    label: 'Android • JVM',
    quote: 'Kode ringkas dan aman siap menggerakkan aplikasi Android masa depan.',
  },
  swift: {
    motif: 'waves',
    token: 'struct View: Body',
    label: 'Apple Ecosystem',
    quote: 'Padukan logika solid dan pengalaman pengguna halus untuk ekosistem Apple.',
  },
  dart: {
    motif: 'diamond',
    token: 'void main() => {}',
    label: 'Cross-Platform',
    quote: 'Satu fondasi bahasa modern untuk produktivitas lintas platform.',
  },
  flutter: {
    motif: 'orbit',
    token: 'Widget build()',
    label: 'Mobile • Multi-UI',
    quote: 'Satu codebase, banyak layar — terus wujudkan ide mobile pertamamu.',
  },
  nodejs: {
    motif: 'hex',
    token: 'import http from',
    label: 'JS Server Runtime',
    quote: 'JavaScript di server membuka peluang penuh membangun API real-time.',
  },
  tailwind: {
    motif: 'grid',
    token: 'flex gap-4 p-6',
    label: 'Utility-First CSS',
    quote: 'Kecepatan merancang UI responsif dan konsisten kini sudah menjadi kebiasaanmu.',
  },
  git: {
    motif: 'nodes',
    token: 'git commit -m ""',
    label: 'Version Control',
    quote: 'Kolaborasi yang rapi dimulai dari commit yang jelas dan histori bersih.',
  },
  docker: {
    motif: 'containers',
    token: 'FROM alpine:latest',
    label: 'Containers & Ops',
    quote: 'Aplikasimu kini siap berjalan konsisten di laptop mana pun hingga server cloud.',
  },
  vue: {
    motif: 'diamond',
    token: '<script setup>',
    label: 'Progressive UI',
    quote: 'Reaktivitas yang intuitif membuat pengembangan antarmuka terasa menyenangkan.',
  },
  ruby: {
    motif: 'diamond',
    token: 'puts "Hello Ruby"',
    label: 'Expressive Code',
    quote: 'Tulis kode yang manusiawi, ekspresif, dan menyenangkan dibaca ulang.',
  },
  linux: {
    motif: 'terminal',
    token: '$ chmod +x run.sh',
    label: 'CLI & System Ops',
    quote: 'Menguasai terminal berarti menguasai ruang kerja utama para engineer.',
  },
  mongodb: {
    motif: 'nodes',
    token: 'db.col.find({})',
    label: 'NoSQL Documents',
    quote: 'Skema dokumen fleksibel siap menopang aplikasi modern yang terus berkembang.',
  },
};

function getCertTheme(track: Track): CertTheme {
  const identity = TRACK_IDENTITIES[track.id] ?? {
    motif: 'circuit' as MotifType,
    token: `${track.badge} • CODE`,
    label: 'GoSchool Track',
    quote: 'Teruslah belajar, bereksperimen, dan membangun karya nyata di dunia teknologi.',
  };
  return {
    bg1: '#FFFFFF',
    bg2: `${track.accent}14`,
    frame: track.accent,
    accent: track.accentDark || '#0F172A',
    ribbon: track.accent,
    ...identity,
  };
}

function getCertCode(trackId: string, holder: string, userId?: string | null): string {
  const uidPart = userId ? userId.slice(0, 8) : 'GUEST';
  const raw = `${trackId}-${holder}-${uidPart}-GS`.toUpperCase();
  let sum = 0;
  for (let i = 0; i < raw.length; i++) {
    sum = (sum * 33 + raw.charCodeAt(i)) % 999999;
  }
  const suffix = userId ? userId.replace(/-/g, '').slice(-4).toUpperCase() : '0000';
  return `GS-${trackId.slice(0, 3).toUpperCase()}-${String(sum).padStart(6, '0')}-${suffix}`;
}

function loadLocalImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawMotifOnCanvas(
  ctx: CanvasRenderingContext2D,
  motif: MotifType,
  accent: string,
  W: number,
  H: number,
) {
  ctx.save();
  ctx.globalAlpha = 0.085;
  ctx.strokeStyle = accent;
  ctx.fillStyle = accent;

  if (motif === 'hex') {
    const r = 56;
    const drawHex = (cx: number, cy: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        const px = cx + r * Math.cos(a);
        const py = cy + r * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    };
    ctx.lineWidth = 3;
    for (let cx = W - 280; cx <= W - 60; cx += 98) {
      for (let cy = 90; cy <= 320; cy += 98) drawHex(cx, cy);
    }
    for (let cx = 110; cx <= 260; cx += 98) {
      for (let cy = H - 240; cy <= H - 90; cy += 98) drawHex(cx, cy);
    }
  } else if (motif === 'waves') {
    ctx.lineWidth = 5;
    for (let y = 900; y < H - 40; y += 34) {
      ctx.beginPath();
      for (let x = 60; x <= W - 60; x += 24) {
        const wy = y + Math.sin(x * 0.012 + y) * 16;
        if (x === 60) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  } else if (motif === 'grid') {
    ctx.lineWidth = 2;
    for (let x = 66; x < W - 66; x += 72) {
      ctx.beginPath();
      ctx.moveTo(x, 66);
      ctx.lineTo(x, H - 66);
      ctx.stroke();
    }
    for (let y = 66; y < H - 66; y += 72) {
      ctx.beginPath();
      ctx.moveTo(66, y);
      ctx.lineTo(W - 66, y);
      ctx.stroke();
    }
  } else if (motif === 'orbit') {
    ctx.lineWidth = 4;
    for (const rx of [160, 240, 320]) {
      ctx.save();
      ctx.translate(W - 140, 180);
      ctx.rotate(rx * 0.01);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, rx * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  } else if (motif === 'nodes') {
    ctx.lineWidth = 4;
    const pts = [
      [120, 200],
      [210, 290],
      [300, 240],
      [W - 220, 190],
      [W - 140, 280],
      [W - 290, 340],
    ];
    ctx.beginPath();
    ctx.moveTo(120, 200);
    ctx.lineTo(210, 290);
    ctx.lineTo(300, 240);
    ctx.moveTo(W - 220, 190);
    ctx.lineTo(W - 140, 280);
    ctx.lineTo(W - 290, 340);
    ctx.stroke();
    for (const [x, y] of pts) {
      ctx.beginPath();
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (motif === 'containers') {
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.strokeRect(W - 360 + i * 70, 120, 56, 42);
      ctx.strokeRect(110 + i * 68, H - 240, 54, 40);
    }
  } else if (motif === 'diamond') {
    ctx.lineWidth = 3;
    for (const s of [90, 150, 210]) {
      ctx.save();
      ctx.translate(W - 170, 200);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    }
  } else if (motif === 'terminal') {
    ctx.font = '900 130px monospace';
    ctx.fillText('>_', 100, 250);
    ctx.fillText('[]', W - 260, H - 140);
  } else if (motif === 'brackets') {
    ctx.font = '900 160px monospace';
    ctx.fillText('{ }', 96, 260);
    ctx.fillText('< />', W - 380, H - 130);
  } else {
    ctx.lineWidth = 3;
    ctx.strokeRect(110, 110, W - 220, H - 220);
    ctx.beginPath();
    ctx.arc(140, H - 140, 200, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export function CertificateModal({
  track,
  displayName,
  userId,
  onGoToProfile,
  onClose,
}: CertificateModalProps) {
  const [cloudSaved, setCloudSaved] = useState(false);

  useEffect(() => {
    if (!track) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [track, onClose]);

  useEffect(() => {
    if (!track || !userId) {
      setCloudSaved(false);
      return;
    }
    const holderName = displayName.trim() || 'Pelajar GoSchool';
    const certCode = getCertCode(track.id, holderName, userId);
    let active = true;
    registerCertificateInCloud({
      certCode,
      userId,
      trackId: track.id,
      trackName: track.name,
      holderName,
    }).then((ok) => {
      if (active) setCloudSaved(ok);
    });
    return () => {
      active = false;
    };
  }, [track, displayName, userId]);

  if (!track) return null;

  const hasCustomName = displayName.trim().length > 0;
  const holder = hasCustomName ? displayName.trim() : 'Pelajar GoSchool';
  const theme = getCertTheme(track);
  const certCode = getCertCode(track.id, holder, userId);
  const trackIconSrc = `/track-icons/${track.id}.svg`;
  const issued = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleDownloadPng = async () => {
    const W = 1600;
    const H = 1131;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const [goLogoImg, langLogoImg] = await Promise.all([
      loadLocalImage('/favicon.svg'),
      loadLocalImage(trackIconSrc),
    ]);

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(1, theme.bg2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Unique per-track geometric motif
    drawMotifOnCanvas(ctx, theme.motif, track.accent, W, H);

    // Subtle track logo watermark on the bottom-right corner
    if (langLogoImg) {
      ctx.save();
      ctx.globalAlpha = 0.06;
      ctx.drawImage(langLogoImg, W - 490, H - 510, 380, 380);
      ctx.restore();
    }

    // Classic outer + inner frame
    ctx.strokeStyle = track.accent;
    ctx.lineWidth = 22;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    ctx.fillStyle = track.accent;
    ctx.fillRect(W / 2 - 220, 66, 440, 14);

    // Top-left GoSchool brand mark
    if (goLogoImg) {
      ctx.drawImage(goLogoImg, 120, 118, 62, 62);
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 28px system-ui, -apple-system, sans-serif';
    ctx.fillText('GoSchool', 196, 152);
    ctx.fillStyle = '#64748B';
    ctx.font = '700 16px system-ui, -apple-system, sans-serif';
    ctx.fillText('Academy • 28 Jalur', 196, 174);

    // Top-right language code token pill
    ctx.textAlign = 'right';
    ctx.fillStyle = theme.accent;
    ctx.font = '700 18px monospace';
    ctx.fillText(theme.token, W - 120, 152);
    ctx.fillStyle = '#64748B';
    ctx.font = '700 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(theme.label.toUpperCase(), W - 120, 176);

    // Center title
    ctx.textAlign = 'center';
    ctx.fillStyle = track.accent;
    ctx.font = '900 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('SELAMAT & APRESIASI • GOSCHOOL', W / 2, 232);

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 62px system-ui, -apple-system, sans-serif';
    ctx.fillText('SERTIFIKAT KELULUSAN', W / 2, 304);

    // Official language logo badge
    if (langLogoImg) {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = `${track.accent}55`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(W / 2 - 48, 326, 96, 96, 22);
      ctx.fill();
      ctx.stroke();
      ctx.drawImage(langLogoImg, W / 2 - 34, 340, 68, 68);
    } else {
      ctx.fillStyle = track.accent;
      ctx.beginPath();
      ctx.roundRect(W / 2 - 75, 342, 150, 44, 22);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(track.badge, W / 2, 371);
    }

    ctx.fillStyle = '#64748B';
    ctx.font = '600 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('Dengan bangga diberikan kepada:', W / 2, 474);

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 72px system-ui, -apple-system, sans-serif';
    ctx.fillText(holder, W / 2, 558, W - 220);

    ctx.strokeStyle = track.accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 320, 588);
    ctx.lineTo(W / 2 + 320, 588);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = '600 26px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `Telah menuntaskan seluruh ${track.lessons.length} modul & kuis pada jalur`,
      W / 2,
      646,
    );

    ctx.fillStyle = track.accent;
    ctx.font = '900 54px system-ui, -apple-system, sans-serif';
    ctx.fillText(track.name, W / 2, 718, W - 240);

    ctx.fillStyle = '#475569';
    ctx.font = 'italic 23px system-ui, -apple-system, sans-serif';
    ctx.fillText(`"${theme.quote}"`, W / 2, 780, W - 260);

    // Bottom left: issue date & verification ID
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '700 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('TANGGAL TERBIT', 140, 916);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 26px system-ui, -apple-system, sans-serif';
    ctx.fillText(issued, 140, 952);
    ctx.fillStyle = '#64748B';
    ctx.font = '700 18px monospace';
    ctx.fillText(`ID: ${certCode}`, 140, 988);

    // Bottom right: official GoSchool seal
    const sx = W - 270;
    const sy = 928;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-0.12);
    ctx.strokeStyle = track.accent;
    ctx.fillStyle = `${track.accent}18`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, 78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = theme.accent;
    ctx.textAlign = 'center';
    ctx.font = '900 14px system-ui, -apple-system, sans-serif';
    ctx.fillText('STEMPEL RESMI', 0, -24);
    ctx.font = '900 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('GoSchool', 0, 6);
    ctx.font = '800 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(track.badge, 0, 28);
    ctx.font = '800 12px system-ui, -apple-system, sans-serif';
    ctx.fillText('TERVERIFIKASI', 0, 50);
    ctx.restore();

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sertifikat-GoSchool-${track.id}-${holder.replace(/\s+/g, '_')}.png`;
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-pop max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-2xl sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-black text-[#1E293B]">
              <Award className="h-5 w-5 text-[#FFC800]" /> Sertifikat Kelulusan • {track.name}
            </span>
            {cloudSaved && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                <CheckCircle2 className="h-3 w-3" /> Terdaftar di Cloud
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup sertifikat"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!hasCustomName && (
          <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#FFE4B5] bg-[#FFF8EB] px-4 py-2 text-left">
            <p className="text-xs font-bold text-[#92400E]">
              Nama lengkapmu belum diisi, sehingga sertifikat sementara memakai{' '}
              <strong>&ldquo;Pelajar GoSchool&rdquo;</strong>.
            </p>
            {onGoToProfile && (
              <button
                type="button"
                onClick={onGoToProfile}
                className="shrink-0 rounded-xl bg-amber-500 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-amber-600"
              >
                Isi Nama di Profil
              </button>
            )}
          </div>
        )}

        {/* Certificate Preview Card (Print target) */}
        <div
          className="print-certificate-area relative overflow-hidden rounded-3xl border-4 p-4 text-center shadow-inner sm:border-8 sm:p-6"
          style={{
            borderColor: track.accent,
            background: `linear-gradient(135deg, #ffffff 0%, ${theme.bg2} 100%)`,
          }}
        >
          {/* Centered top accent bar */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-2.5 w-36 -translate-x-1/2 rounded-b-md sm:w-52"
            style={{ backgroundColor: track.accent }}
          />

          {/* Subtle watermark of the official language logo */}
          <img
            src={trackIconSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 select-none opacity-[0.06] sm:h-52 sm:w-52"
          />

          {/* Top brand row: GoSchool Logo + Track Code Token */}
          <div className="relative z-10 mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-left">
              <GoSchoolLogo size={36} className="shrink-0 drop-shadow-sm" />
              <div className="leading-tight">
                <div className="text-xs font-black text-slate-900 sm:text-sm">GoSchool</div>
                <div className="text-[9px] font-bold text-slate-500 sm:text-[10px]">
                  Academy • 28 Jalur
                </div>
              </div>
            </div>
            <div className="text-right">
              <div
                className="font-mono text-[10px] font-bold sm:text-xs"
                style={{ color: theme.accent }}
              >
                {theme.token}
              </div>
              <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500 sm:text-[9px]">
                {theme.label}
              </div>
            </div>
          </div>

          <div
            className="relative z-10 text-[10px] font-black uppercase tracking-[0.2em] sm:text-xs sm:tracking-[0.24em]"
            style={{ color: theme.accent }}
          >
            Selamat & Apresiasi • GoSchool
          </div>
          <h2 className="relative z-10 mt-1 text-xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
            Sertifikat Kelulusan
          </h2>

          {/* Official Programming Language Logo */}
          <div className="relative z-10 mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-2xl border bg-white p-2.5 shadow-sm sm:mt-4 sm:h-16 sm:w-16"
            style={{ borderColor: `${track.accent}44` }}
          >
            <img
              src={trackIconSrc}
              alt={`Logo ${track.name}`}
              className="h-full w-full object-contain"
            />
          </div>

          <p className="relative z-10 mt-4 text-xs font-bold text-[#64748B] sm:mt-5">
            Dengan bangga diberikan kepada:
          </p>
          <div className="relative z-10 mt-1 break-words text-2xl font-black text-[#0F172A] sm:text-5xl">
            {holder}
          </div>
          <div
            className="relative z-10 mx-auto mt-3 h-1 w-36 rounded-full sm:w-48"
            style={{ backgroundColor: track.accent }}
          />

          <p className="relative z-10 mt-4 text-xs font-semibold text-[#334155] sm:mt-5 sm:text-sm">
            Telah menuntaskan seluruh <strong>{track.lessons.length} modul (100%) & ujian akhir 50/50</strong> pada
            bahasa / jalur:
          </p>
          <div
            className="relative z-10 mt-1 text-xl font-black sm:text-3xl"
            style={{ color: track.accent }}
          >
            {track.name}
          </div>

          <p className="relative z-10 mx-auto mt-3 max-w-lg text-[11px] font-semibold italic leading-relaxed text-[#475569] sm:mt-4 sm:text-xs">
            “{theme.quote}”
          </p>

          <div className="relative z-10 mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-4 sm:mt-8 sm:flex-row sm:gap-6 sm:pt-5">
            <div className="text-center sm:text-left">
              <div className="text-[10px] font-black uppercase tracking-widest text-[#94A3B8]">
                Tanggal Terbit
              </div>
              <div className="text-sm font-extrabold text-[#0F172A]">{issued}</div>
              <div className="mt-0.5 break-all font-mono text-[10px] font-bold text-[#94A3B8]">
                ID: {certCode}
              </div>
            </div>

            <div
              className="flex h-24 w-24 shrink-0 -rotate-12 flex-col items-center justify-center rounded-full border-4 text-center shadow-sm sm:h-28 sm:w-28"
              style={{
                borderColor: track.accent,
                backgroundColor: `${track.accent}12`,
                color: theme.accent,
              }}
            >
              <div className="flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full border border-dashed border-current p-1 sm:h-[94px] sm:w-[94px]">
                <span className="text-[6px] font-black uppercase tracking-widest sm:text-[7px]">
                  Stempel Resmi
                </span>
                <span className="mt-0.5 text-[10px] font-black leading-tight sm:text-[11px]">
                  GoSchool
                </span>
                <span className="text-[9px] font-black leading-tight sm:text-[10px]">
                  {track.badge}
                </span>
                <span className="mt-0.5 text-[6px] font-bold uppercase tracking-wider opacity-80 sm:text-[7px]">
                  Terverifikasi
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="no-print mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-extrabold text-[#334155] transition hover:bg-[#F8FAFC]"
          >
            <Printer className="h-4 w-4" /> Unduh / Cetak PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-teal-600 px-5 py-2.5 text-xs font-black text-white transition hover:bg-teal-700"
          >
            <Download className="h-4 w-4" /> Unduh PNG
          </button>
        </div>
      </div>
    </div>
  );
}
