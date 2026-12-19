import Link from "next/link";
import Image from "next/image";
export default function Hero() {
  return (
    <section className="hero shell grid items-center gap-10 lg:grid-cols-[48%_47%] lg:justify-between lg:gap-0">
      <div>
        <p className="eyebrow location">Dallas, Texas</p>
        <h1>
          Hi, I’m <em>Sean Michael Murphy.</em> My story began on Wall Street.
        </h1>
        <p className="intro">
          I started trading securities at 19. Over the next three decades, I
          worked with entrepreneurs and built businesses of my own.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="cta" href="/story">
            My story ↗
          </Link>
          <Link className="cta secondary" href="/perspectives">
            Perspectives
          </Link>
        </div>
      </div>
      <div className="frame relative">
        <Image
          preload
          src="/assets/sean-murphy.png"
          alt="Portrait of Sean Michael Murphy"
          width={768}
          height={960}
          sizes="(max-width:1023px) 90vw, 41vw"
          className="aspect-[4/5] w-full rounded-2xl object-cover"
        />
        <div className="profile-note absolute right-0 bottom-0 rounded-tl-2xl p-5 sm:p-7">
          <p className="eyebrow location">Founder</p>
          <p className="mt-2 text-2xl tracking-tight">MedAx Capital</p>
          <p className="mt-3 text-sm">30+ years in capital markets</p>
          <a className="text-sm" href="mailto:smurphy@medaxcap.com">
            smurphy@medaxcap.com ↗
          </a>
        </div>
      </div>
    </section>
  );
}
