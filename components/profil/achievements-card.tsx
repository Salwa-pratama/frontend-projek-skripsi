"use client";

import { Icon } from "@/components/ui/icon";
import { useBadges } from "@/modules/gamification/features/achievements/hooks/queries/useBadges";
import type { UIBadge } from "@/modules/gamification/features/achievements/types/achievement.types";

/** Fallback mock data hanya untuk dev saat backend belum siap. */
const fallbackBadges: UIBadge[] = [
  {
    id: "first_quest",
    title: "Langkah Pertama",
    description: "Selesaikan misi pertamamu dengan sempurna.",
    icon: "flag",
    tier: "bronze",
    progress: 0,
    total: 1,
    progressPercent: 0,
    unlocked: false,
    unlockedAt: null,
    badgeLabel: "0/1",
    isLocked: true,
  },
  {
    id: "streak_7",
    title: "Streak 7 Hari",
    description: "Jaga nyala api belajar selama seminggu penuh.",
    icon: "local_fire_department",
    tier: "silver",
    progress: 0,
    total: 7,
    progressPercent: 0,
    unlocked: false,
    unlockedAt: null,
    badgeLabel: "0/7",
    isLocked: true,
  },
  {
    id: "level_5",
    title: "Level 5 Tercapai",
    description: "Naik ke level 5 dan buktikan konsistensimu.",
    icon: "emoji_events",
    tier: "gold",
    progress: 0,
    total: 5,
    progressPercent: 0,
    unlocked: false,
    unlockedAt: null,
    badgeLabel: "0/5",
    isLocked: true,
  },
];

function getTierColor(tier: UIBadge["tier"]): { bg: string; icon: string; bar: string; badge: string } {
  switch (tier) {
    case "bronze":
      return {
        bg: "bg-amber-100/30 dark:bg-amber-900/30 shadow-[0_3px_0_0_#b87300]",
        icon: "text-amber-700 dark:text-amber-300 text-[28px]",
        bar: "bg-amber-600",
        badge: "font-label-badge text-[11px] text-amber-700 bg-amber-100/50 px-2 py-0.5 rounded-md",
      };
    case "silver":
      return {
        bg: "bg-slate-100/30 dark:bg-slate-800/30 shadow-[0_3px_0_0_#475569]",
        icon: "text-slate-600 dark:text-slate-400 text-[28px]",
        bar: "bg-slate-500",
        badge: "font-label-badge text-[11px] text-slate-600 bg-slate-100/50 px-2 py-0.5 rounded-md",
      };
    case "gold":
      return {
        bg: "bg-yellow-100/30 dark:bg-yellow-900/30 shadow-[0_3px_0_0_#ca8a04]",
        icon: "text-yellow-700 dark:text-yellow-300 text-[28px]",
        bar: "bg-yellow-600",
        badge: "font-label-badge text-[11px] text-yellow-700 bg-yellow-100/50 px-2 py-0.5 rounded-md",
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
  const { data: badges, isLoading, error } = useBadges();

  // Gunakan data API jika ada, fallback ke mock jika error/loading dan backend belum siap
  const displayBadges = badges ?? fallbackBadges;
  const isUsingFallback = !badges;

  const completedCount = displayBadges.filter((b) => !b.isLocked).length;
  const totalCount = displayBadges.length;

  if (isLoading && !badges) {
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
          {fallbackBadges.map((item) => (
            <div key={item.id} className="p-3.5 rounded-2xl flex items-start gap-3.5 animate-pulse bg-surface-container-low">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-surface-container-high">
                <Icon name={item.icon} className="text-outline text-[26px]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="h-5 w-3/4 bg-surface-container-high rounded animate-pulse" />
                <div className="mt-1 h-3 w-1/2 bg-surface-container-high rounded animate-pulse" />
                <div className="mt-2.5 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div className="bg-outline h-full rounded-full" style={{ width: "0%" }} />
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
            Silakan refresh halaman atau coba lagi nanti.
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
        {displayBadges.map((item) => {
          const tierColor = getTierColor(item.tier);
          const lockedStyles = getLockedStyles();

          const isLocked = item.isLocked;
          const iconStyle = isLocked ? lockedStyles : tierColor;
          const barColor = isLocked ? lockedStyles.bar : tierColor.bar;
          const badgeClass = isLocked ? lockedStyles.badge : tierColor.badge;
          const cardBg = isLocked ? lockedStyles.card : "bg-surface-container-low";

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
                    Dibuka: {new Date(item.unlockedAt).toLocaleDateString("id-ID", {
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
      {isUsingFallback && (
        <p className="mt-4 text-center font-body-xs text-outline">
          Menampilkan data contoh (backend belum siap)
        </p>
      )}
    </div>
  );
}