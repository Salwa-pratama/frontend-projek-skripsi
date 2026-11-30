import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type BadgeTone = "primary" | "secondary" | "tertiary" | "neutral";

const toneStyles: Record<BadgeTone, string> = {
  primary: "bg-primary/20 text-primary",
  secondary: "bg-secondary/20 text-secondary",
  tertiary: "bg-tertiary/20 text-tertiary",
  neutral: "bg-surface-container-high text-on-surface-variant",
};

type BadgeProps = {
  tone?: BadgeTone;
  icon?: string;
  className?: string;
  children: ReactNode;
};

/** Label kecil / eyebrow yang dipakai di banyak section. */
export function Badge({
  tone = "tertiary",
  icon,
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-space-xs rounded-full px-space-sm py-1 text-label-badge uppercase tracking-wider",
        toneStyles[tone],
        className,
      )}
    >
      {icon ? <Icon name={icon} className="text-[16px]" /> : null}
      {children}
    </span>
  );
}
