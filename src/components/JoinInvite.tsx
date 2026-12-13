"use client";

import { useSyncExternalStore } from "react";

// The invite rides in the part of the link after #, which browsers never
// send to a server. This page only turns it back into an ithiri:// link.
const SHAPE = /^([A-Za-z0-9_-]{1,64})\/([A-Za-z0-9_-]{4,32})\/([A-Za-z0-9_-]{43})$/;

function subscribe(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

function appLink(): string | null {
  const hash = window.location.hash.slice(1);
  return SHAPE.test(hash) ? `ithiri://join/${hash}` : null;
}

export default function JoinInvite() {
  // Undefined while rendering on the server, where there's no hash to read.
  const link = useSyncExternalStore(subscribe, appLink, () => undefined);

  if (link === undefined) return <h1>Opening your invite…</h1>;

  if (link === null) {
    return (
      <>
        <h1>This invite link doesn&apos;t work</h1>
        <p>It may have been cut off. Open the whole link from the email on your iPhone, or ask for a new invite.</p>
      </>
    );
  }

  return (
    <>
      <h1>You&apos;re invited</h1>
      <p>Open this on your iPhone with Ithiri installed. You ask to join, and someone in the group lets you in.</p>
      <p className="join-actions">
        <a className="btn btn-ink" href={link}>
          Open in Ithiri
        </a>
      </p>
      <h2>Don&apos;t have Ithiri yet?</h2>
      <p>
        Ithiri is in beta for now. Ask the person who invited you to add you as a tester. Once it&apos;s on your iPhone, come
        back to this email and tap the button again. The invite works for 14 days.
      </p>
    </>
  );
}
