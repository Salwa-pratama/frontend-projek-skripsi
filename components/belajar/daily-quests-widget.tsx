import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type DailyQuest = {
  id: string;
  title: string;
  current: number;
  target: number;
  unit: string;
  icon: string;
  tone: "secondary" | "tertiary";
};

const defaultQuests: DailyQuest[] = [
  {
    id: "quest-xp",
    title: "Dapatkan 20 XP",
    current: 10,
    target: 20,
    unit: "XP",
    icon: "bolt",
    tone: "secondary",
  },
  {
    id: "quest-script",
    title: "Jalankan 3 Script Benar",
    current: 1,
    target: 3,
    unit: "",
    icon: "code",
    tone: "tertiary",
  },
];

type DailyQuestsWidgetProps = {
  quests?: DailyQuest[];
  allQuestsHref?: string;
};

/**
 * Widget daftar misi harian pembelajar dengan visual progress bar & reward chest.
 */
export function DailyQuestsWidget({
  quests = defaultQuests,
  allQuestsHref = "/home/misi",
}: DailyQuestsWidgetProps) {
  return (
    <div className="flex flex-col gap-space-md rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile lg:p-space-lg">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-headline-sm font-bold text-on-surface">
          Misi Harian
        </h2>
        <Link
          href={allQuestsHref}
          className="font-sans text-label-badge font-bold uppercase tracking-wider text-primary hover:underline"
        >
          LIHAT SEMUA
        </Link>
      </div>

      <div className="flex flex-col gap-space-sm">
        {quests.map((quest) => {
          const percentage = Math.min(
            100,
            Math.round((quest.current / quest.target) * 100),
          );
          const isSecondary = quest.tone === "secondary";

          return (
            <div
              key={quest.id}
              className="flex items-center gap-space-md rounded-xl border border-surface-container-high/50 bg-surface-container-low px-space-md py-space-sm"
            >
              {/* Quest Type Icon */}
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  isSecondary
                    ? "bg-secondary/15 text-secondary"
                    : "bg-tertiary/15 text-tertiary"
                }`}
              >
                <Icon name={quest.icon} className="text-[20px]" />
              </div>

              {/* Quest Progress Info */}
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-sans text-body-sm font-semibold text-on-surface">
                    {quest.title}
                  </span>
                  <span
                    className={`font-mono text-label-counter font-bold ${
                      isSecondary ? "text-secondary" : "text-tertiary"
                    }`}
                  >
                    {quest.current} / {quest.target} {quest.unit}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container-lowest">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isSecondary ? "bg-secondary" : "bg-tertiary"
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              {/* Reward Chest Icon */}
              <div className="shrink-0 text-on-surface-variant">
                <Icon
                  name="inventory_2"
                  filled
                  className="text-[22px] text-tertiary"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
