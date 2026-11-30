"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type ExecutionResult = {
  stdout: string;
  stderr?: string;
  isError?: boolean;
  duration?: number;
  isChallengePassed?: boolean;
};

type TerminalOutputCardProps = {
  result: ExecutionResult | null;
  onClear: () => void;
  nextLessonHref?: string;
};

/**
 * Kartu terminal output compiler dengan tampilan konsol stdout,
 * status eksekusi runtime, dan feedback gamifikasi penyelesaian tantangan.
 */
export function TerminalOutputCard({
  result,
  onClear,
  nextLessonHref = "/belajar",
}: TerminalOutputCardProps) {
  const hasOutput = result !== null;
  const isChallengePassed = result?.isChallengePassed ?? false;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-surface-container-high bg-surface-container shadow-tactile">
      {/* Terminal Header Bar */}
      <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-surface-container-high/60 bg-surface-container-high px-space-md py-1.5">
        <div className="flex items-center gap-space-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
          </span>
          <span className="font-mono text-xs font-bold text-on-surface">
            Terminal Output (stdout)
          </span>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-1 rounded px-space-xs py-0.5 font-sans text-xs text-on-surface-variant transition-colors hover:bg-surface-container-highest hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Icon name="backspace" className="text-[14px]" />
          <span>Bersihkan</span>
        </button>
      </div>

      {/* Terminal Console Screen */}
      <div className="flex min-h-[140px] flex-1 flex-col justify-between overflow-y-auto bg-surface-container-lowest p-space-sm font-mono text-code-md sm:p-space-md">
        <div className="space-y-2">
          {/* Command Prompt */}
          <div className="flex items-center gap-space-xs text-outline">
            <span className="text-tertiary">&gt;&gt;&gt;</span>
            <span>python main.py</span>
          </div>

          {/* Output Display */}
          {hasOutput ? (
            result.isError ? (
              <div className="rounded-lg border border-error/30 bg-error/10 p-space-sm font-mono text-code-md text-error">
                {result.stderr || result.stdout || "Terjadi kesalahan sintaks."}
              </div>
            ) : (
              <pre className="whitespace-pre-wrap py-1 pl-space-sm font-mono text-code-lg font-bold text-on-surface">
                {result.stdout || (
                  <span className="font-normal italic text-outline">
                    (Program selesai tanpa output stdout)
                  </span>
                )}
              </pre>
            )
          ) : (
            <div className="py-2 pl-space-sm font-mono text-code-md text-outline">
              Klik &ldquo;JALANKAN KODE&rdquo; untuk mengeksekusi program...
            </div>
          )}

          {/* System Execution Stats */}
          {hasOutput ? (
            <div className="flex items-center gap-1.5 pl-space-sm font-mono text-[11px] text-tertiary-fixed-dim opacity-90">
              <Icon name="speed" className="text-[14px]" />
              <span>
                [Sistem] Kode dieksekusi dalam{" "}
                {(result.duration ?? 0.04).toFixed(2)}s{" "}
                {result.isError ? "dengan error" : "tanpa error"}.
              </span>
            </div>
          ) : null}
        </div>

        {/* Gamified Challenge Feedback Card */}
        {isChallengePassed ? (
          <div className="mt-space-md rounded-xl border border-secondary/30 bg-surface-container p-space-md shadow-tactile-sm transition-all duration-300">
            <div className="flex items-start gap-space-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary-container text-on-secondary shadow-tactile-xs">
                <Icon name="verified" filled className="text-[24px]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-space-xs">
                  <h4 className="font-sans text-headline-sm font-bold text-secondary">
                    Tantangan Terpenuhi!
                  </h4>
                  <span className="font-mono text-label-counter font-bold text-tertiary">
                    +15 XP
                  </span>
                </div>
                <p className="mt-0.5 font-sans text-body-sm text-on-surface-variant">
                  Kamu berhasil menggunakan{" "}
                  <code className="font-mono text-primary font-bold">
                    print()
                  </code>{" "}
                  dan mendeklarasikan variabel string dengan benar.
                </p>
              </div>
            </div>

            <div className="mt-space-md flex justify-end pt-space-xs">
              <Link
                href={nextLessonHref}
                className="flex w-full items-center justify-center gap-space-xs rounded-xl bg-secondary px-space-lg py-space-xs font-sans text-headline-sm font-bold tracking-wide text-on-secondary shadow-rim-secondary transition-all hover:bg-secondary-fixed-dim active:translate-y-1 active:shadow-none sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span>LANJUT KE SOAL BERIKUTNYA</span>
                <Icon name="arrow_forward" className="text-[20px]" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
