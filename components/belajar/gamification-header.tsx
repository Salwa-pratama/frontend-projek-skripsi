"use client";

import Link from "next/link";
import { useProfile } from "@/modules/gamification/features/profile/hooks/queries/useProfile";
import { useHearts } from "@/modules/gamification/features/hearts/hooks/queries/useHearts";
import { Icon } from "@/components/ui/icon";

/**
 * Fixed header with gamification status bar for Belajar page.
 * Displays: streak (fire), coins (diamond), hearts (favorite), profile avatar.
 */
export function GamificationHeader() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: hearts, isLoading: heartsLoading } = useHearts();

  if (profileLoading || heartsLoading) {
    return (
      <header className="fixed top-0 left-0 right-0 h-16 bg-surface/95 backdrop-blur-xl z-40 px-space-md lg:px-space-xl flex items-center justify-between border-b-2 border-outline-variant shadow-[0_4px_0_0_#110b1e]">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 bg-surface-container-high flex items-center justify-center border-2 border-outline-variant shadow-tactile">
            <Icon name="data_object" className="w-6 h-6 text-tertiary" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-on-surface">PyJourney</span>
            <span className="font-label-badge text-[10px] text-tertiary font-bold tracking-wider uppercase leading-none">
              Python 101
            </span>
          </div>
        </div>
        <div className="flex items-center gap-space-sm sm:gap-space-md lg:gap-space-lg">
          <div className="flex items-center gap-space-xs text-secondary px-space-sm py-space-xs bg-surface-container-low border-2 border-outline-variant shadow-tactile-sm">
            <Icon name="local_fire_department" className="w-5 h-5" />
            <span className="font-label-counter text-on-surface">—</span>
          </div>
          <div className="flex items-center gap-space-xs text-tertiary px-space-sm py-space-xs bg-surface-container-low border-2 border-outline-variant shadow-tactile-sm">
            <Icon name="diamond" className="w-5 h-5" />
            <span className="font-label-counter text-on-surface">—</span>
          </div>
          <div className="flex items-center gap-space-xs text-error px-space-sm py-space-xs bg-surface-container-low border-2 border-outline-variant shadow-tactile-sm">
            <Icon name="favorite" className="w-5 h-5" />
            <span className="font-label-counter text-on-surface">—/—</span>
          </div>
          <div className="w-9 h-9 bg-primary-container flex items-center justify-center border-2 border-primary shadow-tactile">
            <Icon name="person" className="w-5 h-5 text-on-primary" />
          </div>
        </div>
      </header>
    );
  }

  const streak = profile?.streak ?? 0;
  const coins = profile?.coins ?? 0;
  const currentHearts = hearts?.hearts ?? 5;
  const maxHearts = hearts?.max_hearts ?? 5;

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/95 backdrop-blur-xl z-40 px-space-md lg:px-space-xl flex items-center justify-between border-b-2 border-outline-variant shadow-[0_4px_0_0_#110b1e]">
      <div className="flex items-center gap-space-sm">
        <div className="w-10 h-10 bg-surface-container-high flex items-center justify-center border-2 border-outline-variant shadow-tactile">
          <Icon name="data_object" className="w-6 h-6 text-tertiary" />
        </div>
        <div className="flex flex-col">
          <span className="font-headline-sm text-on-surface">PyJourney</span>
          <span className="font-label-badge text-[10px] text-tertiary font-bold tracking-wider uppercase leading-none">
            Python 101
          </span>
        </div>
      </div>
      <div className="flex items-center gap-space-sm sm:gap-space-md lg:gap-space-lg">
        <div className="flex items-center gap-space-xs text-secondary px-space-sm py-space-xs bg-surface-container-low border-2 border-outline-variant shadow-tactile-sm">
          <Icon name="local_fire_department" className="w-5 h-5" />
          <span className="font-label-counter text-on-surface">{streak}</span>
        </div>
        <div className="flex items-center gap-space-xs text-tertiary px-space-sm py-space-xs bg-surface-container-low border-2 border-outline-variant shadow-tactile-sm">
          <Icon name="diamond" className="w-5 h-5" />
          <span className="font-label-counter text-on-surface">{coins}</span>
        </div>
        <div className="flex items-center gap-space-xs text-error px-space-sm py-space-xs bg-surface-container-low border-2 border-outline-variant shadow-tactile-sm">
          <Icon name="favorite" className="w-5 h-5" />
          <span className="font-label-counter text-on-surface">
            {currentHearts}/{maxHearts}
          </span>
        </div>
        <Link
          href="/home/profil"
          className="w-9 h-9 bg-primary-container flex items-center justify-center border-2 border-primary shadow-tactile hover:bg-primary hover:text-on-primary transition-colors"
        >
          <Icon name="person" className="w-5 h-5 text-on-primary" />
        </Link>
      </div>
    </header>
  );
}
