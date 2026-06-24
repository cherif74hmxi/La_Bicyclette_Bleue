import type { Metadata } from "next";
import LocationVeloRoutePage from "@/src/route-pages/location-velo";

export const metadata: Metadata = {
  title: "Location de vélo — La Bicyclette Bleue",
  description: "Service de location de vélo dans les Dombes — bientôt disponible.",
  openGraph: {
    title: "Location de vélo — La Bicyclette Bleue",
    description: "Bientôt disponible.",
  },
};

export default function LocationVeloPage() {
  return <LocationVeloRoutePage />;
}
