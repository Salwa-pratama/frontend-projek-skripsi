import { Icon } from "@/components/ui/icon";
import type { LeaderboardEntry } from "./types";

type RankingsTableProps = {
  promotionEntries: LeaderboardEntry[];
  safeEntries: LeaderboardEntry[];
  demotionEntries: LeaderboardEntry[];
};

export const defaultLeaderboardData: {
  promotionEntries: LeaderboardEntry[];
  safeEntries: LeaderboardEntry[];
  demotionEntries: LeaderboardEntry[];
} = {
  promotionEntries: [
    {
      rank: 4,
      name: "Kamu (Penjelajah)",
      subtitle: "Unit 1: Sintaks Dasar & Variabel",
      xp: 640,
      streak: 5,
      isUser: true,
      trend: "up",
      zone: "promotion",
    },
    {
      rank: 5,
      name: "Dimas_Array",
      subtitle: "Selesai 18 Pelajaran",
      tag: "Pandas Dev",
      xp: 590,
      avatarInitials: "DA",
      trend: "up",
      zone: "promotion",
    },
    {
      rank: 6,
      name: "Kartika_Loop",
      subtitle: "Unit 2: Struktur Data",
      streak: 9,
      xp: 545,
      avatarInitials: "KL",
      avatarBg: "bg-secondary-container/40 text-secondary",
      trend: "same",
      zone: "promotion",
    },
    {
      rank: 7,
      name: "Fajar_Async",
      subtitle: "Selesai 15 Pelajaran",
      tag: "FastAPI Novice",
      xp: 510,
      avatarInitials: "FA",
      trend: "up",
      zone: "promotion",
    },
    {
      rank: 8,
      name: "Nadia_OOP",
      subtitle: "Unit 1: Sintaks Dasar",
      tag: "Py3.12",
      xp: 480,
      avatarInitials: "NO",
      avatarBg: "bg-surface-container-highest text-primary",
      trend: "down",
      zone: "promotion",
    },
    {
      rank: 9,
      name: "Hendro_Pythonista",
      subtitle: "Selesai 12 Pelajaran",
      xp: 450,
      avatarInitials: "HP",
      trend: "same",
      zone: "promotion",
    },
    {
      rank: 10,
      name: "Gilang_Script",
      subtitle: "Unit 1: Sintaks Dasar",
      tag: "Batas Lolos",
      xp: 430,
      avatarInitials: "GS",
      avatarBg: "bg-surface-container-highest text-secondary",
      trend: "up",
      zone: "promotion",
    },
  ],
  safeEntries: [
    {
      rank: 11,
      name: "Taufiq_Byte",
      subtitle: "-10 XP menuju zona promosi",
      xp: 420,
      avatarInitials: "TB",
      trend: "down",
      zone: "safe",
    },
    {
      rank: 12,
      name: "Mega_Lambda",
      subtitle: "Selesai 10 Pelajaran",
      xp: 395,
      avatarInitials: "ML",
      trend: "same",
      zone: "safe",
    },
    {
      rank: 13,
      name: "Rafi_Kernel",
      subtitle: "Streak 3",
      xp: 360,
      avatarInitials: "RK",
      trend: "up",
      zone: "safe",
    },
  ],
  demotionEntries: [
    {
      rank: 28,
      name: "Zulfi_Zero",
      subtitle: "Tidak aktif 3 hari",
      xp: 85,
      avatarInitials: "ZZ",
      avatarBg: "bg-surface-container-high text-error",
      trend: "down",
      zone: "demotion",
    },
  ],
};

/**
 * Tabel Peringkat Lengkap dengan Zona Promosi, Batas Cutoff, Zona Bertahan, dan Zona Degradasi.
 */
