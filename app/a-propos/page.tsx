import type { Metadata } from "next";
import photoRestau from "@/src/assets/photo_restau.asset.json";
import AProposRoutePage from "@/src/route-pages/a-propos";

export const metadata: Metadata = {
  title: "À propos — La Bicyclette Bleue",
  description: "Découvrez notre restaurant de campagne dans les Dombes, à Joyeux.",
  openGraph: {
    title: "À propos — La Bicyclette Bleue",
    description: "Un restaurant de campagne, une équipe passionnée.",
    images: [photoRestau.url],
  },
  twitter: {
    images: [photoRestau.url],
  },
};

export default function AProposPage() {
  return <AProposRoutePage />;
}
