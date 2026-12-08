"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";

type LessonHeaderProps = {
  courseTitle?: string;
  unitLabel?: string;
  streak?: number;
  gems?: number;
  hearts?: number;
  maxHearts?: number;
};

/**
 * Header khusus Arena Belajar & Kelas Interaktif (*Lesson / Classroom Header*).
 * Memiliki tombol dropdown pemilihan kursus/bab di sisi kiri dan HUD status gamifikasi di kanan.
 * Berdiri mandiri tanpa navigasi umum platform untuk fokus belajar maksimal.
 */
export function LessonHeader({
  courseTitle = "Python 101",
  unitLabel = "Bab 1: Variabel & Tipe Data",
  streak = 5,
  gems = 750,
  hearts = 5,
  maxHearts = 5,
}: LessonHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-surface-container-high/60 bg-surface/90 px-space-md shadow-[0_1px_8px_rgba(0,0,0,0.2)] backdrop-blur-xl lg:px-space-xl">
      {/* Sisi Kiri: Course Selector Dropdown Button */}
      <div className="relative flex items-center gap-space-sm">
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-expanded={dropdownOpen}
          aria-label="Pilih kursus atau bab materi"
          className="flex items-center gap-space-xs rounded-xl border border-surface-container-high bg-surface-container-low px-space-sm py-1.5 text-on-surface shadow-tactile-sm transition-all hover:bg-surface-container-high active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-space-sm sm:px-space-md sm:py-space-xs"
        >
          <span className="text-[18px] sm:text-[20px]" aria-hidden="true">
            🐍
          </span>
          <span className="font-sans text-body-md font-bold sm:text-headline-sm">
            {courseTitle}
          </span>
          <Icon
            name={dropdownOpen ? "expand_less" : "expand_more"}
            className="text-[18px] text-on-surface-variant"
          />
        </button>

        {/* Quick Chapter Selector Dropdown */}
        {dropdownOpen ? (
          <div className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-surface-container-high bg-surface-container p-space-sm shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            <span className="px-space-sm py-1 font-sans text-label-badge font-bold uppercase tracking-wider text-outline">
              Daftar Bab Tersedia
            </span>
            <div className="mt-1 flex flex-col gap-1">
              <Link
                href="/belajar/masuk-materi"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center justify-between rounded-lg bg-surface-container-high px-space-sm py-2 font-sans text-body-sm font-bold text-primary"
              >
                <span>{unitLabel}</span>
                <Icon name="check" className="text-[16px]" />
              </Link>
              <Link
                href="/belajar"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center justify-between rounded-lg px-space-sm py-2 font-sans text-body-sm text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
              >
                <span>Lihat Seluruh Peta Belajar</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>

      {/* Sisi Kanan: Gamification HUD (Streak, Gems, Nyawa, Profil) */}
      <div className="flex items-center gap-1 sm:gap-space-sm lg:gap-space-md">
        {/* Streak HUD */}
        <div
          className="flex items-center gap-1 rounded-xl px-2 py-1 text-secondary sm:gap-space-xs sm:px-space-sm sm:py-space-xs"
          title={`Streak belajar: ${streak} hari aktif`}
        >
          <Icon
            name="local_fire_department"
            filled
            className="text-[18px] sm:text-[22px]"
          />
          <span className="font-mono text-label-counter font-bold">
            {streak}
          </span>
        </div>

        {/* Gems / Permata HUD */}
        <div
          className="flex items-center gap-1 rounded-xl px-2 py-1 text-tertiary sm:gap-space-xs sm:px-space-sm sm:py-space-xs"
          title={`Permata koder: ${gems}`}
        >
          <Icon name="diamond" filled className="text-[18px] sm:text-[22px]" />
          <span className="font-mono text-label-counter font-bold">{gems}</span>
        </div>

        {/* Nyawa / Hearts HUD */}
        <div
          className="flex items-center gap-1 rounded-xl px-2 py-1 text-error sm:gap-space-xs sm:px-space-sm sm:py-space-xs"
          title={`Nyawa tantangan: ${hearts}/${maxHearts}`}
        >
          <Icon name="favorite" filled className="text-[18px] sm:text-[22px]" />
          <span className="font-mono text-label-counter font-bold">
            {hearts}/{maxHearts}
          </span>
        </div>

        {/* User Profile Avatar */}
        <Link
          href="/home/profil"
          aria-label="Profil Koder"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary shadow-rim-primary transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-9 sm:w-9"
        >
          <Icon name="person" filled className="text-[18px] sm:text-[20px]" />
        </Link>
      </div>
    </header>
  );
}
