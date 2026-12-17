"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storeService } from "../../services/store.service";
import { storeKeys } from "../store.keys";
import { profileKeys } from "@/modules/gamification/features/profile/hooks/profile.keys";
import { leaderboardKeys } from "@/modules/gamification/features/leaderboard/hooks/leaderboard.keys";

/**
 * Mutation beli item dengan idempotency_key.
 * Invalidate: katalog, inventory, profil (koin), leaderboard (koin), hearts (jika item nyawa).
 */
export function usePurchase() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: { item_slug: string; idempotency_key: string }) =>
      storeService.purchase(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storeKeys.catalog() });
      queryClient.invalidateQueries({ queryKey: storeKeys.inventory() });
      queryClient.invalidateQueries({ queryKey: profileKeys.all });
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.all });
      queryClient.invalidateQueries({ queryKey: ["gamification", "hearts"] });
    },
  });
}
