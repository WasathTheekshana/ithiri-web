import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type DecodedIdToken } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// Server only: imported by route handlers, never by a page or component.
// FIREBASE_SERVICE_ACCOUNT is the service account JSON from the Firebase
// console, pasted as is or base64 encoded, set in Vercel's environment.

function app(): App {
  const existing = getApps()[0];
  if (existing) return existing;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();
  if (!raw) throw new HttpError(503, "Email isn't set up yet.");
  const json = JSON.parse(raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
  return initializeApp({ credential: cert(json), projectId: json.project_id });
}

export const adminAuth = () => getAuth(app());
export const db = () => getFirestore(app());

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/** The signed-in Ithiri user making the request, from their Firebase ID token. */
export async function caller(request: Request): Promise<DecodedIdToken> {
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) throw new HttpError(401, "Sign in first.");
  const auth = adminAuth();
  try {
    return await auth.verifyIdToken(token, true);
  } catch {
    throw new HttpError(401, "Your sign-in has expired. Sign in again.");
  }
}

/** Turns an error into the JSON the app shows, without leaking internals. */
export function failure(error: unknown): Response {
  if (error instanceof HttpError) return Response.json({ error: error.message }, { status: error.status });
  console.error(error);
  return Response.json({ error: "Something went wrong. Try again in a moment." }, { status: 500 });
}
