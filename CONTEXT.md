# CONTEXT — Coffee Journal

## What this is
Specialty-coffee tasting journal (Krish's 48 coffees / 23 Indian roasters) + brew timer PWA + guide + stats + personal journal.
Live: https://krish2248.github.io/Coffee-Journal/

## History
- 2026-04: Astro 6 + React + Tailwind + three.js/Spline, data in `src/data/coffees.ts`. Astro `base` was `/Coffee-Journal---v1.-Type-3-Vol9` (wrong repo name) → live page stuck on "Loading" with 404 scripts. Old root `index.html/script.js/style.css` (Leaflet + Chart.js) left in repo. gsap and lenis installed but unused. README claimed 60+ coffees / 25+ roasters (real: 48 / 23). `.claude/settings.local.json` with Windows PIDs was committed.
- 2026-11: separate repo `coffee-app` ("Slow Bloom" field guide: V60, brew calculator, five recipes, roast/bean/flavour guides, unsourced market charts).
- 2026-12-06 (briefs 00 + 07): base fixed to `/Coffee-Journal`; old root site, React, three, Spline, Tailwind, recharts, framer, gsap, lenis removed — pure Astro pages with small vanilla scripts. coffee-app content merged into /guide/ and the brew timer (market charts dropped: no cited source). New: brew timer PWA, stats with honest takeaways, extraction lab, local-first "My cups", Espresso/Kraft/Lab themes, per-coffee pages, roaster country + price + affiliate fields. Counts are computed, never typed.
- 2026-12-14: themes changed at Krish's request. Removed the arcade themes (Light, Neon, Paper, Terminal); added Dark (2048-Dark palette: #0d0d0d bg, white text, jade #4caf70 accent). Kraft paper is now the default. Offered: Kraft paper, Espresso, Lab, Dark. Kit got `mountHubBar({ hideHubThemes })`; a saved theme no longer offered falls back to Kraft. Service-worker cache bumped to coffee-v3. The old `coffee-app` repo was deleted the same day at Krish's request (its content already lives here).

## Architecture
- `src/data/coffees.ts` (source of truth), `src/data/brew.ts` (methods + recipes with dose-scaled schedules).
- `src/lib/charts.ts` build-time SVG (radar, bars, scatter); `src/lib/derive.ts` counts, process families, roaster stats, honest takeaways.
- Pages: `/`, `/coffees/`, `/coffees/<id>/` (48), `/roasters/`, `/brew/`, `/guide/`, `/stats/`, `/lab/`, `/journal/`.
- PWA: `public/manifest.webmanifest`, `public/sw.js` (network-first pages, cache-first assets).
- Browser e2e (outside repo) covered counts, filters/search/sort, detail page, roasters, brew timer (methods, dose, recipe, run, step highlight), guide→timer link, stats, lab maths, journal save/export, phone overflow on 5 pages.

## Open items / needs Krish
- Add German roasters/coffees as you drink them (schema ready: `country`).
- Prices (to unlock price-per-cup chart) and affiliate links (Amazon.de PartnerNet / roaster programmes) — fields exist, values are yours.
- Supabase sync for "My cups" once the arcade-hub account system exists.
