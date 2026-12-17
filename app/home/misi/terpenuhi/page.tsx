"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useProfile } from "@/modules/gamification/features/profile/hooks/queries/useProfile";
import { useDailyQuests } from "@/modules/gamification/features/daily-quests/hooks/queries/useDailyQuests";

/**
 * Ringkasan misi harian. Hanya memakai data nyata dari /gamification/daily-quests
 * dan profil. Klaim hadiah belum punya endpoint, jadi tidak ada tombol klaim
 * atau angka hadiah yang ditampilkan.
 */
export default function MisiHarianTerpenuhiPage() {
  const { data: profile } = useProfile();
  const { data: dailyQuestsData } = useDailyQuests();
  const quests = dailyQuestsData?.quests ?? [];
  const completed = quests.filter((quest) => quest.doneToday).length;

  return (
    <main className="min-h-screen bg-surface font-body-md text-on-surface">
      <div className="fixed -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary-container/15 blur-3xl pointer-events-none" />
      <div className="fixed bottom-10 right-1/4 w-80 h-80 rounded-full bg-tertiary/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-12">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="inline-flex items-center gap-2 border-2 border-secondary/60 bg-surface-container-high px-4 py-1.5 shadow-tactile-sm">
            <Icon name="stars" filled className="text-[20px] text-secondary" />
            <span className="font-label-md text-label-md uppercase tracking-wider text-secondary">
              Ringkasan Misi Harian
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Status Misi Hari Ini
          </h1>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            {completed} dari {quests.length} misi selesai
            {profile?.streak ? ` • streak ${profile.streak} hari` : ""}.
          </p>
        </div>

        <section
          className="flex flex-col gap-3"
          aria-label="Daftar misi harian"
        >
          {quests.length === 0 ? (
            <div className="border-2 border-outline-variant bg-surface-container p-6 text-center shadow-tactile-md">
              <Icon
                name="inventory_2"
                className="mx-auto mb-2 text-[36px] text-on-surface-variant opacity-60"
              />
              <p className="font-body-md text-body-md text-on-surface-variant">
                Belum ada misi harian yang tercatat.
              </p>
            </div>
          ) : (
            quests.map((quest) => (
              <article
                key={quest.slug}
                className="flex items-center justify-between gap-3 border-2 border-outline-variant bg-surface-container p-4 shadow-tactile-sm"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 ${
                      quest.doneToday
                        ? "border-tertiary/50 bg-tertiary/10 text-tertiary"
                        : "border-outline-variant bg-surface-container-high text-on-surface-variant"
                    }`}
                  >
                    <Icon
                      name={
                        quest.doneToday
                          ? "check_circle"
                          : "radio_button_unchecked"
                      }
                      className="text-[20px]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-body-md text-body-md font-bold text-on-surface">
                      {quest.title}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {quest.doneToday
                        ? quest.passed
                          ? "Selesai dan lulus"
                          : "Selesai, belum lulus"
                        : "Belum selesai"}
                    </span>
                  </div>
                </div>
                {quest.doneToday && (
                  <span className="shrink-0 font-label-badge text-label-badge uppercase text-tertiary">
                    {quest.passed ? "Lulus" : "Gagal"}
                  </span>
                )}
              </article>
            ))
          )}
        </section>

        <p className="text-center font-body-sm text-body-sm text-on-surface-variant">
          Klaim hadiah misi belum tersedia di backend, jadi hadiah tidak
          ditampilkan di halaman ini.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/home/misi"
            className="flex w-full items-center justify-center gap-2 border-2 border-outline-variant bg-surface-container px-6 py-3 font-headline-sm text-headline-sm text-on-surface shadow-tactile-md transition-all hover:bg-surface-container-high active:translate-y-1 active:shadow-none sm:w-auto"
          >
            <Icon name="arrow_back" className="text-[20px]" />
            <span>Kembali ke Daftar Misi</span>
          </Link>
          <Link
            href="/home"
            className="flex w-full items-center justify-center gap-3 border-2 border-primary bg-primary-container px-8 py-3 font-headline-md text-headline-md text-on-primary shadow-tactile-md transition-all hover:bg-primary active:translate-y-1 active:shadow-none sm:w-auto"
          >
            <span>Lanjut Belajar</span>
            <Icon name="arrow_forward" className="text-[24px]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
