import Link from "next/link";
import Image from "next/image";
import Hero from "./hero";
import Album from "./album";
export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Wall Street veteran, founder, and writer",
    description:
      "The official site of Sean Michael Murphy: three decades in capital markets, entrepreneurship, and perspectives on leadership and life in Dallas.",
    images: [{ url: "/assets/sean-murphy.png", alt: "Sean Michael Murphy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wall Street veteran, founder, and writer",
    description:
      "The official site of Sean Michael Murphy: three decades in capital markets, entrepreneurship, and perspectives on leadership and life in Dallas.",
    images: ["/assets/sean-murphy.png"],
  },
  title: "Wall Street veteran, founder, and writer",
  description:
    "The official site of Sean Michael Murphy: three decades in capital markets, entrepreneurship, and perspectives on leadership and life in Dallas.",
};
const chapters = [
  [
    "My journey",
    "/story",
    "my-story",
    "How a family connection to the New York Stock Exchange became a career of my own.",
  ],
  [
    "Family & life",
    "/personal",
    "family-twins-nyc",
    "After more than 30 years in Manhattan, our family found a new home in Dallas.",
  ],
  [
    "Giving back",
    "/giving",
    "broadway-wall-street",
    "Why I’m interested in the questions people ask at the start of a career.",
  ],
];

export default function Page() {
  return (
    <>
      <Hero />
      <section className="chapters py-16 md:py-28">
        <div className="shell">
          <p className="eyebrow mb-5">Three chapters</p>
          <h2 className="mb-12">
            From New York <em>to Dallas.</em>
          </h2>
          {chapters.map(([title, href, photo, copy], i) => (
            <Link
              key={href}
              href={href}
              className="chapter group relative mt-5 grid overflow-hidden rounded-2xl md:sticky md:grid-cols-[36%_64%]"
              style={{ top: 24 + i * 14 }}
            >
              <div className="flex flex-col items-start p-7 lg:p-12">
                <span className="eyebrow">0{i + 1} / 03</span>
                <h3 className="mt-6 text-4xl lg:text-5xl">{title}</h3>
                <p className="card-copy">{copy}</p>
                <span className="mt-auto pt-8 text-sm underline underline-offset-4">
                  Read more ↗
                </span>
              </div>
              <Image
                src={"/assets/" + photo + ".png"}
                alt=""
                width={900}
                height={660}
                sizes="(min-width:768px) 55vw, 90vw"
                className="h-full max-h-[62vh] w-full object-cover"
              />
            </Link>
          ))}
        </div>
      </section>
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
      <Questions />
    </>
  );
}

function Questions() {
  return (
    <section className="shell home-questions py-20 lg:py-32">
      <h2 className="mb-12 text-center">
        About <em>Sean Michael Murphy</em>
      </h2>
      <div className="mx-auto max-w-3xl">
        <details className="group border-t border-current/20 py-6">
          <summary className="flex cursor-pointer justify-between gap-5 text-xl">
            What does Sean Michael Murphy do?
            <span aria-hidden className="group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="card-copy">
            He is a Wall Street veteran, founder, and writer focused on capital
            markets, entrepreneurship, and life sciences.
          </p>
        </details>
        <details className="group border-t border-current/20 py-6">
          <summary className="flex cursor-pointer justify-between gap-5 text-xl">
            Where is Sean Michael Murphy based?
            <span aria-hidden className="group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="card-copy">
            Sean Michael Murphy is based in Dallas, Texas, after more than 30
            years living and working in Manhattan.
          </p>
        </details>
        <details className="group border-t border-current/20 py-6">
          <summary className="flex cursor-pointer justify-between gap-5 text-xl">
            What topics does he write about?
            <span aria-hidden className="group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="card-copy">
            His perspectives cover Wall Street, trust in business, leadership,
            technology, and the changing geography of capital.
          </p>
        </details>
      </div>
    </section>
  );
}
