import { caller, adminAuth, db, failure } from "@/lib/server/firebase";
import { cleanText, isSuppressed, sendWelcome } from "@/lib/server/mail";

// POST /api/welcome: the app calls this after every sign-in. Only a new
// account gets the email, and only once.

const NEW_FOR = 2 * 24 * 60 * 60 * 1000;

export async function POST(request: Request) {
  try {
    const user = await caller(request);
    const record = await adminAuth().getUser(user.uid);
    const created = Date.parse(record.metadata.creationTime);
    const email = record.email?.toLowerCase();
    if (!email || !(Date.now() - created < NEW_FOR)) return Response.json({ sent: false });

    // create() fails if it exists, so two sign-ins at once still send one email.
    const state = db().doc(`mailState/${user.uid}`);
    try {
      await state.create({ welcomed: new Date() });
    } catch {
      return Response.json({ sent: false });
    }
    if (await isSuppressed(email)) return Response.json({ sent: false });
    try {
      await sendWelcome({ to: email, name: cleanText(record.displayName?.split(" ")[0], 40), key: `welcome-${user.uid}` });
    } catch (error) {
      await state.delete();
      throw error;
    }
    return Response.json({ sent: true });
  } catch (error) {
    return failure(error);
  }
}
