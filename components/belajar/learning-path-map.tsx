"use client";

import Link from "next/link";
import React, { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { LearningNode } from "./learning-node";
import { corpusChapters, sectionHref } from "@/lib/corpus-index";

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
    const x1 = startX + index * NODE_STEP;
    const x2 = startX + (index + 1) * NODE_STEP;
    const cpX1 = x1 + NODE_STEP / 2;
    const cpX2 = x2 - NODE_STEP / 2;
    const up = index % 2 === 0;
    const cpY1 = up ? CENTER_Y - AMPLITUDE : CENTER_Y + AMPLITUDE;
    const cpY2 = up ? CENTER_Y - AMPLITUDE : CENTER_Y + AMPLITUDE;

    path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x2} ${CENTER_Y}`;
  }

  return path;
}

/** Menentukan offset vertikal agar node naik-turun mengikuti kurva. */
function offsetFor(
  index: number,
): "up-6" | "down-6" | "up-5" | "up-4" | "none" {
  const mod = index % 6;
  if (mod === 0) return "up-6";
  if (mod === 1) return "down-6";
  if (mod === 2) return "up-5";
  if (mod === 3) return "up-4";
  return "none";
}

/** Tipe node yang ditentukan dari progress user (nanti dari backend). */
type NodeStatus = "active" | "available" | "locked" | "chest" | "exam";

interface PathNode {
  type: NodeStatus;
  title: string;
  subtitle?: string;
  href?: string;
  offsetY: "up-6" | "down-6" | "up-5" | "up-4" | "none";
  chapterSlug: string;
  sectionId: string;
  chapterIndex: number;
}

/**
 * Peta jalur belajar horizontal v2 Lofi Pixel.
 * Menampilkan 5 unit utama dengan node berkelok, peti harta karun, dan ujian unit.
 */
export function LearningPathMap() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scrollPos, setScrollPos] = useState(0);

  // Build nodes from corpus chapters
  const chapters = corpusChapters;
  const nodes: PathNode[] = [];

  chapters.forEach((chapter, chapterIndex) => {
    const isFirstChapter = chapterIndex === 0;
    const isFirstSection = chapterIndex === 0;

    chapter.sections.forEach((section) => {
      const globalIndex = nodes.length;

      // Belum ada endpoint progres belajar, jadi tidak ada node yang dikunci
      // atau diberi label peti/ujian. Semua section terbuka; section pertama
      // ditandai sebagai titik mulai.
      const type: NodeStatus = globalIndex === 0 ? "active" : "available";

      nodes.push({
        type,
        title: section.title,
        subtitle: chapter.title,
        href: sectionHref(chapter.slug, section.id),
        offsetY: offsetFor(globalIndex),
        chapterSlug: chapter.slug,
        sectionId: section.id,
        chapterIndex,
      });
    });
  });

  // Add unit transition markers (jump to next unit)
  // For simplicity, we'll add them after each chapter except the last
  let totalNodes = 0;
  const nodesWithTransitions: (
    PathNode | { type: "transition"; chapterSlug: string; title: string }
  )[] = [];

  chapters.forEach((chapter, chapterIndex) => {
    const chapterNodes = nodes.filter((n) => n.chapterSlug === chapter.slug);
    chapterNodes.forEach((node) => {
      nodesWithTransitions.push(node);
      totalNodes++;
    });

    // Add transition to next chapter if not last
    if (chapterIndex < chapters.length - 1) {
      const nextChapter = chapters[chapterIndex + 1];
      nodesWithTransitions.push({
        type: "transition",
        chapterSlug: nextChapter.slug,
        title: nextChapter.title,
      });
    }
  });

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY !== 0 && canvasRef.current) {
      e.preventDefault();
      canvasRef.current.scrollLeft += e.deltaY;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const scrollAmount = NODE_STEP;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      canvasRef.current.scrollLeft += scrollAmount;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      canvasRef.current.scrollLeft -= scrollAmount;
    }
  };

  return (
    <section
      className="w-full bg-surface-container-low/90 border-2 border-outline-variant p-space-md lg:p-space-lg shadow-tactile-lg overflow-hidden min-h-[380px] flex items-center"
      aria-label="Peta Jalur Belajar Python"
    >
      <div
        ref={canvasRef}
        className="relative flex items-stretch overflow-x-auto scroll-smooth pb-4 pt-2 justify-center w-full"
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Jalur belajar horizontal, gunakan panah kiri kanan untuk navigasi"
      >
        {/* Horizontal Path Canvas */}
        <div className="relative flex items-center min-w-[1000px] pr-space-2xl py-space-xl">
          {/* Connecting SVG Path flowing horizontally Left to Right */}
          <svg
            className="absolute top-1/2 -translate-y-1/2 left-0 w-[950px] h-[160px] pointer-events-none fill-none stroke-outline-variant stroke-[5] stroke-dasharray-[8,8]"
            preserveAspectRatio="none"
            viewBox="0 0 950 160"
            aria-hidden="true"
          >
            <path d={buildSnakePath(nodes.length)} />
          </svg>

          {nodesWithTransitions.map((item, index) => {
            if (item.type === "transition") {
              return (
                <div
                  key={`transition-${item.chapterSlug}`}
                  className="flex items-center gap-space-md pl-space-md border-l-2 border-outline-variant"
                >
                  <div className="flex flex-col items-start gap-1">
                    <span className="font-label-badge text-[11px] text-tertiary uppercase tracking-wider font-bold">
                      LOMPAT KE SINI?
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant whitespace-nowrap">
                      {item.title}
                    </span>
                  </div>
                  <button
                    className="w-14 h-14 bg-surface-container-high text-tertiary hover:bg-tertiary hover:text-on-tertiary flex items-center justify-center border-2 border-outline-variant shadow-tactile-md active:translate-y-1 active:shadow-none transition-all flex-shrink-0"
                    type="button"
                    aria-label={`Lompat ke ${item.title}`}
                  >
                    <Icon name="fast_forward" className="w-6 h-6" />
                  </button>
                </div>
              );
            }

            const node = item as PathNode;
            const isActive = node.type === "active";
            const isChest = node.type === "chest";
            const isExam = node.type === "exam";

            return (
              <div
                key={`${node.chapterSlug}-${node.sectionId}`}
                className={`relative flex flex-col items-center flex-shrink-0 w-[200px] z-20 ${node.offsetY}`}
              >
                {/* Speech bubble for active node */}
                {isActive && (
                  <div className="relative mb-2 animate-bounce">
                    <div className="bg-primary-container text-on-primary font-headline-sm text-headline-sm px-space-md py-space-xs border-2 border-primary shadow-tactile-md flex items-center gap-space-xs tracking-wider">
                      <Icon name="play_arrow" className="w-4 h-4" />
                      <span>MULAI</span>
                    </div>
                    <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-primary mx-auto" />
                  </div>
                )}

                {/* Chest indicator */}
                {isChest && (
                  <div className="relative group cursor-pointer mb-2">
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-secondary border-2 border-surface rounded-full" />
                  </div>
                )}

                {/* Node Button */}
                {node.href ? (
                  <Link
                    href={node.href}
                    className={cn(
                      "flex items-center justify-center shadow-tactile-md transition-all",
                      isActive &&
                        "w-20 h-20 bg-primary-container hover:bg-primary text-on-primary border-2 border-primary shadow-tactile-lg active:translate-y-1 active:translate-x-1 active:shadow-none cursor-pointer",
                      isChest &&
                        "w-16 h-16 bg-surface-container text-secondary hover:scale-105 active:translate-y-1 border-2 border-secondary/60 cursor-pointer",
                      node.type === "available" &&
                        "w-16 h-16 bg-surface-container-high text-outline border-2 border-outline-variant cursor-pointer",
                      node.type === "locked" &&
                        "w-16 h-16 bg-surface-container-high text-outline border-2 border-outline-variant cursor-not-allowed",
                      isExam &&
                        "w-18 h-18 bg-surface-container text-outline border-2 border-outline-variant cursor-not-allowed",
                    )}
                    aria-label={
                      node.type === "active"
                        ? `Pelajaran aktif: ${node.title}`
                        : node.type === "chest"
                          ? `Bonus Peti Kode: ${node.title}`
                          : node.type === "exam"
                            ? `Kuis Review: ${node.title}`
                            : node.type === "available"
                              ? `Tersedia: ${node.title}`
                              : `Terkunci: ${node.title}`
                    }
                  >
                    <Icon
                      name={
                        isActive
                          ? "star"
                          : isChest
                            ? "package_2"
                            : isExam
                              ? "trophy"
                              : "play_arrow"
                      }
                      className={cn(
                        "material-symbols-outlined",
                        isActive
                          ? "text-[36px]"
                          : isChest
                            ? "text-[32px]"
                            : isExam
                              ? "text-[32px]"
                              : "text-[28px]",
                      )}
                      filled
                    />
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "flex items-center justify-center shadow-tactile-md transition-all",
                      isExam
                        ? "w-18 h-18 bg-surface-container text-outline border-2 border-outline-variant cursor-not-allowed"
                        : "w-16 h-16 bg-surface-container-high text-outline border-2 border-outline-variant cursor-not-allowed",
                    )}
                    type="button"
                    disabled
                    aria-label={
                      isExam
                        ? `Kuis Review Unit ${node.chapterIndex + 1} (Terkunci)`
                        : `Terkunci: ${node.title}`
                    }
                  >
                    <Icon
                      name={isExam ? "trophy" : "lock"}
                      className={cn(
                        "material-symbols-outlined",
                        isExam ? "text-[32px]" : "text-[28px]",
                      )}
                      filled
                    />
                  </button>
                )}

                {/* Node Label */}
                <div
                  className={cn(
                    "mt-space-sm px-space-sm py-0.5 bg-surface-container border-2 border-outline-variant text-center",
                    isChest && "flex items-center gap-1",
                    isActive && "bg-surface-container",
                  )}
                >
                  <span
                    className={cn(
                      "font-body-sm text-body-sm",
                      isActive && "text-on-surface",
                      isChest && "text-secondary font-bold",
                      node.type === "locked" && "text-on-surface-variant",
                      node.type === "available" && "text-on-surface-variant",
                      isExam && "text-on-surface-variant",
                    )}
                  >
                    {isChest ? "Peti Kode" : node.title}
                  </span>
                  {isChest && (
                    <span className="font-label-counter text-[11px] text-tertiary">
                      +30XP
                    </span>
                  )}
                </div>

                {/* Mascot for first node */}
                {isActive && (
                  <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-16 h-16">
                    <div className="w-full h-full bg-tertiary/20 rounded-full animate-ping" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
