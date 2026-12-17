"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@/components/ui/icon";
import { curriculum } from "@/lib/curriculum";
import { profileKeys } from "@/modules/gamification/features/profile/hooks/profile.keys";
import { profileService } from "@/modules/gamification/features/profile/services/profile.service";
import { useHearts } from "@/modules/gamification/features/hearts/hooks/queries/useHearts";

type AppHeaderProps = {
  streak?: number;
  coins?: number;
  level?: number;
  subtitle?: string;
};

const pythonVersion = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

/**
 * Header persisten untuk seluruh halaman pembelajaran & dashboard gamifikasi.
 * HUD di kanan membaca data gamifikasi asli user (streak, koin, level, nyawa);
 * prop hanya dipakai sebagai override, misalnya untuk pratinjau di halaman statis.
 */
export function AppHeader({
  streak,
  coins,
  level,
  subtitle = `Python ${pythonVersion}`,
}: AppHeaderProps) {
  const { data: profile } = useQuery({
    queryKey: profileKeys.all,
    queryFn: profileService.getProfile,
    staleTime: 30_000,
    retry: 0,
  });

  const { data: hearts } = useHearts();

  const shownStreak = streak ?? profile?.streak;
  const shownCoins = coins ?? profile?.coins;
  const shownLevel = level ?? profile?.level;

  const formatHeartsTime = (ms: number | null) => {
    if (!ms || ms <= 0) return "0:00";
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-16 items-center justify-between border-b border-surface-container-high/60 bg-surface/90 px-space-md shadow-tactile-sm backdrop-blur-xl lg:px-space-xl">
      {/* Brand logo & chapter/level subtitle */}
      <Link
        href="/home"
        className="group flex items-center gap-space-sm rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="PyJourney — Beranda"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-container-high/80 bg-surface-container-high shadow-tactile-sm transition-transform group-hover:-translate-y-0.5">
          <Icon name="terminal" filled className="text-[24px] text-tertiary" />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-headline-sm font-bold leading-tight tracking-tight text-on-surface">
            PyJourney
          </span>
          <span className="font-sans text-[10px] font-bold uppercase leading-none tracking-wider text-tertiary">
            {subtitle}
          </span>
        </div>
      </Link>

      {/* Gamification Status Bar (HUD) */}
      <div className="flex items-center gap-1 sm:gap-space-sm lg:gap-space-md">
        {/* Streak HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-secondary shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={`Streak belajar: ${shownStreak ?? 0} hari aktif berturut-turut`}
        >
          <Icon
            name="local_fire_department"
            filled
            className="text-[18px] sm:text-[22px]"
          />
          <span className="font-mono text-label-counter font-bold">
            {shownStreak ?? "—"}
          </span>
        </div>

        {/* Koin HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-tertiary shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={`Python Koin: ${shownCoins ?? 0}`}
        >
          <Icon name="diamond" filled className="text-[18px] sm:text-[22px]" />
          <span className="font-mono text-label-counter font-bold">
            {shownCoins ?? "—"}
          </span>
        </div>

        {/* Level HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-primary shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={`Level ${shownLevel ?? 1} — ${profile?.levelTitle ?? "Pemula"}`}
        >
          <Icon name="trophy" filled className="text-[18px] sm:text-[22px]" />
          <span className="font-mono text-label-counter font-bold">
            {shownLevel ?? "—"}
          </span>
        </div>

        {/* Nyawa / Hearts HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-error shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={
            hearts?.is_unlimited
              ? "Nyawa Tak Terbatas Aktif!"
              : hearts?.is_full
                ? `Nyawa penuh (${hearts?.hearts ?? 5}/${hearts?.max_hearts ?? 5})`
                : `Nyawa: ${hearts?.hearts ?? 5}/${hearts?.max_hearts ?? 5} — Regen dalam ${formatHeartsTime(hearts?.time_until_refill ?? null)}`
          }
        >
          {hearts?.is_unlimited ? (
            <>
              <Icon
                name="favorite"
                filled
                className="text-[18px] sm:text-[22px] animate-pulse"
              />
              <span className="font-mono text-label-counter font-bold text-error">
                ∞
              </span>
            </>
          ) : (
            <>
              <Icon
                name={hearts?.is_full ? "favorite" : "favorite_border"}
                filled={hearts?.is_full}
                className="text-[18px] sm:text-[22px]"
              />
              <span className="font-mono text-label-counter font-bold">
                {hearts?.hearts ?? "—"}/{hearts?.max_hearts ?? 5}
              </span>
              {!hearts?.is_full &&
                !hearts?.is_unlimited &&
                hearts?.time_until_refill && (
                  <span className="font-mono text-[10px] text-on-surface-variant">
                    {formatHeartsTime(hearts.time_until_refill)}
                  </span>
                )}
            </>
          )}
        </div>

        {/* Profile Avatar Trigger */}
        <Link
          href="/home/profil"
          aria-label="Profil Pengguna"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary shadow-rim-primary transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-9 sm:w-9"
        >
          <Icon name="person" filled className="text-[18px] sm:text-[20px]" />
        </Link>
      </div>
    </header>
  );
}
