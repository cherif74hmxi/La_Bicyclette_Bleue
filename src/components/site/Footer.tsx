import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { BicycleLogo } from "./BicycleLogo";

export function Footer() {
  return (
    <footer className="mt-24 bg-[var(--blue-deep)] text-[var(--cream-soft)]">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--cream-soft)] text-[var(--cream-soft)]">
              <BicycleLogo className="h-7 w-7" />
            </span>
            <span className="font-script text-3xl">La Bicyclette Bleue</span>
          </div>
          <p className="mt-4 text-sm text-[var(--blue-powder)] font-serif-display italic leading-relaxed">
            Une cuisine de campagne, des produits frais et régionaux, au cœur des Dombes.
          </p>
        </div>

        {/* Liens */}
        <div>
          <h3 className="text-[var(--cream-soft)] text-sm uppercase tracking-[0.2em] mb-4">Liens rapides</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-[var(--blue-powder)]">Accueil</Link></li>
            <li><Link to="/services" className="hover:text-[var(--blue-powder)]">Nos Services</Link></li>
            <li><Link to="/menu" className="hover:text-[var(--blue-powder)]">Notre Carte</Link></li>
            <li><Link to="/a-propos" className="hover:text-[var(--blue-powder)]">À propos</Link></li>
            <li><Link to="/actualites" className="hover:text-[var(--blue-powder)]">Actualités</Link></li>
            <li><Link to="/reservation" className="hover:text-[var(--blue-powder)]">Réserver</Link></li>
          </ul>
        </div>

        {/* Contact + Maps */}
        <div>
          <h3 className="text-[var(--cream-soft)] text-sm uppercase tracking-[0.2em] mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-[var(--blue-powder)]"/> La Bicyclette Bleue, 01800 Joyeux</li>
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-[var(--blue-powder)]"/> <a href="tel:+33474982148" className="hover:text-[var(--blue-powder)]">04 74 98 21 48</a></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-[var(--blue-powder)]"/> <a href="mailto:lauramontaigne4@gmail.com" className="hover:text-[var(--blue-powder)]">lauramontaigne4@gmail.com</a></li>
          </ul>
          {/* TODO: remplacer par l'iframe officiel Google Maps si nécessaire */}
          <div className="mt-5 overflow-hidden rounded-md border border-[var(--blue-powder)]/30">
            <iframe
              title="Carte — La Bicyclette Bleue, Joyeux"
              src="https://www.google.com/maps?q=La+Bicyclette+Bleue+Joyeux+01800&output=embed"
              loading="lazy"
              className="h-44 w-full"
            />
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-[var(--blue-powder)]/50 to-transparent" />
      <p className="py-5 text-center text-xs text-[var(--blue-powder)]">
        © 2026 La Bicyclette Bleue — Tous droits réservés.
      </p>
    </footer>
  );
}