"use client";

import { Icon } from "@/components/ui/icon";
import { CaseStudyCard, type CaseStudy } from "./case-study-card";
import { quests } from "@/lib/quests";

/**
 * Daftar misi praktik dari data quest resmi (lib/quests.ts).
 * Tidak ada filter tingkat kesulitan, durasi, XP, atau badge karangan:
 * backend belum menyediakan atribut itu.
 */
export function MisiView() {
  const studies: CaseStudy[] = Object.entries(quests).map(([slug, quest]) => ({
    id: slug,
    title: quest.title,
    description: quest.summary,
    href: `/home/studi-kasus/${slug}`,
  }));

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
      <section className="flex flex-col gap-space-md md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm font-sans text-xs">
            <span className="font-sans text-label-badge font-bold uppercase tracking-widest text-tertiary">
              MODUL PRAKTIK
            </span>
            <span className="text-outline">•</span>
            <span className="font-mono font-bold text-on-surface-variant">
              PYTHON 3.12
            </span>
          </div>

          <h1 className="font-sans text-headline-lg font-extrabold tracking-tight text-on-surface">
            Latihan Studi Kasus
          </h1>
          <p className="max-w-2xl font-sans text-body-lg text-on-surface-variant">
            Selesaikan misi praktik dan jalankan kodenya langsung di sandbox.
          </p>
        </div>

        <div className="flex items-center gap-space-md self-start rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile-sm md:self-auto">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container/20 text-primary shadow-tactile-xs">
            <Icon name="terminal" filled className="text-[28px]" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-label-counter text-primary">
              {studies.length} misi
            </span>
            <span className="font-sans text-body-sm text-on-surface-variant">
              Tersedia sekarang
            </span>
          </div>
        </div>
      </section>

      <section
        aria-label="Daftar Kartu Studi Kasus"
        className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3"
      >
        {studies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </section>
    </div>
  );
}
