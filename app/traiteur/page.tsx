import type { Metadata } from "next";
import TraiteurRoutePage from "@/src/route-pages/traiteur";

export const metadata: Metadata = {
  title: "Service Traiteur — La Bicyclette Bleue",
  description:
    "Mariages, anniversaires, repas d'entreprise : demandez votre devis traiteur.",
  openGraph: {
    title: "Service Traiteur — La Bicyclette Bleue",
    description: "Demandez un devis pour votre événement.",
  },
};

export default function TraiteurPage() {
  return <TraiteurRoutePage />;
}
