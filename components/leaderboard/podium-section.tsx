import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { PodiumWinner } from "./types";

type PodiumSectionProps = {
  topWinners?: {
    first: PodiumWinner;
    second: PodiumWinner;
    third: PodiumWinner;
  };
};

const defaultWinners: {
  first: PodiumWinner;
  second: PodiumWinner;
  third: PodiumWinner;
} = {
  first: {
    rank: 1,
    name: "Budi_Dev",
    subtitle: "14 Hari Streak",
    xp: 1250,
    streak: 14,
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC8jU5jxEy0cgzKxlz4lL4Psql6C7eiWDucyqRvnREQZKIfv-jKTk38pZ9l_8Gr1AVHh_OKe4rg2CqbJvPcXLp5bLnSENoO3J5Vav8GMDBLBCUTUR2n7-Yq-w1gmL5CpwnTPytt0Susy7dhsAhB2leSL5kSzJRa9uHmkOAA0K5FJlr80YRG9mqpngHep9h8bMxcUeyr6eBxFISOq51vvHGwRhV0geDIxY9gheXVmi03",
  },
  second: {
    rank: 2,
    name: "SitiPy_Pro",
    subtitle: "Recursion Master",
    xp: 980,
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAw-f2iVzMV5tfrgFx6oAoICqMIiAnqIZ7j3-Cn9_ro_ZGK9wsblFvGA_bA39wjXrXSVKX3Qc5rpJzATAc4Y3ptD3srZ5YurDG63S_3nEN2e66FadKjPAAxgFhGukyNEnL4bCeIpAZcthX4pAEIxuuOVPwGOiuFgsNGbplJAo-dR4sTS3205wm41rhadJZpofMNH0gKvaKEZo5XGotQh-NqX84Kypq3JvbUUUiheAQL",
  },
  third: {
    rank: 3,
    name: "RianAlgorithms",
    subtitle: "Bug Hunter",
    xp: 890,
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3i8KQX7cjXtlPeVCjuX2Pxr2FFT5_638wZEl6wQcb9XqE6XEqTNIIM9KVpGATKwG5sEkOkU6KZ-ge2FIEwveyk4483Ee1plklEjqZQ327kE_goIb6kJGNJEAQrutUB09gtziLsPsByV4NbuK9uEws637w83fbCMVoCCyRCNRAsWwlmsRuIS0WdTuK-i2Xd3xilctZ8Nwgr3pByGTDBdze-EEpY1Foo_uxk99oQUNw",
  },
};

/**
 * Komponen Podium 3 Besar Juara Mingguan (Pilar Berjenjang Taktil 3D).
 */
