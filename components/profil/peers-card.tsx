"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { StudyBuddy } from "./types";

const defaultPeers: StudyBuddy[] = [
  {
    id: "peer-1",
    name: "Anisa_AI",
    level: 14,
    xp: 2890,
    initials: "A",
    isOnline: true,
  },
  {
    id: "peer-2",
    name: "RianCodeLab",
    level: 11,
    xp: 2110,
    initials: "R",
    isOnline: true,
  },
];

type PeersCardProps = {
  peers?: StudyBuddy[];
};

export function PeersCard({ peers = defaultPeers }: PeersCardProps) {
  const [cheeredMap, setCheeredMap] = useState<Record<string, boolean>>({});

  const handleCheer = (id: string) => {
    setCheeredMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="group" className="text-primary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Rekan Belajar di Liga
          </h2>
        </div>
        <span className="font-label-counter text-xs text-on-surface-variant">
          3 Teman Online
        </span>
      </div>

      <div className="space-y-3">
        {peers.map((peer, idx) => {
          const isCheered = cheeredMap[peer.id];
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
                  {peer.isOnline && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-tertiary rounded-full ring-2 ring-surface-container-low" />
                  )}
                </div>
                <div>
                  <h4 className="font-body-md text-on-surface font-bold leading-tight">
                    {peer.name}
                  </h4>
                  <p className="font-code-md text-xs text-on-surface-variant">
                    Level {peer.level} • {peer.xp.toLocaleString("id-ID")} XP
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCheer(peer.id)}
                className={`px-3 py-1.5 rounded-xl font-label-badge text-xs active:translate-y-0.5 transition-all flex items-center gap-1.5 ${
                  isCheered
                    ? "bg-secondary text-on-secondary shadow-[0_2px_0_0_#504000]"
                    : "bg-surface-container-high hover:bg-surface-bright text-on-surface shadow-[0_2px_0_0_#041015]"
                }`}
              >
                <Icon
                  name={isCheered ? "check" : "front_hand"}
                  className={`text-[16px] ${
                    isCheered ? "text-on-secondary" : "text-secondary"
                  }`}
                />
                <span>{isCheered ? "Disoraki" : "Sorak"}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
