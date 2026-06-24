import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ScriptTitle, DottedDivider } from "../components/site/ScriptTitle";
import { sendMail } from "../lib/send-mail.functions";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Réserver une table — La Bicyclette Bleue" },
      { name: "description", content: "Réservez votre table à La Bicyclette Bleue à Joyeux (Ain)." },
      { property: "og:title", content: "Réserver — La Bicyclette Bleue" },
      { property: "og:description", content: "Réservez votre table en quelques clics." },
    ],
  }),
  component: ReservationPage,
});

function ReservationPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const data = {
      nom: get("nom"),
      telephone: get("telephone"),
      email: get("email"),
      date: get("date"),
      heure: get("heure"),
      adultes: get("adultes"),
      enfants: get("enfants"),
      message: get("message"),
    };

    const html = `
      <h2>Nouvelle réservation</h2>
      <p><b>Nom :</b> ${data.nom}</p>
      <p><b>Téléphone :</b> ${data.telephone}</p>
      <p><b>Email :</b> ${data.email}</p>
      <p><b>Date :</b> ${data.date} — <b>Heure :</b> ${data.heure}</p>
      <p><b>Adultes :</b> ${data.adultes} — <b>Enfants :</b> ${data.enfants || "0"}</p>
      <p><b>Demandes particulières :</b><br/>${data.message?.replace(/\n/g, "<br/>") || "—"}</p>
    `;

    try {
      await sendMail({ data: {
        subject: `Nouvelle réservation — ${data.nom} — ${data.date} ${data.heure}`,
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
      <ScriptTitle as="h1">Réserver une table</ScriptTitle>
      <p className="mt-6 text-center font-serif-display text-[var(--blue-deep)] text-lg">
        Indiquez vos préférences ci-dessous, nous vous recontactons rapidement pour confirmer.
      </p>
      <DottedDivider />

      {status === "ok" ? (
        <div className="rounded-xl border border-[var(--blue-main)] bg-[var(--cream)] p-8 text-center">
          <p className="font-serif-display text-xl text-[var(--blue-main)]">Merci&nbsp;!</p>
          <p className="mt-3 text-[var(--blue-deep)]">
            Votre demande de réservation a bien été envoyée, nous vous recontactons rapidement.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5 bg-[var(--cream)] border border-[var(--blue-powder)]/40 rounded-xl p-6 sm:p-8">
          <Field label="Nom complet *" name="nom" required />
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Téléphone *" name="telephone" type="tel" required />
            <Field label="Email *" name="email" type="email" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Date *" name="date" type="date" required />
            <Field label="Heure / créneau *" name="heure" type="time" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Nombre d'adultes *" name="adultes" type="number" min={1} defaultValue="2" required />
            <Field label="Nombre d'enfants" name="enfants" type="number" min={0} defaultValue="0" />
          </div>
          <FieldArea label="Demandes particulières / allergies" name="message" />
          <label className="flex items-start gap-3 text-sm text-[var(--blue-deep)]">
            <input type="checkbox" required className="mt-1 accent-[var(--blue-main)]" />
            <span>J'accepte que mes données soient utilisées pour traiter cette réservation (RGPD).</span>
          </label>

          {status === "error" && <p className="text-sm text-red-700">Une erreur est survenue : {error}</p>}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-[var(--blue-main)] py-3 text-sm uppercase tracking-[0.2em] text-[var(--cream-soft)] hover:bg-[var(--blue-deep)] transition disabled:opacity-60"
          >
            {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
          </button>
        </form>
      )}
    </section>
  );
}

export function Field({ label, name, type = "text", required, defaultValue, min }: { label: string; name: string; type?: string; required?: boolean; defaultValue?: string; min?: number; }) {
  return (
    <label className="block">
      <span className="block text-sm text-[var(--blue-deep)] mb-1.5">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        min={min}
        className="w-full rounded-md border border-[var(--blue-powder)] bg-[var(--cream-soft)] px-3 py-2 text-[var(--blue-deep)] outline-none focus:border-[var(--blue-main)] focus:ring-2 focus:ring-[var(--blue-main)]/20"
      />
    </label>
  );
}

export function FieldArea({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="block text-sm text-[var(--blue-deep)] mb-1.5">{label}</span>
      <textarea
        name={name}
        rows={4}
        className="w-full rounded-md border border-[var(--blue-powder)] bg-[var(--cream-soft)] px-3 py-2 text-[var(--blue-deep)] outline-none focus:border-[var(--blue-main)] focus:ring-2 focus:ring-[var(--blue-main)]/20"
      />
    </label>
  );
}