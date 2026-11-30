"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { CaseStudyCard, type CaseStudy } from "./case-study-card";

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "kasir-warung",
    title: "Kalkulator Kasir Warung",
    description:
      "Hitung total belanja, diskon otomatis, dan kembalian pelanggan menggunakan variabel dan percabangan.",
    category: "pemula",
    durationMins: 15,
    xpReward: 50,
    badgeName: "Pedagang Kode",
    badgeIcon: "storefront",
    isCompleted: true,
    href: "/home/studi-kasus",
  },
  {
    id: "antrean-klinik",
    title: "Sistem Antrean Klinik",
    description:
      "Kelola daftar tunggu pasien dengan struktur data List dan perulangan while untuk pemanggilan otomatis.",
    category: "pemula",
    durationMins: 20,
    xpReward: 75,
    badgeName: "Arsitek Antrean",
    badgeIcon: "medical_services",
    isCompleted: false,
    href: "/home/studi-kasus",
  },
  {
    id: "analisis-csv",
    title: "Analisis Data Penjualan CSV",
    description:
      "Baca file transaksi harian, temukan produk terlaris, dan hitung rata-rata pendapatan bulanan.",
    category: "menengah",
    durationMins: 30,
    xpReward: 120,
    badgeName: "Detektif Data",
    badgeIcon: "analytics",
    isCompleted: false,
    href: "/home/studi-kasus",
  },
  {
    id: "bot-jadwal",
    title: "Bot Pengingat Jadwal",
    description:
      "Buat skrip otomatisasi menggunakan modul datetime dan dictionary untuk mengirim notifikasi tugas.",
    category: "menengah",
    durationMins: 35,
    xpReward: 150,
    badgeName: "Otomatisator",
    badgeIcon: "schedule",
    isCompleted: false,
    href: "/home/studi-kasus",
  },
  {
    id: "scraper-sederhana",
    title: "Scraper Harga Komoditas",
    description:
      "Ekstraksi harga pangan dari API publik dan format ke laporan Markdown mingguan secara otomatis.",
    category: "lanjutan",
    durationMins: 45,
    xpReward: 200,
    badgeName: "Penambang Web",
    badgeIcon: "travel_explore",
    isCompleted: false,
    href: "/home/studi-kasus",
  },
  {
    id: "game-tebak-angka",
    title: "Mini-Game Tebak Angka AI",
    description:
      "Buat algoritma binary search sederhana untuk menebak angka rahasia komputer dalam langkah minimum.",
    category: "pemula",
    durationMins: 20,
    xpReward: 60,
    badgeName: "Penebak Jitu",
    badgeIcon: "smart_toy",
    isCompleted: false,
    href: "/home/studi-kasus",
  },
];

type FilterType = "semua" | "pemula" | "menengah" | "lanjutan";

/**
 * Tampilan konten modular untuk Tab Misi & Studi Kasus.
 */
export function MisiView() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("semua");

  const filteredStudies =
    activeFilter === "semua"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === activeFilter);

  const completedCount = CASE_STUDIES.filter((s) => s.isCompleted).length;

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
      {/* Header Section */}
      <section className="flex flex-col gap-space-md md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm font-sans text-xs">
            <span className="font-sans text-label-badge font-bold uppercase tracking-widest text-tertiary">
              MODUL PRAKTIK
            </span>
            <span className="text-outline">•</span>
            <span className="font-mono font-bold text-on-surface-variant">
              PYTHON 3.12
            </span>
          </div>

          <h1 className="font-sans text-headline-lg font-extrabold tracking-tight text-on-surface">
            Latihan Studi Kasus
          </h1>
          <p className="max-w-2xl font-sans text-body-lg text-on-surface-variant">
            Pecahkan masalah nyata dengan Python dan kumpulkan badge eksklusif.
          </p>
        </div>

        {/* Kartu Ringkasan Progres Lencana */}
        <div className="flex items-center gap-space-md self-start rounded-2xl border border-surface-container-high bg-surface-container p-space-md shadow-tactile-sm md:self-auto">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-container/20 text-secondary shadow-tactile-xs">
            <Icon
              name="emoji_events"
              filled
              className="text-[28px] text-secondary"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-label-counter text-secondary">
              {completedCount} / {CASE_STUDIES.length}
            </span>
            <span className="font-sans text-body-sm text-on-surface-variant">
              Badge Terkumpul
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar Kategori Kesulitan */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "semua", label: "Semua" },
            { id: "pemula", label: "Pemula" },
            { id: "menengah", label: "Menengah" },
            { id: "lanjutan", label: "Lanjutan" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveFilter(tab.id)}
            className={`rounded-full px-space-md py-1.5 font-sans text-label-badge font-bold uppercase tracking-wider transition-all active:translate-y-0.5 active:shadow-none ${
              activeFilter === tab.id
                ? "border-b-[3px] border-[#00285c] bg-primary-container text-on-primary-container shadow-tactile-sm"
                : "border border-surface-container-high bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface shadow-tactile-xs"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid Kartu Studi Kasus */}
      <section
        aria-label="Daftar Kartu Studi Kasus"
        className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredStudies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </section>
    </div>
  );
}
