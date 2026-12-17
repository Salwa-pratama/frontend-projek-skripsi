"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "../../services/auth.service";
import type { MeResponse } from "../../types/auth.types";
import { authKeys } from "../../types/auth.types";

/** Query untuk ambil profile user yang sedang login (GET /auth/me) */
export function useAuth(enabled = true) {
  return useQuery<MeResponse, Error>({
    queryKey: authKeys.me(),
    queryFn: authService.getMe,
    enabled,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    retry: (failureCount, error) => {
      // Jangan retry kalau 401 (unauthorized) — user perlu login ulang
      if (
        error.message.includes("401") ||
        error.message.includes("Unauthorized")
      ) {
        return false;
      }
      return failureCount < 1;
    },
  });
}

/** Helper untuk invalidate auth cache setelah login/register/logout */
export function useInvalidateAuth() {
  const queryClient = useQueryClient();

  return {
    invalidateMe: () =>
      queryClient.invalidateQueries({ queryKey: authKeys.me() }),
    invalidateAll: () =>
      queryClient.invalidateQueries({ queryKey: authKeys.all }),
    setMeData: (data: MeResponse) =>
      queryClient.setQueryData(authKeys.me(), data),
    removeMeData: () => queryClient.removeQueries({ queryKey: authKeys.me() }),
  };
}
