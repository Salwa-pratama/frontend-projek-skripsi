'use client';

import { useQuery } from '@tanstack/react-query';
import { leaderboardService } from '../../services/leaderboard.service';
import { leaderboardKeys } from '../leaderboard.keys';

/** Hanya fetch saat modal dibuka. */
export function useLeaderboard(enabled: boolean) {
  return useQuery({
    queryKey: leaderboardKeys.all,
    queryFn: leaderboardService.getLeaderboard,
    enabled,
    staleTime: 15_000,
    retry: 0,
  });
}
