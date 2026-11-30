"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { LeagueIntroCards } from "./league-intro-cards";
import { PodiumSection } from "./podium-section";
import { RankingsTable, defaultLeaderboardData } from "./rankings-table";
import { MotivationCtaCard } from "./motivation-cta-card";

type LeagueTabId = "emas" | "perak" | "perunggu" | "semua";

const LEAGUE_TABS: { id: LeagueTabId; label: string; icon: string }[] = [
  { id: "emas", label: "LIGA EMAS (AKTIF)", icon: "workspace_premium" },
  { id: "perak", label: "LIGA PERAK", icon: "shield" },
  { id: "perunggu", label: "LIGA PERUNGGU", icon: "military_tech" },
  { id: "semua", label: "SEMUA WAKTU", icon: "all_inclusive" },
];

/**
 * Tampilan konten modular untuk Tab Papan Skor / Leaderboard.
 */
export function LeaderboardView() {
  const [activeTab, setActiveTab] = useState<LeagueTabId>("emas");

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
      {/* SECTION 1: Hero Banner & Kartu Telemetri Pengguna */}
      <LeagueIntroCards
        divisionName="Divisi Emas"
        nextDivisionName="Divisi Obsidian"
        weekNumber={8}
        countdownText="2 Hari 14 Jam 28 Menit"
        userRank={4}
        totalParticipants={30}
        weeklyXp={640}
        xpToday={85}
        safeBufferXp={60}
      />

      {/* SECTION 2: Navigasi Tab Divisi Liga */}
      <section
        aria-label="Pilihan Divisi Liga"
        className="flex items-center gap-space-xs overflow-x-auto pb-1 sm:gap-space-sm"
      >
        {LEAGUE_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-space-md py-2 font-sans text-body-sm font-bold uppercase tracking-wider transition-all active:translate-y-0.5 ${
                isActive
                  ? "border-b-[3px] border-[#d1aa00] bg-secondary text-on-secondary shadow-tactile-sm"
                  : "border border-surface-container-high bg-surface-container text-on-surface-variant hover:bg-surface-bright hover:text-on-surface shadow-tactile-xs"
              }`}
            >
              <Icon
                name={tab.icon}
                className={`text-[18px] ${
                  isActive ? "text-on-secondary" : "text-outline"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* SECTION 3: Podium Gamified Top 3 */}
      <PodiumSection />

      {/* SECTION 4: Tabel Peringkat Lengkap dengan Zona Promosi & Degradasi */}
      <RankingsTable
        promotionEntries={defaultLeaderboardData.promotionEntries}
        safeEntries={defaultLeaderboardData.safeEntries}
        demotionEntries={defaultLeaderboardData.demotionEntries}
      />

      {/* SECTION 5: Kartu Motivasi CTA */}
      <MotivationCtaCard targetHref="/home/misi" />
    </div>
  );
}
