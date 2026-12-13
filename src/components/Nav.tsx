"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** The bar frosts once the page moves, like the app's own top bars. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="nav" data-scrolled={scrolled}>
      <div className="page nav-inner">
        <Link href="/" className="brand" aria-label="Ithiri home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/app-icon.png" alt="" width={34} height={34} />
          Ithiri
        </Link>
        <nav className="nav-links" aria-label="Main">
          <Link className="hide-sm" href="/#together">
            Save together
          </Link>
          <Link className="hide-sm" href="/#how">
            How it works
          </Link>
          <Link className="hide-sm" href="/#privacy">
            Privacy
          </Link>
          <Link className="btn btn-volt" href="/#maker">
            Say hello
          </Link>
        </nav>
      </div>
    </header>
  );
}
