import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy } from 'lucide-react';
import { copyTextSafely } from '../utils/clipboard';

type ToolTab = 'json' | 'regex' | 'contrast' | 'flex';

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function luminance([r, g, b]: [number, number, number]): number {
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hex1: string, hex2: string): number | null {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  if (!c1 || !c2) return null;
  const l1 = luminance(c1);
  const l2 = luminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function DevToolsPanel() {
  const [tool, setTool] = useState<ToolTab>('json');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // JSON Formatter state
  const [jsonInput, setJsonInput] = useState(
    '{"nama":"GoSchool","modul":208,"bahasa":["HTML","CSS","JS","Python"]}',
  );
  const [jsonError, setJsonError] = useState<string | null>(null);

  // RegEx Tester state
  const [pattern, setPattern] = useState('\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b');
  const [flags, setFlags] = useState('g');
  const [sampleText, setSampleText] = useState(
    'Hubungi admin@goschool.id atau support@contoh.org untuk bantuan teknis.',
  );

  // Contrast Checker state
  const [fg, setFg] = useState('#0F172A');
  const [bg, setBg] = useState('#F0FDFA');

  // Flexbox / Grid state
  const [layoutMode, setLayoutMode] = useState<'flex' | 'grid'>('flex');
  const [justify, setJustify] = useState('space-between');
  const [align, setAlign] = useState('center');
  const [gridCols, setGridCols] = useState(3);
  const [gap, setGap] = useState(12);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyTextSafely(text);
    if (!ok) return;
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const formatJson = (pretty: boolean) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, pretty ? 2 : 0));
      setJsonError(null);
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'JSON tidak valid');
    }
  };

  const regexResult = useMemo(() => {
    if (!pattern) return { matches: [] as string[], error: null as string | null };
    try {
      const safeFlags = flags.includes('g') ? flags : `${flags}g`;
      const re = new RegExp(pattern, safeFlags);
      const matches = Array.from(sampleText.matchAll(re)).map((m) => m[0]);
      return { matches, error: null };
    } catch (err) {
      return { matches: [] as string[], error: err instanceof Error ? err.message : 'Pola tidak valid' };
    }
  }, [pattern, flags, sampleText]);

  const ratio = useMemo(() => contrastRatio(fg, bg), [fg, bg]);
  const generatedCss =
    layoutMode === 'flex'
      ? `.container {\n  display: flex;\n  justify-content: ${justify};\n  align-items: ${align};\n  gap: ${gap}px;\n}`
      : `.container {\n  display: grid;\n  grid-template-columns: repeat(${gridCols}, 1fr);\n  gap: ${gap}px;\n}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'json', label: 'JSON Formatter' },
            { id: 'regex', label: 'RegEx Tester' },
            { id: 'contrast', label: 'Color Contrast' },
            { id: 'flex', label: 'Flexbox & Grid' },
          ] as { id: ToolTab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTool(t.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              tool === t.id
                ? 'border-teal-600 bg-teal-600 text-white'
                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tool === 'json' && (
        <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-black text-[#1E293B]">JSON Formatter & Validator</h3>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => formatJson(true)}
                className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-black text-white hover:bg-teal-700"
              >
                Rapikan (2 Spasi)
              </button>
              <button
                type="button"
                onClick={() => formatJson(false)}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-slate-700"
              >
                Minify
              </button>
              <button
                type="button"
                onClick={() => handleCopy('json', jsonInput)}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-slate-700"
              >
                {copiedId === 'json' ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                Salin
              </button>
            </div>
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => {
              setJsonInput(e.target.value);
              setJsonError(null);
            }}
            spellCheck={false}
            className="h-52 w-full rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-teal-200 outline-none"
          />
          {jsonError ? (
            <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
              Error: {jsonError}
            </div>
          ) : (
            <div className="text-xs font-semibold text-[#64748B]">
              Tekan Rapikan atau Minify untuk memvalidasi sintaks JSON.
            </div>
          )}
        </div>
      )}

      {tool === 'regex' && (
        <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-white p-4">
          <h3 className="text-sm font-black text-[#1E293B]">RegEx Tester Interaktif</h3>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="Pola RegEx (tanpa garis miring)"
              className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-xs font-bold text-[#1E293B] outline-none focus:border-teal-500"
            />
            <input
              type="text"
              value={flags}
              onChange={(e) => setFlags(e.target.value.replace(/[^gimsuy]/g, ''))}
              placeholder="flags"
              aria-label="RegEx flags"
              className="w-20 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-xs font-bold text-[#1E293B] outline-none focus:border-teal-500"
            />
          </div>
          <textarea
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            rows={3}
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs font-medium text-[#1E293B] outline-none focus:border-teal-500"
          />
          {regexResult.error ? (
            <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
              Pola error: {regexResult.error}
            </div>
          ) : (
            <div className="rounded-xl bg-[#F8FAFC] p-3">
              <div className="text-xs font-bold text-[#1E293B]">
                Ditemukan {regexResult.matches.length} kecocokan:
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {regexResult.matches.length > 0 ? (
                  regexResult.matches.map((m, i) => (
                    <span
                      key={`${m}-${i}`}
                      className="rounded-lg bg-teal-100 px-2 py-0.5 font-mono text-xs font-bold text-teal-800"
                    >
                      {m}
                    </span>
                  ))
                ) : (
                  <span className="text-xs font-medium text-[#64748B]">Tidak ada teks yang cocok.</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {tool === 'contrast' && (
        <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-black text-[#1E293B]">Color Contrast Checker (WCAG)</h3>
            <button
              type="button"
              onClick={() => {
                setFg(bg);
                setBg(fg);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] px-3 py-1 text-xs font-bold text-slate-700"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" /> Tukar Warna
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-xs font-bold">
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-8 w-8 rounded" />
              <span className="text-[#64748B]">Teks:</span>
              <span className="font-mono text-[#1E293B]">{fg.toUpperCase()}</span>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-xs font-bold">
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-8 w-8 rounded" />
              <span className="text-[#64748B]">Latar:</span>
              <span className="font-mono text-[#1E293B]">{bg.toUpperCase()}</span>
            </label>
          </div>
          <div
            className="rounded-2xl border border-[#E2E8F0] p-6 text-center"
            style={{ backgroundColor: bg, color: fg }}
          >
            <div className="text-xl font-black">Contoh Judul GoSchool</div>
            <div className="mt-1 text-sm font-medium">
              Ini adalah contoh paragraf untuk menguji keterbacaan teks pada latar ini.
            </div>
          </div>
          {ratio !== null && (
            <div className="flex flex-wrap items-center gap-2 text-xs font-black">
              <span className="rounded-xl bg-slate-900 px-3 py-1.5 font-mono text-white">
                Rasio {ratio.toFixed(2)}:1
              </span>
              <span
                className={`rounded-xl px-3 py-1.5 ${
                  ratio >= 4.5 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                AA Normal: {ratio >= 4.5 ? 'LULUS' : 'GAGAL'}
              </span>
              <span
                className={`rounded-xl px-3 py-1.5 ${
                  ratio >= 7 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}
              >
                AAA Normal: {ratio >= 7 ? 'LULUS' : 'KURANG'}
              </span>
              <span
                className={`rounded-xl px-3 py-1.5 ${
                  ratio >= 3 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                AA Besar: {ratio >= 3 ? 'LULUS' : 'GAGAL'}
              </span>
            </div>
          )}
        </div>
      )}

      {tool === 'flex' && (
        <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setLayoutMode('flex')}
                className={`rounded-lg px-3 py-1 text-xs font-black ${
                  layoutMode === 'flex' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Flexbox
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                className={`rounded-lg px-3 py-1 text-xs font-black ${
                  layoutMode === 'grid' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                CSS Grid
              </button>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('css', generatedCss)}
              className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-black text-white"
            >
              {copiedId === 'css' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedId === 'css' ? 'Disalin' : 'Salin CSS'}
            </button>
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-bold">
            {layoutMode === 'flex' ? (
              <>
                <label className="flex items-center gap-1.5">
                  <span className="text-[#64748B]">justify:</span>
                  <select
                    value={justify}
                    onChange={(e) => setJustify(e.target.value)}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1"
                  >
                    {['flex-start', 'center', 'flex-end', 'space-between', 'space-around'].map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-center gap-1.5">
                  <span className="text-[#64748B]">align:</span>
                  <select
                    value={align}
                    onChange={(e) => setAlign(e.target.value)}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1"
                  >
                    {['flex-start', 'center', 'flex-end', 'stretch'].map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <label className="flex items-center gap-1.5">
                <span className="text-[#64748B]">kolom:</span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={gridCols}
                  onChange={(e) => setGridCols(Number(e.target.value))}
                  className="accent-teal-600"
                />
                <span>{gridCols}</span>
              </label>
            )}
            <label className="flex items-center gap-1.5">
              <span className="text-[#64748B]">gap:</span>
              <input
                type="range"
                min={0}
                max={32}
                step={4}
                value={gap}
                onChange={(e) => setGap(Number(e.target.value))}
                className="accent-teal-600"
              />
              <span>{gap}px</span>
            </label>
          </div>

          <div
            className="min-h-36 rounded-2xl border-2 border-dashed border-teal-200 bg-teal-50/40 p-4"
            style={
              layoutMode === 'flex'
                ? { display: 'flex', justifyContent: justify, alignItems: align, gap }
                : { display: 'grid', gridTemplateColumns: `repeat(${gridCols}, 1fr)`, gap }
            }
          >
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                className="flex h-12 min-w-12 items-center justify-center rounded-xl bg-teal-600 px-3 font-mono text-xs font-black text-white shadow-sm"
              >
                {num}
              </div>
            ))}
          </div>

          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-teal-200">
            {generatedCss}
          </pre>
        </div>
      )}
    </div>
  );
}
