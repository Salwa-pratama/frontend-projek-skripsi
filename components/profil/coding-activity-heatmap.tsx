import { Icon } from "@/components/ui/icon";

type HeatmapCell = {
  dayName: string;
  missions: number;
  intensity: "none" | "low" | "medium" | "high" | "mastery";
};

// 4 Minggu x 7 Hari matriks ritme koding
const heatmapWeeks: HeatmapCell[][] = [
  // Minggu 1
  [
    { dayName: "Sen", missions: 0, intensity: "none" },
    { dayName: "Sel", missions: 2, intensity: "low" },
    { dayName: "Rab", missions: 5, intensity: "medium" },
    { dayName: "Kam", missions: 8, intensity: "high" },
    { dayName: "Jum", missions: 3, intensity: "low" },
    { dayName: "Sab", missions: 0, intensity: "none" },
    { dayName: "Min", missions: 1, intensity: "low" },
  ],
  // Minggu 2
  [
    { dayName: "Sen", missions: 4, intensity: "medium" },
    { dayName: "Sel", missions: 7, intensity: "high" },
    { dayName: "Rab", missions: 8, intensity: "high" },
    { dayName: "Kam", missions: 6, intensity: "high" },
    { dayName: "Jum", missions: 3, intensity: "low" },
    { dayName: "Sab", missions: 7, intensity: "high" },
    { dayName: "Min", missions: 12, intensity: "mastery" },
  ],
  // Minggu 3 (Active Streak)
  [
    { dayName: "Sen", missions: 8, intensity: "high" },
    { dayName: "Sel", missions: 7, intensity: "high" },
    { dayName: "Rab", missions: 14, intensity: "mastery" },
    { dayName: "Kam", missions: 8, intensity: "high" },
    { dayName: "Jum", missions: 10, intensity: "mastery" },
    { dayName: "Sab", missions: 0, intensity: "none" },
    { dayName: "Min", missions: 0, intensity: "none" },
  ],
];

const intensityStyles: Record<HeatmapCell["intensity"], string> = {
  none: "bg-surface-container-high/60",
  low: "bg-tertiary/40",
  medium: "bg-tertiary/70",
  high: "bg-tertiary",
  mastery: "bg-secondary shadow-[0_0_10px_rgba(239,197,43,0.5)]",
};

/**
 * Matriks Heatmap Riwayat & Ritme Koding Mingguan ala GitHub Contribution.
 */
export function CodingActivityHeatmap() {
  return (
    <div className="rounded-3xl border border-surface-container-high/80 bg-surface-container p-6 shadow-tactile">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="calendar_month" className="text-[22px] text-tertiary" />
          <h2 className="font-sans text-headline-sm font-bold text-on-surface">
            Riwayat &amp; Ritme Koding
          </h2>
        </div>
        <span className="font-mono text-xs text-on-surface-variant">
          Bulan Ini: 38 Sesi
        </span>
      </div>

      {/* Visual Matrix Container */}
      <div className="rounded-2xl border border-surface-container-high/60 bg-surface-container-low p-4">
        {/* Label Hari */}
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-outline">
          <span>Sen</span>
          <span>Rab</span>
          <span>Jum</span>
          <span>Min</span>
        </div>

        {/* 7 Kolom x 3 Baris Mingguan */}
        <div className="grid grid-cols-7 gap-2">
          {heatmapWeeks.flat().map((cell, idx) => (
            <div
              key={idx}
              title={`${cell.dayName}: ${cell.missions} Misi Selesai`}
              className={`h-8 rounded-lg transition-transform hover:scale-105 ${
                intensityStyles[cell.intensity]
              }`}
            />
          ))}
        </div>

        {/* Heatmap Legend */}
        <div className="mt-4 flex items-center justify-between font-sans text-[11px] text-on-surface-variant">
          <span>Rendah (0 commit)</span>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-surface-container-high" />
            <span className="h-3 w-3 rounded bg-tertiary/30" />
            <span className="h-3 w-3 rounded bg-tertiary/70" />
            <span className="h-3 w-3 rounded bg-tertiary" />
            <span className="h-3 w-3 rounded bg-secondary" />
          </div>
          <span>Mastery (10+ XP)</span>
        </div>
      </div>
    </div>
  );
}
