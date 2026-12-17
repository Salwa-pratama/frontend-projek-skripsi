/** Daily reward response from backend `/gamification/daily-reward` (GET). */
export interface DailyRewardResponse {
  available: boolean;
  reward: number;
  day_in_cycle: number;
  streak: number;
  coins: number;
  next_claim_at: string;
}

/** Daily reward claim response from backend (POST). */
export interface DailyRewardClaimResponse {
  ok: boolean;
  claimed: boolean;
  coins_awarded: number;
  day_in_cycle: number;
  streak: number;
  coins: number;
  next_claim_at: string;
}

/** UI-friendly daily reward state (GET). */
export interface UIDailyReward {
  available: boolean;
  reward: number;
  dayInCycle: number;
  streak: number;
  coins: number;
  nextClaimAt: string;
  nextClaimTimestamp: number; // milliseconds for countdown
}

/** UI-friendly daily reward claim result (POST). */
export interface UIDailyRewardClaimResult {
  ok: boolean;
  claimed: boolean;
  coinsAwarded: number;
  dayInCycle: number;
  streak: number;
  coins: number;
  nextClaimAt: string;
  nextClaimTimestamp: number;
}
