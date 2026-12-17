import type { Metadata } from "next";
import { ChatPage } from "@/modules/chat/components";

export const metadata: Metadata = {
  title: "Chat AI • PyJourney",
  description:
    "Asisten belajar Python bertenaga AI. Tanya konsep, debugging, atau latihan kode kapan saja.",
};

export default function ChatPageRoute() {
  return <ChatPage />;
}
