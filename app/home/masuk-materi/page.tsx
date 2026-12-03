import { redirect } from "next/navigation";
import { corpusChapters, sectionHref } from "@/lib/corpus-index";

/**
 * Rute lama `/home/masuk-materi` dipertahankan sebagai pintu masuk cepat.
 * Materi kini dirender per section resmi di `/home/materi/[chapter]/[section]`.
 */
export default function MasukMateriPage() {
  const firstChapter = corpusChapters[0];
  const firstSection = firstChapter?.sections[0];

  if (!firstChapter || !firstSection) {
    redirect("/home");
  }

  redirect(sectionHref(firstChapter.slug, firstSection.id));
}
