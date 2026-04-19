import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.epochconverter.tools";
const navLinks = [
  { href: "/", label: "Converter" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Epoch Converter, Unix Timestamp to Human Date Tool",
    template: "%s | Epoch Converter",
  },
  description:
    "Convert Unix timestamps to human-readable dates and turn dates into epoch time instantly with a fast, free epoch converter.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "epoch converter",
    "unix timestamp converter",
    "timestamp to date",
    "date to epoch",
    "epoch time converter",
  ],
  openGraph: {
    title: "Epoch Converter, Unix Timestamp to Human Date Tool",
    description:
      "Free online epoch converter for Unix timestamps, milliseconds, and ISO dates.",
    url: "/",
    siteName: "Epoch Converter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Epoch Converter, Unix Timestamp to Human Date Tool",
    description:
      "Convert Unix timestamps and dates in seconds or milliseconds with a clean, fast online tool.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand">
                Epoch Converter
              </Link>
              <nav aria-label="Primary">
                <ul className="nav-list">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <p>© {new Date().getFullYear()} Epoch Converter. Fast, free, and privacy-friendly.</p>
              <div className="footer-links">
                {navLinks.slice(1).map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
