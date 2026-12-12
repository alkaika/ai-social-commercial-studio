import { create } from 'zustand';
import { DEFAULT_WRITER, normalizeWriterModel, type WriterModelId } from '@/config/pricing';

interface Prefs { lastWriter: WriterModelId; setLastWriter: (m: WriterModelId) => void; }
export const usePrefs = create<Prefs>((set) => ({
  lastWriter: DEFAULT_WRITER,
  setLastWriter: (m) => {
    try { localStorage.setItem('studio.lastWriter', m); } catch {}
    set({ lastWriter: m });
  },
}));
// hydrate — normalizeWriterModel maps retired spark-* ids (stored before the
// 2026-12-12 writer change) back to the default writer.
if (typeof window !== 'undefined') {
  try {
    const v = localStorage.getItem('studio.lastWriter');
    if (v) usePrefs.setState({ lastWriter: normalizeWriterModel(v) });
  } catch {}
}
