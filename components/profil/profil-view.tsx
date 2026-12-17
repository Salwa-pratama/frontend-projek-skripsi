"use client";

import { useProfile } from "@/modules/gamification/features/profile/hooks/queries/useProfile";
import { ProfileHeroCard } from "./profile-hero-card";
import { ProfileStatsGrid } from "./profile-stats-grid";
import { CodingActivityHeatmap } from "./coding-activity-heatmap";
import { EquippedInventoryCard } from "./equipped-inventory-card";
import { PeersCard } from "./peers-card";
import { AchievementsCard } from "./achievements-card";
import { DailyRewardCard } from "./daily-reward-card";

/**
 * Tampilan konten modular untuk Tab Profil Pengguna.
 * Menggunakan data real dari backend via useProfile hook.
 */
export function ProfilView() {
  const { data: profile, isLoading, error } = useProfile();

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-[1500px] space-y-8 pb-16">
        <div className="flex h-64 items-center justify-center rounded-3xl border border-surface-container-high/60 bg-surface-container-low/40">
          <div className="flex items-center gap-3 text-on-surface-variant font-mono text-sm animate-pulse">
            <span>Memuat profil...</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-4 shadow-tactile animate-pulse"
            >
              <div className="h-4 w-3/4 bg-surface-container-high/50 rounded" />
              <div className="mt-3 h-8 w-1/2 bg-surface-container-high/50 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-[1500px] space-y-8 pb-16">
        <div className="flex h-64 items-center justify-center rounded-3xl border border-error/30 bg-surface-container-low/40">
          <div className="text-center text-error">
            <p className="font-sans text-body-lg font-bold">
              Gagal memuat profil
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
    <div className="mx-auto w-full max-w-[1500px] space-y-8 pb-16">
      {/* Top Identity Hero Card */}
      <ProfileHeroCard profile={profile ?? null} />

      {/* Bento Stats Matrix */}
      <ProfileStatsGrid profile={profile ?? null} />

      {/* Daily Reward Card */}
      <DailyRewardCard />

      {/* Main Split Columns: Heatmap & Active Inventory vs Achievements */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column (7 cols): Heatmap, Inventory, Peers */}
        <div className="space-y-6 lg:col-span-7">
          <CodingActivityHeatmap />
          <EquippedInventoryCard />
          <PeersCard />
        </div>

        {/* Right Column (5 cols): Achievements & Badges */}
        <div className="space-y-6 lg:col-span-5">
          <AchievementsCard />
        </div>
      </div>
    </div>
  );
}
