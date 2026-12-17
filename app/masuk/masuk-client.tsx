"use client";

import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginPanel } from "@/components/auth/login-panel";
import { curriculum } from "@/lib/curriculum";

export function MasukPageClient() {
  const pythonLabel = curriculum.pythonVersion.split(".").slice(0, 2).join(".");
  const router = useRouter();

  return (
    <AuthShell>
      <LoginPanel
        pythonLabel={pythonLabel}
        callbackUrl="/home"
        router={router}
      />
    </AuthShell>
  );
}
