import { Icon } from "@/components/ui/icon";

/** Callout streak di atas kartu login — v2 Lofi Pixel. */
export function StreakBanner() {
  return (
    <div className="relative mb-5 bg-surface-container border-2 border-outline-variant p-3.5 shadow-tactile flex items-center justify-between gap-3 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary" />

      <div className="flex items-center gap-3 pl-2 min-w-0">
        <div className="w-10 h-10 bg-surface-container-lowest border-2 border-outline-variant flex items-center justify-center shrink-0">
          <Icon
            name="local_fire_department"
            filled
            className="text-2xl text-secondary select-none"
          />
        </div>
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-label-badge uppercase tracking-wider text-secondary">
              Lindungi Streak-mu!
            </span>
            <span className="font-mono text-label-counter px-1.5 py-0.5 bg-surface-container-lowest border border-secondary/50 text-secondary font-bold">
              HARIAN
            </span>
          </div>
          <p className="font-mono text-body-sm text-on-surface-variant truncate">
            Masuk hari ini untuk menjaga rekormu tetap menyala.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0 bg-surface-container-lowest border border-outline-variant px-2 py-1 text-tertiary font-mono text-body-sm">
        <Icon name="timer" className="text-base" />
        <span>09:42:15</span>
      </div>
    </div>
  );
}
