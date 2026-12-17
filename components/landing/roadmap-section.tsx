"use client";

import { useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { CodePreview } from "@/components/ui/code-preview";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { roadmapChapters } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

/** Preview kurikulum dengan tab per bab — v2 Lofi Pixel. */
export function RoadmapSection() {
  const [activeSlug, setActiveSlug] = useState(roadmapChapters[0]?.slug ?? "");
  const activeChapter =
    roadmapChapters.find((chapter) => chapter.slug === activeSlug) ??
    roadmapChapters[0];

  if (!activeChapter) return null;

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (index + direction + roadmapChapters.length) % roadmapChapters.length;
    const nextChapter = roadmapChapters[nextIndex];
    if (!nextChapter) return;

    setActiveSlug(nextChapter.slug);
    document.getElementById(`roadmap-tab-${nextChapter.slug}`)?.focus();
  }

  return (
    <section
      id="roadmap"
      className="w-full bg-surface-container-low py-space-2xl border-y-2 border-outline-variant"
    >
      <Container className="flex flex-col gap-space-xl">
        <SectionHeading
          eyebrow="Silabus Bertahap Berstandar Dokumentasi"
          eyebrowTone="secondary"
          title={`Roadmap Python ${roadmapChapters.length} Bab Menuju Mahir`}
          description="Pilih bab untuk melihat materi, misi, dan contoh kode yang akan kamu bangun."
        />

        <div
          role="tablist"
          aria-label="Bab kurikulum"
          className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-space-sm"
        >
          {roadmapChapters.map((chapter, index) => {
            const isActive = chapter.slug === activeChapter.slug;

            return (
              <button
                key={chapter.slug}
                id={`roadmap-tab-${chapter.slug}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="roadmap-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveSlug(chapter.slug)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "rounded-lg px-space-md py-space-sm text-body-sm font-bold transition-all",
                  isActive
                    ? "bg-primary-container text-on-primary-container shadow-rim-primary"
                    : "bg-surface-container-high text-on-surface-variant shadow-tactile hover:text-on-surface",
                )}
              >
                Bab {chapter.order}: {chapter.title}
              </button>
            );
          })}
        </div>

        <div
          id="roadmap-panel"
          role="tabpanel"
          aria-labelledby={`roadmap-tab-${activeChapter.slug}`}
          className="mx-auto w-full max-w-5xl rounded-xl bg-surface-container p-space-lg shadow-tactile-lg md:p-space-xl"
        >
          <div className="grid grid-cols-1 items-center gap-space-xl md:grid-cols-2">
            <div className="flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-2 text-body-sm font-bold text-secondary">
                <Icon name="verified" className="text-[18px]" />
                <span>
                  {activeChapter.phase} • {activeChapter.level} •{" "}
                  {activeChapter.minutes} menit •{" "}
                  {activeChapter.episodes?.length ?? 0} episode •{" "}
                  {activeChapter.quizCount} kuis
                </span>
              </div>

              <h3 className="text-headline-lg font-black text-on-surface">
                {activeChapter.title}
              </h3>

              <p className="text-body-md text-on-surface-variant">
                {activeChapter.description}
              </p>

              <div className="space-y-2 pt-2">
                {activeChapter.objectives.slice(0, 3).map((objective) => (
                  <div
                    key={objective}
                    className="flex items-start gap-2 text-body-md text-on-surface"
                  >
                    <Icon
                      name="check_circle"
                      className="mt-0.5 text-[20px] text-secondary"
                    />
                    <span>{objective}</span>
                  </div>
                ))}
              </div>

              <div className="pt-space-sm">
                <ButtonLink href="/daftar" size="sm" variant="primary">
                  Mulai bab ini
                  <Icon name="arrow_forward" className="text-[18px]" />
                </ButtonLink>
              </div>
            </div>

            <CodePreview
              label={activeChapter.code.label}
              lines={activeChapter.code.lines}
              output={activeChapter.code.output}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