export function RankingsTable({
  promotionEntries = defaultLeaderboardData.promotionEntries,
  safeEntries = defaultLeaderboardData.safeEntries,
  demotionEntries = defaultLeaderboardData.demotionEntries,
}: RankingsTableProps) {
  function renderTrendIcon(trend?: "up" | "down" | "same") {
    if (trend === "up") {
      return (
        <Icon name="arrow_drop_up" className="text-[14px] text-tertiary" />
      );
    }
    if (trend === "down") {
      return <Icon name="arrow_drop_down" className="text-[14px] text-error" />;
    }
    return <Icon name="remove" className="text-[14px] text-outline" />;
  }

  return (
    <section className="flex flex-col space-y-3">
      {/* 1. Header Zona Promosi */}
      <div className="flex items-center justify-between px-space-sm pt-2">
        <div className="flex items-center gap-2">
          <Icon name="arrow_upward" className="text-[20px] text-tertiary" />
          <span className="font-sans text-body-sm font-black uppercase tracking-wider text-tertiary">
            ZONA PROMOSI (TOP 10 • MENUJU OBSIDIAN)
          </span>
        </div>
        <span className="font-sans text-[12px] text-on-surface-variant">
          Top 33% Peserta
        </span>
      </div>

      {/* Baris Peringkat Zona Promosi */}
      <div className="flex flex-col gap-2.5">
        {promotionEntries.map((entry) => {
          if (entry.isUser) {
            return (
              <div
                key={entry.rank}
                className="relative flex w-full items-center justify-between gap-space-sm overflow-hidden rounded-2xl border-2 border-primary/60 bg-surface-container-high p-space-md shadow-tactile-md"
              >
                {/* Highlight Glow Accent */}
                <div className="absolute inset-y-0 left-0 w-2 bg-primary" />

                <div className="flex min-w-0 items-center gap-space-sm pl-1 sm:gap-space-md">
                  {/* Nomor Rank */}
                  <div className="flex w-8 shrink-0 flex-col items-center justify-center text-center">
                    <span className="font-sans text-headline-md font-black text-primary">
                      {entry.rank}
                    </span>
                    {renderTrendIcon(entry.trend)}
                  </div>

                  {/* Avatar User */}
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary shadow-tactile-xs">
                    <Icon
                      name="person"
                      filled
                      className="text-[24px] text-on-primary"
                    />
                    <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-tertiary font-bold text-[10px] text-on-tertiary">
                      ✓
                    </span>
                  </div>

                  {/* Info User */}
                  <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate font-sans text-body-lg font-black text-on-surface">
                        {entry.name}
                      </span>
                      <span className="rounded bg-primary px-2 py-0.5 font-sans text-[10px] font-black uppercase text-on-primary">
                        KAMU
                      </span>
                      {entry.streak && (
                        <span className="flex items-center gap-1 rounded bg-surface-container-lowest px-1.5 py-0.2 font-mono text-[11px] text-secondary">
                          <Icon
                            name="local_fire_department"
                            filled
                            className="text-[13px]"
                          />
                          <span>{entry.streak}</span>
                        </span>
                      )}
                    </div>
                    <span className="truncate font-sans text-[12px] text-tertiary">
                      {entry.subtitle}
                    </span>
                  </div>
                </div>

                {/* Counter XP */}
                <div className="flex shrink-0 items-center gap-space-sm">
                  <div className="flex flex-col items-end">
                    <span className="font-mono text-headline-md font-black text-secondary">
                      {entry.xp}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase text-on-surface-variant">
                      XP
                    </span>
                  </div>

                  <div className="hidden h-9 w-9 items-center justify-center rounded-xl bg-surface-bright text-tertiary shadow-tactile-xs sm:flex">
                    <Icon name="chevron_right" className="text-[18px]" />
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={entry.rank}
              className="flex w-full items-center justify-between gap-space-sm rounded-2xl border border-surface-container-high/60 bg-surface-container p-space-md shadow-tactile-xs transition-all hover:bg-surface-container-high/60"
            >
              <div className="flex min-w-0 items-center gap-space-sm sm:gap-space-md">
                <div className="flex w-8 shrink-0 flex-col items-center justify-center text-center">
                  <span
                    className={`font-sans text-body-lg font-bold ${
                      entry.rank === 10 ? "text-tertiary" : "text-on-surface"
                    }`}
                  >
                    {entry.rank}
                  </span>
                  {renderTrendIcon(entry.trend)}
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold shadow-tactile-xs ${
                    entry.avatarBg ??
                    "bg-surface-container-highest text-tertiary"
                  }`}
                >
                  {entry.avatarInitials}
                </div>

                <div className="flex min-w-0 flex-col">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-sans text-body-md font-bold text-on-surface">
                      {entry.name}
                    </span>
                    {entry.tag && (
                      <span className="rounded bg-surface-container-high px-1.5 py-0.5 font-mono text-[10px] text-outline">
                        {entry.tag}
                      </span>
                    )}
                    {entry.streak && (
                      <span className="rounded bg-surface-container-high px-1 font-mono text-[10px] text-secondary">
                        Streak {entry.streak}
                      </span>
                    )}
                  </div>
                  <span className="font-sans text-[11px] text-on-surface-variant">
                    {entry.subtitle}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end">
                <span className="font-mono text-body-lg font-bold text-on-surface">
                  {entry.xp}
                </span>
                <span className="font-mono text-[10px] font-bold text-outline">
                  XP
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Garis Batas Promosi Cutoff Line */}
      <div className="relative my-2 flex items-center justify-center py-4">
        <div className="h-1 w-full rounded-full bg-surface-container-highest" />
        <div className="absolute flex items-center gap-2 rounded-full border border-surface-container-high bg-surface-container-highest px-4 py-1.5 font-sans text-body-sm font-bold text-on-surface shadow-tactile-xs">
          <Icon name="lock_open" className="text-[16px] text-tertiary" />
          <span>GARIS BATAS PROMOSI (Top 10 Lanjut ke Obsidian)</span>
        </div>
      </div>

      {/* 3. Header Zona Bertahan */}
      <div className="flex items-center justify-between px-space-sm">
        <span className="font-sans text-body-sm uppercase tracking-wider text-on-surface-variant">
          ZONA BERTAHAN (PERINGKAT 11 – 25)
        </span>
        <span className="font-sans text-[12px] text-outline">
          Tetap di Divisi Emas
        </span>
      </div>

      {/* Baris Peringkat Zona Bertahan */}
      <div className="flex flex-col gap-2.5">
        {safeEntries.map((entry) => (
          <div
            key={entry.rank}
            className="flex w-full items-center justify-between gap-space-sm rounded-2xl border border-surface-container-high/40 bg-surface-container-low/80 p-space-md opacity-90 shadow-tactile-xs transition-all hover:opacity-100"
          >
            <div className="flex min-w-0 items-center gap-space-sm sm:gap-space-md">
              <div className="flex w-8 shrink-0 flex-col items-center justify-center text-center">
                <span className="font-sans text-body-md font-bold text-outline">
                  {entry.rank}
                </span>
                {renderTrendIcon(entry.trend)}
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-bold text-on-surface-variant shadow-tactile-xs">
                {entry.avatarInitials}
              </div>

              <div className="flex min-w-0 flex-col">
                <span className="truncate font-sans text-body-md font-bold text-on-surface">
                  {entry.name}
                </span>
                <span className="font-sans text-[11px] text-outline">
                  {entry.subtitle}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end">
              <span className="font-mono text-body-md font-bold text-on-surface-variant">
                {entry.xp}
              </span>
              <span className="font-mono text-[10px] font-bold text-outline">
                XP
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Zona Degradasi */}
      <div className="flex flex-col space-y-2 pt-4">
        <div className="flex items-center justify-between px-space-sm">
          <div className="flex items-center gap-1.5 text-error">
            <Icon name="warning" className="text-[18px]" />
            <span className="font-sans text-body-sm font-bold uppercase tracking-wider">
              ZONA DEGRADASI (3 TERBAWAH • TURUN KE PERAK)
            </span>
          </div>
          <span className="font-sans text-[11px] text-error">
            Rawan Turun Kasta
          </span>
        </div>

        {demotionEntries.map((entry) => (
          <div
            key={entry.rank}
            className="flex w-full items-center justify-between gap-space-sm rounded-2xl border border-error/30 bg-surface-container-lowest p-space-md shadow-[0_2px_0_0_#690005]"
          >
            <div className="flex min-w-0 items-center gap-space-sm sm:gap-space-md">
              <div className="flex w-8 shrink-0 flex-col items-center justify-center text-center">
                <span className="font-sans text-body-md font-bold text-error">
                  {entry.rank}
                </span>
                <Icon name="south" className="text-[14px] text-error" />
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-bold text-error shadow-tactile-xs">
                {entry.avatarInitials}
              </div>

              <div className="flex min-w-0 flex-col">
                <span className="truncate font-sans text-body-md font-bold text-on-surface">
                  {entry.name}
                </span>
                <span className="font-sans text-[11px] font-semibold text-error">
                  {entry.subtitle}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end">
              <span className="font-mono text-body-md font-bold text-error">
                {entry.xp}
              </span>
              <span className="font-mono text-[10px] font-bold text-outline">
                XP
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
