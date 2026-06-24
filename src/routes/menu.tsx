import { createFileRoute, Link } from "@tanstack/react-router";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";
import { Phone } from "lucide-react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Notre Carte — La Bicyclette Bleue" },
      { name: "description", content: "Entrées, plats, fromages, desserts et vins au verre — produits frais et régionaux." },
      { property: "og:title", content: "Notre Carte — La Bicyclette Bleue" },
      { property: "og:description", content: "Une carte de saison, des produits frais et régionaux." },
    ],
  }),
  component: MenuPage,
});

function Section({ title, price, note, items }: { title: string; price?: string; note?: string; items: Array<{ name: string; sub?: string; supp?: string }> }) {
  return (
    <div className="mt-12">
      <h2 className="font-script text-4xl sm:text-5xl text-[var(--blue-main)] text-center">
        {title}{price ? <span className="font-serif-display text-2xl sm:text-3xl"> : {price}</span> : null}
      </h2>
      {note && <p className="mt-2 text-center text-sm italic text-[var(--blue-main)]/80">{note}</p>}
      <ul className="mx-auto mt-6 max-w-2xl space-y-3 text-[var(--blue-deep)]">
        {items.map((it) => (
          <li key={it.name} className="text-center">
            <p className="font-serif-display text-lg">
              {it.name}
              {it.supp && <span className="text-[var(--blue-main)] font-semibold"> ({it.supp})</span>}
            </p>
            {it.sub && <p className="text-xs italic text-[var(--blue-deep)]/70">{it.sub}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function WineRow({ items }: { items: Array<{ name: string; price: string }> }) {
  return (
    <ul className="mx-auto mt-6 max-w-xl space-y-2 text-[var(--blue-deep)]">
      {items.map((w) => (
        <li key={w.name} className="menu-row font-serif-display text-lg">
          <span>{w.name}</span>
          <span className="dots" />
          <span className="font-semibold text-[var(--blue-main)]">{w.price}</span>
        </li>
      ))}
    </ul>
  );
}

function MenuPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 bg-[var(--cream)]/40">
      <ScriptTitle as="h1">Notre Carte</ScriptTitle>
      <p className="mx-auto mt-6 max-w-2xl text-center font-serif-display text-[var(--blue-deep)] italic">
        Nous prenons plaisir à travailler des produits frais et régionaux. Parfois certains
        peuvent manquer à la carte, nous vous remercions de votre compréhension.
      </p>
      <DottedDivider />

      <Section
        title="Nos entrées"
        price="15,00 €"
        items={[
          { name: "Crème brûlée au chèvre, jambon cru et son sorbet" },
          { name: "Duo de tartare de carpe et truite et son pain de carpe fumée" },
          { name: "Œuf parfait façon Meurette : écume (mousse) de Joyeux, son cœur coulant" },
          { name: "Foie gras saisi à la minute, jus corsé au porto de vieille réserve", supp: "Supplément 3,50 €" },
          { name: "Salade Joyeuse de la Bicyclette Bleue", sub: "Salade verte, tomate, mozzarella, pomme de terre, œuf dur, jambon cru" },
        ]}
      />

      <DottedDivider />

      <Section
        title="Nos plats"
        price="23,50 €"
        note="Tous nos plats, excepté le poisson, sont accompagnés de notre gratin dauphinois"
        items={[
          { name: "Poulet Fermier à la crème de Bresse", supp: "Supplément 4 € si Morilles" },
          { name: "Cassolette de grenouilles en persillade — 280 g", supp: "Supplément 4 €" },
          { name: "Pavé de Rumsteck, sauce « Beurre maître d'hôtel » ou sauce au poivre" },
          { name: "Duo de filet de truites et de carpes gratiné sur son lit de petits légumes (avec riz)" },
          { name: "L'andouillette artisanale signature La Bicyclette Bleue, gratin d'or fin à la moutarde" },
          { name: "Soufflé de brochet de la maison Giraudet, velouté signature, gratiné à cœur et son riz" },
        ]}
      />

      <DottedDivider />

      <Section
        title="Nos fromages"
        price="7,00 €"
        items={[
          { name: "Fromage blanc fermier accompagné de sa crème et de sa confiture maison" },
          { name: "Duo de chèvre et un fromage fermier (GAEC) selon arrivage" },
        ]}
      />

      <DottedDivider />

      <Section
        title="Nos desserts"
        price="9,00 €"
        note="Les desserts sont à choisir à la prise de commande"
        items={[
          { name: "Mousse au chocolat" },
          { name: "Crème brûlée à la vanille" },
          { name: "Farandole de mini desserts" },
          { name: "Pain perdu brioche « souvenir d'enfance » à la fleur de sel et glace vanille" },
          { name: "Véritable Baba bouchon imbibé au Rhum Ambré, chantilly vanillée maison" },
          { name: "Baba au whisky Pure Malt et sa mousseline légère de marrons d'Ardèche" },
          { name: "Cœur coulant au chocolat noir intense, crème anglaise et sa glace vanille" },
          { name: "Coupe de glace", sub: "Parfums : citron, fraise, fruits de la passion, cassis, vanille, chocolat, café" },
        ]}
      />

      <DottedDivider />

      {/* Vins au verre */}
      <div className="mt-12">
        <ScriptTitle as="h2">Vins au verre</ScriptTitle>
      </div>

      <div className="grid gap-10 md:grid-cols-3 mt-10">
        <div>
          <h3 className="font-serif-display text-xl text-center uppercase tracking-wider text-[var(--blue-main)] border-b border-[var(--blue-powder)]/60 pb-2">Les Rouges</h3>
          <WineRow items={[
            { name: "Côtes du Rhône", price: "7,00 €" },
            { name: "Manicle", price: "8,00 €" },
            { name: "Saint-Joseph", price: "8,50 €" },
            { name: "Saint-Émilion", price: "9,50 €" },
          ]}/>
        </div>
        <div>
          <h3 className="font-serif-display text-xl text-center uppercase tracking-wider text-[var(--blue-main)] border-b border-[var(--blue-powder)]/60 pb-2">Les Blancs</h3>
          <WineRow items={[
            { name: "Chardonnay de Bugey", price: "7,00 €" },
            { name: "Viognier", price: "7,00 €" },
            { name: "Manicle", price: "8,00 €" },
            { name: "Saint-Véran", price: "8,50 €" },
            { name: "Jurançon (moelleux)", price: "8,50 €" },
          ]}/>
        </div>
        <div>
          <h3 className="font-serif-display text-xl text-center uppercase tracking-wider text-[var(--blue-main)] border-b border-[var(--blue-powder)]/60 pb-2">Les Rosés</h3>
          <WineRow items={[
            { name: "Rosé du moment", price: "7,00 €" },
            { name: "Puech Haut", price: "8,50 €" },
            { name: "Côtes de Provence", price: "8,00 €" },
          ]}/>
        </div>
      </div>

      <DottedDivider />

      {/* CTA */}
      <div className="flex flex-col items-center gap-6 mt-10">
        <Link
          to="/reservation"
          className="rounded-full bg-[var(--blue-main)] px-8 py-3 text-sm uppercase tracking-[0.2em] text-[var(--cream-soft)] hover:bg-[var(--blue-deep)] transition"
        >
          Réserver une table
        </Link>
        <a
          href="tel:+33474982148"
          className="inline-flex items-center gap-2 text-[var(--blue-main)] hover:text-[var(--blue-deep)] font-serif-display"
        >
          <Phone className="h-4 w-4" /> Commander à emporter — 04 74 98 21 48
        </a>
        <p className="text-xs text-center text-[var(--blue-deep)]/70 max-w-md">
          Pour les commandes à emporter, appelez-nous directement.
        </p>
      </div>
    </section>
  );
}