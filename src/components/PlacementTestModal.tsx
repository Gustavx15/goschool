import { useState } from 'react';
import { ArrowRight, Compass, RotateCcw, X } from 'lucide-react';

interface PlacementTestModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTrack: (trackId: string) => void;
}

type CategoryKey = 'web' | 'backend' | 'mobile' | 'data';

const QUESTIONS: {
  prompt: string;
  options: { label: string; cat: CategoryKey }[];
}[] = [
  {
    prompt: 'Proyek apa yang paling ingin kamu bangun pertama kali?',
    options: [
      { label: 'Website interaktif / landing page keren', cat: 'web' },
      { label: 'API server & logika sistem di balik layar', cat: 'backend' },
      { label: 'Aplikasi Android / iOS di HP', cat: 'mobile' },
      { label: 'Pengolahan data, query, & otomasi', cat: 'data' },
    ],
  },
  {
    prompt: 'Hal apa yang paling bikin kamu puas saat coding?',
    options: [
      { label: 'Melihat tampilan UI berubah langsung di layar', cat: 'web' },
      { label: 'Sistem berjalan cepat, aman, dan rapi', cat: 'backend' },
      { label: 'Aplikasi bisa dipasang dan disentuh di ponsel', cat: 'mobile' },
      { label: 'Menemukan pola dari tumpukan data besar', cat: 'data' },
    ],
  },
  {
    prompt: 'Seberapa familiar kamu dengan tag <div> dan CSS flexbox?',
    options: [
      { label: 'Belum tahu sama sekali', cat: 'web' },
      { label: 'Tahu sedikit, lebih suka logika server', cat: 'backend' },
      { label: 'Ingin langsung belajar widget UI mobile', cat: 'mobile' },
      { label: 'Lebih tertarik ke tabel & SQL', cat: 'data' },
    ],
  },
  {
    prompt: 'Bahasa mana yang paling sering kamu dengar dan penasaran?',
    options: [
      { label: 'JavaScript / TypeScript / React', cat: 'web' },
      { label: 'Go / PHP / Node.js', cat: 'backend' },
      { label: 'Dart / Flutter / Kotlin', cat: 'mobile' },
      { label: 'Python / SQL / MongoDB', cat: 'data' },
    ],
  },
  {
    prompt: 'Kalau nanti kerja di tim software, peran mana yang paling pas?',
    options: [
      { label: 'Frontend Developer', cat: 'web' },
      { label: 'Backend Developer', cat: 'backend' },
      { label: 'Mobile Developer', cat: 'mobile' },
      { label: 'Data / DevOps Engineer', cat: 'data' },
    ],
  },
];

const RECOMMENDATIONS: Record<
  CategoryKey,
  { title: string; trackId: string; trackName: string; path: string[]; desc: string }
> = {
  web: {
    title: 'Web Frontend',
    trackId: 'html',
    trackName: 'HTML',
    path: ['HTML', 'CSS', 'JavaScript', 'React'],
    desc: 'Mulai dari dasar struktur web, styling modern, lalu interaksi JavaScript dan React.',
  },
  backend: {
    title: 'Backend Developer',
    trackId: 'nodejs',
    trackName: 'Node.js',
    path: ['Node.js', 'PHP', 'Python', 'Go'],
    desc: 'Fokus membangun API, autentikasi, logika server, dan arsitektur yang tangguh.',
  },
  mobile: {
    title: 'Mobile Developer',
    trackId: 'dart',
    trackName: 'Dart',
    path: ['Dart', 'Flutter', 'Kotlin', 'Swift'],
    desc: 'Kuasai dasar bahasa Dart lalu bangun aplikasi lintas platform Android & iOS dengan Flutter.',
  },
  data: {
    title: 'Data & Database',
    trackId: 'python',
    trackName: 'Python',
    path: ['Python', 'SQL', 'MongoDB', 'Docker'],
    desc: 'Kombinasi fleksibel untuk analisis data, otomasi, dan pengelolaan database modern.',
  },
};

export function PlacementTestModal({
  open,
  onClose,
  onSelectTrack,
}: PlacementTestModalProps) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<CategoryKey, number>>({
    web: 0,
    backend: 0,
    mobile: 0,
    data: 0,
  });

  if (!open) return null;

  const isDone = step >= QUESTIONS.length;

  const handlePick = (cat: CategoryKey) => {
    setScores((prev) => ({ ...prev, [cat]: prev[cat] + 1 }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setScores({ web: 0, backend: 0, mobile: 0, data: 0 });
  };

  const winner = (Object.entries(scores) as [CategoryKey, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0][0];
  const rec = RECOMMENDATIONS[winner];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
            <Compass className="h-4 w-4 text-teal-600" />
            Tes Penempatan Cepat
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tes penempatan"
            className="rounded-xl p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {!isDone ? (
            <div>
              <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#64748B]">
                <span>
                  Pertanyaan {step + 1} dari {QUESTIONS.length}
                </span>
                <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all"
                  style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h3 className="text-base font-black text-[#1E293B]">{QUESTIONS[step].prompt}</h3>
              <div className="mt-4 space-y-2">
                {QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handlePick(opt.cat)}
                    className="w-full rounded-2xl border-2 border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left text-xs font-bold text-[#1E293B] transition hover:border-teal-500 hover:bg-teal-50/40"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-center">
              <div className="mx-auto inline-flex rounded-full bg-teal-50 px-3 py-1 text-[11px] font-black text-teal-700">
                Rekomendasi Terbaik Untukmu
              </div>
              <div>
                <h3 className="text-2xl font-black text-[#1E293B]">{rec.title}</h3>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#64748B]">
                  {rec.desc}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {rec.path.map((name, idx) => (
                  <span key={name} className="inline-flex items-center gap-1.5">
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-800">
                      {name}
                    </span>
                    {idx < rec.path.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-slate-400" />
                    )}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onSelectTrack(rec.trackId);
                    onClose();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-teal-600 py-2.5 text-xs font-black text-white transition hover:bg-teal-700"
                >
                  Mulai dari {rec.trackName} <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-1 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Ulangi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
