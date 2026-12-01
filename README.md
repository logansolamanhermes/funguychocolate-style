# funguychocolate-style

The brand and design system for **The Fun Guy Chocolate** — a premium chocolate brand that happens
to be obsessed with mushrooms — in one browsable reference.

**Live:** https://logansolamanhermes.github.io/funguychocolate-style/
**PDF (A4, 34 pp):** https://logansolamanhermes.github.io/funguychocolate-style/manual.pdf

## What this is

Two things in one document:

1. **A brand manual.** The idea, the voice, the five product identities, the approved copy that is
   live right now, and an honest register of what the brand does not yet have.
2. **A design system.** Every token, component, section and page pattern the Shopify storefront is
   built from — 38 entries, each demo running the **production stylesheet** rather than a
   screenshot of it.

## The three things that make it trustworthy

**1. It renders the real CSS.** `src/brand/` is a verbatim copy of six stylesheets from the theme's
`assets/`. The guide imports them. If a demo looks wrong, the theme is wrong.

```bash
THEME_DIR=../fungi-socolatae/funguy-theme ./scripts/sync-brand.sh
./scripts/sync-brand.sh --check     # exit 1 on drift
```

**2. It knows what is approved.** Every entry carries a status — **In force** (shipping today),
**Decided** (signed off, not live), **Proposed** (on the table). The counts on the cover and the
governance page are computed from the entry registry, so they cannot be stale.

**3. It is checked against the store.** `scripts/check-demo-data.mjs` diffs the demo SKUs against
the product metafields from the Admin API and fails the build on any mismatch. It exists because
the demo data drifted once: four of five rituals were invented and a 90 g weight contradicted the
store's 100 g.

## Layout

| Tier | What it holds |
|---|---|
| **Brand** | The idea, voice, five identities, approved copy |
| **Foundation** | Colour tokens, type, space/radius/frame, the mark, SKU field audit |
| **Components** | Buttons, fields, product card, plan picker, marks, alerts, spec table, search |
| **Sections** | Announcement, header, hero, cream frame, product grid, spec strip, accordion, pricing, footer |
| **Pages** | Home, PDP, collection, cart, subscribe, standard, journal, search, password, 404 |
| **Rules** | Copy boundaries, system rules, accessibility, performance, gaps, governance |

## Commands

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # verify → data check → vite build → prerender
npm run check:data     # demo SKUs vs the store snapshot
npm run sync-brand     # copy the theme's CSS into src/brand/
```

## Build gates

`npm run build` fails if:

- a page is missing from a sidebar group, or an id repeats (including a part reusing its section id)
- a demo SKU disagrees with the store snapshot
- the prerendered HTML does not contain every section heading, or has more than one `h1`

## Why it prerenders

The guide is rendered to static HTML at build time and hydrated in the browser. Without that, the
served document is `<div id="root"></div>` and anything reading the URL without running JavaScript
— a crawler, a link preview, an assistant — sees an empty page.

## Adding a component

1. Build it in the **theme** first, with real content.
2. Add a section to `src/parts-*.tsx` — a demo, an anatomy block, a rules block.
3. Register the entry in `src/guide.tsx` (`E`) and add its vocabulary to `KEYWORDS`.
4. Give it a status in `STATUS` if it is not live.
5. `npm run build` — the gates will tell you what is wrong.

A component that ships only here is a proposal, not a component.
