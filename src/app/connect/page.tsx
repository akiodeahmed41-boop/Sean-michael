import Link from "next/link";
export const metadata = {
  alternates: { canonical: "/connect" },
  openGraph: {
    type: "website",
    url: "/connect",
    title: "Connect with Sean Michael Murphy in Dallas",
    description:
      "Connect with Sean Michael Murphy on LinkedIn for conversations about capital markets, entrepreneurship, life sciences, and leadership.",
    images: [{ url: "/assets/sean-murphy.png", alt: "Sean Michael Murphy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect with Sean Michael Murphy in Dallas",
    description:
      "Connect with Sean Michael Murphy on LinkedIn for conversations about capital markets, entrepreneurship, life sciences, and leadership.",
    images: ["/assets/sean-murphy.png"],
  },
  title: "Connect with Sean Michael Murphy in Dallas",
  description:
    "Connect with Sean Michael Murphy on LinkedIn for conversations about capital markets, entrepreneurship, life sciences, and leadership.",
};
export default function Page() {
  return (
    <section className="page-view page-shell connect-page">
      <div
        className="connect-photo photo portrait"
        role="img"
        aria-label="Portrait of Sean Michael Murphy"
      ></div>
      <div className="connect-copy">
        <p className="eyebrow">Dallas, Texas</p>
        <h1>Connect</h1>
        <p>
          If we’ve crossed paths before, I’d be glad to hear where life has
          taken you. If something you read here sparked a question, I’d welcome
          that conversation, too.
        </p>
        <div className="connect-action">
          <Link
            className="text-link"
            href="https://www.linkedin.com/in/murphyseanmichael/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Find me on LinkedIn <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
