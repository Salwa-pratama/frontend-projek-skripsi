"use client";

import { Icon } from "@/components/ui/icon";
import { useActivity } from "@/modules/gamification/features/activity/hooks/queries/useActivity";
import { intensityStyles } from "@/modules/gamification/features/activity/types/activity.types";

const DAY_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

/**
 * Matriks Heatmap Riwayat & Ritme Koding Mingguan ala GitHub Contribution.
 * Data dari backend via useActivity hook (4 minggu, Senin–Minggu, UTC).
 * Desain sesuai referensi lofi pixel v2.
 */
export function CodingActivityHeatmap() {
  const { data: activity, isLoading, error } = useActivity(4);

  const totalSessions =
    activity?.weeks.flat().reduce((sum, cell) => sum + cell.count, 0) ?? 0;

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-surface-container-high/80 bg-surface-container p-6 shadow-tactile">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="calendar_month" className="text-[22px] text-tertiary" />
            <h2 className="font-sans text-headline-sm font-bold text-on-surface">
              Riwayat &amp; Ritme Koding
            </h2>
          </div>
          <span className="font-mono text-xs text-on-surface-variant animate-pulse">
            Memuat...
          </span>
        </div>
        <div className="rounded-2xl border border-surface-container-high/60 bg-surface-container-low p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-outline">
            {DAY_LABELS.filter((_, i) => i % 2 === 0).map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }).map((_, idx) => (
              <div
                key={idx}
                className="h-8 rounded-lg animate-pulse bg-surface-container-high"
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between font-sans text-[11px] text-on-surface-variant">
            <span>Rendah (0 aktivitas)</span>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-surface-container-high" />
              <span className="h-3 w-3 rounded bg-tertiary/30" />
              <span className="h-3 w-3 rounded bg-tertiary/70" />
              <span className="h-3 w-3 rounded bg-tertiary" />
              <span className="h-3 w-3 rounded bg-secondary" />
            </div>
            <span>Mastery (10+ aktivitas)</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-surface-container-high/80 bg-surface-container p-6 shadow-tactile">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="calendar_month" className="text-[22px] text-tertiary" />
            <h2 className="font-sans text-headline-sm font-bold text-on-surface">
              Riwayat &amp; Ritme Koding
            </h2>
          </div>
        </div>
        <div className="rounded-2xl border border-error/30 bg-error/10 p-4 text-center text-error">
          <p className="font-body-md">Gagal memuat heatmap</p>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Silakan refresh halaman atau coba lagi nanti.
          </p>
        </div>
      </div>
    );
  }

  // Empty state: no activity data at all
  const hasAnyActivity = activity?.weeks.some((week) =>
    week.some((cell) => cell.count > 0),
  );

  if (!hasAnyActivity) {
    return (
      <div className="rounded-3xl border border-surface-container-high/80 bg-surface-container p-6 shadow-tactile">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="calendar_month" className="text-[22px] text-tertiary" />
            <h2 className="font-sans text-headline-sm font-bold text-on-surface">
              Riwayat &amp; Ritme Koding
            </h2>
          </div>
        </div>
        <div className="rounded-2xl border border-surface-container-high/60 bg-surface-container-low p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-outline">
            {DAY_LABELS.filter((_, i) => i % 2 === 0).map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }).map((_, idx) => (
              <div
                key={idx}
                className="h-8 rounded-lg bg-surface-container-high/60"
              />
            ))}
          </div>
          <div className="mt-4 text-center text-on-surface-variant">
            <Icon
              name="calendar_month"
              className="text-[32px] mx-auto mb-2 opacity-50"
            />
            <p className="font-body-md">Belum ada aktivitas koding</p>
            <p className="mt-1 font-body-sm">
              Mulai kerjakan misi untuk melihat ritme kodmu di sini.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between font-sans text-[11px] text-on-surface-variant">
            <span>Rendah (0 aktivitas)</span>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-surface-container-high" />
              <span className="h-3 w-3 rounded bg-tertiary/30" />
              <span className="h-3 w-3 rounded bg-tertiary/70" />
              <span className="h-3 w-3 rounded bg-tertiary" />
              <span className="h-3 w-3 rounded bg-secondary" />
            </div>
            <span>Mastery (10+ aktivitas)</span>
          </div>
        </div>
      </div>
    );
  }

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
          {totalSessions.toLocaleString("id-ID")} Sesi
        </span>
      </div>

      <div className="rounded-2xl border border-surface-container-high/60 bg-surface-container-low p-4">
        {/* Label Hari */}
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-outline">
          {DAY_LABELS.filter((_, i) => i % 2 === 0).map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>

        {/* 7 Kolom x 4 Baris Mingguan */}
        <div className="grid grid-cols-7 gap-2">
          {activity?.weeks.flat().map((cell, idx) => (
            <div
              key={`${cell.date}-${idx}`}
              title={`${cell.date}: ${cell.count} Aktivitas`}
              className={`h-8 rounded-lg transition-transform hover:scale-105 ${
                intensityStyles[cell.intensity]
              }`}
            />
          ))}
        </div>

        {/* Heatmap Legend */}
        <div className="mt-4 flex items-center justify-between font-sans text-[11px] text-on-surface-variant">
          <span>Rendah (0 aktivitas)</span>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-surface-container-high" />
            <span className="h-3 w-3 rounded bg-tertiary/30" />
            <span className="h-3 w-3 rounded bg-tertiary/70" />
            <span className="h-3 w-3 rounded bg-tertiary" />
            <span className="h-3 w-3 rounded bg-secondary" />
          </div>
          <span>Mastery (10+ aktivitas)</span>
        </div>
      </div>
    </div>
  );
}
