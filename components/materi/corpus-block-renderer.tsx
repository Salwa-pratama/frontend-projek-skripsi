"use client";

import { type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { highlightPython } from "@/lib/highlight";
import type { CorpusBlock } from "@/lib/types";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Inline Markdown ringan                                                     */
/* -------------------------------------------------------------------------- */

const INLINE_PATTERN = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*)/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(INLINE_PATTERN.source, "g");
  let lastIndex = 0;
  let counter = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-i${counter++}`;

    if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-surface-container-high px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-tertiary"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={key} className="font-bold text-on-surface">
          {renderInline(token.slice(2, -2), key)}
        </strong>,
      );
    } else {
      nodes.push(
        <em key={key} className="italic">
          {renderInline(token.slice(1, -1), key)}
        </em>,
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

/* -------------------------------------------------------------------------- */
/* Blok kode                                                                  */
/* -------------------------------------------------------------------------- */

function CodeBlock({ code, language }: { code: string; language: string }) {
  // Semua blok kode korpus berisi Python. Sorot sebagai Python agar tampilan
  // konsisten meskipun metadata lama masih menyimpan label "text".
  const highlighted = highlightPython(code);

  return (
    <div className="overflow-hidden rounded-xl border border-[#3a3f4b] bg-[#282c34] shadow-[inset_0_2px_4px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#21252b] px-3 py-1.5">
        <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#61afef]">
          <Icon name="code" className="text-[13px]" />
          {language || "python"}
        </span>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-code-md leading-6 text-[#abb2bf]">
        <code
          className="hljs language-python"
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      </pre>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Callout / catatan                                                          */
/* -------------------------------------------------------------------------- */

function Callout({
  kind,
  title,
  children,
}: {
  kind: string;
  title?: string | null;
  children: ReactNode;
}) {
  const isWarning = /warning|caution|danger|error/i.test(kind);
  const isTip = /tip|hint|note/i.test(kind);
  const icon = isWarning ? "warning" : isTip ? "lightbulb" : "info";

  return (
    <aside
      className={cn(
        "rounded-xl border p-3.5",
        isWarning
          ? "border-error/40 bg-error/10"
          : "border-tertiary/30 bg-tertiary-container/10",
      )}
    >
      <div className="mb-1.5 flex items-center gap-1.5 font-sans text-label-badge font-bold uppercase tracking-wider">
        <Icon
          name={icon}
          className={cn(
            "text-[16px]",
            isWarning ? "text-error" : "text-tertiary",
          )}
        />
        <span className={isWarning ? "text-error" : "text-tertiary"}>
          {title || kind}
        </span>
      </div>
      <div className="font-sans text-body-sm leading-relaxed text-on-surface-variant">
        {children}
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/* Tabel                                                                      */
/* -------------------------------------------------------------------------- */

function CorpusTable({
  block,
}: {
  block: Extract<CorpusBlock, { type: "table" }>;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-surface-container-high/70">
      <table className="w-full border-collapse text-left font-sans text-body-sm">
        {block.head.length > 0 ? (
          <thead className="bg-surface-container-high/70">
            <tr>
              {block.head.map((cell, index) => (
                <th
                  key={`${block.id}-h${index}`}
                  className="whitespace-nowrap px-3 py-2 font-bold text-on-surface"
                >
                  {renderInline(cell, `${block.id}-h${index}`)}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr
              key={`${block.id}-r${rowIndex}`}
              className="border-t border-surface-container-high/40"
            >
              {row.map((cell, colIndex) => (
                <td
                  key={`${block.id}-r${rowIndex}c${colIndex}`}
                  className="px-3 py-2 align-top text-on-surface-variant"
                >
                  {renderInline(cell, `${block.id}-r${rowIndex}c${colIndex}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Daftar                                                                     */
/* -------------------------------------------------------------------------- */

function BlockList({
  block,
}: {
  block: Extract<CorpusBlock, { type: "list" }>;
}) {
  const Tag = block.ordered ? "ol" : "ul";

  return (
    <Tag
      className={cn(
        "flex flex-col gap-2 pl-5 marker:text-tertiary",
        block.ordered ? "list-decimal" : "list-disc",
      )}
    >
      {block.items.map((item, index) => (
        <li
          key={`${block.id}-l${index}`}
          className="font-sans text-body-md leading-relaxed text-on-surface-variant"
        >
          <CorpusBlocks blocks={item} />
        </li>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* Renderer utama                                                             */
/* -------------------------------------------------------------------------- */

function BlockView({ block }: { block: CorpusBlock }) {
  switch (block.type) {
    case "heading": {
      const Tag = block.level <= 3 ? "h3" : "h4";
      return (
        <Tag
          id={block.id}
          className={cn(
            "scroll-mt-24 font-sans font-bold text-on-surface",
            block.level <= 3
              ? "mt-2 text-headline-sm"
              : "mt-1 text-body-lg font-bold",
          )}
        >
          {renderInline(block.text, block.id)}
        </Tag>
      );
    }

    case "paragraph":
      return (
        <p className="font-sans text-body-md leading-relaxed text-on-surface-variant">
          {renderInline(block.md, block.id)}
        </p>
      );

    case "code":
      return <CodeBlock code={block.code} language={block.language} />;

    case "list":
      return <BlockList block={block} />;

    case "definition":
      return (
        <dl className="flex flex-col gap-3">
          {block.items.map((item, index) => (
            <div
              key={`${block.id}-d${index}`}
              className="rounded-xl border border-surface-container-high/50 bg-surface-container-low/50 p-3"
            >
              <dt className="font-mono text-body-sm font-bold text-secondary">
                {renderInline(item.term, `${block.id}-d${index}-t`)}
              </dt>
              <dd className="mt-1.5">
                <CorpusBlocks blocks={item.blocks} />
              </dd>
            </div>
          ))}
        </dl>
      );

    case "table":
      return <CorpusTable block={block} />;

    case "admonition":
      return (
        <Callout kind={block.kind} title={block.title}>
          <CorpusBlocks blocks={block.blocks} />
        </Callout>
      );

    case "note":
      return (
        <Callout kind={block.kind}>{renderInline(block.md, block.id)}</Callout>
      );

    case "quote":
      return (
        <blockquote className="border-l-4 border-tertiary/50 pl-4">
          <CorpusBlocks blocks={block.blocks} />
        </blockquote>
      );

    case "separator":
      return <hr className="border-surface-container-high/60" />;
  }
}

export function CorpusBlocks({ blocks }: { blocks: CorpusBlock[] }) {
  return (
    <div className="flex flex-col gap-3.5">
      {blocks.map((block) => (
        <BlockView key={block.id} block={block} />
      ))}
    </div>
  );
}
