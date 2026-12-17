"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storeService } from "../../services/store.service";
import { storeKeys } from "../store.keys";
import { profileKeys } from "@/modules/gamification/features/profile/hooks/profile.keys";

/**
 * Mutation equip item (theme/accessory).
 * Invalidate: katalog, inventory, profil.
 */
export function useEquip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (item_slug: string) => storeService.equip({ item_slug }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storeKeys.catalog() });
      queryClient.invalidateQueries({ queryKey: storeKeys.inventory() });
      queryClient.invalidateQueries({ queryKey: profileKeys.all });
    },
  });
}
