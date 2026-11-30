import type { Metadata } from "next";
import { ProfilView } from "@/components/profil/profil-view";

export const metadata: Metadata = {
  title: "Profil Pengguna • PyJourney",
  description:
    "Lihat pencapaian, inventori kosmetik aktif, riwayat koding mingguan, dan statistik belajar Python kamu.",
};

export default function ProfilPage() {
  return <ProfilView />;
}
