import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JoinInvite from "@/components/JoinInvite";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Join on Ithiri",
  description: "Open an Ithiri invite on your iPhone.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Join() {
  return (
    <>
      <Nav />
      <main id="main" className="legal join">
        <JoinInvite />
      </main>
      <Footer />
    </>
  );
}
