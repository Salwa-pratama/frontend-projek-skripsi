import indexData from "@/content/corpus/index.json";
import type { CorpusIndex } from "./types";

/**
 * Indeks korpus yang aman dipakai di komponen client.
 *
 * File index.json sengaja diimpor statis (ukurannya kecil, ~13 KB) supaya
 * peta jalur belajar bisa dirender tanpa membaca filesystem di browser.
 * Isi materi penuh tetap dimuat di server melalui `lib/content.ts`.
 */
export const corpusIndex = indexData as unknown as CorpusIndex;

export const corpusChapters = [...corpusIndex.chapters].sort(
  (a, b) => a.order - b.order,
);

export function sectionHref(chapterSlug: string, sectionId: string): string {
  return `/home/materi/${chapterSlug}/${sectionId}`;
}

export function chapterHref(chapterSlug: string): string {
  const chapter = corpusChapters.find((item) => item.slug === chapterSlug);
  const first = chapter?.sections[0];
  return first ? sectionHref(chapterSlug, first.id) : "/home";
}

export const corpusTotals = {
  chapters: corpusChapters.length,
  sections: corpusChapters.reduce((total, c) => total + c.sectionCount, 0),
  blocks: corpusChapters.reduce((total, c) => total + c.blockCount, 0),
  words: corpusChapters.reduce((total, c) => total + c.wordCount, 0),
  minutes: corpusChapters.reduce((total, c) => total + c.minutes, 0),
};
