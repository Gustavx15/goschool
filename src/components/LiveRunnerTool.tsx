import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Globe,
  Laptop,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';

export type RunnerLang =
  | 'html'
  | 'css'
  | 'javascript'
  | 'python'
  | 'typescript'
  | 'php'
  | 'java'
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'go'
  | 'rust'
  | 'ruby'
  | 'kotlin'
  | 'swift'
  | 'dart';

interface RunnerConfig {
  id: RunnerLang;
  label: string;
  mode: 'local' | 'remote';
  pistonLang?: string;
  fileName: string;
  starter: string;
}

export const RUNNER_LANGS: RunnerConfig[] = [
  {
    id: 'html',
    label: 'HTML / CSS / JS',
    mode: 'local',
    fileName: 'index.html',
    starter: `<style>
  body { font-family: system-ui, sans-serif; padding: 16px; color: #0f172a; }
  button { background: #0d9488; color: white; border: 0; padding: 8px 14px; border-radius: 8px; cursor: pointer; }
</style>

<h2>Halo GoSchool!</h2>
<p id="pesan">Klik tombol di bawah untuk menguji JavaScript.</p>
<button onclick="document.getElementById('pesan').textContent = 'Mantap, kode berjalan di browser!'">
  Uji Interaksi
</button>`,
  },
  {
    id: 'css',
    label: 'CSS Preview',
    mode: 'local',
    fileName: 'style.css',
    starter: `.kartu {
  max-width: 300px;
  padding: 20px;
  border-radius: 14px;
  background: linear-gradient(135deg, #0d9488, #0284c7);
  color: white;
  font-family: system-ui, sans-serif;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);
}
.kartu h3 { margin: 0 0 6px; }
.kartu p { margin: 0; font-size: 14px; opacity: 0.92; }`,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    mode: 'local',
    fileName: 'main.js',
    starter: `const siswa = ["Raka", "Dina", "Budi", "Sari"];
const sapaan = siswa.map((nama, i) => \`\${i + 1}. Halo \${nama}!\`);

console.log("Daftar Sapaan:");
sapaan.forEach((baris) => console.log(baris));`,
  },
  {
    id: 'python',
    label: 'Python',
    mode: 'remote',
    pistonLang: 'python',
    fileName: 'main.py',
    starter: `nama = "Dina"
nilai = [85, 92, 78, 96]
rata = sum(nilai) / len(nilai)

print(f"Halo, {nama}!")
print(f"Rata-rata nilai: {rata:.1f}")`,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    mode: 'remote',
    pistonLang: 'typescript',
    fileName: 'main.ts',
    starter: `interface Siswa {
  nama: string;
  nilai: number;
}

const s: Siswa = { nama: "Raka", nilai: 90 };
console.log(\`Siswa: \${s.nama}, Nilai: \${s.nilai}\`);`,
  },
  {
    id: 'php',
    label: 'PHP',
    mode: 'remote',
    pistonLang: 'php',
    fileName: 'index.php',
    starter: `<?php
$nama = "Sari";
$angka = [10, 20, 30];
echo "Halo, $nama!\\n";
echo "Total: " . array_sum($angka) . "\\n";`,
  },
  {
    id: 'java',
    label: 'Java',
    mode: 'remote',
    pistonLang: 'java',
    fileName: 'Main.java',
    starter: `public class Main {
  public static void main(String[] args) {
    String nama = "Budi";
    System.out.println("Halo dari Java, " + nama + "!");
  }
}`,
  },
  {
    id: 'c',
    label: 'C',
    mode: 'remote',
    pistonLang: 'c',
    fileName: 'main.c',
    starter: `#include <stdio.h>

int main(void) {
  int a = 7, b = 5;
  printf("Halo C! %d + %d = %d\\n", a, b, a + b);
  return 0;
}`,
  },
  {
    id: 'cpp',
    label: 'C++',
    mode: 'remote',
    pistonLang: 'c++',
    fileName: 'main.cpp',
    starter: `#include <iostream>
using namespace std;

int main() {
  string nama = "Raka";
  cout << "Halo C++, " << nama << "!" << endl;
  return 0;
}`,
  },
  {
    id: 'csharp',
    label: 'C#',
    mode: 'remote',
    pistonLang: 'csharp',
    fileName: 'Program.cs',
    starter: `using System;

class Program {
  static void Main() {
    Console.WriteLine("Halo dari C# GoSchool!");
  }
}`,
  },
  {
    id: 'go',
    label: 'Go',
    mode: 'remote',
    pistonLang: 'go',
    fileName: 'main.go',
    starter: `package main

import "fmt"

func main() {
  fmt.Println("Halo dari Go!")
}`,
  },
  {
    id: 'rust',
    label: 'Rust',
    mode: 'remote',
    pistonLang: 'rust',
    fileName: 'main.rs',
    starter: `fn main() {
  let nama = "Dina";
  println!("Halo Rust, {}!", nama);
}`,
  },
  {
    id: 'ruby',
    label: 'Ruby',
    mode: 'remote',
    pistonLang: 'ruby',
    fileName: 'main.rb',
    starter: `nama = "Sari"
puts "Halo Ruby, #{nama}!"
3.times { |i| puts "Baris ke-#{i + 1}" }`,
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    mode: 'remote',
    pistonLang: 'kotlin',
    fileName: 'Main.kt',
    starter: `fun main() {
  val nama = "Raka"
  println("Halo Kotlin, $nama!")
}`,
  },
  {
    id: 'swift',
    label: 'Swift',
    mode: 'remote',
    pistonLang: 'swift',
    fileName: 'main.swift',
    starter: `let nama = "Dina"
print("Halo Swift, \\(nama)!")`,
  },
  {
    id: 'dart',
    label: 'Dart',
    mode: 'remote',
    pistonLang: 'dart',
    fileName: 'main.dart',
    starter: `void main() {
  final nama = 'Budi';
  print('Halo Dart, $nama!');
}`,
  },
];

