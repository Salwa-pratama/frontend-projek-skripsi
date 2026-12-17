import { Icon } from "@/components/ui/icon";
import type { UIProfile } from "@/modules/gamification/features/profile/types/profile.types";

type ProfileStatsGridProps = {
  profile?: UIProfile | null;
};

/**
 * Grid 5 Kartu Bento Statistik & Metrik Pembelajaran Pengguna.
 * Data dihitung dari profil real (backend).
 * Desain sesuai referensi lofi pixel v2.
 */
export function ProfileStatsGrid({ profile }: ProfileStatsGridProps) {
  const stats = profile
    ? [
        {
          id: "streak",
          label: "Streak Aktif",
          value: `${profile.streak} Hari`,
          subtext:
            profile.streak >= 7
              ? "Luar biasa! 🔥"
              : "Pertahankan ritme harian!",
          icon: "local_fire_department",
          tone: "secondary" as const,
        },
        {
          id: "total-xp",
          label: "Total XP",
          value: profile.xp.toLocaleString("id-ID"),
          subtext: `Level ${profile.level}: ${profile.levelTitle}`,
          icon: "bolt",
          tone: "tertiary" as const,
        },
        {
          id: "coins",
          label: "Python Coins",
          value: profile.coins.toLocaleString("id-ID"),
          subtext: "Tukar di Toko",
          icon: "diamond",
          tone: "primary" as const,
        },
        {
          id: "level",
          label: "Level Saat Ini",
          value: `${profile.level}`,
          subtext: profile.levelTitle,
          icon: "emoji_events",
          tone: "secondary" as const,
        },
        {
          id: "badges",
          label: "Lencana",
          value: `${profile.badges.length}`,
          subtext:
            profile.badges.length > 0 ? "Koleksi terbuka" : "Belum ada lencana",
          icon: "badge",
          tone: "tertiary" as const,
        },
      ]
    : [
        {
          id: "streak",
          label: "Streak Aktif",
          value: "0 Hari",
          subtext: "Mulai koding hari ini!",
          icon: "local_fire_department",
          tone: "secondary" as const,
        },
        {
          id: "total-xp",
          label: "Total XP",
          value: "0",
          subtext: "Level 1: Pemula",
          icon: "bolt",
          tone: "tertiary" as const,
        },
        {
          id: "coins",
          label: "Python Coins",
          value: "0",
          subtext: "Tukar di Toko",
          icon: "diamond",
          tone: "primary" as const,
        },
        {
          id: "level",
          label: "Level Saat Ini",
          value: "1",
          subtext: "Pemula",
          icon: "emoji_events",
          tone: "secondary" as const,
        },
        {
          id: "badges",
          label: "Lencana",
          value: "0",
          subtext: "Belum ada lencana",
          icon: "badge",
          tone: "tertiary" as const,
        },
      ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
      {stats.map((stat, idx) => {
        const isFifthOnLg = idx === 4;
        return (
          <div
            key={stat.id}
            className={`flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-4 shadow-tactile ${
              isFifthOnLg ? "col-span-2 md:col-span-4 lg:col-span-1" : ""
            }`}
          >
            <div
              className={`flex items-center justify-between ${
                stat.tone === "secondary"
                  ? "text-secondary"
                  : stat.tone === "tertiary"
                    ? "text-tertiary"
                    : stat.tone === "primary"
                      ? "text-primary"
                      : "text-on-surface"
              }`}
            >
              <span className="font-sans text-body-sm font-bold uppercase tracking-wider text-on-surface-variant">
                {stat.label}
              </span>
              <Icon
                name={stat.icon}
                filled={stat.tone === "secondary"}
                className="text-[24px]"
              />
            </div>

            <div className="mt-3">
              <span
                className={`font-mono text-headline-lg font-black ${
                  stat.tone === "secondary"
                    ? "text-secondary"
                    : stat.tone === "tertiary"
                      ? "text-tertiary"
                      : stat.tone === "primary"
                        ? "text-primary"
                        : "text-on-surface"
                }`}
              >
                {stat.value}
              </span>
              <p className="mt-0.5 font-sans text-[11px] text-on-surface-variant">
                {stat.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
