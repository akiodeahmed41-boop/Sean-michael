"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
const photos = [
  ["family-twins-nyc", "Herding twins in NYC"],
  ["wedding-wall-street", "My wedding at Trinity Church, Wall Street"],
  ["chrysler-building-day", "The Chrysler Building"],
  ["chrysler-building-night", "The view from my office at Maxim Group"],
  [
    "broadway-wall-street",
    "Broadway & Wall Street, home until the twins turned four",
  ],
  ["falconry-ireland", "Falconry in Ireland"],
];
export default function Album() {
  const rail = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState([1, 3]);
  useEffect(() => {
    const el = rail.current!;
    function update() {
      const step =
        el.children[1].getBoundingClientRect().left -
        el.children[0].getBoundingClientRect().left;
      const first = Math.round(el.scrollLeft / step);
      setRange([first + 1, first + Math.round(el.clientWidth / step)]);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  function move(dir: number) {
    const el = rail.current!;
    el.scrollBy({ left: dir * (el.clientWidth + 24) });
  }
  return (
    <section className="album">
      <div className="shell">
        <p className="eyebrow">A few moments along the way</p>
        <div className="section-heading">
          <h2>Life, in photographs</h2>
          <div className="controls">
            <small aria-live="polite">
              {range[0]}–{range[1]} of {photos.length}
            </small>
            <button
              disabled={range[0] === 1}
              onClick={() => move(-1)}
              aria-label="Previous photos"
            >
              ←
            </button>
            <button
              disabled={range[1] >= photos.length}
              onClick={() => move(1)}
              aria-label="Next photos"
            >
              →
            </button>
          </div>
        </div>
        <div
          className="rail"
          ref={rail}
          tabIndex={0}
          role="region"
          aria-label="Photo album"
        >
          {photos.map(([file, caption], i) => (
            <figure key={file}>
              <Image
                src={"/assets/" + file + ".png"}
                alt={caption}
                width={640}
                height={640}
                sizes="(max-width:760px) 90vw, 32vw"
              />
              <figcaption>
                <span>0{i + 1}</span>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <article className="album-feature">
          <Image
            src="/assets/mom-nyse.png"
            alt="A newspaper clipping about the New York Stock Exchange"
            width={204}
            height={264}
          />
          <div>
            <p className="eyebrow">A family connection</p>
            <h3>Before my Wall Street story, there was hers.</h3>
            <p>
              My mother worked on the floor of the New York Stock Exchange in
              1971. The original clipping is part of our family archive.
            </p>
            <a className="text-link" href="/assets/mom-nyse.pdf" target="_blank" rel="noreferrer">
              Read the full article <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
