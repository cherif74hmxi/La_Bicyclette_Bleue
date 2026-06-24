import type { Metadata } from "next";
import ReservationRoutePage from "@/src/route-pages/reservation";

export const metadata: Metadata = {
  title: "Réserver une table — La Bicyclette Bleue",
  description: "Réservez votre table à La Bicyclette Bleue à Joyeux (Ain).",
  openGraph: {
    title: "Réserver — La Bicyclette Bleue",
    description: "Réservez votre table en quelques clics.",
  },
};

export default function ReservationPage() {
  return <ReservationRoutePage />;
}
