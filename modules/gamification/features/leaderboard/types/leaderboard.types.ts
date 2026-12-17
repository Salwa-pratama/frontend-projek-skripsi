export interface LeaderboardEntry {
  rank: number;
  nim: string;
  name: string;
  avatar: string;
  focus_xp: number;
  python_coins: number;
  level: number;
  level_title: string;
  daily_streak: number;
  badges_count: number;
}

export interface LeaderboardResponse {
  leaderboard: LeaderboardEntry[];
}

/** Extended entry for UI components (RankingsTable, PodiumSection). */
export interface UILeaderboardEntry extends LeaderboardEntry {
  zone: "promotion" | "safe" | "demotion";
  trend: "up" | "down" | "same";
  avatarInitials: string;
  subtitle?: string;
  tag?: string;
  streak?: number;
  isUser?: boolean;
  avatarBg?: string;
  avatarUrl?: string;
}

/** Podium winner for PodiumSection. */
export interface PodiumWinner {
  rank: 1 | 2 | 3;
  name: string;
  subtitle: string;
  xp: number;
  streak?: number;
  avatarUrl?: string;
}
