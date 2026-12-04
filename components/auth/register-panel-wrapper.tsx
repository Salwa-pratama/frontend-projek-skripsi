"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RegisterPanel } from "./register-panel";

/** Wrapper untuk RegisterPanel yang handle useSearchParams di dalam Suspense */
export function RegisterPanelWrapper() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/home";

  return (
    <RegisterPanel callbackUrl={callbackUrl} router={router} />
  );
}

/** Suspense boundary untuk register panel */
export function RegisterPanelSuspense() {
  return (
    <Suspense fallback={<div className="h-[500px]" />}>
      <RegisterPanelWrapper />
    </Suspense>
  );
}