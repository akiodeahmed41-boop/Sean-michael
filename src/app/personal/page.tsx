import Link from "next/link";
export const metadata = {
  alternates: { canonical: "/personal" },
  openGraph: {
    type: "website",
    url: "/personal",
    title: "Life beyond Wall Street: family and Dallas",
    description:
      "A personal look at Sean Michael Murphy's move from Manhattan to Dallas, family life, and curiosity about science reaching patients.",
    images: [{ url: "/assets/family-twins-nyc.png", alt: "Family life in Dallas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Life beyond Wall Street: family and Dallas",
    description:
      "A personal look at Sean Michael Murphy's move from Manhattan to Dallas, family life, and curiosity about science reaching patients.",
    images: ["/assets/family-twins-nyc.png"],
  },
  title: "Life beyond Wall Street: family and Dallas",
  description:
    "A personal look at Sean Michael Murphy’s move from Manhattan to Dallas, family life, and curiosity about science reaching patients.",
};
export default function Page() {
  return (
    <section className="page-view page-shell">
      <div className="personal-intro">
        <p className="eyebrow">Personal</p>
        <h1>Life beyond Wall Street</h1>
        <p>
          For more than 30 years, Manhattan was where I lived and worked. Now
          home is Dallas, where Corinne and I are raising our twins.
        </p>
      </div>
      <div
        className="wide-photo photo dallas"
        role="img"
        aria-label="Sean and Corinne with their twins"
      ></div>
      <div className="personal-columns">
        <article>
          <h2>Family life</h2>
          <p>
            Being a husband and a father is the part of my life I value most.
            It’s also the part I’m most careful to keep private.
          </p>
        </article>
        <article>
          <h2>What I’m curious about</h2>
          <p>
            I keep coming back to the moment when a scientific discovery leaves
            the lab. What does it take for a promising idea to reach a patient?
          </p>
        </article>
      </div>
    </section>
  );
}
