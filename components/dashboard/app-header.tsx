import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { curriculum } from "@/lib/curriculum";

type AppHeaderProps = {
  streak?: number;
  gems?: number;
  hearts?: number;
  maxHearts?: number;
  subtitle?: string;
};

const pythonVersion = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

/**
 * Header persisten untuk seluruh halaman pembelajaran & dashboard gamifikasi.
 * Menampilkan identitas platform serta HUD status (Streak, Gems, Nyawa, dan Profil).
 */
export function AppHeader({
  streak = 5,
  gems = 750,
  hearts = 5,
  maxHearts = 5,
  subtitle = `Python ${pythonVersion}`,
}: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-16 items-center justify-between border-b border-surface-container-high/60 bg-surface/90 px-space-md shadow-[0_1px_8px_rgba(0,0,0,0.2)] backdrop-blur-xl lg:px-space-xl">
      {/* Brand logo & chapter/level subtitle */}
      <Link
        href="/home"
        className="group flex items-center gap-space-sm rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="PyJourney — Beranda"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-container-high/80 bg-surface-container-high shadow-tactile-sm transition-transform group-hover:-translate-y-0.5">
          <Icon name="terminal" filled className="text-[24px] text-tertiary" />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-headline-sm font-bold leading-tight tracking-tight text-on-surface">
            PyJourney
          </span>
          <span className="font-sans text-[10px] font-bold uppercase leading-none tracking-wider text-tertiary">
            {subtitle}
          </span>
        </div>
      </Link>

      {/* Gamification Status Bar (HUD) */}
      <div className="flex items-center gap-1 sm:gap-space-sm lg:gap-space-md">
        {/* Streak HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-secondary shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={`Streak belajar: ${streak} hari aktif berturut-turut`}
        >
          <Icon
            name="local_fire_department"
            filled
            className="text-[18px] sm:text-[22px]"
          />
          <span className="font-mono text-label-counter font-bold">
            {streak}
          </span>
        </div>

        {/* Gems / Permata HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-tertiary shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={`Permata koder: ${gems}`}
        >
          <Icon name="diamond" filled className="text-[18px] sm:text-[22px]" />
          <span className="font-mono text-label-counter font-bold">{gems}</span>
        </div>

        {/* Nyawa / Hearts HUD */}
        <div
          className="flex items-center gap-1 rounded-xl bg-surface-container-low px-2 py-1 text-error shadow-tactile-sm sm:gap-1.5 sm:px-2.5 sm:py-1.5"
          title={`Nyawa tantangan: ${hearts}/${maxHearts}`}
        >
          <Icon name="favorite" filled className="text-[18px] sm:text-[22px]" />
          <span className="font-mono text-label-counter font-bold">
            {hearts}/{maxHearts}
          </span>
        </div>

        {/* Profile Avatar Trigger */}
        <Link
          href="/profil"
          aria-label="Profil Pengguna"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary shadow-rim-primary transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-9 sm:w-9"
        >
          <Icon name="person" filled className="text-[18px] sm:text-[20px]" />
        </Link>
      </div>
    </header>
  );
}
