import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type LeagueWidgetProps = {
  leagueName?: string;
  description?: string;
  href?: string;
};

/**
 * Widget status liga pembelajar untuk melihat progres menuju leaderboard mingguan.
 */
export function LeagueWidget({
  leagueName = "Liga Byte Perdana",
  description = "Selesaikan 2 pelajaran lagi untuk mulai bersaing di peringkat mingguan.",
  href = "/home/leaderboard",
}: LeagueWidgetProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col justify-between gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1 hover:border-surface-container-highest lg:p-space-lg"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-headline-sm font-bold text-on-surface group-hover:text-primary transition-colors">
          Buka Papan Skor Liga!
        </h2>
        <Icon
          name="military_tech"
          filled
          className="text-[26px] text-secondary"
        />
      </div>

      <div className="flex items-center gap-space-md rounded-xl border border-surface-container-high/50 bg-surface-container-low p-space-md">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-container-high shadow-tactile-sm">
          <Icon name="shield" filled className="text-[28px] text-outline" />
        </div>
        <div className="flex flex-col">
          <p className="font-sans text-body-md font-semibold text-on-surface">
            {leagueName}
          </p>
          <p className="font-sans text-body-sm text-on-surface-variant">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}
