"use client";

import { DailyQuestsWidget } from "./daily-quests-widget";
import { LeagueWidget } from "./league-widget";
import { LearningPathMap } from "./learning-path-map";
import { DailyRewardCard } from "@/components/profil/daily-reward-card";

/**
 * Tampilan konten modular untuk Tab Belajar (Learning Path) — v2 Lofi Pixel.
 * Layout:
 * 1. Daily Reward Card
 * 2. Telemetry Cards Grid (League + Daily Quests)
 * 3. Horizontal Learning Path Map
 */
export function BelajarView() {
  return (
    <>
      {/* Main Content Layout — header & bottom nav disediakan HomeLayoutClient */}
      <main className="w-full px-space-md lg:px-space-xl flex-1 flex flex-col">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-space-xl pb-space-xl">
          {/* Daily Reward Card */}
          <DailyRewardCard />

          {/* SECTION 1: Gamification Telemetry Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-space-lg w-full pt-space-xs">
            <LeagueWidget />
            <DailyQuestsWidget />
          </section>

          {/* SECTION 2: Horizontal Learning Path Map */}
          <LearningPathMap />
        </div>
      </main>
    </>
  );
}
