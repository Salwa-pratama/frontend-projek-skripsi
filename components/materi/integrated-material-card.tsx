"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";

export type MaterialSlide = {
  index: number;
  title: string;
  codeHighlight?: string;
  description: string;
  codeSnippet: string;
  outputHint: string;
  tip: string;
};

const defaultSlides: MaterialSlide[] = [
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

type IntegratedMaterialCardProps = {
  slides?: MaterialSlide[];
  mentorName?: string;
  mentorMessage?: string;
  imageSrc?: string;
  onTryInSandbox?: (codeSnippet: string) => void;
};

/**
 * Card Terpadu Sisi Kiri: Menggabungkan Maskot Mentor Py dan Slide Teori Materi.
 * Mengisi tinggi kolom secara utuh dengan scrolling internal mandiri.
 */
export function IntegratedMaterialCard({
  slides = defaultSlides,
  mentorName = "Pesan Mentor Py",
  mentorMessage = "Mari kita pelajari cara mencetak teks pertamamu menggunakan fungsi print(). Coba edit dan jalankan kode di editor sebelah kanan!",
  imageSrc = "/assets/images/mascot-py.png",
  onTryInSandbox,
}: IntegratedMaterialCardProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const slide = slides[currentIdx];

  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx < slides.length - 1;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-surface-container">
      {/* Area Scrollable Konten Materi & Maskot */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-5">
        {/* Bagian 1: Maskot Mentor & Balon Ucapan */}
        <div className="group relative flex flex-col items-center gap-3 rounded-xl border border-surface-container-high/70 bg-surface-container-high/40 p-3 sm:flex-row">
          {/* Maskot Thumbnail */}
          <div className="relative flex h-24 w-32 shrink-0 items-center justify-center sm:h-24 sm:w-36">
            <Image
              src={imageSrc}
              alt="Maskot Ular Python Mentor PyJourney"
              width={180}
              height={120}
              className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </div>

          {/* Balon Pesan Mentor */}
          <div className="flex flex-1 flex-col justify-center rounded-lg bg-surface-container-high/90 p-2.5 text-on-surface shadow-tactile-xs">
            <div className="mb-0.5 flex items-center gap-1 text-secondary">
              <Icon name="campaign" className="text-[16px]" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider">
                {mentorName}
              </span>
            </div>
            <p className="font-sans text-xs leading-relaxed text-on-surface">
              &ldquo;Hai Koder! {mentorMessage}&rdquo;
            </p>
          </div>
        </div>

        {/* Bagian 2: Carousel Slide Pembelajaran */}
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div className="flex flex-col gap-2.5">
            {/* Navigasi Slide Header */}
            <div className="flex items-center justify-between border-b border-surface-container-high/60 pb-2">
              <div className="flex items-center gap-1.5 rounded-lg bg-surface-container-low px-2.5 py-1 shadow-tactile-sm">
                <Icon
                  name="auto_stories"
                  className="text-[16px] text-primary"
                />
                <span className="font-mono text-xs font-bold text-primary">
                  Materi {slide.index} dari {slides.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((c) => Math.max(0, c - 1))}
                  disabled={!hasPrev}
                  aria-label="Slide materi sebelumnya"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container-high text-on-surface-variant shadow-tactile-sm transition-all hover:bg-surface-container-highest hover:text-on-surface active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container-high text-on-surface shadow-tactile-sm transition-all hover:bg-surface-container-highest active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Icon name="chevron_right" className="text-[18px]" />
                </button>
              </div>
            </div>

            {/* Judul & Penjelasan Teori */}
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
            </div>

            {/* Kotak Contoh Cepat Sintaks */}
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-surface-container-high/60 bg-surface-container-lowest p-2.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-surface-container-high px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-secondary">
                    Contoh Cepat
                  </span>
                  <pre className="font-mono text-xs text-primary whitespace-pre">
                    {slide.codeSnippet}
                  </pre>
                </div>
                <div className="flex items-center gap-1 font-sans text-xs text-on-surface-variant">
                  <Icon
                    name="check_circle"
                    className="text-[14px] text-tertiary"
                  />
                  <span>Output: {slide.outputHint}</span>
                </div>
              </div>

              {onTryInSandbox && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => onTryInSandbox(slide.codeSnippet)}
                    className="flex items-center gap-1.5 rounded-lg border border-tertiary/40 bg-tertiary-container/30 px-2.5 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-tertiary shadow-tactile-xs transition-all hover:bg-tertiary-container/50 active:translate-y-0.5 active:shadow-none"
                    title="Salin contoh kode ini ke dalam Code Sandbox"
                  >
                    <span>Coba di Sandbox</span>
                    <Icon name="arrow_forward" className="text-[14px]" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Kotak Pro-Tip */}
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-surface-container-high/50 bg-surface-container-low px-3 py-2 text-xs text-on-surface-variant">
            <Icon
              name="tips_and_updates"
              className="shrink-0 text-[16px] text-secondary"
            />
            <span>{slide.tip}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
