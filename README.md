# Sean Michael Murphy

Next.js App Router, TypeScript, and locally served fonts and photography.

On this Windows workspace, run ` .\site.cmd` from PowerShell and open http://localhost:3000. The launcher prefers the local Node runtime when available.

For a fresh checkout, install Node.js 22.22+ and run:

```sh
npm ci
npm run dev
```

Use `npm run typecheck` for TypeScript checks, `npm run build` for a production build and `npm start` to serve it. On Windows the launcher accepts the same script names, e.g. `.\site.cmd build`.

For production SEO, set `NEXT_PUBLIC_SITE_URL` to the canonical site origin (for example, `https://www.example.com`) before building. It is used by the canonical URL, Open Graph metadata, `robots.txt`, and `sitemap.xml`.

Routes live under [src/app](src/app). Edit the homepage introduction in [hero.tsx](src/app/hero.tsx), photos in [album.tsx](src/app/album.tsx), and theme tokens in [style.css](src/app/style.css). The original hash bookmarks also work at the site root.

The Wall Street essay is still marked as a draft. The writing desk lists working titles, not published essays.

