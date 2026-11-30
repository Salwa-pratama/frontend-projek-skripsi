import type { CodeLine, CodeTokenTone } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

const tokenStyles: Record<CodeTokenTone, string> = {
  default: "text-on-surface",
  keyword: "text-tertiary",
  string: "text-secondary",
  number: "text-primary font-bold",
  function: "text-primary",
  muted: "text-on-surface-variant",
};

type CodePreviewProps = {
  label: string;
  lines: CodeLine[];
  output: string;
  className?: string;
};

/** Blok kode ringan untuk preview roadmap (tanpa dependency highlight). */
export function CodePreview({
  label,
  lines,
  output,
  className,
}: CodePreviewProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-xl bg-surface-container-lowest p-space-md font-mono text-code-md text-on-surface ring-1 ring-inset ring-outline-variant/30",
        className,
      )}
    >
      <div className="text-body-sm text-on-surface-variant">{label}</div>
      {lines.map((line, index) => (
        <div
          key={index}
          className="whitespace-pre"
          style={{ paddingLeft: `${(line.indent ?? 0) * 1}rem` }}
        >
          {line.tokens.map((token, tokenIndex) => (
            <span
              key={tokenIndex}
              className={tokenStyles[token.tone ?? "default"]}
            >
              {token.text}
            </span>
          ))}
        </div>
      ))}
      <div className="mt-2 rounded bg-surface-container p-2 text-body-sm font-bold text-secondary">
        &gt; {output}
      </div>
    </div>
  );
}
