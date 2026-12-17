import type { Metadata } from "next";
import { MasukPageClient } from "./masuk-client";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke akun PyJourney dan lanjutkan perjalanan belajar Python dari titik terakhir.",
};

export default function MasukPage() {
  return <MasukPageClient />;
}
