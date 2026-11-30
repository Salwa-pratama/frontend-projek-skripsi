import { Icon } from "@/components/ui/icon";

/** Callout streak di atas kartu login, tanpa angka streak palsu. */
export function StreakBanner() {
  return (
    <div className="relative mb-space-md flex items-center justify-between gap-space-sm overflow-hidden rounded-xl bg-surface-container-high p-3.5 shadow-tactile-md">
      <span className="absolute inset-y-0 left-0 w-1.5 bg-secondary" />

      <div className="flex min-w-0 items-center gap-space-sm pl-1.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]">
          <span className="select-none text-2xl motion-reduce:animate-none animate-bounce">
            🔥
          </span>
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-space-xs">
            <span className="text-label-badge uppercase tracking-wider text-secondary">
              Lindungi Streak-mu!
            </span>
            <span className="rounded bg-surface-container-lowest px-1.5 py-0.5 font-mono text-body-sm font-bold text-secondary">
              HARIAN
            </span>
          </div>
          <p className="text-body-sm text-on-surface-variant">
            Masuk hari ini untuk menjaga rekor belajarmu tetap menyala.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 rounded bg-surface-container px-2 py-1 font-mono text-body-sm font-bold text-primary">
        <Icon name="local_fire_department" className="text-[18px]" />
        <span className="hidden sm:inline">Streak</span>
      </div>
    </div>
  );
}
