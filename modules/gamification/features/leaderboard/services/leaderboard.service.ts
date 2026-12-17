import { internalClient } from "@/lib/api-client";
import type {
  LeaderboardResponse,
  UILeaderboardEntry,
} from "../types/leaderboard.types";

function transformLeaderboard(data: LeaderboardResponse) {
  const entries: UILeaderboardEntry[] = data.leaderboard.map((entry, index) => {
    const initials = entry.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    const rank = index + 1;
    const total = data.leaderboard.length;
    let zone: "promotion" | "safe" | "demotion";
    if (rank <= Math.ceil(total * 0.33)) zone = "promotion";
    else if (rank > Math.ceil(total * 0.75)) zone = "demotion";
    else zone = "safe";

    return {
      ...entry,
      rank,
      avatarInitials: initials,
      zone,
      trend: "same" as const,
      subtitle: `Level ${entry.level}: ${entry.level_title}`,
      streak: entry.daily_streak,
      isUser: false, // Will be set by component if needed
    };
  });

  return { leaderboard: entries };
}

export const leaderboardService = {
  async getLeaderboard(): Promise<{ leaderboard: UILeaderboardEntry[] }> {
    const { data } =
      await internalClient.get<LeaderboardResponse>("/leaderboard");
    return transformLeaderboard(data);
  },
};
