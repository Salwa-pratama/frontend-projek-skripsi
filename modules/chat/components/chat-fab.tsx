"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

type ChatFABProps = {
  /** Optional onToggle callback when button state changes */
  onToggle?: (open: boolean) => void;
};

/**
 * Floating Action Button untuk membuka AI Chat.
 * Menempel kanan-bawah halaman home, tetap visible saat scroll.
 */
export function ChatFAB({ onToggle }: ChatFABProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Tutup FAB saat berada di halaman chat itself (supaya tidak redundan)
  const isChatPage = pathname === "/home/chat";

  const toggle = () => {
    setIsOpen(!isOpen);
    onToggle?.(isOpen);
  };

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50",
        isOpen ? "animate-bounce" : "",
        isChatPage ? "hidden" : "",
      )}
    >
      <Button
        onClick={toggle}
        aria-label="Buka AI Chat"
        className="rounded-full bg-primary/10 text-primary p-3 shadow-lg hover:bg-primary/20 transition-all duration-200"
      >
        <Icon name="smart_toy" className="h-6 w-6 text-primary" />
      </Button>
    </div>
  );
}
