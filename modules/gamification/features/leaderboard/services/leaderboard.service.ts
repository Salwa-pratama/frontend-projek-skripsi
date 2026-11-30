import { apiClient } from '@/lib/api-client';
import type { LeaderboardResponse } from '../types/leaderboard.types';

export const leaderboardService = {
  async getLeaderboard(): Promise<LeaderboardResponse> {
    const { data } = await apiClient.get<LeaderboardResponse>('/api/leaderboard');
    return data;
  },
};
