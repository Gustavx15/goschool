import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Copy, Moon, Play, RotateCcw, Sun, Terminal, Trash2 } from 'lucide-react';

interface WebPlaygroundProps {
  trackId: string;
}

interface ConsoleEntry {
  level: 'log' | 'warn' | 'error';
  text: string;
}

const STARTER_HTML: Record<string, { html: string; css: string; js: string }> = {
  html: {
    html: `<main class="card">\n  <h1>Halo, GoSchool!</h1>\n  <p>Edit kode HTML di kiri lalu lihat hasilnya langsung di kanan.</p>\n  <button id="btn">Klik saya</button>\n</main>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f0fdfa;\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n}\n.card {\n  background: #fff;\n  padding: 24px;\n  border-radius: 16px;\n  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);\n  text-align: center;\n}\nbutton {\n  background: #0d9488;\n  color: #fff;\n  border: 0;\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}`,
    js: `let count = 0;\ndocument.getElementById('btn').addEventListener('click', (e) => {\n  count += 1;\n  e.target.textContent = 'Diklik ' + count + 'x';\n  console.log('Tombol diklik:', count);\n});`,
  },
  css: {
    html: `<div class="grid">\n  <div class="box">Box 1</div>\n  <div class="box accent">Box 2</div>\n  <div class="box">Box 3</div>\n</div>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f8fafc;\n  padding: 24px;\n  margin: 0;\n}\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.box {\n  background: #e2e8f0;\n  color: #0f172a;\n  padding: 28px 12px;\n  border-radius: 14px;\n  text-align: center;\n  font-weight: 800;\n}\n.box.accent {\n  background: #0d9488;\n  color: #fff;\n}`,
    js: `// Coba ubah grid-template-columns atau warna di tab CSS`,
  },
  javascript: {
    html: `<div class="app">\n  <h3>Kalkulator Mini JS</h3>\n  <button id="run">Acak Angka</button>\n  <p id="out">Tekan tombol untuk menjalankan JavaScript.</p>\n</div>`,
    css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f8fafc;\n  padding: 24px;\n  margin: 0;\n}\n.app {\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 14px;\n  padding: 20px;\n}\nbutton {\n  background: #0d9488;\n  color: #fff;\n  border: 0;\n  padding: 8px 16px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}`,
    js: `const out = document.getElementById('out');\nconsole.log('Playground JS siap digunakan.');\ndocument.getElementById('run').addEventListener('click', () => {\n  const n = Math.floor(Math.random() * 100) + 1;\n  const status = n % 2 === 0 ? 'Genap' : 'Ganjil';\n  out.textContent = 'Angka: ' + n + ' (' + status + ')';\n  console.log('Hasil:', n, status);\n});`,
  },
};

