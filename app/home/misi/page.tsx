import type { Metadata } from "next";
import { MisiView } from "@/components/misi/misi-view";

export const metadata: Metadata = {
  title: "Latihan Studi Kasus • PyJourney",
  description:
    "Pecahkan masalah nyata dengan Python dan kumpulkan badge eksklusif.",
};

export default function MisiPage() {
  return <MisiView />;
}
