"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@/components/ui/icon";

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "init-1",
    sender: "bot",
    text: "Halo! Ada kendala dengan logika if-else untuk diskon 10%? Coba periksa apakah operator pembandingmu sudah memakai >= 50000 ya!",
    time: "Baru saja",
  },
];

/**
 * Floating AI Tutor Assistant (PyBot) di Pojok Kiri Bawah.
 * Membuka drawer popup interaktif dengan opsi tanya preset dan kolom input pesan.
 */
export function PybotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  function handleSend(textToSend?: string) {
    const text = (textToSend ?? inputValue).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      time: "Baru saja",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");

    // Simulate intelligent bot reply
    setTimeout(() => {
      let replyText =
        "Bagus! Pertanyaanmu sangat tepat. Ingat selalu bahwa pada Python, indentasi 4 spasi adalah penentu blok program pada pernyataan if dan else.";

      if (text.includes("diskon") || text.includes("rumus")) {
        replyText =
          "Pintar sekali! Rumus dasar diskon adalah: `diskon = (10 / 100) * total_belanja`. Kemudian bayar akhir didapat dari `total_belanja - diskon`. Coba masukkan kode tersebut ke editor!";
      } else if (text.includes("if-else") || text.includes("percabangan")) {
        replyText =
          "Blok `if condition:` mengevaluasi apakah syarat terpenuhi (True). Jika total belanja minimal 50.000, maka skrip menjalankan potongan harga di baris indentasi bawahnya!";
      } else if (text.includes("Periksa") || text.includes("kodemu")) {
        replyText =
          "Hasil parsing kodemu sudah sempurna! Logika percabangan memenuhi seluruh 3 test case Warung Bu Sri.";
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: replyText,
        time: "Baru saja",
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  }

  return (
    <div className="fixed bottom-16 left-5 z-40 flex flex-col items-start select-none">
      {/* Pop-up Drawer Chat */}
      {isOpen && (
        <div className="mb-2 flex w-80 sm:w-96 flex-col overflow-hidden rounded-2xl border border-surface-container-high/90 bg-surface-container-high/95 shadow-[0_12px_36px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-all duration-300">
          {/* Header Drawer */}
          <div className="flex items-center justify-between border-b border-surface-container-high bg-surface-container-highest px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-container text-lg shadow-tactile-xs">
                🐍
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-xs font-bold text-on-surface">
                  PyBot Tutor
                </span>
                <span className="flex items-center gap-1 font-sans text-[10px] text-tertiary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-tertiary" />
                  <span>Online • Asisten Logika Python</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
              aria-label="Tutup Chat PyBot"
            >
              <Icon name="close" className="text-[16px]" />
            </button>
          </div>

          {/* Chat Messages List */}
          <div className="flex max-h-72 flex-col gap-2.5 overflow-y-auto p-3 font-sans text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-1.5 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[12px]">
                    🐍
                  </div>
                )}

                <div
                  className={`flex max-w-[85%] flex-col gap-0.5 ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`rounded-xl p-2.5 shadow-tactile-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "rounded-tr-none bg-primary text-on-primary"
                        : "rounded-tl-none bg-surface-container text-on-surface"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="font-sans text-[9px] text-outline">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />

            {/* Quick Preset Help Chips */}
            <div className="flex flex-col gap-1.5 pt-1 border-t border-surface-container-high/60">
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-outline">
                Pertanyaan Cepat:
              </span>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => handleSend("Beri aku petunjuk rumus diskon")}
                  className="rounded-lg border border-surface-container-high bg-surface-container px-2 py-1 font-sans text-[11px] text-on-surface-variant transition-all hover:bg-surface-container-highest hover:text-primary active:translate-y-0.5"
                >
                  💡 Rumus diskon
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSend("Jelaskan cara kerja percabangan if-else")
                  }
                  className="rounded-lg border border-surface-container-high bg-surface-container px-2 py-1 font-sans text-[11px] text-on-surface-variant transition-all hover:bg-surface-container-highest hover:text-primary active:translate-y-0.5"
                >
                  🔍 Logika if-else
                </button>
                <button
                  type="button"
                  onClick={() => handleSend("Periksa kodedu sekarang")}
                  className="rounded-lg border border-surface-container-high bg-surface-container px-2 py-1 font-sans text-[11px] text-on-surface-variant transition-all hover:bg-surface-container-highest hover:text-primary active:translate-y-0.5"
                >
                  ⚡ Periksa kodedu
                </button>
              </div>
            </div>
          </div>

          {/* Chat Input Field */}
          <div className="flex items-center gap-1.5 border-t border-surface-container-high/80 bg-surface-container p-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              placeholder="Tanya PyBot apa saja seputar Python..."
              className="flex-1 rounded-xl bg-surface-container-lowest px-2.5 py-1.5 font-sans text-xs text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-on-primary shadow-tactile-xs transition-all hover:brightness-110 active:translate-y-0.5"
              aria-label="Kirim Pertanyaan"
            >
              <Icon name="send" className="text-[16px]" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger FAB & Speech Balloon */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-surface-container-high bg-surface-container-high shadow-tactile transition-all hover:scale-105 active:translate-y-0.5"
          aria-label="Buka Chat Tutor PyBot"
        >
          {/* Ambient Glow */}
          <span className="pointer-events-none absolute inset-0 rounded-full bg-secondary/20 blur-md group-hover:bg-secondary/40" />

          {/* Snake Mascot Icon */}
          <span className="relative text-2xl select-none">🐍</span>

          {/* Status Pip */}
          <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-surface-container-high bg-tertiary" />
        </button>

        {/* Speech Bubble Bouncing Callout (Hidden when drawer is open) */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex animate-bounce cursor-pointer items-center gap-1.5 rounded-xl border border-surface-container-high/80 bg-surface-container-high/95 px-3 py-1.5 font-sans text-xs font-bold text-on-surface shadow-[0_4px_12px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all hover:bg-surface-bright"
          >
            <Icon name="chat_bubble" className="text-[15px] text-secondary" />
            <span>Butuh Bantuan? Tanya PyBot!</span>
          </button>
        )}
      </div>
    </div>
  );
}
