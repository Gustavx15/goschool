import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  BookOpen,
  CalendarCheck,
  Compass,
  Database,
  FlaskConical,
  Keyboard,
  Puzzle,
  Sparkles,
  Terminal,
  Timer,
  Wrench,
} from 'lucide-react';
import type { Track } from '../data/types';
import type { RefLang } from '../data/referenceData';
import { CodeScrambleTool } from './CodeScrambleTool';
import { DailyPromptTool } from './DailyPromptTool';
import { AlgoVisualizerTool } from './AlgoVisualizerTool';
import { SqlPlaygroundTool } from './SqlPlaygroundTool';
import { DevToolsPanel } from './DevToolsPanel';
import { SyntaxCompareTool } from './SyntaxCompareTool';
import { BigOReferenceTool } from './BigOReferenceTool';
import { ReferenceView } from './ReferenceView';
import { LiveRunnerTool, type RunnerLang } from './LiveRunnerTool';
import { SavedNotesView } from './SavedNotesView';

export interface RunnerSeed {
  lang: RunnerLang;
  code: string;
  nonce: number;
}

interface LabViewProps {
  tracks: Track[];
  activeTrackId: string;
  onAwardXp: (amount: number, reason: string) => void;
  onOpenTypingDrill: () => void;
  onOpenTimeAttack: () => void;
  onOpenPlacementTest: () => void;
  externalRunnerSeed?: RunnerSeed | null;
}

type MainTab = 'latihan' | 'runner' | 'referensi' | 'catatan' | 'devtools' | 'konsep';
type LatihanTool = 'scramble' | 'daily' | 'algo' | 'sql';
type KonsepTool = 'compare' | 'bigo';

const REF_TO_RUNNER_LANG: Partial<Record<RefLang, RunnerLang>> = {
  html: 'html',
  css: 'css',
  tailwind: 'html',
  js: 'javascript',
  nodejs: 'javascript',
  react: 'javascript',
  nextjs: 'typescript',
  typescript: 'typescript',
  vue: 'html',
  python: 'python',
  php: 'php',
  laravel: 'php',
  java: 'java',
  c: 'c',
  cpp: 'cpp',
  csharp: 'csharp',
  go: 'go',
  rust: 'rust',
  ruby: 'ruby',
  kotlin: 'kotlin',
  swift: 'swift',
  dart: 'dart',
  flutter: 'dart',
};

