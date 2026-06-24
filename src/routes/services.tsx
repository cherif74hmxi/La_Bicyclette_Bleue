import { createFileRoute, Link } from "@tanstack/react-router";
import { UtensilsCrossed, Bike, ChefHat, Truck } from "lucide-react";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos Services — La Bicyclette Bleue" },
      { name: "description", content: "Restauration sur place ou à emporter, location de vélo, service traiteur et livraison de repas." },
      { property: "og:title", content: "Nos Services — La Bicyclette Bleue" },
      { property: "og:description", content: "Restauration, location de vélo, traiteur, livraison." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { to: "/menu", icon: UtensilsCrossed, title: "Manger sur place / À emporter", desc: "Découvrez notre carte de saison, à savourer chez nous ou à emporter.", soon: false },
  { to: "/location-velo", icon: Bike, title: "Location de vélo", desc: "Sillonnez les Dombes à vélo au départ du restaurant.", soon: true },
  { to: "/traiteur", icon: ChefHat, title: "Traiteur", desc: "Mariages, anniversaires, repas d'entreprise — sur mesure.", soon: false },
  { to: "/livraison", icon: Truck, title: "Livraison de repas", desc: "Nos plats signature livrés directement chez vous.", soon: true },
] as const;

function ServicesPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <ScriptTitle as="h1">Nos Services</ScriptTitle>
      <p className="mx-auto mt-6 max-w-2xl text-center font-serif-display text-[var(--blue-deep)] text-lg">
        Quatre façons de profiter de la Bicyclette Bleue, du repas au comptoir jusqu'à
        l'événement clé en main.
      </p>
      <DottedDivider />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ to, icon: Icon, title, desc, soon }) => (
          <Link
            key={to}
            to={to}
            className="group relative flex flex-col items-center rounded-xl border border-[var(--blue-powder)]/50 bg-[var(--cream)] p-8 text-center transition hover:-translate-y-1 hover:shadow-md hover:border-[var(--blue-main)]"
          >
            {soon && (
              <span className="absolute top-3 right-3 rounded-full bg-[var(--gold)]/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--blue-deep)]">
                Bientôt
              </span>
            )}
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--blue-main)] text-[var(--blue-main)] bg-[var(--cream-soft)] transition group-hover:bg-[var(--blue-main)] group-hover:text-[var(--cream-soft)]">
              <Icon className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-xl font-serif-display font-semibold text-[var(--blue-main)]">{title}</h3>
            <p className="mt-3 text-sm text-[var(--blue-deep)]/80 leading-relaxed">{desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}