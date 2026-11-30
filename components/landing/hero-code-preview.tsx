import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { landingStats } from "@/lib/landing-content";
import { curriculum } from "@/lib/curriculum";

function CodeRow({
  number,
  children,
}: {
  number: number;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 whitespace-nowrap">
      <span className="w-5 select-none text-right text-outline">{number}</span>
      <span>{children}</span>
    </div>
  );
}

/** Mockup editor kode di kolom kanan hero (statis, bukan runner sungguhan). */
export function HeroCodePreview() {
  const pythonLabel = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

  return (
    <div className="relative mx-auto w-full max-w-lg pb-6">
      <div className="mb-space-sm flex items-center justify-between rounded-xl bg-surface-container-high px-space-md py-space-xs shadow-tactile">
        <div className="flex items-center gap-space-xs text-label-counter text-secondary">
          <Icon name="route" className="text-[20px]" />
          <span>{landingStats[0].value} BAB</span>
        </div>
        <div className="flex items-center gap-space-xs text-label-counter text-tertiary">
          <Icon name="quiz" className="text-[18px]" />
          <span>15 KUIS</span>
        </div>
        <div className="flex items-center gap-space-xs text-label-counter text-primary">
          <Icon name="terminal" className="text-[18px]" />
          <span>{landingStats[2].value} MISI</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-surface-container shadow-tactile-lg">
        <div className="flex items-center justify-between bg-surface-container-highest px-space-md py-space-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-error" />
            <span className="h-3 w-3 rounded-full bg-secondary" />
            <span className="h-3 w-3 rounded-full bg-tertiary" />
            <span className="ml-2 font-mono text-code-md text-on-surface-variant">
              misi_pertama.py
            </span>
          </div>
          <span className="rounded bg-tertiary-container/30 px-2 py-0.5 text-body-sm text-tertiary">
            Python {pythonLabel}
          </span>
        </div>

        <div className="flex flex-col gap-1 overflow-x-auto bg-surface-container-lowest p-space-md font-mono text-[11px] text-on-surface sm:text-code-md md:text-code-lg">
          <CodeRow number={1}>
            <span className="font-bold text-tertiary">def</span>{" "}
            <span className="font-bold text-primary">mulai_petualangan</span>():
          </CodeRow>
          <CodeRow number={2}>
            <span className="pl-4">
              <span className="text-on-surface-variant">hero</span> ={" "}
              <span className="font-bold text-secondary">
                &quot;Pythonista&quot;
              </span>
            </span>
          </CodeRow>
          <CodeRow number={3}>
            <span className="pl-4">
              <span className="font-bold text-tertiary">print</span>(f
              <span className="text-secondary">
                &quot;Halo {"{hero}"}! Siap belajar Python?&quot;
              </span>
              )
            </span>
          </CodeRow>
          <CodeRow number={4}>
            <span className="pl-4">
              <span className="font-bold text-tertiary">return</span>{" "}
              <span className="text-secondary">True</span>
            </span>
          </CodeRow>
          <CodeRow number={5}>
            <span className="font-bold text-primary">mulai_petualangan</span>()
          </CodeRow>

          <div className="mt-space-md flex flex-col gap-1 rounded-lg bg-surface-container p-space-sm">
            <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                OUTPUT RUNTIME
              </span>
              <span className="font-mono text-tertiary">0.04s</span>
            </div>
            <div className="font-mono text-code-md font-bold text-secondary">
              &gt; Halo Pythonista! Siap belajar Python?
            </div>
            <div className="mt-1 flex w-fit items-center gap-space-xs rounded bg-primary/10 px-2 py-1 text-body-sm font-bold text-primary">
              <Icon name="stars" className="text-[16px]" />
              <span>Output sesuai harapan</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-space-md bg-surface-container-high p-space-md">
          <div className="flex items-center gap-space-sm">
            <div className="h-12 w-12 rounded-xl bg-linear-to-tr from-secondary to-primary p-0.5 shadow-rim-secondary">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-surface-container text-2xl">
                ⚡
              </div>
            </div>
            <div>
              <h4 className="text-body-md font-black text-on-surface">
                PyJourney Explorer
              </h4>
              <p className="text-body-sm font-bold text-secondary">
                Level 1 • Fondasi
              </p>
            </div>
          </div>
          <ButtonLink
            href="/daftar"
            variant="gold"
            size="sm"
            className="gap-1 px-space-md"
          >
            <Icon name="play_arrow" className="text-[18px]" />
            <span>MULAI</span>
          </ButtonLink>
        </div>
      </div>

      <div className="absolute -bottom-2 left-2 hidden items-center gap-space-sm rounded-xl bg-surface-container-highest px-space-md py-space-sm shadow-tactile sm:-left-4 sm:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/20 text-secondary">
          <Icon name="route" className="text-[20px]" />
        </div>
        <div>
          <div className="text-body-sm text-on-surface-variant">
            JALUR BELAJAR
          </div>
          <div className="text-body-md font-black text-secondary">
            {landingStats[0].value} Bab • {landingStats[1].value} Episode
          </div>
        </div>
      </div>
    </div>
  );
}
