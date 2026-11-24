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
- Lenis, shadcn/ui, React Bits and Three.js were not used. Native dialogs, CSS and IntersectionObserver cover the needs.
