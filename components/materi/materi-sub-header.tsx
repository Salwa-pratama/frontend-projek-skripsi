import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type MateriSubHeaderProps = {
  backHref?: string;
  moduleLabel?: string;
  currentStep?: number;
  totalSteps?: number;
  rewardXp?: number;
};

/**
 * Sub-header sticky untuk halaman arena belajar interaktif.
 * Menampilkan tombol kembali ke peta belajar, progress bar langkah materi, dan perolehan XP.
 */
export function MateriSubHeader({
  backHref = "/belajar",
  moduleLabel = "Modul 1 • Unit 1.1",
  currentStep = 3,
  totalSteps = 5,
  rewardXp = 15,
}: MateriSubHeaderProps) {
  const percentage = Math.min(
    100,
    Math.round((currentStep / totalSteps) * 100),
  );

  return (
    <header className="flex h-14 w-full shrink-0 items-center justify-between gap-space-md border-b border-surface-container-high/60 bg-surface-container-low px-space-md shadow-md lg:px-space-xl">
      {/* Tautan Kembali ke Peta Belajar */}
      <div className="flex items-center gap-space-sm">
        <Link
          href={backHref}
          title="Kembali ke Jalur Belajar"
          className="flex items-center gap-space-xs rounded-xl bg-surface-container-high px-space-sm py-space-xs font-sans text-label-badge font-bold tracking-wider text-on-surface shadow-tactile-sm transition-all hover:bg-surface-variant active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Icon
            name="arrow_back"
            className="text-[20px] text-on-surface-variant"
          />
          <span className="hidden sm:inline">PETA BELAJAR</span>
        </Link>
        <span className="hidden font-sans text-body-sm text-on-surface-variant md:inline">
          {moduleLabel}
        </span>
      </div>

      {/* Chunky Progress Bar Multi-Langkah */}
      <div className="mx-auto flex max-w-xl flex-1 items-center gap-space-md">
        <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-surface-container-lowest p-0.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
          <div
            className="h-full rounded-full bg-linear-to-r from-tertiary-container via-tertiary to-primary shadow-[0_2px_4px_rgba(71,214,255,0.4)] transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex shrink-0 items-center gap-space-xs rounded-lg bg-surface-container-high px-space-sm py-0.5 shadow-tactile-sm">
          <span className="font-mono text-label-counter font-bold text-tertiary">
            {currentStep} / {totalSteps}
          </span>
          <span className="font-sans text-body-sm text-on-surface-variant">
            Langkah
          </span>
        </div>
      </div>

      {/* XP Reward Badge */}
      <div className="flex items-center gap-space-xs rounded-xl bg-surface-container-high px-space-sm py-space-xs shadow-tactile-sm">
        <Icon name="bolt" filled className="text-[20px] text-secondary" />
        <span className="font-mono text-label-counter font-bold text-secondary">
          +{rewardXp} XP
        </span>
      </div>
    </header>
  );
}
