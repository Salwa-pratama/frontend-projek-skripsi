import { DailyQuestsWidget } from "./daily-quests-widget";
import { LeagueWidget } from "./league-widget";
import { LearningPathMap } from "./learning-path-map";
import { DailyRewardCard } from "@/components/profil/daily-reward-card";

/**
 * Tampilan konten modular untuk Tab Belajar (Learning Path).
 * Jalur belajar dirender dari korpus resmi: 5 unit, 31 node section.
 */
export function BelajarView() {
  return (
    <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-space-xl pb-16">
      {/* Daily Reward Card */}
      <DailyRewardCard />

      {/* SECTION 1: Gamification Telemetry Cards */}
      <section className="grid w-full grid-cols-1 gap-space-lg pt-space-xs md:grid-cols-2">
        <LeagueWidget />
        <DailyQuestsWidget />
      </section>

      {/* SECTION 2: Peta Jalur Belajar dari Korpus */}
      <LearningPathMap />
    </div>
  );
}
