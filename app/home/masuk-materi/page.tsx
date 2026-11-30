"use client";

import { useState } from "react";
import { MateriSubHeader } from "@/components/materi/materi-sub-header";
import { IntegratedMaterialCard } from "@/components/materi/integrated-material-card";
import {
  IntegratedSandboxEditor,
  type ExecutionResult,
} from "@/components/materi/integrated-sandbox-editor";

const DEFAULT_CODE = `# Bab 1: Pelajaran Pertama Kamu
# Tuliskan fungsi print untuk menyapa dunia coding!

pesan = "Halo, Dunia Python!"
print(pesan)`;

/**
 * Halaman Masuk Materi & Arena Belajar Interaktif PyJourney (/home/masuk-materi).
 * - Tampilan 100vh Full Screen Edge-to-Edge (tanpa margin / floating card).
 * - Tanpa bar header profil global (langsung MateriSubHeader navigasi langkah materi).
 * - Layout 2-Panel Split:
 *   1. Panel Kiri: Maskot Py & Slide Teori Materi Terpadu (IntegratedMaterialCard).
 *   2. Panel Kanan: Code Sandbox Full + Terminal Compiler Collapsible dengan Panah Toggle (IntegratedSandboxEditor).
 */
export default function MasukMateriPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [isExecuting, setIsExecuting] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>({
    stdout: "Halo, Dunia Python!",
    duration: 0.04,
    isChallengePassed: true,
  });

  async function handleRun() {
    setIsExecuting(true);
    const startTime = performance.now();

    try {
      const res = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          chapterSlug: "variabel-dan-tipe-data",
        }),
      });

      const elapsed = Math.max(0.02, (performance.now() - startTime) / 1000);

      if (res.ok) {
        const data = await res.json();
        const hasStdout = Boolean(data.stdout?.trim());
        const hasPrintCall = /print\s*\(/.test(code);
        const challengePassed = data.passed || (hasPrintCall && hasStdout);

        setResult({
          stdout: data.stdout || "",
          stderr: data.stderr || "",
          isError: !data.success || Boolean(data.stderr),
          duration: elapsed,
          isChallengePassed: challengePassed,
        });
      } else {
        throw new Error("Gagal mengeksekusi di runner API");
      }
    } catch {
      // Client-side fallback evaluator jika backend offline/terputus
      const elapsed = Math.max(0.02, (performance.now() - startTime) / 1000);
      const printRegex = /print\s*\((.*?)\)/g;
      let match;
      const outputs: string[] = [];

      const variables: Record<string, string> = {};
      const lines = code.split("\n");
      for (const line of lines) {
        const varMatch = line.match(/^\s*([a-zA-Z_]\w*)\s*=\s*(.*)$/);
        if (varMatch) {
          let val = varMatch[2].trim();
          if (
            (val.startsWith('"') && val.endsWith('"')) ||
            (val.startsWith("'") && val.endsWith("'"))
          ) {
            val = val.slice(1, -1);
          }
          variables[varMatch[1]] = val;
        }
      }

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
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed -left-32 top-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none fixed -right-32 top-40 h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />

      {/* Sub-Header Misi Navigasi Atas (Kembali ke /home) */}
      <MateriSubHeader
        backHref="/home"
        moduleLabel="Modul 1 • Unit 1.1"
        currentStep={3}
        totalSteps={5}
        rewardXp={15}
      />

      {/* Konten Utama: Full-Bleed Edge-to-Edge Split Workspace */}
      <main className="relative z-10 flex w-full flex-1 min-h-0 flex-col overflow-y-auto lg:overflow-hidden lg:grid lg:grid-cols-12">
        {/* Panel Kiri: Maskot & Slide Materi Teori (Menempel di Tepi Kiri) */}
        <div className="flex flex-col border-b border-surface-container-high/70 lg:border-b-0 lg:border-r lg:col-span-5 lg:h-full lg:min-h-0">
          <IntegratedMaterialCard
            onTryInSandbox={(snippet) => setCode(snippet)}
          />
        </div>

        {/* Panel Kanan: Code Sandbox Editor + Collapsible Terminal (Menempel di Tepi Kanan & Bawah) */}
        <div className="flex flex-col lg:col-span-7 lg:h-full lg:min-h-0">
          <IntegratedSandboxEditor
            code={code}
            onChange={setCode}
            onRun={handleRun}
            onReset={() => setCode(DEFAULT_CODE)}
            isExecuting={isExecuting}
            result={result}
            onClearTerminal={() => setResult(null)}
            nextLessonHref="/home/studi-kasus"
          />
        </div>
      </main>
    </div>
  );
}
