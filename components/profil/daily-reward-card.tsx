"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/components/ui/icon";
import { useDailyReward } from "@/modules/gamification/features/rewards/hooks/queries/useDailyReward";
import { useClaimDailyReward } from "@/modules/gamification/features/rewards/hooks/mutations/useClaimDailyReward";

type ToastType = "success" | "error" | "info";

interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

/**
 * Kartu Hadiah Harian (Daily Reward / Check-in).
 * Menampilkan nominal hari ini, day_in_cycle, streak, countdown ke next_claim_at.
 * Data dari backend via useDailyReward hook.
 * Desain sesuai referensi lofi pixel v2.
 */
export function DailyRewardCard() {
  const { data: reward, isLoading, error, refetch } = useDailyReward();
  const claimMutation = useClaimDailyReward();

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [countdown, setCountdown] = useState("");

  // Countdown timer effect - proper React pattern for timers
  useEffect(() => {
    if (!reward?.nextClaimTimestamp) return;

    const updateCountdown = () => {
      const now = Date.now();
      const remaining = reward.nextClaimTimestamp - now;

      if (remaining <= 0) {
        setCountdown("Bisa klaim sekarang!");
        refetch(); // Refresh to get new available state
        return;
      }

      const hours = Math.floor(remaining / (1000 * 60 * 60));
      const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

      if (hours > 0) {
        setCountdown(`${hours}j ${minutes}m ${seconds}s`);
      } else if (minutes > 0) {
        setCountdown(`${minutes}m ${seconds}s`);
      } else {
        setCountdown(`${seconds}s`);
      }
    };

    // Initial call inside interval callback avoids synchronous setState in effect body
    const interval = setInterval(updateCountdown, 1000);
    // Run once immediately to set initial value
    updateCountdown();
    return () => clearInterval(interval);
  }, [reward?.nextClaimTimestamp, refetch]);

  const showToast = (type: ToastType, message: string) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleClaim = async () => {
    if (!reward?.available || claimMutation.isPending) return;

    try {
      const result = await claimMutation.mutateAsync();
      if (result?.claimed && result.coinsAwarded > 0) {
        showToast(
          "success",
          `Berhasil klaim ${result.coinsAwarded} Koin! Streak: ${result.streak} hari.`,
        );
      } else {
        showToast("info", "Hadiah hari ini sudah diklaim.");
      }
    } catch (err: unknown) {
      const axiosError = err as {
        response?: { data?: { error?: { message?: string } } };
      };
      const message =
        axiosError.response?.data?.error?.message ??
        "Gagal klaim hadiah. Coba lagi.";
      showToast("error", message);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile lg:p-space-lg animate-pulse">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-surface-container-high" />
            <div className="h-5 w-32 bg-surface-container-high rounded" />
          </div>
          <div className="h-8 w-24 bg-surface-container-high rounded-xl" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-16 bg-surface-container-high rounded-full" />
          <div className="h-4 w-20 bg-surface-container-high rounded-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-space-md rounded-2xl border border-error/30 bg-error/10 p-space-md shadow-tactile lg:p-space-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="card_giftcard" className="text-[28px] text-tertiary" />
            <h2 className="font-sans text-headline-sm font-bold text-on-surface">
              Hadiah Harian
            </h2>
          </div>
          <span className="font-label-counter text-xs text-error">
            Gagal memuat
          </span>
        </div>
        <div className="text-center py-4 text-error">
          <p className="font-body-md">Gagal memuat hadiah harian</p>
          <button
            onClick={() => refetch()}
            className="mt-2 rounded-xl border border-secondary bg-secondary px-4 py-2 font-sans text-label-badge font-bold uppercase tracking-wider text-on-secondary hover:bg-secondary/90"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  // Calculate cycle progress (1-7)
  const dayInCycle = reward?.dayInCycle ?? 1;
  const streak = reward?.streak ?? 0;
  const available = reward?.available ?? false;
  const rewardAmount = reward?.reward ?? 10;
  const coins = reward?.coins ?? 0;

  // Cycle rewards array for visual indicator
  const cycleRewards = [10, 15, 20, 25, 30, 40, 50];

  return (
    <>
      {/* Toast Notifications */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`animate-slide-in rounded-2xl border px-5 py-3 font-sans text-body-md font-bold shadow-[0_8px_24px_rgba(0,0,0,0.6)] ${
              toast.type === "success"
                ? "border-tertiary bg-surface-container-high text-tertiary"
                : toast.type === "error"
                  ? "border-error bg-surface-container-high text-error"
                  : "border-secondary bg-surface-container-high text-secondary"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile lg:p-space-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-tertiary/15 text-tertiary">
              <Icon name="card_giftcard" className="text-[28px]" />
            </div>
            <h2 className="font-sans text-headline-sm font-bold text-on-surface">
              Hadiah Harian
            </h2>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-tertiary/20 px-3 py-1 font-bold text-tertiary">
            <Icon name="diamond" className="text-[16px]" />
            <span>{coins.toLocaleString("id-ID")} Koin</span>
          </div>
        </div>

        {/* Cycle Progress */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-sans text-body-sm font-semibold text-on-surface">
              Siklus 7 Hari • Hari ke-{dayInCycle}
            </span>
            <span className="font-mono text-label-counter font-bold text-tertiary">
              Streak: {streak} hari
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {cycleRewards.map((amount, idx) => {
              const day = idx + 1;
              const isCurrent = day === dayInCycle;
              const isPast = day < dayInCycle;

              return (
                <div
                  key={day}
                  className={`flex-1 flex flex-col items-center gap-0.5 relative ${
                    isCurrent ? "z-10" : ""
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all ${
                      isCurrent
                        ? "bg-secondary text-on-secondary shadow-[0_0_15px_rgba(239,197,43,0.6)] scale-110"
                        : isPast
                          ? "bg-secondary/30 text-on-surface-variant"
                          : "bg-surface-container-high text-outline"
                    }`}
                  >
                    {amount}
                    {isCurrent && (
                      <span className="ml-0.5 text-[10px]">Koin</span>
                    )}
                  </div>
                  <span
                    className={`font-label-badge text-[9px] ${
                      isCurrent
                        ? "text-secondary"
                        : isPast
                          ? "text-on-surface-variant"
                          : "text-outline"
                    }`}
                  >
                    H{day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Claim Button / Countdown */}
        <div className="mt-2 pt-2 border-t border-surface-container-high/60">
          {available ? (
            <button
              type="button"
              onClick={handleClaim}
              disabled={claimMutation.isPending}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {claimMutation.isPending ? (
                <>
                  <span className="animate-spin">⏳</span>
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <Icon name="check" className="text-[16px]" />
                  <span>Klaim {rewardAmount} Koin</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-low py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-outline opacity-60 cursor-not-allowed"
            >
              <Icon name="schedule" className="text-[16px]" />
              <span>Klaim berikutnya: {countdown || "Menghitung..."}</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
