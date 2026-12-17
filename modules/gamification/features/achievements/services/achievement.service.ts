import { internalClient } from "@/lib/api-client";
import type { BadgesResponse, UIBadge } from "../types/achievement.types";

function transformBadges(data: BadgesResponse): UIBadge[] {
  return data.badges.map((badge) => ({
    id: badge.slug,
    title: badge.title,
    description: badge.description,
    icon: badge.icon,
    tier: badge.tier,
    progress: badge.progress,
    total: badge.total,
    progressPercent: Math.min(
      100,
      Math.round((badge.progress / badge.total) * 100),
    ),
    unlocked: badge.unlocked,
    unlockedAt: badge.unlocked_at,
    badgeLabel: badge.unlocked
      ? badge.tier.toUpperCase()
      : `${badge.progress}/${badge.total}`,
    isLocked: !badge.unlocked,
  }));
}

export const achievementService = {
  async getBadges(): Promise<UIBadge[]> {
    const { data } = await internalClient.get<BadgesResponse>("/badges");
    return transformBadges(data);
  },
};
