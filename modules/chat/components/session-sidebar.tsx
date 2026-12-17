"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ChatSession } from "../types/chat.types";

type SessionSidebarProps = {
  sessions: ChatSession[];
  activeSessionId: number | null;
  onSelect: (sessionId: number) => void;
  onCreate: () => void;
  onDelete?: (sessionId: number) => void;
  loading?: boolean;
};

export function SessionSidebar({
  sessions,
  activeSessionId,
  onSelect,
  onCreate,
  onDelete,
  loading,
}: SessionSidebarProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari lalu`;
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  };

  return (
    <aside className="flex flex-col h-full border-r border-outline-variant/30 bg-surface-container-low/50">
      <div className="flex items-center justify-between p-3 border-b border-outline-variant/30">
        <h2 className="text-label-large font-bold text-on-surface">
          Sesi Chat
        </h2>
        <Button
          size="sm"
          onClick={onCreate}
          aria-label="Buat sesi baru"
          className="h-8 w-8 p-0"
        >
          <Icon name="add" className="text-[20px]" />
        </Button>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
        </div>
      ) : sessions.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4 text-center">
          <Icon name="chat" className="h-12 w-12 text-on-surface-variant/30" />
          <p className="text-body-md text-on-surface-variant">
            Belum ada sesi chat
          </p>
          <Button variant="ghost" size="sm" onClick={onCreate}>
            Mulai Chat Baru
          </Button>
        </div>
      ) : (
        <ul className="flex-1 overflow-y-auto divide-y divide-outline-variant/30">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="relative group"
              onMouseEnter={() => setHoveredId(session.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <button
                type="button"
                onClick={() => onSelect(session.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 p-3 text-left transition-colors",
                  activeSessionId === session.id
                    ? "bg-primary/10 text-primary"
                    : "text-on-surface hover:bg-surface-container-high/50",
                )}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-sm">
                    {session.title || `Chat ${session.id}`}
                  </p>
                  <p className="truncate text-[11px] text-on-surface-variant/70">
                    {session.messageCount} pesan ·{" "}
                    {formatDate(session.updatedAt)}
                  </p>
                </div>
                {onDelete && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm("Hapus sesi ini?"))
                        onDelete(session.id);
                    }}
                    className={cn(
                      "h-7 w-7 p-0 opacity-0 transition-opacity",
                      hoveredId === session.id && "opacity-100",
                    )}
                    aria-label="Hapus sesi"
                  >
                    <Icon name="delete" className="text-[16px] text-error" />
                  </Button>
                )}
              </button>
              {activeSessionId === session.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
              )}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
