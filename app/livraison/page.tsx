import type { Metadata } from "next";
import LivraisonRoutePage from "@/src/route-pages/livraison";

export const metadata: Metadata = {
  title: "Livraison de repas — La Bicyclette Bleue",
  description: "Livraison de nos plats signature — bientôt disponible.",
  openGraph: {
    title: "Livraison de repas — La Bicyclette Bleue",
    description: "Bientôt disponible.",
  },
};

export default function LivraisonPage() {
  return <LivraisonRoutePage />;
}
