import { internalClient } from '@/lib/api-client';
import { getServerTimeRemaining, isServerDateActive } from '@/lib/server-date';
import type { HeartsResponse, UIHearts } from '../types/hearts.types';

function transformHearts(data: HeartsResponse): UIHearts {
  const is_unlimited = isServerDateActive(data.unlimited_until);
  const is_full = data.hearts >= data.max_hearts;
  
  let time_until_refill: number | null = null;
  if (data.next_refill_at && !is_unlimited && !is_full) {
    time_until_refill = getServerTimeRemaining(data.next_refill_at);
  }

  return {
    hearts: data.hearts,
    max_hearts: data.max_hearts,
    next_refill_at: data.next_refill_at,
    unlimited_until: data.unlimited_until,
    is_unlimited,
    is_full,
    time_until_refill,
  };
}

export const heartsService = {
  async getHearts(): Promise<UIHearts> {
    const { data } = await internalClient.get<HeartsResponse>('/hearts');
    return transformHearts(data);
  },
};