"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { chatService } from "../../services/chat.service";
import { chatKeys } from "../../types/chat.types";
import type { CreateSessionInput, ChatSession } from "../../types/chat.types";

/** Mutasi buat sesi chat baru */
export function useCreateSession() {
  const queryClient = useQueryClient();

  return useMutation<ChatSession, Error, CreateSessionInput>({
    mutationKey: [...chatKeys.all, "createSession"],
    mutationFn: chatService.createSession,
    retry: 0,
    onSuccess: (newSession) => {
      // Invalidate dan update cache sessions
      queryClient.invalidateQueries({ queryKey: chatKeys.sessions() });
      // Optimistically add to cache
      queryClient.setQueryData<ChatSession[]>(chatKeys.sessions(), (old) =>
        old ? [newSession, ...old] : [newSession],
      );
    },
  });
}
