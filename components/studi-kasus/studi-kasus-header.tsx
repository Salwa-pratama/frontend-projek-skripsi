"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type StudiKasusHeaderProps = {
  backHref?: string;
  badgeTitle?: string;
  rewardXp?: number;
  rewardBadge?: string;
  onResetWorkspace?: () => void;
};

/**
 * Header Top Workspace Meta Bar untuk Arena Studi Kasus.
 * Menampilkan tautan kembali, label tingkat kesulitan, perolehan reward XP & badge,
 * serta status aktif environment sandbox Python.
 */
export function StudiKasusHeader({
  backHref = "/home/misi",
  badgeTitle = "Misi Praktik",
  rewardXp,
  rewardBadge,
  onResetWorkspace,
}: StudiKasusHeaderProps) {
  return (
    <header className="flex h-12 w-full shrink-0 select-none items-center justify-between border-b border-surface-container-high/70 bg-surface-container-low px-3 sm:px-5">
      {/* Sisi Kiri: Kembali & Badges */}
      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href={backHref}
          className="flex items-center gap-1 rounded-lg px-2 py-1 font-sans text-xs font-bold text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          title="Kembali ke Daftar Latihan"
        >
          <Icon name="arrow_back" className="text-[16px]" />
          <span className="hidden sm:inline">Kembali ke Daftar Latihan</span>
          <span className="sm:hidden">Kembali</span>
        </Link>

        <span className="h-1.5 w-1.5 rounded-full bg-outline-variant/60" />

        <div className="flex items-center gap-1.5">
          <span className="rounded-md bg-surface-container-high px-2 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wider text-tertiary shadow-tactile-xs">
            {badgeTitle}
          </span>
          {(rewardXp || rewardBadge) && (
            <span className="hidden items-center gap-1 rounded-md bg-secondary-container/20 px-2 py-0.5 font-sans text-[11px] font-bold text-secondary md:flex">
              <Icon name="military_tech" className="text-[14px]" />
              <span>
                {rewardXp ? `+${rewardXp} XP` : null}
                {rewardXp && rewardBadge ? " • " : null}
                {rewardBadge ? `Badge: ${rewardBadge}` : null}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Sisi Kanan: Status Sandbox & Reset Button */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 font-mono text-xs text-on-surface-variant">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="hidden sm:inline">Sandbox v3.12 active</span>
        </div>

        {onResetWorkspace && (
          <button
            type="button"
            onClick={onResetWorkspace}
            className="rounded-lg border border-surface-container-high bg-surface-container px-2.5 py-1 font-sans text-xs text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-container-highest hover:text-on-surface active:translate-y-0.5"
            title="Reset seluruh kode dan workspace ke keadaan awal"
          >
            Reset Workspace
          </button>
        )}
      </div>
    </header>
  );
}
