import { createFileRoute, Link } from "@tanstack/react-router";
import { Truck } from "lucide-react";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";

export const Route = createFileRoute("/livraison")({
  head: () => ({
    meta: [
      { title: "Livraison de repas — La Bicyclette Bleue" },
      { name: "description", content: "Livraison de nos plats signature — bientôt disponible." },
      { property: "og:title", content: "Livraison de repas — La Bicyclette Bleue" },
      { property: "og:description", content: "Bientôt disponible." },
    ],
  }),
  component: SoonPage,
});

function SoonPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <ScriptTitle as="h1">Livraison de repas</ScriptTitle>
      <DottedDivider />
      <Truck className="mx-auto h-20 w-20 text-[var(--blue-main)]" />
      <p className="mt-8 font-serif-display text-2xl text-[var(--blue-main)]">Bientôt disponible</p>
      <p className="mt-3 text-[var(--blue-deep)]">
        Ce service arrive prochainement, revenez bientôt&nbsp;!
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-[var(--blue-main)] px-6 py-2.5 text-sm uppercase tracking-wider text-[var(--cream-soft)] hover:bg-[var(--blue-deep)]"
      >
        Retour à l'accueil
      </Link>
    </section>
  );
}