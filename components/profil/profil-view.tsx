import {
  ProfileHeroCard,
  ProfileStatsGrid,
  CodingActivityHeatmap,
  EquippedInventoryCard,
  PeersCard,
  AchievementsCard,
} from "@/components/profil";

/**
 * Tampilan konten modular untuk Tab Profil Pengguna.
 */
export function ProfilView() {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-8 pb-16">
      {/* Top Identity Hero Card */}
      <ProfileHeroCard />

      {/* Bento Stats Matrix */}
      <ProfileStatsGrid />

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
