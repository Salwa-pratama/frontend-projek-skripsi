"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storeService } from "../../services/store.service";
import { storeKeys } from "../store.keys";
import { profileKeys } from "@/modules/gamification/features/profile/hooks/profile.keys";

/**
 * Mutation use consumable booster (xp-potion, streak-freeze, refill-hearts, infinite-hearts).
 * Invalidate: katalog, inventory, profil, hearts.
 */
export function useUseItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (item_slug: string) => storeService.use({ item_slug }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storeKeys.catalog() });
      queryClient.invalidateQueries({ queryKey: storeKeys.inventory() });
      queryClient.invalidateQueries({ queryKey: profileKeys.all });
      queryClient.invalidateQueries({ queryKey: ["gamification", "hearts"] });
    },
  });
}
