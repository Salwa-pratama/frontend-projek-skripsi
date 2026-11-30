import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type FeatureTone = "primary" | "secondary" | "tertiary" | "error";

const toneStyles: Record<FeatureTone, string> = {
  primary: "bg-primary-container text-on-primary-container shadow-rim-primary",
  secondary: "bg-secondary text-on-secondary shadow-rim-secondary",
  tertiary:
    "bg-tertiary-container text-on-tertiary-container shadow-rim-tertiary",
  error: "bg-error text-on-error shadow-rim-error",
};

type FeatureCardProps = {
  icon: string;
  tone: FeatureTone;
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
};

/** Shell kartu fitur agar border, shadow, dan spacing tidak diduplikasi. */
export function FeatureCard({
  icon,
  tone,
  title,
  description,
  className,
  children,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col justify-between gap-space-lg rounded-2xl bg-surface-container p-space-xl shadow-tactile-md transition-transform hover:-translate-y-1",
        className,
      )}
    >
      <div className="flex flex-col gap-space-sm">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            toneStyles[tone],
          )}
        >
          <Icon name={icon} className="text-[28px]" />
        </div>
        <h3 className="text-headline-md font-black text-on-surface">{title}</h3>
        <p className="text-body-md leading-relaxed text-on-surface-variant">
          {description}
        </p>
      </div>
      {children}
    </article>
  );
}
