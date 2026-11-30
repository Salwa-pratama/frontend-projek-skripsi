import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { LearningNode } from "./learning-node";

type LearningPathMapProps = {
  nextChapterHref?: string;
  nextChapterTitle?: string;
};

/**
 * Peta Jalur Belajar Interaktif (*Horizontal Snake Learning Path Canvas*).
 * Menghubungkan urutan nodus materi melalui kurva SVG berkelok dengan sensasi taktil.
 */
export function LearningPathMap({
  nextChapterHref = "/materi/percabangan",
  nextChapterTitle = "Percabangan & Kondisi (if/elif/else)",
}: LearningPathMapProps) {
  return (
    <section className="flex min-h-[380px] w-full items-center overflow-hidden rounded-2xl border border-surface-container-high/60 bg-surface-container-lowest/70 p-space-md shadow-tactile-lg lg:p-space-lg">
      <div className="relative flex w-full items-stretch justify-start overflow-x-auto scroll-smooth pt-2 pb-4 xl:justify-center">
        {/* Kanvas Nodus Horizontal */}
        <div className="relative flex min-w-[1020px] items-center py-space-xl pr-space-2xl">
          {/* Garis Kurva S-Curve SVG Penghubung Nodus */}
          <svg
            className="pointer-events-none absolute left-0 top-1/2 h-[160px] w-[950px] -translate-y-1/2 fill-none stroke-surface-variant stroke-[5] stroke-dasharray-[8,8]"
            preserveAspectRatio="none"
            viewBox="0 0 950 160"
            aria-hidden="true"
          >
            <path d="M 60 80 C 130 30, 200 30, 260 80 C 320 130, 390 130, 460 80 C 530 30, 600 30, 660 80 C 720 130, 780 130, 850 80" />
          </svg>

          {/* Node 1: Mulai Pelajaran Pertama (Aktif) */}
          <LearningNode
            type="active"
            title='print("Halo!")'
            offsetY="up-6"
            href="/home/masuk-materi"
          />

          {/* Node 2: Tipe Data (Terkunci) */}
          <LearningNode type="locked" title="Tipe Data" offsetY="down-6" />

          {/* Node 3: Peti Kode Milestone (Bonus XP) */}
          <LearningNode
            type="chest"
            title="Peti Kode"
            subtitle="+30XP"
            offsetY="up-5"
          />

          {/* Node 4: Logika bool (Terkunci) */}
          <LearningNode type="locked" title="Logika bool" offsetY="down-6" />

          {/* Node 5: Ujian Unit 1 (Trophy Checkpoint) */}
          <LearningNode type="exam" title="Ujian Unit 1" offsetY="up-4" />

          {/* Tombol Aksi Lompat ke Unit Berikutnya */}
          <div className="flex items-center gap-space-md border-l border-surface-variant/60 pl-space-md">
            <div className="flex flex-col items-start gap-1">
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-tertiary">
                LOMPAT KE SINI?
              </span>
              <span className="whitespace-nowrap font-sans text-body-sm text-on-surface-variant">
                {nextChapterTitle}
              </span>
            </div>

            <Link
              href={nextChapterHref}
              aria-label={`Lompat ke unit: ${nextChapterTitle}`}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-container-high text-tertiary shadow-tactile transition-all hover:bg-tertiary hover:text-on-tertiary active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="fast_forward" className="text-[26px]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
