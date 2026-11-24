# People & Co: independent creative concept website

Vite + React + TypeScript site with GSAP for the entrance animation. Routes: `/`, `/the-space`, `/menu`, `/gallery`, `/reservations`. This is an independent proposal, not an official People & Co site. It is `noindex` until publication is authorized.

## Run

```bash
npm install
npm run dev          # local dev server
npm run build        # typecheck + production build to dist/
npm run preview      # serve dist/ locally
```

## Editing content

- `src/content.ts`: business details (phone, Instagram, tagline), navigation, and image references with alt text. Only documented facts belong here.
- `site.reservationEndpoint` is `null`, so the reservation form is a demonstration and sends nothing. Set it to a verified booking URL to enable real submissions. The form then only shows success after the endpoint returns OK.
- Pages live in `src/pages/`, shared pieces in `src/components/`, styles and tokens in `src/styles.css`.

## Media

Optimized assets are in `public/media/`, generated from the originals in the project root. The originals are untouched. See `MEDIA.md` for the manifest and permission status.

Regenerate with `cwebp -q 78 -metadata none -resize <width> 0 <source> -o <output>`. Widths used are 600, 1200 and 1920.

## Deploy (Vercel)

1. Push this `website/` folder to a private repository.
2. Import it in Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
3. Keep the deployment private, or leave the `noindex` meta in `index.html` in place, until publication is authorized.

## Not included

- No official logo file was supplied. The wordmark is typeset and the arch mark is a simple SVG.
- No Instagram PDF, official menu, verified address, opening hours or booking system was supplied. These are shown as "to be confirmed".
- No walkthrough video loop. Every supplied video has baked-in promotional text overlays, so the hero uses a still with a slow zoom.
- shadcn/ui, React Bits and Three.js were not used. Lenis handles smooth scrolling (disabled for reduced motion). Native dialogs, CSS and IntersectionObserver cover the rest.

## Quality checks

```bash
npm run build                          # typecheck + production build
npx playwright install chromium webkit # one-time: browsers for the test scripts
PCO_BASE=http://localhost:4173 npm run qa          # functional flows, Chromium + WebKit
PCO_BASE=http://localhost:4173 npm run audit       # layout audit: 320-1920px, 5 routes
PCO_BASE=http://localhost:4173 npm run lighthouse  # Lighthouse, desktop + mobile
```

Run against `npm run preview` (production build), not the dev server.

Latest results (production build, Vercel-equivalent headers not applied locally):
- QA: 26 of 26 checks pass across Chromium and WebKit (intro, reduced motion, drawer, lightbox, form validation, overflow and console errors at 9 widths).
- Layout audit: no overflow, off-centre buttons, crowded buttons, overlapping grid items, or clipped text at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px.
- Lighthouse homepage: performance 100 (desktop and mobile), accessibility 100, best practices 100, SEO 66. The only failing SEO audit is `is-crawlable`, which is the intended `noindex` setting.
- Not run: Firefox (Playwright's Firefox build fails to launch in this environment), real-device testing, and field data (CrUX).

## Deployment checklist

- `vercel.json` provides the SPA rewrite, security headers (CSP, `X-Frame-Options: DENY`, `nosniff`, referrer and permissions policy), `X-Robots-Tag: noindex`, and long-lived caching for `/assets` and `/media`.
- `public/robots.txt` disallows crawling while the site is private.
- Before public launch, the following are still required: a real reservation backend (set `site.reservationEndpoint` in `src/content.ts`; the server must validate input, rate-limit, and apply spam protection), written permission for all photographs, the official logo, a verified address and opening hours, and removal of `noindex` only after authorization.
