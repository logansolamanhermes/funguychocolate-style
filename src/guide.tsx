/**
 * The guide's table of contents — one entry per documented page, in reading order.
 *
 * `groups` drives the sidebar, `pages` drives the "on this page" rail and the search index.
 * They are built from the same list so a page cannot exist in one and not the other.
 */
import { PageSection, StatusPill } from "./shell";
import type { NavGroup, DocPage } from "./shell";
import type { Status } from "./status";
import {
  BrandIdea,
  BrandVoice,
  BrandProductStack,
  BrandCopyLibrary,
} from "./parts-brand";
import { GapRegister } from "./parts-gaps";
import {
  FoundationTokens,
  FoundationType,
  FoundationSpace,
  FoundationMark,
  SkuFieldAudit,
} from "./parts-identity";
import {
  Buttons,
  FormFields,
  ProductCardDemo,
  PlanPickerDemo,
  QuantityDemo,
  BadgesDemo,
  AlertsDemo,
  TableDemo,
  SearchPaletteDemo,
} from "./parts-components";
import {
  AnnouncementBar,
  HeaderSection,
  HeroSection,
  FrameDemo,
  FiveBarGrid,
  SpecsDemo,
  AccordionDemo,
  PricingDemo,
  FooterSection,
} from "./parts-sections";
import {
  HomePage,
  PdpPage,
  CollectionPage,
  CartDrawerPage,
  SubscribePage,
  StandardPage,
  JournalPage,
  SearchPage,
  PasswordPage,
  NotFoundPage,
} from "./parts-pages";
import {
  CopyRules,
  SystemRules,
  AccessibilityRules,
  PerformanceRules,
  GovernanceRules,
  StatusTally,
} from "./parts-rules";

type Entry = {
  id: string;
  label: string;
  group: string;
  crumb: string[];
  title: string;
  intro: string;
  kinds: [string, string, React.ReactNode][]; // [partId, label, body]
};

