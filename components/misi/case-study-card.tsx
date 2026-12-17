"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type CaseStudy = {
  id: string;
  title: string;
  description: string;
  href: string;
  isLocked?: boolean;
};

/**
 * Kartu misi praktik. Hanya menampilkan data yang tersedia di quest:
 * judul, ringkasan, dan tautan. Tidak ada durasi, XP, atau badge karangan.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group flex flex-col justify-between gap-4 rounded-lg border-2 border-outline-variant bg-surface-container p-4 shadow-tactile-md transition-all duration-200 hover:-translate-y-1 hover:border-outline sm:p-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-label-badge font-bold uppercase tracking-widest text-tertiary">
          Misi Praktik
        </span>
        <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">
          {study.title}
        </h2>
        <p className="line-clamp-3 font-body-md text-body-md text-on-surface-variant">
          {study.description}
        </p>
      </div>

      {study.isLocked ? (
        <span className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-outline-variant/50 bg-surface-container-high px-4 py-2 font-label-badge font-bold uppercase tracking-wider text-outline">
          <Icon name="lock" className="text-[16px]" />
          Terkunci
        </span>
      ) : (
        <Link
          href={study.href}
          className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-primary bg-primary-container px-4 py-2 font-label-badge font-bold uppercase tracking-wider text-on-primary shadow-tactile-sm transition-all hover:bg-primary active:translate-y-0.5 active:shadow-none"
        >
          <Icon name="play_arrow" className="text-[16px]" />
          Mulai Misi
        </Link>
      )}
    </article>
  );
}
