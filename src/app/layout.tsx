import type { Metadata } from "next";
import Link from "next/link";
import Header from "./header";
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
    "The story and perspectives of Sean Michael Murphy, from Wall Street to Dallas.",
  icons: { icon: "/mark.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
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
          </div>
        </footer>
      </body>
    </html>
  );
}
