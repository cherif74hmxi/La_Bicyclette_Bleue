import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BicycleLogo } from "./BicycleLogo";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Nos Services" },
  { to: "/a-propos", label: "À propos" },
  { to: "/actualites", label: "Actualités" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-[var(--cream-soft)]/85 backdrop-blur border-b border-[var(--blue-powder)]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--blue-main)] text-[var(--blue-main)] bg-[var(--cream)] shadow-sm transition group-hover:rotate-[-4deg]">
            <BicycleLogo className="h-7 w-7" />
          </span>
          <span className="font-script text-2xl sm:text-3xl text-[var(--blue-main)] leading-none">
            La Bicyclette Bleue
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm uppercase tracking-wider text-[var(--blue-deep)] hover:text-[var(--blue-main)] transition-colors"
              activeProps={{ className: "text-[var(--blue-main)] font-semibold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/reservation"
            className="rounded-full bg-[var(--blue-main)] px-5 py-2.5 text-sm font-medium uppercase tracking-wider text-[var(--cream-soft)] hover:bg-[var(--blue-deep)] transition-colors shadow-sm"
          >
            Réserver
          </Link>
        </nav>

        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[var(--blue-main)]"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--blue-powder)]/40 bg-[var(--cream-soft)]">
          <nav className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-base text-[var(--blue-deep)] hover:text-[var(--blue-main)]"
                activeProps={{ className: "text-[var(--blue-main)] font-semibold" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/reservation"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[var(--blue-main)] px-5 py-3 text-center text-sm uppercase tracking-wider text-[var(--cream-soft)]"
            >
              Réserver
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}