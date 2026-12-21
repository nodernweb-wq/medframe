# MedFrame — portfolio (Next.js 15 + Tailwind, EN + AR)

- `/` English · `/ar` Arabic (RTL). hreflang, canonical, sitemap, robots, llms.txt, JSON-LD (Organization, Person, WebSite, FAQ) are automatic.
- **All content lives in `src/data/site.js`** (read only through `src/lib/content.js`).
- Run: `npm i` then `npm run dev`.

## What to fill in (all in `src/data/site.js`)
1. `SHARED.url` (or env `NEXT_PUBLIC_SITE_URL` on Vercel) → the real domain.
2. `SHARED.whatsapp` → number like `201001234567` (WhatsApp buttons + floating button; the floating one stays hidden until set).
3. `SHARED.social` → Instagram / TikTok / LinkedIn URLs (empty ones are hidden).
4. `about.stats` values (EN + AR) → numbers like "300+" (the stats row is hidden while empty).
5. `trusted.items[].logo` → `/clients/logo-1.webp` … (put files in `public/clients`).
6. `work.items[].poster` / `.video` → thumbnails and videos (`public/work/…`). Clicking a card with a `video` opens it in a player.
7. `work.compare.rawImg` / `editedImg` → before / after frames.
8. Replace `public/og.jpg` (1200×630) if you want a different share image.

## Structure
```
src/
  app/                 routes: (en)/ → "/", (ar)/ar/ → "/ar", sitemap, robots, manifest, llms.txt
  components/
    Site.js            page composition (order of sections)
    layout/            Nav, Footer, FloatingWA
    sections/          Hero, Trusted, About, Services, Work, Why, Process, Faq, Cta  (one file per section)
    ui/                Icon, Reveal (scroll animation), JsonLd, styles (shared classes)
  data/site.js         ALL content (EN + AR) — single source
  lib/                 content.js (data access), seo.js (metadata + JSON-LD), fonts-en.js / fonts-ar.js
  fonts/               self-hosted woff2
```
