export const rewardKeys = {
  all: ["gamification", "rewards"] as const,
  daily: () => [...rewardKeys.all, "daily"] as const,
};
