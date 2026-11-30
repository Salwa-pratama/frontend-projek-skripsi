import type { Metadata } from "next";
import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";

export const metadata: Metadata = {
  title: "Papan Skor Liga • PyJourney",
  description:
    "Papan peringkat mingguan murid PyJourney dengan status zona promosi dan degradasi.",
};

export default function LeaderboardPage() {
  return <LeaderboardView />;
}
