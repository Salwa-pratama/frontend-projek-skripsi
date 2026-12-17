"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/components/ui/icon";
import { useHearts } from "@/modules/gamification/features/hearts/hooks/queries/useHearts";
import { useQueryClient } from "@tanstack/react-query";

interface NoHeartsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToStore: () => void;
  regenTimerSeconds?: number;
}

const REGEN_INTERVAL_MINUTES = 30;
const REGEN_INTERVAL_SECONDS = REGEN_INTERVAL_MINUTES * 60;

/**
 * Dialog modal ketika user kehabisan nyawa (403 no_hearts dari backend).
 * Menampilkan timer regenerasi nyawa dan link ke Toko untuk beli refill.
 */
export function NoHeartsDialog({
  isOpen,
  onClose,
  onGoToStore,
  regenTimerSeconds,
}: NoHeartsDialogProps) {
  const queryClient = useQueryClient();
  const { data: hearts, refetch } = useHearts();

  // Local countdown state that ticks down
  const [countdown, setCountdown] = useState(
    regenTimerSeconds ?? REGEN_INTERVAL_SECONDS,
  );

  // Countdown timer - decrements every second
  useEffect(() => {
    if (!isOpen || countdown <= 0) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Refetch hearts when timer reaches 0
          refetch();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, countdown, refetch]);

  // Refresh hearts when countdown reaches 0 and dialog is still open
  useEffect(() => {
    if (countdown === 0 && isOpen) {
      refetch();
      queryClient.invalidateQueries({ queryKey: ["gamification", "hearts"] });
    }
  }, [countdown, isOpen, queryClient, refetch]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!isOpen) return null;

  // Determine display countdown: prefer server time if available and not synced yet
  const serverTime = hearts?.time_until_refill
    ? Math.ceil(hearts.time_until_refill / 1000)
    : null;
  // Use server time if it differs significantly from local (initial sync)
  const displayCountdown =
    serverTime !== null && Math.abs(serverTime - countdown) > 5
      ? serverTime
      : countdown;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-md rounded-3xl border border-surface-container-high bg-surface-container p-6 shadow-[0_16px_48px_rgba(0,0,0,0.5)] animate-slide-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="no-hearts-title"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest transition-colors"
          aria-label="Tutup dialog"
        >
          <Icon name="close" className="text-[20px]" />
        </button>

        {/* Icon */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-error/10">
          <Icon name="favorite_border" className="text-[32px] text-error" />
        </div>

        {/* Title */}
        <h2
          id="no-hearts-title"
          className="text-center font-sans text-headline-md font-bold text-on-surface"
        >
          Nyawa Habis!
        </h2>

        {/* Message */}
        <p className="mt-2 text-center font-sans text-body-md text-on-surface-variant">
          Kamu tidak memiliki nyawa tersisa untuk mencoba latihan ini. Nyawa
          berkurang 1 setiap kali misi gagal dieksekusi.
        </p>

        {/* Regen Timer */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl bg-error/10 px-4 py-3">
            <Icon name="schedule" className="text-[20px] text-error" />
            <div className="flex flex-col">
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-error">
                Regenerasi Nyawa
              </span>
              <span className="font-mono text-headline-sm font-bold text-on-surface">
                {displayCountdown > 0 ? formatTime(displayCountdown) : "Siap!"}
              </span>
            </div>
          </div>

          {displayCountdown > 0 && (
            <p className="font-sans text-body-sm text-on-surface-variant text-center">
              1 nyawa pulih setiap {REGEN_INTERVAL_MINUTES} menit (maksimal 5/5)
            </p>
          )}

          {displayCountdown === 0 && (
            <p className="font-sans text-body-sm text-tertiary text-center font-bold">
              Nyawa sudah pulih! Coba jalankan lagi.
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-surface-container-high bg-surface-container py-3 font-sans text-label-badge font-bold uppercase tracking-wider text-on-surface shadow-tactile-sm transition-all hover:bg-surface-container-high"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToStore();
            }}
            className="rounded-xl border-b-[3px] border-[#00285c] bg-primary-container py-3 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none"
          >
            <Icon name="storefront" className="text-[16px] inline-block mr-1" />
            Buka Toko
          </button>
        </div>

        {/* Info about items */}
        <div className="mt-4 rounded-xl bg-surface-container-low p-3 text-center">
          <p className="font-sans text-body-sm text-on-surface-variant">
            Di Toko tersedia:{" "}
            <span className="font-bold text-secondary">
              Isi Penuh Nyawa (5/5)
            </span>{" "}
            &amp;{" "}
            <span className="font-bold text-primary">
              Nyawa Tak Terbatas (60 menit)
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
