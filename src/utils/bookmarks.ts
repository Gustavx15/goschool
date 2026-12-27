export interface SavedNoteItem {
  id: string;
  label: string;
  code?: string;
  note: string;
  updatedAt: number;
}

const STORAGE_KEY = 'goschool_saved_notes_v1';
const EVENT_NAME = 'goschool:notes-changed';

export function makeNoteId(label: string, code = ''): string {
  const raw = `${label.trim()}::${code.trim().slice(0, 120)}`;
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `note-${(hash >>> 0).toString(36)}`;
}

export function loadSavedNotes(): SavedNoteItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedNotes(items: SavedNoteItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch {
    // abaikan bila storage penuh/diblokir
  }
}

export function upsertSavedNote(item: Omit<SavedNoteItem, 'updatedAt'>): SavedNoteItem[] {
  const current = loadSavedNotes();
  const nextItem: SavedNoteItem = { ...item, updatedAt: Date.now() };
  const idx = current.findIndex((n) => n.id === item.id);
  const next = idx >= 0 ? current.map((n, i) => (i === idx ? nextItem : n)) : [nextItem, ...current];
  saveSavedNotes(next);
  return next;
}

export function removeSavedNote(id: string): SavedNoteItem[] {
  const next = loadSavedNotes().filter((n) => n.id !== id);
  saveSavedNotes(next);
  return next;
}

export function subscribeSavedNotes(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_NAME, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENT_NAME, cb);
    window.removeEventListener('storage', cb);
  };
}

export function inferRunnerLangFromLabel(label = '', code = ''): string {
  const l = label.toLowerCase();
  if (l.includes('typescript') || /\.(ts|tsx)\b/.test(l)) return 'typescript';
  if (l.includes('javascript') || /\.(js|jsx|mjs)\b/.test(l) || l.includes('node')) return 'javascript';
  if (l.includes('html') || l.includes('svg')) return 'html';
  if (l.includes('css') || l.includes('tailwind')) return 'css';
  if (l.includes('python') || /\.py\b/.test(l)) return 'python';
  if (l.includes('php') || /\.php\b/.test(l)) return 'php';
  if (l.includes('java ') || l.endsWith('java') || /\.java\b/.test(l)) return 'java';
  if (l.includes('c++') || l.includes('cpp') || /\.cpp\b/.test(l)) return 'cpp';
  if (l.includes('c#') || l.includes('csharp') || /\.cs\b/.test(l)) return 'csharp';
  if (/\bc\b/.test(l) || /\.c\b/.test(l)) return 'c';
  if (l.includes('rust') || /\.rs\b/.test(l)) return 'rust';
  if (l.includes('go ') || l.endsWith('go') || /\.go\b/.test(l)) return 'go';
  if (l.includes('ruby') || /\.rb\b/.test(l)) return 'ruby';
  if (l.includes('kotlin') || /\.kt\b/.test(l)) return 'kotlin';
  if (l.includes('swift') || /\.swift\b/.test(l)) return 'swift';
  if (l.includes('dart') || l.includes('flutter') || /\.dart\b/.test(l)) return 'dart';

  // Fallback deteksi sederhana dari isi kode
  const c = code.trim();
  if (c.startsWith('<?php')) return 'php';
  if (c.startsWith('#include')) return c.includes('iostream') || c.includes('std::') ? 'cpp' : 'c';
  if (c.startsWith('package main')) return 'go';
  if (c.includes('fn main()')) return 'rust';
  if (c.includes('public static void main')) return 'java';
  if (c.includes('<!DOCTYPE') || /^<[a-z]+[\s>]/i.test(c)) return 'html';
  return 'javascript';
}

export function openInLiveRunner(lang: string, code: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('goschool:open-runner', {
      detail: { lang, code },
    }),
  );
}
