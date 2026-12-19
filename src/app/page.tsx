import Link from "next/link";
import Hero from "./hero";
import Album from "./album";
export default function Page() {
  return (
    <>
      <Hero />
      <div className="shell">
        <section className="purpose-section">
          <h2>A life of purpose and perspective.</h2>
          <div className="purpose-grid">
            <Link className="purpose-card" href="/story">
              <span className="card-title">
                My journey <span aria-hidden="true">→</span>
              </span>
              <span className="card-copy">
                How a family connection to the New York Stock Exchange became a
                career of my own.
              </span>
            </Link>
            <Link className="purpose-card" href="/personal">
              <span className="card-title">
                Family &amp; life <span aria-hidden="true">→</span>
              </span>
              <span className="card-copy">
                After more than 30 years in Manhattan, our family found a new
                home in Dallas.
              </span>
            </Link>
            <Link className="purpose-card" href="/giving">
              <span className="card-title">
                Giving back <span aria-hidden="true">→</span>
              </span>
              <span className="card-copy">
                Why I’m interested in the questions people ask at the start of a
                career.
              </span>
            </Link>
          </div>
        </section>
      </div>

      <Album />

      <section className="home-perspectives">
        <div className="page-shell">
          <div className="section-heading">
            <h2>Perspectives</h2>
            <Link className="text-link" href="/perspectives">
              View essays <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="essay-links">
            <Link href="/article">
              <span>30 Years on Wall Street: What Hasn’t Changed</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/perspectives">
              <span>What Building and Selling a Business Taught Me</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/perspectives">
              <span>What Fatherhood Has Taught Me About Leadership</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
