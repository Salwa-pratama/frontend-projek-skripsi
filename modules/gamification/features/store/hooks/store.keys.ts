export const storeKeys = {
  all: ["gamification", "store"] as const,
  catalog: () => [...storeKeys.all, "catalog"] as const,
  inventory: () => [...storeKeys.all, "inventory"] as const,
};
