import { createFileRoute, Link } from "@tanstack/react-router";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";
import { BicycleLogo } from "../components/site/BicycleLogo";

export const Route = createFileRoute("/location-velo")({
  head: () => ({
    meta: [
      { title: "Location de vélo — La Bicyclette Bleue" },
      { name: "description", content: "Service de location de vélo dans les Dombes — bientôt disponible." },
      { property: "og:title", content: "Location de vélo — La Bicyclette Bleue" },
      { property: "og:description", content: "Bientôt disponible." },
    ],
  }),
  component: SoonPage,
});

function SoonPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <ScriptTitle as="h1">Location de vélo</ScriptTitle>
      <DottedDivider />
      <BicycleLogo className="mx-auto h-24 w-24 text-[var(--blue-main)]" />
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