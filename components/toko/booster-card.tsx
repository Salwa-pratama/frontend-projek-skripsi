"use client";

import { useState, useEffect, useMemo } from "react";
import { Icon } from "@/components/ui/icon";
import { getServerTimeRemaining, isServerDateActive } from "@/lib/server-date";
import type { UICatalogItem } from "@/modules/gamification/features/store/types/store.types";

type BoosterCardProps = {
  item: UICatalogItem;
  onBuy?: (item: UICatalogItem) => void;
  onUse?: (item: UICatalogItem) => void;
  isLoading?: boolean;
};

/**
 * Kartu Item Booster & Daya Tahan Belajar (Nyawa, Streak Freeze, 2x XP, dsb).
 * Data dari backend via UICatalogItem.
 * Desain sesuai referensi lofi pixel v2.
 */
export function BoosterCard({
  item,
  onBuy,
  onUse,
  isLoading,
}: BoosterCardProps) {
  const isHeart = item.icon === "favorite";
  const isHeartsRefill = item.effect === "hearts_refill";
  const isHeartsUnlimited = item.effect === "hearts_unlimited";
  const isXPBoost = item.effect === "xp_boost";
  const isStreakFreeze = item.effect === "streak_freeze";

  const isOwned = item.isOwned;
  const canUse = item.canUse;

  // Compute time values - isActive based on active_until > now (UTC), NOT on isOwned (so xp-potion shows AKTIF even when quantity=0)
  const { isActive, timeRemaining: initialRemaining } = useMemo(() => {
    const active = isServerDateActive(item.active_until);
    const remaining = active ? getServerTimeRemaining(item.active_until) : 0;
    return { isActive: active, timeRemaining: remaining };
  }, [item.active_until]);

  const [remainingMs, setRemainingMs] = useState(initialRemaining);

  // Update timer every second
  useEffect(() => {
    if (!isActive || remainingMs <= 0) return;
    const interval = setInterval(() => {
      setRemainingMs((prev) => Math.max(0, prev - 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, remainingMs]);

  // Sync remainingMs when initialRemaining changes (e.g., server data update)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRemainingMs(initialRemaining);
  }, [initialRemaining]);

  const formatTime = (ms: number) => {
    const totalMinutes = Math.ceil(ms / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours > 0 ? `${hours}j ${minutes}m` : `${minutes}m`;
  };

  const getStatusBadge = () => {
    if (isActive)
      return {
        label: `AKTIF ${formatTime(remainingMs)}`,
        tone: "primary" as const,
      };
    if (isOwned) {
      if (canUse)
        return { label: `${item.quantity}x`, tone: "secondary" as const };
      if (isHeartsRefill)
        return { label: "Nyawa Penuh", tone: "error" as const };
      return { label: "DIMILIKI", tone: "surface" as const };
    }
    return {
      label: item.price.toLocaleString("id-ID") + " Koin",
      tone: "tertiary" as const,
    };
  };

  const status = getStatusBadge();

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1">
      <div className="flex flex-col gap-space-sm">
        {/* Visual Box Container */}
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-surface-container-high/60 bg-surface-container-low">
          <div
            className={`absolute inset-0 bg-radial ${
              isHeart
                ? "from-error/15"
                : isHeartsUnlimited
                  ? "from-primary/15"
                  : "from-tertiary/15"
            } to-transparent`}
          />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-container-high bg-surface-container shadow-tactile-sm transition-transform group-hover:scale-105">
            <Icon
              name={item.icon}
              filled
              className={`text-[36px] ${
                isHeart
                  ? "text-error"
                  : isHeartsUnlimited
                    ? "text-primary"
                    : isXPBoost
                      ? "text-secondary"
                      : isStreakFreeze
                        ? "text-tertiary"
                        : "text-primary"
              }`}
            />
          </div>

          {/* Status Badge */}
          {status.label && (
            <span
              className={`absolute right-2 top-2 rounded-full px-2 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wider ${
                status.tone === "error"
                  ? "bg-error text-on-error"
                  : status.tone === "secondary"
                    ? "bg-secondary text-on-secondary shadow-tactile-xs"
                    : status.tone === "primary"
                      ? "bg-primary text-on-primary"
                      : status.tone === "surface"
                        ? "bg-surface-container-high text-on-surface-variant"
                        : "bg-outline text-outline"
              }`}
            >
              {status.label}
            </span>
          )}

          {/* Active timer for xp-potion / infinite-hearts */}
          {isActive && item.active_until && (
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-1 rounded bg-surface-container-high/90 px-1.5 py-0.5 font-mono text-[10px] text-tertiary">
              <Icon name="timer" className="text-[12px]" />
              <span>{formatTime(remainingMs)}</span>
            </div>
          )}
        </div>

        {/* Info Judul & Deskripsi */}
        <div className="flex flex-col gap-1">
          <h3 className="font-sans text-headline-sm font-bold text-on-surface">
            {item.title}
          </h3>
          <p className="line-clamp-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
            {item.description}
          </p>
          {item.duration_minutes && !isOwned && (
            <p className="font-mono text-[11px] text-tertiary">
              Durasi: {item.duration_minutes} menit
            </p>
          )}
        </div>
      </div>

      {/* Footer Harga & Tombol Beli/Gunakan */}
      <div className="mt-space-md flex flex-col gap-space-xs border-t border-surface-container-high/60 pt-space-sm">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-on-surface-variant">Harga:</span>
          <div className="flex items-center gap-1 font-mono font-bold text-tertiary">
            <Icon name="diamond" filled className="text-[14px]" />
            <span>{item.price.toLocaleString("id-ID")}</span>
            <span className="text-on-surface-variant">Koin</span>
          </div>
        </div>

        {isOwned && canUse && onUse ? (
          <button
            type="button"
            onClick={() => onUse(item)}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-tertiary bg-tertiary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-tertiary-container shadow-tactile transition-all hover:bg-tertiary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <Icon name="play_arrow" className="text-[16px]" />
                <span>Gunakan</span>
              </>
            )}
          </button>
        ) : isOwned && isActive && !canUse ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-default items-center justify-center gap-1.5 rounded-xl border border-primary/40 bg-primary-container/20 py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-primary shadow-tactile-xs"
          >
            <Icon name="timer" className="text-[16px]" />
            <span>Aktif: {formatTime(remainingMs)}</span>
          </button>
        ) : isOwned && !canUse && isHeartsRefill ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-low py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-outline opacity-60"
          >
            <Icon name="check" className="text-[16px]" />
            <span>Nyawa Masih Penuh</span>
          </button>
        ) : isOwned && !canUse ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-low py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-outline opacity-60"
          >
            <Icon name="info" className="text-[16px]" />
            <span>Tidak Tersedia</span>
          </button>
        ) : isActive && !isOwned && onBuy ? (
          <button
            type="button"
            onClick={() => onBuy(item)}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <Icon name="replay" className="text-[16px]" />
                <span>Perpanjang</span>
              </>
            )}
          </button>
        ) : !isOwned && onBuy ? (
          <button
            type="button"
            onClick={() => onBuy(item)}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <Icon name="shopping_cart" className="text-[16px]" />
                <span>Beli</span>
              </>
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
