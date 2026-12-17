"use client";

import { useQuery } from "@tanstack/react-query";
import { storeService } from "../../services/store.service";
import { storeKeys } from "../store.keys";

/** Inventori user + saldo koin; refetch 60s. */
export function useInventory() {
  return useQuery({
    queryKey: storeKeys.inventory(),
    queryFn: storeService.getInventory,
    staleTime: 60_000,
    retry: 0,
  });
}
