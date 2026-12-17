export interface GamificationData {
  focus_xp: number;
  python_coins: number;
  level: number;
  level_title: string;
  daily_streak: number;
  badges_unlocked: string[];
}

export interface UserProfileResponse {
  id: number;
  nim: string;
  name: string;
  avatar: string;
  gamification: GamificationData;
}

/** UI-friendly profile derived from backend response. */
export interface UIProfile {
  id: number;
  npm: string;
  name: string;
  avatar: string;
  initials: string;
  level: number;
  levelTitle: string;
  xp: number;
  coins: number;
  streak: number;
  badges: string[];
}
