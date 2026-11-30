"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type PointerEvent,
} from "react";
import { BelajarView } from "@/components/belajar/belajar-view";
import { MisiView } from "@/components/misi/misi-view";
import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";
import { TokoView } from "@/components/toko/toko-view";
import { ProfilView } from "@/components/profil/profil-view";
import type { NavTabId } from "./app-bottom-nav";

export const WORKSPACE_PANELS: {
  id: NavTabId;
  label: string;
  href: string;
  Component: React.ComponentType;
}[] = [
  { id: "belajar", label: "BELAJAR", href: "/home", Component: BelajarView },
  { id: "misi", label: "MISI", href: "/home/misi", Component: MisiView },
  {
    id: "skor",
    label: "SKOR",
    href: "/home/leaderboard",
    Component: LeaderboardView,
  },
  { id: "toko", label: "TOKO", href: "/home/toko", Component: TokoView },
  {
    id: "profil",
    label: "PROFIL",
    href: "/home/profil",
    Component: ProfilView,
  },
];

type WorkspaceSliderProps = {
  currentTab: NavTabId;
  onTabChange: (tab: NavTabId) => void;
};

/**
 * WorkspaceSlider: Kanvas Horizontal 5-Panel dengan Fisika Drag 1:1 ala macOS / Ubuntu Workspace.
 *
 * Fitur:
 * 1. 1:1 Direct Pointer Tracking: Setiap piksel tarikan kursor/jari langsung menggeser kanvas
 *    secara real-time, menampakkan panel di sebelah kanan/kiri secara nyata di tepi layar.
 * 2. Spatial Scale & Micro-Parallax: Panel aktif berada di scale(1.0) & opacity(1.0), sedangkan
 *    panel yang sedang keluar/masuk bertransisi dari scale(0.96) & opacity(0.70) dengan sedikit
 *    lag paralaks di lapisan kartu.
 * 3. Linear Boundary Rubber-Band: Di ujung panel Profil (index 4) atau Belajar (index 0), tarikan
 *    melewati batas ditahan resistensi karet pegas dan membal balik (TIDAK PERNAH LOOPING).
 * 4. Spring Release Physics: Easing eksponensial `cubic-bezier(0.16, 1, 0.3, 1)` untuk snap
 *    lembut dan presisi saat kursor dilepas.
 * 5. On-Demand Lazy Rendering: Panel hanya dimuat ketika dikunjungi atau saat berada tepat di samping
 *    panel aktif, menjaga beban memori dan request API tetap minimal.
 */
