import type { Metadata } from "next";
import { DaftarPageClient } from "./daftar-client";

export const metadata: Metadata = {
  title: "Daftar",
  description:
    "Buat akun PyJourney gratis dan mulai belajar Python dari dokumentasi resmi.",
};

export default function DaftarPage() {
  return <DaftarPageClient />;
}
