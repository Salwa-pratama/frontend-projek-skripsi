"use client";

import { Icon } from "@/components/ui/icon";
import { useBadges } from "@/modules/gamification/features/achievements/hooks/queries/useBadges";
import type { UIBadge } from "@/modules/gamification/features/achievements/types/achievement.types";

function getTierColor(tier: UIBadge["tier"]): {
  bg: string;
  icon: string;
  bar: string;
  badge: string;
} {
  switch (tier) {
    case "bronze":
      return {
        bg: "bg-amber-100/30 dark:bg-amber-900/30 shadow-[0_3px_0_0_#b87300]",
        icon: "text-amber-700 dark:text-amber-300 text-[28px]",
        bar: "bg-amber-600",
        badge:
          "font-label-badge text-[11px] text-amber-700 bg-amber-100/50 px-2 py-0.5 rounded-md",
      };
    case "silver":
      return {
        bg: "bg-slate-100/30 dark:bg-slate-800/30 shadow-[0_3px_0_0_#475569]",
        icon: "text-slate-600 dark:text-slate-400 text-[28px]",
        bar: "bg-slate-500",
        badge:
          "font-label-badge text-[11px] text-slate-600 bg-slate-100/50 px-2 py-0.5 rounded-md",
      };
    case "gold":
      return {
        bg: "bg-yellow-100/30 dark:bg-yellow-900/30 shadow-[0_3px_0_0_#ca8a04]",
        icon: "text-yellow-700 dark:text-yellow-300 text-[28px]",
        bar: "bg-yellow-600",
        badge:
          "font-label-badge text-[11px] text-yellow-700 bg-yellow-100/50 px-2 py-0.5 rounded-md",
      };
  }
}

function getLockedStyles() {
  return {
    bg: "bg-surface-container-high shadow-[0_3px_0_0_#041015]",
    icon: "text-outline text-[26px]",
    bar: "bg-outline",
    badge: "font-label-badge text-[10px] text-outline uppercase",
    card: "bg-surface-container-low/50 opacity-60",
  };
}

export function AchievementsCard() {
  const { data: badges, isLoading, error, refetch } = useBadges();

  const completedCount = badges?.filter((b) => !b.isLocked).length ?? 0;
  const totalCount = badges?.length ?? 0;

  if (isLoading) {
    return (
      <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Icon name="military_tech" className="text-secondary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Pencapaian &amp; Lencana
            </h2>
          </div>
          <span className="font-label-counter text-xs text-tertiary animate-pulse">
            Memuat...
          </span>
        </div>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="p-3.5 rounded-2xl flex items-start gap-3.5 animate-pulse bg-surface-container-low"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-surface-container-high">
                <Icon
                  name="military_tech"
                  className="text-outline text-[26px]"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="h-5 w-3/4 bg-surface-container-high rounded animate-pulse" />
                <div className="mt-1 h-3 w-1/2 bg-surface-container-high rounded animate-pulse" />
                <div className="mt-2.5 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-outline h-full rounded-full"
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] border border-error/30">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Icon name="military_tech" className="text-secondary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Pencapaian &amp; Lencana
            </h2>
          </div>
          <span className="font-label-counter text-xs text-error">
            Gagal memuat
          </span>
        </div>
        <div className="text-center py-4 text-error">
          <p className="font-body-md">Gagal memuat lencana</p>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Silakan coba lagi.
          </p>
          <button
            onClick={() => refetch()}
            className="mt-4 rounded-xl border border-secondary bg-secondary px-4 py-2 font-sans text-label-badge font-bold uppercase tracking-wider text-on-secondary hover:bg-secondary/90"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  // No badges data from API (empty array)
  if (!badges || badges.length === 0) {
    return (
      <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Icon name="military_tech" className="text-secondary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Pencapaian &amp; Lencana
            </h2>
          </div>
          <span className="font-label-counter text-xs text-tertiary">
            0 / 0 Selesai
          </span>
        </div>
        <div className="text-center py-8 text-on-surface-variant">
          <Icon
            name="military_tech"
            className="text-[40px] mx-auto mb-3 opacity-50"
          />
          <p className="font-sans text-body-md">Belum ada lencana tersedia</p>
          <p className="mt-1 font-sans text-body-sm">
            Lencana akan muncul saat kamu menyelesaikan misi dan naik level.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Icon name="military_tech" className="text-secondary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Pencapaian &amp; Lencana
          </h2>
        </div>
        <span className="font-label-counter text-xs text-tertiary">
          {completedCount} / {totalCount} Selesai
        </span>
      </div>

      <div className="space-y-4">
        {badges.map((item) => {
          const tierColor = getTierColor(item.tier);
          const lockedStyles = getLockedStyles();

          const isLocked = item.isLocked;
          const iconStyle = isLocked ? lockedStyles : tierColor;
          const barColor = isLocked ? lockedStyles.bar : tierColor.bar;
          const badgeClass = isLocked ? lockedStyles.badge : tierColor.badge;
          const cardBg = isLocked
            ? lockedStyles.card
            : "bg-surface-container-low";

          return (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl flex items-start gap-3.5 ${cardBg}`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconStyle.bg}`}
              >
                <Icon name={item.icon} className={iconStyle.icon} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-body-md text-on-surface font-bold truncate">
                    {item.title}
                  </h3>
                  {item.badgeLabel && (
                    <span className={badgeClass}>{item.badgeLabel}</span>
                  )}
                </div>
                <p className="font-body-sm text-[12px] text-on-surface-variant mt-0.5">
                  {item.description}
                </p>
                <div className="w-full bg-surface-container-high h-2 rounded-full mt-2.5 overflow-hidden">
                  <div
                    className={`${barColor} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
                {item.unlockedAt && !isLocked && (
                  <p className="font-body-sm text-[11px] text-tertiary mt-1.5">
                    Dibuka:{" "}
                    {new Date(item.unlockedAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
