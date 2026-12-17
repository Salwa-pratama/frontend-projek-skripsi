import { internalClient } from "@/lib/api-client";
import type { UserProfileResponse, UIProfile } from "../types/profile.types";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function transformProfile(data: UserProfileResponse): UIProfile {
  return {
    id: data.id,
    npm: data.nim,
    name: data.name,
    avatar: data.avatar,
    initials: getInitials(data.name),
    level: data.gamification.level,
    levelTitle: data.gamification.level_title,
    xp: data.gamification.focus_xp,
    coins: data.gamification.python_coins,
    streak: data.gamification.daily_streak,
    badges: data.gamification.badges_unlocked,
  };
}

export const profileService = {
  async getProfile(): Promise<UIProfile> {
    const { data } =
      await internalClient.get<UserProfileResponse>("/user/profile");
    return transformProfile(data);
  },
};
