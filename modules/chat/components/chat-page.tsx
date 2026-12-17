"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSessions } from "../hooks";
import { useCreateSession } from "../hooks";
import { useSession } from "../hooks";
import { useMessages } from "../hooks";
import { useSendMessage, useOptimisticMessage } from "../hooks";
import { MessageBubble } from "./message-bubble";
import { ChatInput } from "./chat-input";
import { SessionSidebar } from "./session-sidebar";
import type { ChatMessage } from "../types/chat.types";

const TEMP_USER_MSG_ID = -1;
const TEMP_ASSISTANT_MSG_ID = -2;

export function ChatPage() {
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  const {
    data: sessions = [],
    isLoading: sessionsLoading,
    refetch: refetchSessions,
  } = useSessions(true);
  const { mutateAsync: createSession, isPending: creatingSession } =
    useCreateSession();
  const { data: session, isLoading: sessionLoading } = useSession(
    activeSessionId ?? 0,
    !!activeSessionId,
  );
  const { data: messages = [], isLoading: messagesLoading } = useMessages(
    activeSessionId ?? 0,
    !!activeSessionId,
  );
  const { mutateAsync: sendMessage, isPending: sendingMessage } =
    useSendMessage();
  const { addUserMessage, removeOptimisticMessage } = useOptimisticMessage();

  // Scroll to bottom saat pesan berubah
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-select first session jika belum ada yg dipilih (handle via ref to avoid setState in effect)
  const handleAutoSelect = useCallback(() => {
    if (
      !initializedRef.current &&
      !activeSessionId &&
      sessions.length > 0 &&
      !sessionsLoading
    ) {
      initializedRef.current = true;
      setActiveSessionId(sessions[0].id);
    }
  }, [activeSessionId, sessions, sessionsLoading]);

  // Call the handler after render to avoid setState in effect
  useEffect(() => {
    handleAutoSelect();
  }, [handleAutoSelect]);

  const handleCreateSession = useCallback(async () => {
    try {
      const newSession = await createSession({ title: null });
      setActiveSessionId(newSession.id);
      await refetchSessions();
    } catch (error) {
      console.error("Gagal buat sesi:", error);
      alert("Gagal membuat sesi chat baru");
    }
  }, [createSession, refetchSessions]);

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!activeSessionId) return;

      // Optimistic user message
      const tempUserMsg: ChatMessage = {
        id: TEMP_USER_MSG_ID,
        role: "user",
        content,
        sources: [],
        createdAt: new Date().toISOString(),
      };
      addUserMessage(activeSessionId, tempUserMsg);

      try {
        const _reply = await sendMessage({
          sessionId: activeSessionId,
          input: { message: content },
        });

        // Remove optimistic, will be replaced by refetch
        removeOptimisticMessage(activeSessionId, TEMP_USER_MSG_ID);

        // Refetch messages untuk mendapatkan pesan user + assistant yang sudah tersimpan
        // (backend menyimpan keduanya)
      } catch (error) {
        removeOptimisticMessage(activeSessionId, TEMP_USER_MSG_ID);
        console.error("Gagal kirim pesan:", error);
        alert("Gagal mengirim pesan. Coba lagi.");
      }
    },
    [activeSessionId, sendMessage, addUserMessage, removeOptimisticMessage],
  );

  const handleSelectSession = useCallback((sessionId: number) => {
    setActiveSessionId(sessionId);
    if (window.innerWidth < 1024) setShowSidebar(false);
  }, []);

  const handleDeleteSession = useCallback(async (sessionId: number) => {
    // Backend belum punya endpoint delete, skip untuk sekarang
    console.log("Delete session:", sessionId);
  }, []);

  // Render empty state kalau belum ada sesi aktif
  if (!activeSessionId) {
    return (
      <div className="flex h-full items-center justify-center bg-surface">
        <div className="flex flex-col items-center gap-4 text-center p-8">
          <Icon name="smart_toy" className="h-16 w-16 text-primary/50" />
          <h2 className="text-headline-medium font-bold text-on-surface">
            Asisten AI PyJourney
          </h2>
          <p className="max-w-sm text-body-md text-on-surface-variant">
            Mulai sesi chat baru untuk bertanya tentang materi Python, debugging
            kode, atau konsep pemrograman.
          </p>
          <Button
            size="lg"
            onClick={handleCreateSession}
            disabled={creatingSession}
          >
            <Icon name="add" className="mr-2 text-[20px]" />
            Mulai Chat Baru
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full bg-surface lg:grid lg:grid-cols-[320px_1fr]">
      {/* Sidebar - Desktop */}
      <div
        className={cn(
          "hidden lg:flex flex-col",
          showSidebar ? "block" : "hidden",
        )}
      >
        <SessionSidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelect={handleSelectSession}
          onCreate={handleCreateSession}
          onDelete={handleDeleteSession}
          loading={sessionsLoading}
        />
      </div>

      {/* Mobile sidebar toggle */}
      <div
        className="lg:hidden fixed inset-0 z-40 bg-black/50"
        onClick={() => setShowSidebar(false)}
      />

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[320px] transform transition-transform duration-200 lg:hidden",
          showSidebar ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <SessionSidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelect={handleSelectSession}
          onCreate={handleCreateSession}
          onDelete={handleDeleteSession}
          loading={sessionsLoading}
        />
      </aside>

      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed bottom-4 left-4 z-30 rounded-full bg-primary p-3 shadow-lg text-on-primary"
        onClick={() => setShowSidebar(true)}
        aria-label="Buka sidebar chat"
      >
        <Icon name="chat" className="h-6 w-6" />
      </button>

      {/* Main chat area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between gap-3 border-b border-outline-variant/30 bg-surface-container-low/80 backdrop-blur p-3 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setShowSidebar(true)}
              aria-label="Buka sidebar"
            >
              <Icon name="menu" className="text-[24px]" />
            </Button>
            <div>
              <h1 className="truncate font-bold text-on-surface">
                {session?.title || `Chat ${activeSessionId}`}
              </h1>
              <p className="text-[11px] text-on-surface-variant">
                {session?.messageCount ?? 0} pesan · AI: Qwen3-4B
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCreateSession}
              disabled={creatingSession}
            >
              <Icon name="add" className="mr-1.5 text-[16px]" />
              <span className="hidden sm:inline">Sesi Baru</span>
            </Button>
          </div>
        </header>

        {/* Messages */}
        <main className="flex-1 overflow-y-auto p-4 space-y-4">
          {(messagesLoading && messages.length === 0) ||
          (sessionLoading && !session) ? (
            <div className="flex h-[300px] items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
            </div>
          ) : messages.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-center text-on-surface-variant">
                <Icon
                  name="chat_bubble_outline"
                  className="h-12 w-12 opacity-30"
                />
                <p className="text-body-md">Belum ada pesan</p>
                <p className="text-sm max-w-xs">
                  Mulai tanyakan apapun tentang Python!
                </p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isOptimistic={msg.id < 0}
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}

          {sendingMessage && (
            <div className="flex justify-start">
              <MessageBubble
                message={{
                  id: TEMP_ASSISTANT_MSG_ID,
                  role: "assistant",
                  content: "▋",
                  sources: [],
                  createdAt: new Date().toISOString(),
                }}
                isOptimistic
              />
            </div>
          )}
        </main>

        {/* Input */}
        <div className="border-t border-outline-variant/30 bg-surface-container-low/80 backdrop-blur p-3">
          <ChatInput
            onSend={handleSendMessage}
            disabled={sendingMessage || !activeSessionId}
            placeholder="Tanyakan tentang Python, debugging, atau konsep..."
          />
        </div>
      </div>
    </div>
  );
}