export function PodiumSection({
  topWinners = defaultWinners,
}: PodiumSectionProps) {
  const { first, second, third } = topWinners;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-surface-container-high/80 bg-surface-container-low p-space-md shadow-tactile sm:p-space-xl">
      {/* Header Podium */}
      <div className="mb-6 text-center">
        <span className="flex items-center justify-center gap-1 font-sans text-body-sm font-bold uppercase tracking-widest text-secondary">
          <Icon name="emoji_events" filled className="text-[18px]" />
          <span>PODIUM SEMENTARA</span>
        </span>
        <h2 className="font-sans text-headline-md font-bold text-on-surface">
          3 Penguasa Puncak Minggu Ini
        </h2>
      </div>

      {/* 3 Pillars Container: Order: 2 (Kiri), 1 (Tengah Tertinggi), 3 (Kanan) */}
      <div className="mx-auto grid max-w-4xl grid-cols-3 items-end gap-3 pt-8 sm:gap-8 lg:gap-12">
        {/* Juara 2: Perak (Kiri) */}
        <div className="order-1 flex flex-col items-center">
          <div className="relative mb-3 flex flex-col items-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-surface-container-high bg-surface-container-high p-1 shadow-tactile-sm sm:h-20 sm:w-20">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-outline/20">
                {second.avatarUrl ? (
                  <Image
                    src={second.avatarUrl}
                    alt={second.name}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="font-bold text-on-surface">{second.avatarInitials ?? "#2"}</span>
                )}
              </div>
              <div className="absolute -bottom-2 rounded-full border border-surface-container-high bg-outline px-2 py-0.5 font-sans text-body-sm font-black text-surface-container-lowest shadow-tactile-xs">
                #2
              </div>
            </div>

            <span className="mt-3 max-w-[90px] truncate text-center font-sans text-body-md font-bold text-on-surface sm:max-w-[130px]">
              {second.name}
            </span>
            <span className="font-sans text-[11px] text-tertiary">
              {second.subtitle}
            </span>
          </div>

          {/* Badan Pilar Juara 2 */}
          <div className="flex h-40 w-full flex-col items-center justify-between rounded-t-2xl border-t border-surface-container-high bg-surface-container-high p-3 text-center shadow-tactile-md sm:h-48">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-outline/30 text-xs font-bold text-on-surface">
              🥈
            </div>
            <div className="mb-2 flex flex-col items-center">
              <span className="font-mono text-headline-sm font-black text-on-surface">
                {second.xp.toLocaleString("id-ID")}
              </span>
              <span className="font-mono text-[11px] font-bold text-on-surface-variant">
                XP
              </span>
            </div>
          </div>
        </div>

        {/* Juara 1: Emas (Tengah - Pilar Tertinggi) */}
        <div className="order-2 -mt-6 flex flex-col items-center">
          <div className="relative mb-3 flex flex-col items-center">
            {/* Mahkota Emas Melayang */}
            <Icon
              name="crown"
              filled
              className="animate-bounce text-[32px] text-secondary sm:text-[38px]"
            />

            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-secondary bg-secondary/30 p-1.5 shadow-tactile-md sm:h-24 sm:w-24">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-secondary-container">
                {first.avatarUrl ? (
                  <Image
                    src={first.avatarUrl}
                    alt={first.name}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="font-bold text-on-secondary">{first.avatarInitials ?? "#1"}</span>
                )}
              </div>
              <div className="absolute -bottom-2.5 rounded-full border border-secondary bg-secondary px-3 py-0.5 font-sans text-headline-sm font-black text-on-secondary shadow-tactile-xs">
                #1
              </div>
            </div>

            <span className="mt-3.5 max-w-[100px] truncate text-center font-sans text-headline-sm font-black text-secondary sm:max-w-[150px]">
              {first.name}
            </span>
            <span className="flex items-center gap-1 font-sans text-[11px] font-bold text-secondary">
              <Icon name="bolt" className="text-[13px]" />
              <span>{first.subtitle}</span>
            </span>
          </div>

          {/* Badan Pilar Juara 1 */}
          <div className="relative flex h-52 w-full flex-col items-center justify-between overflow-hidden rounded-t-2xl border-t-2 border-secondary bg-secondary-container/50 p-3 text-center shadow-tactile-lg sm:h-64">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-on-secondary shadow-tactile-xs">
              👑
            </div>

            {/* Sparkline Indicator Bar */}
            <div className="flex w-full items-center justify-center gap-1 py-1">
              <span className="h-6 w-1.5 rounded-full bg-secondary/60" />
              <span className="h-8 w-1.5 rounded-full bg-secondary/80" />
              <span className="h-11 w-1.5 rounded-full bg-secondary" />
              <span className="h-7 w-1.5 rounded-full bg-secondary/70" />
            </div>

            <div className="mb-3 flex flex-col items-center">
              <span className="font-mono text-headline-lg font-black text-secondary">
                {first.xp.toLocaleString("id-ID")}
              </span>
              <span className="font-mono text-code-md font-extrabold tracking-wider text-on-surface">
                XP
              </span>
            </div>
          </div>
        </div>

        {/* Juara 3: Perunggu (Kanan) */}
        <div className="order-3 flex flex-col items-center">
          <div className="relative mb-3 flex flex-col items-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-surface-container-high bg-surface-container-high p-1 shadow-tactile-sm sm:h-20 sm:w-20">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-on-secondary-fixed-variant/40">
                {third.avatarUrl ? (
                  <Image
                    src={third.avatarUrl}
                    alt={third.name}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="font-bold text-on-surface">{third.avatarInitials ?? "#3"}</span>
                )}
              </div>
              <div className="absolute -bottom-2 rounded-full border border-surface-container-high bg-on-secondary-fixed-variant px-2 py-0.5 font-sans text-body-sm font-black text-secondary-fixed shadow-tactile-xs">
                #3
              </div>
            </div>

            <span className="mt-3 max-w-[90px] truncate text-center font-sans text-body-md font-bold text-on-surface sm:max-w-[130px]">
              {third.name}
            </span>
            <span className="font-sans text-[11px] text-outline">
              {third.subtitle}
            </span>
          </div>

          {/* Badan Pilar Juara 3 */}
          <div className="flex h-32 w-full flex-col items-center justify-between rounded-t-2xl border-t border-surface-container-high bg-surface-container-high p-3 text-center shadow-tactile-md sm:h-40">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-on-secondary-fixed-variant/40 text-xs font-bold text-secondary-fixed">
              🥉
            </div>
            <div className="mb-2 flex flex-col items-center">
              <span className="font-mono text-headline-sm font-black text-on-surface">
                {third.xp.toLocaleString("id-ID")}
              </span>
              <span className="font-mono text-[11px] font-bold text-on-surface-variant">
                XP
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