const E: Entry[] = [
  {
    id: "brand", label: "The brand idea", group: "Brand",
    crumb: ["Brand", "The idea"], title: "The brand idea",
    intro: "What this is, who it is for, and the sentence every other decision is tested against. The rest of this guide is execution; this page is the reason for it.",
    terms: "brand idea positioning audience chocolate first mushroom obsessed strategy territory mycelium club wonder",
    kinds: [["brand-view", "Positioning", <BrandIdea key="b" />]],
  },
  {
    id: "brand-voice", label: "Voice & tone", group: "Brand",
    crumb: ["Brand", "Voice"], title: "Voice & tone",
    intro: "Five facts said the approved way and the rejected way. A voice is only real if it can be shown failing.",
    terms: "voice tone copywriting words banned allowed language rhythm sentence",
    kinds: [["brand-voice-view", "The same fact, three ways", <BrandVoice key="bv" />]],
  },
  {
    id: "brand-products", label: "Five identities", group: "Brand",
    crumb: ["Brand", "Products"], title: "The five identities",
    intro: "One recipe, five species, five rituals. Everything that varies between the bars, and everything that must not.",
    terms: "product identity sku five bars ritual species field colour collection flight",
    kinds: [["brand-products-view", "The stack", <BrandProductStack key="bp" />]],
  },
  {
    id: "brand-copy", label: "Approved copy", group: "Brand",
    crumb: ["Brand", "Copy"], title: "Approved copy",
    intro: "The lines that are live right now, pulled from the theme. If a sentence is not here and not in the store, it is not approved.",
    terms: "copy headline tagline announcement approved library live strings",
    kinds: [["brand-copy-view", "Live strings", <BrandCopyLibrary key="bc" />]],
  },
  {
    id: "identity", label: "Identity", group: "Foundation",
    crumb: ["Foundation", "Identity"], title: "The identity",
    intro: "Four pages carry the system: colour, type, space, and the mark. Everything else on this site is assembled from them, so a change here changes the whole storefront.",
    kinds: [
      ["colour", "Colour", <FoundationTokens key="c" />],
      ["type", "Type", <FoundationType key="t" />],
      ["space", "Space, radius & frame", <FoundationSpace key="s" />],
      ["mark", "The mark", <FoundationMark key="m" />],
      ["sku-fields", "SKU fields, measured", <SkuFieldAudit key="sk" />],
    ],
  },
  {
    id: "buttons", label: "Buttons", group: "Components",
    crumb: ["Components", "Buttons"], title: "Buttons",
    intro: "Two filled variants and one outline. Dark is the commerce action, gold is the subscription action, outline is a supporting link that still needs a border.",
    kinds: [["buttons-view", "The families", <Buttons key="b" />]],
  },
  {
    id: "fields", label: "Form fields", group: "Components",
    crumb: ["Components", "Fields"], title: "Form fields",
    intro: "Label above, 2px rule, radius 2px, gold focus ring. One field style for the storefront, the password gate and the guide itself.",
    kinds: [["fields-view", "Fields", <FormFields key="f" />]],
  },
  {
    id: "product-card", label: "Product card", group: "Components",
    crumb: ["Components", "Product card"], title: "Product card",
    intro: "The unit the collection grid is made of. Five of these on the home page, five in a collection, one per search result — always the same anatomy.",
    kinds: [["product-card-view", "Anatomy & states", <ProductCardDemo key="p" />]],
  },
  {
    id: "plan-picker", label: "Plan picker", group: "Components",
    crumb: ["Components", "Plan picker"], title: "Plan picker",
    intro: "The decision surface on a product page: one-time, monthly, bi-weekly, or the five-bar flight. A plan is a radio, never a checkbox.",
    kinds: [["plan-picker-view", "Picker & quantity", <PlanPickerDemo key="pp" />], ["quantity", "Stepper", <QuantityDemo key="q" />]],
  },
  {
    id: "badges", label: "Marks & badges", group: "Components",
    crumb: ["Components", "Marks"], title: "Marks & badges",
    intro: "Small marks that carry a fact: verification, the saving, the spine. If a badge is decoration, it does not ship.",
    kinds: [["badges-view", "Marks", <BadgesDemo key="bd" />]],
  },
  {
    id: "alerts", label: "Alerts & toasts", group: "Components",
    crumb: ["Components", "Alerts"], title: "Alerts & toasts",
    intro: "Three levels — information, attention, confirmation. There is no red, because the customer did nothing wrong.",
    kinds: [["alerts-view", "Levels", <AlertsDemo key="a" />]],
  },
  {
    id: "spec-table", label: "Spec table", group: "Components",
    crumb: ["Components", "Spec table"], title: "Spec table",
    intro: "Numbers a customer might compare belong in a column. This is the pattern that keeps the store honest about doses.",
    kinds: [["spec-table-view", "Per bar", <TableDemo key="st" />]],
  },
  {
    id: "search-palette", label: "Search palette", group: "Components",
    crumb: ["Components", "Search palette"], title: "Search palette",
    intro: "⌘K across the storefront. Rows are built with textContent, suggestions rank above server results, and zero results is a designed state.",
    kinds: [["search-palette-view", "Palette", <SearchPaletteDemo key="sp" />]],
  },
  {
    id: "announcement", label: "Announcement bar", group: "Sections",
    crumb: ["Sections", "Announcement"], title: "Announcement bar",
    intro: "One line of facts at the top of the store. Not a countdown, not a carousel.",
    kinds: [["announcement-view", "The bar", <AnnouncementBar key="ab" />]],
  },
  {
    id: "header", label: "Header", group: "Sections",
    crumb: ["Sections", "Header"], title: "Header",
    intro: "Navigation, the wordmark stack, and utilities on one measured baseline. It is sticky, keyboard-operable, and it never competes with the page.",
    kinds: [["header-view", "Layout & behaviour", <HeaderSection key="h" />]],
  },
  {
    id: "hero", label: "Home hero", group: "Sections",
    crumb: ["Sections", "Hero"], title: "Home hero",
    intro: "The first viewport. One headline, one price, one action, one photograph — and a cream frame that makes the dark field read as a box.",
    kinds: [["hero-view", "The hero", <HeroSection key="he" />]],
  },
  {
    id: "frame", label: "Cream frame", group: "Sections",
    crumb: ["Sections", "Frame"], title: "The cream frame",
    intro: "The packaging's cream border, translated to the page. It is a container, not an ornament.",
    kinds: [["frame-view", "Frame", <FrameDemo key="fr" />]],
  },
  {
    id: "product-grid", label: "Product grid", group: "Sections",
    crumb: ["Sections", "Product grid"], title: "Product grid",
    intro: "The five-bar shelf. Same card, same rhythm, same spec fields — so a buyer compares like with like.",
    kinds: [["product-grid-view", "Grid", <FiveBarGrid key="pg" />]],
  },
  {
    id: "specs", label: "Spec strip", group: "Sections",
    crumb: ["Sections", "Spec strip"], title: "Spec strip",
    intro: "Three facts directly under the product name. It answers &ldquo;how much is actually in this?&rdquo; before it is asked.",
    kinds: [["specs-view", "Strip", <SpecsDemo key="ss" />]],
  },
  {
    id: "accordion", label: "Accordion", group: "Sections",
    crumb: ["Sections", "Accordion"], title: "Accordion",
    intro: "Native details/summary. Works before the JavaScript arrives, prints open, and puts the safety sentence where a sceptical buyer looks for it.",
    kinds: [["accordion-view", "Disclosure", <AccordionDemo key="ac" />]],
  },
  {
    id: "pricing", label: "Pricing block", group: "Sections",
    crumb: ["Sections", "Pricing"], title: "Pricing block",
    intro: "Four tiers, one recommended, every price from the selling plan. The discount is a setting, not a printed number.",
    kinds: [["pricing-view", "Tiers", <PricingDemo key="pr" />]],
  },
  {
    id: "footer", label: "Footer", group: "Sections",
    crumb: ["Sections", "Footer"], title: "Footer",
    intro: "Four gold columns on obsidian and one legal line. A fifth column is a sitemap, not a footer.",
    kinds: [["footer-view", "Footer", <FooterSection key="fo" />]],
  },
  {
    id: "home-page", label: "Home", group: "Pages",
    crumb: ["Pages", "Home"], title: "Home",
    intro: "The page that has to answer &ldquo;what is this?&rdquo; in one viewport and offer exactly one next step.",
    kinds: [["home-page-view", "Regions & rules", <HomePage key="hp" />]],
  },
  {
    id: "pdp", label: "Product detail", group: "Pages",
    crumb: ["Pages", "Product detail"], title: "Product detail",
    intro: "Media, name, spec, price, plans, buy. The order is the argument — do not reorder it.",
    kinds: [["pdp-view", "Regions & rules", <PdpPage key="pd" />]],
  },
  {
    id: "collection", label: "Collection", group: "Pages",
    crumb: ["Pages", "Collection"], title: "Collection",
    intro: "A shelf with a head, a grid and a real count. Empty is a designed state, not a blank page.",
    kinds: [["collection-view", "Regions & rules", <CollectionPage key="cl" />]],
  },
  {
    id: "cart", label: "Cart drawer", group: "Pages",
    crumb: ["Pages", "Cart"], title: "Cart drawer",
    intro: "An honest ledger: one row per adjustment, nothing shown as zero, and a trailing &ldquo;+&rdquo; while charges are pending.",
    kinds: [["cart-view", "Summary & behaviour", <CartDrawerPage key="ct" />]],
  },
  {
    id: "subscribe", label: "Subscribe", group: "Pages",
    crumb: ["Pages", "Subscribe"], title: "Subscribe & save",
    intro: "The only page allowed to argue. Savings in currency, cadence in words, cancel as a link.",
    kinds: [["subscribe-view", "Job & rules", <SubscribePage key="sb" />]],
  },
  {
    id: "standard", label: "The standard", group: "Pages",
    crumb: ["Pages", "Standard"], title: "The standard",
    intro: "The page a sceptical buyer reads before spending HK$100 on chocolate. Standards about what we make, never about what it does.",
    kinds: [["standard-view", "Structure & limits", <StandardPage key="sd" />]],
  },
  {
    id: "journal", label: "Journal", group: "Pages",
    crumb: ["Pages", "Journal"], title: "Journal",
    intro: "Long-form, in the brand's voice, capped at a readable measure. No listicles.",
    kinds: [["journal-view", "Rules", <JournalPage key="jr" />]],
  },
  {
    id: "search-page", label: "Search", group: "Pages",
    crumb: ["Pages", "Search"], title: "Search results",
    intro: "One ranked list of products, pages and journal pieces, with a real count and three designed states.",
    kinds: [["search-page-view", "States", <SearchPage key="sr" />]],
  },
  {
    id: "password", label: "Password gate", group: "Pages",
    crumb: ["Pages", "Password"], title: "Password gate",
    intro: "The first thing many customers ever see. Branded, one field, one button, entirely in the first viewport.",
    kinds: [["password-view", "Gate", <PasswordPage key="pw" />]],
  },
  {
    id: "not-found", label: "404", group: "Pages",
    crumb: ["Pages", "404"], title: "Not found",
    intro: "Plain words, one route back, no &ldquo;Oops!&rdquo;.",
    kinds: [["not-found-view", "Page", <NotFoundPage key="nf" />]],
  },
  {
    id: "copy", label: "Copy rules", group: "Rules",
    crumb: ["Rules", "Copy"], title: "Copy rules",
    intro: "The voice is a constraint, not a mood. These are the words that are allowed and the words that are not.",
    kinds: [["copy-view", "Allowed & banned", <CopyRules key="cp" />]],
  },
  {
    id: "system", label: "System rules", group: "Rules",
    crumb: ["Rules", "System"], title: "System rules",
    intro: "Ten rules, each with the reason it exists and the bug that created it.",
    kinds: [["system-table", "The table", <SystemRules key="sy" />]],
  },
  {
    id: "a11y", label: "Accessibility", group: "Rules",
    crumb: ["Rules", "Accessibility"], title: "Accessibility",
    intro: "Contrast, keyboard, focus and motion — checked, not assumed.",
    kinds: [["a11y-rules", "Standards", <AccessibilityRules key="ax" />]],
  },
  {
    id: "perf", label: "Performance", group: "Rules",
    crumb: ["Rules", "Performance"], title: "Performance",
    intro: "The budget and the measurements it is held to, from Hong Kong.",
    kinds: [["perf-budget", "Budget", <PerformanceRules key="pf" />]],
  },
  {
    id: "gaps", label: "Gaps & blockers", group: "Rules",
    crumb: ["Rules", "Gaps"], title: "Gaps & blockers",
    intro: "What the system does not have, what each gap is waiting on, and what to do in the meantime. Read this before promising a client anything.",
    terms: "gaps missing blockers todo illustrations mascot photography packaging currency roadmap",
    kinds: [["gap-register", "The register", <GapRegister key="gp" />]],
  },
  {
    id: "governance", label: "Governance", group: "Rules",
    crumb: ["Rules", "Governance"], title: "Governance",
    intro: "How this guide stays true to the theme, and what happens when they disagree.",
    kinds: [
      ["governance-process", "Process", <GovernanceRules key="gv" />],
      ["status", "What is approved", <StatusTally key="st2" compute={statusCounts} />],
    ],
  },
];


