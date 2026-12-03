import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCorpusChapter } from "@/lib/content";
import { corpusIndex } from "@/lib/corpus-index";
import { SectionLessonView } from "@/components/materi/section-lesson-view";

type RouteParams = { chapter: string; section: string };

export function generateStaticParams(): RouteParams[] {
  return corpusIndex.chapters.flatMap((chapter) =>
    chapter.sections.map((section) => ({
      chapter: chapter.slug,
      section: section.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { chapter: chapterSlug, section: sectionId } = await params;
  const data = getCorpusChapter(chapterSlug);
  const section = data?.sections.find((item) => item.id === sectionId);

  if (!data || !section) {
    return { title: "Materi tidak ditemukan • PyJourney" };
  }

  return {
    title: `${section.title} • ${data.title} • PyJourney`,
    description: `Materi ${section.title} dari ${data.title} — korpus Python berbahasa Indonesia yang mengacu pada dokumentasi resmi CPython ${data.docVersion}.`,
  };
}

function sectionHref(slug: string, id: string): string {
  return `/home/materi/${slug}/${id}`;
}

export default async function SectionLessonPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { chapter: chapterSlug, section: sectionId } = await params;
  const chapter = getCorpusChapter(chapterSlug);

  if (!chapter) {
    notFound();
  }

  const index = chapter.sections.findIndex((item) => item.id === sectionId);
  if (index === -1) {
    notFound();
  }

  const section = chapter.sections[index];
  const previous = index > 0 ? chapter.sections[index - 1] : null;
  const next =
    index < chapter.sections.length - 1 ? chapter.sections[index + 1] : null;

  return (
    <SectionLessonView
      chapterTitle={chapter.title}
      chapterSubtitle={chapter.subtitle}
      chapterSlug={chapter.slug}
      sectionTitle={section.title}
      sectionId={section.id}
      source={section.source}
      blocks={section.blocks}
      stepIndex={index + 1}
      totalSteps={chapter.sections.length}
      prevHref={previous ? sectionHref(chapter.slug, previous.id) : null}
      nextHref={next ? sectionHref(chapter.slug, next.id) : null}
      nextTitle={next ? next.title : null}
    />
  );
}
