/** Peer from backend `/gamification/peers`. */
export interface PeerResponse {
  name: string;
  level: number;
  focus_xp: number;
  badges_count: number;
}

/** Peers response from backend. */
export interface PeersResponse {
  kelas: string | null;
  peers: PeerResponse[];
}

/** UI-friendly peer. */
export interface UIPeer {
  id: string; // derived from name
  name: string;
  level: number;
  focusXp: number;
  badgesCount: number;
  initials: string; // first letter of name
}

/** UI-friendly peers response. */
export interface UIPeers {
  kelas: string | null;
  peers: UIPeer[];
}
