import { Icon } from "@/components/ui/icon";

type StoreHeaderBannerProps = {
  koinBalance?: number;
  onEarnKoin?: () => void;
};

/**
 * Banner Header Toko Pengembang (Bazaar Developer) dengan tampilan saldo Koin taktil.
 * Desain sesuai referensi lofi pixel v2.
 */
export function StoreHeaderBanner({
  koinBalance = 0,
  onEarnKoin,
}: StoreHeaderBannerProps) {
  return (
    <section className="relative mt-2 mb-space-lg w-full">
      {/* Ambient glowing backdrop effect */}
      <div className="pointer-events-none absolute -top-10 left-1/4 -z-10 h-48 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-6 right-1/4 -z-10 h-40 w-80 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative flex flex-col items-start justify-between gap-space-lg overflow-hidden rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-lg shadow-tactile lg:flex-row lg:items-center lg:p-space-xl">
        {/* Background Code Grid Watermark */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-5 [background-image:linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Left Content */}
        <div className="flex flex-col items-start gap-2 text-center lg:text-left lg:items-start">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon name="storefront" className="text-[24px]" />
            </div>
            <h1 className="font-sans text-headline-lg font-bold text-on-surface">
              Bazaar Developer
            </h1>
          </div>
          <p className="font-sans text-body-md text-on-surface-variant max-w-xs">
            Beli tema editor, skin maskot, booster nyawa, dan item eksklusif
            dengan Koin yang kamu dapatkan dari misi.
          </p>
        </div>

        {/* Right: Koin Balance Card */}
        <div className="flex w-full items-center justify-center gap-space-md lg:w-auto lg:justify-end">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-tertiary/30 bg-tertiary-container/20 px-5 py-3 shadow-tactile-sm">
            <Icon name="diamond" filled className="text-[28px] text-tertiary" />
            <div className="flex flex-col items-end min-w-[120px]">
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                Saldo Koin
              </span>
              <span className="font-mono text-headline-md font-bold text-tertiary">
                {koinBalance.toLocaleString("id-ID")}
              </span>
            </div>
            {onEarnKoin && (
              <button
                type="button"
                onClick={onEarnKoin}
                className="ml-2 flex shrink-0 items-center gap-1.5 rounded-xl border border-secondary bg-secondary px-3 py-1.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-secondary shadow-tactile-xs transition-all hover:bg-secondary/90 active:scale-[0.98]"
              >
                <Icon name="trending_up" className="text-[14px]" />
                <span>Cara Dapat</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
