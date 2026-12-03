import fs from "node:fs";
import path from "node:path";
import manifestData from "@/content/generated/manifest.json";
import type {
  ApiIndex,
  ChapterContent,
  CorpusChapter,
  CorpusIndex,
  CorpusSection,
  Manifest,
  SearchEntry,
} from "./types";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content", "generated");
const CORPUS_DIR = path.join(ROOT, "content", "corpus");
const PUBLIC_DATA_DIR = path.join(ROOT, "public", "data");

const chapterCache = new Map<string, ChapterContent>();
const corpusChapterCache = new Map<string, CorpusChapter>();

export const manifest = manifestData as Manifest;

export function getChapterContent(slug: string): ChapterContent {
  const cached = chapterCache.get(slug);
  if (cached) return cached;

  const file = path.join(CONTENT_DIR, "chapters", `${slug}.json`);
  if (!fs.existsSync(file)) {
    throw new Error(
      `Konten bab "${slug}" belum dibangun. Jalankan: npm run content:build`,
    );
  }
  const content = JSON.parse(fs.readFileSync(file, "utf8")) as ChapterContent;
  chapterCache.set(slug, content);
  return content;
}

export function getApiIndex(): ApiIndex {
  const file = path.join(PUBLIC_DATA_DIR, "api-index.json");
  return JSON.parse(fs.readFileSync(file, "utf8")) as ApiIndex;
}

export function getSearchIndex(): SearchEntry[] {
  const file = path.join(PUBLIC_DATA_DIR, "search-index.json");
  return JSON.parse(fs.readFileSync(file, "utf8")) as SearchEntry[];
}

export function getPygmentsCss(): string {
  return fs.readFileSync(path.join(CONTENT_DIR, "pygments.css"), "utf8");
}

/* -------------------------------------------------------------------------- */
/* Korpus final berbahasa Indonesia (content/corpus)                          */
/* -------------------------------------------------------------------------- */

export function getCorpusIndex(): CorpusIndex {
  return JSON.parse(
    fs.readFileSync(path.join(CORPUS_DIR, "index.json"), "utf8"),
  ) as CorpusIndex;
}

export function getCorpusChapter(slug: string): CorpusChapter | null {
  const cached = corpusChapterCache.get(slug);
  if (cached) return cached;

  const file = path.join(CORPUS_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;

  const chapter = JSON.parse(fs.readFileSync(file, "utf8")) as CorpusChapter;
  corpusChapterCache.set(slug, chapter);
  return chapter;
}

/**
 * Hapus cache chapter korpus setelah admin menyimpan perubahan.
 * Tanpa ini, halaman materi bisa terus menampilkan versi lama sampai
 * proses server di-restart.
 */
export function clearCorpusCache(slug?: string): void {
  if (slug) {
    corpusChapterCache.delete(slug);
    return;
  }

  corpusChapterCache.clear();
}

export function getCorpusSection(
  chapterSlug: string,
  sectionId: string,
): { chapter: CorpusChapter; section: CorpusSection; index: number } | null {
  const chapter = getCorpusChapter(chapterSlug);
  if (!chapter) return null;

  const index = chapter.sections.findIndex((item) => item.id === sectionId);
  if (index === -1) return null;

  return { chapter, section: chapter.sections[index], index };
}
