import type { Metadata } from "next";
import HomeRoutePage from "@/src/route-pages/home";

export const metadata: Metadata = {
  title: "La Bicyclette Bleue — Restaurant à Joyeux, Ain",
  description:
    "Restaurant de campagne dans les Dombes — cuisine française, produits frais et régionaux. Bienvenue à la Bicyclette Bleue.",
  openGraph: {
    title: "La Bicyclette Bleue",
    description:
      "Restaurant de campagne dans les Dombes — cuisine française, produits frais et régionaux.",
  },
};

export default function Home() {
  return <HomeRoutePage />;
}
