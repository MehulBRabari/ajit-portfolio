import { env } from "../config/env.js";

/**
 * Sends email through an HTTP API (works on Render's free plan, which
 * blocks outbound SMTP ports). Supported providers: Resend, Brevo.
 *
 * @param {{to: string[], subject: string, html: string, text: string, replyTo?: string}} mail
 */
export const sendEmail = async (mail) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    if (env.emailProvider === "brevo") return await sendViaBrevo(mail, controller.signal);
    return await sendViaResend(mail, controller.signal);
  } finally {
    clearTimeout(timer);
  }
};

const fail = async (provider, res) => {
  let detail = "";
  try {
    const body = await res.json();
    detail = body.message || body.error || JSON.stringify(body);
  } catch {
    detail = res.statusText;
  }
  throw new Error(`${provider} ${res.status}: ${detail}`);
};

async function sendViaResend({ to, subject, html, text, replyTo }, signal) {
  if (!env.resendApiKey) throw new Error("RESEND_API_KEY is not configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal,
    headers: {
      Authorization: `Bearer ${env.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.emailFrom,
      to,
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) await fail("Resend", res);
  return res.json(); // { id }
}

async function sendViaBrevo({ to, subject, html, text, replyTo }, signal) {
  if (!env.brevoApiKey) throw new Error("BREVO_API_KEY is not configured");

  // EMAIL_FROM can be "Name <email@x.com>" or just "email@x.com"
  const m = env.emailFrom.match(/^(.*)<(.+)>$/);
  const sender = m ? { name: m[1].trim() || "Portfolio", email: m[2].trim() } : { name: "Portfolio", email: env.emailFrom };

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    signal,
    headers: {
      "api-key": env.brevoApiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender,
      to: to.map((email) => ({ email })),
      subject,
      htmlContent: html,
      textContent: text,
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
    }),
  });
  if (!res.ok) await fail("Brevo", res);
  return res.json(); // { messageId }
}
