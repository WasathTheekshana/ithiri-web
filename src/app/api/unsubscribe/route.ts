import { emailFromToken, suppress } from "@/lib/server/mail";

// The "Don't email me again" link. GET only shows a button, because mail
// scanners open links on their own; the POST (the button, or a mail app's
// one-click unsubscribe) is what stops the emails.

function page(title: string, body: string, form?: string): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} · Ithiri</title></head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#F4F4F1;color:#0A0B0D;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:24px">
<main style="max-width:440px;background:#fff;border-radius:24px;padding:32px">
<h1 style="margin:0 0 12px;font-size:24px">${title}</h1><p style="margin:0 0 20px;line-height:1.5;color:#3a3b3d">${body}</p>${form ?? ""}
</main></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}

const invalid = () => page("That link doesn't work", "It may have been cut off. Copy the whole link from the email and try again.");
const token = (request: Request) => new URL(request.url).searchParams.get("t") ?? "";
const check = (t: string) => {
  try {
    return emailFromToken(t);
  } catch {
    return null;
  }
};

export async function GET(request: Request) {
  const t = token(request);
  if (!check(t)) return invalid();
  return page(
    "Stop Ithiri emails?",
    "You won't get invitations or other emails from Ithiri at this address. Invitations still show up in the app if you use it.",
    `<form method="post" action="/api/unsubscribe?t=${encodeURIComponent(t)}"><button style="border:0;background:#0A0B0D;color:#F4F4F1;font-size:16px;font-weight:600;padding:14px 26px;border-radius:999px;cursor:pointer">Don't email me again</button></form>`,
  );
}

export async function POST(request: Request) {
  const email = check(token(request));
  if (!email) return invalid();
  await suppress(email);
  return page("Done", "Ithiri won't email this address again.");
}
