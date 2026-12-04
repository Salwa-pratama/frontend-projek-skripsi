import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterAside } from "@/components/auth/register-aside";
import { RegisterPanelSuspense } from "@/components/auth/register-panel-wrapper";

export const metadata: Metadata = {
  title: "Daftar",
  description:
    "Buat akun PyJourney gratis dan mulai belajar Python dari dokumentasi resmi.",
};

export default function DaftarPage() {
  return (
    <AuthShell maxWidth="wide">
      <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
        <RegisterAside className="lg:sticky lg:top-8 lg:col-span-5" />
        <div className="w-full lg:col-span-7">
          <RegisterPanelSuspense />
        </div>
      </div>
    </AuthShell>
  );
}