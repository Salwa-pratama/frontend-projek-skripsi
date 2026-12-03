import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { clearCorpusCache } from "@/lib/content";
import { recomputeChapter, updateIndexFromChapter } from "@/lib/corpus-stats";
import type { CorpusChapter, CorpusIndex } from "@/lib/types";

const CORPUS_DIR = path.join(process.cwd(), "content", "corpus");
const INDEX_FILE = path.join(CORPUS_DIR, "index.json");

function isSafeSlug(slug: string): boolean {
  return /^[a-z0-9][a-z0-9-]*$/.test(slug) && slug !== "index";
}

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

/** Tulis file secara atomik dan simpan satu versi cadangan `.bak`. */
function writeJsonAtomic(file: string, data: unknown): void {
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`;
  const contents = `${JSON.stringify(data, null, 2)}\n`;

  fs.writeFileSync(temporary, contents, "utf8");

  if (fs.existsSync(file)) {
    fs.copyFileSync(file, `${file}.bak`);
  }

  fs.renameSync(temporary, file);
}

function isValidChapter(
  chapter: unknown,
  slug: string,
): chapter is CorpusChapter {
  if (!chapter || typeof chapter !== "object") return false;

  const candidate = chapter as Partial<CorpusChapter>;

  return (
    candidate.slug === slug &&
    typeof candidate.title === "string" &&
    Array.isArray(candidate.sections) &&
    candidate.sections.every(
      (section) =>
        section !== null &&
        typeof section === "object" &&
        typeof section.id === "string" &&
        typeof section.title === "string" &&
        Array.isArray(section.blocks),
    )
  );
}

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");

  if (!slug) {
    return NextResponse.json(readJson<CorpusIndex>(INDEX_FILE));
  }

  if (!isSafeSlug(slug)) {
    return NextResponse.json(
      { error: "Slug bab tidak valid." },
      { status: 400 },
    );
  }

  const file = path.join(CORPUS_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) {
    return NextResponse.json(
      { error: "Bab tidak ditemukan." },
      { status: 404 },
    );
  }

  return NextResponse.json(readJson<CorpusChapter>(file));
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as {
      slug?: unknown;
      chapter?: unknown;
    };

    if (typeof body.slug !== "string" || !isSafeSlug(body.slug)) {
      return NextResponse.json(
        { error: "Slug bab tidak valid." },
        { status: 400 },
      );
    }

    const slug = body.slug;
    if (!isValidChapter(body.chapter, slug)) {
      return NextResponse.json(
        { error: "Struktur data bab tidak valid." },
        { status: 400 },
      );
    }

    const file = path.join(CORPUS_DIR, `${slug}.json`);
    if (!fs.existsSync(file)) {
      return NextResponse.json(
        { error: "Bab tidak ditemukan." },
        { status: 404 },
      );
    }

    const chapter = recomputeChapter(body.chapter);
    writeJsonAtomic(file, chapter);

    const index = readJson<CorpusIndex>(INDEX_FILE);
    const updatedIndex = updateIndexFromChapter(index, chapter);
    writeJsonAtomic(INDEX_FILE, updatedIndex);

    clearCorpusCache(slug);
    revalidatePath("/home", "layout");

    return NextResponse.json({
      ok: true,
      chapter,
      index: updatedIndex,
    });
  } catch (error) {
    console.error("API /api/admin/corpus error:", error);

    return NextResponse.json(
      { error: "Gagal menyimpan perubahan corpus." },
      { status: 500 },
    );
  }
}
