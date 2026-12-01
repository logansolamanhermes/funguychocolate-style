/**
 * Components — the atoms every page is assembled from, shown in the state they ship in.
 *
 * Each demo is built from the production class names (`.fgc-btn--dark`, `.fgc-card`,
 * `.fgc-plan`, …), so the stylesheet here is the same one the theme loads. If a demo looks
 * wrong, the theme is wrong.
 */
import { useState } from "react";
import { Block, Demo, Grid2 } from "./shell";
import { Icon, Roundel, Spine, money } from "./components/ui";
import { BASE_CENTS, FLIGHT_CENTS, PLANS, SKUS, SUB_CENTS, PRODUCT_COPY } from "./data";

export function Buttons() {
  return (
    <>
      <Demo label="Button family" note="hover a filled button to see the foil glint" surface="white">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <button className="fgc-btn fgc-btn--dark" type="button">Add to cart</button>
          <button className="fgc-btn fgc-btn--gold" type="button">Subscribe &amp; save</button>
          <button className="fgc-btn fgc-btn--outline" type="button">Buy now →</button>
          <a className="fgc-mono-link" href="#identity">Read the standard</a>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16, alignItems: "center" }}>
          <button className="fgc-btn fgc-btn--dark" type="button" disabled style={{ opacity: 0.45, cursor: "not-allowed" }}>Sold out</button>
          <button className="fgc-btn fgc-btn--gold" type="button" style={{ minHeight: 44, padding: "10px 18px", fontSize: 10.5 }}>
            <Icon name="plus" size={13} /> Sell
          </button>
        </div>
      </Demo>
      <Grid2>
        <Block title="The button law">
          <ul>
            <li><b>One primary per screen.</b> Dark is the commerce action, gold is the subscription action. Both at once is a coin flip.</li>
            <li>Full width inside a form and on mobile; inline in a bar or a card footer.</li>
            <li>52px minimum height, 2px radius, uppercase 12px at <code>.13em</code>.</li>
            <li>The foil glint is the only loop in the system, and it runs <b>on hover/focus only</b> — never at rest.</li>
          </ul>
        </Block>
        <Block title="States">
          <ul>
            <li><b>rest</b> — flat fill, no shadow.</li>
            <li><b>hover</b> — fill shifts to bronze (dark) or deeper gold (gold), glint runs.</li>
            <li><b>focus-visible</b> — bronze outline at 2px, offset 3px, around the button.</li>
            <li><b>active</b> — 1px press, no colour change.</li>
            <li><b>disabled</b> — 45% opacity, <code>not-allowed</code>, still focusable for screen readers.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FormFields() {
  return (
    <>
      <Demo label="Fields" note=".fgc-label + .fgc-input" surface="white">
        <div style={{ display: "grid", gap: 14, maxWidth: 380 }}>
          <label className="fgc-label" htmlFor="demo-email">Email</label>
          <input className="fgc-input" id="demo-email" type="email" placeholder="you@example.com" />
          <label className="fgc-label" htmlFor="demo-note">Order notes</label>
          <textarea className="fgc-input" id="demo-note" rows={3} placeholder="Add a note for us" />
          <label className="fgc-label" htmlFor="demo-pw">Store password</label>
          <input className="fgc-input" id="demo-pw" type="password" defaultValue="open-sesame" />
          <button className="fgc-btn fgc-btn--dark" type="button" style={{ width: "100%" }}>Continue</button>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Label above, always visible — no placeholder-as-label.</li>
            <li>2px rule border, radius 2px, gold focus-visible ring outside the border.</li>
            <li>Every input has a real <code>&lt;label for&gt;</code>; a placeholder is an example, not a name.</li>
            <li>Errors sit next to the field and are announced with <code>aria-live</code>.</li>
          </ul>
        </Block>
        <Block title="Why the field is not a pill">
          <ul>
            <li>The box is a rectangle. A pill input next to a square button reads as two systems.</li>
            <li>Autofill and password managers key off the input type and autocomplete, not the shape.</li>
            <li>The focus ring is the bronze token — the same one the guide uses, so focus looks the same everywhere.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function ProductCardDemo() {
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  return (
    <>
      <Demo label="Product card" note=".fgc-card — the collection grid unit" surface="parchment">
        <div className="fgc-cardgrid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 14 }}>
          {SKUS.slice(0, 3).map((s) => (
            <article className="fgc-card" key={s.handle} data-sku={s.handle} style={{ ["--sku-field" as string]: s.field }}>
              <div className="fgc-card__media fgc-placeholder" style={{ aspectRatio: "1", display: "grid", placeItems: "center" }}>
                <span style={{ color: "var(--gold)", opacity: 0.85 }}><Roundel size={54} /></span>
              </div>
              <div className="fgc-card__body">
                <p className="fgc-card__ritual">{s.ritual}</p>
                <h3 className="fgc-card__title">{s.name}</h3>
                <p className="fgc-card__spec">{s.extractMg.toLocaleString("en-HK")}MG EXTRACT · {s.ratio} · 0MG CAFFEINE</p>
                <p className="fgc-card__price">{money(BASE_CENTS)}</p>
                <div className="fgc-card__actions">
                  <a className="fgc-btn fgc-btn--dark" href="#product-card">View</a>
                  <button
                    type="button"
                    className="fgc-btn fgc-btn--outline"
                    aria-label={`Save ${s.name} to your list`}
                    aria-pressed={Boolean(liked[s.handle])}
                    onClick={() => setLiked((l) => ({ ...l, [s.handle]: !l[s.handle] }))}
                    style={{ minWidth: 0, padding: "10px 12px" }}
                  >
                    <Icon name="heart" size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Demo>
      <Grid2>
        <Block title="Anatomy">
          <ul>
            <li>Media on the SKU field colour, square, with a 2px cream frame on dark surfaces.</li>
            <li>Ritual line in mono caps, then the Cormorant name, then one spec line.</li>
            <li>Price in the data face, <b>plus</b> the unit price where a unit exists.</li>
            <li>Exactly one primary action. A secondary icon action is allowed; a second button is not.</li>
          </ul>
        </Block>
        <Block title="What a card must never do">
          <ul>
            <li>Invent a claim. &ldquo;Boosts focus&rdquo; is not a spec; <code>2,000MG · 8:1</code> is.</li>
            <li>Show a strikethrough &ldquo;was&rdquo; price unless a real compare-at exists in the product data.</li>
            <li>Hide the unit price when the pack size varies — that is how a buyer gets misled by a cheaper bar.</li>
            <li>Use a hover-only affordance for the primary action.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function PlanPickerDemo() {
  const [sel, setSel] = useState("monthly");
  const [qty, setQty] = useState(1);
  const plan = PLANS.find((p) => p.id === sel)!;
  return (
    <>
      <Demo label="Purchase plan picker" note=".fgc-plans — the PDP's decision surface" surface="white">
        <div className="fgc-plans" style={{ display: "block", width: "100%", maxWidth: 520, margin: 0 }}>
          <p className="fgc-plans__title">Select a plan</p>
          <div className="fgc-plans__list">
            {PLANS.map((p) => (
              <label
                key={p.id}
                className={`fgc-plan${sel === p.id ? " is-selected" : ""}`}
                style={sel === p.id ? { border: "2px solid var(--obsidian)", background: "rgba(212,175,106,.12)", padding: 14 } : undefined}
              >
                <input
                  type="radio"
                  name="demo-plan"
                  value={p.id}
                  checked={sel === p.id}
                  onChange={() => setSel(p.id)}
                  style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
                />
                <span className="fgc-plan__radio" aria-hidden="true" />
                <span className="fgc-plan__head">
                  <span className="fgc-plan__name">{p.name}</span>
                  <span className="fgc-plan__desc">{p.desc}</span>
                  {p.badge && <span className="fgc-plan__badge">{p.badge}</span>}
                </span>
                <span className="fgc-plan__price">
                  <b className="fgc-data">{money(p.cents * qty)}</b>
                  {p.period && <i>{p.period}</i>}
                </span>
                {sel === p.id && (
                  <span className="fgc-plan__more">
                    <span className="fgc-plan__more-in">
                      <ul className="fgc-plan__features">
                        {p.features.map((ft) => (
                          <li key={ft}><Icon name="check" size={14} /><span>{ft}</span></li>
                        ))}
                      </ul>
                      <span className="fgc-plan__divider" />
                      <span className="fgc-plan__qty">
                        <span className="fgc-plan__qty-label">Quantity</span>
                        <span className="fgc-plan__qty-ctrl">
                          <button type="button" className="fgc-plan__qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                          <span className="fgc-plan__qty-val fgc-data">{qty}</span>
                          <button type="button" className="fgc-plan__qty-btn" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">+</button>
                        </span>
                      </span>
                    </span>
                  </span>
                )}
              </label>
            ))}
          </div>
          <button className="fgc-btn fgc-btn--dark" type="button" style={{ width: "100%", marginTop: 10 }}>
            Add to cart — {money(plan.cents * qty)}
          </button>
        </div>
      </Demo>
      <Grid2>
        <Block title="The pricing model this encodes">
          <ul>
            <li>Base bar is <b>{money(BASE_CENTS)}</b>. Subscription is 15% off → <b>{money(SUB_CENTS)}</b> per delivery.</li>
            <li>The Five-Bar Flight is five bars at the subscription rate: <b>{money(PLANS[3].cents)}</b>.</li>
            <li>Prices come from product data through <code>fgc-money</code>, never from a literal in markup.</li>
            <li>The discount percentage is a theme setting (<code>fgc_sub_discount_pct</code>), not a constant in the template.</li>
          </ul>
        </Block>
        <Block title="Selection behaviour">
          <ul>
            <li>Stacked cards, radio semantics — a plan is one choice, so it is never a checkbox.</li>
            <li>The selected card expands to show ticks and the quantity stepper; the rest stay collapsed.</li>
            <li>Changing plan or quantity updates the button price immediately, and the hidden <code>selling_plan</code> input with it.</li>
            <li>A subscription that cannot be paused or cancelled is not a subscription — say so on the card.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function QuantityDemo() {
  const [q, setQ] = useState(1);
  return (
    <Demo label="Quantity stepper" note=".fgc-plan__qty" surface="white">
      <span className="fgc-plan__qty" style={{ maxWidth: 260 }}>
        <span className="fgc-plan__qty-label">Quantity</span>
        <span className="fgc-plan__qty-ctrl">
          <button type="button" className="fgc-plan__qty-btn" onClick={() => setQ((v) => Math.max(1, v - 1))} aria-label="Decrease quantity">−</button>
          <span className="fgc-plan__qty-val fgc-data">{q}</span>
          <button type="button" className="fgc-plan__qty-btn" onClick={() => setQ((v) => Math.min(20, v + 1))} aria-label="Increase quantity">+</button>
        </span>
      </span>
    </Demo>
  );
}

export function BadgesDemo() {
  return (
    <>
      <Demo label="Marks" surface="white">
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <span className="fgc-verified">Verified seller</span>
          <span className="fgc-plan__badge">SAVE 15%</span>
          <span className="fgc-eyebrow" style={{ margin: 0 }}>CRAFTSMAN APOTHECARY</span>
          <span className="fgc-data fgc-spine" style={{ fontSize: 11 }}><Spine /></span>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li><b>Verified</b> is cobalt and means one thing only: an identity or a business that was checked.</li>
            <li><b>Save 15%</b> is computed from the selling plan, never typed.</li>
            <li><b>The spine</b> is the pack motif: <code>85% CHOCOLATE · SPECIES · 10 SQUARES</code>. Same order, always.</li>
            <li>No badge is decoration. If it does not carry a fact, it does not ship.</li>
          </ul>
        </Block>
        <Block title="Copy that is banned from a badge">
          <ul>
            <li>Outcome words: <i>boost, focus, immunity, calm, detox</i>.</li>
            <li>Unverifiable superlatives: <i>best, strongest, clinically</i>.</li>
            <li>Anything implying a controlled substance, even as a denial, in a badge.</li>
            <li>The denial sentence belongs in body copy, once, worded exactly as approved.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function AlertsDemo() {
  return (
    <>
      <Demo label="Alerts" surface="white">
        <div style={{ display: "grid", gap: 10, maxWidth: 560 }}>
          <div style={{ border: "1px solid var(--cobalt)", color: "var(--cobalt)", padding: "10px 12px", borderRadius: "var(--fgc-radius)", font: "400 13px/1.5 var(--font-body)" }}>
            <b>Verification pending.</b> We will email you when the check finishes.
          </div>
          <div style={{ border: "1px solid var(--bronze)", background: "rgba(212,175,106,.12)", padding: "10px 12px", borderRadius: "var(--fgc-radius)", font: "400 13px/1.5 var(--font-body)" }}>
            <b>Only 12 bars left</b> in this batch.
          </div>
          <div style={{ border: "1px solid var(--obsidian)", background: "var(--obsidian)", color: "var(--cream)", padding: "10px 12px", borderRadius: "var(--fgc-radius)", font: "400 13px/1.5 var(--font-body)" }}>
            Added to cart · <u>View cart</u>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Three levels only: information (cobalt), attention (bronze wash), confirmation (obsidian).</li>
            <li>Never red. Red is an error the customer caused; we do not have those.</li>
            <li>Announce with <code>role="status"</code> or <code>aria-live="polite"</code>; errors use <code>assertive</code>.</li>
            <li>An alert that stays forever is a paragraph. Auto-dismiss confirmations after 6s.</li>
          </ul>
        </Block>
        <Block title="Where they live">
          <ul>
            <li><b>Inline</b> next to the thing they describe — a field, a plan, a cart row.</li>
            <li><b>Toast</b> for confirmations that do not need a decision.</li>
            <li><b>Never</b> a modal for something the customer did not ask for.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function TableDemo() {
  return (
    <>
      <Demo label="Spec table" note="the ingredient / spec pattern" surface="white">
        <table className="ds-table">
          <thead>
            <tr><th>Per bar</th><th>Value</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Cacao</td><td><code>85%</code> single origin</td><td>metafield <code>fgc.cacao_pct</code></td></tr>
            <tr><td>Fruiting-body extract</td><td><code>2,000 mg</code></td><td>metafield <code>fgc.extract_mg</code></td></tr>
            <tr><td>Extraction ratio</td><td><code>8:1</code></td><td>metafield <code>fgc.extraction_ratio</code></td></tr>
            <tr><td>Squares</td><td><code>10</code></td><td>metafield <code>fgc.squares_per_bar</code></td></tr>
            <tr><td>Net weight</td><td><code>100 g</code></td><td>metafield <code>fgc.net_weight_g</code></td></tr>
            <tr><td>Added caffeine</td><td><code>0 mg</code></td><td>recipe</td></tr>
          </tbody>
        </table>
      </Demo>
      <Grid2>
        <Block title="Why a table and not prose">
          <ul>
            <li>A number a customer might compare belongs in a column, not a sentence.</li>
            <li>Numbers are mono and tabular so the decimal points line up.</li>
            <li>Every row names where the value comes from — if it is a metafield, the row says so.</li>
          </ul>
        </Block>
        <Block title="The claim boundary">
          <ul>
            <li>The table states <b>what is in the bar</b>. It never states what the bar will do to a body.</li>
            <li>&ldquo;2,000 mg extract&rdquo; is a fact. &ldquo;Supports cognition&rdquo; is a claim. Only the first ships.</li>
            <li>The ingredient list is closed: six items, nothing hidden, nothing &ldquo;proprietary&rdquo;.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function SearchPaletteDemo() {
  const [q, setQ] = useState("");
  const rows = [
    { title: "The Brain Booster", meta: "Lion's Mane · HK$100.00" },
    { title: "The Energy Spark", meta: "Cordyceps · HK$100.00" },
    { title: "The Body Guard", meta: "Chaga · HK$100.00" },
    { title: "The Chill Shield", meta: "Reishi · HK$100.00" },
    { title: "The Lady Glow", meta: "Bamboo Fungus · HK$100.00" },
  ].filter((r) => !q || r.title.toLowerCase().includes(q.toLowerCase()) || r.meta.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Demo label="Command palette" note="⌘K — click/action search" surface="white">
        <div style={{ maxWidth: 480 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, border: "1px solid var(--rule-light)", borderRadius: "var(--fgc-radius)", padding: "0 12px", height: 42, background: "#fff" }}>
            <Icon name="search" size={14} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search bars, pages, the standard…"
              aria-label="Search"
              style={{ flex: 1, border: 0, outline: 0, background: "transparent", font: "400 13px/1 var(--font-body)" }}
            />
            <span className="ds-kbd">⌘K</span>
          </div>
          <div style={{ border: "1px solid var(--rule-light)", borderTop: 0, borderRadius: "0 0 var(--fgc-radius) var(--fgc-radius)", overflow: "hidden" }}>
            {rows.length === 0 && <div style={{ padding: "12px 14px", font: "400 12.5px/1.5 var(--font-body)", color: "var(--muted)" }}>Nothing matched — try a shorter word.</div>}
            {rows.map((r) => (
              <div key={r.title} style={{ display: "flex", gap: 10, alignItems: "center", padding: "9px 14px", borderTop: "1px solid rgba(140,98,57,.12)", font: "400 12.5px/1.4 var(--font-body)" }}>
                <span style={{ flex: 1 }}>{r.title}</span>
                <span className="fgc-data" style={{ fontSize: 10.5, color: "var(--muted)" }}>{r.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Rows are built with <code>textContent</code>, never <code>innerHTML</code> — a product title can never inject markup.</li>
            <li>Suggested actions come first, then server results, deduped.</li>
            <li>Escape closes and returns focus to the trigger. ⌘K and Ctrl-K both open it.</li>
            <li>The money prefix travels as a <code>data-</code> attribute so a re-render keeps the right currency.</li>
          </ul>
        </Block>
        <Block title="Matching">
          <ul>
            <li>Fuzzy, but explainable: tokens, plurals, <code>&amp;</code>↔<code>and</code>, and one-character typos.</li>
            <li>A loose match is labelled &ldquo;close match&rdquo; rather than merged silently.</li>
            <li>Zero results is a designed state, not an empty box.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
