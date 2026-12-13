import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { db, HttpError } from "./firebase";

// Server only. Needs RESEND_API_KEY and UNSUBSCRIBE_SECRET in Vercel's
// environment; MAIL_FROM is optional.

export const SITE = "https://ithiri.wasath.site";
const FROM = process.env.MAIL_FROM ?? "Ithiri <notifications@ithiri.wasath.site>";
// Already public in the privacy policy. Replies to any Ithiri email go here.
const SUPPORT = "wasath.vt@gmail.com";

let client: Resend | undefined;
function resend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new HttpError(503, "Email isn't set up yet.");
  return (client ??= new Resend(key));
}

export const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

const EMAIL = /^[^\s@<>()[\],;:"]{1,64}@[^\s@<>()[\],;:"]{1,190}\.[a-z]{2,}$/i;
export function normalEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && EMAIL.test(email) ? email : null;
}

/** Plain text people typed (names), kept short and without control characters. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// MARK: Unsubscribe

function secret(): string {
  const value = process.env.UNSUBSCRIBE_SECRET;
  if (!value || value.length < 32) throw new HttpError(503, "Email isn't set up yet.");
  return value;
}

export function unsubscribeToken(email: string): string {
  const mac = createHmac("sha256", secret()).update(email).digest("base64url");
  return `${Buffer.from(email).toString("base64url")}.${mac}`;
}

/** The email a token was made for, or null if it was changed. */
export function emailFromToken(token: string): string | null {
  const [encoded, mac] = token.split(".");
  if (!encoded || !mac) return null;
  const email = Buffer.from(encoded, "base64url").toString("utf8");
  const expected = Buffer.from(createHmac("sha256", secret()).update(email).digest("base64url"));
  const given = Buffer.from(mac);
  return given.length === expected.length && timingSafeEqual(given, expected) ? email : null;
}

const suppressed = (email: string) => db().doc(`mailSuppressed/${sha256(email)}`);

export async function isSuppressed(email: string): Promise<boolean> {
  return (await suppressed(email).get()).exists;
}

export async function suppress(email: string): Promise<void> {
  await suppressed(email).set({ at: new Date() });
}

// MARK: Sending

type Message = { to: string; subject: string; heading: string; paragraphs: string[]; button?: { label: string; url: string }; note: string };

async function send(message: Message, idempotencyKey: string): Promise<void> {
  const unsubscribe = `${SITE}/api/unsubscribe?t=${unsubscribeToken(message.to)}`;
  const { error } = await resend().emails.send(
    {
      from: FROM,
      replyTo: SUPPORT,
      to: message.to,
      subject: message.subject,
      html: html(message, unsubscribe),
      text: text(message, unsubscribe),
      headers: {
        "List-Unsubscribe": `<${unsubscribe}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      },
    },
    { idempotencyKey },
  );
  if (error) {
    console.error("Resend:", error.name, error.message);
    throw new HttpError(502, "The email couldn't be sent. Try again in a moment.");
  }
}

function html(m: Message, unsubscribe: string): string {
  const paragraphs = m.paragraphs.map((p) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.5;color:#3a3b3d">${escape(p)}</p>`).join("");
  const button = m.button
    ? `<p style="margin:22px 0 26px"><a href="${escape(m.button.url)}" style="display:inline-block;background:#0A0B0D;color:#F4F4F1;text-decoration:none;font-weight:600;font-size:16px;padding:14px 26px;border-radius:999px">${escape(m.button.label)}</a></p>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#F4F4F1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F1;padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:24px;padding:32px">
<tr><td>
<div style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#C8F36A;margin-bottom:18px"></div>
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#0A0B0D">${escape(m.heading)}</h1>
${paragraphs}${button}
<p style="margin:0;font-size:13px;line-height:1.5;color:#8a8b8d">${escape(m.note)}</p>
</td></tr></table>
<p style="max-width:520px;margin:16px auto 0;font-size:12px;line-height:1.5;color:#8a8b8d">Ithiri, a money tracker made in Sri Lanka. Questions? <a href="mailto:${SUPPORT}" style="color:#8a8b8d">${SUPPORT}</a><br><a href="${escape(unsubscribe)}" style="color:#8a8b8d">Don't email me again</a></p>
</td></tr></table></body></html>`;
}

function text(m: Message, unsubscribe: string): string {
  return [m.heading, "", ...m.paragraphs.flatMap((p) => [p, ""]), m.button ? `${m.button.label}: ${m.button.url}\n` : "", m.note, "", `Don't email me again: ${unsubscribe}`].join("\n");
}

export async function sendInvite(p: { to: string; fromName: string; kind: "group" | "goal"; name: string; joinURL: string; key: string }) {
  const who = p.fromName || "Someone";
  const what = p.kind === "goal" ? `save for ${p.name ? `"${p.name}"` : "a goal"} together` : `split bills${p.name ? ` in "${p.name}"` : ""}`;
  await send(
    {
      to: p.to,
      subject: `${who} invited you to ${what} on Ithiri`,
      heading: `${who} invited you to ${what}`,
      paragraphs: [
        "Ithiri is a money tracker for iPhone. Shared goals and bills are sealed on each iPhone, so only the people in them can read them.",
        `Open this on your iPhone with Ithiri installed. ${who} lets you in once you ask to join.`,
      ],
      button: { label: "Join on Ithiri", url: p.joinURL },
      note: `You got this because ${who} typed this address into Ithiri. If you don't know them, ignore it: nothing happens unless you ask to join. The invite expires in 14 days.`,
    },
    p.key,
  );
}

export async function sendWelcome(p: { to: string; name: string; key: string }) {
  await send(
    {
      to: p.to,
      subject: "Welcome to Ithiri",
      heading: p.name ? `Welcome, ${p.name}` : "Welcome to Ithiri",
      paragraphs: [
        "You're signed in, so you can now save for goals and split bills with other people's iPhones.",
        "What you share is sealed on your iPhone before it leaves, so only the people in a group can read it. Everything else in Ithiri stays on your iPhone.",
        "If something doesn't work or you have an idea, just reply to this email. I read every message.",
      ],
      note: "You got this once, because you signed in to Ithiri for the first time.",
    },
    p.key,
  );
}
