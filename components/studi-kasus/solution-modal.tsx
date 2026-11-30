"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type SolutionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  nextHref?: string;
  earnedXp?: number;
  badgeName?: string;
};

/**
 * Modal Perayaan Penyelesaian Studi Kasus.
 * Menampilkan lencana baru, reward XP yang diraih, dan tombol lanjut.
 */
export function SolutionModal({
  isOpen,
  onClose,
  nextHref = "/home/misi",
  earnedXp = 50,
  badgeName = "Pedagang Kode",
}: SolutionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-secondary/40 bg-surface-container-high p-6 text-center shadow-[0_16px_48px_rgba(0,0,0,0.8)] sm:p-8">
        {/* Glow ambient background */}
        <div className="pointer-events-none absolute -top-12 h-32 w-32 rounded-full bg-secondary/30 blur-2xl" />

        {/* Badge Icon Crest */}
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-secondary bg-surface-container shadow-tactile-md">
          <Icon
            name="military_tech"
            filled
            className="text-[44px] text-secondary"
          />
          <span className="absolute -bottom-2 -right-2 rounded-full bg-primary px-2 py-0.5 font-mono text-[11px] font-bold text-on-primary shadow-tactile-xs">
            +{earnedXp} XP
          </span>
        </div>

        {/* Teks Perayaan */}
        <div className="flex flex-col gap-1.5">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-secondary">
            STUDI KASUS BERHASIL DISELESAIKAN!
          </span>
          <h2 className="font-sans text-headline-md font-extrabold text-on-surface">
            Lencana Diraih: {badgeName}
          </h2>
          <p className="font-sans text-xs leading-relaxed text-on-surface-variant">
            Luar biasa! Solusi kasir otomatis Warung Bu Sri kamu memenuhi 100%
            kriteria pengujian f-strings, diskon, dan kembalian belanja.
          </p>
        </div>

        {/* Kartu Ringkasan Hasil */}
        <div className="flex w-full items-center justify-around rounded-xl border border-surface-container-high bg-surface-container-lowest p-3 font-mono text-xs shadow-inner">
          <div className="flex flex-col items-center">
            <span className="text-outline text-[11px]">Test Cases</span>
            <span className="font-bold text-tertiary">3 / 3 Lulus</span>
          </div>
          <div className="h-6 w-px bg-surface-container-high" />
          <div className="flex flex-col items-center">
            <span className="text-outline text-[11px]">Hadiah XP</span>
            <span className="font-bold text-secondary">+{earnedXp} XP</span>
          </div>
          <div className="h-6 w-px bg-surface-container-high" />
          <div className="flex flex-col items-center">
            <span className="text-outline text-[11px]">Status</span>
            <span className="font-bold text-primary">Sempurna</span>
          </div>
        </div>

        {/* Tombol Aksi */}
        <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-surface-container-high bg-surface-container py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant transition-all hover:bg-surface-container-highest hover:text-on-surface active:translate-y-0.5"
          >
            Tinjau Kode
          </button>

          <Link
            href={nextHref}
            className="flex flex-1 items-center justify-center gap-1 rounded-xl border-b-[4px] border-[#d1aa00] bg-secondary py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-on-secondary shadow-tactile transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-[2px]"
          >
            <span>Lanjut ke Daftar Misi</span>
            <Icon name="arrow_forward" className="text-[16px]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
