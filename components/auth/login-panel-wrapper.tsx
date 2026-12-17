"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LoginPanel } from "./login-panel";

/** Wrapper untuk LoginPanel yang handle useSearchParams di dalam Suspense */
export function LoginPanelWrapper({ pythonLabel }: { pythonLabel: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/home";

  return (
    <LoginPanel
      pythonLabel={pythonLabel}
      callbackUrl={callbackUrl}
      router={router}
    />
  );
}

/** Suspense boundary untuk login panel */
export function LoginPanelSuspense({ pythonLabel }: { pythonLabel: string }) {
  return (
    <Suspense fallback={<div className="h-[400px]" />}>
      <LoginPanelWrapper pythonLabel={pythonLabel} />
    </Suspense>
  );
}
