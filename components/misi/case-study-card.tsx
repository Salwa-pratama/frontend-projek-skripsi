"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type CaseDifficulty = "pemula" | "menengah" | "lanjutan";

export type CaseStudy = {
  id: string;
  title: string;
  description: string;
  category: CaseDifficulty;
  durationMins: number;
  xpReward: number;
  badgeName: string;
  badgeIcon: string;
  isCompleted?: boolean;
  isLocked?: boolean;
  requiredLevel?: number;
  href?: string;
};

type CaseStudyCardProps = {
  study: CaseStudy;
};

const badgeCategoryStyle: Record<
  CaseDifficulty,
  { label: string; bg: string; text: string }
> = {
  pemula: {
    label: "Pemula",
    bg: "bg-tertiary-container/20 text-tertiary",
    text: "text-tertiary",
  },
  menengah: {
    label: "Menengah",
    bg: "bg-primary-container/20 text-primary",
    text: "text-primary",
  },
  lanjutan: {
    label: "Lanjutan",
    bg: "bg-secondary-container/20 text-secondary",
    text: "text-secondary",
  },
};

/**
 * Kartu Studi Kasus Pembelajaran Praktik PyJourney.
 * Mendukung filter tingkat kesulitan, status selesai (centang badge),
 * status terkunci (level requirement), dan link CTA ke arena coding.
 */
export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const categoryConfig = badgeCategoryStyle[study.category];

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-space-md shadow-tactile transition-all duration-200 sm:p-space-lg ${
        study.isLocked
          ? "border-surface-container-high/40 bg-surface-container-low/70 opacity-80"
          : "border-surface-container-high/80 bg-surface-container hover:-translate-y-1 hover:border-surface-container-highest"
      }`}
    >
      <div className="flex flex-col gap-space-md">
        {/* Top Header: Badge Tingkat & Durasi/XP */}
        <div className="flex items-center justify-between gap-space-sm">
          <span
            className={`rounded-lg px-space-sm py-space-xs font-sans text-label-badge font-bold uppercase tracking-wider ${categoryConfig.bg}`}
          >
            {categoryConfig.label}
          </span>

          <div className="flex items-center gap-space-xs font-mono text-label-counter text-on-surface-variant">
            <span>{study.durationMins} Mnt</span>
            <span>•</span>
            <span className="font-bold text-secondary">
              +{study.xpReward} XP
            </span>
          </div>
        </div>

        {/* Info Judul & Deskripsi */}
        <div className="flex flex-col gap-space-xs">
          <h2 className="font-sans text-headline-sm font-bold text-on-surface">
            {study.title}
          </h2>
          <p className="line-clamp-2 font-sans text-body-md text-on-surface-variant">
            {study.description}
          </p>
        </div>
      </div>

      <div className="mt-space-md flex flex-col gap-space-md">
        {/* Box Hadiah Badge */}
        <div className="flex items-center gap-space-sm rounded-xl border border-surface-container-high/60 bg-surface-container-low p-space-sm">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
              study.isCompleted
                ? "bg-secondary/20 text-secondary"
                : study.isLocked
                  ? "bg-surface-container-high text-outline"
                  : "bg-primary-container/20 text-primary"
            }`}
          >
            <Icon
              name={study.badgeIcon}
              filled={study.isCompleted}
              className="text-[22px]"
            />
          </div>

          <div className="flex min-w-0 flex-col">
            <span className="font-sans text-body-sm text-on-surface-variant">
              Hadiah Badge
            </span>
            <span
              className={`truncate font-sans text-label-badge font-bold ${
                study.isCompleted ? "text-secondary" : "text-on-surface"
              }`}
            >
              {study.badgeName}
            </span>
          </div>

          {study.isCompleted && (
            <Icon
              name="check_circle"
              filled
              className="ml-auto text-[20px] text-tertiary"
            />
          )}
        </div>

        {/* Tombol Aksi */}
        {study.isLocked ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-space-xs rounded-xl border border-surface-container-high/50 bg-surface-container-high py-space-sm px-space-md font-sans text-label-badge font-bold uppercase tracking-wider text-outline"
          >
            <Icon name="lock" className="text-[18px]" />
            <span>Butuh Level {study.requiredLevel ?? 5}</span>
          </button>
        ) : study.isCompleted ? (
          <Link
            href={study.href ?? "/home/studi-kasus"}
            className="flex w-full items-center justify-center gap-space-xs rounded-xl border border-surface-container-high bg-surface-container-high py-space-sm px-space-md font-sans text-label-badge font-bold uppercase tracking-wider text-on-surface shadow-tactile-sm transition-all hover:bg-surface-bright active:translate-y-1 active:shadow-none"
          >
            <Icon name="replay" className="text-[18px]" />
            <span>Ulangi Latihan</span>
          </Link>
        ) : (
          <Link
            href={study.href ?? "/home/studi-kasus"}
            className="flex w-full items-center justify-center gap-space-xs rounded-xl border-b-[4px] border-[#00285c] bg-primary-container py-space-sm px-space-md font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-[2px] active:shadow-none"
          >
            <Icon name="play_arrow" className="text-[18px]" />
            <span>Mulai Latihan</span>
          </Link>
        )}
      </div>
    </article>
  );
}
