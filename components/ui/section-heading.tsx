import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  eyebrowTone?: BadgeTone;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

/** Heading section dengan eyebrow dan deskripsi opsional. */
export function SectionHeading({
  eyebrow,
  eyebrowTone = "tertiary",
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-3xl flex-col items-center gap-space-xs text-center",
        className,
      )}
    >
      {eyebrow ? <Badge tone={eyebrowTone}>{eyebrow}</Badge> : null}
      <h2 className="text-headline-lg font-black text-on-surface md:text-display-hero">
        {title}
      </h2>
      {description ? (
        <p className="text-body-lg text-on-surface-variant">{description}</p>
      ) : null}
    </div>
  );
}
