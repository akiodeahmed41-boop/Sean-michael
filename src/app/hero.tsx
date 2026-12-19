import Link from "next/link";
import Image from "next/image";
const highlights = [
  [
    "30+ Years",
    "Capital markets",
    "M3 4v33h35M9 31V23h4v8m6 0V17h4v14m6 0V12h4v19M8 17l9-8 5 2 12-9m-7 0h7v7",
  ],
  [
    "Wall Street",
    "Investment banking",
    "M2 13 20 3l18 10H2Zm3 4h30M7 17v14m5-14v14m6-14v14m5-14v14m6-14v14m5-14v14M5 33h30M2 37h36",
  ],
  [
    "Founder",
    "Entrepreneurship",
    "M2 37h36M6 37V17l10-5v25m0-29 12-5v34m0-21 7 4v17M10 21v12m10-22v22m4-24v24",
  ],
];
export default function Hero() {
  return (
    <>
      <section className="hero shell">
        <div>
          <p className="eyebrow location">
            New York <span>/</span> Dallas
          </p>
          <h1>
            Sean Michael
            <br />
            Murphy
          </h1>
          <p className="tag">Experience. Perspective. Purpose.</p>
          <p className="intro">
            I started on Wall Street at 19. In the three decades since, I’ve
            worked with entrepreneurs and built businesses of my own. Today, my
            wife and I are raising our twins in Dallas.
          </p>
          <Link className="cta" href="/story">
            Read my story <span aria-hidden>⟶</span>
          </Link>
        </div>
        <div className="frame">
          <Image
            preload
            src="/assets/sean-murphy.png"
            alt="Portrait of Sean Michael Murphy"
            width={768}
            height={960}
            sizes="(max-width:760px) 90vw, 42vw"
          />
        </div>
      </section>
      <section className="band" aria-label="Career highlights">
        <div className="shell metrics">
          {highlights.map(([name, label, path]) => (
            <div key={name}>
              <svg
                aria-hidden
                viewBox="0 0 40 40"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.45"
                strokeLinejoin="round"
              >
                <path d={path} />
              </svg>
              <div>
                <strong>{name}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
