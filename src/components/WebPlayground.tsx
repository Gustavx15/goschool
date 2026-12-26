import { useMemo, useState } from 'react';
import { Code2, Play, RotateCcw } from 'lucide-react';

interface WebPlaygroundProps {
  trackId: string;
}

const STARTER_HTML: Record<string, { html: string; css: string; js: string }> = {
  html: {
    html: `<main class="card">\n  <h1>Halo, GoSchool!</h1>\n  <p>Edit kode HTML di kiri lalu lihat hasilnya langsung di kanan.</p>\n  <button id="btn">Klik saya</button>\n</main>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f0fdfa;\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n}\n.card {\n  background: #fff;\n  padding: 24px;\n  border-radius: 16px;\n  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);\n  text-align: center;\n}\nbutton {\n  background: #0d9488;\n  color: #fff;\n  border: 0;\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}`,
    js: `let count = 0;\ndocument.getElementById('btn').addEventListener('click', (e) => {\n  count += 1;\n  e.target.textContent = 'Diklik ' + count + 'x';\n});`,
  },
  css: {
    html: `<div class="grid">\n  <div class="box">Box 1</div>\n  <div class="box accent">Box 2</div>\n  <div class="box">Box 3</div>\n</div>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f8fafc;\n  padding: 24px;\n  margin: 0;\n}\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.box {\n  background: #e2e8f0;\n  color: #0f172a;\n  padding: 28px 12px;\n  border-radius: 14px;\n  text-align: center;\n  font-weight: 800;\n}\n.box.accent {\n  background: #0d9488;\n  color: #fff;\n}`,
    js: `// Coba ubah grid-template-columns atau warna di tab CSS`,
  },
  javascript: {
    html: `<div class="app">\n  <h3>Kalkulator Mini JS</h3>\n  <button id="run">Acak Angka</button>\n  <p id="out">Tekan tombol untuk menjalankan JavaScript.</p>\n</div>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f8fafc;\n  padding: 24px;\n  margin: 0;\n}\n.app {\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  padding: 20px;\n}\nbutton {\n  background: #0d9488;\n  color: #fff;\n  border: 0;\n  padding: 8px 16px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}`,
    js: `const out = document.getElementById('out');\ndocument.getElementById('run').addEventListener('click', () => {\n  const n = Math.floor(Math.random() * 100) + 1;\n  const status = n % 2 === 0 ? 'Genap' : 'Ganjil';\n  out.textContent = 'Angka: ' + n + ' (' + status + ')';\n});`,
  },
};

export function WebPlayground({ trackId }: WebPlaygroundProps) {
  const starter = STARTER_HTML[trackId] ?? STARTER_HTML.html;
  const [tab, setTab] = useState<'html' | 'css' | 'js'>(
    trackId === 'css' ? 'css' : trackId === 'javascript' ? 'js' : 'html',
  );
  const [html, setHtml] = useState(starter.html);
  const [css, setCss] = useState(starter.css);
  const [js, setJs] = useState(starter.js);
  const [runKey, setRunKey] = useState(0);

  const srcDoc = useMemo(
    () =>
      `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>try{${js}}catch(err){document.body.insertAdjacentHTML('beforeend','<pre style="color:#b91c1c;background:#fef2f2;padding:10px;border-radius:8px;margin-top:12px;">'+String(err)+'</pre>');}</script></body></html>`,
    [html, css, js],
  );

  const handleReset = () => {
    setHtml(starter.html);
    setCss(starter.css);
    setJs(starter.js);
    setRunKey((k) => k + 1);
  };

  const activeValue = tab === 'html' ? html : tab === 'css' ? css : js;
  const setActiveValue = (next: string) => {
    if (tab === 'html') setHtml(next);
    else if (tab === 'css') setCss(next);
    else setJs(next);
  };

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-black text-[#1E293B]">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <div>Playground Interaktif HTML / CSS / JS</div>
            <div className="text-[11px] font-semibold text-[#64748B]">
              Coba edit kode langsung di browser (sandbox aman)
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#475569] transition hover:bg-[#F1F5F9]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-black text-white transition hover:bg-teal-700"
          >
            <Play className="h-3.5 w-3.5" /> Jalankan
          </button>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-2">
        <div className="flex flex-col border-b border-[#E2E8F0] lg:border-b-0 lg:border-r">
          <div className="flex gap-1 border-b border-[#E2E8F0] bg-slate-900 px-3 pt-2">
            {(['html', 'css', 'js'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-t-lg px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide transition ${
                  tab === t
                    ? 'bg-slate-800 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <textarea
            value={activeValue}
            onChange={(e) => setActiveValue(e.target.value)}
            spellCheck={false}
            aria-label={`Editor ${tab.toUpperCase()}`}
            className="h-64 w-full resize-none bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none sm:text-[13px]"
          />
        </div>

        <div className="flex flex-col bg-white">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-[11px] font-extrabold uppercase tracking-wide text-[#64748B]">
            Hasil Live Preview
          </div>
          <iframe
            key={runKey}
            title="GoSchool Web Playground"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            className="h-64 w-full bg-white"
          />
        </div>
      </div>
    </div>
  );
}
