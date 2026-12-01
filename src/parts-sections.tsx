/**
 * Sections — the page-level blocks, assembled the way a template assembles them.
 *
 * A section demo is not a picture of a section: it renders the same markup the Liquid section
 * renders, with the same classes, so the spacing rhythm and the frame are honest.
 */
import { useState } from "react";
import { Block, Demo, Grid2 } from "./shell";
import { Icon, Roundel, Spine, money } from "./components/ui";
import { BASE_CENTS, PLANS, PRODUCT_COPY, SKUS, SUB_CENTS } from "./data";

export function AnnouncementBar() {
  return (
    <>
      <Demo label="Announcement bar" note=".fgc-announce — theme setting, one line" surface="plain">
        <div className="fgc-announce">
          <span>2,000MG FRUITING-BODY EXTRACT PER BAR · 85% SINGLE-ORIGIN DARK · NO ADDED CAFFEINE</span>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>One line. If it wraps on a phone, the copy is too long — shorten it, do not shrink the type.</li>
            <li>Text comes from a theme setting (<code>fgc_announcement</code>), and the whole bar has an on/off switch.</li>
            <li>Facts only: what is in the bar. Never a discount countdown.</li>
          </ul>
        </Block>
        <Block title="Why it is not a carousel">
          <ul>
            <li>A rotating bar moves while a customer is reading it, and the motion is not theirs to stop.</li>
            <li>One claim is more persuasive than three that cycle past.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function HeaderSection() {
  return (
    <>
      <Demo label="Header" note="logo left-of-centre, nav, utilities" surface="parchment">
        <div className="fgc-header" style={{ position: "relative", overflowX: "auto" }}>
          <div className="fgc-wrap fgc-header__inner">
            <nav className="fgc-nav" aria-label="Main">
              <ul
                className="fgc-nav__list"
                style={{ position: "static", display: "flex", flexDirection: "row", background: "none", border: 0, padding: 0, gap: 22, flexWrap: "nowrap", overflowX: "auto", minWidth: 0 }}
              >
                <li className="fgc-nav__item">
                  <button className="fgc-nav__trigger" type="button" aria-expanded={false}>
                    <span>Shop</span>
                    <span className="fgc-nav__chevron"><Icon name="chevron-down" size={13} /></span>
                  </button>
                </li>
                <li className="fgc-nav__item"><a className="fgc-nav__link" href="#header">Learn</a></li>
                <li className="fgc-nav__item"><a className="fgc-nav__link" href="#header">Journal</a></li>
              </ul>
            </nav>
            <a className="fgc-brand" href="#header">
              <span className="fgc-brand__mark">FUN GUY</span>
              <span className="fgc-brand__desc">CHOCOLATE</span>
            </a>
            <nav className="fgc-header__nav fgc-header__nav--right" aria-label="Utility">
              <a className="fgc-header__util" href="#header">
                <Icon name="search" size={18} />
                <span className="fgc-header__util-label">Search</span>
                <kbd className="fgc-search__kbd">⌘K</kbd>
              </a>
              <a className="fgc-header__util" href="#header">
                <Icon name="bag" size={18} />
                <span className="fgc-header__util-label">Cart</span>
                <span className="fgc-header__cart-count" aria-live="polite" aria-atomic="true">0</span>
              </a>
            </nav>
            <button className="fgc-header__toggle" type="button" aria-expanded={false}>
              <Icon name="menu" size={18} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Layout law">
          <ul>
            <li>Three regions: navigation, the wordmark stack, utilities. The mark is optically centred, not mathematically.</li>
            <li>Utilities are 36px tall and sit on one baseline with 20px gaps — measured, not eyeballed.</li>
            <li>Under 1180px the utility labels drop and only the icons remain; under 860px the nav becomes a drawer.</li>
          </ul>
        </Block>
        <Block title="Behaviour">
          <ul>
            <li>Mega-menu opens on hover <i>and</i> on focus; Escape closes and returns focus to the trigger.</li>
            <li><code>aria-expanded</code> and <code>aria-controls</code> on every trigger; <code>aria-current</code> on the current page.</li>
            <li>The cart count is a live region, so a change is announced.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function HeroSection() {
  return (
    <>
      <Demo label="Home hero" note="fgc-home-hero — the cream frame on the dark field" surface="white" chrome>
        <div className="fgc-hero" style={{ position: "relative" }}>
          <div className="fgc-hero__face">
            <div className="fgc-hero__stack">
              <p className="fgc-eyebrow">CRAFTSMAN APOTHECARY · 85% SINGLE-ORIGIN DARK</p>
              <div className="fgc-demo-h1" style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "clamp(38px,5.6vw,68px)", lineHeight: 1.02, letterSpacing: "-0.01em", margin: "12px 0" }}>
                Real Chocolate.<br />Real Dose.<br />Made by Hand.
              </div>
              <p className="fgc-hero__sub" style={{ margin: "0 auto", maxWidth: "34rem" }}>{PRODUCT_COPY.sub}</p>
              <p className="fgc-hero__micro">{PRODUCT_COPY.micro}</p>
              <div className="fgc-hero__cta">
                <a className="fgc-btn fgc-btn--gold" href="#hero">Shop the five — {money(BASE_CENTS)} each →</a>
              </div>
              <p className="fgc-hero__note">{money(SUB_CENTS)} by subscription. Not for you? Tell us within 30 days.</p>
            </div>
            <div className="fgc-hero__art">
              <div className="fgc-hero__photo" style={{ display: "grid", placeItems: "center", color: "var(--gold)" }}>
                <Roundel size={120} />
              </div>
            </div>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Hierarchy">
          <ul>
            <li>Eyebrow, then headline, then sub, then the manifesto micro-line, then <b>one</b> CTA, then the fine print.</li>
            <li>Tiers sit 8–12px apart inside the stack; the CTA gets 36px of air above it.</li>
            <li>The photo is the largest element and is the LCP — it is <code>eager</code> with <code>fetchpriority="high"</code>.</li>
          </ul>
        </Block>
        <Block title="Copy rules">
          <ul>
            <li>Three-line headline, each line a complete statement. No sentence spans two lines for effect alone.</li>
            <li>Prices in the headline come from the data through tokens — <code>[price]</code>, <code>[sub_price]</code>.</li>
            <li>No claim in the hero. The boldest thing it says is what is in the bar.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FrameDemo() {
  return (
    <>
      <Demo label="The cream frame" note=".fgc-frame — the box translated to the page" surface="white">
        <div style={{ display: "grid", gap: 14 }}>
          <div className="fgc-frame" style={{ background: "var(--obsidian)", color: "var(--cream)" }}>
            <p className="fgc-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>DARK FIELD · 2PX CREAM FRAME</p>
            <p style={{ font: "400 14px/1.6 var(--font-body)", margin: "8px 0 0", opacity: 0.85 }}>
              Every dark surface carries the same frame, inset from the edge by the gutter.
            </p>
          </div>
          <div className="fgc-frame" style={{ background: "#fff" }}>
            <p className="fgc-label" style={{ margin: 0, color: "var(--muted)" }}>LIGHT SURFACE</p>
            <p style={{ font: "400 14px/1.6 var(--font-body)", margin: "8px 0 0" }}>
              On parchment the frame becomes a hairline rule, not a cream border.
            </p>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>2px, <code>var(--cream)</code>, radius 2px. The frame never becomes 1px or 4px for emphasis.</li>
            <li>The inset padding is the gutter, so the frame&rsquo;s edge and the page&rsquo;s content line agree.</li>
            <li>No rounded frame. A frame with a 12px radius contradicts the box.</li>
          </ul>
        </Block>
        <Block title="Why it works">
          <ul>
            <li>It is the packaging&rsquo;s cream border, so the site is recognisably the product.</li>
            <li>It gives the dark field an edge without a shadow, which keeps the surfaces flat.</li>
            <li>It is a container, not a decoration: it says &ldquo;this is one object&rdquo;.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FiveBarGrid() {
  return (
    <>
      <Demo label="Product grid" note="fgc-product-card — the five-bar shelf" surface="parchment">
        <div className="fgc-announce" style={{ marginBottom: 16, padding: "8px 14px" }}>
          <span className="fgc-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>ONE RECIPE · FIVE REASONS</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 12 }}>
          {SKUS.map((s) => (
            <article className="fgc-fivecard" key={s.handle} data-sku={s.handle} style={{ ["--sku-field" as string]: s.field, padding: 12, border: "1px solid var(--rule-light)", borderRadius: "var(--fgc-radius)", background: "#fff" }}>
              <div className="fgc-fivecard__art fgc-placeholder" style={{ aspectRatio: "1", display: "grid", placeItems: "center", color: "var(--gold)" }}>
                <Roundel size={44} />
              </div>
              <p className="fgc-card__ritual" style={{ marginTop: 8 }}>{s.ritual}</p>
              <h3 className="fgc-fivecard__title">{s.name}</h3>
              <span className="fgc-data fgc-spine" style={{ fontSize: 9.5 }}><Spine cacao={s.cacao} species={s.species} squares={s.squares} /></span>
              <p className="fgc-card__price" style={{ marginTop: 6 }}>{money(BASE_CENTS)}</p>
            </article>
          ))}
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Five cards, same height, same rhythm. Never a &ldquo;featured&rdquo; card that is 1.4× bigger.</li>
            <li>Every card shows the same spec fields, so a buyer compares like with like.</li>
            <li>Each card on the collection page carries its own action; the home grid links out.</li>
          </ul>
        </Block>
        <Block title="What is intentionally identical">
          <ul>
            <li>The image treatment, the ritual line, the spine line, the price.</li>
            <li>The only variation allowed is the SKU field colour and the words.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function SpecsDemo() {
  return (
    <>
      <Demo label="Spec strip" note=".fgc-product__specs — three facts, no adjectives" surface="white">
        <div className="fgc-product__specs" style={{ margin: 0 }}>
          <div className="fgc-product__spec"><b>2,000 mg</b><span>Extract per bar</span></div>
          <div className="fgc-product__spec"><b>8:1</b><span>Extraction ratio</span></div>
          <div className="fgc-product__spec"><b>10</b><span>Squares</span></div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Three cells, equal width, hairline dividers, no last divider.</li>
            <li>Figure in the data face at 15px; label in caps at 9px. The figure is the point.</li>
            <li>Never more than three — a fourth turns a glance into a table.</li>
          </ul>
        </Block>
        <Block title="Where it sits">
          <ul>
            <li>Directly under the product name, above the price.</li>
            <li>It answers &ldquo;how much is actually in this?&rdquo; before the customer asks.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function AccordionDemo() {
  const rows = [
    ["How it is made", "Cocoa mass, cane sugar and cocoa butter are refined together, then the fruiting-body extract is folded in cold before tempering."],
    ["Ingredients", PRODUCT_COPY.ingredients],
    ["Safety & compliance", PRODUCT_COPY.noClaim],
    ["Melt-free shipping", "Packed in an insulated mailer with a phase-change sheet. Hong Kong next-day; overseas 3–5 days."],
  ];
  return (
    <>
      <Demo label="Accordion" note=".fgc-accordion — details/summary, no JS" surface="white">
        <div className="fgc-accordion">
          {rows.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <div style={{ font: "400 13.5px/1.65 var(--font-body)", color: "var(--muted)", paddingBottom: 14, maxWidth: "44rem" }}>{a}</div>
            </details>
          ))}
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Native <code>&lt;details&gt;</code>. It works before the JavaScript loads and it prints open.</li>
            <li>The summary carries a plus that becomes a minus — a chevron is for navigation, not disclosure.</li>
            <li>First row closed by default: the customer decides what to open.</li>
          </ul>
        </Block>
        <Block title="Copy">
          <ul>
            <li>Questions are questions. &ldquo;How it is made&rdquo;, not &ldquo;Manufacturing&rdquo;.</li>
            <li>The safety row states what is <b>not</b> in the bar, once, in the approved wording.</li>
            <li>No row may contain a health outcome.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function PricingDemo() {
  return (
    <>
      <Demo label="Pricing block" note="on the subscribe page" surface="white">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 12 }}>
          {PLANS.map((p) => (
            <div key={p.id} style={{ border: p.id === "monthly" ? "2px solid var(--obsidian)" : "1px solid var(--rule-light)", borderRadius: "var(--fgc-radius)", padding: 14, background: p.id === "monthly" ? "rgba(212,175,106,.12)" : "#fff" }}>
              <p className="fgc-eyebrow" style={{ margin: "0 0 6px" }}>{p.name}</p>
              <p className="fgc-data" style={{ fontSize: 22, margin: 0 }}>{money(p.cents)}</p>
              <p style={{ font: "400 11.5px/1.4 var(--font-body)", color: "var(--muted)", margin: "2px 0 10px" }}>{p.period || "one delivery"}</p>
              <ul style={{ margin: 0, paddingLeft: 15, display: "grid", gap: 4 }}>
                {p.features.map((ft) => <li key={ft} style={{ font: "400 11.5px/1.5 var(--font-body)" }}>{ft}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Demo>
      <Grid2>
        <Block title="The model">
          <ul>
            <li>Bars are {money(BASE_CENTS)}. Subscription is 15% off → {money(SUB_CENTS)} per delivery.</li>
            <li>The flight is five bars at the subscription rate: {money(PLANS[3].cents)}.</li>
            <li>Base price follows the nearest-10 rule, so a tier never ends in a panic number like 97.</li>
          </ul>
        </Block>
        <Block title="Rules">
          <ul>
            <li>The recommended tier is marked by border weight and a wash, not by a ribbon or a colour explosion.</li>
            <li>Every tier states what happens if you cancel. A subscription page that hides that is a trap.</li>
            <li>Prices come from the selling plan, not from the page.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FooterSection() {
  return (
    <>
      <Demo label="Footer" note="fgc-footer — four gold headings on obsidian" surface="plain">
        <div style={{ background: "var(--obsidian)", color: "var(--cream)", padding: "clamp(20px,4vw,40px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 20 }}>
            {[
              ["Shop", ["All bars", "The Brain Booster", "Subscribe & save", "Cart"]],
              ["Learn", ["The Standard", "Read the label", "Transparency FAQ", "Our cacao", "The journal"]],
              ["The story", ["Wholesale enquiries", "Subscribe & save"]],
              ["Legal", ["Privacy policy", "Common questions", "Read the label"]],
            ].map(([h, links]) => (
              <div key={h as string}>
                <p className="fgc-eyebrow" style={{ color: "var(--gold)", margin: "0 0 10px" }}>{h}</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 7 }}>
                  {(links as string[]).map((l) => (
                    <li key={l}><a href="#footer" style={{ font: "400 12.5px/1.4 var(--font-body)", color: "var(--cream)", textDecoration: "none", opacity: 0.82 }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <hr style={{ border: 0, borderTop: "1px solid rgba(212,175,106,.35)", margin: "22px 0 14px" }} />
          <p className="fgc-data" style={{ fontSize: 9.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.8, margin: 0 }}>
            Fun Guy Chocolate · Hong Kong · Made with functional mushrooms. No added caffeine.
          </p>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Gold column headings, cream links, one legal line. Nothing else.</li>
            <li>Four columns max; a fifth column is a sitemap, not a footer.</li>
            <li>Every link in the footer exists in the main navigation or a page — no dead ends.</li>
          </ul>
        </Block>
        <Block title="Legal line">
          <ul>
            <li>Company name, market, and the caffeine statement. Exactly once, exactly this length.</li>
            <li>No &ldquo;FDA&rdquo;, no &ldquo;not evaluated&rdquo; language — it implies a claim we are not making.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
