"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AppHeader } from "@/components/dashboard/app-header";
import {
  AppBottomNav,
  type NavTabId,
} from "@/components/dashboard/app-bottom-nav";
import { WorkspaceSlider } from "@/components/dashboard/workspace-slider";
import { DashboardLayoutContext } from "@/components/dashboard/dashboard-shell";
import { AuthGuard } from "@/components/auth/auth-guard";
import { ChatFAB } from "@/modules/chat/components/chat-fab";

const TAB_MAP: Record<string, NavTabId> = {
  "/home": "belajar",
  "/home/misi": "misi",
  "/home/leaderboard": "skor",
  "/home/toko": "toko",
  "/home/profil": "profil",
  "/home/chat": "chat",
};

/**
 * Client wrapper untuk layout persisten di rute `/home`.
 * Mengelola:
 * 1. Bottom Dock yang menetap (persistent) dengan kapsul indikator geser mulus.
 * 2. Header HUD yang tetap stabil di atas.
 * 3. Kanvas WorkspaceSlider 5-Panel dengan interaksi drag 1:1 real-time ala macOS/Ubuntu.
 * 4. Pengecualian otomatis untuk halaman workspace fullscreen (`/home/masuk-materi` dan `/home/studi-kasus`).
 * 5. AuthGuard untuk memvalidasi sesi user via /auth/me.
 */
export function HomeLayoutClient({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const routeTab = TAB_MAP[pathname];
  const isTabRoute = Boolean(routeTab);

  const isFullscreenWorkspace =
    pathname === "/home/masuk-materi" ||
    pathname.startsWith("/home/studi-kasus/");

  const [prevRouteTab, setPrevRouteTab] = useState<NavTabId | null>(
    routeTab ?? null,
  );
  const [activeTab, setActiveTab] = useState<NavTabId>(routeTab || "belajar");

  // Sinkronisasi jika URL rute berganti (misal via direct link atau browser navigation)
  if (prevRouteTab !== routeTab && routeTab) {
    setPrevRouteTab(routeTab);
    setActiveTab(routeTab);
  }

  // Jika bukan rute tab dan bukan fullscreen workspace → tampilkan children saja
  // (tanpa header/bottom nav, tapi tetap bisa muncul FAB)
  if (!isTabRoute && !isFullscreenWorkspace) {
    return (
      <AuthGuard>
        <ChatFAB />
        <>{children}</>
      </AuthGuard>
    );
  }

  // Fullscreen workspace (masuk-materi, studi-kasus) → render children langsung tanpa WorkspaceSlider
  if (isFullscreenWorkspace) {
    return (
      <AuthGuard>
        <DashboardLayoutContext.Provider value={true}>
          <div className="relative flex min-h-screen flex-col bg-surface font-sans text-on-surface">
            <AppHeader />
            <main className="relative z-10 flex w-full flex-1 flex-col overflow-x-hidden pt-20">
              {children}
            </main>
            <ChatFAB />
          </div>
        </DashboardLayoutContext.Provider>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <DashboardLayoutContext.Provider value={true}>
        <div className="relative flex min-h-screen flex-col bg-surface font-sans text-on-surface">
          {/* Ambient background glows */}
          <div className="pointer-events-none fixed -left-32 top-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
          <div className="pointer-events-none fixed -right-32 top-40 h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />

          {/* Persistent Top Header HUD */}
          <AppHeader />

          {/* Main Workspace Slider Kanvas Horizontal 1:1 Drag Tracking - Full Screen Edge-to-Edge */}
          <main className="relative z-10 flex w-full flex-1 flex-col overflow-x-hidden pt-20 pb-44">
            <WorkspaceSlider
              currentTab={activeTab}
              onTabChange={(newTab) => {
                setActiveTab(newTab);
              }}
            />
            {/* Children diserap Next.js layout tanpa duplikasi visual */}
            <div className="hidden" aria-hidden="true">
              {children}
            </div>
          </main>

          {/* Floating AI Chat button kanan-bawah }}
          <ChatFAB />

          {/* Persistent Floating Bottom Dock dengan Kapsul Indikator Geser */}
          <AppBottomNav
            current={activeTab}
            onTabChange={(clickedTab) => {
              setActiveTab(clickedTab);
            }}
          />
        </div>
      </DashboardLayoutContext.Provider>
    </AuthGuard>
  );
}
