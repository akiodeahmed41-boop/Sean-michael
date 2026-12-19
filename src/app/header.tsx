"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
const links = [
  ["/", "Home"],
  ["/story", "My Story"],
  ["/perspectives", "Perspectives"],
  ["/personal", "Personal"],
  ["/giving", "Giving Back"],
  ["/connect", "Connect"],
];
export default function Header() {
  const path = usePathname(),
    router = useRouter();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function legacy() {
      const key = location.hash.slice(1);
      if (key === "home") router.replace("/");
      else if (
        key === "article" ||
        links.some(([url]) => url === "/" + key && key)
      )
        router.replace("/" + key);
    }
    legacy();
    window.addEventListener("hashchange", legacy);
    return () => window.removeEventListener("hashchange", legacy);
  }, [router, path]);
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.theme = root.dataset.theme;
    } catch {}
  }
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="shell mast">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img
            src="/assets/favicon.png"
            width="44"
            height="44"
            alt=""
            className="crest-mark"
          />
          Sean Michael Murphy
        </Link>
        <nav id="nav" className={open ? "open" : ""}>
          {links.map(([url, label]) => (
            <Link
              key={url}
              href={url}
              aria-current={
                (path === "/article" ? "/perspectives" : path) === url
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/connect"
          className="cta ml-auto"
          onClick={() => setOpen(false)}
        >
          Let’s talk
        </Link>
        <button
          className="theme"
          onClick={toggle}
          aria-label="Toggle light and dark theme"
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              className="moon"
              d="M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z"
            />
            <g className="sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
            </g>
          </svg>
        </button>
        <button
          className="menu"
          ref={menu}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
