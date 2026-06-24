import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";
import { sendMail } from "../lib/send-mail.functions";
import { Field, FieldArea } from "./reservation";

export const Route = createFileRoute("/traiteur")({
  head: () => ({
    meta: [
      { title: "Service Traiteur — La Bicyclette Bleue" },
      { name: "description", content: "Mariages, anniversaires, repas d'entreprise : demandez votre devis traiteur." },
      { property: "og:title", content: "Service Traiteur — La Bicyclette Bleue" },
      { property: "og:description", content: "Demandez un devis pour votre événement." },
    ],
  }),
  component: TraiteurPage,
});

function TraiteurPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const all = (k: string) => f.getAll(k).map(String).join(", ");

    const data = {
      nom: get("nom"),
      telephone: get("telephone"),
      email: get("email"),
      type: get("type"),
      date: get("date"),
      convives: get("convives"),
      prestations: all("prestations"),
      budget: get("budget"),
      message: get("message"),
    };

    const html = `
      <h2>Demande de devis traiteur</h2>
      <p><b>Nom :</b> ${data.nom}</p>
      <p><b>Téléphone :</b> ${data.telephone}</p>
      <p><b>Email :</b> ${data.email}</p>
      <p><b>Type d'événement :</b> ${data.type}</p>
      <p><b>Date :</b> ${data.date} — <b>Convives :</b> ${data.convives}</p>
      <p><b>Prestations :</b> ${data.prestations || "—"}</p>
      <p><b>Budget indicatif :</b> ${data.budget || "—"}</p>
      <p><b>Détails :</b><br/>${data.message?.replace(/\n/g, "<br/>") || "—"}</p>
    `;

    try {
      await sendMail({ data: {
        subject: `Demande de devis traiteur — ${data.nom} — ${data.date}`,
        html,
        replyTo: data.email,
      }});
      setStatus("ok");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <ScriptTitle as="h1">Service Traiteur</ScriptTitle>
      <p className="mt-6 text-center font-serif-display text-[var(--blue-deep)] text-lg">
        Nous accompagnons vos mariages, anniversaires, repas de famille ou d'entreprise —
        une cuisine sur mesure, partout dans les Dombes.
      </p>
      <DottedDivider />

      {status === "ok" ? (
        <div className="rounded-xl border border-[var(--blue-main)] bg-[var(--cream)] p-8 text-center">
          <p className="font-serif-display text-xl text-[var(--blue-main)]">Merci pour votre demande&nbsp;!</p>
          <p className="mt-3 text-[var(--blue-deep)]">
            Nous revenons vers vous très vite avec une proposition adaptée à votre événement.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5 bg-[var(--cream)] border border-[var(--blue-powder)]/40 rounded-xl p-6 sm:p-8">
          <Field label="Nom *" name="nom" required />
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Téléphone *" name="telephone" type="tel" required />
            <Field label="Email *" name="email" type="email" required />
          </div>
          <label className="block">
            <span className="block text-sm text-[var(--blue-deep)] mb-1.5">Type d'événement *</span>
            <select name="type" required className="w-full rounded-md border border-[var(--blue-powder)] bg-[var(--cream-soft)] px-3 py-2 text-[var(--blue-deep)] focus:border-[var(--blue-main)] focus:ring-2 focus:ring-[var(--blue-main)]/20">
              <option value="">— Sélectionner —</option>
              <option>Mariage</option>
              <option>Anniversaire</option>
              <option>Repas d'entreprise</option>
              <option>Réunion de famille</option>
              <option>Autre</option>
            </select>
          </label>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Date de l'événement" name="date" type="date" />
            <Field label="Nombre approximatif de convives" name="convives" type="number" min={1} />
          </div>

          <fieldset>
            <legend className="text-sm text-[var(--blue-deep)] mb-2">Type de prestation</legend>
            <div className="grid sm:grid-cols-3 gap-2 text-sm text-[var(--blue-deep)]">
              {[
                "Livraison des plats",
                "Service sur place",
                "Mise à disposition de vaisselle",
              ].map((p) => (
                <label key={p} className="flex items-center gap-2 rounded-md border border-[var(--blue-powder)]/50 bg-[var(--cream-soft)] px-3 py-2">
                  <input type="checkbox" name="prestations" value={p} className="accent-[var(--blue-main)]" /> {p}
                </label>
              ))}
            </div>
          </fieldset>

          <Field label="Budget indicatif (optionnel)" name="budget" />
          <FieldArea label="Message / détails" name="message" />

          <label className="flex items-start gap-3 text-sm text-[var(--blue-deep)]">
            <input type="checkbox" required className="mt-1 accent-[var(--blue-main)]" />
            <span>J'accepte que mes données soient utilisées pour traiter cette demande (RGPD).</span>
          </label>

          {status === "error" && <p className="text-sm text-red-700">Une erreur est survenue : {error}</p>}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-[var(--blue-main)] py-3 text-sm uppercase tracking-[0.2em] text-[var(--cream-soft)] hover:bg-[var(--blue-deep)] transition disabled:opacity-60"
          >
            {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande de devis"}
          </button>
        </form>
      )}
    </section>
  );
}