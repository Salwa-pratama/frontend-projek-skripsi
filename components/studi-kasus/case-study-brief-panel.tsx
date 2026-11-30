"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";

type TabId = "tasks" | "hints" | "tests";

type CaseStudyBriefPanelProps = {
  onResetCode: () => void;
  onRunCode: () => void;
  onSubmitSolution: () => void;
  isExecuting?: boolean;
};

/**
 * Panel Kiri: Brief Studi Kasus, Skenario Warung Bu Sri,
 * Panduan Tab (Tugas Utama, Hint, Test Cases), Preview Struk Kasir,
 * serta Toolbar Eksekusi & Kirim Solusi.
 */
export function CaseStudyBriefPanel({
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
              MODUL 03 • PERCABANGAN LOGIKA
            </span>
            <span className="flex items-center gap-1 font-mono text-xs font-bold text-tertiary">
              <Icon name="timer" className="text-[15px]" />
              <span>15 Menit</span>
            </span>
          </div>

          <h1 className="font-sans text-headline-md font-extrabold tracking-tight text-on-surface">
            Kalkulator Kasir Warung Pintar
          </h1>
        </div>

        {/* Skenario Masalah (Warung Bu Sri) */}
        <div className="flex items-start gap-2.5 rounded-xl border border-surface-container-high/80 bg-surface-container p-3 text-on-surface-variant shadow-tactile-xs">
          <Icon
            name="storefront"
            className="mt-0.5 shrink-0 text-[20px] text-secondary"
          />
          <p className="font-sans text-xs leading-relaxed text-on-surface-variant">
            <strong className="text-on-surface">Warung Bu Sri</strong>{" "}
            membutuhkan skrip otomatis untuk menghitung total belanja pembeli.
            Jika total belanja mencapai{" "}
            <span className="font-mono font-bold text-secondary">
              Rp 50.000
            </span>{" "}
            atau lebih, pembeli berhak menerima{" "}
            <span className="font-mono font-bold text-tertiary">
              diskon 10%
            </span>
            . Program juga harus mencetak struk belanja rapi beserta uang
            kembalian pembeli.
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
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-[10px] font-bold text-primary">
                    1
                  </span>
                  <span>
                    Definisikan variabel integer{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-tertiary">
                      total_belanja
                    </code>{" "}
                    dan{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-tertiary">
                      uang_bayar
                    </code>{" "}
                    sesuai pesanan kasir.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-[10px] font-bold text-primary">
                    2
                  </span>
                  <span>
                    Gunakan percabangan logika{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-secondary">
                      if total_belanja &gt;= 50000:
                    </code>{" "}
                    untuk mengkalkulasi potongan diskon{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-on-surface">
                      0.10 * total_belanja
                    </code>
                    , sebaliknya jika tidak mencapai set diskon menjadi 0.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-[10px] font-bold text-primary">
                    3
                  </span>
                  <span>
                    Hitung{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-on-surface">
                      total_akhir = total_belanja - diskon
                    </code>{" "}
                    dan sisa uang kembalian{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-on-surface">
                      uang_kembalian = uang_bayar - total_akhir
                    </code>
                    .
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-[10px] font-bold text-primary">
                    4
                  </span>
                  <span>
                    Cetak ringkasan struk menggunakan fungsi{" "}
                    <code className="rounded bg-surface-container-high px-1 py-0.5 font-mono text-[11px] text-primary">
                      print()
                    </code>{" "}
                    atau f-string Python yang rapi.
                  </span>
                </li>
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

              <p className="font-sans text-xs text-on-surface-variant">
                Gunakan f-string untuk menyisipkan nilai variabel dan memformat
                ribuan rupiah secara otomatis:
              </p>

              <div className="rounded-lg bg-surface-container-lowest p-2.5 font-mono text-xs text-on-surface">
                <span className="text-tertiary">print</span>(
                <span className="text-secondary">
                  f&quot;Kembalian: Rp &#123;uang_kembalian:,&#125;&quot;
                </span>
                )
              </div>

              <p className="font-sans text-[11px] text-outline">
                Catatan: Pastikan indentasi blok{" "}
                <code className="text-tertiary">if</code> dan{" "}
                <code className="text-tertiary">else</code> menggunakan 4 spasi
                standar PEP 8.
              </p>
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
                <div className="flex items-center justify-between rounded-lg bg-surface-container-high/80 px-2.5 py-1.5 font-sans text-xs">
                  <span className="font-mono text-on-surface">
                    Kasus #1: Belanja Rp 75.000 (Diskon 10%)
                  </span>
                  <span className="rounded bg-primary/20 px-2 py-0.5 font-bold text-primary text-[10px]">
                    Wajib Lulus
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-surface-container-high/80 px-2.5 py-1.5 font-sans text-xs">
                  <span className="font-mono text-on-surface">
                    Kasus #2: Belanja Rp 30.000 (Tanpa Diskon)
                  </span>
                  <span className="rounded bg-primary/20 px-2 py-0.5 font-bold text-primary text-[10px]">
                    Wajib Lulus
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-surface-container-high/80 px-2.5 py-1.5 font-sans text-xs">
                  <span className="font-mono text-on-surface">
                    Kasus #3: Uang bayar pas (Kembalian = 0)
                  </span>
                  <span className="rounded bg-secondary/20 px-2 py-0.5 font-bold text-secondary text-[10px]">
                    Bonus Edge Case
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Target Format Keluaran (Struk Kasir Preview) */}
        <div className="flex flex-col gap-1.5">
          <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-outline">
            Target Format Keluaran (Struk Kasir):
          </span>
          <div className="rounded-xl border border-surface-container-high/60 bg-surface-container-lowest p-3 font-mono text-xs leading-relaxed text-tertiary shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
            <pre className="whitespace-pre">
              {`Total Belanja : Rp 75.000
Diskon Didapat: Rp 7.500 (10%)
Total Bayar   : Rp 67.500
Uang Diterima : Rp 100.000
Kembalian     : Rp 32.500`}
            </pre>
          </div>
        </div>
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
