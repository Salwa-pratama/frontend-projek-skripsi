"use client";

import { useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { StudiKasusHeader } from "@/components/studi-kasus/studi-kasus-header";
import { CaseStudyBriefPanel } from "@/components/studi-kasus/case-study-brief-panel";
import { CaseStudyEditorPanel } from "@/components/studi-kasus/case-study-editor-panel";
import { PybotAssistant } from "@/components/studi-kasus/pybot-assistant";
import { NoHeartsDialog } from "@/components/studi-kasus/no-hearts-dialog";
import { heartsKeys } from "@/modules/gamification/features/hearts/hooks/hearts.keys";
import { getQuest } from "@/lib/quests";

export default function StudiKasusChapterPage() {
  const router = useRouter();
  const params = useParams();
  const queryClient = useQueryClient();
  const chapterSlug = params.chapter as string;

  const quest = getQuest(chapterSlug);

  if (!quest) {
    notFound();
  }

  const [code, setCode] = useState(quest.starterCode);
  const [terminalOutput, setTerminalOutput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [execTime, setExecTime] = useState(0);
  const [isSuccess, setIsSuccess] = useState<true | false | null>(null);
  const [feedback, setFeedback] = useState("");
  const [noHeartsOpen, setNoHeartsOpen] = useState(false);

  const handleRunCode = useCallback(async () => {
    setIsExecuting(true);
    const start = performance.now();

    try {
      const res = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          chapterSlug,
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
        queryClient.invalidateQueries({ queryKey: heartsKeys.all });
      } else if (res.status === 403) {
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
        setTerminalOutput(
          data?.error?.message || `HTTP ${res.status}: Gagal menjalankan kode`,
        );
        setIsSuccess(false);
        setFeedback("");
      }
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Terjadi kesalahan jaringan";
      setTerminalOutput(errorMessage);
      setIsSuccess(false);
      setFeedback("");
    } finally {
      setIsExecuting(false);
    }
  }, [
    code,
    chapterSlug,
    queryClient,
    setTerminalOutput,
    setIsSuccess,
    setFeedback,
    setExecTime,
    setNoHeartsOpen,
    setIsExecuting,
  ]);

  function handleResetCode() {
    if (!quest) return;
    setCode(quest.starterCode);
    setTerminalOutput("");
    setIsSuccess(null);
    setFeedback("");
  }

  function handleSubmitSolution() {
    handleRunCode();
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
        badgeTitle={quest.title}
        onResetWorkspace={handleResetCode}
      />

      {/* Main Split Canvas Edge-to-Edge */}
      <main className="relative z-10 flex w-full flex-1 min-h-0 flex-col overflow-y-auto lg:overflow-hidden lg:grid lg:grid-cols-12">
        {/* Panel Kiri: Problem Brief & Guidance (col-span-5) */}
        <div className="flex flex-col border-b border-surface-container-high/70 lg:border-b-0 lg:border-r lg:col-span-5 lg:h-full lg:min-h-0">
          <CaseStudyBriefPanel
            quest={quest}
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

      {/* No Hearts Dialog */}
      <NoHeartsDialog
        isOpen={noHeartsOpen}
        onClose={handleNoHeartsClose}
        onGoToStore={handleNoHeartsGoToStore}
      />
    </div>
  );
}
