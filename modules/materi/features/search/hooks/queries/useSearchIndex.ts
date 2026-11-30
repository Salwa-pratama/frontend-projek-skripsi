'use client';

import { useQuery } from '@tanstack/react-query';
import { searchService } from '../../services/search.service';
import { searchKeys } from '../search.keys';

/** Indeks statis: cache selamanya, fetch pertama saat dialog dibuka. */
export function useSearchIndex(enabled: boolean) {
  return useQuery({
    queryKey: searchKeys.index,
    queryFn: searchService.getIndex,
    enabled,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 0,
  });
}
