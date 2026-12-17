"use client";

import { useQuery } from "@tanstack/react-query";
import { chatService } from "../../services/chat.service";
import { chatKeys } from "../../types/chat.types";

/** Query detail sesi chat */
export function useSession(sessionId: number, enabled = true) {
  return useQuery({
    queryKey: chatKeys.session(sessionId),
    queryFn: () => chatService.getSession(sessionId),
    enabled: enabled && sessionId > 0,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    retry: 1,
  });
}
