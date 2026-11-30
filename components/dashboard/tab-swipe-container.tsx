"use client";

import {
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type TouchEvent,
  type PointerEvent,
} from "react";
import { useRouter } from "next/navigation";
import { NAV_ITEMS, type NavTabId } from "./app-bottom-nav";
import { cn } from "@/lib/utils";

type TabSwipeContainerProps = {
  current: NavTabId;
  children: ReactNode;
  className?: string;
};

/**
 * Container pembungkus halaman navigasi utama yang mendukung:
 * 1. Deteksi gesture swipe kanan & kiri (touch layar smartphone & drag mouse desktop)
 * 2. Transisi slide masuk yang responsif dan mulus
 * 3. Pembatasan ketat (Clamping/Mentok) di batas awal (Belajar) & batas akhir (Profil)
 *    -> Tidak ada perulangan/looping kembali dari Profil ke Belajar.
 * 4. Efek pantulan elastis (Tactile Bump) saat pengguna mencoba swipe melewati batas.
 */
export function TabSwipeContainer({
  current,
  children,
  className,
}: TabSwipeContainerProps) {
  const router = useRouter();
  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === current);

  const [slideAnimation, setSlideAnimation] = useState<string>("");
  const [bumpAnimation, setBumpAnimation] = useState<string>("");

  const prevIndexRef = useRef<number>(currentIndex);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const pointerStartRef = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );

  // Prefetch semua tab utama untuk transisi instan
  useEffect(() => {
    NAV_ITEMS.forEach((item) => {
      router.prefetch(item.href);
    });
  }, [router]);

  // Efek transisi ketika tab berganti
  useEffect(() => {
    if (prevIndexRef.current !== currentIndex) {
      if (currentIndex > prevIndexRef.current) {
        // Pindah maju (ke kanan): halaman baru meluncur masuk dari kanan
        setSlideAnimation("animate-tab-slide-right");
      } else {
        // Pindah mundur (ke kiri): halaman baru meluncur masuk dari kiri
        setSlideAnimation("animate-tab-slide-left");
      }
      prevIndexRef.current = currentIndex;

      const timer = setTimeout(() => {
        setSlideAnimation("");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  const triggerBump = (type: "start" | "end") => {
    setBumpAnimation(
      type === "end" ? "animate-tab-end-bump" : "animate-tab-start-bump",
    );
    const timer = setTimeout(() => {
      setBumpAnimation("");
    }, 320);
    return () => clearTimeout(timer);
  };

  // Navigasi Terbatas (Linear Clamped Navigation)
  const handleSwipeAction = (deltaX: number) => {
    // Geser ke kiri (drag ke arah kiri) -> INGIN MAJU KE TAB BERIKUTNYA
    if (deltaX < -50) {
      if (currentIndex < NAV_ITEMS.length - 1) {
        const nextItem = NAV_ITEMS[currentIndex + 1];
        router.push(nextItem.href);
      } else {
        // MENTOK DI PROFIL!
        // Sesuai permintaan user: tidak boleh looping kembali ke tab Belajar!
        triggerBump("end");
      }
    }
    // Geser ke kanan (drag ke arah kanan) -> INGIN MUNDUR KE TAB SEBELUMNYA
    else if (deltaX > 50) {
      if (currentIndex > 0) {
        const prevItem = NAV_ITEMS[currentIndex - 1];
        router.push(prevItem.href);
      } else {
        // MENTOK DI BELAJAR!
        // Tidak boleh swipe mundur lagi melewati tab awal.
        triggerBump("start");
      }
    }
  };

  // --- Touch Event Handlers (Mobile / Tablet) ---
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    const deltaTime = Date.now() - touchStartRef.current.time;

    touchStartRef.current = null;

    // Pastikan swipe bersifat horizontal dominan dan cepat
    if (
      Math.abs(deltaX) > 50 &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.5 &&
      deltaTime < 800
    ) {
      handleSwipeAction(deltaX);
    }
  };

  // --- Pointer Event Handlers (Desktop Mouse Drag Support) ---
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Abaikan jika user mengklik elemen interaktif (tombol, input, editor, link)
    const target = e.target as HTMLElement;
    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest("input") ||
      target.closest("textarea") ||
      target.closest("code") ||
      target.closest("pre") ||
      target.closest("[data-no-swipe]")
    ) {
      return;
    }

    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
    };
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const deltaX = e.clientX - pointerStartRef.current.x;
    const deltaY = e.clientY - pointerStartRef.current.y;
    const deltaTime = Date.now() - pointerStartRef.current.time;

    pointerStartRef.current = null;

    if (
      Math.abs(deltaX) > 65 &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.5 &&
      deltaTime < 600
    ) {
      handleSwipeAction(deltaX);
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className={cn(
        "relative w-full flex-1 touch-pan-y select-none transition-transform will-change-transform",
        slideAnimation,
        bumpAnimation,
        className,
      )}
    >
      {children}
    </div>
  );
}