const DEFAULT_API_URL =
  import.meta.env.VITE_RUNNER_API_URL ||
  `${'ht' + 'tps://'}emkc.org/api/v2/piston/execute`;

interface LiveRunnerToolProps {
  initialLang?: RunnerLang;
  initialCode?: string;
  initialNonce?: number;
}

interface RunOutput {
  logs: string[];
  stderr: string;
  status: 'idle' | 'ok' | 'error';
  elapsedMs: number | null;
  engineLabel: string;
}

function formatValue(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  try {
    return JSON.stringify(val, null, 2);
  } catch {
    return String(val);
  }
}

export function LiveRunnerTool({
  initialLang,
  initialCode,
  initialNonce,
}: LiveRunnerToolProps) {
  const [lang, setLang] = useState<RunnerLang>(initialLang ?? 'javascript');
  const [code, setCode] = useState<string>(() => {
    if (initialCode) return initialCode;
    return RUNNER_LANGS.find((l) => l.id === (initialLang ?? 'javascript'))?.starter ?? '';
  });
  const [stdin, setStdin] = useState('');
  const [running, setRunning] = useState(false);
  const [previewDoc, setPreviewDoc] = useState('');
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState<RunOutput>({
    logs: [],
    stderr: '',
    status: 'idle',
    elapsedMs: null,
    engineLabel: '',
  });
  const lastNonceRef = useRef<number | undefined>(initialNonce);

  const config = useMemo(
    () => RUNNER_LANGS.find((l) => l.id === lang) ?? RUNNER_LANGS[0],
    [lang],
  );

  // Handoff dari tombol "Coba di Runner" di Ensiklopedia Reference
  useEffect(() => {
    if (initialNonce !== undefined && initialNonce !== lastNonceRef.current) {
      lastNonceRef.current = initialNonce;
      if (initialLang) setLang(initialLang);
      if (initialCode !== undefined) setCode(initialCode);
      setOutput({ logs: [], stderr: '', status: 'idle', elapsedMs: null, engineLabel: '' });
      setPreviewDoc('');
    }
  }, [initialLang, initialCode, initialNonce]);

  const handleChangeLang = (nextLang: RunnerLang) => {
    setLang(nextLang);
    const nextCfg = RUNNER_LANGS.find((l) => l.id === nextLang);
    setCode(nextCfg?.starter ?? '');
    setOutput({ logs: [], stderr: '', status: 'idle', elapsedMs: null, engineLabel: '' });
    setPreviewDoc('');
  };

  const runLocalJs = () => {
    const start = performance.now();
    const logs: string[] = [];
    let stderr = '';
    let status: 'ok' | 'error' = 'ok';

    const fakeConsole = {
      log: (...args: unknown[]) => logs.push(args.map(formatValue).join(' ')),
      info: (...args: unknown[]) => logs.push(args.map(formatValue).join(' ')),
      warn: (...args: unknown[]) => logs.push(`[WARN] ${args.map(formatValue).join(' ')}`),
      error: (...args: unknown[]) => logs.push(`[ERROR] ${args.map(formatValue).join(' ')}`),
    };

    try {
      const fn = new Function('console', `"use strict";\n${code}`);
      const res = fn(fakeConsole);
      if (res !== undefined) logs.push(`=> ${formatValue(res)}`);
    } catch (err) {
      status = 'error';
      stderr = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    }

    const elapsedMs = Math.round(performance.now() - start);
    setOutput({
      logs: logs.length > 0 ? logs : status === 'ok' ? ['(Selesai tanpa output console.log)'] : [],
      stderr,
      status,
      elapsedMs,
      engineLabel: 'Browser Lokal (JS Engine)',
    });
  };

  const runLocalWeb = (isCssOnly: boolean) => {
    const start = performance.now();
    const bodyHtml = isCssOnly
      ? `<div class="kartu"><h3>Kartu Demo CSS</h3><p>Ubah kode CSS di panel kiri lalu tekan Jalankan.</p></div>\n<style>${code}</style>`
      : code;

    const wrapped = `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8" /></head>
<body>${bodyHtml}</body>
</html>`;

    setPreviewDoc(wrapped);
    setOutput({
      logs: ['Preview HTML/CSS dirender langsung di sandbox browser.'],
      stderr: '',
      status: 'ok',
      elapsedMs: Math.round(performance.now() - start),
      engineLabel: 'Browser Lokal (Sandbox iframe)',
    });
  };

  const runRemote = async () => {
    setRunning(true);
    const start = performance.now();
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(DEFAULT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          language: config.pistonLang,
          version: '*',
          files: [{ name: config.fileName, content: code }],
          stdin,
        }),
      });
      clearTimeout(timeout);

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        setOutput({
          logs: [],
          stderr: `Server compiler menolak permintaan (HTTP ${res.status}). ${
            text ? text.slice(0, 200) : 'Mungkin sedang terkena rate-limit publik.'
          }`,
          status: 'error',
          elapsedMs: Math.round(performance.now() - start),
          engineLabel: 'Remote Compiler API',
        });
        return;
      }

      const data = await res.json();
      const compileOut = data?.compile?.stdout ?? '';
      const compileErr = data?.compile?.stderr ?? '';
      const runOut = data?.run?.stdout ?? '';
      const runErr = data?.run?.stderr ?? '';
      const combinedOut = [compileOut, runOut].filter(Boolean).join('\n').trim();
      const combinedErr = [compileErr, runErr].filter(Boolean).join('\n').trim();
      const exitCode = data?.run?.code ?? 0;

      setOutput({
        logs: combinedOut
          ? combinedOut.split('\n')
          : combinedErr
            ? []
            : ['(Program selesai tanpa output)'],
        stderr: combinedErr,
        status: exitCode === 0 && !compileErr ? 'ok' : 'error',
        elapsedMs: Math.round(performance.now() - start),
        engineLabel: `Remote Compiler (${data?.language ?? config.pistonLang} ${data?.version ?? ''})`,
      });
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      setOutput({
        logs: [],
        stderr: isAbort
          ? 'Waktu tunggu habis (>15 detik). Periksa koneksi atau coba lagi.'
          : 'Tidak dapat terhubung ke server compiler publik (CORS/offline/rate-limit). Kamu tetap bisa menjalankan HTML, CSS, dan JavaScript secara instan di browser, atau memasang proxy backend sendiri lewat env VITE_RUNNER_API_URL.',
        status: 'error',
        elapsedMs: Math.round(performance.now() - start),
        engineLabel: 'Remote Compiler API',
      });
    } finally {
      setRunning(false);
    }
  };

  const handleRun = () => {
    if (running) return;
    if (lang === 'javascript') return runLocalJs();
    if (lang === 'html') return runLocalWeb(false);
    if (lang === 'css') return runLocalWeb(true);
    void runRemote();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // noop
    }
  };

  const isLocal = config.mode === 'local';
  const showIframe = lang === 'html' || lang === 'css';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-black text-[#1E293B]">
              Multi-Language Live Runner
            </h2>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#64748B]">
            HTML, CSS &amp; JavaScript jalan instan di browser. 13 bahasa backend/sistem dikirim ke server compiler (Piston API / custom proxy).
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
            isLocal
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-sky-50 text-sky-700'
          }`}
        >
          {isLocal ? <Laptop className="h-3.5 w-3.5" /> : <Globe className="h-3.5 w-3.5" />}
          {isLocal ? 'Lokal Browser · Instan & Offline' : 'Server Compiler · Butuh Internet'}
        </div>
      </div>

      {/* Pilihan Bahasa: scroll horizontal di HP agar editor langsung terlihat */}
      <div className="-mx-1 flex gap-1.5 overflow-x-auto border-b border-[#E2E8F0] px-1 pb-3 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {RUNNER_LANGS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleChangeLang(item.id)}
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition ${
              lang === item.id
                ? 'border-teal-600 bg-teal-600 text-white'
                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.mode === 'local' ? 'bg-emerald-400' : 'bg-sky-400'
              }`}
            />
            {item.label}
          </button>
        ))}
      </div>

      {/* Area Editor & Output */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="truncate text-xs font-black text-[#475569]">{config.fileName}</span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] font-bold text-[#475569] hover:border-teal-300"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Tersalin' : 'Salin'}
              </button>
              <button
                type="button"
                onClick={() => setCode(config.starter)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] font-bold text-[#475569] hover:border-teal-300"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
              <button
                type="button"
                onClick={handleRun}
                disabled={running}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1 text-[11px] font-black text-white transition hover:bg-teal-700 disabled:opacity-60"
              >
                {running ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                {running ? 'Menjalankan...' : 'Jalankan'}
              </button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleRun();
              }
            }}
            spellCheck={false}
            rows={14}
            className="w-full resize-y rounded-2xl border border-[#CBD5E1] bg-[#0F172A] p-3.5 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:border-teal-500"
          />

          {!isLocal && (
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#64748B]">
                Input Terminal (stdin — opsional)
              </label>
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={2}
                placeholder="Isi jika programmu membaca input dari keyboard..."
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 font-mono text-xs text-[#1E293B] outline-none focus:border-teal-500"
              />
            </div>
          )}

          <p className="text-[11px] text-[#64748B]">
            Pintasan: tekan <kbd className="rounded bg-[#F1F5F9] px-1 font-bold">Ctrl + Enter</kbd> untuk menjalankan kode.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#475569]">
              {showIframe ? 'Live Preview' : 'Output Terminal'}
            </span>
            <div className="flex items-center gap-2">
              {output.elapsedMs !== null && (
                <span className="text-[10px] font-bold text-[#64748B]">
                  {output.engineLabel} · {output.elapsedMs} ms
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setPreviewDoc('');
                  setOutput({ logs: [], stderr: '', status: 'idle', elapsedMs: null, engineLabel: '' });
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] font-bold text-[#475569] hover:border-rose-300 hover:text-rose-600"
              >
                <Trash2 className="h-3 w-3" />
                Bersihkan
              </button>
            </div>
          </div>

          {showIframe ? (
            <iframe
              title="Live Preview GoSchool"
              sandbox="allow-scripts"
              srcDoc={
                previewDoc ||
                '<p style="font-family:system-ui;color:#64748b;font-size:13px;padding:12px;">Tekan <b>Jalankan</b> untuk melihat hasil render langsung di sini.</p>'
              }
              className="min-h-[300px] w-full flex-1 rounded-2xl border border-[#CBD5E1] bg-white"
            />
          ) : (
            <div className="min-h-[300px] flex-1 overflow-auto rounded-2xl border border-[#CBD5E1] bg-[#0F172A] p-3.5 font-mono text-xs leading-relaxed">
              {output.status === 'idle' && (
                <p className="text-slate-400">
                  Output program akan tampil di sini setelah kamu menekan{' '}
                  <span className="font-bold text-teal-400">Jalankan</span>.
                </p>
              )}
              {output.logs.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap text-emerald-300">
                  {line}
                </div>
              ))}
              {output.stderr && (
                <div className="mt-2 whitespace-pre-wrap rounded-xl bg-rose-950/60 p-2.5 text-rose-300">
                  {output.stderr}
                </div>
              )}
            </div>
          )}

          {!isLocal && (
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-2.5 text-[11px] leading-relaxed text-sky-900">
              <b>Catatan Server Compiler:</b> Eksekusi bahasa backend/sistem memakai API publik Piston secara default. Untuk traffic ramai tanpa rate-limit, arahkan env <code className="rounded bg-white px-1">VITE_RUNNER_API_URL</code> ke endpoint proxy backend / Cloudflare Worker milikmu.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LiveRunnerTool;
