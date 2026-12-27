import { useEffect, useState } from 'react';
import { Bookmark, Play, Trash2 } from 'lucide-react';
import {
  inferRunnerLangFromLabel,
  loadSavedNotes,
  openInLiveRunner,
  removeSavedNote,
  subscribeSavedNotes,
  type SavedNoteItem,
} from '../utils/bookmarks';

export function SavedNotesView() {
  const [notes, setNotes] = useState<SavedNoteItem[]>(() => loadSavedNotes());

  useEffect(() => {
    const sync = () => setNotes(loadSavedNotes());
    return subscribeSavedNotes(sync);
  }, []);

  if (notes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center">
        <Bookmark className="mx-auto mb-2 h-8 w-8 text-[#94A3B8]" />
        <p className="text-sm font-black text-[#334155]">Belum ada bookmark atau catatan pribadi.</p>
        <p className="mt-1 text-xs text-[#64748B]">
          Klik ikon <b>Bookmark</b> di sudut kanan atas blok kode materi mana pun untuk menandai bagian yang ingin kamu ulang.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-black text-[#1E293B]">
            <Bookmark className="h-5 w-5 text-amber-500" fill="currentColor" />
            Catatan &amp; Bookmark Pribadi ({notes.length})
          </h2>
          <p className="text-xs font-medium text-[#64748B]">
            Tersimpan otomatis di browser ini agar mudah dibuka ulang saat belajar.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {notes.map((item) => (
          <article
            key={item.id}
            className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-black text-[#1E293B]">{item.label}</span>
              <span className="shrink-0 text-[10px] font-semibold text-[#94A3B8]">
                {new Date(item.updatedAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                })}
              </span>
            </div>

            <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
              {item.note}
            </p>

            {item.code && (
              <pre className="mt-2 max-h-40 overflow-auto rounded-xl bg-[#0F172A] p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                <code>{item.code}</code>
              </pre>
            )}

            <div className="mt-3 flex items-center justify-end gap-2">
              {item.code && !/sql|mongo|git|docker|linux|bash|terminal/i.test(item.label) && (
                <button
                  type="button"
                  onClick={() =>
                    openInLiveRunner(inferRunnerLangFromLabel(item.label, item.code), item.code ?? '')
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-teal-700"
                >
                  <Play className="h-3 w-3" /> Coba di Runner
                </button>
              )}
              <button
                type="button"
                onClick={() => removeSavedNote(item.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3 w-3" /> Hapus
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default SavedNotesView;
