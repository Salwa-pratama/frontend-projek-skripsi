import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCorpusSection } from "@/lib/content";
import { corpusChapters } from "@/lib/corpus-index";
import { PelajaranSelesaiView } from "@/components/materi/pelajaran-selesai-view";

type RouteParams = { chapter: string; section: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { chapter: chapterSlug, section: sectionId } = await params;
  const data = getCorpusSection(chapterSlug, sectionId);

  if (!data) {
    return { title: "Pelajaran Selesai • PyJourney" };
  }

  return {
    title: `Pelajaran Selesai: ${data.section.title} • PyJourney`,
    description: `Selamat! Kamu telah menyelesaikan pelajaran "${data.section.title}" dari bab "${data.chapter.title}".`,
  };
}

export async function generateStaticParams(): Promise<RouteParams[]> {
  const params: RouteParams[] = [];
  for (const chapter of corpusChapters) {
    for (const section of chapter.sections) {
      params.push({ chapter: chapter.slug, section: section.id });
    }
  }
  return params;
}

export default async function PelajaranSelesaiPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { chapter: chapterSlug, section: sectionId } = await params;
  const data = getCorpusSection(chapterSlug, sectionId);

  if (!data) {
    notFound();
  }

  return (
    <PelajaranSelesaiView
      chapterTitle={data.chapter.title}
      chapterSubtitle={data.chapter.subtitle}
      chapterSlug={data.chapter.slug}
      sectionTitle={data.section.title}
      sectionId={data.section.id}
    />
  );
}
