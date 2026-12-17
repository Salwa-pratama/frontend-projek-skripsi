"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services/auth.service";
import type { LoginInput, AuthTokens } from "../../types/auth.types";
import { authKeys } from "../../types/auth.types";

/** Mutasi login dengan email atau NPM */
export function useLogin() {
  return useMutation<AuthTokens, Error, LoginInput>({
    mutationKey: [...authKeys.all, "login"],
    mutationFn: authService.login,
    retry: 0,
  });
}