/** Words people actually type when they are looking for a page: tokens, classes, file names. */
const KEYWORDS: Record<string, string> = {
  "identity": "--obsidian --gold --cream --parchment --bronze --cobalt --muted colour color swatch palette token fgc-tokens.css Cinzel Cormorant Inter Plex --fgc-radius radius gutter spacing frame roundel mark logo wordmark",
  "buttons": "fgc-btn fgc-btn--dark fgc-btn--gold fgc-btn--outline button cta glint shine hover focus primary foil",
  "fields": "fgc-label fgc-input form input textarea password email focus ring placeholder validation",
  "product-card": "fgc-card cardgrid card image srcset unit price hover heart wishlist grid",
  "plan-picker": "fgc-plans fgc-plan selling_plan subscription subscribe discount 15% quantity stepper radio monthly biweekly flight",
  "badges": "fgc-verified badge save 15 spine motif eyebrow",
  "alerts": "alert toast status aria-live confirmation information attention",
  "spec-table": "table spec metafield cacao extract ratio squares ingredients claim",
  "search-palette": "search palette command cmd+k fuzzy operators predictive",
  "announcement": "fgc-announce announcement bar setting toggle",
  "header": "fgc-header fgc-nav mega menu drawer logo image_picker utilities cart account mobile aria-expanded sticky",
  "hero": "fgc-hero hero headline lcp fetchpriority photo frame eyebrow manifesto cta sub_price price",
  "frame": "fgc-frame cream border box frame",
  "product-grid": "fgc-cardgrid product grid shelf five bars collection",
  "specs": "fgc-product__spec specs strip mg ratio squares",
  "accordion": "fgc-accordion details summary disclosure safety ingredients shipping",
  "pricing": "pricing tiers selling plan money presentment currency market",
  "footer": "fgc-footer footer columns legal links",
  "home-page": "home homepage template index regions order",
  "pdp": "fgc-product product page detail media buy add to cart buy now unit price margin",
  "collection": "collection grid filters sort empty state count",
  "cart": "fgc-cart cart drawer summary subtotal shipping tax total undo remove quantity checkout",
  "subscribe": "subscribe subscription plan page savings cancel cadence",
  "standard": "standard ingredients denial claim compliance page",
  "journal": "journal blog article archive standfirst date",
  "search-page": "search results page states query count",
  "password": "password gate templates/password.liquid opening soon lock",
  "not-found": "404 not found error page",
  "copy": "copy voice tone banned allowed claim wording playbook",
  "system": "rules non-negotiable hardcoded token leak radius gradient h1 srcset",
  "a11y": "accessibility contrast keyboard focus skip link reduced motion aria",
  "perf": "performance budget lcp cls ttfb srcset fonts",
  "governance": "governance sync brand layer process version commit",
};

