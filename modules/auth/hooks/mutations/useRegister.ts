"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services/auth.service";
import type { RegisterInput, AuthTokens } from "../../types/auth.types";
import { authKeys } from "../../types/auth.types";

/** Mutasi registrasi mahasiswa baru */
export function useRegister() {
  return useMutation<AuthTokens, Error, RegisterInput>({
    mutationKey: [...authKeys.all, "register"],
    mutationFn: authService.register,
    retry: 0,
  });
}
