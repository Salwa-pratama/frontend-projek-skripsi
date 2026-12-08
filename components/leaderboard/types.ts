export type RankTrend = "up" | "down" | "same";
export type LeagueZone = "promotion" | "safe" | "demotion";

export type LeaderboardEntry = {
  rank: number;
  name: string;
  subtitle: string;
  xp: number;
  avatarInitials?: string;
  avatarBg?: string;
  avatarUrl?: string;
  isUser?: boolean;
  trend?: RankTrend;
  tag?: string;
  streak?: number;
  zone: LeagueZone;
};

export type PodiumWinner = {
  rank: 1 | 2 | 3;
  name: string;
  subtitle: string;
  xp: number;
  streak?: number;
  avatarUrl?: string;
  avatarInitials?: string;
};
