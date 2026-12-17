"use client";

import { useQuery } from "@tanstack/react-query";
import { chatService } from "../../services/chat.service";
import { chatKeys } from "../../types/chat.types";

/** Query daftar sesi chat */
export function useSessions(enabled = true) {
  return useQuery({
    queryKey: chatKeys.sessions(),
    queryFn: chatService.listSessions,
    enabled,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    retry: 1,
  });
}
