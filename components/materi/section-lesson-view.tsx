"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { MateriSubHeader } from "@/components/materi/materi-sub-header";
import { CorpusBlocks } from "@/components/materi/corpus-block-renderer";
import {
  IntegratedSandboxEditor,
  type ExecutionResult,
} from "@/components/materi/integrated-sandbox-editor";
import type { CorpusBlock, CorpusSource } from "@/lib/types";

type SectionLessonViewProps = {
  chapterTitle: string;
  chapterSubtitle: string;
  chapterSlug: string;
  sectionTitle: string;
  sectionId: string;
  source: CorpusSource;
  blocks: CorpusBlock[];
  stepIndex: number;
  totalSteps: number;
  prevHref: string | null;
  nextHref: string | null;
  nextTitle: string | null;
};

const KODE_AWAL = `# Ketik ulang contoh kode dari materi di sebelah kiri.
# Setelah selesai, klik "Jalankan Kode" untuk melihat hasilnya.
`;

/**
 * Pembaca materi per section resmi: panel kiri berisi blok korpus,
 * panel kanan berisi sandbox kode yang bisa dijalankan.
 */
export function SectionLessonView({
  chapterTitle,
  chapterSubtitle,
  chapterSlug,
  sectionTitle,
  sectionId,
  source,
  blocks,
  stepIndex,
  totalSteps,
  prevHref,
  nextHref,
  nextTitle,
}: SectionLessonViewProps) {
  const [code, setCode] = useState(KODE_AWAL);
  const [isExecuting, setIsExecuting] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);

  async function handleRun() {
    setIsExecuting(true);
    const startTime = performance.now();

    try {
      const res = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, chapterSlug }),
      });

      const elapsed = Math.max(0.02, (performance.now() - startTime) / 1000);

      if (res.ok) {
        const data = await res.json();
        const hasStdout = Boolean(data.stdout?.trim());
        setResult({
          stdout: data.stdout || "",
          stderr: data.stderr || "",
          isError: !data.success || Boolean(data.stderr),
          duration: elapsed,
          isChallengePassed: Boolean(data.passed) || hasStdout,
        });
      } else {
        throw new Error("Gagal mengeksekusi di runner API");
      }
    } catch {
      // Evaluator sisi klien sederhana jika backend runner tidak tersedia.
      const elapsed = Math.max(0.02, (performance.now() - startTime) / 1000);
      const printRegex = /print\s*\((.*?)\)/g;
      const outputs: string[] = [];
      const variables: Record<string, string> = {};

      for (const line of code.split("\n")) {
        const varMatch = line.match(/^\s*([a-zA-Z_]\w*)\s*=\s*(.*)$/);
        if (varMatch) {
          let value = varMatch[2].trim();
          if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
          ) {
            value = value.slice(1, -1);
          }
          variables[varMatch[1]] = value;
        }
      }

      let match: RegExpExecArray | null;
      while ((match = printRegex.exec(code)) !== null) {
        const inside = match[1].trim();
        if (variables[inside] !== undefined) {
          outputs.push(variables[inside]);
        } else if (
          (inside.startsWith('"') && inside.endsWith('"')) ||
          (inside.startsWith("'") && inside.endsWith("'"))
        ) {
          outputs.push(inside.slice(1, -1));
        } else {
          outputs.push(inside);
        }
      }

      setResult({
        stdout: outputs.join("\n"),
        duration: elapsed,
        isChallengePassed: outputs.length > 0,
      });
    } finally {
      setIsExecuting(false);
    }
  }

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-surface font-sans text-on-surface">
      <div className="pointer-events-none fixed -left-32 top-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none fixed -right-32 top-40 h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />

      <MateriSubHeader
        backHref="/home"
        moduleLabel={`${chapterTitle} • ${sectionTitle}`}
        currentStep={stepIndex}
        totalSteps={totalSteps}
        rewardXp={15}
      />

      <main className="relative z-10 flex w-full flex-1 min-h-0 flex-col overflow-y-auto lg:grid lg:grid-cols-12 lg:overflow-hidden">
        {/* Panel Kiri: Materi */}
        <div className="flex min-h-0 flex-col border-b border-surface-container-high/70 lg:col-span-5 lg:h-full lg:border-b-0 lg:border-r">
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-5">
            {/* Maskot & konteks bab */}
            <div className="flex flex-col items-center gap-3 rounded-xl border border-surface-container-high/70 bg-surface-container-high/40 p-3 sm:flex-row">
              <div className="relative flex h-20 w-28 shrink-0 items-center justify-center">
                <Image
                  src="/assets/images/mascot-py.png"
                  alt="Maskot Ular Python Mentor PyJourney"
                  width={160}
                  height={110}
                  className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                  priority
                />
              </div>
              <div className="flex flex-1 flex-col justify-center rounded-lg bg-surface-container-high/90 p-2.5 shadow-tactile-xs">
                <div className="mb-0.5 flex items-center gap-1 text-secondary">
                  <Icon name="campaign" className="text-[16px]" />
                  <span className="font-sans text-[11px] font-bold uppercase tracking-wider">
                    Pesan Mentor Py
                  </span>
                </div>
                <p className="font-sans text-xs leading-relaxed text-on-surface">
                  &ldquo;Kita sedang mempelajari{" "}
                  <strong className="font-bold">{sectionTitle}</strong> dari bab{" "}
                  {chapterTitle}. Baca materinya, lalu coba kodenya di sandbox
                  sebelah kanan!&rdquo;
                </p>
              </div>
            </div>

            {/* Judul section & sumber resmi */}
            <div className="flex flex-col gap-1.5">
              <span className="flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-widest text-primary">
                <Icon name="auto_stories" className="text-[15px]" />
                {chapterTitle}
              </span>
              <h1 className="font-sans text-headline-md font-bold tracking-tight text-on-surface">
                {sectionTitle}
              </h1>
              <p className="font-sans text-body-sm text-on-surface-variant">
                {chapterSubtitle}
              </p>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1 rounded-md border border-surface-container-high bg-surface-container-low px-2 py-1 font-mono text-[11px] text-tertiary transition-colors hover:bg-surface-container-high"
                title="Buka dokumentasi resmi Python"
              >
                <Icon name="open_in_new" className="text-[13px]" />
                {source.docTitle} · #{sectionId}
              </a>
            </div>

            {/* Isi section */}
            <CorpusBlocks blocks={blocks} />

            {/* Navigasi antar section */}
            <div className="mt-2 flex flex-col gap-2 border-t border-surface-container-high/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
              {prevHref ? (
                <Link
                  href={prevHref}
                  className="flex items-center justify-center gap-1 rounded-xl border border-surface-container-high bg-surface-container-high px-3 py-2 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-variant hover:text-on-surface active:translate-y-0.5 active:shadow-none"
                >
                  <Icon name="arrow_back" className="text-[15px]" />
                  Sebelumnya
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}

              {nextHref ? (
                <Link
                  href={nextHref}
                  className="flex items-center justify-center gap-1 rounded-xl border border-tertiary/40 bg-tertiary-container/20 px-3 py-2 font-sans text-xs font-bold uppercase tracking-wider text-tertiary shadow-tactile-xs transition-all hover:bg-tertiary-container/40 active:translate-y-0.5 active:shadow-none"
                  title={nextTitle ?? undefined}
                >
                  {nextTitle ? `Lanjut: ${nextTitle}` : "Materi berikutnya"}
                  <Icon name="arrow_forward" className="text-[15px]" />
                </Link>
              ) : (
                <Link
                  href="/home"
                  className="flex items-center justify-center gap-1 rounded-xl bg-primary px-3 py-2 font-sans text-xs font-bold uppercase tracking-wider text-on-primary shadow-tactile transition-all hover:brightness-110 active:translate-y-0.5 active:shadow-none"
                >
                  <Icon name="check" className="text-[15px]" />
                  Selesai & kembali ke peta
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Panel Kanan: Sandbox */}
        <div className="flex min-h-[60vh] flex-col lg:col-span-7 lg:h-full lg:min-h-0">
          <IntegratedSandboxEditor
            code={code}
            onChange={setCode}
            onRun={handleRun}
            onReset={() => setCode(KODE_AWAL)}
            isExecuting={isExecuting}
            result={result}
            onClearTerminal={() => setResult(null)}
            nextLessonHref={nextHref ?? "/home"}
            showChallengeBanner={false}
          />
        </div>
      </main>
    </div>
  );
}
