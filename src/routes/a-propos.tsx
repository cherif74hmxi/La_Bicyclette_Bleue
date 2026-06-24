import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";
import photoRestau from "../assets/photo_restau.asset.json";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — La Bicyclette Bleue" },
      { name: "description", content: "Découvrez notre restaurant de campagne dans les Dombes, à Joyeux." },
      { property: "og:title", content: "À propos — La Bicyclette Bleue" },
      { property: "og:description", content: "Un restaurant de campagne, une équipe passionnée." },
      { property: "og:image", content: photoRestau.url },
      { name: "twitter:image", content: photoRestau.url },
    ],
  }),
  component: AProposPage,
});

const avis = [
  { name: "Estelle C.", text: "Un endroit super, une cuisine originale, raffinée et très soignée. Le prix du menu est très abordable. Service agréable, accueil chaleureux. On recommande vraiment !", rating: 5 },
  { name: "Steve B.", text: "Excellent restaurant où nous avons mangé les cuisses de grenouilles. Elles sont fraîches et cuisinées avec savoir-faire et amour. Le gratin qui les accompagne est une tuerie. L'équipe nous a reçus professionnellement et a pris le temps d'échanger avec nous.", rating: 5 },
  { name: "Véronique C.", text: "Les plats des Dombes et de la Bresse aux grandes saveurs. Toujours accueillis avec le sourire et la bonne humeur. Une table où l'on ne manque pas d'aller.", rating: 5 },
  { name: "Jean-Luc T.", text: "Bel endroit comme on les aime, carte et cuisine gourmandes, service aux petits soins malgré notre retard ce samedi midi. Un moment partagé entre amis, une parenthèse hors du temps. Une belle adresse dans les Dombes.", rating: 5 },
  { name: "Laurence G.", text: "Tout était parfait, un peu cher, sinon très bon.", rating: 5 },
  { name: "Nath M.", text: "Belle et grande terrasse, les grenouilles sont excellentes !", rating: 5 },
  { name: "Margaux", text: "Très bon accueil, produits frais de qualité. Excellent à tous les niveaux. Heureusement qu'il reste encore de bonnes tables — celle-ci en fait partie.", rating: 5 },
  { name: "Joséphine", text: "Bel endroit pour une halte gourmande dans les Dombes.", rating: 5 },
  { name: "Dominique E.", text: "Très beau cadre, service agréable, belle terrasse et très bons plats. Le carpaccio de truite, un régal ! Les grenouilles avec un gratin dauphinois copieux. On ressort en ayant très bien mangé.", rating: 5 },
  { name: "Peter", text: "Un déjeuner dans le jardin avec un délicieux marbré de canard et foie gras et un Saint-Véran bien frais, suivi d'une poularde « Perle des Dombes » à la crème de Bresse et aux morilles. Cuisine excellente et service efficace. Nous reviendrons assurément, même en faisant un grand détour.", rating: 5 },
  { name: "Thérèse D.", text: "Bon accueil, bon service et excellentes grenouilles.", rating: 5 },
  { name: "Igor R.", text: "Très, très bon et un accueil très chaleureux !", rating: 5 },
];

function AProposPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <ScriptTitle as="h1">À propos</ScriptTitle>
      <DottedDivider />

      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div className="overflow-hidden rounded-2xl border-4 border-[var(--cream)] shadow-lg">
          <img src={photoRestau.url} alt="La Bicyclette Bleue, façade du restaurant" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="font-serif-display text-3xl text-[var(--blue-main)] mb-4">Notre maison</h2>
          <p className="text-[var(--blue-deep)] leading-relaxed mb-4">
            {/* Texte placeholder — à remplacer par la véritable présentation du restaurant. */}
            Nichée au cœur des Dombes, à Joyeux, La Bicyclette Bleue est une halte gourmande
            où l'on prend le temps. Notre cuisine est portée par les saisons et par les
            producteurs voisins — un travail simple, sincère, du marché à l'assiette.
          </p>
          <p className="text-[var(--blue-deep)] leading-relaxed">
            Une grande salle lumineuse, un balcon bleu emblématique, et une équipe qui aime
            accueillir. Que ce soit pour un repas en amoureux, en famille, ou un événement
            sur mesure, on s'y sent vite chez soi.
          </p>
        </div>
      </div>

      <DottedDivider className="mt-16" />

      {/* Avis Google */}
      <div className="text-center">
        <h2 className="font-script text-5xl text-[var(--blue-main)]">Avis Google</h2>
        <div className="mt-4 flex items-center justify-center gap-3 text-[var(--blue-main)]">
          {[...Array(4)].map((_, i) => <Star key={i} className="h-6 w-6 fill-current" />)}
          <span className="relative inline-block h-6 w-6">
            <Star className="absolute inset-0 h-6 w-6 text-[var(--blue-main)]/30 fill-current" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: "20%" }}>
              <Star className="h-6 w-6 fill-current" />
            </span>
          </span>
          <span className="font-serif-display text-2xl">4,2/5</span>
        </div>
        <p className="text-sm text-[var(--blue-deep)]/70 mt-1">+1000 avis</p>
        <a
          /* TODO: remplacer par le vrai lien Google Maps des avis */
          href="https://www.google.com/search?q=La+Bicyclette+Bleue+Joyeux+avis"
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-block rounded-full bg-[var(--blue-main)] px-6 py-2.5 text-sm uppercase tracking-wider text-[var(--cream-soft)] hover:bg-[var(--blue-deep)]"
        >
          Voir nos avis sur Google
        </a>
      </div>

      <div
        className="mt-10 group relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex w-max gap-5 animate-marquee group-hover:[animation-play-state:paused]">
          {[...avis, ...avis].map((a, idx) => (
            <article
              key={`${a.name}-${idx}`}
              className="w-80 shrink-0 rounded-xl bg-[var(--cream)] border border-[var(--blue-powder)]/50 p-6"
            >
              <div className="flex gap-1 text-[var(--gold)]">
                {[...Array(a.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-3 text-sm text-[var(--blue-deep)] italic">« {a.text} »</p>
              <p className="mt-3 text-xs uppercase tracking-wider text-[var(--blue-main)]">{a.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}