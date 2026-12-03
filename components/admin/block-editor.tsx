"use client";

import type { ReactNode } from "react";
import type { CorpusBlock } from "@/lib/types";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const BLOCK_LABEL: Record<CorpusBlock["type"], string> = {
  heading: "Judul",
  paragraph: "Paragraf",
  code: "Kode",
  list: "Daftar",
  definition: "Definisi",
  table: "Tabel",
  admonition: "Catatan",
  note: "Catatan kaki",
  quote: "Kutipan",
  separator: "Pemisah",
};

const BLOCK_TONE: Record<CorpusBlock["type"], string> = {
  heading: "bg-primary-container/20 text-primary",
  paragraph: "bg-surface-container-high text-on-surface-variant",
  code: "bg-[#61afef]/15 text-[#61afef]",
  list: "bg-tertiary-container/20 text-tertiary",
  definition: "bg-secondary-container/20 text-secondary",
  table: "bg-secondary-container/20 text-secondary",
  admonition: "bg-secondary-container/20 text-secondary",
  note: "bg-secondary-container/20 text-secondary",
  quote: "bg-tertiary-container/20 text-tertiary",
  separator: "bg-surface-container-high text-on-surface-variant",
};

function updateAt<T>(items: T[], index: number, value: T): T[] {
  return items.map((item, i) => (i === index ? value : item));
}

function TextField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-3 py-2 text-sm text-on-surface outline-none transition-colors placeholder:text-on-surface-variant/50 focus:border-primary/70"
    />
  );
}

function TextAreaField({
  value,
  onChange,
  minRows = 3,
  mono = false,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  minRows?: number;
  mono?: boolean;
  placeholder?: string;
}) {
  const rows = Math.min(28, Math.max(minRows, value.split("\n").length + 1));

  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      rows={rows}
      spellCheck={false}
      placeholder={placeholder}
      className={cn(
        "w-full resize-y rounded-lg border px-3 py-2 text-sm leading-6 outline-none transition-colors placeholder:text-on-surface-variant/50",
        mono
          ? "border-[#3a3f4b] bg-[#282c34] font-mono text-[13px] text-[#abb2bf] focus:border-[#61afef]"
          : "border-outline-variant/40 bg-surface-container-lowest text-on-surface focus:border-primary/70",
      )}
    />
  );
}

function BlockShell({
  block,
  onDelete,
  extraActions,
  children,
}: {
  block: CorpusBlock;
  onDelete: () => void;
  extraActions?: ReactNode;
  children: ReactNode;
}) {
  function handleDelete() {
    const label = BLOCK_LABEL[block.type];
    if (window.confirm(`Hapus blok ${label} ini?`)) {
      onDelete();
    }
  }

  return (
    <div
      data-block-id={block.id}
      className="overflow-hidden rounded-xl border border-outline-variant/40 bg-surface-container-low/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/30 bg-surface-container/60 px-3 py-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
              BLOCK_TONE[block.type],
            )}
          >
            {BLOCK_LABEL[block.type]}
          </span>
          <code className="truncate font-mono text-[10px] text-on-surface-variant/60">
            {block.id || "(tanpa id)"}
          </code>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {extraActions}

          <button
            type="button"
            onClick={handleDelete}
            className="flex shrink-0 items-center gap-1 rounded-md border border-error/30 bg-error/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-error transition-colors hover:bg-error/20"
            title="Hapus blok ini"
          >
            <Icon name="delete" className="text-[14px]" />
            Hapus
          </button>
        </div>
      </div>

      <div className="p-3">{children}</div>
    </div>
  );
}

