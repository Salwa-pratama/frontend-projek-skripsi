import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type MotivationCtaCardProps = {
  targetHref?: string;
};

/**
 * Kartu Ajakan Bertindak (CTA) Motivasi Gamifikasi di Bagian Bawah Papan Skor.
 * Desain sesuai referensi lofi pixel v2.
 */
export function MotivationCtaCard({
  targetHref = "/home/misi",
}: MotivationCtaCardProps) {
  return (
    <section className="mt-6 flex flex-col items-center justify-between gap-space-md rounded-2xl border border-surface-container-high/80 bg-surface-container-low p-space-lg shadow-tactile md:flex-row">
      <div className="flex items-center gap-space-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary border-2 border-secondary-fixed text-on-secondary shadow-tactile-md">
          <Icon name="bolt" filled className="text-[32px] text-on-secondary" />
        </div>

        <div className="flex flex-col">
          <h3 className="font-sans text-headline-sm font-bold leading-tight text-on-surface">
            Ingin Amankan Posisi Top 3?
          </h3>
          <p className="font-sans text-body-sm text-on-surface-variant">
            Selesaikan 2 latihan coding kilat hari ini dan raih bonus ganda{" "}
            <span className="font-bold text-secondary">+50 XP</span>!
          </p>
        </div>
      </div>

      <Link
        href={targetHref}
        className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary-container px-space-xl py-3 font-sans text-body-md font-black uppercase text-on-primary-container shadow-[4px_4px_0_0_#110b1e] active:translate-y-1 active:shadow-none transition-all flex-shrink-0"
      >
        <Icon name="terminal" className="text-[20px]" />
        <span>MULAI LATIHAN KILAT</span>
      </Link>
    </section>
  );
}
