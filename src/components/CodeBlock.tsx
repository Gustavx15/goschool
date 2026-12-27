import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Check, Copy, Play, Trash2 } from 'lucide-react';
import { copyTextSafely } from '../utils/clipboard';
import { playTap } from '../utils/sound';
import {
  inferRunnerLangFromLabel,
  loadSavedNotes,
  makeNoteId,
  openInLiveRunner,
  removeSavedNote,
  subscribeSavedNotes,
  upsertSavedNote,
} from '../utils/bookmarks';

interface CodeBlockProps {
  code: string;
  label?: string;
  soundEnabled?: boolean;
}

const KEYWORDS = new Set([
  'import', 'export', 'from', 'const', 'let', 'var', 'function', 'return', 'if', 'elif', 'else',
  'for', 'while', 'def', 'class', 'async', 'await', 'try', 'except', 'catch', 'finally', 'throw',
  'new', 'true', 'false', 'True', 'False', 'None', 'null', 'undefined', 'nil', 'void', 'int',
  'float', 'double', 'bool', 'boolean', 'string', 'String', 'struct', 'enum', 'impl', 'fn', 'pub',
  'mut', 'match', 'switch', 'case', 'default', 'break', 'continue', 'package', 'func', 'go', 'defer',
  'type', 'interface', 'extends', 'implements', 'public', 'private', 'protected', 'static', 'final',
  'readonly', 'override', 'sealed', 'val', 'when', 'guard', 'protocol', 'extension', 'factory',
  'required', 'late', 'with', 'as', 'in', 'of', 'is', 'using', 'namespace', 'record', 'auto',
  'template', 'typename', 'std', 'include', 'typedef', 'sizeof', 'SELECT', 'FROM', 'WHERE', 'JOIN',
  'LEFT', 'INNER', 'ON', 'GROUP', 'BY', 'HAVING', 'ORDER', 'DESC', 'ASC', 'LIMIT', 'INSERT', 'INTO',
  'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'INDEX', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES',
  'UNIQUE', 'NOT', 'NULL', 'AND', 'OR', 'AS', 'CASE', 'WHEN', 'THEN', 'END', 'WITH', 'DISTINCT',
  'BEGIN', 'COMMIT', 'ROLLBACK', 'EXISTS', 'BETWEEN', 'LIKE', 'EXPLAIN', 'ANALYZE', 'COUNT', 'AVG',
  'SUM', 'RANK', 'OVER', 'yield', 'lambda', 'echo', 'use', 'php', 'satisfies', 'typeof', 'keyof',
  'FROM', 'RUN', 'COPY', 'WORKDIR', 'EXPOSE', 'CMD', 'USER', 'ENV', 'HEALTHCHECK', 'VALUES',
  'git', 'docker', 'npm', 'npx', 'node',
]);

interface Token {
  text: string;
  cls: string;
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(\/\/.*$|#(?!!|\{).*$|--\s.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[a-zA-Z][a-zA-Z0-9-]*|\/>|@[a-zA-Z_][a-zA-Z0-9_-]*|\b\d+(?:\.\d+)?(?:px|rem|em|vw|vh|%)?\b|\b[A-Za-z_][A-Za-z0-9_-]*\b(?=\s*:)|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(line)) !== null) {
    if (m.index > last) {
      tokens.push({ text: line.slice(last, m.index), cls: 'text-slate-200' });
    }
    const tok = m[0];
    if (tok.startsWith('//') || tok.startsWith('#') || tok.startsWith('--')) {
      tokens.push({ text: tok, cls: 'text-slate-500 italic' });
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      tokens.push({ text: tok, cls: 'text-emerald-300' });
    } else if (tok.startsWith('<') || tok === '/>') {
      tokens.push({ text: tok, cls: 'text-rose-300 font-semibold' });
    } else if (tok.startsWith('@')) {
      tokens.push({ text: tok, cls: 'text-violet-300 font-semibold' });
    } else if (/^\d/.test(tok)) {
      tokens.push({ text: tok, cls: 'text-amber-300' });
    } else if (KEYWORDS.has(tok)) {
      tokens.push({ text: tok, cls: 'text-sky-300 font-semibold' });
    } else if (line[m.index + tok.length] === ':' && !line.trimStart().startsWith('class')) {
      tokens.push({ text: tok, cls: 'text-cyan-200' });
    } else {
      tokens.push({ text: tok, cls: 'text-slate-100' });
    }
    last = regex.lastIndex;
  }
  if (last < line.length) {
    tokens.push({ text: line.slice(last), cls: 'text-slate-200' });
  }
  return tokens;
}

