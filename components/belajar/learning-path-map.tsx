"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent,
} from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { LearningNode } from "./learning-node";
import { corpusChapters, corpusTotals, sectionHref } from "@/lib/corpus-index";

/** Jarak antar pusat node pada kanvas horizontal. */
const NODE_STEP = 236;
/** Tinggi area node, cukup untuk label dua-tiga baris dan lompatan offset. */
const ROW_HEIGHT = 270;
const CENTER_Y = ROW_HEIGHT / 2;
const AMPLITUDE = 58;

/**
 * Membuat garis putus-putus berkelok yang menghubungkan node-node satu unit.
 * Kurva bergantian naik-turun agar jalur terasa seperti peta petualangan.
 */
function buildSnakePath(count: number): string {
  if (count < 2) return "";

  const startX = NODE_STEP / 2;
  let path = `M ${startX} ${CENTER_Y}`;

  for (let index = 0; index < count - 1; index += 1) {
    const from = startX + index * NODE_STEP;
    const to = from + NODE_STEP;
    const controlY =
      index % 2 === 0 ? CENTER_Y - AMPLITUDE : CENTER_Y + AMPLITUDE;
    path += ` Q ${(from + to) / 2} ${controlY} ${to} ${CENTER_Y}`;
  }

  return path;
}

/**
 * Peta Jalur Belajar horizontal berbasis korpus resmi.
 *
 * Lima bab menjadi lima unit yang berjajar dari kiri ke kanan. Setiap section
 * H2 dokumentasi Python menjadi satu node materi. Kanvas dapat digeser dengan
 * drag mouse, swipe di layar sentuh, tombol panah, atau tombol arah keyboard.
 */
