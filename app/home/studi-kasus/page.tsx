"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { StudiKasusHeader } from "@/components/studi-kasus/studi-kasus-header";
import { CaseStudyBriefPanel } from "@/components/studi-kasus/case-study-brief-panel";
import { CaseStudyEditorPanel } from "@/components/studi-kasus/case-study-editor-panel";
import { PybotAssistant } from "@/components/studi-kasus/pybot-assistant";
import { SolutionModal } from "@/components/studi-kasus/solution-modal";
import { NoHeartsDialog } from "@/components/studi-kasus/no-hearts-dialog";
import { heartsKeys } from "@/modules/gamification/features/hearts/hooks/hearts.keys";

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

/**
 * Halaman Mengerjakan Studi Kasus: "Kalkulator Kasir Warung Pintar"
 * Rute: /home/studi-kasus
 * Layout Full Screen Edge-to-Edge tanpa scroll vertikal desktop.
 */
export default function StudiKasusPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [code, setCode] = useState(DEFAULT_CODE);
  const [terminalOutput, setTerminalOutput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [execTime, setExecTime] = useState(0);
  const [isSuccess, setIsSuccess] = useState<true | false | null>(null);
  const [feedback, setFeedback] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noHeartsOpen, setNoHeartsOpen] = useState(false);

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
        const output = data.stdout?.trim() || data.stderr?.trim() || "";
        setTerminalOutput(output);
        setIsSuccess(Boolean(data.passed));
        setFeedback(data.feedback || "");
        // Invalidate hearts query so HUD updates immediately after run
        queryClient.invalidateQueries({ queryKey: heartsKeys.all });
      } else if (res.status === 403) {
        // Handle 403 no_hearts
        const data = await res.json();
        if (data?.error?.code === "no_hearts") {
          setNoHeartsOpen(true);
        } else {
          setTerminalOutput(data?.error?.message || "Gagal menjalankan kode");
          setIsSuccess(false);
          setFeedback("");
        }
      } else {
        const data = await res.json().catch(() => ({}));
        setTerminalOutput(data?.error?.message || `HTTP ${res.status}: Gagal menjalankan kode`);
        setIsSuccess(false);
        setFeedback("");
      }
    } catch (err: unknown) {
      // Network error or unexpected error - NO fallback fake output
      const errorMessage = err instanceof Error ? err.message : "Terjadi kesalahan jaringan";
      setTerminalOutput(errorMessage);
      setIsSuccess(false);
      setFeedback("");
    } finally {
      setIsExecuting(false);
    }
  }

  function handleResetCode() {
    setCode(DEFAULT_CODE);
    setTerminalOutput("");
    setIsSuccess(null);
    setFeedback("");
  }

  function handleSubmitSolution() {
    handleRunCode();
    setIsModalOpen(true);
  }

  function handleNoHeartsClose() {
    setNoHeartsOpen(false);
  }

  function handleNoHeartsGoToStore() {
    router.push("/home/toko");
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
            feedback={feedback}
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

      {/* No Hearts Dialog */}
      <NoHeartsDialog
        isOpen={noHeartsOpen}
        onClose={handleNoHeartsClose}
        onGoToStore={handleNoHeartsGoToStore}
      />
    </div>
  );
}
