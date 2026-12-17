"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services/auth.service";
import { useInvalidateAuth } from "../queries/useAuth";
import { authKeys } from "../../types/auth.types";

/** Mutasi logout */
export function useLogout() {
  const { invalidateAll } = useInvalidateAuth();

  return useMutation<void, Error, void>({
    mutationKey: [...authKeys.all, "logout"],
    mutationFn: authService.logout,
    retry: 0,
    onSuccess: () => {
      invalidateAll();
    },
  });
}
