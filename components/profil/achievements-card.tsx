import { Icon } from "@/components/ui/icon";
import type { Achievement } from "./types";

const defaultAchievements: Achievement[] = [
  {
    id: "logic-master",
    title: "Juara Logika Percabangan",
    description: "Selesaikan seluruh tantangan if/elif/else tanpa hint.",
    badgeLabel: "EMAS",
    progress: 10,
    total: 10,
    progressPercent: 100,
    icon: "account_tree",
    tone: "secondary",
    isCompleted: true,
  },
  {
    id: "bug-buster",
    title: "Pembasmi Bug",
    description: "Perbaiki 25 error runtime pada sandbox interaktif.",
    badgeLabel: "25/25",
    progress: 25,
    total: 25,
    progressPercent: 100,
    icon: "pest_control",
    tone: "tertiary",
    isCompleted: true,
  },
  {
    id: "streak-master",
    title: "Streak Master (7 Hari)",
    description: "Jaga nyala api belajar selama seminggu penuh.",
    badgeLabel: "5/7 Hari",
    progress: 5,
    total: 7,
    progressPercent: 71,
    icon: "local_fire_department",
    tone: "secondary",
  },
  {
    id: "gem-collector",
    title: "Kolektor Permata",
    description: "Kumpulkan total 1.000 diamond dari bonus unit.",
    badgeLabel: "750/1000",
    progress: 750,
    total: 1000,
    progressPercent: 75,
    icon: "diamond",
    tone: "primary",
  },
  {
    id: "recursion-wizard",
    title: "Recursion Wizard",
    description: "Terkunci: Selesaikan Bab 4 Pemrograman Fungsional.",
    badgeLabel: "Lvl 20",
    progress: 0,
    total: 100,
    progressPercent: 0,
    icon: "lock",
    tone: "outline",
    isLocked: true,
  },
];

type AchievementsCardProps = {
  achievements?: Achievement[];
  completedCount?: number;
  totalCount?: number;
};

export function AchievementsCard({
  achievements = defaultAchievements,
  completedCount = 4,
  totalCount = 12,
}: AchievementsCardProps) {
  const getIconStyles = (tone: Achievement["tone"], isLocked?: boolean) => {
    if (isLocked) {
      return {
        bg: "bg-surface-container-high shadow-[0_3px_0_0_#041015]",
        icon: "text-outline text-[26px]",
      };
    }
    switch (tone) {
      case "secondary":
        return {
          bg: "bg-secondary/15 shadow-[0_3px_0_0_#504000]",
          icon: "text-secondary text-[28px]",
        };
      case "tertiary":
        return {
          bg: "bg-tertiary/15 shadow-[0_3px_0_0_#002e3a]",
          icon: "text-tertiary text-[28px]",
        };
      case "primary":
        return {
          bg: "bg-primary/15 shadow-[0_3px_0_0_#00285c]",
          icon: "text-primary text-[28px]",
        };
      default:
        return {
          bg: "bg-surface-container-high shadow-[0_3px_0_0_#041015]",
          icon: "text-outline text-[26px]",
        };
    }
  };

  const getBarColor = (tone: Achievement["tone"], isLocked?: boolean) => {
    if (isLocked) return "bg-outline";
    switch (tone) {
      case "secondary":
        return "bg-secondary";
      case "tertiary":
        return "bg-tertiary";
      case "primary":
        return "bg-primary";
      default:
        return "bg-outline";
    }
  };

  const getBadgeStyle = (
    tone: Achievement["tone"],
    isCompleted?: boolean,
    isLocked?: boolean,
  ) => {
    if (isLocked) {
      return "font-label-badge text-[10px] text-outline uppercase";
    }
    if (isCompleted) {
      const textColor =
        tone === "secondary"
          ? "text-secondary"
          : tone === "tertiary"
            ? "text-tertiary"
            : "text-primary";
      return `font-label-badge text-[11px] ${textColor} bg-surface-container-high px-2 py-0.5 rounded-md`;
    }
    return "font-code-md text-xs text-on-surface-variant";
  };

  return (
    <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Icon name="military_tech" className="text-secondary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Pencapaian &amp; Lencana
          </h2>
        </div>
        <span className="font-label-counter text-xs text-tertiary">
          {completedCount} / {totalCount} Selesai
        </span>
      </div>

      <div className="space-y-4">
        {achievements.map((item) => {
          const iconStyle = getIconStyles(item.tone, item.isLocked);
          const barColor = getBarColor(item.tone, item.isLocked);
          const badgeClass = getBadgeStyle(
            item.tone,
            item.isCompleted,
            item.isLocked,
          );

          return (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl flex items-start gap-3.5 ${
                item.isLocked
                  ? "bg-surface-container-low/50 opacity-60"
                  : "bg-surface-container-low"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconStyle.bg}`}
              >
                <Icon name={item.icon} className={iconStyle.icon} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-body-md text-on-surface font-bold truncate">
                    {item.title}
                  </h3>
                  {item.badgeLabel && (
                    <span className={badgeClass}>{item.badgeLabel}</span>
                  )}
                </div>
                <p className="font-body-sm text-[12px] text-on-surface-variant mt-0.5">
                  {item.description}
                </p>
                <div className="w-full bg-surface-container-high h-2 rounded-full mt-2.5 overflow-hidden">
                  <div
                    className={`${barColor} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
