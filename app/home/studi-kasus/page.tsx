import type { Metadata } from "next";
import { MisiView } from "@/components/misi/misi-view";

export const metadata: Metadata = {
  title: "Latihan Studi Kasus • PyJourney",
  description: "Daftar misi praktik Python yang bisa dikerjakan langsung.",
};

export default function StudiKasusPage() {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-space-md py-space-xl lg:px-space-xl">
      <MisiView />
    </div>
  );
}
