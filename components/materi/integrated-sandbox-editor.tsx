"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { curriculum } from "@/lib/curriculum";
import { highlightPython } from "@/lib/highlight";

export type ExecutionResult = {
  stdout: string;
  stderr?: string;
  isError?: boolean;
  duration?: number;
  isChallengePassed?: boolean;
};

type IntegratedSandboxEditorProps = {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
  isExecuting?: boolean;
  result: ExecutionResult | null;
  onClearTerminal: () => void;
  nextLessonHref?: string;
  /** Tampilkan banner "Tantangan Terpenuhi" (khusus halaman misi). */
  showChallengeBanner?: boolean;
};

const pythonVersion = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

/**
 * Card Terpadu Sisi Kanan:
 * Menggabungkan Code Sandbox Editor full-height dan Terminal Output Collapsible di bagian bawah.
 * Dilengkapi panah toggle (keyboard_arrow_up / keyboard_arrow_down) untuk memunculkan atau menyembunyikan compiler terminal.
 */
export function IntegratedSandboxEditor({
  code,
  onChange,
  onRun,
  onReset,
  isExecuting = false,
  result,
  onClearTerminal,
  nextLessonHref = "/belajar",
  showChallengeBanner = true,
}: IntegratedSandboxEditorProps) {
  const [copied, setCopied] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const highlightRef = useRef<HTMLPreElement>(null);

  const lines = code.split("\n");
  const lineCount = Math.max(8, lines.length);
  const highlightedCode = highlightPython(code);

  const hasOutput = result !== null;
  const isChallengePassed = result?.isChallengePassed ?? false;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback jika API clipboard tidak tersedia
    }
  }

  function handleExecute() {
    // Otomatis buka terminal jika sedang tertutup agar user langsung melihat output
    if (!terminalOpen) {
      setTerminalOpen(true);
    }
    onRun();
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-surface-container">
      {/* 1. Bar Header Editor */}
      <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-surface-container-high/60 bg-surface-container-high px-3.5 py-1.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-surface-container-high bg-surface-container px-2 py-0.5 text-primary shadow-tactile-xs">
            <Icon
              name="terminal"
              filled
              className="text-[15px] text-secondary"
            />
            <span className="font-mono text-xs font-bold">main.py</span>
          </div>
          <span className="rounded bg-surface-container-lowest px-2 py-0.5 font-sans text-[11px] font-bold text-on-surface-variant">
            Python {pythonVersion}
          </span>
        </div>

        <div className="flex items-center gap-2 text-on-surface-variant">
          <span className="flex items-center gap-1 rounded bg-surface-container-lowest px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-secondary">
            <Icon name="keyboard" className="text-[12px]" />
            Ketik manual
          </span>
          <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
          <span className="font-sans text-xs">Auto-saved</span>
        </div>
      </div>

      {/* 2. Workspace Editor Kode dengan Line Numbers (Mengambil ruang sisa) */}
      <div className="relative flex min-h-0 flex-1 overflow-auto bg-[#282c34] p-3 font-mono text-code-md">
        {/* Gutter Nomor Baris */}
        <div
          aria-hidden="true"
          className="flex select-none flex-col pr-3 text-right font-mono text-label-counter leading-6 text-[#5c6370]"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1}>{i + 1}</span>
          ))}
        </div>

        {/* Area Textarea Kode */}
        {/*
          Jarak dari gutter memakai `ml-3`, bukan `pl-3`. Padding pada wrapper
          tidak ikut menggeser elemen `absolute inset-0`, sehingga lapisan
          sorotan akan meleset dari textarea dan caret tampak di posisi salah.
          Margin menggeser seluruh wrapper, jadi pre dan textarea tetap sejajar.
        */}
        <div className="relative ml-3 min-w-[280px] flex-1 leading-6">
          {/* Lapisan sorotan sintaks di belakang textarea transparan. */}
          <pre
            ref={highlightRef}
            aria-hidden="true"
            className="editor-code-layer pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-0 font-mono text-code-md leading-6 [tab-size:4]"
          >
            <code
              className="hljs language-python"
              dangerouslySetInnerHTML={{ __html: `${highlightedCode}\n` }}
            />
          </pre>

          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onPaste={(e) => e.preventDefault()}
            onDrop={(e) => e.preventDefault()}
            onScroll={(e) => {
              const highlight = highlightRef.current;
              if (!highlight) return;
              highlight.scrollTop = e.currentTarget.scrollTop;
              highlight.scrollLeft = e.currentTarget.scrollLeft;
            }}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            className="editor-code-layer relative m-0 h-full w-full resize-none overflow-auto whitespace-pre border-0 bg-transparent p-0 font-mono text-code-md leading-6 text-transparent caret-[#528bff] selection:bg-[#3e4451] selection:text-transparent [tab-size:4] focus:outline-none"
            aria-label="Editor kode Python"
          />
        </div>
      </div>

      {/* 3. Collapsible Terminal Drawer di Bagian Bawah */}
      <div className="flex shrink-0 flex-col border-t border-surface-container-high/70 bg-surface-container-low transition-all">
        {/* Bar Header Terminal (Bisa diklik & ada tombol toggle panah) */}
        <div className="flex h-9 shrink-0 select-none items-center justify-between bg-surface-container-high/70 px-3.5 py-1">
          <button
            type="button"
            onClick={() => setTerminalOpen((prev) => !prev)}
            className="flex items-center gap-2 text-left font-mono text-xs font-bold text-on-surface transition-colors hover:text-primary focus-visible:outline-none"
            aria-expanded={terminalOpen}
            title={terminalOpen ? "Sembunyikan Terminal" : "Tampilkan Terminal"}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
            </span>
            <span>Terminal Output (stdout)</span>

            {/* Indikator status singkat saat ditutup atau terbuka */}
            {hasOutput ? (
              <span
                className={`rounded px-1.5 py-0.2 font-sans text-[10px] font-bold ${
                  result.isError
                    ? "bg-error/20 text-error"
                    : isChallengePassed
                      ? "bg-tertiary-container/30 text-tertiary"
                      : "bg-surface-container-highest text-on-surface-variant"
                }`}
              >
                {result.isError
                  ? "Error"
                  : isChallengePassed
                    ? "✓ Tantangan Lolos"
                    : "✓ Output Siap"}
              </span>
            ) : null}
          </button>

          <div className="flex items-center gap-1.5">
            {terminalOpen && hasOutput ? (
              <button
                type="button"
                onClick={onClearTerminal}
                className="flex items-center gap-1 rounded px-2 py-0.5 font-sans text-xs text-on-surface-variant transition-colors hover:bg-surface-container-highest hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                title="Bersihkan konsol terminal"
              >
                <Icon name="backspace" className="text-[13px]" />
                <span className="text-[11px]">Bersihkan</span>
              </button>
            ) : null}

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

        {/* Konten Terminal Layar Konsol (Hanya tampil jika terminalOpen = true) */}
        {terminalOpen && (
          <div className="flex max-h-[220px] flex-col justify-between overflow-y-auto bg-surface-container-lowest p-3 font-mono text-xs">
            <div className="space-y-1.5">
              {/* Command Prompt */}
              <div className="flex items-center gap-1 text-outline">
                <span className="text-tertiary">&gt;&gt;&gt;</span>
                <span>python main.py</span>
              </div>

              {/* Tampilan Output stdout / error */}
              {hasOutput ? (
                result.isError ? (
                  <div className="rounded-lg border border-error/30 bg-error/10 p-2 font-mono text-xs text-error">
                    {result.stderr ||
                      result.stdout ||
                      "Terjadi kesalahan eksekusi sintaks."}
                  </div>
                ) : (
                  <pre className="whitespace-pre-wrap py-0.5 pl-2 font-mono text-sm font-bold text-on-surface">
                    {result.stdout || (
                      <span className="font-normal italic text-outline">
                        (Program selesai tanpa output stdout)
                      </span>
                    )}
                  </pre>
                )
              ) : (
                <div className="py-1.5 pl-2 font-mono text-xs text-outline">
                  Klik &ldquo;JALANKAN KODE&rdquo; untuk mengeksekusi program...
                </div>
              )}

              {/* Status Durasi Eksekusi */}
              {hasOutput ? (
                <div className="flex items-center gap-1.5 pl-2 font-mono text-[10px] text-tertiary-fixed-dim opacity-90">
                  <Icon name="speed" className="text-[13px]" />
                  <span>
                    [Sistem] Kode dieksekusi dalam{" "}
                    {(result.duration ?? 0.04).toFixed(2)}s{" "}
                    {result.isError ? "dengan error" : "tanpa error"}.
                  </span>
                </div>
              ) : null}
            </div>

            {/* Gamified Challenge Feedback Banner */}
            {showChallengeBanner && isChallengePassed && (
              <div className="mt-2.5 flex flex-col justify-between gap-2 rounded-xl border border-secondary/30 bg-secondary-container/15 p-2.5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-on-secondary shadow-tactile-xs">
                    <Icon name="verified" filled className="text-[16px]" />
                  </div>
                  <div>
                    <h4 className="flex items-center gap-1.5 font-sans text-xs font-bold text-on-surface">
                      <span>Tantangan Terpenuhi!</span>
                      <span className="text-secondary">+15 XP</span>
                    </h4>
                    <p className="font-sans text-[11px] text-on-surface-variant">
                      Kamu berhasil menggunakan print() dan mendeklarasikan
                      variabel.
                    </p>
                  </div>
                </div>

                <Link
                  href={nextLessonHref}
                  className="flex shrink-0 items-center justify-center gap-1 rounded-lg bg-secondary px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-on-secondary shadow-tactile-sm transition-all hover:bg-secondary/90 active:translate-y-0.5 active:shadow-none"
                >
                  <span>Lanjut Soal Berikutnya</span>
                  <Icon name="arrow_forward" className="text-[14px]" />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. Bar Toolbar Aksi Bawah */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-surface-container-high/60 bg-surface-container-low px-3.5 py-2 shadow-md">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onReset}
            title="Kembalikan ke kode awal"
            className="flex items-center gap-1 rounded-lg border border-surface-container-high bg-surface-container-high px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-variant hover:text-on-surface active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <Icon name="restart_alt" className="text-[14px]" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Salin kode ke papan klip"
            className="flex items-center gap-1 rounded-lg border border-surface-container-high bg-surface-container-high px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-variant hover:text-on-surface active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <Icon
              name={copied ? "check" : "content_copy"}
              className="text-[14px]"
            />
            <span>{copied ? "Tersalin" : "Salin"}</span>
          </button>

          {/* Tombol cepat toggle terminal di toolbar */}
          <button
            type="button"
            onClick={() => setTerminalOpen((prev) => !prev)}
            title="Tampilkan / Sembunyikan Terminal"
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider shadow-tactile-xs transition-all active:translate-y-0.5 active:shadow-none ${
              terminalOpen
                ? "border-secondary/40 bg-secondary/10 text-secondary"
                : "border-surface-container-high bg-surface-container-high text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Icon name="terminal" className="text-[14px]" />
            <span>Terminal</span>
            <Icon
              name={terminalOpen ? "expand_more" : "expand_less"}
              className="text-[14px]"
            />
          </button>
        </div>

        {/* Tombol Utama: Jalankan Kode (3D Tactile Button) */}
        <button
          type="button"
          onClick={handleExecute}
          disabled={isExecuting}
          className="flex items-center gap-1.5 rounded-xl border-b-[4px] border-[#004e60] bg-primary px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-on-primary shadow-tactile transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Icon
            name={isExecuting ? "hourglass_top" : "play_arrow"}
            filled
            className={`text-[16px] ${isExecuting ? "animate-spin" : ""}`}
          />
          <span>{isExecuting ? "Mengeksekusi..." : "Jalankan Kode"}</span>
        </button>
      </div>
    </div>
  );
}
