"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { chatService } from "../../services/chat.service";
import { chatKeys } from "../../types/chat.types";
import type {
  SendMessageInput,
  ChatReply,
  ChatMessage,
  ChatSession,
} from "../../types/chat.types";

/** Mutasi kirim pesan ke AI */
export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation<
    ChatReply,
    Error,
    { sessionId: number; input: SendMessageInput }
  >({
    mutationKey: [...chatKeys.all, "sendMessage"],
    mutationFn: ({ sessionId, input }) =>
      chatService.sendMessage(sessionId, input),
    retry: 0,
    onSuccess: (reply, { sessionId }) => {
      // Invalidate messages untuk refetch dengan jawaban baru
      queryClient.invalidateQueries({ queryKey: chatKeys.messages(sessionId) });
      // Optimistically update session message count
      queryClient.setQueryData<ChatSession[]>(chatKeys.sessions(), (old) =>
        old?.map((s) =>
          s.id === sessionId ? { ...s, messageCount: s.messageCount + 2 } : s,
        ),
      );
    },
  });
}

/** Hook untuk optimistic update pesan user sebelum response AI */
export function useOptimisticMessage() {
  const queryClient = useQueryClient();

  return {
    addUserMessage: (sessionId: number, tempMessage: ChatMessage) => {
      queryClient.setQueryData<ChatMessage[]>(
        chatKeys.messages(sessionId),
        (old) => (old ? [...old, tempMessage] : [tempMessage]),
      );
    },
    removeOptimisticMessage: (sessionId: number, tempId: number) => {
      queryClient.setQueryData<ChatMessage[]>(
        chatKeys.messages(sessionId),
        (old) => old?.filter((m) => m.id !== tempId) ?? [],
      );
    },
  };
}
