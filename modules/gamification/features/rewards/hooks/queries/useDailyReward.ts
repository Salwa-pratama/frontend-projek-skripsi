"use client";

import { useQuery } from "@tanstack/react-query";
import { rewardService } from "../../services/reward.service";
import { rewardKeys } from "../reward.keys";

/** Hadiah harian user; polling 30s agar status available/next_claim_at update. */
export function useDailyReward() {
  return useQuery({
    queryKey: rewardKeys.daily(),
    queryFn: rewardService.getDailyReward,
    staleTime: 30_000,
    refetchInterval: 30_000,
    retry: 0,
  });
}
