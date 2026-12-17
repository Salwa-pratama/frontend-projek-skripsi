export const activityKeys = {
  all: ["gamification", "activity"] as const,
  weeks: (weeks: number) => [...activityKeys.all, weeks] as const,
};
