import type { Metadata } from "next";
import { TokoView } from "@/components/toko/toko-view";

export const metadata: Metadata = {
  title: "Toko Permata & Booster • PyJourney",
  description:
    "Beli booster nyawa, pelindung streak, tema code sandbox, dan aksesoris maskot.",
};

export default function TokoPage() {
  return <TokoView />;
}
