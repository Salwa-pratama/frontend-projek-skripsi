"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { CorpusChapter, CorpusIndex, CorpusSection } from "@/lib/types";
import { SectionEditor } from "./section-editor";

type SaveState = "idle" | "saving" | "saved" | "error";

type ResyncState = "idle" | "syncing" | "synced" | "error";

type SaveResponse = {
  ok?: boolean;
  chapter?: CorpusChapter;
  index?: CorpusIndex;
  error?: string;
};

type ResyncResponse = {
  ok?: boolean;
  regenerated?: number;
  chapters?: number;
  sections?: number;
  error?: string;
};

function statusText(dirty: boolean, saveState: SaveState): string {
  if (saveState === "saving") return "Menyimpan...";
  if (saveState === "saved") return "Tersimpan";
  if (saveState === "error") return "Gagal menyimpan";
  if (dirty) return "Belum disimpan";
  return "Tidak ada perubahan";
}

export function CorpusAdmin({
  initialIndex,
  initialChapter,
}: {
  initialIndex: CorpusIndex;
  initialChapter: CorpusChapter | null;
}) {
  const [index, setIndex] = useState(initialIndex);
  const [chapter, setChapter] = useState<CorpusChapter | null>(initialChapter);
  const [activeSlug, setActiveSlug] = useState(initialChapter?.slug ?? "");
  const [activeSectionId, setActiveSectionId] = useState(
    initialChapter?.sections[0]?.id ?? "",
  );
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [resyncState, setResyncState] = useState<ResyncState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const chapters = useMemo(
    () => [...index.chapters].sort((a, b) => a.order - b.order),
    [index.chapters],
  );

  const sectionIndex = chapter
    ? chapter.sections.findIndex((section) => section.id === activeSectionId)
    : -1;
  const activeSection =
    chapter && sectionIndex >= 0 ? chapter.sections[sectionIndex] : null;

  const loadChapter = useCallback(async (slug: string, sectionId?: string) => {
    setLoadingSlug(slug);
    setMessage(null);

    try {
      const response = await fetch(
        `/api/admin/corpus?slug=${encodeURIComponent(slug)}`,
        { cache: "no-store" },
      );
      const payload = (await response.json().catch(() => null)) as
        CorpusChapter | { error?: string } | null;

      if (!response.ok) {
        throw new Error(
          payload && "error" in payload && payload.error
            ? payload.error
            : "Gagal memuat bab.",
        );
      }

      const data = payload as CorpusChapter;
      setChapter(data);
      setActiveSlug(data.slug);
      setActiveSectionId(
        sectionId && data.sections.some((section) => section.id === sectionId)
          ? sectionId
          : (data.sections[0]?.id ?? ""),
      );
      setDirty(false);
      setSaveState("idle");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal memuat bab.");
    } finally {
      setLoadingSlug(null);
    }
  }, []);

  const resync = useCallback(async (slug?: string) => {
    setResyncState("syncing");
    setMessage(null);

    try {
      const response = await fetch("/api/admin/corpus/resync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(slug ? { slug } : {}),
      });
      const payload = (await response
        .json()
        .catch(() => null)) as ResyncResponse | null;

      if (!response.ok || !payload?.ok) {
        throw new Error(payload?.error ?? "Sinkronisasi gagal.");
      }

      setResyncState("synced");
      setMessage(
        `Sinkron selesai: ${payload.regenerated} bab diregenerasi, ${payload.chapters} bab, ${payload.sections} section.`,
      );
      window.setTimeout(() => setResyncState("idle"), 5000);
    } catch (error) {
      setResyncState("error");
      setMessage(
        error instanceof Error ? error.message : "Sinkronisasi gagal.",
      );
      window.setTimeout(() => setResyncState("idle"), 5000);
    }
  }, []);

  const save = useCallback(async () => {
    if (!chapter || !dirty || saveState === "saving") return;

    setSaveState("saving");
    setMessage(null);

    try {
      const response = await fetch("/api/admin/corpus", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: chapter.slug, chapter }),
      });
      const payload = (await response
        .json()
        .catch(() => null)) as SaveResponse | null;

      if (!response.ok || !payload?.chapter || !payload.index) {
        throw new Error(payload?.error ?? "Gagal menyimpan perubahan.");
      }

      setChapter(payload.chapter);
      setIndex(payload.index);
      setDirty(false);
      setSaveState("saved");
      setMessage(
        `Tersimpan. Backup versi sebelumnya: ${chapter.slug}.json.bak. Menyinkronkan ke backend...`,
      );
      // Auto-trigger resync for this chapter
      void resync(chapter.slug);
    } catch (error) {
      setSaveState("error");
      setMessage(
        error instanceof Error ? error.message : "Gagal menyimpan perubahan.",
      );
    }
  }, [chapter, dirty, saveState, resync]);

  const discard = useCallback(async () => {
    if (!chapter) return;
    if (
      dirty &&
      !window.confirm("Buang semua perubahan yang belum disimpan?")
    ) {
      return;
    }

    await loadChapter(chapter.slug, activeSectionId);
  }, [activeSectionId, chapter, dirty, loadChapter]);

  function selectChapter(slug: string) {
    if (slug === activeSlug) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (
      dirty &&
      !window.confirm(
        "Ada perubahan yang belum disimpan. Buang perubahan dan pindah bab?",
      )
    ) {
      return;
    }

    void loadChapter(slug);
  }

  function selectSection(sectionId: string) {
    if (sectionId === activeSectionId) return;

    setActiveSectionId(sectionId);
    setSaveState("idle");
    setMessage(null);

    requestAnimationFrame(() => {
      document
        .getElementById("section-top")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function updateSection(sectionId: string, nextSection: CorpusSection) {
    setChapter((previous) =>
      previous
        ? {
            ...previous,
            sections: previous.sections.map((section) =>
              section.id === sectionId ? nextSection : section,
            ),
          }
        : previous,
    );
    setDirty(true);
    setSaveState("idle");
    setMessage(null);
  }

  function addSection() {
    if (!chapter) return;
    const newSection: CorpusSection = {
      id: `section-${Date.now()}`,
      title: "Section Baru",
      blocks: [],
      blockCount: 0,
      wordCount: 0,
      source: {
        doc: chapter.slug,
        docTitle: chapter.title,
        url: "",
      },
    };
    setChapter((previous) =>
      previous
        ? {
            ...previous,
            sections: [...previous.sections, newSection],
          }
        : previous,
    );
    setDirty(true);
    setSaveState("idle");
    setMessage(null);
    // Auto-select the new section
    setActiveSectionId(newSection.id);
  }

  function removeSection(sectionId: string) {
    if (!chapter) return;
    if (chapter.sections.length <= 1) {
      alert("Minimal harus ada 1 section per bab.");
      return;
    }
    if (
      !window.confirm("Hapus section ini? Tindakan ini tidak bisa dibatalkan.")
    ) {
      return;
    }
    setChapter((previous) =>
      previous
        ? {
            ...previous,
            sections: previous.sections.filter(
              (section) => section.id !== sectionId,
            ),
          }
        : previous,
    );
    setDirty(true);
    setSaveState("idle");
    setMessage(null);
    // If we removed the active section, select the first one
    if (activeSectionId === sectionId) {
      setActiveSectionId(
        chapter.sections.find((s) => s.id !== sectionId)?.id ?? "",
      );
    }
  }

  function goToSection(offset: number) {
    if (!chapter) return;
    const nextIndex = sectionIndex + offset;
    const nextSection = chapter.sections[nextIndex];
    if (nextSection) selectSection(nextSection.id);
  }

  useEffect(() => {
    if (!dirty) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        void save();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [save]);

  return (
    <div className="mx-auto grid w-full max-w-[1500px] gap-4 px-3 py-4 sm:px-4 lg:grid-cols-[310px_minmax(0,1fr)]">
      <aside className="min-w-0 lg:sticky lg:top-[73px] lg:max-h-[calc(100vh-89px)] lg:overflow-y-auto">
        <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low/70 p-3">
          <div className="flex items-center justify-between gap-2 px-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/70">
              Daftar materi
            </p>
            <span className="rounded bg-surface-container-high px-1.5 py-0.5 font-mono text-[10px] text-on-surface-variant">
              {chapters.length} bab
            </span>
          </div>

          <div className="mt-2 space-y-1">
            {chapters.map((entry) => {
              const isActive = entry.slug === activeSlug;

              return (
                <div key={entry.slug}>
                  <button
                    type="button"
                    onClick={() => selectChapter(entry.slug)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors",
                      isActive
                        ? "bg-primary-container/20 text-primary"
                        : "text-on-surface hover:bg-surface-container-high",
                    )}
                  >
                    <span className="min-w-0 truncate text-xs font-bold">
                      {entry.order}. {entry.title}
                    </span>
                    <span className="shrink-0 text-[10px] text-on-surface-variant/70">
                      {entry.sectionCount}
                    </span>
                  </button>

                  {isActive && chapter ? (
                    <>
                      <ul className="mt-1 space-y-0.5 border-l border-outline-variant/30 pl-2">
                        {chapter.sections.map((section) => (
                          <li key={section.id}>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => selectSection(section.id)}
                                className={cn(
                                  "flex-1 items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-[11px] transition-colors",
                                  section.id === activeSectionId
                                    ? "bg-surface-container-high text-on-surface"
                                    : "text-on-surface-variant hover:bg-surface-container-high/60 hover:text-on-surface",
                                )}
                              >
                                <span className="min-w-0 truncate">
                                  {section.title}
                                </span>
                                <span className="shrink-0 font-mono text-[9px] text-on-surface-variant/50">
                                  {section.blocks.length}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeSection(section.id);
                                }}
                                className="p-1 rounded hover:bg-error/10 text-on-surface-variant hover:text-error transition-colors"
                                title="Hapus section"
                                disabled={chapter.sections.length <= 1}
                              >
                                <Icon name="delete" className="text-[12px]" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={addSection}
                        className="mt-1 flex w-full items-center justify-center gap-1 rounded-md px-2 py-1.5 text-left text-[11px] text-primary hover:bg-primary/10 transition-colors"
                        title="Tambah section baru"
                      >
                        <Icon name="add" className="text-[14px]" />
                        <span>Tambah Section</span>
                      </button>
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-outline-variant/30 bg-surface-container-low/40 p-3 text-[11px] leading-5 text-on-surface-variant">
          <p className="font-bold text-on-surface">Tips</p>
          <p className="mt-1">
            Klik <span className="font-bold text-error">Hapus</span> pada blok
            yang terlalu sulit. Perubahan baru tersimpan setelah menekan{" "}
            <span className="font-bold text-primary">Simpan Perubahan</span>.
          </p>
          <p className="mt-1">
            Setiap simpan membuat cadangan{" "}
            <code className="font-mono text-[10px]">&lt;bab&gt;.json.bak</code>.
          </p>
        </div>
      </aside>

      <section className="min-w-0 space-y-3">
        {chapter ? (
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low/70 p-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/70">
                  Sedang diedit
                </p>
                <h2 className="truncate text-lg font-bold text-on-surface">
                  {chapter.title}
                </h2>
                <p className="truncate text-xs text-on-surface-variant">
                  {chapter.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                    saveState === "error"
                      ? "bg-error/15 text-error"
                      : saveState === "saved"
                        ? "bg-tertiary/15 text-tertiary"
                        : dirty
                          ? "bg-secondary/15 text-secondary"
                          : "bg-surface-container-high text-on-surface-variant",
                  )}
                >
                  {statusText(dirty, saveState)}
                </span>

                {resyncState !== "idle" && (
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1",
                      resyncState === "syncing"
                        ? "bg-primary/15 text-primary"
                        : resyncState === "synced"
                          ? "bg-tertiary/15 text-tertiary"
                          : "bg-error/15 text-error",
                    )}
                  >
                    {resyncState === "syncing" && (
                      <span className="h-3 w-3 animate-spin rounded-full border border-current/30 border-t-current" />
                    )}
                    {resyncState === "syncing"
                      ? "Menyinkron..."
                      : resyncState === "synced"
                        ? "Tersinkron"
                        : "Gagal Sinkron"}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => void discard()}
                  disabled={!dirty || saveState === "saving"}
                  className="flex items-center gap-1 rounded-lg border border-outline-variant/40 px-3 py-2 text-xs font-bold text-on-surface-variant transition-colors hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="undo" className="text-[15px]" />
                  Buang
                </button>

                <button
                  type="button"
                  onClick={() => void save()}
                  disabled={!dirty || saveState === "saving"}
                  className="flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-on-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="save" className="text-[15px]" />
                  {saveState === "saving" ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </div>

            {message ? (
              <p
                className={cn(
                  "mt-3 rounded-lg border px-3 py-2 text-xs",
                  saveState === "error"
                    ? "border-error/40 bg-error/10 text-error"
                    : "border-tertiary/40 bg-tertiary/10 text-tertiary",
                )}
              >
                {message}
              </p>
            ) : null}
          </div>
        ) : null}

        {loadingSlug ? (
          <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low/60 p-8 text-center">
            <span className="mx-auto mb-3 block h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
            <p className="text-sm text-on-surface-variant">Memuat bab...</p>
          </div>
        ) : null}

        {!loadingSlug && !chapter ? (
          <div className="rounded-xl border border-dashed border-outline-variant/50 bg-surface-container-low/40 p-8 text-center">
            <Icon
              name="menu_book"
              className="mb-2 text-3xl text-on-surface-variant/50"
            />
            <p className="text-sm font-bold text-on-surface">
              Belum ada bab yang bisa diedit.
            </p>
            <p className="mt-1 text-xs text-on-surface-variant">
              Pastikan file corpus tersedia di content/corpus.
            </p>
          </div>
        ) : null}

        {!loadingSlug && chapter && activeSection ? (
          <>
            <SectionEditor
              section={activeSection}
              onChange={(next) => updateSection(activeSection.id, next)}
            />

            <div className="flex items-center justify-between gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-low/60 p-2">
              <button
                type="button"
                onClick={() => goToSection(-1)}
                disabled={sectionIndex <= 0}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold text-on-surface-variant transition-colors hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="chevron_left" className="text-[16px]" />
                Sebelumnya
              </button>

              <span className="font-mono text-[10px] text-on-surface-variant/60">
                Section {sectionIndex + 1} / {chapter.sections.length}
              </span>

              <button
                type="button"
                onClick={() => goToSection(1)}
                disabled={sectionIndex >= chapter.sections.length - 1}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold text-on-surface-variant transition-colors hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-40"
              >
                Berikutnya
                <Icon name="chevron_right" className="text-[16px]" />
              </button>
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}
