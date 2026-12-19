import type { Metadata } from "next";
import Link from "next/link";
import Header from "./header";
import StructuredData from "./structured-data";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "./style.css";

export const metadata: Metadata = {
  title: {
    default: "Sean Michael Murphy — Experience. Perspective. Purpose.",
    template: "%s | Sean Michael Murphy",
  },
  description:
    "Sean Michael Murphy is a Wall Street veteran, founder, and writer sharing perspectives on capital markets, entrepreneurship, leadership, and life in Dallas.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  keywords: [
    "Sean Michael Murphy",
    "Wall Street",
    "investment banking",
    "capital markets",
    "entrepreneurship",
    "Dallas",
    "MedAx Capital",
  ],
  authors: [{ name: "Sean Michael Murphy" }],
  creator: "Sean Michael Murphy",
  publisher: "Sean Michael Murphy",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Sean Michael Murphy",
    title: "Sean Michael Murphy — Experience. Perspective. Purpose.",
    description:
      "A Wall Street veteran, founder, and writer sharing perspectives on capital markets, entrepreneurship, and life in Dallas.",
    images: [{ url: "/assets/sean-murphy.png", width: 768, height: 960, alt: "Sean Michael Murphy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sean Michael Murphy — Experience. Perspective. Purpose.",
    description:
      "Perspectives on capital markets, entrepreneurship, leadership, and life in Dallas.",
    images: ["/assets/sean-murphy.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/assets/favicon.png" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <StructuredData />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
        <Header />
        <main>{children}</main>
        <footer>
          <div className="shell">
            <Link className="brand" href="/">
              Sean Michael Murphy
            </Link>
            <span>Dallas, Texas</span>
            <a href="mailto:smurphy@medaxcap.com">Connect ↗</a>
            <div aria-hidden="true" className="w-full text-center text-[10.8vw] leading-none tracking-[-0.065em] opacity-60">
              Sean Murphy
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
