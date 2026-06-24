type SendMailData = {
  subject: string;
  html: string;
  replyTo?: string;
};

/**
 * Envoi d'email compatible avec l'ancien appel TanStack Start.
 *
 * Pour brancher Resend :
 * 1. Ajoute `RESEND_API_KEY`.
 * 2. Ajoute `FROM_EMAIL` (ex: "La Bicyclette Bleue <no-reply@tondomaine.fr>").
 * 3. Le destinataire est `RESTAURANT_EMAIL` (par défaut lauramontaigne4@gmail.com).
 */
export async function sendMail({ data }: { data: SendMailData }) {
  const res = await fetch("/api/send-mail", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const payload = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      typeof payload.error === "string" ? payload.error : "Erreur d'envoi",
    );
  }

  return payload as { ok: boolean; simulated: boolean };
}