/**
 * Status per entry. Defaults to "in force" — the guide documents what ships, so live is the
 * normal state and anything else has to be stated.
 */
const STATUS: Partial<Record<string, Status>> = {
  brand: "proposed",
  "brand-voice": "in-force",
  "brand-products": "in-force",
  "brand-copy": "in-force",
  gaps: "in-force",
  governance: "in-force",
};

export const PAGES: DocPage[] = E.map((e) => ({
  id: e.id,
  label: e.label,
  parts: e.kinds.map(([id, label]) => ({ id, label })),
  terms: `${KEYWORDS[e.id] ?? ""} ${e.title}`,
  status: STATUS[e.id] ?? "in-force",
}));

/** Computed lazily: the entry list references this function before the const is initialised. */
export function statusCounts(): Record<Status, number> {
  return PAGES.reduce(
    (acc, p) => {
      acc[(p.status ?? "in-force") as Status] += 1;
      return acc;
    },
    { "in-force": 0, decided: 0, proposed: 0 } as Record<Status, number>,
  );
}

export const GROUPS: NavGroup[] = [
  "Brand", "Foundation", "Components", "Sections", "Pages", "Rules",
].map((label) => ({ label, items: E.filter((e) => e.group === label).map((e) => ({ id: e.id, label: e.label })) }));

