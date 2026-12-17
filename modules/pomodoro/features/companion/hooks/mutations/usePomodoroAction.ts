"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companionService } from "../../services/companion.service";
import { companionKeys } from "../companion.keys";
import type { PomodoroAction } from "../../types/companion.types";

export function usePomodoroAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (action: PomodoroAction) =>
      companionService.pomodoroAction(action),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: companionKeys.status }),
  });
}
