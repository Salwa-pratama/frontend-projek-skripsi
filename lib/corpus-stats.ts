import type {
  CorpusBlock,
  CorpusChapter,
  CorpusIndex,
  CorpusSection,
} from "./types";

/**
 * Mengubah satu blok korpus menjadi teks biasa.
 * Dipakai untuk menghitung ulang jumlah kata setelah admin mengedit materi.
 */
export function blockToText(block: CorpusBlock): string {
  switch (block.type) {
    case "heading":
      return block.text;
    case "paragraph":
      return block.md;
    case "code":
      return block.code;
    case "note":
      return block.md;
    case "list":
      return block.items
        .flatMap((item) => item.map((child) => blockToText(child)))
        .join("\n");
    case "definition":
      return block.items
        .map((item) =>
          [item.term, ...item.blocks.map((child) => blockToText(child))].join(
            "\n",
          ),
        )
        .join("\n");
    case "table":
      return [
        block.head.join(" "),
        ...block.rows.map((row) => row.join(" ")),
      ].join("\n");
    case "admonition":
      return [
        block.title ?? "",
        ...block.blocks.map((child) => blockToText(child)),
      ].join("\n");
    case "quote":
      return block.blocks.map((child) => blockToText(child)).join("\n");
    case "separator":
      return "";
  }
}

/** Menghitung kata dengan aturan yang sama seperti pipeline Python (`\w+`). */
export function countWords(text: string): number {
  return (text.match(/[\p{L}\p{N}_]+/gu) ?? []).length;
}

/** Hitung ulang statistik satu section dari bloknya saat ini. */
export function recomputeSection(section: CorpusSection): CorpusSection {
  const text = section.blocks.map((block) => blockToText(block)).join("\n");

  return {
    ...section,
    blockCount: section.blocks.length,
    wordCount: countWords(text),
  };
}

/** Hitung ulang statistik chapter dan seluruh section di dalamnya. */
export function recomputeChapter(chapter: CorpusChapter): CorpusChapter {
  const sections = chapter.sections.map((section) => recomputeSection(section));

  return {
    ...chapter,
    sections,
    sectionCount: sections.length,
    blockCount: sections.reduce(
      (total, section) => total + section.blockCount,
      0,
    ),
    wordCount: sections.reduce(
      (total, section) => total + section.wordCount,
      0,
    ),
  };
}

/**
 * Sinkronkan statistik chapter di index.json dengan isi chapter terbaru.
 * Judul section ikut diperbarui kalau admin mengubahnya.
 */
export function updateIndexFromChapter(
  index: CorpusIndex,
  chapter: CorpusChapter,
): CorpusIndex {
  const chapters = index.chapters.map((entry) => {
    if (entry.slug !== chapter.slug) return entry;

    return {
      ...entry,
      sectionCount: chapter.sectionCount,
      blockCount: chapter.blockCount,
      wordCount: chapter.wordCount,
      sections: chapter.sections.map((section) => ({
        id: section.id,
        title: section.title,
        blockCount: section.blockCount,
        wordCount: section.wordCount,
        source: section.source,
      })),
    };
  });

  return { ...index, chapters };
}
