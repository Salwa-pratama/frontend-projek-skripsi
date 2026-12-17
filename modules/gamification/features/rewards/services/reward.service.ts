import { internalClient } from "@/lib/api-client";
import { getServerTimestamp } from "@/lib/server-date";
import type {
  DailyRewardResponse,
  DailyRewardClaimResponse,
  UIDailyReward,
  UIDailyRewardClaimResult,
} from "../types/reward.types";

function transformDailyReward(data: DailyRewardResponse): UIDailyReward {
  return {
    available: data.available,
    reward: data.reward,
    dayInCycle: data.day_in_cycle,
    streak: data.streak,
    coins: data.coins,
    nextClaimAt: data.next_claim_at,
    nextClaimTimestamp: getServerTimestamp(data.next_claim_at),
  };
}

function transformClaimResult(
  data: DailyRewardClaimResponse,
): UIDailyRewardClaimResult {
  return {
    ok: data.ok,
    claimed: data.claimed,
    coinsAwarded: data.coins_awarded,
    dayInCycle: data.day_in_cycle,
    streak: data.streak,
    coins: data.coins,
    nextClaimAt: data.next_claim_at,
    nextClaimTimestamp: getServerTimestamp(data.next_claim_at),
  };
}

export const rewardService = {
  async getDailyReward(): Promise<UIDailyReward> {
    const { data } =
      await internalClient.get<DailyRewardResponse>("/daily-reward");
    return transformDailyReward(data);
  },

  async claimDailyReward(): Promise<UIDailyRewardClaimResult> {
    const { data } = await internalClient.post<DailyRewardClaimResponse>(
      "/daily-reward",
      {},
    );
    return transformClaimResult(data);
  },
};
