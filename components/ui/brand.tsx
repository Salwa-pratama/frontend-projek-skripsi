import Link from "next/link";
import { curriculum } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

type BrandProps = {
  href?: string;
  showBadge?: boolean;
  className?: string;
};

const pythonLabel = `Python ${curriculum.pythonVersion.split(".").slice(0, 2).join(".")}`;

/** Logo wordmark PyJourney yang dipakai di header, footer, dan halaman auth. */
export function Brand({
  href = "/",
  showBadge = false,
  className,
}: BrandProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-space-sm rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
      aria-label="PyJourney — beranda"
    >
      <span className="flex items-center rounded-lg bg-surface-container-high px-space-sm py-space-xs font-mono text-code-lg font-bold shadow-rim-brand transition-transform group-hover:-translate-y-0.5">
        <span className="text-primary">{"{"}</span>
        <span className="mx-1 tracking-tight text-on-surface">PyJourney</span>
        <span className="text-primary">{"}"}</span>
      </span>
      {showBadge ? (
        <span className="hidden rounded-full bg-tertiary-container/20 px-2 py-0.5 text-label-badge uppercase tracking-wider text-tertiary sm:inline-block">
          {pythonLabel}
        </span>
      ) : null}
    </Link>
  );
}
