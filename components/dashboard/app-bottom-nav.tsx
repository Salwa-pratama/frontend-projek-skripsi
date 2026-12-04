"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type NavTabId = "belajar" | "misi" | "skor" | "toko" | "profil" | "chat";

export type NavItem = {
  id: NavTabId;
  label: string;
  href: string;
  icon: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: "belajar",
    label: "BELAJAR",
    href: "/home",
    icon: "school",
  },
  {
    id: "misi",
    label: "MISI",
    href: "/home/misi",
    icon: "terminal",
  },
  {
    id: "skor",
    label: "SKOR",
    href: "/home/leaderboard",
    icon: "leaderboard",
  },
  {
    id: "toko",
    label: "TOKO",
    href: "/home/toko",
    icon: "storefront",
  },
  {
    id: "profil",
    label: "PROFIL",
    href: "/home/profil",
    icon: "account_circle",
  },
  {
    id: "chat",
    label: "CHAT AI",
    href: "/home/chat",
    icon: "smart_toy",
  },
];

type AppBottomNavProps = {
  current?: NavTabId;
  onTabChange?: (tab: NavTabId) => void;
  className?: string;
};

/**
 * Menu navigasi bawah (floating bottom dock) yang melayang persisten
 * dengan animasi kapsul indikator geser (sliding pill indicator) yang presisi.
 *
 * Catatan Presisi Geometri:
 * - Menggunakan `top-1.5 bottom-1.5 left-0` agar tinggi dan batas vertikal kapsul
 *   terkunci sempurna di dalam padding `p-1.5` wadah nav, mencegah kebocoran/overflow piksel.
 * - Menggunakan `activeEl.offsetLeft` dan `activeEl.offsetWidth` agar koordinat X
 *   selaras 100% dengan offsetParent tanpa distorsi scroll atau viewport.
 */
export function AppBottomNav({
  current = "belajar",
  onTabChange,
  className,
}: AppBottomNavProps) {
  const [pendingTab, setPendingTab] = useState<NavTabId | null>(null);
  const [prevCurrent, setPrevCurrent] = useState<NavTabId>(current);

  if (prevCurrent !== current) {
    setPrevCurrent(current);
    setPendingTab(null);
  }

  const activeTab = pendingTab ?? current;

  const [pillStyle, setPillStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const containerRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Record<NavTabId, HTMLAnchorElement | null>>({
    belajar: null,
    misi: null,
    skor: null,
    toko: null,
    profil: null,
    chat: null,
  });

  const updatePillPosition = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];

    if (activeEl) {
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });
    }
  }, [activeTab]);

  useEffect(() => {
    // Sinkronisasi posisi awal dan setelah perenderan DOM selesai
    const rafId = requestAnimationFrame(() => {
      updatePillPosition();
    });

    window.addEventListener("resize", updatePillPosition);

    // Pasang ResizeObserver agar jika ukuran tombol berganti secara dinamis, kapsul langsung presisi
    let resizeObserver: ResizeObserver | null = null;
    if (containerRef.current && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updatePillPosition();
      });
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updatePillPosition);
      resizeObserver?.disconnect();
    };
  }, [updatePillPosition]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-4 left-0 right-0 z-50 flex items-center justify-center px-space-md",
        className,
      )}
    >
      <nav
        ref={containerRef}
        aria-label="Menu Navigasi Utama Pembelajaran"
        className="pointer-events-auto relative flex items-center gap-1 overflow-hidden rounded-full border border-surface-container-high/80 bg-surface-container-lowest/90 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:gap-space-xs"
      >
        {/* Kapsul Indikator Geser (Sliding Pill Indicator) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-0 top-1.5 rounded-full border border-surface-container-highest/60 bg-surface-container-high shadow-tactile-sm transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
          style={{
            transform: `translate3d(${pillStyle.left}px, 0, 0)`,
            width: `${pillStyle.width}px`,
            opacity: pillStyle.opacity,
          }}
        />

        {NAV_ITEMS.map((item) => {
          const isActive = item.id === activeTab;

          return (
            <Link
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setPendingTab(item.id);
                onTabChange?.(item.id);
                if (window.location.pathname !== item.href) {
                  window.history.replaceState(null, "", item.href);
                }
              }}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative z-10 flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition-colors duration-200 sm:px-4",
                isActive
                  ? "text-primary"
                  : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              <Icon
                name={item.icon}
                filled={isActive}
                className={cn(
                  "text-[20px] transition-transform duration-200 sm:text-[22px]",
                  isActive && "scale-105",
                )}
              />
              <span
                className={cn(
                  "font-sans uppercase tracking-wider transition-all duration-200",
                  isActive ? "inline" : "hidden sm:inline",
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
