import Link from "next/link";
export const metadata = {
  alternates: { canonical: "/perspectives" },
  openGraph: {
    type: "website",
    url: "/perspectives",
    title: "Perspectives on capital markets, business, and leadership",
    description:
      "Essays by Sean Michael Murphy on Wall Street, entrepreneurship, fatherhood, technology, and the changing geography of capital.",
    images: [{ url: "/assets/perspectives-wall-street.png", alt: "Wall Street" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perspectives on capital markets, business, and leadership",
    description:
      "Essays by Sean Michael Murphy on Wall Street, entrepreneurship, fatherhood, technology, and the changing geography of capital.",
    images: ["/assets/perspectives-wall-street.png"],
  },
  title: "Perspectives on capital markets, business, and leadership",
  description:
    "Essays by Sean Michael Murphy on Wall Street, entrepreneurship, fatherhood, technology, and the changing geography of capital.",
};
export default function Page() {
  return (
    <section className="page-view page-shell">
      <div className="page-intro">
        <p className="eyebrow">Essays by Sean Michael Murphy</p>
        <h1>Perspectives</h1>
      </div>
      <Link className="featured-essay" href="/article">
        <span
          className="feature-art photo wall-street-feature"
          aria-hidden="true"
        ></span>
        <span className="feature-copy">
          <span className="eyebrow">
            Featured essay <span>/</span> Capital markets
          </span>
          <span className="feature-title">
            30 Years on Wall Street
            <br />
            What Hasn’t Changed
          </span>
          <span className="text-link">
            Read the essay <span aria-hidden="true">→</span>
          </span>
        </span>
      </Link>
      <section className="writing-desk">
        <h2>On my writing desk</h2>
        <div className="desk-list">
          <div className="desk-row">
            <span className="eyebrow">Entrepreneurship</span>
            <span>What Building and Selling a Business Taught Me</span>
          </div>
          <div className="desk-row">
            <span className="eyebrow">Family</span>
            <span>What Fatherhood Has Taught Me About Leadership</span>
          </div>
          <div className="desk-row">
            <span className="eyebrow">Technology</span>
            <span>Artificial Intelligence and the Future of Finance</span>
          </div>
          <div className="desk-row">
            <span className="eyebrow">New York &amp; Dallas</span>
            <span>
              From New York to Dallas: The Changing Geography of Capital
            </span>
          </div>
        </div>
      </section>
    </section>
  );
}
