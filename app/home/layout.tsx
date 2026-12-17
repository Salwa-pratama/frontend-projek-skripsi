import type { ReactNode } from "react";
import { Suspense } from "react";
import { HomeLayoutClient } from "./home-layout-client";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center" />
      }
    >
      <HomeLayoutClient>{children}</HomeLayoutClient>
    </Suspense>
  );
}
