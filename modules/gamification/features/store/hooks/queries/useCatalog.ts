"use client";

import { useQuery } from "@tanstack/react-query";
import { storeService } from "../../services/store.service";
import { storeKeys } from "../store.keys";

/** Katalog toko + saldo koin; refetch 60s. */
export function useCatalog() {
  return useQuery({
    queryKey: storeKeys.catalog(),
    queryFn: storeService.getCatalog,
    staleTime: 60_000,
    retry: 0,
  });
}
