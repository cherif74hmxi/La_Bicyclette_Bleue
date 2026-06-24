import type { Metadata } from "next";
import ActualitesRoutePage from "@/src/route-pages/actualites";

export const metadata: Metadata = {
  title: "Actualités — La Bicyclette Bleue",
  description: "Les dernières actualités, événements et nouveautés du restaurant.",
  openGraph: {
    title: "Actualités — La Bicyclette Bleue",
    description: "Suivez les nouveautés du restaurant.",
  },
};

export default function ActualitesPage() {
  return <ActualitesRoutePage />;
}
