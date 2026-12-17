"use client";

import {
  useState,
  type FormEvent,
  type ChangeEvent,
  type CompositionEvent,
} from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

type ChatInputProps = {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
};

export function ChatInput({
  onSend,
  disabled = false,
  placeholder = "Tanyakan apa saja tentang Python...",
}: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [isComposing, setIsComposing] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setMessage("");
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
  };

  const handleCompositionStart = () => setIsComposing(true);
  const handleCompositionEnd = (
    event: CompositionEvent<HTMLTextAreaElement>,
  ) => {
    setIsComposing(false);
    handleChange(event as unknown as ChangeEvent<HTMLTextAreaElement>);
  };

  return (
    <form className="w-full" onSubmit={handleSubmit}>
      <div className="flex items-end gap-2">
        <div className="flex-1 relative">
          <textarea
            value={message}
            onChange={handleChange}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="w-full min-h-[48px] max-h-[160px] resize-none rounded-2xl bg-surface-container-high px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:ring-2 focus:ring-primary transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ lineHeight: "1.5" }}
          />
        </div>
        <Button
          type="submit"
          size="sm"
          disabled={disabled || !message.trim() || isComposing}
          className="h-12 w-12 shrink-0 rounded-xl bg-primary text-on-primary transition-opacity hover:opacity-90 disabled:opacity-40"
          aria-label="Kirim pesan"
        >
          <Icon name="send" className="text-[22px]" />
        </Button>
      </div>
      <p className="mt-1.5 text-[11px] text-center text-on-surface-variant/60">
        Tekan{" "}
        <kbd className="px-1.5 py-0.5 rounded bg-surface-container-high font-mono">
          Enter
        </kbd>{" "}
        untuk kirim,
        <kbd className="px-1.5 py-0.5 rounded bg-surface-container-high font-mono">
          Shift+Enter
        </kbd>{" "}
        untuk baris baru
      </p>
    </form>
  );
}
