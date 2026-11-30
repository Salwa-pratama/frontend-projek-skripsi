import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type StatTone = "primary" | "secondary" | "tertiary";

const toneStyles: Record<StatTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
};

type StatItemProps = {
  icon: string;
  value: string;
  label: string;
  tone: StatTone;
};

/** Satu metrik di banner statistik landing page. */
export function StatItem({ icon, value, label, tone }: StatItemProps) {
  return (
    <div className="flex flex-col items-center p-space-sm text-center">
      <div
        className={cn("mb-1 flex items-center gap-space-xs", toneStyles[tone])}
      >
        <Icon name={icon} className="text-[24px]" />
        <span className="text-headline-lg font-black text-on-surface">
          {value}
        </span>
      </div>
      <span className="text-body-md font-bold text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}
