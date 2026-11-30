"use client";

import { createContext, useContext, type ReactNode } from "react";
import { AppHeader } from "./app-header";
import { AppBottomNav, type NavTabId } from "./app-bottom-nav";
import { cn } from "@/lib/utils";

export const DashboardLayoutContext = createContext<boolean>(false);

type DashboardShellProps = {
  current?: NavTabId;
  streak?: number;
  gems?: number;
  hearts?: number;
  maxHearts?: number;
  subtitle?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Shell layout arsitektural untuk seluruh dashboard dan arena gamifikasi:
 * - Jika sudah berada di dalam HomeLayout persisten, komponen ini secara cerdas
 *   hanya me-render konten agar tidak terjadi duplikasi header dan dock navigasi.
 * - Jika berdiri sendiri (standalone), ia me-render header HUD, dock melayang,
 *   dan ambient backdrop glow lengkap.
 */
export function DashboardShell({
  current = "belajar",
  streak,
  gems,
  hearts,
  maxHearts,
  subtitle,
  className,
  children,
}: DashboardShellProps) {
  const isInsideLayout = useContext(DashboardLayoutContext);

  if (isInsideLayout) {
    return <div className={cn("w-full", className)}>{children}</div>;
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-surface font-sans text-on-surface">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed -left-32 top-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none fixed -right-32 top-40 h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />

      {/* Persistent Top Header */}
      <AppHeader
        streak={streak}
        gems={gems}
        hearts={hearts}
        maxHearts={maxHearts}
        subtitle={subtitle}
      />

      {/* Main Content Area */}
      <main
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-space-md pt-20 pb-56 sm:pb-48 lg:px-space-xl",
          className,
        )}
      >
        {children}
      </main>

      {/* Persistent Floating Bottom Dock Navigation */}
      <AppBottomNav current={current} />
    </div>
  );
}
