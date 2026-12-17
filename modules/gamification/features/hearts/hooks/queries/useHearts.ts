"use client";

import { useQuery } from "@tanstack/react-query";
import { heartsService } from "../../services/hearts.service";
import { heartsKeys } from "../hearts.keys";

/** Nyawa user + regen; polling 10s agar timer update real-time. */
export function useHearts() {
  return useQuery({
    queryKey: heartsKeys.all,
    queryFn: heartsService.getHearts,
    refetchInterval: 10_000,
    retry: 0,
  });
}
