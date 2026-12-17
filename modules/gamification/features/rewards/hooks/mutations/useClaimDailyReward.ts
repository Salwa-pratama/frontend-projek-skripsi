"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rewardService } from "../../services/reward.service";
import { rewardKeys } from "../reward.keys";
import { profileKeys } from "@/modules/gamification/features/profile/hooks/profile.keys";
import { leaderboardKeys } from "@/modules/gamification/features/leaderboard/hooks/leaderboard.keys";

/**
 * Mutation klaim hadiah harian.
 * Invalidate: daily reward, profil (koin), leaderboard (koin).
 */
export function useClaimDailyReward() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => rewardService.claimDailyReward(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: rewardKeys.daily() });
      queryClient.invalidateQueries({ queryKey: profileKeys.all });
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.all });
    },
  });
}
