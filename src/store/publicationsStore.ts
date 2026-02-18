/**
 * Publications Zustand store.
 *
 * Handles: publications list, search query, loading, error.
 * Search is debounced at the component level; the store just stores the result.
 */
import { create } from 'zustand';
import { Publication } from '../types';
import { fetchPublications } from '../services/api';

interface PublicationsState {
  publications: Publication[];
  searchQuery: string;
  isLoading: boolean;
  error: string | null;

  setSearchQuery: (query: string) => void;
  loadPublications: (query?: string) => Promise<void>;
}

export const usePublicationsStore = create<PublicationsState>((set) => ({
  // ── Initial state ──────────────────────────────────────────────────────────
  publications: [],
  searchQuery: '',
  isLoading: false,
  error: null,

  // ── Actions ────────────────────────────────────────────────────────────────

  setSearchQuery: (query) => set({ searchQuery: query }),

  loadPublications: async (query) => {
    set({ isLoading: true, error: null });
    try {
      const publications = await fetchPublications(query);
      set({ publications, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      set({ error: message, isLoading: false });
    }
  },
}));
