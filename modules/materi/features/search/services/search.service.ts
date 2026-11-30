import type { SearchEntry } from '@/lib/types';

export const searchService = {
  async getIndex(): Promise<SearchEntry[]> {
    const response = await fetch('/data/search-index.json');
    if (!response.ok) {
      throw new Error('Gagal memuat indeks pencarian');
    }
    return (await response.json()) as SearchEntry[];
  },
};
