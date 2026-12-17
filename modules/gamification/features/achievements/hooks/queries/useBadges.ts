"use client";

import { useQuery } from "@tanstack/react-query";
import { achievementService } from "../../services/achievement.service";
import { achievementKeys } from "../achievement.keys";

/** Badge dari backend; polling 30s agar status unlock ikut update. */
export function useBadges() {
  return useQuery({
    queryKey: achievementKeys.all,
    queryFn: achievementService.getBadges,
    staleTime: 30_000,
    retry: 0,
  });
}
