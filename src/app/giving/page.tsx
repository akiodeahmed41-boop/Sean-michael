import Link from "next/link";
export const metadata = {
  alternates: { canonical: "/giving" },
  openGraph: {
    type: "website",
    url: "/giving",
    title: "Giving back through mentorship",
    description:
      "Sean Michael Murphy shares why mentorship and thoughtful questions matter at the start of a career.",
    images: [{ url: "/assets/broadway-wall-street.png", alt: "Broadway and Wall Street" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Giving back through mentorship",
    description:
      "Sean Michael Murphy shares why mentorship and thoughtful questions matter at the start of a career.",
    images: ["/assets/broadway-wall-street.png"],
  },
  title: "Giving back through mentorship",
  description:
    "Sean Michael Murphy shares why mentorship and thoughtful questions matter at the start of a career.",
};
export default function Page() {
  return (
    <section className="page-view page-shell giving-page">
      <div
        className="giving-art photo new-york"
        role="img"
        aria-label="71 Broadway in New York"
      ></div>
      <div className="giving-copy">
        <p className="eyebrow">
          Community <span>/</span> Mentorship
        </p>
        <h1>Giving back</h1>
        <p className="eyebrow question-label">A place to begin</p>
        <h2>What would you ask someone who started on Wall Street at 19?</h2>
        <p>
          I’d start with a question about people. Who took the time to explain
          something you were embarrassed to ask about?
        </p>
        <p>
          That’s where I think mentorship begins. A conversation can give
          someone early in a career the confidence to ask a second question, and
          the language to ask it well.
        </p>
        <Link className="text-link" href="/connect">
          Get in touch <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
