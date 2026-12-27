import { useMemo, useState } from 'react';
import { BookOpen, Check, Copy, Play, Search, X } from 'lucide-react';
import {
  REF_LANG_META,
  REFERENCE_ITEMS,
  type RefBadge,
  type RefLang,
  type ReferenceItem,
} from '../data/referenceData';

interface ReferenceViewProps {
  onTryInRunner?: (lang: RefLang, code: string) => void;
}

const BADGE_STYLE: Record<RefBadge, { label: string; cls: string }> = {
  dasar: { label: 'Dasar', cls: 'bg-slate-100 text-slate-700' },
  populer: { label: 'Sering Dipakai', cls: 'bg-teal-50 text-teal-700' },
  modern: { label: 'Modern', cls: 'bg-sky-50 text-sky-700' },
};

const LANG_ORDER: RefLang[] = [
  'html', 'css', 'js', 'python', 'sql', 'php', 'java', 'go', 'rust', 'kotlin', 'swift',
  'c', 'cpp', 'csharp', 'typescript', 'react', 'nextjs', 'tailwind', 'vue', 'laravel',
  'nodejs', 'dart', 'flutter', 'ruby', 'mongodb', 'git', 'docker', 'linux',
];

const NON_RUNNER_LANGS = new Set<RefLang>(['mongodb', 'git', 'docker', 'linux']);

export function ReferenceView({ onTryInRunner }: ReferenceViewProps) {
  const [selectedLang, setSelectedLang] = useState<'all' | RefLang>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const langCounts = useMemo(() => {
    const counts = Object.fromEntries(LANG_ORDER.map((l) => [l, 0])) as Record<RefLang, number>;
    for (const item of REFERENCE_ITEMS) counts[item.lang] += 1;
    return counts;
  }, []);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    for (const item of REFERENCE_ITEMS) {
      if (selectedLang === 'all' || item.lang === selectedLang) {
        set.add(item.category);
      }
    }
    return ['Semua', ...Array.from(set).sort()];
  }, [selectedLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCE_ITEMS.filter((item) => {
      if (selectedLang !== 'all' && item.lang !== selectedLang) return false;
      if (selectedCategory !== 'Semua' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.syntax.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [selectedLang, selectedCategory, query]);

  const handleSelectLang = (lang: 'all' | RefLang) => {
    setSelectedLang(lang);
    setSelectedCategory('Semua');
  };

  const handleCopy = async (item: ReferenceItem) => {
    try {
      await navigator.clipboard.writeText(item.example);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1500);
    } catch {
      // clipboard mungkin dibatasi di browser tertentu
    }
  };

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 shrink-0 text-teal-600" />
            <h2 className="text-base font-black text-[#1E293B] sm:text-lg">
              Ensiklopedia Reference ({REFERENCE_ITEMS.length} Entri)
            </h2>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#64748B]">
            Kamus cepat 28 bahasa &amp; teknologi: tag, properti, method, dan sintaks penting.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari tag, properti, atau method..."
            className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2 pr-8 pl-9 text-xs font-semibold text-[#1E293B] outline-none transition focus:border-teal-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Bahasa: scroll horizontal di HP, wrap rapi di layar lebih lebar */}
      <div className="-mx-1 flex gap-1.5 overflow-x-auto border-b border-[#E2E8F0] px-1 pb-3 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        <button
          type="button"
          onClick={() => handleSelectLang('all')}
          className={`shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
            selectedLang === 'all'
              ? 'border-teal-600 bg-teal-600 text-white'
              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
          }`}
        >
          Semua ({REFERENCE_ITEMS.length})
        </button>
        {LANG_ORDER.map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => handleSelectLang(lang)}
            className={`shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              selectedLang === lang
                ? 'border-teal-600 bg-teal-600 text-white'
                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
            }`}
          >
            {REF_LANG_META[lang].label} ({langCounts[lang]})
          </button>
        ))}
      </div>

      {/* Filter Kategori: scroll horizontal di HP */}
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {availableCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
              selectedCategory === cat
                ? 'bg-[#1E293B] text-white'
                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="text-[11px] font-semibold text-[#64748B]">
        Menampilkan <span className="font-black text-[#1E293B]">{filtered.length}</span> dari{' '}
        {REFERENCE_ITEMS.length} entri referensi
      </div>

      {/* Grid Kartu Reference */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center">
          <p className="text-sm font-bold text-[#475569]">Tidak ada entri yang cocok.</p>
          <p className="mt-1 text-xs text-[#64748B]">
            Coba kata kunci lain seperti <code className="rounded bg-white px-1">flex</code>,{' '}
            <code className="rounded bg-white px-1">map</code>, atau{' '}
            <code className="rounded bg-white px-1">JOIN</code>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {filtered.map((item) => {
            const badge = item.badge ? BADGE_STYLE[item.badge] : null;
            const isCopied = copiedId === item.id;
            const canTry = Boolean(onTryInRunner && !NON_RUNNER_LANGS.has(item.lang));
            return (
              <article
                key={item.id}
                className="flex min-w-0 flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 p-3.5 transition hover:border-teal-300 hover:bg-white sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                    <code className="max-w-full break-all rounded-lg bg-[#0F172A] px-2 py-0.5 text-xs font-bold text-teal-300">
                      {item.name}
                    </code>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-[#64748B] ring-1 ring-[#E2E8F0]">
                      {REF_LANG_META[item.lang].shortLabel} · {item.category}
                    </span>
                  </div>
                  {badge && (
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${badge.cls}`}>
                      {badge.label}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#334155]">{item.description}</p>

                <div className="mt-2 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#475569]">
                  <span className="mr-1.5 text-[10px] font-black uppercase text-[#94A3B8]">
                    Sintaks
                  </span>
                  <code className="break-words text-[#0F172A]">{item.syntax}</code>
                </div>

                <pre className="mt-2 overflow-x-auto rounded-xl bg-[#0F172A] p-3 text-[11px] leading-relaxed text-slate-100">
                  <code>{item.example}</code>
                </pre>

                {item.tip && (
                  <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium text-amber-800">
                    Tips: {item.tip}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-bold text-[#475569] transition hover:border-teal-400 hover:text-teal-700"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Salin
                      </>
                    )}
                  </button>
                  {canTry && onTryInRunner && (
                    <button
                      type="button"
                      onClick={() => onTryInRunner(item.lang, item.example)}
                      className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-teal-700"
                    >
                      <Play className="h-3 w-3" />
                      {item.lang === 'sql' ? 'Coba di SQL' : 'Coba di Runner'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ReferenceView;
