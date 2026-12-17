"use client";

import { useQuery } from "@tanstack/react-query";
import { dailyQuestsService } from "../../services/daily-quests.service";
import { dailyQuestsKeys } from "../daily-quests.keys";

/** Daftar misi harian dari backend; polling 30s. */
export function useDailyQuests() {
  return useQuery({
    queryKey: dailyQuestsKeys.all,
    queryFn: dailyQuestsService.getDailyQuests,
    staleTime: 30_000,
    refetchInterval: 30_000,
    retry: 0,
  });
}
