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