/** The cover. It is also what a printed copy opens with, so it carries the facts a reader
    needs before turning a page: what this is, when it was built, and what "live" means. */
function Cover({ counts }: { counts: Record<Status, number> }) {
  return (
    <div className="ds-cover">
      <p className="ds-cover-eyebrow">THE FUN GUY CHOCOLATE · BRAND &amp; DESIGN SYSTEM</p>
      <div className="ds-cover-body">
        <div className="ds-cover-left">
          <p className="ds-cover-mark">
            The Fun Guy
            <em>Chocolate</em>
          </p>
          <p className="ds-cover-line">
            A premium chocolate brand that happens to be obsessed with mushrooms.
          </p>
        </div>
        <dl className="ds-cover-facts">
          <div><dt>Entries</dt><dd>{TOTAL_PAGES}</dd></div>
          <div><dt>In force</dt><dd>{counts["in-force"]}</dd></div>
          <div><dt>Decided</dt><dd>{counts.decided}</dd></div>
          <div><dt>Proposed</dt><dd>{counts.proposed}</dd></div>
          <div><dt>Market</dt><dd>Hong Kong</dd></div>
        </dl>
      </div>
      <div className="ds-cover-meta">
        <span>Every demo runs the production stylesheet</span>
        <span>Print to A4 for a field copy &rarr;</span>
      </div>
    </div>
  );
}

export function Guide() {
  return (
    <>
      <Cover counts={statusCounts()} />
      {E.map((e) => (
        <PageSection
          key={e.id}
          id={e.id}
          kicker={e.crumb.join(" · ")}
          title={e.title}
          lede={e.intro}
          status={STATUS[e.id] ?? "in-force"}
        >
          {e.kinds.map(([id, label, body], i) => (
            <div key={id} id={id} style={{ paddingTop: i === 0 ? 0 : 6 }}>
              {i > 0 && (
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 19, margin: "22px 0 10px" }}>{label}</h3>
              )}
              {body}
            </div>
          ))}
        </PageSection>
      ))}
    </>
  );
}

export const TOTAL_PAGES = E.length;
