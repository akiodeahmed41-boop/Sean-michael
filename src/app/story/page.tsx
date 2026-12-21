import Link from "next/link";
import Image from "next/image";
export const metadata = {
  alternates: { canonical: "/story" },
  openGraph: {
    type: "website",
    url: "/story",
    title: "My story: from the New York Stock Exchange to MedAx Capital",
    description:
      "Sean Michael Murphy's professional story, from earning a securities trading license at 19 to founding First Colonial Group and MedAx Capital.",
    images: [{ url: "/assets/story-hero.png", alt: "New York skyline" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "My story: from the New York Stock Exchange to MedAx Capital",
    description:
      "Sean Michael Murphy's professional story, from earning a securities trading license at 19 to founding First Colonial Group and MedAx Capital.",
    images: ["/assets/story-hero.png"],
  },
  title: "My story: from the New York Stock Exchange to MedAx Capital",
  description:
    "Sean Michael Murphy’s professional story, from earning a securities trading license at 19 to founding First Colonial Group and MedAx Capital.",
};
export default function Page() {
  return (
    <section className="page-view page-shell">
      <div className="page-intro">
        <p className="eyebrow">
          New York <span>/</span> Dallas
        </p>
        <h1>My story</h1>
      </div>
      <div
        className="wide-photo photo story-hero-photo"
        role="img"
        aria-label="New York City skyline at night"
      ></div>
      <div className="story-rows">
        <article className="story-row">
          <h2>A family connection</h2>
          <p>
            In 1971, my mother worked on the floor of the New York Stock
            Exchange. Years later, at 19, I earned my own securities trading
            license and began my career on Wall Street.
          </p>
        </article>
        <aside className="archive-feature">
          <Image
            src="/assets/mom-nyse.png"
            alt="A newspaper clipping about the New York Stock Exchange"
            width={204}
            height={264}
          />
          <div>
            <p className="eyebrow">From the archive</p>
            <h2>My mother and the NYSE</h2>
            <p>
              A piece of family history that sits at the beginning of my Wall
              Street story.
            </p>
          </div>
          <div className="archive-actions">
            <a
              className="cta"
              href="/assets/mom-nyse.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Read the article ↗
            </a>
            <a className="text-link" href="/assets/mom-nyse.pdf" download>
              Download PDF
            </a>
          </div>
        </aside>
        <article className="story-row">
          <h2>Building a business</h2>
          <p>
            I founded First Colonial Group, a boutique investment firm. After
            exiting the business, I became a partner at a global investment
            bank. My work included private placements, mergers and acquisitions.
          </p>
        </article>
        <article className="story-row">
          <h2>A new chapter</h2>
          <p>
            In 2021, I founded MedAx Capital. I’m particularly interested in how
            scientists and entrepreneurs bring new ideas in medicine and
            technology to market.
          </p>
        </article>
      </div>
      <div className="center-link">
        <Link className="text-link" href="/personal">
          Life beyond Wall Street <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