export function WorkspaceSlider({
  currentTab,
  onTabChange,
}: WorkspaceSliderProps) {
  const initialIndex = WORKSPACE_PANELS.findIndex((p) => p.id === currentTab);
  const [activeIndex, setActiveIndex] = useState(
    initialIndex !== -1 ? initialIndex : 0,
  );
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);

  // Lazy loading cache: catat indeks yang sudah pernah dibuka
  const [mountedTabs, setMountedTabs] = useState<Set<number>>(() => {
    const init = initialIndex !== -1 ? initialIndex : 0;
    return new Set([init, Math.min(init + 1, 4), Math.max(init - 1, 0)]);
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{
    x: number;
    y: number;
    time: number;
    isLockedHorizontal: boolean;
    isLockedVertical: boolean;
  } | null>(null);

  // Sinkronisasi ukuran container saat mount & resize
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const [prevTabProp, setPrevTabProp] = useState<NavTabId>(currentTab);

  // Sinkronisasi jika prop currentTab berubah dari luar (misal klik dock atau navigasi URL)
  if (prevTabProp !== currentTab) {
    setPrevTabProp(currentTab);
    const targetIdx = WORKSPACE_PANELS.findIndex((p) => p.id === currentTab);
    if (targetIdx !== -1 && targetIdx !== activeIndex) {
      setActiveIndex(targetIdx);
      setMountedTabs((prev) => {
        const next = new Set(prev);
        next.add(targetIdx);
        if (targetIdx + 1 <= 4) next.add(targetIdx + 1);
        if (targetIdx - 1 >= 0) next.add(targetIdx - 1);
        return next;
      });
    }
  }

  // Dukungan tombol Back/Forward browser (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const targetIdx = WORKSPACE_PANELS.findIndex((p) => p.href === path);
      if (targetIdx !== -1) {
        setActiveIndex(targetIdx);
        onTabChange(WORKSPACE_PANELS[targetIdx].id);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [onTabChange]);

  const snapToIndex = useCallback(
    (newIndex: number) => {
      const clampedIndex = Math.max(0, Math.min(newIndex, 4));
      setActiveIndex(clampedIndex);
      setDragOffset(0);

      // Pastikan panel baru dan tetangganya termuat
      setMountedTabs((prev) => {
        const next = new Set(prev);
        next.add(clampedIndex);
        if (clampedIndex + 1 <= 4) next.add(clampedIndex + 1);
        if (clampedIndex - 1 >= 0) next.add(clampedIndex - 1);
        return next;
      });

      const targetPanel = WORKSPACE_PANELS[clampedIndex];
      if (window.location.pathname !== targetPanel.href) {
        window.history.replaceState(null, "", targetPanel.href);
      }
      onTabChange(targetPanel.id);
    },
    [onTabChange],
  );

  // --- Pointer Handlers (1:1 Drag Tracking) ---
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Abaikan jika user berinteraksi dengan kontrol form, tombol, atau editor kode
    const target = e.target as HTMLElement;
    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest("input") ||
      target.closest("textarea") ||
      target.closest("select") ||
      target.closest("code") ||
      target.closest("pre") ||
      target.closest("[data-no-drag]")
    ) {
      return;
    }

    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
      isLockedHorizontal: false,
      isLockedVertical: false,
    };
    setIsDragging(false);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;

    const deltaX = e.clientX - pointerStartRef.current.x;
    const deltaY = e.clientY - pointerStartRef.current.y;

    // Evaluasi arah dominan di awal gerakan (10px pertama)
    if (
      !pointerStartRef.current.isLockedHorizontal &&
      !pointerStartRef.current.isLockedVertical
    ) {
      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 8) {
        // Gerakan vertikal dominan -> biarkan scroll vertikal browser bekerja normal
        pointerStartRef.current.isLockedVertical = true;
        return;
      } else if (Math.abs(deltaX) > 8) {
        // Gerakan horizontal dominan -> kunci gesture ke workspace slider
        pointerStartRef.current.isLockedHorizontal = true;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
    }

    if (pointerStartRef.current.isLockedHorizontal) {
      // Pembatasan Batas Karet (Rubber-Band Resistance Factor)
      let effectiveDelta = deltaX;
      if (activeIndex === 0 && deltaX > 0) {
        // Mentok di Belajar: tahanan karet 0.18x (maksimum melar ~45px)
        effectiveDelta = Math.min(45, deltaX * 0.18);
      } else if (activeIndex === 4 && deltaX < 0) {
        // Mentok di Profil: tahanan karet 0.18x (maksimum melar ~-45px)
        effectiveDelta = Math.max(-45, deltaX * 0.18);
      }

      setDragOffset(effectiveDelta);
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;

    const deltaX = dragOffset;
    const deltaTime = Date.now() - pointerStartRef.current.time;
    const isHorizontal = pointerStartRef.current.isLockedHorizontal;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    pointerStartRef.current = null;
    setIsDragging(false);

    if (!isHorizontal) {
      setDragOffset(0);
      return;
    }

    // Hitung kecepatan gesek (flick speed)
    const velocity = Math.abs(deltaX) / Math.max(1, deltaTime);
    const flickThreshold = 0.35;
    const distanceThreshold = containerWidth * 0.16;

    if (
      (deltaX < -distanceThreshold ||
        (velocity > flickThreshold && deltaX < -30)) &&
      activeIndex < 4
    ) {
      // Geser maju ke tab berikutnya
      snapToIndex(activeIndex + 1);
    } else if (
      (deltaX > distanceThreshold ||
        (velocity > flickThreshold && deltaX > 30)) &&
      activeIndex > 0
    ) {
      // Geser mundur ke tab sebelumnya
      snapToIndex(activeIndex - 1);
    } else {
      // Membal kembali ke posisi semula (snap back)
      snapToIndex(activeIndex);
    }
  };

  const handlePointerCancel = (e: PointerEvent<HTMLDivElement>) => {
    handlePointerUp(e);
  };

  // Posisi kalkulasi progress kanvas (0 s/d 4)
  const currentPos =
    activeIndex - dragOffset / (containerWidth > 0 ? containerWidth : 1);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="relative w-full flex-1 overflow-hidden touch-pan-y select-none"
      style={{ cursor: isDragging ? "grabbing" : "default" }}
    >
      {/* Horizontal Strip Track (Menampung 5 Halaman Berdampingan Full Width) */}
      <div
        className="flex w-full will-change-transform"
        style={{
          transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
          transition: isDragging
            ? "none"
            : "transform 480ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {WORKSPACE_PANELS.map((panel, index) => {
          const isMounted = mountedTabs.has(index);
          const distance = Math.abs(index - currentPos);
          const clampedDist = Math.min(1, distance);

          // Spatial Scale: 1.0 (aktif) -> 0.985 (sangat halus saat geser)
          const scale = 1 - clampedDist * 0.015;
          // Opacity Fade: 1.0 -> 0.65 saat keluar
          const opacity = 1 - clampedDist * 0.35;

          const PanelComponent = panel.Component;

          return (
            <div
              key={panel.id}
              aria-hidden={index !== activeIndex}
              className="w-full min-w-full shrink-0 flex flex-col items-center px-4 sm:px-8 md:px-12 lg:px-16"
            >
              <div
                className="w-full will-change-transform"
                style={{
                  transform: `scale(${scale})`,
                  opacity,
                  transition: isDragging
                    ? "none"
                    : "transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                {isMounted ? (
                  <PanelComponent />
                ) : (
                  // Placeholder kerangka saat panel belum pernah dibuka (Hemat Request & Memori)
                  <div className="flex h-[60vh] w-full items-center justify-center rounded-3xl border border-surface-container-high/60 bg-surface-container-low/40 p-8">
                    <div className="flex items-center gap-3 text-on-surface-variant font-mono text-sm animate-pulse">
                      <span>Memuat {panel.label}...</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
