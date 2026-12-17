/** Badge tier enum matching backend. */
export type BadgeTier = "bronze" | "silver" | "gold";

/** Badge response from backend `/gamification/badges`. */
export interface BadgeResponse {
  slug: string;
  title: string;
  description: string;
  icon: string;
  tier: BadgeTier;
  progress: number;
  total: number;
  unlocked: boolean;
  unlocked_at: string | null;
}

/** API response wrapper. */
export interface BadgesResponse {
  badges: BadgeResponse[];
}

/** UI-friendly badge derived from backend response. */
export interface UIBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  tier: BadgeTier;
  progress: number;
  total: number;
  progressPercent: number;
  unlocked: boolean;
  unlockedAt: string | null;
  badgeLabel: string;
  isLocked: boolean;
}
