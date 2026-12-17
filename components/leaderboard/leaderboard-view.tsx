"use client";

import { useState, useMemo } from "react";
import { Icon } from "@/components/ui/icon";
import { LeagueIntroCards } from "./league-intro-cards";
import { PodiumSection } from "./podium-section";
import { RankingsTable } from "./rankings-table";
import { MotivationCtaCard } from "./motivation-cta-card";
import { useLeaderboard } from "@/modules/gamification/features/leaderboard/hooks/queries/useLeaderboard";

type LeagueTabId = "emas" | "perak" | "perunggu" | "semua";

const LEAGUE_TABS: { id: LeagueTabId; label: string; icon: string }[] = [
  { id: "emas", label: "LIGA EMAS (AKTIF)", icon: "workspace_premium" },
  { id: "perak", label: "LIGA PERAK", icon: "shield" },
  { id: "perunggu", label: "LIGA PERUNGGU", icon: "military_tech" },
  { id: "semua", label: "SEMUA WAKTU", icon: "all_inclusive" },
];

/** Backend mengirim inisial (mis. "EG"), bukan URL; hanya pakai URL bila benar-benar URL. */
function avatarUrlOrUndefined(avatar?: string): string | undefined {
  if (!avatar) return undefined;
  return /^(https?:\/\/|data:image\/|\/)/.test(avatar) ? avatar : undefined;
}

/**
 * Tampilan konten modular untuk Tab Papan Skor / Leaderboard.
 * Data datang dari backend via useLeaderboard hook.
 */
export function LeaderboardView() {
  const [activeTab, setActiveTab] = useState<LeagueTabId>("emas");
  const { data, isLoading, error } = useLeaderboard(true);

  // Transform backend data to UI format
  const leaderboard = useMemo(() => {
    if (!data?.leaderboard) return [];
    return data.leaderboard;
  }, [data?.leaderboard]);

  // Find current user (assuming first entry with isUser or matching NPM)
  const userEntry = leaderboard.find((e) => e.isUser) ?? leaderboard[0];

  // Split into zones
  const promotionEntries = leaderboard.filter((e) => e.zone === "promotion");
  const safeEntries = leaderboard.filter((e) => e.zone === "safe");
  const demotionEntries = leaderboard.filter((e) => e.zone === "demotion");

  // Top 3 for podium
  const topWinners = useMemo(() => {
    const top3 = leaderboard.slice(0, 3);
    const winner = (
      entry: (typeof top3)[number] | undefined,
      rank: 1 | 2 | 3,
    ) =>
      entry
        ? {
            rank,
            name: entry.name,
            subtitle:
              entry.subtitle ?? `Level ${entry.level}: ${entry.level_title}`,
            xp: entry.focus_xp,
            streak: entry.daily_streak,
            avatarUrl: avatarUrlOrUndefined(entry.avatar),
            avatarInitials: entry.avatarInitials,
          }
        : null;
    return {
      first: winner(top3[0], 1),
      second: winner(top3[1], 2),
      third: winner(top3[2], 3),
    };
  }, [leaderboard]);

  if (isLoading) {
    return (
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
        <div className="flex h-40 items-center justify-center rounded-2xl border border-surface-container-high/60 bg-surface-container-low/40 animate-pulse">
          <span className="font-mono text-body-md text-on-surface-variant">
            Memuat papan skor...
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4 animate-pulse">
          <div className="h-32 rounded-xl border border-surface-container-high/60 bg-surface-container-low/40" />
          <div className="h-32 rounded-xl border border-surface-container-high/60 bg-surface-container-low/40" />
          <div className="h-32 rounded-xl border border-surface-container-high/60 bg-surface-container-low/40" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
        <div className="flex h-40 items-center justify-center rounded-2xl border border-error/30 bg-surface-container-low/40">
          <div className="text-center text-error">
            <p className="font-sans text-body-lg font-bold">
              Gagal memuat papan skor
            </p>
            <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
              Silakan refresh halaman atau coba lagi nanti.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-16">
      {/* SECTION 1: Hero Banner & Kartu Telemetri Pengguna */}
      <LeagueIntroCards
        divisionName="Divisi Emas"
        nextDivisionName="Divisi Obsidian"
        weekNumber={8}
        countdownText="2 Hari 14 Jam 28 Menit"
        userRank={userEntry?.rank ?? 1}
        totalParticipants={leaderboard.length}
        weeklyXp={userEntry?.focus_xp ?? 0}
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
                  ? "border-b-[3px] border-secondary bg-secondary-container text-on-secondary-container shadow-tactile-sm"
                  : "border border-surface-container-high bg-surface-container text-on-surface-variant hover:bg-surface-bright hover:text-on-surface shadow-tactile-xs"
              }`}
            >
              <Icon
                name={tab.icon}
                className={`text-[18px] ${
                  isActive ? "text-on-secondary-container" : "text-outline"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* SECTION 3: Podium Gamified Top 3 */}
      <PodiumSection
        topWinners={
          topWinners.first && topWinners.second && topWinners.third
            ? {
                first: topWinners.first,
                second: topWinners.second,
                third: topWinners.third,
              }
            : undefined
        }
      />

      {/* SECTION 4: Tabel Peringkat Lengkap dengan Zona Promosi & Degradasi */}
      <RankingsTable
        promotionEntries={promotionEntries}
        safeEntries={safeEntries}
        demotionEntries={demotionEntries}
      />

      {/* SECTION 5: Kartu Motivasi CTA */}
      <MotivationCtaCard targetHref="/home/misi" />
    </div>
  );
}
