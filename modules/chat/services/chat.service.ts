import { internalClient } from "@/lib/api-client";
import type {
  ChatSession,
  ChatMessage,
  ChatReply,
  CreateSessionInput,
  SendMessageInput,
  SessionEnvelope,
  SessionListEnvelope,
  MessageListEnvelope,
  ReplyEnvelope,
} from "../types/chat.types";

/** Service chat — memanggil Next.js route handlers (`/api/chat/*`) yang proxy ke Flask backend */
export const chatService = {
  /** Buat sesi chat baru */
  async createSession(input: CreateSessionInput = {}): Promise<ChatSession> {
    const { data } = await internalClient.post<SessionEnvelope>(
      "/chat/sessions",
      input,
    );
    return data.data;
  },

  /** Daftar sesi chat user (paginasi di backend) */
  async listSessions(): Promise<ChatSession[]> {
    const { data } =
      await internalClient.get<SessionListEnvelope>("/chat/sessions");
    return data.data;
  },

  /** Ambil detail sesi chat */
  async getSession(sessionId: number): Promise<ChatSession> {
    const { data } = await internalClient.get<SessionEnvelope>(
      `/chat/sessions/${sessionId}`,
    );
    return data.data;
  },

  /** Daftar pesan dalam sesi */
  async listMessages(sessionId: number): Promise<ChatMessage[]> {
    const { data } = await internalClient.get<MessageListEnvelope>(
      `/chat/sessions/${sessionId}/messages`,
    );
    return data.data;
  },

  /** Kirim pesan ke AI, dapatkan jawaban + sumber */
  async sendMessage(
    sessionId: number,
    input: SendMessageInput,
  ): Promise<ChatReply> {
    const { data } = await internalClient.post<ReplyEnvelope>(
      `/chat/sessions/${sessionId}/messages`,
      input,
    );
    return data.data;
  },
};

/** Helper untuk handle error response dari backend */
export function isChatError(
  error: unknown,
): error is { success: false; error: { code: string; message: string } } {
  return (
    typeof error === "object" &&
    error !== null &&
    "success" in error &&
    (error as Record<string, unknown>).success === false
  );
}

/** Extract error message */
export function getChatErrorMessage(error: unknown): string {
  if (isChatError(error)) {
    return error.error?.message ?? "Terjadi kesalahan chat";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Terjadi kesalahan tidak diketahui";
}
