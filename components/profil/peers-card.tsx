"use client";

import { Icon } from "@/components/ui/icon";
import { usePeers } from "@/modules/gamification/features/peers/hooks/queries/usePeers";

/**
 * Kartu Teman Sekelas — menampilkan user lain dengan kelas yang sama.
 * Data dari backend via usePeers hook.
 * Sembunyikan jika peers kosong atau user tidak punya kelas.
 * Desain sesuai referensi lofi pixel v2.
 */
export function PeersCard() {
  const { data: peersData, isLoading, error } = usePeers();

  const peers = peersData?.peers ?? [];
  const kelas = peersData?.kelas;

  // Sembunyikan kartu jika tidak ada kelas atau peers kosong
  if (!kelas || peers.length === 0) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="group" className="text-primary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Teman Sekelas
            </h2>
          </div>
          <span className="font-label-counter text-xs text-tertiary animate-pulse">
            Kelas {kelas}
          </span>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-surface-container-low rounded-2xl animate-pulse"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-container-high" />
                <div className="space-y-1">
                  <div className="h-5 w-24 bg-surface-container-high rounded" />
                  <div className="h-3 w-16 bg-surface-container-high rounded" />
                </div>
              </div>
              <div className="w-24 h-8 bg-surface-container-high rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] border border-error/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="group" className="text-primary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Teman Sekelas
            </h2>
          </div>
          <span className="font-label-counter text-xs text-error">
            Gagal memuat
          </span>
        </div>
        <div className="text-center py-4 text-error">
          <p className="font-body-md">Gagal memuat teman sekelas</p>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Silakan refresh halaman atau coba lagi nanti.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="group" className="text-primary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Teman Sekelas
          </h2>
        </div>
        <span className="font-label-counter text-xs text-on-surface-variant">
          Kelas {kelas} • {peers.length} Teman
        </span>
      </div>

      <div className="space-y-3">
        {peers.map((peer, idx) => {
          const initialColor =
            idx % 2 === 0 ? "text-secondary" : "text-primary";

          return (
            <div
              key={peer.id}
              className="flex items-center justify-between p-3 bg-surface-container-low rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div
                    className={`w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center font-headline-sm font-bold ${initialColor}`}
                  >
                    {peer.initials}
                  </div>
                </div>
                <div>
                  <h4 className="font-body-md text-on-surface font-bold leading-tight">
                    {peer.name}
                  </h4>
                  <p className="font-code-md text-xs text-on-surface-variant">
                    Level {peer.level} • {peer.focusXp.toLocaleString("id-ID")}{" "}
                    XP • {peer.badgesCount} Badge
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="px-3 py-1.5 rounded-xl font-label-badge text-xs active:translate-y-0.5 transition-all flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-bright text-on-surface shadow-[0_2px_0_0_#041015]"
              >
                <Icon
                  name="front_hand"
                  className="text-[16px] text-secondary"
                />
                <span>Sorak</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
