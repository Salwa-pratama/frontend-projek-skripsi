"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { curriculum } from "@/lib/curriculum";

type UnitDockCardProps = {
  sectionLabel?: string;
  unitTitle?: string;
  descriptionSnippet?: string;
  guideHref?: string;
  progressText?: string;
};

const pythonVersion = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

/**
 * Kartu ringkasan unit yang melayang (floating collapsible card) di atas bottom dock.
 * Memberi navigasi cepat ke buku panduan materi dan status progres unit.
 */
export function UnitDockCard({
  sectionLabel = "BAGIAN 1, UNIT 1",
  unitTitle = "Sintaks Dasar & Variabel",
  descriptionSnippet = "print()",
  guideHref = "/materi/variabel-dan-tipe-data",
  progressText = "Progres 1/5",
}: UnitDockCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="pointer-events-none fixed bottom-20 left-0 right-0 z-40 flex items-center justify-center px-space-md">
      <div className="pointer-events-auto w-[540px] max-w-[92vw] overflow-hidden rounded-2xl border border-surface-container-high bg-surface-container/95 shadow-[0_12px_32px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-all duration-300">
        {isExpanded ? (
          /* Tampilan Terbuka (Expanded) */
          <div className="relative flex w-full flex-col items-stretch justify-between gap-space-md p-space-md md:flex-row md:items-center">
            {/* Tombol Perkecil / Minimize */}
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container-high/70 text-on-surface-variant transition-all hover:bg-surface-bright hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Perkecil kartu ringkasan unit"
            >
              <Icon name="expand_more" className="text-[18px]" />
            </button>

            {/* Info Unit */}
            <div className="flex flex-col items-start gap-1 pr-6">
              <span className="flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-widest text-primary">
                <Icon name="terminal" className="text-[16px]" />
                {sectionLabel}
              </span>
              <h2 className="font-sans text-headline-sm font-bold leading-tight text-on-surface">
                {unitTitle}
              </h2>
              <p className="font-sans text-[12px] leading-tight text-on-surface-variant">
                Kuasai fungsi{" "}
                <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-tertiary">
                  {descriptionSnippet}
                </code>{" "}
                &amp; variabel dasar.
              </p>
            </div>

            {/* Aksi Buku Panduan & Status Progres */}
            <div className="flex min-w-[170px] shrink-0 flex-col items-stretch gap-2 border-t border-surface-container-high/60 pt-2 md:border-l md:border-t-0 md:pl-space-md md:pt-0">
              <Link
                href={guideHref}
                className="flex w-full items-center justify-center gap-space-xs rounded-xl bg-surface-container-high px-space-md py-2 font-sans text-label-badge font-bold uppercase tracking-wider text-on-surface shadow-tactile-sm transition-all hover:bg-surface-bright active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Icon name="menu_book" className="text-[18px] text-tertiary" />
                <span>BUKU PANDUAN</span>
              </Link>

              <div className="flex w-full items-center justify-between px-1 font-mono text-[11px] text-on-surface-variant">
                <span className="flex items-center gap-1 text-tertiary font-bold">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
                  Python {pythonVersion}
                </span>
                <span className="font-medium text-outline">{progressText}</span>
              </div>
            </div>
          </div>
        ) : (
          /* Tampilan Ringkas / Collapsed */
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsExpanded(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setIsExpanded(true);
              }
            }}
            className="flex w-full cursor-pointer items-center justify-between gap-2 px-4 py-2.5 transition-all hover:bg-surface-container-high/40"
            aria-label="Perbesar kartu ringkasan unit"
          >
            <div className="flex items-center gap-2">
              <Icon name="terminal" className="text-[20px] text-primary" />
              <div className="flex flex-col text-left">
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-primary">
                  {sectionLabel}
                </span>
                <span className="font-sans text-[12px] font-bold leading-tight text-on-surface">
                  {unitTitle}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container-high/70 text-on-surface"
              aria-label="Perbesar kartu unit"
            >
              <Icon name="expand_less" className="text-[18px]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
