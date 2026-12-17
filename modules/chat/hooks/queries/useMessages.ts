"use client";

import { useQuery } from "@tanstack/react-query";
import { chatService } from "../../services/chat.service";
import { chatKeys } from "../../types/chat.types";

/** Query daftar pesan dalam sesi */
export function useMessages(sessionId: number, enabled = true) {
  return useQuery({
    queryKey: chatKeys.messages(sessionId),
    queryFn: () => chatService.listMessages(sessionId),
    enabled: enabled && sessionId > 0,
    staleTime: 10_000,
    gcTime: 5 * 60_000,
    retry: 1,
  });
}
