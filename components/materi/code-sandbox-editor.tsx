"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { curriculum } from "@/lib/curriculum";

type CodeSandboxEditorProps = {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
  isExecuting?: boolean;
};

const pythonVersion = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

/**
 * Editor Kode Interaktif dengan penomoran baris, fitur reset, salin kode,
 * serta tombol eksekusi taktil 3D.
 */
export function CodeSandboxEditor({
  code,
  onChange,
  onRun,
  onReset,
  isExecuting = false,
}: CodeSandboxEditorProps) {
  const [copied, setCopied] = useState(false);

  const lines = code.split("\n");
  const lineCount = Math.max(8, lines.length);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is not available
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-surface-container-high bg-surface-container shadow-tactile">
      {/* Editor Header Bar */}
      <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-surface-container-high/60 bg-surface-container-high px-space-md py-1.5">
        <div className="flex items-center gap-space-sm">
          <div className="flex items-center gap-space-xs rounded-lg border border-surface-container-high bg-surface-container px-2 py-0.5 text-primary shadow-tactile-xs">
            <Icon
              name="terminal"
              filled
              className="text-[16px] text-secondary"
            />
            <span className="font-mono text-xs font-bold">main.py</span>
          </div>
          <span className="rounded bg-surface-container-lowest px-2 py-0.5 font-sans text-[11px] font-bold text-on-surface-variant">
            Python {pythonVersion}
          </span>
        </div>

        <div className="flex items-center gap-space-xs text-on-surface-variant">
          <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
          <span className="font-sans text-xs">Auto-saved</span>
        </div>
      </div>

      {/* Code Workspace Area with Line Gutter */}
      <div className="relative flex min-h-[140px] flex-1 overflow-auto bg-surface-container-lowest p-space-sm font-mono text-code-md sm:p-space-md">
        {/* Gutter Line Numbers */}
        <div
          aria-hidden="true"
          className="flex select-none flex-col pr-space-md text-right font-mono text-label-counter leading-6 text-outline-variant opacity-60"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1}>{i + 1}</span>
          ))}
        </div>

        {/* Textarea Code Input */}
        <div className="relative min-w-[280px] flex-1 pl-space-md leading-6">
          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="h-full w-full resize-none whitespace-pre bg-transparent font-mono text-code-md leading-6 text-on-surface selection:bg-primary-container selection:text-on-primary-container focus:outline-none"
            aria-label="Editor kode Python"
          />
        </div>
      </div>

      {/* Editor Toolbar & Big Tactile Run Button */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-space-sm border-t border-surface-container-high/60 bg-surface-container-low p-2 sm:px-space-md shadow-md">
        <div className="flex items-center gap-space-xs">
          <button
            type="button"
            onClick={onReset}
            title="Kembalikan ke kode awal"
            className="flex items-center gap-1 rounded-xl border border-surface-container-high bg-surface-container-high px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant shadow-tactile-sm transition-all hover:bg-surface-variant hover:text-on-surface active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Icon name="restart_alt" className="text-[15px]" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Salin kode ke clipboard"
            className="flex items-center gap-1 rounded-xl border border-surface-container-high bg-surface-container-high px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant shadow-tactile-sm transition-all hover:bg-surface-variant hover:text-on-surface active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Icon
              name={copied ? "check" : "content_copy"}
              className={`text-[15px] ${copied ? "text-tertiary" : ""}`}
            />
            <span>{copied ? "Tersalin!" : "Salin"}</span>
          </button>
        </div>

        {/* Chunky 3D Primary Run Button */}
        <button
          type="button"
          onClick={onRun}
          disabled={isExecuting}
          className="flex items-center gap-space-xs rounded-xl bg-primary-container px-4 py-1.5 font-sans text-sm font-black tracking-wide text-on-primary-container shadow-rim-primary transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-on-primary hover:shadow-rim-primary-lg active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Icon
            name={isExecuting ? "hourglass_empty" : "play_arrow"}
            filled
            className={`text-[20px] ${isExecuting ? "animate-spin" : ""}`}
          />
          <span>{isExecuting ? "MENGEKSEKUSI..." : "JALANKAN KODE"}</span>
        </button>
      </div>
    </div>
  );
}