export function WebPlayground({ trackId }: WebPlaygroundProps) {
  const starter = STARTER_HTML[trackId] ?? STARTER_HTML.html;
  const [tab, setTab] = useState<'html' | 'css' | 'js'>(
    trackId === 'css' ? 'css' : trackId === 'javascript' ? 'js' : 'html',
  );
  const [rightTab, setRightTab] = useState<'preview' | 'console'>('preview');
  const [previewDark, setPreviewDark] = useState(false);
  const [html, setHtml] = useState(starter.html);
  const [css, setCss] = useState(starter.css);
  const [js, setJs] = useState(starter.js);
  const [runKey, setRunKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<ConsoleEntry[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as { source?: string; level?: string; text?: string } | null;
      if (!data || data.source !== 'goschool-playground' || typeof data.text !== 'string') return;
      const level: ConsoleEntry['level'] =
        data.level === 'error' ? 'error' : data.level === 'warn' ? 'warn' : 'log';
      setLogs((prev) => [...prev.slice(-49), { level, text: data.text ?? '' }]);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const srcDoc = useMemo(() => {
    const bridge = `<script>
(function(){
  const send = (level, args) => {
    const text = args.map((a) => {
      if (typeof a === 'string') return a;
      try { return JSON.stringify(a); } catch { return String(a); }
    }).join(' ');
    try { parent.postMessage({ source: 'goschool-playground', level, text }, '*'); } catch {}
  };
  ['log','warn','error'].forEach((lvl) => {
    const orig = console[lvl] ? console[lvl].bind(console) : () => {};
    console[lvl] = (...args) => { orig(...args); send(lvl, args); };
  });
  window.addEventListener('error', (e) => {
    send('error', [e.message || 'Runtime error']);
  });
})();
</script>`;
    const darkStyle = previewDark
      ? `<style>html,body{background:#0f172a !important;color:#e2e8f0 !important;}</style>`
      : '';
    return `<!doctype html><html lang="id"><head><meta charset="utf-8">${bridge}<style>${css}</style>${darkStyle}</head><body>${html}<script>try{${js}}catch(err){console.error(String(err));document.body.insertAdjacentHTML('beforeend','<pre style="color:#b91c1c;background:#fef2f2;padding:10px;border-radius:8px;margin-top:12px;">'+String(err)+'</pre>');}</script></body></html>`;
  }, [html, css, js, previewDark]);

  const handleRun = () => {
    setLogs([]);
    setRunKey((k) => k + 1);
  };

  const handleReset = () => {
    setHtml(starter.html);
    setCss(starter.css);
    setJs(starter.js);
    setLogs([]);
    setRunKey((k) => k + 1);
  };

  const activeValue = tab === 'html' ? html : tab === 'css' ? css : js;
  const setActiveValue = (next: string) => {
    if (tab === 'html') setHtml(next);
    else if (tab === 'css') setCss(next);
    else setJs(next);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = logs.filter((l) => l.level === 'error').length;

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
              Edit kode langsung di browser • tekan Ctrl+Enter untuk menjalankan
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#475569] transition hover:bg-[#F1F5F9]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Disalin
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Salin
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#475569] transition hover:bg-[#F1F5F9]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-black text-white transition hover:bg-teal-700"
          >
            <Play className="h-3.5 w-3.5" /> Jalankan
          </button>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-2">
        <div className="flex flex-col border-b border-[#E2E8F0] lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 pt-2">
            <div className="flex gap-1">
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
            <span className="pb-1.5 pr-1 font-mono text-[10px] font-semibold uppercase text-slate-500">
              {tab === 'js' ? 'script.js' : tab === 'css' ? 'style.css' : 'index.html'}
            </span>
          </div>
          <textarea
            value={activeValue}
            onChange={(e) => setActiveValue(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleRun();
              }
            }}
            spellCheck={false}
            aria-label={`Editor ${tab.toUpperCase()}`}
            className="h-64 w-full resize-none bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none sm:text-[13px]"
          />
        </div>

        <div className="flex flex-col bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 pt-2">
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setRightTab('preview')}
                className={`rounded-t-lg px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide transition ${
                  rightTab === 'preview'
                    ? 'bg-slate-800 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Live Preview
              </button>
              <button
                type="button"
                onClick={() => setRightTab('console')}
                className={`inline-flex items-center gap-1.5 rounded-t-lg px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wide transition ${
                  rightTab === 'console'
                    ? 'bg-slate-800 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Terminal className="h-3 w-3" />
                Console
                {logs.length > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-black leading-none ${
                      errorCount > 0 ? 'bg-rose-500 text-white' : 'bg-teal-600 text-white'
                    }`}
                  >
                    {logs.length}
                  </span>
                )}
              </button>
            </div>
            <div className="flex items-center gap-1 pb-1.5">
              {rightTab === 'preview' ? (
                <button
                  type="button"
                  onClick={() => setPreviewDark((d) => !d)}
                  title={previewDark ? 'Ubah latar preview ke terang' : 'Ubah latar preview ke gelap'}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-slate-100"
                >
                  {previewDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setLogs([])}
                  title="Bersihkan console"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-slate-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <iframe
            ref={iframeRef}
            key={runKey}
            title="GoSchool Web Playground"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            className={`h-64 w-full ${previewDark ? 'bg-slate-900' : 'bg-white'} ${
              rightTab === 'preview' ? 'block' : 'hidden'
            }`}
          />

          <div
            className={`h-64 w-full overflow-y-auto bg-slate-950 p-3 font-mono text-xs ${
              rightTab === 'console' ? 'block' : 'hidden'
            }`}
          >
            {logs.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center text-slate-500">
                Belum ada output console.log(). Klik Jalankan atau interaksi dengan tombol di tab Live Preview.
              </div>
            ) : (
              <div className="space-y-1.5">
                {logs.map((entry, idx) => (
                  <div
                    key={`${entry.level}-${idx}`}
                    className={`rounded-lg px-2.5 py-1.5 ${
                      entry.level === 'error'
                        ? 'bg-rose-500/15 text-rose-300'
                        : entry.level === 'warn'
                          ? 'bg-amber-500/15 text-amber-200'
                          : 'bg-slate-900 text-teal-200'
                    }`}
                  >
                    <span className="mr-2 select-none text-[10px] font-bold uppercase opacity-70">
                      {entry.level}
                    </span>
                    <span className="break-words">{entry.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
