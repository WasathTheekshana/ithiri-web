import Link from "next/link";

export const supportEmail = "wasath.vt@gmail.com";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page footer-inner">
        <span>© 2026 Wasath Theekshana. Made in Sri Lanka.</span>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <a href={`mailto:${supportEmail}?subject=Ithiri`}>Support</a>
        </nav>
      </div>
    </footer>
  );
}
