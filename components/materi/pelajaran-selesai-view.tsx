"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useProfile } from "@/modules/gamification/features/profile/hooks/queries/useProfile";

type PelajaranSelesaiViewProps = {
  chapterTitle: string;
  chapterSubtitle: string;
  chapterSlug: string;
  sectionTitle: string;
  sectionId: string;
};

/**
 * Layar penutup pelajaran. Hanya menampilkan data yang benar-benar ada:
 * judul materi dan statistik profil (streak, total XP). Metrik per pelajaran
 * (XP didapat, akurasi, kecepatan) belum dicatat backend, jadi ditandai "—".
 */
export function PelajaranSelesaiView({
  chapterTitle,
  sectionTitle,
  chapterSlug,
  sectionId,
}: PelajaranSelesaiViewProps) {
  const { data: profile } = useProfile();
  const streak = profile?.streak ?? null;
  const hasStreak = typeof streak === "number" && streak > 0;
  const totalXp = typeof profile?.xp === "number" ? profile.xp : null;

  return (
    <main className="min-h-screen bg-surface">
      <div className="fixed -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />
      <div className="fixed top-1/3 left-1/4 w-72 h-72 rounded-full bg-primary-container/15 blur-3xl pointer-events-none" />
      <div className="fixed top-1/2 right-1/4 w-80 h-80 rounded-full bg-tertiary/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 py-12 flex flex-col items-center">
        <div className="relative mb-8">
          <div className="relative w-36 h-36 bg-surface-container border-2 border-outline-variant rounded-xl shadow-tactile-md flex items-center justify-center">
            <Icon name="emoji_objects" className="text-[64px] text-secondary" />
            <div className="absolute bottom-1 right-1 bg-surface-container-lowest/90 border border-outline-variant px-2 py-0.5 rounded flex items-center gap-1">
              <Icon
                name="verified"
                className="text-[14px] text-secondary"
                filled
              />
              <span className="font-label-badge text-label-badge text-secondary">
                selesai
              </span>
            </div>
          </div>
          <div className="absolute -top-2 -right-3 bg-secondary text-on-secondary font-headline-sm text-label-badge px-4 py-1 rounded border-2 border-on-secondary shadow-tactile-sm flex items-center gap-1">
            <Icon name="military_tech" className="text-[16px]" filled />
            <span>PELAJARAN SELESAI</span>
          </div>
        </div>

        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-2 text-center">
          Pelajaran Selesai! <span className="text-secondary">Luar Biasa!</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-8 text-center">
          Kamu baru saja menyelesaikan{" "}
          <span className="text-on-surface font-bold">{sectionTitle}</span> dari
          bab <span className="text-on-surface font-bold">{chapterTitle}</span>.
        </p>

        <div className="w-full bg-surface-container border-2 border-outline-variant p-6 shadow-tactile-md mb-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 bg-surface-container-high border-2 border-outline-variant flex items-center justify-center shadow-tactile-sm rounded-lg">
                <Icon
                  name="local_fire_department"
                  className="text-[36px] text-secondary"
                  filled
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-label-badge text-label-badge uppercase tracking-wider text-secondary">
                  Streak harian
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-lg text-headline-lg text-on-surface">
                    {hasStreak ? streak : "—"}
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface-variant">
                    hari berturut-turut
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-high px-4 py-2 border-2 border-outline-variant shadow-tactile-sm flex items-center gap-2">
              <Icon name="bolt" className="text-[20px] text-secondary" filled />
              <span className="font-label-badge text-label-badge text-on-surface">
                Total XP: {totalXp === null ? "—" : totalXp}
              </span>
            </div>
          </div>

          <p className="font-body-sm text-body-sm text-on-surface-variant border-t border-outline-variant/60 pt-3">
            XP yang didapat, akurasi, dan kecepatan eksekusi per pelajaran belum
            dicatat oleh backend, jadi tidak ditampilkan di sini.
          </p>
        </div>

        <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={`/home/materi/${chapterSlug}/${sectionId}`}
            className="w-full sm:w-auto px-6 py-3 border-2 border-outline-variant bg-surface-container hover:bg-surface-container-high text-on-surface font-headline-sm text-headline-sm shadow-tactile-md active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            <Icon name="menu_book" className="text-[20px]" />
            <span>Kembali ke Materi</span>
          </Link>
          <Link
            href="/home/misi"
            className="w-full sm:w-auto min-w-[260px] px-8 py-3 border-2 border-primary bg-primary-container hover:bg-primary text-on-primary font-headline-md text-headline-md shadow-tactile-md active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
          >
            <span>Lanjut ke Misi Harian</span>
            <Icon name="arrow_forward" className="text-[24px]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
