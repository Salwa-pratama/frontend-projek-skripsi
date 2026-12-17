import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type FreeKoinTipCardProps = {
  misiHref?: string;
};

/**
 * Kartu Tips Panduan Mendapatkan Koin Gratis dengan tautan ke halaman Misi.
 * Desain sesuai referensi lofi pixel v2.
 */
export function FreeKoinTipCard({
  misiHref = "/home/misi",
}: FreeKoinTipCardProps) {
  return (
    <section className="flex flex-col items-start justify-between gap-space-md rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile sm:flex-row sm:items-center sm:p-space-lg">
      <div className="flex items-center gap-space-md">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary-container/20 text-secondary shadow-tactile-xs">
          <Icon
            name="lightbulb"
            filled
            className="text-[26px] text-secondary"
          />
        </div>

        <div className="flex flex-col">
          <h3 className="font-sans text-headline-sm font-bold text-on-surface">
            Cara Cepat Menambah Koin Gratis?
          </h3>
          <p className="max-w-2xl font-sans text-body-sm leading-relaxed text-on-surface-variant">
            Selesaikan misi harian di tab &quot;Misi&quot;, pertahankan streak 7
            hari berturut-turut, atau cetak skor sempurna pada tantangan
            algoritma.
          </p>
        </div>
      </div>

      <Link
        href={misiHref}
        className="flex shrink-0 items-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-high px-space-md py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-tertiary shadow-tactile-xs transition-all hover:bg-surface-bright active:translate-y-0.5"
      >
        <span>Lihat Panduan Misi</span>
        <Icon name="arrow_forward" className="text-[16px]" />
      </Link>
    </section>
  );
}
