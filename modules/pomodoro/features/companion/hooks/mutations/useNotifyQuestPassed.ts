'use client';

import { useMutation } from '@tanstack/react-query';
import { companionService } from '../../services/companion.service';

/** Fire-and-forget: beri tahu robot bahwa quest lulus. */
export function useNotifyQuestPassed() {
  return useMutation({
    mutationFn: companionService.notifyQuestPassed,
    retry: 0,
  });
}
