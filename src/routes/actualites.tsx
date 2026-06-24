import { createFileRoute } from "@tanstack/react-router";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Actualités — La Bicyclette Bleue" },
      { name: "description", content: "Les dernières actualités, événements et nouveautés du restaurant." },
      { property: "og:title", content: "Actualités — La Bicyclette Bleue" },
      { property: "og:description", content: "Suivez les nouveautés du restaurant." },
    ],
  }),
  component: ActualitesPage,
});

/** Interface pour les futurs posts. Pensée pour être branchée à une API externe plus tard. */
export interface Post {
  id: string;
  title: string;
  date: string;
  image?: string;
  excerpt: string;
  href?: string;
}

const posts: Post[] = [
  { id: "1", title: "Menu d'automne", date: "01 octobre 2025", excerpt: "Champignons, gibier, courges — la nouvelle carte est arrivée." },
  { id: "2", title: "Soirée grenouilles", date: "12 octobre 2025", excerpt: "Une soirée 100 % dombiste autour de notre spécialité." },
  { id: "3", title: "Mariage clé en main", date: "25 octobre 2025", excerpt: "Découvrez notre nouvelle offre traiteur pour vos cérémonies." },
];

function ActualitesPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <ScriptTitle as="h1">Actualités</ScriptTitle>
      <p className="mt-6 text-center font-serif-display text-[var(--blue-deep)] text-lg">
        Nos derniers événements, menus de saison et coulisses du restaurant.
      </p>
      <p className="mt-3 text-center text-xs uppercase tracking-[0.2em] text-[var(--blue-main)]/70">
        Section bientôt alimentée automatiquement
      </p>
      <DottedDivider />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-xl border border-[var(--blue-powder)]/50 bg-[var(--cream)] flex flex-col">
            <div className="aspect-[4/3] bg-gradient-to-br from-[var(--blue-powder)]/40 to-[var(--cream)] flex items-center justify-center text-[var(--blue-main)]/60 text-xs uppercase tracking-wider">
              Image à venir
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-xs uppercase tracking-wider text-[var(--blue-main)]/70">{p.date}</p>
              <h3 className="mt-1 font-serif-display text-xl text-[var(--blue-main)]">{p.title}</h3>
              <p className="mt-2 text-sm text-[var(--blue-deep)]/80 flex-1">{p.excerpt}</p>
              <button className="mt-4 self-start text-sm uppercase tracking-wider text-[var(--blue-main)] hover:text-[var(--blue-deep)]">
                Lire la suite →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}