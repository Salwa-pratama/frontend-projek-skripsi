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
