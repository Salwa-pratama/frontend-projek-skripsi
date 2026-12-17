import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useProfile } from "@/modules/gamification/features/profile/hooks/queries/useProfile";

type LeagueWidgetProps = {
  leagueName?: string;
  description?: string;
  href?: string;
};

/**
 * Widget status liga pembelajar untuk melihat progres menuju leaderboard mingguan.
 * Data league dari backend profile (level, XP).
 */
export function LeagueWidget({
  leagueName = "Peringkat Mingguan",
  description = "Lihat posisi XP-mu di papan skor mingguan.",
  href = "/home/leaderboard",
}: LeagueWidgetProps = {}) {
  const { data: profile } = useProfile();
  const level = profile?.level ?? 1;
  const xp = profile?.xp ?? 0;

  return (
    <Link
      href={href}
      className="group flex flex-col justify-between gap-space-md bg-surface-container p-space-md lg:p-space-lg shadow-tactile-md border-2 border-outline-variant transition-all hover:-translate-y-1 hover:border-surface-container-highest"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Buka Papan Skor Liga!
        </h2>
        <Icon name="military_tech" className="w-6 h-6 text-secondary" />
      </div>
      <div className="flex items-center gap-space-md bg-surface-container-low p-space-md border-2 border-outline-variant/70">
        <div className="w-12 h-14 bg-surface-container-high flex items-center justify-center flex-shrink-0 border-2 border-outline-variant shadow-tactile-sm">
          <Icon name="shield" className="w-7 h-7 text-outline" />
        </div>
        <div className="flex flex-col">
          <p className="font-body-md text-body-md text-on-surface font-bold">
            {leagueName}
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {description}
          </p>
          <div className="mt-1 flex items-center gap-1 text-xs text-tertiary">
            <Icon name="trending_up" className="w-3.5 h-3.5" />
            <span className="font-label-counter text-label-counter">
              Level {level} • {xp} XP
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
