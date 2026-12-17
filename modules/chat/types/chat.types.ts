/** Tipe data Chat AI — sinkron dengan schema backend (Flask + flask-smorest). */

export interface ChatSession {
  id: number;
  title: string | null;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
  messageCount: number;
}

export interface ChatSource {
  label: string;
  sectionTitle: string;
  chapterTitle: string;
  url: string;
  score: number;
}

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources: ChatSource[];
  createdAt: string; // ISO 8601
}

export interface ChatReply {
  sessionId: number;
  messageId: number;
  answer: string;
  sources: ChatSource[];
  status: "ok" | "degraded";
  latencyMs: number;
  model: string;
}

/** Payload buat sesi chat baru */
export interface CreateSessionInput {
  title?: string | null;
}

/** Payload kirim pesan */
export interface SendMessageInput {
  message: string;
}

/** Response envelope (flask-smorest) */
interface Envelope<T> {
  success: boolean;
  data: T;
  meta: Record<string, unknown>;
}

export type SessionEnvelope = Envelope<ChatSession>;
export type SessionListEnvelope = Envelope<ChatSession[]>;
export type MessageListEnvelope = Envelope<ChatMessage[]>;
export type ReplyEnvelope = Envelope<ChatReply>;

/** Chat keys for React Query */
export const chatKeys = {
  all: ["chat"] as const,
  sessions: () => [...chatKeys.all, "sessions"] as const,
  session: (id: number) => [...chatKeys.all, "session", id] as const,
  messages: (sessionId: number) =>
    [...chatKeys.all, "messages", sessionId] as const,
} as const;
