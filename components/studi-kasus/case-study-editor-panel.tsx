"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";

type CaseStudyEditorPanelProps = {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  isExecuting?: boolean;
  terminalOutput: string;
  isSuccess?: true | false | null; // true = success, false = error, null = initial/neutral
  execTime?: number;
  feedback?: string; // backend feedback message (replaces hardcoded "3/3 TEST CASES PASSED")
  onClearTerminal: () => void;
};

const FILES = [
  { name: "main.py", icon: "data_object", isMain: true },
  { name: "data_belanja.py", icon: "description", isMain: false },
  { name: "settings.json", icon: "settings", isMain: false },
];

/**
 * Panel Kanan: Multi-File Code Editor & Terminal Output Console
 * Dilengkapi tab berkas, line numbers, status bar editor,
 * serta terminal compiler dengan toggle panah collapsible.
 */
export function CaseStudyEditorPanel({
  code,
  onChange,
  onRun,
  isExecuting = false,
  terminalOutput,
  isSuccess = null,
  execTime = 0,
  feedback = "",
  onClearTerminal,
}: CaseStudyEditorPanelProps) {
  const [activeFile, setActiveFile] = useState("main.py");
  const [copied, setCopied] = useState(false);
  const [formatted, setFormatted] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(true);

  const lines = code.split("\n");
  const lineCount = Math.max(16, lines.length);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  }

  function handleFormat() {
    setFormatted(true);
    setTimeout(() => setFormatted(false), 1500);
  }

  function handleExecute() {
    if (!terminalOpen) {
      setTerminalOpen(true);
    }
    onRun();
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-surface-container">
      {/* 1. Bar Tab Berkas & Quick Tools */}
      <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-surface-container-high/70 bg-surface-container-high px-2 py-1">
        {/* Tab Berkas */}
        <div className="flex items-center gap-1">
          {FILES.map((file) => (
            <button
              key={file.name}
              type="button"
              onClick={() => setActiveFile(file.name)}
              className={`flex items-center gap-1.5 rounded-t-lg px-3 py-1 font-mono text-xs font-bold transition-colors ${
                activeFile === file.name
                  ? "border-t-2 border-primary bg-surface-container-lowest text-primary shadow-tactile-xs"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              }`}
            >
              <Icon
                name={file.icon}
                className={`text-[15px] ${
                  file.isMain ? "text-secondary" : "text-outline"
                }`}
              />
              <span>{file.name}</span>
            </button>
          ))}
        </div>

        {/* Quick Actions (Format, Salin, Jalankan) */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleFormat}
            className="flex h-7 w-7 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary"
            title="Auto-format Code"
          >
            <Icon
              name={formatted ? "auto_fix_normal" : "auto_fix_high"}
              className="text-[16px]"
            />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex h-7 w-7 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary"
            title="Salin Kode ke Clipboard"
          >
            <Icon
              name={copied ? "check" : "content_copy"}
              className="text-[16px]"
            />
          </button>

          <button
            type="button"
            onClick={handleExecute}
            disabled={isExecuting}
            className="flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1 font-sans text-xs font-bold text-on-secondary shadow-tactile-xs transition-all hover:brightness-110 active:translate-y-0.5 disabled:opacity-50"
          >
            <Icon
              name={isExecuting ? "hourglass_top" : "play_arrow"}
              className={`text-[15px] ${isExecuting ? "animate-spin" : ""}`}
            />
            <span className="hidden sm:inline">Jalankan Kode</span>
          </button>
        </div>
      </div>

      {/* 2. Workspace Editor Kode dengan Line Numbers (Mengambil ruang sisa) */}
      <div className="relative flex min-h-0 flex-1 overflow-auto bg-surface-container-lowest p-3 font-mono text-code-md">
        {/* Gutter Nomor Baris */}
        <div
          aria-hidden="true"
          className="flex select-none flex-col pr-3 text-right font-mono text-label-counter leading-6 text-outline-variant opacity-60"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1}>{i + 1}</span>
          ))}
        </div>

        {/* Textarea Input Kode */}
        <div className="relative min-w-[280px] flex-1 pl-3 leading-6">
          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="h-full w-full resize-none whitespace-pre bg-transparent font-mono text-code-md leading-6 text-on-surface selection:bg-primary-container selection:text-on-primary-container focus:outline-none"
            aria-label="Editor Kode Studi Kasus"
          />
        </div>
      </div>

      {/* 3. Bar Status Dependensi Editor */}
      <div className="flex h-7 shrink-0 select-none items-center justify-between border-t border-surface-container-high/60 bg-surface-container px-3 font-sans text-[11px] text-outline">
        <div className="flex items-center gap-3">
          <span>Python 3.12.2 (64-bit)</span>
          <span>UTF-8</span>
          <span>Tab: 4 spaces</span>
        </div>
        <div className="flex items-center gap-1 text-primary">
          <Icon name="check_circle" className="text-[13px]" />
          <span>Semua Dependensi Siap</span>
        </div>
      </div>

      {/* 4. Collapsible Terminal Drawer di Bagian Bawah */}
      <div className="flex shrink-0 flex-col border-t border-surface-container-high/70 bg-surface-container-low transition-all">
        {/* Terminal Header Bar */}
        <div className="flex h-9 shrink-0 select-none items-center justify-between bg-surface-container-high/70 px-3.5 py-1">
          <button
            type="button"
            onClick={() => setTerminalOpen((prev) => !prev)}
            className="flex items-center gap-2 text-left font-mono text-xs font-bold text-on-surface transition-colors hover:text-primary focus-visible:outline-none"
            aria-expanded={terminalOpen}
            title={terminalOpen ? "Sembunyikan Terminal" : "Tampilkan Terminal"}
          >
            {/* Traffic Lights */}
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-error inline-block" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary inline-block" />
              <span className="h-2.5 w-2.5 rounded-full bg-tertiary inline-block" />
            </div>

            <span className="ml-1">Terminal Output - Python 3.12.2</span>

            <span
              className={`rounded px-1.5 py-0.2 font-sans text-[10px] font-bold ${
                isSuccess === true
                  ? "bg-tertiary-container/30 text-tertiary"
                  : isSuccess === false
                    ? "bg-error/20 text-error"
                    : "bg-outline/20 text-outline"
              }`}
            >
              {isSuccess === true
                ? "● Sukses"
                : isSuccess === false
                  ? "● Error"
                  : "● Siap"}
            </span>
          </button>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-outline">{execTime}s</span>

            {terminalOpen && (
              <button
                type="button"
                onClick={onClearTerminal}
                className="rounded px-2 py-0.5 font-sans text-xs text-on-surface-variant transition-colors hover:bg-surface-container-highest hover:text-on-surface"
              >
                Clear
              </button>
            )}

            {/* Tombol Panah Buka/Tutup Terminal */}
            <button
              type="button"
              onClick={() => setTerminalOpen((prev) => !prev)}
              aria-label={
                terminalOpen ? "Sembunyikan Terminal" : "Tampilkan Terminal"
              }
              className="flex h-6 w-6 items-center justify-center rounded-md border border-surface-container-high bg-surface-container text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-container-highest hover:text-on-surface active:translate-y-0.5"
            >
              <Icon
                name={
                  terminalOpen ? "keyboard_arrow_down" : "keyboard_arrow_up"
                }
                className="text-[18px]"
              />
            </button>
          </div>
        </div>

        {/* Konten Terminal Layar Konsol */}
        {terminalOpen && (
          <div className="flex max-h-[220px] flex-col justify-between overflow-y-auto bg-surface-container-lowest p-3 font-mono text-xs">
            <div className="space-y-1">
              <div className="text-outline">&gt;&gt;&gt; python main.py</div>

              {/* Output Struk */}
              <div className="whitespace-pre-wrap font-semibold text-on-surface">
                {terminalOutput}
              </div>

              {/* Backend feedback - only show on explicit success */}
              {isSuccess === true && feedback && (
                <div className="pt-2">
                  <span className="inline-block rounded bg-secondary-container/20 px-2 py-1 font-mono text-xs font-bold text-secondary whitespace-pre-wrap">
                    {feedback}
                  </span>
                </div>
              )}

              {/* Prompt Cursor */}
              <div className="flex items-center gap-1 pt-1 text-primary">
                <span>pyquest@sandbox:~$</span>
                <span className="inline-block h-3.5 w-2 animate-pulse bg-primary" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
