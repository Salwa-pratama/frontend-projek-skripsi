import { internalClient } from "@/lib/api-client";
import type { PeersResponse, UIPeer, UIPeers } from "../types/peers.types";

function transformPeers(data: PeersResponse): UIPeers {
  const peers: UIPeer[] = data.peers.map((peer) => ({
    id: peer.name.toLowerCase().replace(/\s+/g, "-"),
    name: peer.name,
    level: peer.level,
    focusXp: peer.focus_xp,
    badgesCount: peer.badges_count,
    initials: peer.name.charAt(0).toUpperCase(),
  }));
  return { kelas: data.kelas, peers };
}

export const peersService = {
  async getPeers(): Promise<UIPeers> {
    const { data } = await internalClient.get<PeersResponse>("/peers");
    return transformPeers(data);
  },
};