export function CodeBlock({ code, label, soundEnabled = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [savedText, setSavedText] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const noteId = useMemo(() => makeNoteId(label ?? 'Kode GoSchool', code), [label, code]);
  const lines = useMemo(() => code.split('\n').map(tokenizeLine), [code]);

  useEffect(() => {
    const sync = () => {
      const found = loadSavedNotes().find((n) => n.id === noteId);
      setIsBookmarked(Boolean(found));
      if (found) setSavedText(found.note);
    };
    sync();
    return subscribeSavedNotes(sync);
  }, [noteId]);

  const handleCopy = async () => {
    const ok = await copyTextSafely(code);
    if (!ok) return;
    setCopied(true);
    playTap(soundEnabled);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleTry = () => {
    playTap(soundEnabled);
    const runnerLang = inferRunnerLangFromLabel(label ?? '', code);
    openInLiveRunner(runnerLang, code);
  };

  const handleSaveNote = () => {
    playTap(soundEnabled);
    upsertSavedNote({
      id: noteId,
      label: label ?? 'Potongan Kode',
      code,
      note: savedText.trim() || 'Ditandai untuk dipelajari ulang.',
    });
    setNoteOpen(false);
  };

  const handleDeleteNote = () => {
    playTap(soundEnabled);
    removeSavedNote(noteId);
    setSavedText('');
    setNoteOpen(false);
  };

  const showRunnerBtn = Boolean(
    label &&
      !/sql|mongo|git|docker|linux|bash|terminal/i.test(label),
  );

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#1E293B] bg-[#0F172A] text-slate-100 shadow-sm">
      {label && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 bg-[#131D31] px-4 py-2 text-xs font-bold text-slate-400">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex shrink-0 gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </span>
            <span className="ml-1 truncate font-mono text-[11px]">{label}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {showRunnerBtn && (
              <button
                type="button"
                onClick={handleTry}
                className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-teal-500"
              >
                <Play className="h-3 w-3" /> Coba
              </button>
            )}
            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              title="Tandai & tulis catatan pribadi"
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                isBookmarked
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal-400" /> Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Salin
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {noteOpen && (
        <div className="border-b border-slate-700/80 bg-slate-900/95 px-4 py-3">
          <div className="mb-1.5 text-[11px] font-bold text-amber-300">
            Catatan Pribadi (tersimpan lokal di browser)
          </div>
          <textarea
            value={savedText}
            onChange={(e) => setSavedText(e.target.value)}
            rows={2}
            placeholder="Tulis pengingat singkat untuk potongan kode ini..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-slate-100 outline-none focus:border-amber-400"
          />
          <div className="mt-2 flex items-center justify-end gap-2">
            {isBookmarked && (
              <button
                type="button"
                onClick={handleDeleteNote}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-950/70 px-2.5 py-1 text-[11px] font-bold text-rose-300 hover:bg-rose-900/70"
              >
                <Trash2 className="h-3 w-3" /> Hapus
              </button>
            )}
            <button
              type="button"
              onClick={handleSaveNote}
              className="rounded-lg bg-amber-500 px-3 py-1 text-[11px] font-black text-slate-950 hover:bg-amber-400"
            >
              Simpan Catatan
            </button>
          </div>
        </div>
      )}

      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-relaxed">
        <code>
          {lines.map((lineTokens, li) => (
            <div key={li}>
              {lineTokens.length === 0
                ? '\u00A0'
                : lineTokens.map((t, ti) => (
                    <span key={ti} className={t.cls}>
                      {t.text}
                    </span>
                  ))}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
