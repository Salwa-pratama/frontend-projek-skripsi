"use client";

import type { CorpusBlock, CorpusSection } from "@/lib/types";
import { Icon } from "@/components/ui/icon";
import { buatBlokKorpus, type JenisBlokBaru } from "@/lib/corpus-blocks";
import { recomputeSection } from "@/lib/corpus-stats";
import { BlockEditor } from "./block-editor";

function updateAt<T>(items: T[], index: number, value: T): T[] {
  return items.map((item, i) => (i === index ? value : item));
}

const PILIHAN_BLOK: {
  jenis: JenisBlokBaru;
  label: string;
  ikon: string;
}[] = [
  { jenis: "paragraph", label: "Paragraf", ikon: "notes" },
  { jenis: "code", label: "Kode", ikon: "code" },
  { jenis: "heading", label: "Judul", ikon: "title" },
  { jenis: "list", label: "Daftar", ikon: "format_list_bulleted" },
  { jenis: "table", label: "Tabel", ikon: "table" },
  { jenis: "note", label: "Catatan", ikon: "sticky_note_2" },
  { jenis: "quote", label: "Kutipan", ikon: "format_quote" },
  { jenis: "admonition", label: "Callout", ikon: "lightbulb" },
  { jenis: "separator", label: "Pemisah", ikon: "horizontal_rule" },
];

/** Gulir ke blok yang baru dibuat lalu fokuskan kolom edit pertamanya. */
function fokusBlokBaru(id: string) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const element = document.querySelector<HTMLElement>(
        `[data-block-id="${id}"]`,
      );
      if (!element) return;

      element.scrollIntoView({ behavior: "smooth", block: "center" });
      element.querySelector<HTMLElement>("textarea, input")?.focus();
    });
  });
}

function ToolbarTambahBlok({
  onTambah,
}: {
  onTambah: (jenis: JenisBlokBaru) => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-primary/40 bg-primary-container/5 p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary">
          <Icon name="add_circle" className="text-[14px]" />
          Tambah blok baru
        </p>
        <span className="text-[10px] text-on-surface-variant/70">
          Blok baru ditambahkan di akhir section ini
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PILIHAN_BLOK.map((pilihan) => (
          <button
            key={pilihan.jenis}
            type="button"
            onClick={() => onTambah(pilihan.jenis)}
            aria-label={`Tambah blok ${pilihan.label}`}
            className="flex items-center gap-1 rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-2.5 py-1.5 text-[11px] font-bold text-on-surface-variant transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Icon name={pilihan.ikon} className="text-[15px]" />
            {pilihan.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SectionEditor({
  section,
  onChange,
}: {
  section: CorpusSection;
  onChange: (section: CorpusSection) => void;
}) {
  const statistik = recomputeSection(section);

  function tambahBlok(jenis: JenisBlokBaru) {
    const block = buatBlokKorpus(jenis);
    onChange({ ...section, blocks: [...section.blocks, block] });
    fokusBlokBaru(block.id);
  }

  function sisipkanSetelah(index: number, jenis: JenisBlokBaru) {
    const block = buatBlokKorpus(jenis);
    const blocks: CorpusBlock[] = [...section.blocks];
    blocks.splice(index + 1, 0, block);
    onChange({ ...section, blocks });
    fokusBlokBaru(block.id);
  }

  return (
    <div id="section-top" className="space-y-4">
      <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low/70 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <label
              htmlFor="section-title"
              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/70"
            >
              Judul section
            </label>
            <input
              id="section-title"
              value={section.title}
              onChange={(event) =>
                onChange({ ...section, title: event.target.value })
              }
              className="w-full rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-3 py-2 text-lg font-bold text-on-surface outline-none transition-colors focus:border-primary/70"
            />
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            <a
              href={section.source.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs text-primary hover:underline"
            >
              <Icon name="open_in_new" className="text-[14px]" />
              {section.source.docTitle}
            </a>
            <p className="font-mono text-[10px] text-on-surface-variant/60">
              #{section.id}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-on-surface-variant">
          <span className="rounded bg-surface-container-high px-2 py-0.5">
            {statistik.blockCount} blok
          </span>
          <span className="rounded bg-surface-container-high px-2 py-0.5">
            {statistik.wordCount} kata
          </span>
          <span className="text-on-surface-variant/50">
            Edit teks di bawah, lalu klik Simpan Perubahan.
          </span>
        </div>
      </div>

      <ToolbarTambahBlok onTambah={tambahBlok} />

      {section.blocks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-outline-variant/50 bg-surface-container-low/40 p-8 text-center">
          <Icon
            name="note_add"
            className="mb-2 text-3xl text-on-surface-variant/50"
          />
          <p className="text-sm font-bold text-on-surface">
            Section ini belum punya blok.
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Pilih jenis blok di tombol &quot;Tambah blok baru&quot; di atas
            untuk mulai menulis materi sendiri.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {section.blocks.map((block, index) => (
            <BlockEditor
              key={block.id || index}
              block={block}
              onChange={(next) =>
                onChange({
                  ...section,
                  blocks: updateAt(section.blocks, index, next),
                })
              }
              onDelete={() =>
                onChange({
                  ...section,
                  blocks: section.blocks.filter((_, i) => i !== index),
                })
              }
              onInsertAfter={(jenis) => sisipkanSetelah(index, jenis)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
