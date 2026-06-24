import type { Metadata } from "next";
import ServicesRoutePage from "@/src/route-pages/services";

export const metadata: Metadata = {
  title: "Nos Services — La Bicyclette Bleue",
  description:
    "Restauration sur place ou à emporter, location de vélo, service traiteur et livraison de repas.",
  openGraph: {
    title: "Nos Services — La Bicyclette Bleue",
    description: "Restauration, location de vélo, traiteur, livraison.",
  },
};

export default function ServicesPage() {
  return <ServicesRoutePage />;
}
