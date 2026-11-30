import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type MotivationCtaCardProps = {
  targetHref?: string;
};

/**
 * Kartu Ajakan Bertindak (CTA) Motivasi Gamifikasi di Bagian Bawah Papan Skor.
 */
export function MotivationCtaCard({
  targetHref = "/home/misi",
}: MotivationCtaCardProps) {
  return (
    <section className="mt-6 flex flex-col items-center justify-between gap-space-md rounded-2xl border border-surface-container-high/80 bg-surface-container-low p-space-lg shadow-tactile md:flex-row">
      <div className="flex items-center gap-space-md">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-on-secondary shadow-tactile-md">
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
        className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border-b-[4px] border-[#00285c] bg-primary px-space-xl py-3 font-sans text-body-md font-black uppercase text-on-primary shadow-tactile transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-[2px] active:shadow-none md:w-auto"
      >
        <Icon name="terminal" className="text-[20px]" />
        <span>MULAI LATIHAN KILAT</span>
      </Link>
    </section>
  );
}
