import { NextResponse } from "next/server";

type SendMailData = {
  subject?: string;
  html?: string;
  replyTo?: string;
};

function validate(data: unknown) {
  const payload = data as SendMailData;
  if (!payload?.subject || !payload?.html) {
    throw new Error("subject et html requis");
  }

  return {
    subject: payload.subject,
    html: payload.html,
    replyTo: payload.replyTo,
  };
}

export async function POST(request: Request) {
  try {
    const data = validate(await request.json());
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const RESTAURANT_EMAIL =
      process.env.RESTAURANT_EMAIL ?? "lauramontaigne4@gmail.com";
    const FROM_EMAIL =
      process.env.FROM_EMAIL ?? "La Bicyclette Bleue <onboarding@resend.dev>";

    if (!RESEND_API_KEY) {
      console.warn(
        "[sendMail] RESEND_API_KEY absent - email non envoye (mode dev).",
      );
      console.info("[sendMail] A envoyer:", { to: RESTAURANT_EMAIL, ...data });
      return NextResponse.json({ ok: true, simulated: true });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [RESTAURANT_EMAIL],
        subject: data.subject,
        html: data.html,
        reply_to: data.replyTo,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: `Resend error: ${res.status} ${text}` },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, simulated: false });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Erreur inconnue" },
      { status: 400 },
    );
  }
}
