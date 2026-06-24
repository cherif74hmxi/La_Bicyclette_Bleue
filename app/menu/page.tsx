import type { Metadata } from "next";
import MenuRoutePage from "@/src/route-pages/menu";

export const metadata: Metadata = {
  title: "Notre Carte — La Bicyclette Bleue",
  description:
    "Entrées, plats, fromages, desserts et vins au verre — produits frais et régionaux.",
  openGraph: {
    title: "Notre Carte — La Bicyclette Bleue",
    description: "Une carte de saison, des produits frais et régionaux.",
  },
};

export default function MenuPage() {
  return <MenuRoutePage />;
}
