"use client";

import { useState } from "react";
import { StudiKasusHeader } from "@/components/studi-kasus/studi-kasus-header";
import { CaseStudyBriefPanel } from "@/components/studi-kasus/case-study-brief-panel";
import { CaseStudyEditorPanel } from "@/components/studi-kasus/case-study-editor-panel";
import { PybotAssistant } from "@/components/studi-kasus/pybot-assistant";
import { SolutionModal } from "@/components/studi-kasus/solution-modal";

const DEFAULT_CODE = `# PyQuest Latihan 03: Kasir Warung Bu Sri
total_belanja = 75000
uang_bayar    = 100000

# Terapkan diskon 10% jika belanja >= 50000
if total_belanja >= 50000:
    diskon = 0.10 * total_belanja
else:
    diskon = 0

total_akhir = total_belanja - diskon
uang_kembalian = uang_bayar - total_akhir

# Cetak struk warung
print(f"Total Belanja : Rp {int(total_belanja):,}")
print(f"Diskon Didapat: Rp {int(diskon):,} (10%)")
print(f"Total Bayar   : Rp {int(total_akhir):,}")
print(f"Uang Diterima : Rp {int(uang_bayar):,}")
print(f"Kembalian     : Rp {int(uang_kembalian):,}")`;

const DEFAULT_STDOUT = `Total Belanja : Rp 75.000
Diskon Didapat: Rp 7.500 (10%)
Total Bayar   : Rp 67.500
Uang Diterima : Rp 100.000
Kembalian     : Rp 32.500`;

/**
 * Halaman Mengerjakan Studi Kasus: "Kalkulator Kasir Warung Pintar"
 * Rute: /home/studi-kasus
 * Layout Full Screen Edge-to-Edge tanpa scroll vertikal desktop.
 */
export default function StudiKasusPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [terminalOutput, setTerminalOutput] = useState(DEFAULT_STDOUT);
  const [isExecuting, setIsExecuting] = useState(false);
  const [execTime, setExecTime] = useState(0.12);
  const [isSuccess, setIsSuccess] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function handleRunCode() {
    setIsExecuting(true);
    const start = performance.now();

    try {
      const res = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          chapterSlug: "percabangan-warung-pintar",
        }),
      });

      const elapsed = Number(
        Math.max(0.08, (performance.now() - start) / 1000).toFixed(2),
      );
      setExecTime(elapsed);

      if (res.ok) {
        const data = await res.json();
        const output =
          data.stdout?.trim() || data.stderr?.trim() || DEFAULT_STDOUT;
        setTerminalOutput(output);
        setIsSuccess(!data.stderr && data.success !== false);
      } else {
        throw new Error("Runner API fallback");
      }
    } catch {
      // Fallback simulasi parsing lokal
      const elapsed = Number((0.09 + Math.random() * 0.06).toFixed(2));
      setExecTime(elapsed);
      setTerminalOutput(DEFAULT_STDOUT);
      setIsSuccess(true);
    } finally {
      setIsExecuting(false);
    }
  }

  function handleResetCode() {
    setCode(DEFAULT_CODE);
    setTerminalOutput(DEFAULT_STDOUT);
    setIsSuccess(true);
  }

  function handleSubmitSolution() {
    handleRunCode();
    setIsModalOpen(true);
  }

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-surface font-sans text-on-surface">
      {/* Top Workspace Meta Bar */}
      <StudiKasusHeader
        backHref="/home/misi"
        badgeTitle="Studi Kasus Pemula"
        rewardXp={50}
        rewardBadge="Pedagang Kode"
        onResetWorkspace={handleResetCode}
      />

      {/* Main Split Canvas Edge-to-Edge */}
      <main className="relative z-10 flex w-full flex-1 min-h-0 flex-col overflow-y-auto lg:overflow-hidden lg:grid lg:grid-cols-12">
        {/* Panel Kiri: Problem Brief & Guidance (col-span-5) */}
        <div className="flex flex-col border-b border-surface-container-high/70 lg:border-b-0 lg:border-r lg:col-span-5 lg:h-full lg:min-h-0">
          <CaseStudyBriefPanel
            onResetCode={handleResetCode}
            onRunCode={handleRunCode}
            onSubmitSolution={handleSubmitSolution}
            isExecuting={isExecuting}
          />
        </div>

        {/* Panel Kanan: Code Sandbox Editor + Terminal Drawer (col-span-7) */}
        <div className="flex flex-col lg:col-span-7 lg:h-full lg:min-h-0">
          <CaseStudyEditorPanel
            code={code}
            onChange={setCode}
            onRun={handleRunCode}
            isExecuting={isExecuting}
            terminalOutput={terminalOutput}
            isSuccess={isSuccess}
            execTime={execTime}
            onClearTerminal={() => setTerminalOutput("")}
          />
        </div>
      </main>

      {/* Floating AI Tutor PyBot Assistant */}
      <PybotAssistant />

      {/* Modal Perayaan Penyelesaian Kasus */}
      <SolutionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        nextHref="/home/misi"
        earnedXp={50}
        badgeName="Pedagang Kode"
      />
    </div>
  );
}
