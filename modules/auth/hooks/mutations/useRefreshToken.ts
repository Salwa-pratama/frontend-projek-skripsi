"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services/auth.service";
import type { AuthTokens } from "../../types/auth.types";
import { authKeys } from "../../types/auth.types";

/** Mutasi refresh access token pakai refresh token */
export function useRefreshToken() {
  return useMutation<AuthTokens, Error, string>({
    mutationKey: [...authKeys.all, "refresh"],
    mutationFn: authService.refreshToken,
    retry: 0,
  });
}
