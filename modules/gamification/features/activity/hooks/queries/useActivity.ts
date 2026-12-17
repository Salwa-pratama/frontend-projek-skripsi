"use client";

import { useQuery } from "@tanstack/react-query";
import { activityService } from "../../services/activity.service";
import { activityKeys } from "../activity.keys";

/** Heatmap aktivitas 4 minggu; polling 60s. */
export function useActivity(weeks = 4) {
  return useQuery({
    queryKey: activityKeys.weeks(weeks),
    queryFn: () => activityService.getActivity(weeks),
    staleTime: 60_000,
    refetchInterval: 60_000,
    retry: 0,
  });
}