export function BlockEditor({
  block,
  onChange,
  onDelete,
  onInsertAfter,
  depth = 0,
}: {
  block: CorpusBlock;
  onChange: (block: CorpusBlock) => void;
  onDelete: () => void;
  onInsertAfter?: (jenis: "paragraph" | "code") => void;
  depth?: number;
}) {
  const nested = depth > 0;

  const aksiSisip = onInsertAfter ? (
    <>
      <button
        type="button"
        onClick={() => onInsertAfter("paragraph")}
        className="flex shrink-0 items-center gap-0.5 rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary/20"
        title="Sisipkan paragraf setelah blok ini"
      >
        <Icon name="add" className="text-[14px]" />
        Paragraf
      </button>
      <button
        type="button"
        onClick={() => onInsertAfter("code")}
        className="flex shrink-0 items-center gap-0.5 rounded-md border border-[#61afef]/30 bg-[#61afef]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#61afef] transition-colors hover:bg-[#61afef]/20"
        title="Sisipkan blok kode setelah blok ini"
      >
        <Icon name="add" className="text-[14px]" />
        Kode
      </button>
    </>
  ) : null;

  return (
    <BlockShell block={block} onDelete={onDelete} extraActions={aksiSisip}>
      <div
        className={cn(
          "space-y-3",
          nested && "border-l-2 border-outline-variant/20 pl-3",
        )}
      >
        {block.type === "heading" ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="min-w-0 flex-1">
              <TextField
                value={block.text}
                onChange={(text) => onChange({ ...block, text })}
                placeholder="Teks judul"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-on-surface-variant">
              Level
              <select
                value={block.level}
                onChange={(event) =>
                  onChange({ ...block, level: Number(event.target.value) })
                }
                className="rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-2 py-2 text-sm text-on-surface outline-none focus:border-primary/70"
              >
                {[2, 3, 4, 5, 6].map((level) => (
                  <option key={level} value={level}>
                    H{level}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}

        {block.type === "paragraph" ? (
          <TextAreaField
            value={block.md}
            onChange={(md) => onChange({ ...block, md })}
            placeholder="Tulis paragraf materi..."
          />
        ) : null}

        {block.type === "note" ? (
          <TextAreaField
            value={block.md}
            onChange={(md) => onChange({ ...block, md })}
            placeholder="Tulis catatan..."
          />
        ) : null}

        {block.type === "code" ? (
          <div className="space-y-2">
            <TextAreaField
              value={block.code}
              onChange={(code) => onChange({ ...block, code })}
              minRows={6}
              mono
              placeholder="Kode Python..."
            />
            <label className="flex items-center gap-2 text-xs text-on-surface-variant">
              Bahasa
              <input
                value={block.language}
                onChange={(event) =>
                  onChange({ ...block, language: event.target.value })
                }
                className="w-32 rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-2 py-1.5 font-mono text-xs text-on-surface outline-none focus:border-primary/70"
              />
            </label>
          </div>
        ) : null}

        {block.type === "list" ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <span>Daftar {block.ordered ? "bernomor" : "tanpa nomor"}</span>
              <span className="text-on-surface-variant/40">•</span>
              <span>{block.items.length} item</span>
            </div>

            {block.items.map((item, itemIndex) => (
              <div
                key={`item-${itemIndex}`}
                className="rounded-lg border border-outline-variant/30 bg-surface-container-lowest/50 p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/70">
                    Item {itemIndex + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Hapus item ${itemIndex + 1}?`))
                        return;
                      const items = block.items.filter(
                        (_, i) => i !== itemIndex,
                      );
                      if (items.length === 0) onDelete();
                      else onChange({ ...block, items });
                    }}
                    className="text-[10px] font-bold uppercase tracking-wider text-error hover:underline"
                  >
                    Hapus item
                  </button>
                </div>

                <div className="space-y-3">
                  {item.map((child, childIndex) => (
                    <BlockEditor
                      key={child.id || `${itemIndex}-${childIndex}`}
                      block={child}
                      depth={depth + 1}
                      onChange={(next) =>
                        onChange({
                          ...block,
                          items: block.items.map((currentItem, i) =>
                            i === itemIndex
                              ? updateAt(currentItem, childIndex, next)
                              : currentItem,
                          ),
                        })
                      }
                      onDelete={() => {
                        const nextItem = item.filter(
                          (_, i) => i !== childIndex,
                        );
                        const items =
                          nextItem.length === 0
                            ? block.items.filter((_, i) => i !== itemIndex)
                            : block.items.map((currentItem, i) =>
                                i === itemIndex ? nextItem : currentItem,
                              );

                        if (items.length === 0) onDelete();
                        else onChange({ ...block, items });
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {block.type === "definition" ? (
          <div className="space-y-3">
            {block.items.map((item, itemIndex) => (
              <div
                key={`definition-${itemIndex}`}
                className="rounded-lg border border-outline-variant/30 bg-surface-container-lowest/50 p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/70">
                    Istilah {itemIndex + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Hapus istilah "${item.term}"?`))
                        return;
                      const items = block.items.filter(
                        (_, i) => i !== itemIndex,
                      );
                      if (items.length === 0) onDelete();
                      else onChange({ ...block, items });
                    }}
                    className="text-[10px] font-bold uppercase tracking-wider text-error hover:underline"
                  >
                    Hapus istilah
                  </button>
                </div>

                <TextField
                  value={item.term}
                  onChange={(term) =>
                    onChange({
                      ...block,
                      items: block.items.map((currentItem, i) =>
                        i === itemIndex
                          ? { ...currentItem, term }
                          : currentItem,
                      ),
                    })
                  }
                  placeholder="Nama istilah"
                />

                <div className="mt-3 space-y-3">
                  {item.blocks.map((child, childIndex) => (
                    <BlockEditor
                      key={child.id || `${itemIndex}-${childIndex}`}
                      block={child}
                      depth={depth + 1}
                      onChange={(next) =>
                        onChange({
                          ...block,
                          items: block.items.map((currentItem, i) =>
                            i === itemIndex
                              ? {
                                  ...currentItem,
                                  blocks: updateAt(
                                    currentItem.blocks,
                                    childIndex,
                                    next,
                                  ),
                                }
                              : currentItem,
                          ),
                        })
                      }
                      onDelete={() => {
                        const blocks = item.blocks.filter(
                          (_, i) => i !== childIndex,
                        );
                        onChange({
                          ...block,
                          items: block.items.map((currentItem, i) =>
                            i === itemIndex
                              ? { ...currentItem, blocks }
                              : currentItem,
                          ),
                        });
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {block.type === "admonition" || block.type === "quote" ? (
          <div className="space-y-3">
            {block.type === "admonition" ? (
              <TextField
                value={block.title ?? ""}
                onChange={(title) =>
                  onChange({ ...block, title: title.trim() ? title : null })
                }
                placeholder="Judul catatan (opsional)"
              />
            ) : null}

            {block.blocks.map((child, childIndex) => (
              <BlockEditor
                key={child.id || childIndex}
                block={child}
                depth={depth + 1}
                onChange={(next) =>
                  onChange({
                    ...block,
                    blocks: updateAt(block.blocks, childIndex, next),
                  })
                }
                onDelete={() => {
                  const blocks = block.blocks.filter(
                    (_, i) => i !== childIndex,
                  );
                  if (blocks.length === 0) onDelete();
                  else onChange({ ...block, blocks });
                }}
              />
            ))}
          </div>
        ) : null}

        {block.type === "table" ? (
          <div className="space-y-2 overflow-x-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-on-surface-variant">
                {block.head.length} kolom • {block.rows.length} baris
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...block,
                    rows: [
                      ...block.rows,
                      Array.from(
                        { length: Math.max(1, block.head.length) },
                        () => "",
                      ),
                    ],
                  })
                }
                className="rounded-md border border-outline-variant/40 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant hover:bg-surface-container-high"
              >
                Tambah baris
              </button>
            </div>

            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr>
                  {block.head.map((cell, cellIndex) => (
                    <th
                      key={`head-${cellIndex}`}
                      className="border border-outline-variant/30 p-1"
                    >
                      <input
                        value={cell}
                        onChange={(event) =>
                          onChange({
                            ...block,
                            head: updateAt(
                              block.head,
                              cellIndex,
                              event.target.value,
                            ),
                          })
                        }
                        className="w-full rounded bg-surface-container-lowest px-2 py-1 text-xs font-bold text-on-surface outline-none focus:ring-1 focus:ring-primary/60"
                      />
                    </th>
                  ))}
                  <th className="w-8 border border-outline-variant/30 p-1" />
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={`row-${rowIndex}`}>
                    {block.head.map((_, cellIndex) => (
                      <td
                        key={`cell-${rowIndex}-${cellIndex}`}
                        className="border border-outline-variant/30 p-1"
                      >
                        <input
                          value={row[cellIndex] ?? ""}
                          onChange={(event) =>
                            onChange({
                              ...block,
                              rows: block.rows.map((currentRow, i) =>
                                i === rowIndex
                                  ? updateAt(
                                      currentRow,
                                      cellIndex,
                                      event.target.value,
                                    )
                                  : currentRow,
                              ),
                            })
                          }
                          className="w-full rounded bg-surface-container-lowest px-2 py-1 text-xs text-on-surface outline-none focus:ring-1 focus:ring-primary/60"
                        />
                      </td>
                    ))}
                    <td className="border border-outline-variant/30 p-1 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...block,
                            rows: block.rows.filter((_, i) => i !== rowIndex),
                          })
                        }
                        className="text-error hover:underline"
                        title="Hapus baris"
                      >
                        <Icon name="delete" className="text-[14px]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {block.type === "separator" ? (
          <div className="py-2">
            <div className="h-px w-full bg-outline-variant/40" />
          </div>
        ) : null}
      </div>
    </BlockShell>
  );
}