export function LabView({
  tracks,
  activeTrackId,
  onAwardXp,
  onOpenTypingDrill,
  onOpenTimeAttack,
  onOpenPlacementTest,
  externalRunnerSeed,
}: LabViewProps) {
  const [mainTab, setMainTab] = useState<MainTab>('latihan');
  const [latihanTool, setLatihanTool] = useState<LatihanTool>('scramble');
  const [konsepTool, setKonsepTool] = useState<KonsepTool>('compare');
  const [runnerSeed, setRunnerSeed] = useState<RunnerSeed | null>(null);
  const lastExternalNonce = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (externalRunnerSeed && externalRunnerSeed.nonce !== lastExternalNonce.current) {
      lastExternalNonce.current = externalRunnerSeed.nonce;
      setRunnerSeed(externalRunnerSeed);
      setMainTab('runner');
    }
  }, [externalRunnerSeed]);

  const handleTryInRunner = (lang: RefLang, code: string) => {
    if (lang === 'sql') {
      setMainTab('latihan');
      setLatihanTool('sql');
      return;
    }
    const targetLang = REF_TO_RUNNER_LANG[lang] ?? 'javascript';
    setRunnerSeed({
      lang: targetLang,
      code,
      nonce: Date.now(),
    });
    setMainTab('runner');
  };

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-7 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
              <FlaskConical className="h-5 w-5" />
            </span>
            <h1 className="text-2xl font-black tracking-tight text-[#1E293B] sm:text-3xl">
              Lab &amp; Alat Belajar
            </h1>
          </div>
          <p className="mt-1 text-sm font-semibold text-[#64748B]">
            Ruang praktik interaktif, Live Runner multi-bahasa, Ensiklopedia Reference 28/28 track, dan Catatan Pribadi.
          </p>
        </div>

        <div className="flex w-full gap-1 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1 sm:w-auto sm:flex-wrap sm:overflow-visible">
          {(
            [
              { id: 'latihan', label: 'Latihan', icon: Puzzle },
              { id: 'runner', label: 'Live Runner', icon: Terminal },
              { id: 'referensi', label: 'Ensiklopedia', icon: BookOpen },
              { id: 'catatan', label: 'Catatan', icon: Bookmark },
              { id: 'devtools', label: 'Dev Tools', icon: Wrench },
              { id: 'konsep', label: 'Konsep', icon: ArrowLeftRight },
            ] as { id: MainTab; label: string; icon: typeof Puzzle }[]
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setMainTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-black transition ${
                  mainTab === t.id
                    ? 'bg-white text-teal-700 shadow-sm'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {mainTab === 'latihan' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={onOpenTypingDrill}
              className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left transition hover:border-teal-400"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Keyboard className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-black text-[#1E293B]">Ketik Kode</div>
                <div className="text-[11px] font-medium text-[#64748B]">Latih WPM &amp; akurasi sintaks</div>
              </div>
            </button>
            <button
              type="button"
              onClick={onOpenTimeAttack}
              className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left transition hover:border-amber-400"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Timer className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-black text-[#1E293B]">Time Attack (60s)</div>
                <div className="text-[11px] font-medium text-[#64748B]">Kuis kilat uji refleks</div>
              </div>
            </button>
            <button
              type="button"
              onClick={onOpenPlacementTest}
              className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left transition hover:border-sky-400"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-black text-[#1E293B]">Tes Penempatan</div>
                <div className="text-[11px] font-medium text-[#64748B]">Rekomendasi jalur pemula</div>
              </div>
            </button>
          </div>

          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
            <div className="mb-4 flex flex-wrap gap-1.5 border-b border-[#E2E8F0] pb-3">
              {(
                [
                  { id: 'scramble', label: 'Code Scramble', icon: Puzzle },
                  { id: 'daily', label: 'Daily Prompt', icon: CalendarCheck },
                  { id: 'algo', label: 'Visualizer Algoritma', icon: Sparkles },
                  { id: 'sql', label: 'SQL Playground', icon: Database },
                ] as { id: LatihanTool; label: string; icon: typeof Puzzle }[]
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLatihanTool(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      latihanTool === item.id
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {latihanTool === 'scramble' && (
              <CodeScrambleTool
                tracks={tracks}
                activeTrackId={activeTrackId}
                onAwardXp={onAwardXp}
              />
            )}
            {latihanTool === 'daily' && (
              <DailyPromptTool tracks={tracks} onAwardXp={onAwardXp} />
            )}
            {latihanTool === 'algo' && <AlgoVisualizerTool />}
            {latihanTool === 'sql' && <SqlPlaygroundTool />}
          </div>
        </div>
      )}

      {mainTab === 'runner' && (
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
          <LiveRunnerTool
            initialLang={runnerSeed?.lang}
            initialCode={runnerSeed?.code}
            initialNonce={runnerSeed?.nonce}
          />
        </div>
      )}

      {mainTab === 'referensi' && (
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
          <ReferenceView onTryInRunner={handleTryInRunner} />
        </div>
      )}

      {mainTab === 'catatan' && (
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
          <SavedNotesView />
        </div>
      )}

      {mainTab === 'devtools' && (
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
          <DevToolsPanel />
        </div>
      )}

      {mainTab === 'konsep' && (
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
          <div className="mb-4 flex flex-wrap gap-1.5 border-b border-[#E2E8F0] pb-3">
            <button
              type="button"
              onClick={() => setKonsepTool('compare')}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                konsepTool === 'compare'
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
              }`}
            >
              Perbandingan Sintaks
            </button>
            <button
              type="button"
              onClick={() => setKonsepTool('bigo')}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                konsepTool === 'bigo'
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-teal-300'
              }`}
            >
              Kompleksitas Big-O
            </button>
          </div>
          {konsepTool === 'compare' ? <SyntaxCompareTool /> : <BigOReferenceTool />}
        </div>
      )}
    </section>
  );
}

export default LabView;
