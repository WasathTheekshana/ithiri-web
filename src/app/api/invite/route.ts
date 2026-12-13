import { Timestamp } from "firebase-admin/firestore";
import { caller, db, failure, HttpError } from "@/lib/server/firebase";
import { cleanText, isSuppressed, normalEmail, sendInvite, sha256, SITE } from "@/lib/server/mail";

// POST /api/invite: someone in a shared group or goal invites a friend by email.
// It saves an invitation the friend's Ithiri shows when they sign in with that
// email, and emails them a link to join. The link only lets them ask to join;
// someone in the group still has to let them in.

const LINK = /^ithiri:\/\/join\/([A-Za-z0-9_-]{1,64})\/([A-Za-z0-9_-]{4,32})\/([A-Za-z0-9_-]{43})$/;
const DAY = 24 * 60 * 60 * 1000;
const PER_DAY = 20;
const RESEND_AFTER = 60 * 60 * 1000;
const KEEP = 14 * DAY;

export async function POST(request: Request) {
  try {
    const user = await caller(request);
    const body = await request.json().catch(() => null);
    const to = normalEmail(body?.email);
    if (!to) throw new HttpError(400, "That doesn't look like an email address.");
    if (user.email && user.email.toLowerCase() === to) throw new HttpError(400, "That's your own email.");
    const match = typeof body?.link === "string" ? LINK.exec(body.link) : null;
    if (!match) throw new HttpError(400, "That invite link isn't valid.");
    const [link, space, invite, secret] = match;
    const name = cleanText(body?.name, 60);
    const fromName = cleanText(user.name, 60) || cleanText(body?.fromName, 60);

    const spaceDoc = await db().doc(`spaces/${space}`).get();
    const members: unknown = spaceDoc.get("members");
    if (!spaceDoc.exists || !Array.isArray(members) || !members.includes(user.uid)) {
      throw new HttpError(403, "Only people in this group can invite others.");
    }
    const kind = spaceDoc.get("kind") === "goal" ? "goal" : "group";

    // At most PER_DAY invites a day per person, so this can't be used to spam.
    const limit = db().doc(`mailLimits/${user.uid}`);
    const today = new Date().toISOString().slice(0, 10);
    await db().runTransaction(async (tx) => {
      const current = await tx.get(limit);
      const count = current.get("day") === today ? Number(current.get("count") ?? 0) : 0;
      if (count >= PER_DAY) throw new HttpError(429, "That's a lot of invites for one day. Try again tomorrow.");
      tx.set(limit, { day: today, count: count + 1 });
    });

    // One invitation per person per group: inviting again refreshes it.
    const ref = db().doc(`invitations/${sha256(`${space}:${to}`).slice(0, 32)}`);
    const previous = await ref.get();
    const lastEmailed = (previous.get("emailedAt") as Timestamp | undefined)?.toMillis() ?? 0;
    const now = Date.now();
    await ref.set({
      to,
      from: user.uid,
      fromName,
      kind,
      name,
      space,
      link,
      created: Timestamp.fromMillis(now),
      expires: Timestamp.fromMillis(now + KEEP),
      ...(lastEmailed ? { emailedAt: Timestamp.fromMillis(lastEmailed) } : {}),
    });

    let emailed = false;
    if (now - lastEmailed > RESEND_AFTER && !(await isSuppressed(to))) {
      await sendInvite({
        to,
        fromName,
        kind,
        name,
        // The part after # never reaches a server, not even this one.
        joinURL: `${SITE}/join#${space}/${invite}/${secret}`,
        key: `invite-${ref.id}-${Math.floor(now / RESEND_AFTER)}`,
      });
      await ref.update({ emailedAt: Timestamp.fromMillis(now) });
      emailed = true;
    }
    return Response.json({ emailed });
  } catch (error) {
    return failure(error);
  }
}
