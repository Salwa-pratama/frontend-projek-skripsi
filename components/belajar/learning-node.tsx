import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type LearningNodeType =
  "active" | "available" | "locked" | "chest" | "exam";

export type LearningNodeProps = {
  type: LearningNodeType;
  title: string;
  subtitle?: string;
  href?: string;
  onClick?: () => void;
  offsetY?: "up-6" | "down-6" | "up-5" | "up-4" | "none";
  className?: string;
};

const offsetClasses = {
  "up-6": "-translate-y-6",
  "down-6": "translate-y-6",
  "up-5": "-translate-y-5",
  "up-4": "-translate-y-4",
  none: "translate-y-0",
} as const;

/**
 * Komponen nodus pembelajaran interaktif dengan sensasi taktil 3D.
 * Mendukung status: aktif/mulai, terkunci, peti harta karun bonus, dan ujian unit.
 */
export function LearningNode({
  type,
  title,
  subtitle,
  href,
  onClick,
  offsetY = "none",
  className,
}: LearningNodeProps) {
  const offsetClass = offsetClasses[offsetY];

  if (type === "active") {
    const content = (
      <div
        className={cn(
          "group relative z-20 flex w-[200px] shrink-0 flex-col items-center",
          offsetClass,
          className,
        )}
      >
        {/* Tooltip balon percakapan animasi bounce */}
        <div className="relative mb-2 animate-bounce">
          <div className="flex items-center gap-space-xs rounded-xl bg-primary px-space-md py-space-xs font-sans text-headline-sm font-bold tracking-wider text-on-primary shadow-rim-primary">
            <Icon name="play_arrow" filled className="text-[18px]" />
            <span>MULAI</span>
          </div>
          <div className="mx-auto h-0 w-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-primary" />
        </div>

        {/* Tombol Utama 3D Nodus Aktif */}
        <div className="relative flex items-center justify-center">
          <span className="pointer-events-none absolute h-24 w-24 animate-ping rounded-full bg-primary/20" />
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-container text-on-primary-container shadow-rim-primary-xl transition-all group-hover:bg-primary group-hover:text-on-primary">
            <Icon name="star" filled className="text-[36px]" />
          </span>
        </div>

        {/* Chip Label Section di bawah tombol */}
        <div className="mt-space-sm flex max-w-[220px] items-center gap-space-xs rounded-xl border border-surface-container-high bg-surface-container px-space-md py-space-xs text-center shadow-tactile-sm">
          <span className="font-sans text-body-sm font-bold leading-snug text-tertiary">
            {title}
          </span>
        </div>
        {subtitle ? (
          <span className="mt-1 font-mono text-[10px] text-on-surface-variant">
            {subtitle}
          </span>
        ) : null}
      </div>
    );

    return href ? (
      <Link
        href={href}
        aria-label={`Pelajaran aktif: ${title}`}
        className="block shrink-0 cursor-pointer"
      >
        {content}
      </Link>
    ) : (
      content
    );
  }

  if (type === "available") {
    const content = (
      <div
        className={cn(
          "group relative z-10 flex w-[200px] shrink-0 flex-col items-center",
          offsetClass,
          className,
        )}
      >
        <div className="relative flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-tertiary/40 bg-tertiary-container text-on-tertiary-container shadow-tactile-md transition-all group-hover:scale-105 group-hover:bg-tertiary group-hover:text-on-tertiary">
            <Icon name="menu_book" filled className="text-[28px]" />
          </span>
        </div>

        <div className="mt-space-sm flex max-w-[220px] items-center gap-space-xs rounded-xl border border-surface-container-high bg-surface-container px-space-md py-space-xs text-center shadow-tactile-sm">
          <span className="font-sans text-body-sm font-bold leading-snug text-on-surface">
            {title}
          </span>
        </div>
        {subtitle ? (
          <span className="mt-1 font-mono text-[10px] text-on-surface-variant">
            {subtitle}
          </span>
        ) : null}
      </div>
    );

    return href ? (
      <Link
        href={href}
        aria-label={`Buka materi: ${title}`}
        className="block shrink-0 cursor-pointer"
      >
        {content}
      </Link>
    ) : (
      content
    );
  }

  if (type === "chest") {
    return (
      <div
        className={cn(
          "relative z-10 flex w-[170px] shrink-0 flex-col items-center",
          offsetClass,
          className,
        )}
      >
        <div className="group relative cursor-pointer">
          <button
            type="button"
            onClick={onClick}
            aria-label={`Bonus Peti Kode: ${title}`}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-secondary/30 bg-surface-container text-secondary shadow-tactile-md transition-all hover:scale-105 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <Icon name="package_2" filled className="text-[32px]" />
          </button>
          <div className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-secondary" />
        </div>

        <div className="mt-space-sm flex items-center gap-1 rounded-md border border-surface-container-high bg-surface-container-low px-space-sm py-0.5">
          <span className="font-sans text-body-sm font-bold text-secondary">
            {title}
          </span>
          {subtitle ? (
            <span className="font-mono text-[11px] font-bold text-tertiary">
              {subtitle}
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  if (type === "exam") {
    return (
      <div
        className={cn(
          "relative z-10 flex w-[170px] shrink-0 flex-col items-center",
          offsetClass,
          className,
        )}
      >
        <button
          type="button"
          disabled
          aria-label={`Ujian Evaluasi: ${title}`}
          className="flex h-18 w-18 cursor-not-allowed items-center justify-center rounded-full border border-surface-variant/50 bg-surface-container text-outline-variant shadow-tactile-md"
        >
          <Icon name="trophy" className="text-[32px]" />
        </button>
        <div className="mt-space-sm rounded-md border border-surface-container-high bg-surface-container-low px-space-sm py-0.5">
          <span className="font-sans text-body-sm text-on-surface-variant">
            {title}
          </span>
        </div>
      </div>
    );
  }

  // Fallback: Locked node
  return (
    <div
      className={cn(
        "relative z-10 flex w-[170px] shrink-0 flex-col items-center",
        offsetClass,
        className,
      )}
    >
      <button
        type="button"
        disabled
        aria-label={`Terkunci: ${title}`}
        className="flex h-16 w-16 cursor-not-allowed items-center justify-center rounded-full border border-surface-variant/40 bg-surface-container-high text-outline shadow-tactile-md"
      >
        <Icon name="lock" filled className="text-[28px]" />
      </button>
      <div className="mt-space-sm rounded-md border border-surface-container-high bg-surface-container-low px-space-sm py-0.5">
        <span className="font-sans text-body-sm text-on-surface-variant">
          {title}
        </span>
      </div>
    </div>
  );
}
