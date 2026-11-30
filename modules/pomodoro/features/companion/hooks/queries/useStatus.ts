'use client';

import { useQuery } from '@tanstack/react-query';
import { companionService } from '../../services/companion.service';
import { companionKeys } from '../companion.keys';

/** Status robot + timer; polling 1 detik seperti versi lama. */
export function useStatus() {
  return useQuery({
    queryKey: companionKeys.status,
    queryFn: companionService.getStatus,
    refetchInterval: 1_000,
    retry: 0,
  });
}
