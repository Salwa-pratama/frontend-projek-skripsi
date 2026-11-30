"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";

export type TheorySlide = {
  index: number;
  title: string;
  codeHighlight?: string;
  description: string;
  codeSnippet: string;
  outputHint: string;
  tip: string;
};

const defaultSlides: TheorySlide[] = [
  {
    index: 1,
    title: "Mencetak Teks Pertama:",
    codeHighlight: "print('Halo Dunia!')",
    description:
      'Di Python, fungsi print() adalah pintu gerbang komunikasi program dengan penggunanya. Setiap kalimat atau string yang dimasukkan di dalam tanda kurung dan tanda kutip ("...") akan diterjemahkan dan ditampilkan langsung ke layar konsol terminal secara instan.',
    codeSnippet: 'print("Halo, PyJourney!")',
    outputHint: "Halo, PyJourney!",
    tip: "Tip: String wajib diapit tanda kutip ganda atau tunggal yang serasi.",
  },
  {
    index: 2,
    title: "Membuat Variabel String:",
    codeHighlight: 'pesan = "..."',
    description:
      "Variabel bekerja seperti sebuah wadah penyimpanan data berlabel nama. Di Python, kamu tidak perlu mengetikkan tipe datanya secara manual. Cukup tuliskan nama variabel, beri tanda sama dengan (=), lalu isi dengan teks yang kamu inginkan.",
    codeSnippet: 'pesan = "Halo Koder!"\nprint(pesan)',
    outputHint: "Halo Koder!",
    tip: "Tip: Nama variabel tidak boleh diawali dengan angka atau spasi.",
  },
  {
    index: 3,
    title: "Mencetak Beberapa Nilai Sekaligus:",
    codeHighlight: "print(a, b)",
    description:
      "Kamu bisa mencetak lebih dari satu teks atau variabel dalam satu baris perintah print() dengan memisahkannya menggunakan tanda koma (,). Python otomatis menyisipkan spasi di antaranya!",
    codeSnippet: 'print("Halo", "Dunia", 2026)',
    outputHint: "Halo Dunia 2026",
    tip: "Tip: Koma di fungsi print bertindak sebagai pemisah spasi alami.",
  },
  {
    index: 4,
    title: "Format Teks Canggih:",
    codeHighlight: "f-Strings",
    description:
      "Gunakan prefiks huruf f di depan tanda kutip untuk menyisipkan variabel langsung di dalam kurung kurawal {nama}. Ini cara paling modern dan rapi di Python 3.13!",
    codeSnippet: 'nama = "Koder"\nprint(f"Semangat, {nama}!")',
    outputHint: "Semangat, Koder!",
    tip: "Tip: f-strings sangat hemat baris kode dan mudah dibaca.",
  },
];

type TheorySlideCardProps = {
  slides?: TheorySlide[];
  onTryInSandbox?: () => void;
};

/**
 * Kartu slide teori interaktif dengan navigasi langkah materi,
 * cuplikan contoh cepat (*fast syntax snippet*), dan pro-tip.
 */
export function TheorySlideCard({
  slides = defaultSlides,
  onTryInSandbox,
}: TheorySlideCardProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const slide = slides[currentIdx];

  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx < slides.length - 1;

  function scrollToSandbox() {
    if (onTryInSandbox) {
      onTryInSandbox();
    } else {
      const el = document.getElementById("sandbox-section");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-surface-container-high bg-surface-container p-3 shadow-tactile lg:p-3.5">
      <div className="flex flex-col gap-2">
        {/* Slide Navigation Controls Header */}
        <div className="flex items-center justify-between pb-0.5">
          <div className="flex items-center gap-space-xs rounded-lg bg-surface-container-low px-2 py-0.5 shadow-tactile-sm">
            <Icon name="auto_stories" className="text-[16px] text-primary" />
            <span className="font-mono text-label-counter text-xs font-bold text-primary">
              Materi {slide.index} dari {slides.length}
            </span>
          </div>

          <div className="flex items-center gap-space-xs">
            <button
              type="button"
              onClick={() => setCurrentIdx((c) => Math.max(0, c - 1))}
              disabled={!hasPrev}
              aria-label="Slide materi sebelumnya"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container-high text-on-surface-variant shadow-tactile-sm transition-all hover:bg-surface-container-highest hover:text-on-surface active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="chevron_left" className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrentIdx((c) => Math.min(slides.length - 1, c + 1))
              }
              disabled={!hasNext}
              aria-label="Slide materi selanjutnya"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container-high text-on-surface shadow-tactile-sm transition-all hover:bg-surface-container-highest active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="chevron_right" className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* Slide Content Area */}
        <div className="flex flex-col gap-1.5">
          <h2 className="font-sans text-headline-sm font-bold tracking-tight text-on-surface">
            {slide.title}{" "}
            {slide.codeHighlight ? (
              <span className="font-mono text-code-md font-bold text-secondary">
                {slide.codeHighlight}
              </span>
            ) : null}
          </h2>

          <p className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
            {slide.description}
          </p>

          {/* Quick Example Snippet Card */}
          <div className="mt-1 flex flex-col justify-between gap-2 rounded-xl border border-surface-container-high/60 bg-surface-container-lowest p-2 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="rounded bg-surface-container-high px-2 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wider text-secondary">
                Contoh Cepat
              </span>
              <pre className="font-mono text-xs text-primary">
                {slide.codeSnippet}
              </pre>
            </div>
            <div className="flex items-center gap-1 font-sans text-xs text-on-surface-variant">
              <Icon name="check_circle" className="text-[14px] text-tertiary" />
              <span>Output: {slide.outputHint}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Footer CTA */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-surface-container-high/60 pt-2">
        <div className="flex items-center gap-1 font-sans text-xs text-on-surface-variant">
          <Icon
            name="tips_and_updates"
            className="text-[16px] text-secondary"
          />
          <span>{slide.tip}</span>
        </div>

        <button
          type="button"
          onClick={scrollToSandbox}
          className="flex items-center gap-1 rounded-xl bg-tertiary-container px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-on-tertiary-container shadow-rim-tertiary transition-all hover:bg-tertiary hover:text-on-tertiary active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>Coba di Sandbox</span>
          <Icon name="south" className="text-[18px]" />
        </button>
      </div>
    </div>
  );
}
