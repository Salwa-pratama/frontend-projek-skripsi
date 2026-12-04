import type { Metadata } from "next";
import Link from "next/link";
import { AuthFooterLinks } from "@/components/auth/auth-footer-links";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginPanelSuspense } from "@/components/auth/login-panel-wrapper";
import { StreakBanner } from "@/components/auth/streak-banner";
import { curriculum } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke akun PyJourney dan lanjutkan perjalanan belajar Python dari titik terakhir.",
};

export default function MasukPage() {
  const pythonLabel = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

  return (
    <AuthShell>
      <StreakBanner />
      <LoginPanelSuspense pythonLabel={pythonLabel} />

      <div className="mt-space-lg flex flex-col items-center gap-space-sm text-center">
        <p className="text-body-md text-on-surface-variant">
          Belum punya akun PyJourney?{" "}
          <Link
            href="/daftar"
            className="font-bold text-secondary transition-colors hover:underline"
          >
            Daftar Sekarang (Gratis)
          </Link>
        </p>
        <AuthFooterLinks />
      </div>
    </AuthShell>
  );
}