# funguychocolate-style

The living design system for the Fun Guy Chocolate storefront: every token, component, section
and page pattern in one browsable reference, each demo running the **production stylesheet**
rather than a screenshot of it.

Live: `https://logansolamanhermes.github.io/funguychocolate-style/`

## Why it exists

The storefront is edited by several agents and by hand. Without one place that states what a
button is, what a plan card must show, and what a price is allowed to be, each edit invents its
own answer. This repo is that place.

## What is inside

- **Foundation** — colour tokens, type specimens, space/radius/frame law, the roundel and wordmark.
- **Components** — buttons, fields, product card, plan picker, marks, alerts, spec table, search palette.
- **Sections** — announcement, header, hero, cream frame, product grid, spec strip, accordion, pricing, footer.
- **Pages** — home, PDP, collection, cart drawer, subscribe, standard, journal, search, password gate, 404.
- **Rules** — copy boundaries, the ten system rules, accessibility, performance, governance.

33 entries. Each one carries a live demo, the rules that govern it, and the reason the rule exists.

## The one structural decision

`src/brand/` is a **verbatim copy** of six stylesheets from the theme's `assets/`. The guide
imports them; it does not re-implement them. That means a demo cannot drift from the store — if
a demo looks wrong, the theme is wrong.

```bash
THEME_DIR=../fungi-socolatae/funguy-theme ./scripts/sync-brand.sh   # refresh after a theme change
./scripts/sync-brand.sh --check                                     # CI guard: exit 1 on drift
```

## Commands

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # verify + static build into dist/
npm run verify       # table-of-contents consistency only
npm run sync-brand   # copy the theme's CSS into src/brand/
```

## Adding a component

1. Build it in the **theme** first, with real content.
2. Add a section to `src/parts-*.tsx` — a demo, an anatomy block and a rules block.
3. Register the entry in `src/guide.tsx` (`E`) and add its vocabulary to `KEYWORDS`.
4. `npm run build` — it fails if the entry is missing from a sidebar group or an id repeats.

A component that ships only here is a proposal, not a component. The guide documents; it does
not prototype ahead of the store.

## Searching the guide

The header search is the same grammar as the storefront's ⌘K palette: bare terms, `"quoted
phrases"`, `-exclusions`, and `where:` / `kind:` facets. It matches tokens and class names too —
`--fgc-radius`, `.fgc-plan`, `sub_price` all find their page. A loose (typo) match is labelled
"close match" rather than merged silently.
