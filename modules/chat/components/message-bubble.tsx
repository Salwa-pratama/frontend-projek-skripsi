"use client";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "../types/chat.types";

type MessageBubbleProps = {
  message: ChatMessage;
  isOptimistic?: boolean;
};

export function MessageBubble({
  message,
  isOptimistic = false,
}: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex gap-3 max-w-[85%]",
        isUser ? "flex-row-reverse justify-end" : "justify-start",
      )}
    >
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Icon name="smart_toy" className="text-[18px] text-primary" />
        </div>
      )}

      <div
        className={cn(
          "flex flex-col gap-2 rounded-2xl px-4 py-3 shadow-tactile-sm",
          isUser
            ? "bg-primary text-on-primary rounded-br-md"
            : "bg-surface-container-high text-on-surface rounded-bl-md",
        )}
      >
        <div className="prose prose-sm max-w-none">{message.content}</div>

        {message.sources && message.sources.length > 0 && (
          <details className="group">
            <summary className="flex items-center gap-1.5 text-xs font-medium cursor-pointer opacity-70 hover:opacity-100">
              <Icon name="menu_book" className="text-[14px]" />
              <span>Sumber ({message.sources.length})</span>
              <Icon
                name="expand_more"
                className="text-[16px] transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="mt-2 space-y-2 text-xs">
              {message.sources.map((source, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-surface-container p-2"
                >
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:underline"
                  >
                    {source.sectionTitle}
                  </a>
                  <p className="text-on-surface-variant/80">
                    {source.chapterTitle} · skor: {source.score.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </details>
        )}

        {isOptimistic && (
          <div className="flex items-center gap-1.5 text-xs opacity-50">
            <span className="animate-pulse h-1.5 w-1.5 rounded-full bg-current" />
            <span>Mengirim...</span>
          </div>
        )}
      </div>

      {isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/10">
          <Icon name="person" className="text-[18px] text-secondary" />
        </div>
      )}
    </div>
  );
}
