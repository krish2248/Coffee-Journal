# Coffee Journal

![Brew timer](docs/screenshot.png)

**Live:** https://krish2248.github.io/Coffee-Journal/

| Journal | Phone |
|---|---|
| ![Home page](docs/home.png) | <img src="docs/phone.png" width="240" alt="On a phone"> |

| V60 at 1:16 | 15 g | 20 g | 30 g |
|---|---:|---:|---:|
| Water | 240 g | 320 g | 480 g |

A personal specialty-coffee journal and a brew timer for your morning cup. The site's counts and charts are computed from the data at build time, so they can't drift from it — currently 48 coffees from 23 roasters.

## Features
- **Coffees**: every coffee with origin, process, roast, tasting notes, a flavour radar (acidity, sweetness, body, bitterness, aftertaste), an honest rating and review; filter by process/roast/roaster/rating, search, sort (animated reordering); a static page per coffee with "similar on my shelf".
- **Brew timer** (installable, works offline): V60, AeroPress, French press, Chemex, moka pot, espresso, or one of five V60 recipes; scales water and pours from your dose and ratio; progress ring, big numbers, sound + vibration at each step, keeps the screen awake.
- **Guide**: why the V60 works, five recipes (Daily 1:16, Hoffmann, Kasuya 4:6, single pour, flash-chilled iced), dial-in table, roast levels, varieties, flavour families.
- **Stats**: rating by process, acidity by roast, rating spread, altitude vs rating, roaster leaderboard — each with its sample size and a plain takeaway (small samples are called small).
- **Lab**: extraction yield from TDS, dose and beverage weight, on the brewing control chart.
- **My cups**: your own journal, stored only in your browser, with JSON export/import and personal stats.
- Themes: Lab (default, a data sheet) and Kraft paper (a coffee-bag label).

## Data
`src/data/coffees.ts` — add a coffee or a roaster there (roasters have a `country`, so German roasters fit). Optional `price` enables price-per-cup stats; optional `affiliateUrl` shows a link labelled "affiliate".

## Run
```bash
npm install
npm run dev
npm run build   # static site in dist/, deployed by .github/workflows/deploy.yml
```
MIT licence. Merged from the earlier `coffee-app` field guide (its recipes and guides live under /guide/; its market charts were dropped because the figures had no cited source).
