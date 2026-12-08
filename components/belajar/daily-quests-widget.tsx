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
      <div className="flex flex-col gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile lg:p-space-lg">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-headline-sm font-bold text-on-surface">
            Misi Harian
          </h2>
          <Link
            href={allQuestsHref}
            className="font-sans text-label-badge font-bold uppercase tracking-wider text-primary hover:underline"
          >
            LIHAT SEMUA
          </Link>
        </div>

        <div className="flex flex-col gap-space-sm">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-space-md rounded-xl border border-surface-container-high/50 bg-surface-container-low px-space-md py-space-sm animate-pulse"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-container-high" />
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="h-4 w-32 bg-surface-container-high rounded" />
                  <div className="h-4 w-16 bg-surface-container-high rounded" />
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container-lowest">
                  <div className="h-full rounded-full bg-surface-container-high" style={{ width: "50%" }} />
                </div>
              </div>
              <div className="shrink-0 text-on-surface-variant">
                <Icon name="inventory_2" filled className="text-[22px] text-tertiary" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-space-md rounded-2xl border border-error/30 bg-error/10 p-space-md shadow-tactile lg:p-space-lg">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-headline-sm font-bold text-on-surface">
            Misi Harian
          </h2>
          <Link
            href={allQuestsHref}
            className="font-sans text-label-badge font-bold uppercase tracking-wider text-primary hover:underline"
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
      <div className="flex flex-col gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile lg:p-space-lg">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-headline-sm font-bold text-on-surface">
            Misi Harian
          </h2>
          <Link
            href={allQuestsHref}
            className="font-sans text-label-badge font-bold uppercase tracking-wider text-primary hover:underline"
          >
            LIHAT SEMUA
          </Link>
        </div>
        <div className="text-center py-8 text-on-surface-variant">
          <Icon name="assignment" className="text-[40px] mx-auto mb-3 opacity-50" />
          <p className="font-sans text-body-md">Belum ada misi harian</p>
          <p className="mt-1 font-sans text-body-sm">
            Misi akan muncul saat tersedia.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile lg:p-space-lg">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-headline-sm font-bold text-on-surface">
          Misi Harian
        </h2>
        <Link
          href={allQuestsHref}
          className="font-sans text-label-badge font-bold uppercase tracking-wider text-primary hover:underline"
        >
          LIHAT SEMUA
        </Link>
      </div>

      <div className="flex flex-col gap-space-sm">
        {quests.map((quest: UIDailyQuest) => {
          const isDone = quest.doneToday;
          // const isPassed = quest.passed; // reserved for future use

          return (
            <div
              key={quest.slug}
              className={`flex items-center gap-space-md rounded-xl border ${
                isDone
                  ? "border-secondary/30 bg-secondary/10"
                  : "border-surface-container-high/50 bg-surface-container-low"
              } px-space-md py-space-sm transition-all`}
            >
              {/* Quest Icon */}
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  isDone
                    ? "bg-secondary/15 text-secondary"
                    : "bg-tertiary/15 text-tertiary"
                }`}
              >
                <Icon
                  name={isDone ? "check_circle" : "radio_button_unchecked"}
                  className="text-[20px]"
                />
              </div>

              {/* Quest Info */}
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-sans text-body-sm font-semibold text-on-surface">
                    {quest.title}
                  </span>
                  <span
                    className={`font-mono text-label-counter font-bold ${
                      isDone ? "text-secondary" : "text-tertiary"
                    }`}
                  >
                    {isDone ? "Selesai" : "Belum"}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container-lowest">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isDone ? "bg-secondary" : "bg-tertiary"
                    }`}
                    style={{ width: isDone ? "100%" : "0%" }}
                  />
                </div>
              </div>

              {/* Reward Chest Icon */}
              <div className="shrink-0 text-on-surface-variant">
                <Icon
                  name={isDone ? "inventory_2" : "lock"}
                  filled
                  className={`text-[22px] ${isDone ? "text-secondary" : "text-tertiary"}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}