export function LearningPathMap() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  function scrollBy(delta: number) {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const element = scrollRef.current;
    if (!element || event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }

    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: element.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = scrollRef.current;
    const state = dragState.current;
    if (!element || !state.active) return;

    const delta = event.clientX - state.startX;
    if (Math.abs(delta) > 4) state.moved = true;
    element.scrollLeft = state.startScrollLeft - delta;
  }

  function endDrag() {
    dragState.current.active = false;
    setIsDragging(false);
  }

  function suppressClickAfterDrag(event: ReactMouseEvent<HTMLDivElement>) {
    if (!dragState.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    dragState.current.moved = false;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollBy(460);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollBy(-460);
    }
  }

  return (
    <section className="flex w-full flex-col gap-space-lg">
      {/* Ringkasan jalur */}
      <div className="rounded-2xl border border-surface-container-high/60 bg-surface-container-lowest/70 p-space-md shadow-tactile-lg sm:p-space-lg">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container shadow-tactile-sm">
              <Icon name="route" filled className="text-[24px]" />
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="font-sans text-headline-md font-bold tracking-tight text-on-surface">
                Peta Jalur Belajar Python
              </h1>
              <p className="max-w-xl font-sans text-body-sm leading-relaxed text-on-surface-variant">
                {corpusTotals.sections} materi terstruktur dari{" "}
                {corpusTotals.chapters} bab dokumentasi resmi Python{" "}
                {corpusTotals.chapters > 0 ? "3.13" : ""}. Setiap node adalah
                satu section dokumentasi yang sudah diterjemahkan penuh ke
                bahasa Indonesia.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 rounded-lg border border-surface-container-high bg-surface-container px-2.5 py-1 font-mono text-[11px] font-bold text-tertiary">
              <Icon name="menu_book" className="text-[14px]" />
              {corpusTotals.sections} materi
            </span>
            <span className="flex items-center gap-1 rounded-lg border border-surface-container-high bg-surface-container px-2.5 py-1 font-mono text-[11px] font-bold text-secondary">
              <Icon name="schedule" className="text-[14px]" />
              {corpusTotals.minutes} menit
            </span>
            <span className="flex items-center gap-1 rounded-lg border border-surface-container-high bg-surface-container px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
              <Icon name="bolt" filled className="text-[14px]" />
              {corpusTotals.blocks} blok
            </span>
          </div>
        </div>
      </div>

      {/* Kanvas jalur horizontal */}
      <div className="overflow-hidden rounded-2xl border border-surface-container-high/60 bg-surface-container-lowest/60 shadow-tactile-lg">
        {/* Bilah bantuan geser + kontrol panah */}
        <div className="flex items-center justify-between gap-3 border-b border-surface-container-high/50 bg-surface-container-low/60 px-3 py-2 sm:px-4">
          <span className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-widest text-tertiary sm:text-[11px]">
            <Icon name="swipe" className="text-[16px]" />
            Geser ke kanan untuk lanjut
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollBy(-460)}
              aria-label="Geser jalur ke kiri"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container text-on-surface-variant shadow-tactile-sm transition-all hover:bg-surface-bright hover:text-on-surface active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="chevron_left" className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(460)}
              aria-label="Geser jalur ke kanan"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-container-high bg-surface-container text-on-surface-variant shadow-tactile-sm transition-all hover:bg-surface-bright hover:text-on-surface active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="chevron_right" className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* Area geser */}
        <div
          ref={scrollRef}
          role="region"
          aria-label="Peta jalur belajar Python yang dapat digeser"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={suppressClickAfterDrag}
          onDragStart={(event) => event.preventDefault()}
          onKeyDown={handleKeyDown}
          className={cn(
            "relative overflow-x-auto overflow-y-hidden scroll-smooth pb-3 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary [scrollbar-color:var(--color-surface-variant)_transparent] [scrollbar-width:thin]",
            isDragging ? "cursor-grabbing select-none" : "cursor-grab",
          )}
        >
          <div className="flex w-max items-stretch px-4 py-5 sm:px-6">
            {corpusChapters.map((chapter, chapterIndex) => {
              const path = buildSnakePath(chapter.sections.length);
              const laneWidth = chapter.sections.length * NODE_STEP;

              return (
                <div key={chapter.slug} className="flex items-stretch">
                  {/* Gerbang unit */}
                  <div className="flex w-[250px] shrink-0 flex-col justify-center gap-2.5 border-r border-dashed border-surface-variant/50 px-5 sm:w-[270px]">
                    <span className="flex w-fit items-center gap-1.5 rounded-lg bg-primary-container/40 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-primary">
                      <Icon name="flag" filled className="text-[13px]" />
                      Unit {chapter.order} · {chapter.phase}
                    </span>
                    <h2 className="font-sans text-headline-sm font-bold leading-tight tracking-tight text-on-surface">
                      {chapter.title}
                    </h2>
                    <p className="font-sans text-[12px] leading-relaxed text-on-surface-variant">
                      {chapter.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-on-surface-variant">
                      <span className="flex items-center gap-1">
                        <Icon name="auto_stories" className="text-[12px]" />
                        {chapter.sectionCount} materi
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon name="schedule" className="text-[12px]" />
                        {chapter.minutes} menit
                      </span>
                    </div>
                    <Link
                      href={sectionHref(chapter.slug, chapter.sections[0].id)}
                      className="mt-1 flex w-fit items-center gap-1 rounded-lg border border-surface-container-high bg-surface-container px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-tertiary shadow-tactile-sm transition-all hover:bg-tertiary hover:text-on-tertiary active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Mulai unit
                      <Icon name="arrow_forward" className="text-[13px]" />
                    </Link>
                  </div>

                  {/* Lorong node unit */}
                  <div
                    className="relative flex shrink-0 items-center"
                    style={{ width: laneWidth, height: ROW_HEIGHT }}
                  >
                    {path ? (
                      <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        viewBox={`0 0 ${laneWidth} ${ROW_HEIGHT}`}
                        preserveAspectRatio="none"
                      >
                        <path
                          d={path}
                          className="fill-none stroke-surface-variant/70"
                          strokeWidth={5}
                          strokeDasharray="8 8"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : null}

                    <div className="relative z-10 flex h-full w-full items-center">
                      {chapter.sections.map((section, sectionIndex) => {
                        const isFirstOverall =
                          chapterIndex === 0 && sectionIndex === 0;

                        return (
                          <div
                            key={section.id}
                            className="flex h-full shrink-0 items-center justify-center"
                            style={{ width: NODE_STEP }}
                          >
                            <LearningNode
                              type={isFirstOverall ? "active" : "available"}
                              title={section.title}
                              subtitle={`${section.blockCount} blok`}
                              href={sectionHref(chapter.slug, section.id)}
                              offsetY={
                                sectionIndex % 2 === 0 ? "up-6" : "down-6"
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Penutup jalur di ujung kanvas */}
            <div className="flex w-[240px] shrink-0 flex-col items-center justify-center gap-2.5 border-l border-dashed border-surface-variant/50 px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container shadow-tactile-sm">
                <Icon name="trophy" filled className="text-[30px]" />
              </div>
              <h3 className="font-sans text-headline-sm font-bold leading-tight text-on-surface">
                Semua materi terbuka
              </h3>
              <p className="font-sans text-[12px] leading-relaxed text-on-surface-variant">
                Kamu bisa mulai dari node mana pun, lalu lanjutkan sampai ujung
                jalur.
              </p>
              <Link
                href="/home/studi-kasus"
                className="mt-1 flex items-center gap-1.5 rounded-xl bg-secondary px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-wider text-on-secondary shadow-tactile transition-all hover:brightness-110 active:translate-y-0.5 active:shadow-none"
              >
                <Icon name="terminal" className="text-[15px]" />
                Coba Studi Kasus
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
