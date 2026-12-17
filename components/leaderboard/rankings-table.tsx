import { Icon } from "@/components/ui/icon";
import type { UILeaderboardEntry } from "@/modules/gamification/features/leaderboard/types/leaderboard.types";

type RankingsTableProps = {
  promotionEntries: UILeaderboardEntry[];
  safeEntries: UILeaderboardEntry[];
  demotionEntries: UILeaderboardEntry[];
};

export const defaultLeaderboardData: {
  promotionEntries: UILeaderboardEntry[];
  safeEntries: UILeaderboardEntry[];
  demotionEntries: UILeaderboardEntry[];
} = {
  promotionEntries: [],
  safeEntries: [],
  demotionEntries: [],
};

/**
 * Tabel Peringkat Lengkap dengan Zona Promosi, Batas Cutoff, Zona Bertahan, dan Zona Degradasi.
 * Desain sesuai referensi lofi pixel v2.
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

  function getAvatarBg(entry: UILeaderboardEntry): string {
    if (entry.avatarBg) return entry.avatarBg;
    if (entry.zone === "promotion") return "bg-tertiary/20 text-tertiary";
    if (entry.zone === "demotion") return "bg-error/20 text-error";
    return "bg-surface-container-highest text-tertiary";
  }

  return (
    <section className="flex flex-col space-y-3">
      {/* 1. Header Zona Promosi */}
      <div className="flex items-center justify-between px-space-sm pt-2">
        <div className="flex items-center gap-2">
          <Icon name="arrow_upward" className="text-[20px] text-tertiary" />
          <span className="font-sans text-body-sm font-black uppercase tracking-wider text-tertiary">
            ZONA PROMOSI (TOP 33% • MENUJU DIVISI ATAS)
          </span>
        </div>
        <span className="font-sans text-[12px] text-on-surface-variant">
          Top 33% Peserta
        </span>
      </div>

      {/* Baris Peringkat Zona Promosi */}
      <div className="flex flex-col gap-2.5">
        {promotionEntries.length > 0 ? (
          promotionEntries.map((entry) => {
            const isUser = entry.isUser ?? false;
            return (
              <div
                key={entry.rank}
                className={`flex w-full items-center justify-between gap-space-sm rounded-2xl p-space-md shadow-tactile-xs transition-all hover:bg-surface-container-high/60 ${
                  isUser
                    ? "border-2 border-primary/60 bg-surface-container-high"
                    : "border border-surface-container-high/60 bg-surface-container"
                }`}
              >
                {isUser && (
                  <div className="absolute inset-y-0 left-0 w-2 bg-primary rounded-l-2xl" />
                )}

                <div className="flex min-w-0 items-center gap-space-sm sm:gap-space-md relative z-10">
                  {/* Nomor Rank */}
                  <div className="flex w-8 shrink-0 flex-col items-center justify-center text-center">
                    <span
                      className={`font-sans text-headline-md font-black ${
                        isUser
                          ? "text-primary"
                          : entry.rank === 10
                            ? "text-tertiary"
                            : "text-on-surface"
                      }`}
                    >
                      {entry.rank}
                    </span>
                    {renderTrendIcon(entry.trend)}
                  </div>

                  {/* Avatar User */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold shadow-tactile-xs ${
                      isUser ? "bg-primary text-on-primary" : getAvatarBg(entry)
                    }`}
                  >
                    {entry.avatarUrl ? (
                      <img
                        src={entry.avatarUrl}
                        alt={entry.name}
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      entry.avatarInitials
                    )}
                    {isUser && (
                      <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-tertiary font-bold text-[10px] text-on-tertiary">
                        ✓
                      </span>
                    )}
                  </div>

                  {/* Info User */}
                  <div className="flex min-w-0 flex-col">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate font-sans text-body-lg font-bold text-on-surface">
                        {entry.name}
                      </span>
                      {isUser && (
                        <span className="rounded bg-primary px-2 py-0.5 font-sans text-[10px] font-black uppercase text-on-primary">
                          KAMU
                        </span>
                      )}
                      {entry.tag && (
                        <span className="rounded bg-surface-container-high px-1.5 py-0.5 font-mono text-[10px] text-outline">
                          {entry.tag}
                        </span>
                      )}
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
                      {entry.subtitle ??
                        `Level ${entry.level}: ${entry.level_title}`}
                    </span>
                  </div>
                </div>

                {/* Counter XP */}
                <div className="flex shrink-0 items-center gap-space-sm">
                  <div className="flex flex-col items-end">
                    <span className="font-mono text-headline-md font-bold text-on-surface">
                      {entry.focus_xp.toLocaleString("id-ID")}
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
          })
        ) : (
          <div className="text-center py-8 text-on-surface-variant">
            Tidak ada data untuk zona ini
          </div>
        )}
      </div>

      {/* 2. Garis Batas Promosi Cutoff Line */}
      <div className="relative my-2 flex items-center justify-center py-4">
        <div className="h-1 w-full rounded-full bg-surface-container-highest" />
        <div className="absolute flex items-center gap-2 rounded-full border border-surface-container-high bg-surface-container-highest px-4 py-1.5 font-sans text-body-sm font-bold text-on-surface shadow-tactile-xs">
          <Icon name="lock_open" className="text-[16px] text-tertiary" />
          <span>GARIS BATAS PROMOSI (Top 33% Lanjut ke Divisi Atas)</span>
        </div>
      </div>

      {/* 3. Header Zona Bertahan */}
      <div className="flex items-center justify-between px-space-sm">
        <span className="font-sans text-body-sm uppercase tracking-wider text-on-surface-variant">
          ZONA BERTAHAN (TENGAH)
        </span>
        <span className="font-sans text-[12px] text-outline">
          Tetap di Divisi Saat Ini
        </span>
      </div>

      {/* Baris Peringkat Zona Bertahan */}
      <div className="flex flex-col gap-2.5">
        {safeEntries.length > 0 ? (
          safeEntries.map((entry) => (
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

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold shadow-tactile-xs ${getAvatarBg(entry)}`}
                >
                  {entry.avatarUrl ? (
                    <img
                      src={entry.avatarUrl}
                      alt={entry.name}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    entry.avatarInitials
                  )}
                </div>

                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-sans text-body-md font-bold text-on-surface">
                    {entry.name}
                  </span>
                  <span className="font-sans text-[11px] text-outline">
                    {entry.subtitle ??
                      `Level ${entry.level}: ${entry.level_title}`}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end">
                <span className="font-mono text-body-md font-bold text-on-surface-variant">
                  {entry.focus_xp.toLocaleString("id-ID")}
                </span>
                <span className="font-mono text-[10px] font-bold text-outline">
                  XP
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-on-surface-variant">
            Tidak ada data untuk zona ini
          </div>
        )}
      </div>

      {/* 4. Zona Degradasi */}
      <div className="flex flex-col space-y-2 pt-4">
        <div className="flex items-center justify-between px-space-sm">
          <div className="flex items-center gap-1.5 text-error">
            <Icon name="warning" className="text-[18px]" />
            <span className="font-sans text-body-sm font-bold uppercase tracking-wider">
              ZONA DEGRADASI (BOTTOM 25% • TURUN KE DIVISI BAWAH)
            </span>
          </div>
          <span className="font-sans text-[11px] text-error">
            Rawan Turun Kasta
          </span>
        </div>

        {demotionEntries.length > 0 ? (
          demotionEntries.map((entry) => (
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

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold shadow-tactile-xs ${getAvatarBg(entry)}`}
                >
                  {entry.avatarUrl ? (
                    <img
                      src={entry.avatarUrl}
                      alt={entry.name}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    entry.avatarInitials
                  )}
                </div>

                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-sans text-body-md font-bold text-on-surface">
                    {entry.name}
                  </span>
                  <span className="font-sans text-[11px] font-semibold text-error">
                    {entry.subtitle ??
                      `Level ${entry.level}: ${entry.level_title}`}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end">
                <span className="font-mono text-body-md font-bold text-error">
                  {entry.focus_xp.toLocaleString("id-ID")}
                </span>
                <span className="font-mono text-[10px] font-bold text-outline">
                  XP
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-error">
            Tidak ada data untuk zona ini
          </div>
        )}
      </div>
    </section>
  );
}
