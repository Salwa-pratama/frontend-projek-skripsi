import { Icon } from "@/components/ui/icon";

type StoreHeaderBannerProps = {
  gemBalance?: number;
  onEarnGems?: () => void;
};

/**
 * Banner Header Toko Pengembang (Bazaar Developer) dengan tampilan saldo gems taktil.
 */
export function StoreHeaderBanner({
  gemBalance = 750,
  onEarnGems,
}: StoreHeaderBannerProps) {
  return (
    <section className="relative mt-2 mb-space-lg w-full">
      {/* Ambient glowing backdrop effect */}
      <div className="pointer-events-none absolute -top-10 left-1/4 -z-10 h-48 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-6 right-1/4 -z-10 h-40 w-80 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative flex flex-col items-start justify-between gap-space-lg overflow-hidden rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-lg shadow-tactile lg:flex-row lg:items-center lg:p-space-xl">
        {/* Background Code Grid Watermark */}
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-1/3 select-none overflow-hidden p-4 font-mono text-body-sm text-tertiary opacity-5 md:block">
          <code>
            import pyjourney
            <br />
            user.inventory.equip(&apos;neon_editor&apos;)
            <br />
            gems -= 600
            <br />
            assert user.has_perk(&apos;2x_xp&apos;)
          </code>
        </div>

        {/* Kolom Kiri: Judul & Pengantar */}
        <div className="flex max-w-2xl flex-col gap-space-xs">
          <div className="mb-1 flex flex-wrap items-center gap-space-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-space-sm py-0.5 font-sans text-body-sm font-bold tracking-wider uppercase text-tertiary">
              <Icon name="storefront" filled className="text-[16px]" />
              <span>Bazaar Developer</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-secondary/15 px-space-sm py-0.5 font-sans text-body-sm text-secondary">
              <Icon name="local_fire_department" className="text-[14px]" />
              <span>Diskon Akhir Pekan</span>
            </span>
          </div>

          <h1 className="font-sans text-headline-lg font-extrabold tracking-tight text-on-surface lg:text-display-hero">
            Toko <span className="text-tertiary">PyJourney</span>
          </h1>

          <p className="max-w-xl font-sans text-body-md text-on-surface-variant">
            Tukarkan Permata (
            <span className="font-mono font-bold text-tertiary">Gems</span>)
            hasil kodingmu untuk booster daya tahan, tema sandbox eksklusif, dan
            lencana master Python!
          </p>
        </div>

        {/* Kolom Kanan: Slabs Saldo Permata & CTA */}
        <div className="flex w-full flex-col items-stretch gap-space-md sm:flex-row sm:items-center lg:w-auto">
          {/* Box Saldo Permata */}
          <div className="flex items-center justify-between gap-space-md rounded-2xl border border-surface-container-high bg-surface-container-lowest p-space-md shadow-tactile-sm sm:justify-start">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary/15 text-tertiary">
              <Icon name="diamond" filled className="text-[32px]" />
            </div>

            <div className="flex flex-col">
              <span className="font-sans text-body-sm uppercase tracking-wider text-outline">
                Saldo Permata
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-headline-md font-bold text-tertiary lg:text-headline-lg">
                  {gemBalance}
                </span>
                <span className="font-sans text-body-sm text-on-surface-variant">
                  GEMS
                </span>
              </div>
            </div>
          </div>

          {/* Tombol Dapatkan Gems */}
          <button
            type="button"
            onClick={onEarnGems}
            className="group flex items-center justify-center gap-space-xs rounded-xl border-b-[4px] border-[#504000] bg-secondary px-space-lg py-space-md font-sans text-label-badge font-bold uppercase tracking-wider text-on-secondary shadow-tactile transition-all hover:bg-secondary-fixed active:translate-y-[2px] active:border-b-[2px] active:shadow-none"
          >
            <Icon
              name="bolt"
              className="text-[20px] transition-transform group-hover:rotate-12"
            />
            <span>+ Dapatkan Gems</span>
          </button>
        </div>
      </div>
    </section>
  );
}
