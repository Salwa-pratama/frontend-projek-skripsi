import { DailyQuestsWidget } from "./daily-quests-widget";
import { LeagueWidget } from "./league-widget";
import { LearningPathMap } from "./learning-path-map";
import { UnitDockCard } from "./unit-dock-card";

/**
 * Tampilan konten modular untuk Tab Belajar (Learning Path).
 */
export function BelajarView() {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
      {/* SECTION 1: Gamification Telemetry Cards */}
      <section className="grid w-full grid-cols-1 gap-space-lg pt-space-xs md:grid-cols-2">
        <LeagueWidget />
        <DailyQuestsWidget />
      </section>

      {/* SECTION 2: Horizontal Learning Path Stage */}
      <LearningPathMap />

      {/* Floating Unit Summary Info Card */}
      <UnitDockCard />
    </div>
  );
}
