"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useDailyQuests } from "@/modules/gamification/features/daily-quests/hooks/queries/useDailyQuests";
import type { UIDailyQuest } from "@/modules/gamification/features/daily-quests/types/daily-quests.types";

/**
 * Widget daftar misi harian pembelajar dengan visual progress & status.
 * Data dari backend via useDailyQuests hook.
 * Status: selesai/belum (bukan persen karangan).
 */
export function DailyQuestsWidget({
  allQuestsHref = "/home/misi",
}: {
  allQuestsHref?: string;
} = {}) {
  const { data: dailyQuests, isLoading, error } = useDailyQuests();

  const quests = dailyQuests?.quests ?? [];

  if (isLoading) {
    return (
      <div className="bg-surface-container p-space-md lg:p-space-lg shadow-tactile-md border-2 border-outline-variant flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Misi Harian
          </h2>
          <Link
            href={allQuestsHref}
            className="font-label-badge text-label-badge text-primary-container hover:underline uppercase"
          >
            LIHAT SEMUA
          </Link>
        </div>
        <div className="flex flex-col gap-space-sm">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-space-md bg-surface-container-low p-space-sm px-space-md border-2 border-outline-variant/70 animate-pulse"
            >
              <div className="w-9 h-9 bg-surface-container-high flex items-center justify-center flex-shrink-0 rounded-lg" />
              <div className="flex-1 flex flex-col gap-1">
                <div className="h-4 w-48 bg-surface-container-highest rounded" />
                <div className="w-full h-2.5 bg-surface-container-lowest border border-outline-variant/60 overflow-hidden">
                  <div
                    className="h-full bg-surface-container-high"
                    style={{ width: "50%" }}
                  />
                </div>
              </div>
              <div className="text-on-surface-variant flex-shrink-0">
                <Icon name="inventory_2" className="w-5 h-5 text-tertiary" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-container p-space-md lg:p-space-lg shadow-tactile-md border-2 border-outline-variant flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Misi Harian
          </h2>
          <Link
            href={allQuestsHref}
            className="font-label-badge text-label-badge text-primary-container hover:underline uppercase"
          >
            LIHAT SEMUA
          </Link>
        </div>
        <div className="text-center py-4 text-error">
          <p className="font-body-md">Gagal memuat misi harian</p>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Silakan refresh halaman atau coba lagi nanti.
          </p>
        </div>
      </div>
    );
  }

  // Empty state: no quests
  if (quests.length === 0) {
    return (
      <div className="bg-surface-container p-space-md lg:p-space-lg shadow-tactile-md border-2 border-outline-variant flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Misi Harian
          </h2>
          <Link
            href={allQuestsHref}
            className="font-label-badge text-label-badge text-primary-container hover:underline uppercase"
          >
            LIHAT SEMUA
          </Link>
        </div>
        <div className="text-center py-8 text-on-surface-variant">
          <Icon
            name="assignment"
            className="text-[40px] mx-auto mb-3 opacity-50"
          />
          <p className="font-body-md">Belum ada misi harian</p>
          <p className="mt-1 font-body-sm">Misi akan muncul saat tersedia.</p>
        </div>
      </div>
    );
  }

  // Map quest slugs to icons and colors for visual variety
  const questConfig: Record<
    string,
    {
      icon: string;
      color: "secondary" | "tertiary";
      bgColor: string;
      borderColor: string;
    }
  > = {
    daily_xp: {
      icon: "bolt",
      color: "secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/40",
    },
    daily_code_run: {
      icon: "code",
      color: "tertiary",
      bgColor: "bg-tertiary/10",
      borderColor: "border-tertiary/40",
    },
    daily_lesson_complete: {
      icon: "menu_book",
      color: "tertiary",
      bgColor: "bg-tertiary/10",
      borderColor: "border-tertiary/40",
    },
    daily_streak: {
      icon: "local_fire_department",
      color: "secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/40",
    },
  };

  return (
    <div className="bg-surface-container p-space-md lg:p-space-lg shadow-tactile-md border-2 border-outline-variant flex flex-col gap-space-md">
      <div className="flex items-center justify-between">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Misi Harian
        </h2>
        <Link
          href={allQuestsHref}
          className="font-label-badge text-label-badge text-primary-container hover:underline uppercase"
        >
          LIHAT SEMUA
        </Link>
      </div>
      <div className="flex flex-col gap-space-sm">
        {quests.map((quest: UIDailyQuest) => {
          const isDone = quest.doneToday;
          const config = questConfig[quest.slug] || {
            icon: "radio_button_unchecked",
            color: "tertiary",
            bgColor: "bg-tertiary/10",
            borderColor: "border-tertiary/40",
          };
          const iconColor =
            config.color === "secondary"
              ? "text-secondary"
              : config.color === "tertiary"
                ? "text-tertiary"
                : "text-primary";
          const progressColor =
            config.color === "secondary"
              ? "bg-secondary"
              : config.color === "tertiary"
                ? "bg-tertiary"
                : "bg-primary";

          // For now, show simple done/not done since backend only provides boolean
          // In future, backend could provide current/target values
          const progressPercent = isDone ? 100 : 0;
          const progressText = isDone ? "Selesai" : "Belum dimulai";

          return (
            <div
              key={quest.slug}
              className={`flex items-center gap-space-md bg-surface-container-low p-space-sm px-space-md border-2 border-outline-variant/70 ${isDone ? "opacity-80" : ""}`}
            >
              <div
                className={`w-9 h-9 ${config.bgColor} ${config.borderColor} flex items-center justify-center flex-shrink-0 rounded-lg ${iconColor}`}
              >
                <Icon name={config.icon} className="w-5 h-5" />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-body-md text-body-sm text-on-surface font-bold">
                    {quest.title}
                  </span>
                  <span className="font-label-counter text-label-counter text-tertiary">
                    {progressText}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-container-lowest border border-outline-variant/60 overflow-hidden">
                  <div
                    className={`h-full ${progressColor} transition-all duration-500`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
              <div className="text-on-surface-variant flex-shrink-0">
                <Icon
                  name={isDone ? "inventory_2" : "lock"}
                  className={`w-5 h-5 ${isDone ? "text-tertiary" : "text-on-surface-variant"}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
