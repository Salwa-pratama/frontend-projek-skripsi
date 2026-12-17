"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { QuestRequirement } from "@/lib/quests";

type TabId = "tasks" | "hints" | "tests";

type CaseStudyBriefPanelProps = {
  quest: QuestRequirement;
  onResetCode: () => void;
  onRunCode: () => void;
  onSubmitSolution: () => void;
  isExecuting?: boolean;
};

/**
 * Panel Kiri: Brief Studi Kasus, Skenario Masalah,
 * Panduan Tab (Tugas Utama, Hint, Test Cases), Preview Output,
 * serta Toolbar Eksekusi & Kirim Solusi.
 */
export function CaseStudyBriefPanel({
  quest,
  onResetCode,
  onRunCode,
  onSubmitSolution,
  isExecuting = false,
}: CaseStudyBriefPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>("tasks");

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-surface-container-low">
      {/* Konten Scrollable */}
      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto p-4 sm:p-5">
        {/* Modul Header & Waktu */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-secondary">
              MODUL{" "}
              {quest.chapterSlug
                .split("-")
                .map((w) => w[0].toUpperCase() + w.slice(1))
                .join(" ")}{" "}
              • {quest.title.split(":")[0].toUpperCase()}
            </span>
            <span className="flex items-center gap-1 font-mono text-xs font-bold text-tertiary">
              <Icon name="task_alt" className="text-[15px]" />
              <span>{quest.instructions.length} langkah</span>
            </span>
          </div>

          <h1 className="font-headline-md text-headline-md font-bold tracking-tight text-on-surface">
            {quest.title}
          </h1>
        </div>

        {/* Skenario Masalah */}
        <div className="flex items-start gap-2.5 rounded-xl border border-surface-container-high/80 bg-surface-container p-3 text-on-surface-variant shadow-tactile-xs">
          <Icon
            name="terminal"
            className="mt-0.5 shrink-0 text-[20px] text-secondary"
          />
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {quest.summary}
          </p>
        </div>

        {/* Tab Navigasi Panduan */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-surface-container p-1 shadow-tactile-xs">
            <button
              type="button"
              onClick={() => setActiveTab("tasks")}
              className={`flex-1 rounded-lg py-1.5 font-sans text-xs font-bold transition-all ${
                activeTab === "tasks"
                  ? "bg-primary text-on-primary shadow-tactile-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Tugas Utama
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("hints")}
              className={`flex-1 rounded-lg py-1.5 font-sans text-xs font-bold transition-all ${
                activeTab === "hints"
                  ? "bg-primary text-on-primary shadow-tactile-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Petunjuk Hint
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tests")}
              className={`flex-1 rounded-lg py-1.5 font-sans text-xs font-bold transition-all ${
                activeTab === "tests"
                  ? "bg-primary text-on-primary shadow-tactile-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Test Cases
            </button>
          </div>

          {/* Tab 1: Tugas Utama */}
          {activeTab === "tasks" && (
            <div className="flex flex-col gap-2.5 rounded-xl border border-surface-container-high/60 bg-surface-container p-3.5 shadow-tactile-xs">
              <div className="flex items-center gap-1.5 font-sans text-xs font-bold text-on-surface">
                <Icon name="checklist" className="text-[17px] text-primary" />
                <span>Langkah Pengerjaan</span>
              </div>

              <ul className="flex flex-col gap-2 font-sans text-xs text-on-surface-variant">
                {quest.instructions.map((instruction, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-[10px] font-bold text-primary">
                      {index + 1}
                    </span>
                    <span>{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tab 2: Petunjuk Hint */}
          {activeTab === "hints" && (
            <div className="flex flex-col gap-2 rounded-xl border border-surface-container-high/60 bg-surface-container p-3.5 shadow-tactile-xs">
              <div className="flex items-center gap-1.5 font-sans text-xs font-bold text-secondary">
                <Icon name="lightbulb" className="text-[17px]" />
                <span>Tips Sintaks Python</span>
              </div>

              <div className="flex flex-col gap-2">
                {quest.hints.map((hint, index) => (
                  <p
                    key={index}
                    className="font-body-md text-body-md text-on-surface-variant"
                  >
                    {hint}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Test Cases */}
          {activeTab === "tests" && (
            <div className="flex flex-col gap-2 rounded-xl border border-surface-container-high/60 bg-surface-container p-3.5 shadow-tactile-xs">
              <div className="flex items-center gap-1.5 font-sans text-xs font-bold text-on-surface">
                <Icon name="verified" className="text-[17px] text-primary" />
                <span>Kriteria Pengujian Otomatis</span>
              </div>

              <div className="flex flex-col gap-2">
                {quest.requiredNodes.map((node, index) => {
                  const explanation = quest.nodeExplanations[node] || "";
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg bg-surface-container-high/80 px-2.5 py-1.5 font-sans text-xs"
                    >
                      <span className="font-mono text-on-surface">
                        {explanation}
                      </span>
                      <span className="rounded bg-primary/20 px-2 py-0.5 font-bold text-primary text-[10px]">
                        Wajib Lulus
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Target Format Keluaran (Output Preview) */}
        {quest.expectedOutputSnippet && (
          <div className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-outline">
              Target Format Keluaran:
            </span>
            <div className="rounded-xl border border-surface-container-high/60 bg-surface-container-lowest p-3 font-mono text-xs leading-relaxed text-tertiary shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
              <pre className="whitespace-pre">
                {quest.expectedOutputSnippet}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Toolbar Aksi Sisi Kiri Bawah */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-surface-container-high/70 bg-surface-container px-4 py-2.5 shadow-md">
        <button
          type="button"
          onClick={onResetCode}
          className="flex items-center gap-1.5 rounded-lg border border-surface-container-high bg-surface-container-high px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-variant hover:text-on-surface active:translate-y-0.5 active:shadow-none"
          title="Reset kode pengerjaan"
        >
          <Icon name="restart_alt" className="text-[15px]" />
          <span>Reset Kode</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRunCode}
            disabled={isExecuting}
            className="flex items-center gap-1.5 rounded-xl border-b-[3px] border-[#d1aa00] bg-secondary px-3.5 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-on-secondary shadow-tactile-xs transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-[1px] disabled:opacity-50"
          >
            <Icon
              name={isExecuting ? "hourglass_top" : "play_arrow"}
              className={`text-[16px] ${isExecuting ? "animate-spin" : ""}`}
            />
            <span>{isExecuting ? "Running..." : "Jalankan (Run)"}</span>
          </button>

          <button
            type="button"
            onClick={onSubmitSolution}
            className="flex items-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary px-3.5 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-on-primary shadow-tactile-xs transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-[1px]"
          >
            <Icon name="task_alt" className="text-[16px]" />
            <span>Kirim Solusi</span>
          </button>
        </div>
      </div>
    </div>
  );
}
