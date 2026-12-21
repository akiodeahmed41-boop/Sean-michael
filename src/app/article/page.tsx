import Link from "next/link";
export const metadata = {
  title: "30 Years on Wall Street: What Hasn’t Changed",
  description:
    "Sean Michael Murphy reflects on three decades in capital markets and the enduring importance of trust, questions, and keeping promises.",
  alternates: { canonical: "/article" },
  openGraph: {
    type: "article",
    url: "/article",
    title: "30 Years on Wall Street: What Hasn’t Changed",
    description:
      "A reflection on trust, questions, and what remains constant after three decades in capital markets.",
    authors: ["Sean Michael Murphy"],
    images: [{ url: "/assets/perspectives-wall-street.png", alt: "Wall Street" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "30 Years on Wall Street: What Hasnâ€™t Changed",
    description:
      "A reflection on trust, questions, and what remains constant after three decades in capital markets.",
    images: ["/assets/perspectives-wall-street.png"],
  },
};
export default function Page() {
  return (
    <article className="page-view page-shell article-page">
      <div className="article-content">
        <p className="eyebrow">
          Perspectives <span>/</span> Capital markets
        </p>
        <h1>
          30 Years on Wall Street
          <br />
          What Hasn’t Changed
        </h1>
        <p className="article-byline">
          By Sean Michael Murphy
        </p>
        <div className="article-body">
          <p>
            My mother worked on the floor of the New York Stock Exchange in
            1971. I started trading securities at 19. Put our two working days
            side by side with a trading desk today and you’d have to explain a
            fair amount of equipment.
          </p>
          <p>
            One conversation would still sound familiar. A founder has a plan,
            someone else has questions, and both are trying to decide whether
            they can trust each other.
          </p>
          <p>
            I’m interested in what happens when the answer to a question is “I
            don’t know.” The next part of that sentence tells you a great deal.
            Who will find out? When will they call back?
          </p>
          <p>
            Building a business put me on both sides of that conversation. It’s
            easy to remember the day an agreement gets signed. It takes more
            effort to keep track of the small promises made along the way.
          </p>
          <p>
            After three decades, the call I pay attention to is the one that
            comes on time, even when the answer is still incomplete.
          </p>
        </div>
        <Link className="text-link" href="/perspectives">
          All perspectives <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
