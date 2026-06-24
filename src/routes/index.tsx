import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import photoRestau from "../assets/photo_restau.asset.json";
import photoRestauDatant from "../assets/photo_restau_datant.asset.json";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";
import { BicycleLogo, Heart } from "../components/site/BicycleLogo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Bicyclette Bleue — Restaurant à Joyeux, Ain" },
      { name: "description", content: "Restaurant de campagne dans les Dombes — cuisine française, produits frais et régionaux. Bienvenue à la Bicyclette Bleue." },
      { property: "og:title", content: "La Bicyclette Bleue" },
      { property: "og:description", content: "Restaurant de campagne dans les Dombes — cuisine française, produits frais et régionaux." },
    ],
  }),
  component: Index,
});

function Index() {
  const slides = [
    { url: photoRestau.url, alt: "Façade de La Bicyclette Bleue" },
    { url: photoRestauDatant.url, alt: "Le balcon bleu du restaurant au coucher du soleil" },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div>
      {/* Carrousel */}
      <section className="relative h-[60vh] sm:h-[72vh] w-full overflow-hidden">
        {slides.map((s, idx) => (
          <img
            key={s.url}
            src={s.url}
            alt={s.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--blue-deep)]/30 via-transparent to-[var(--cream-soft)]" />
        <button
          aria-label="Précédent"
          onClick={() => setI((v) => (v - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[var(--cream-soft)]/80 text-[var(--blue-main)] hover:bg-[var(--cream-soft)]"
        >‹</button>
        <button
          aria-label="Suivant"
          onClick={() => setI((v) => (v + 1) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[var(--cream-soft)]/80 text-[var(--blue-main)] hover:bg-[var(--cream-soft)]"
        >›</button>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Image ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-2 w-8 rounded-full transition ${idx === i ? "bg-[var(--blue-main)]" : "bg-[var(--cream-soft)]/70"}`}
            />
          ))}
        </div>
      </section>

      {/* Accroche */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center fade-up">
        <div className="flex justify-center gap-8 text-[var(--blue-powder)] mb-6">
          <BicycleLogo className="h-10 w-10 text-[var(--blue-main)]" />
          <Heart className="h-6 w-6 self-center" />
          <BicycleLogo className="h-10 w-10 text-[var(--blue-main)] -scale-x-100" />
        </div>
        <ScriptTitle as="h1">Bienvenue</ScriptTitle>
        <p className="mt-8 text-lg leading-relaxed font-serif-display text-[var(--blue-deep)]">
          Au cœur des Dombes, à Joyeux, La Bicyclette Bleue vous accueille pour partager une
          cuisine de campagne raffinée — pensée autour de produits frais, de saison et de nos
          producteurs voisins. Une halte gourmande, simple et chaleureuse.
        </p>
        <DottedDivider />
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--blue-main)] px-7 py-3 text-sm uppercase tracking-[0.2em] text-[var(--cream-soft)] hover:bg-[var(--blue-deep)] transition shadow-sm"
        >
          Découvrir nos services
        </Link>
      </section>
    </div>
  );
}
