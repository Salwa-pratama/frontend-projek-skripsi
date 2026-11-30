export type UserProfile = {
  name: string;
  handle: string;
  role: string;
  bio: string;
  level: number;
  vipBadge: string;
  joinedDate: string;
  location: string;
  followingCount: number;
  followersCount: number;
  verified?: boolean;
};

export type UserStat = {
  id: string;
  label: string;
  value: string;
  subtext: string;
  icon: string;
  tone: "secondary" | "tertiary" | "primary" | "surface";
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  badgeLabel?: string;
  progress: number;
  total: number;
  progressPercent: number;
  icon: string;
  tone: "secondary" | "tertiary" | "primary" | "outline";
  isCompleted?: boolean;
  isLocked?: boolean;
};

export type StudyBuddy = {
  id: string;
  name: string;
  level: number;
  xp: number;
  initials: string;
  isOnline?: boolean;
  cheered?: boolean;
};
