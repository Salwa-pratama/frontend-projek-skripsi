import { Icon } from "@/components/ui/icon";

type LeagueIntroCardsProps = {
  divisionName?: string;
  nextDivisionName?: string;
  weekNumber?: number;
  countdownText?: string;
  userRank?: number;
  totalParticipants?: number;
  weeklyXp?: number;
  xpToday?: number;
  safeBufferXp?: number;
};

/**
 * Kartu Ringkasan Divisi Liga & Telemetri Pengguna di Bagian Atas Leaderboard.
 * Desain sesuai referensi lofi pixel v2.
 */
export function LeagueIntroCards({
  divisionName = "Divisi Emas",
  nextDivisionName = "Divisi Obsidian",
  weekNumber = 8,
  countdownText = "2 Hari 14 Jam 28 Menit",
  userRank = 4,
  totalParticipants = 30,
  weeklyXp = 640,
  xpToday = 85,
  safeBufferXp = 60,
}: LeagueIntroCardsProps) {
  return (
    <section className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
      {/* Sisi Kiri: Header Deskripsi Liga & Hitung Mundur */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-surface-container-high/80 bg-surface-container-low p-space-lg shadow-tactile lg:col-span-7">
        {/* Glow ambient accent */}
        <div className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-space-xs">
          <div className="flex flex-wrap items-center gap-space-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container/30 px-space-sm py-0.5 font-sans text-body-sm font-bold tracking-wider uppercase text-secondary">
              <Icon
                name="workspace_premium"
                className="text-[16px] text-secondary"
              />
              <span>LIGA PYTHON • {divisionName.toUpperCase()}</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-surface-container-high px-space-sm py-0.5 font-sans text-body-sm font-bold text-tertiary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-tertiary" />
              <span>MINGGU KE-{weekNumber}</span>
            </span>
          </div>

          <h1 className="font-sans text-headline-lg font-black tracking-tight text-on-surface">
            Papan Skor Liga Mingguan
          </h1>

          <p className="max-w-xl font-sans text-body-md leading-relaxed text-on-surface-variant">
            Raih posisi 10 besar untuk promosi otomatis ke{" "}
            <span className="font-bold text-tertiary">{nextDivisionName}</span>.
            Pembaruan peringkat berakhir dalam hitungan mundur.
          </p>
        </div>

        {/* Live Countdown Widget */}
        <div className="relative z-10 mt-space-lg flex flex-wrap items-center justify-between gap-space-sm rounded-xl border border-surface-container-high/60 bg-surface-container-lowest/60 p-space-md">
          <div className="flex items-center gap-space-sm">
            <Icon name="timer" className="text-[24px] text-secondary" />
            <div className="flex flex-col">
              <span className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Batas Waktu Liga
              </span>
              <span className="font-mono text-code-md font-bold text-on-surface">
                {countdownText}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg bg-surface-container-high px-space-sm py-1 font-sans text-body-sm text-tertiary shadow-tactile-xs">
            <Icon name="sync" className="text-[16px]" />
            <span>Diperbarui 3m lalu</span>
          </div>
        </div>
      </div>

      {/* Sisi Kanan: Kartu Telemetri Pengguna */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-lg shadow-tactile lg:col-span-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-sans text-body-sm font-bold uppercase tracking-wider text-primary">
            <Icon name="badge" className="text-[18px]" />
            <span>STATUS KAMU</span>
          </span>

          <span className="flex items-center gap-1 rounded-full bg-secondary px-space-sm py-0.5 font-sans text-body-sm font-bold text-on-secondary shadow-tactile-xs">
            <Icon name="military_tech" className="text-[14px]" />
            <span>{divisionName.toUpperCase()}</span>
          </span>
        </div>

        {/* Metrik Peringkat & XP */}
        <div className="my-space-md grid grid-cols-2 gap-space-sm">
          <div className="flex flex-col rounded-xl border border-surface-container-high/60 bg-surface-container-low p-space-sm">
            <span className="font-sans text-[11px] text-on-surface-variant">
              Peringkat Kamu
            </span>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="font-sans text-headline-lg font-black text-secondary">
                #{userRank}
              </span>
              <span className="font-sans text-body-sm text-tertiary">
                / {totalParticipants}
              </span>
            </div>
            <span className="mt-1 flex items-center gap-0.5 font-sans text-[11px] text-tertiary">
              <Icon name="trending_up" className="text-[14px]" />
              <span>Naik 3 peringkat</span>
            </span>
          </div>

          <div className="flex flex-col rounded-xl border border-surface-container-high/60 bg-surface-container-low p-space-sm">
            <span className="font-sans text-[11px] text-on-surface-variant">
              XP Mingguan
            </span>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="font-mono text-headline-lg font-black text-on-surface">
                {weeklyXp}
              </span>
              <span className="font-mono text-code-md font-bold text-secondary">
                XP
              </span>
            </div>
            <span className="mt-1 font-sans text-[11px] text-on-surface-variant">
              +{xpToday} XP hari ini
            </span>
          </div>
        </div>

        {/* Banner Status Zona Promosi */}
        <div className="flex items-center justify-between gap-space-sm rounded-xl border border-surface-container-high bg-surface-container-high/90 p-space-sm">
          <div className="flex items-center gap-space-xs">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tertiary/20 text-tertiary shadow-tactile-xs">
              <Icon name="north_east" className="text-[20px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-body-sm font-bold text-tertiary">
                Zona Promosi (Aman)
              </span>
              <span className="font-sans text-[11px] text-on-surface-variant">
                +{safeBufferXp} XP dari batas aman
              </span>
            </div>
          </div>

          <Icon
            name="emoji_events"
            filled
            className="text-[24px] text-secondary"
          />
        </div>
      </div>
    </section>
  );
}
