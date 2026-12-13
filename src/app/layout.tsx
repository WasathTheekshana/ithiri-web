import type { Metadata, Viewport } from "next";
import "./globals.css";

const site = "https://ithiri.wasath.site";
const description =
  "Ithiri is a friendly money tracker for Sri Lanka. See what's left this month, let bank SMS log themselves, and keep your money on your own iPhone.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Ithiri: know what's left this month",
    template: "%s · Ithiri",
  },
  description,
  applicationName: "Ithiri",
  authors: [{ name: "Wasath Theekshana" }],
  openGraph: {
    type: "website",
    url: site,
    siteName: "Ithiri",
    title: "Ithiri: know what's left this month",
    description,
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ithiri: know what's left this month",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0d" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
