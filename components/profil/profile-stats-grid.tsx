import { Icon } from "@/components/ui/icon";
import type { UserStat } from "./types";

type ProfileStatsGridProps = {
  stats?: UserStat[];
};

const defaultStats: UserStat[] = [
  {
    id: "streak",
    label: "Streak Aktif",
    value: "5 Hari",
    subtext: "Pertahankan ritme harian!",
    icon: "local_fire_department",
    tone: "secondary",
  },
  {
    id: "total-xp",
    label: "Total XP",
    value: "2.450",
    subtext: "Top 5% PyJourney learner",
    icon: "bolt",
    tone: "tertiary",
  },
  {
    id: "league",
    label: "Liga Saat Ini",
    value: "Divisi Emas",
    subtext: "Peringkat #4 (Zona Aman)",
    icon: "emoji_events",
    tone: "secondary",
  },
  {
    id: "scripts",
    label: "Script Selesai",
    value: "64 Script",
    subtext: "Code Sandbox checked",
    icon: "terminal",
    tone: "primary",
  },
  {
    id: "accuracy",
    label: "Debugging Acc.",
    value: "94.2%",
    subtext: "Rasio error runtime rendah",
    icon: "ads_click",
    tone: "tertiary",
  },
];

/**
 * Grid 5 Kartu Bento Statistik & Metrik Pembelajaran Pengguna.
 */
export function ProfileStatsGrid({
  stats = defaultStats,
}: ProfileStatsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
      {stats.map((stat, idx) => {
        const isFifthOnLg = idx === 4;
        return (
          <div
            key={stat.id}
            className={`flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-4 shadow-tactile ${
              isFifthOnLg ? "col-span-2 md:col-span-4 lg:col-span-1" : ""
            }`}
          >
            <div
              className={`flex items-center justify-between ${
                stat.tone === "secondary"
                  ? "text-secondary"
                  : stat.tone === "tertiary"
                    ? "text-tertiary"
                    : stat.tone === "primary"
                      ? "text-primary"
                      : "text-on-surface"
              }`}
            >
              <span className="font-sans text-body-sm font-bold uppercase tracking-wider text-on-surface-variant">
                {stat.label}
              </span>
              <Icon
                name={stat.icon}
                filled={stat.tone === "secondary"}
                className="text-[24px]"
              />
            </div>

            <div className="mt-3">
              <span
                className={`font-mono text-headline-lg font-black ${
                  stat.tone === "secondary"
                    ? "text-secondary"
                    : stat.tone === "tertiary"
                      ? "text-tertiary"
                      : stat.tone === "primary"
                        ? "text-primary"
                        : "text-on-surface"
                }`}
              >
                {stat.value}
              </span>
              <p className="mt-0.5 font-sans text-[11px] text-on-surface-variant">
                {stat.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
