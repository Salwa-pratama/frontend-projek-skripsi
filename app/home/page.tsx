import type { Metadata } from "next";
import { BelajarView } from "@/components/belajar/belajar-view";

export const metadata: Metadata = {
  title: "Beranda Belajar • PyJourney",
  description:
    "Peta petualangan belajar Python 3 interaktif PyJourney dengan jalur koding terstruktur, misi harian, dan sensasi taktil.",
};

export default function HomePage() {
  return <BelajarView />;
}
