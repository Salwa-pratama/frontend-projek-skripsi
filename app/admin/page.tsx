import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { CorpusAdmin } from "@/components/admin/corpus-admin";
import { Icon } from "@/components/ui/icon";
import { getCorpusChapter, getCorpusIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "Admin Corpus | PyJourney",
  description:
    "Editor lokal untuk mengubah paragraf dan menghapus blok materi korpus PyJourney.",
};

// Halaman ini membaca file corpus saat request, jadi tidak boleh di-prerender.
export const instant = false;

export default async function AdminCorpusPage() {
  await connection();

  const index = getCorpusIndex();
  const firstChapter = [...index.chapters].sort((a, b) => a.order - b.order)[0];
  const chapter = firstChapter ? getCorpusChapter(firstChapter.slug) : null;
  const firstSection = chapter?.sections[0];
  const previewHref =
    chapter && firstSection
      ? `/home/materi/${chapter.slug}/${firstSection.id}`
      : "/home";

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <header className="sticky top-0 z-30 border-b border-outline-variant/40 bg-surface-container-low/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-4">
          <div className="flex items-center gap-3">
            <Link
              href="/home"
              className="flex items-center gap-1 rounded-lg border border-outline-variant/40 px-2.5 py-2 text-xs font-bold text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
            >
              <Icon name="arrow_back" className="text-[16px]" />
              <span className="hidden sm:inline">Kembali</span>
            </Link>

            <div className="h-8 w-px bg-outline-variant/40" />

            <div>
              <h1 className="text-base font-black tracking-tight text-on-surface">
                Admin Corpus
              </h1>
              <p className="text-[11px] text-on-surface-variant">
                Edit paragraf dan hapus blok materi yang terlalu sulit.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary">
              Mode lokal
            </span>
            <Link
              href={previewHref}
              target="_blank"
              className="flex items-center gap-1 rounded-lg border border-outline-variant/40 px-2.5 py-2 text-xs font-bold text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
            >
              <Icon name="open_in_new" className="text-[15px]" />
              Lihat materi
            </Link>
          </div>
        </div>
      </header>

      <div className="border-b border-outline-variant/20 bg-surface-container-low/40">
        <div className="mx-auto flex w-full max-w-[1500px] items-start gap-2 px-3 py-2 text-[11px] leading-5 text-on-surface-variant sm:px-4">
          <Icon name="info" className="mt-0.5 text-[14px] text-secondary" />
          <p>
            Perubahan langsung ditulis ke{" "}
            <code className="font-mono text-[10px] text-on-surface">
              content/corpus/*.json
            </code>
            . Tidak ada autentikasi — halaman ini hanya untuk penggunaan lokal.
          </p>
        </div>
      </div>

      <CorpusAdmin initialIndex={index} initialChapter={chapter} />
    </div>
  );
}
