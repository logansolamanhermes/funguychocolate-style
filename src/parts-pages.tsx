/**
 * Pages — every customer-facing screen the storefront ships, documented as a pattern.
 *
 * A page entry states the job the page does, the order of its regions, and the rules that are
 * easy to break when someone edits it six months from now.
 */
import { Block, Demo, Grid2 } from "./shell";
import { Icon, Roundel, Spine, money } from "./components/ui";
import { BASE_CENTS, PLANS, PRODUCT_COPY, SKUS, SUB_CENTS } from "./data";

export function HomePage() {
  return (
    <>
      <Block title="The order of the page">
        <ul>
          <li><b>Announcement</b> — the three facts, one line.</li>
          <li><b>Hero</b> — frame, eyebrow, three-line headline, sub, micro manifesto, one CTA, fine print, photo.</li>
          <li><b>Proof bar</b> — 2,000mg · 8:1 · five bars, plus a link to the standard.</li>
          <li><b>Compare label</b> — what is in the bar versus what is usually in one.</li>
          <li><b>Product grid</b> — the five bars, identical cards.</li>
          <li><b>Footer</b> — four columns, one legal line.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="What the page must do">
          <ul>
            <li>Answer &ldquo;what is this?&rdquo; in the first viewport without a scroll.</li>
            <li>Make the price visible in the hero CTA — this is a {money(BASE_CENTS)} bar, not a luxury tease.</li>
            <li>Give exactly one next step: shop the five.</li>
          </ul>
        </Block>
        <Block title="What it must not do">
          <ul>
            <li>No carousel of three different messages. One hero, one claim.</li>
            <li>No newsletter modal on arrival.</li>
            <li>No second CTA competing with the first.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function PdpPage() {
  return (
    <>
      <Demo label="Product detail — region order" note="fgc-product" surface="white">
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 24 }}>
          <div className="fgc-product__media" style={{ padding: 18, display: "grid", placeItems: "center", color: "var(--gold)", ["--sku-field" as string]: SKUS[0].field }}>
            <Roundel size={92} />
          </div>
          <div className="fgc-product__info" style={{ position: "static" }}>
            <p className="fgc-eyebrow" style={{ margin: 0 }}>{SKUS[0].ritual}</p>
            <div className="fgc-sku" style={{ fontFamily: "var(--font-caps)", fontSize: 34, letterSpacing: ".06em", lineHeight: 1.1, margin: "8px 0 6px" }}>Brain Booster</div>
            <span className="fgc-data fgc-spine" style={{ fontSize: 10.5 }}><Spine /></span>
            <p style={{ font: "italic 400 15px/1.5 var(--font-display)", color: "var(--muted)", margin: "8px 0 14px" }}>{SKUS[0].ritualNote}</p>
            <div className="fgc-product__specs" style={{ margin: "0 0 14px" }}>
              <div className="fgc-product__spec"><b>2,000 mg</b><span>Extract</span></div>
              <div className="fgc-product__spec"><b>8:1</b><span>Ratio</span></div>
              <div className="fgc-product__spec"><b>10</b><span>Squares</span></div>
            </div>
            <div className="fgc-product__price">{money(BASE_CENTS)} <span className="fgc-product__unit">/ {money(Math.round(BASE_CENTS / 10))} per square</span></div>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="Region order — do not reorder">
          <ul>
            <li>Media left on the SKU field; info right with a 10% right margin at ≥900px.</li>
            <li>Eyebrow (the ritual), name, spine, ritual note, spec strip, price + unit price.</li>
            <li>Plan cards, then the buy block, then reassurance, then accordions.</li>
          </ul>
        </Block>
        <Block title="Rules">
          <ul>
            <li>The buy block spans the full info column — the form is not a narrower box inside it.</li>
            <li>Add to cart and Buy now stack with 10px between them; they are two actions, not one tall button.</li>
            <li>The unit price is mandatory: a cheaper bar is only cheaper per gram if you say so.</li>
            <li>One <code>h1</code> per page, and it is the product name.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function CollectionPage() {
  return (
    <>
      <Block title="Regions">
        <ul>
          <li><b>Head</b> — eyebrow, collection title, intro line, count.</li>
          <li><b>Grid</b> — the same card as the home grid, 3-up at desktop, 2-up at tablet, 1-up at phone.</li>
          <li><b>Footer</b> — unchanged.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>A collection with one product still shows the grid, not a lone hero.</li>
            <li>Empty collection is a designed state with a route back to the shop — never a blank page.</li>
            <li>Filters live on the left at desktop and in a drawer on mobile; the same sections render in both.</li>
          </ul>
        </Block>
        <Block title="Copy">
          <ul>
            <li>The intro is one sentence about the collection, not about the brand.</li>
            <li>Counts are real, from the collection object — never a hardcoded &ldquo;5 products&rdquo;.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function CartDrawerPage() {
  return (
    <>
      <Demo label="Cart drawer — summary foot" note=".fgc-cart__foot" surface="white">
        <div style={{ maxWidth: 380, border: "1px solid var(--rule-light)", borderRadius: "var(--fgc-radius)", overflow: "hidden" }}>
          <div style={{ padding: 14, borderBottom: "1px solid var(--rule-light)", display: "flex", gap: 10 }}>
            <div style={{ width: 54, height: 54, background: "var(--sku-field)", display: "grid", placeItems: "center", color: "var(--gold)" }}><Roundel size={30} /></div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, font: "500 13px/1.3 var(--font-body)" }}>The Brain Booster</p>
              <p style={{ margin: "3px 0 0", font: "400 10.5px/1.3 var(--font-data)", color: "var(--muted)" }}>Delivered every 30 days</p>
            </div>
            <span className="fgc-data" style={{ fontSize: 12 }}>{money(SUB_CENTS)}</span>
          </div>
          <div style={{ padding: 14, display: "grid", gap: 7 }}>
            {[
              ["Subtotal", money(SUB_CENTS)],
              ["Shipping", "calculated at next step"],
              ["Tax", "calculated at next step"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", font: "400 12px/1.4 var(--font-body)", color: "var(--muted)" }}>
                <span>{k}</span><span className="fgc-data" style={{ fontSize: 11.5 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--rule-light)", paddingTop: 8, font: "600 13px/1.4 var(--font-body)" }}>
              <span>Total</span><span className="fgc-data">{money(SUB_CENTS)}+</span>
            </div>
            <button className="fgc-btn fgc-btn--dark" type="button" style={{ width: "100%", marginTop: 6 }}>Checkout</button>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="The summary is an honest ledger">
          <ul>
            <li>One row per adjustment: subtotal, each discount, shipping, tax.</li>
            <li>Anything not known yet says &ldquo;calculated at next step&rdquo; — it never shows 0.</li>
            <li>The total carries a trailing &ldquo;+&rdquo; while charges are pending, and a note below says so in words.</li>
            <li>&ldquo;Taxes included&rdquo; replaces the tax row when the market includes it — no double counting.</li>
          </ul>
        </Block>
        <Block title="Behaviour">
          <ul>
            <li>Add to cart opens the drawer; Escape closes it and returns focus to the trigger.</li>
            <li>Remove is immediate with a 6-second Undo — not a confirmation dialog.</li>
            <li>Undo restores the subscription plan, not just the variant. Losing the plan silently changes the price.</li>
            <li>Quantity changes re-fetch the section, so prices and discounts always agree with the server.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function SubscribePage() {
  return (
    <>
      <Block title="The job">
        <ul>
          <li>Explain in one screen why a subscription is worth it: 15% off, every 30 days, pause or cancel.</li>
          <li>Show the four ways to buy: one-time, monthly, bi-weekly, the five-bar flight.</li>
          <li>Answer the three objections before they are raised: freshness, commitment, delivery.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>No countdown, no scarcity theatre. The offer is a discount, not a pressure tactic.</li>
            <li>Every price on the page comes from the selling plan; the 15% is a setting.</li>
            <li>Cancel is a link, not a support email.</li>
          </ul>
        </Block>
        <Block title="Copy">
          <ul>
            <li>Savings stated in currency, not just a percentage: &ldquo;{money(SUB_CENTS)} instead of {money(BASE_CENTS)}&rdquo;.</li>
            <li>Cadence in words a person uses: &ldquo;every 30 days&rdquo;, not &ldquo;monthly billing cycle&rdquo;.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function StandardPage() {
  return (
    <>
      <Block title="The job">
        <ul>
          <li>State the standard the brand holds itself to: what is in the bar, what is not, how it is made.</li>
          <li>Be the page a sceptical buyer reads before spending {money(BASE_CENTS)} on chocolate.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="Structure">
          <ul>
            <li>Eyebrow, title, one-paragraph thesis.</li>
            <li>Numbered principles — each a claim we can keep, not a promise about the customer&rsquo;s body.</li>
            <li>The ingredient list, closed.</li>
            <li>What we do not do: the denials, stated once and plainly.</li>
          </ul>
        </Block>
        <Block title="The line not to cross">
          <ul>
            <li>Standards are about <b>what we make</b>, never about <b>what it will do for you</b>.</li>
            <li>&ldquo;Every ingredient named&rdquo; is a standard. &ldquo;Supports immunity&rdquo; is a claim.</li>
            <li>The denial sentence exists once, in the approved wording, and nowhere else on the site.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function JournalPage() {
  return (
    <>
      <Block title="The job">
        <ul>
          <li>Long-form pieces about cacao, mushrooms and making, in the brand&rsquo;s voice.</li>
          <li>An archive that reads as a publication, not a blog roll of thumbnails.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Article cards carry a date, a title, and one line of standfirst. No author avatar unless there is a real author page.</li>
            <li>Dates are ISO in markup, human in display.</li>
            <li>Reading width is capped near 68 characters — the same measure as the article body.</li>
          </ul>
        </Block>
        <Block title="Copy">
          <ul>
            <li>No listicles, no &ldquo;top 10 benefits&rdquo;. Ever.</li>
            <li>If a piece mentions a mechanism, it cites or it does not run.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function SearchPage() {
  return (
    <>
      <Block title="The job">
        <ul>
          <li>Answer a query with products, pages and journal pieces, in one ranked list.</li>
          <li>Never show a blank page: zero results is a designed state with a route back.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Results use the same card as the collection — a search result is not a second card vocabulary.</li>
            <li>The count is real and pluralised correctly (&ldquo;1 result&rdquo;).</li>
            <li>Query is echoed in the heading so the customer can see what was searched.</li>
          </ul>
        </Block>
        <Block title="States">
          <ul>
            <li><b>No query</b> — an intro and the five bars.</li>
            <li><b>No results</b> — the empty message plus the collection link.</li>
            <li><b>Results</b> — heading with count, then the grid.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function PasswordPage() {
  return (
    <>
      <Demo label="Store password gate" surface="white">
        <div style={{ maxWidth: 400, margin: "0 auto", textAlign: "center" }}>
          <span style={{ color: "var(--bronze)", display: "inline-block" }}><Roundel size={72} /></span>
          <p className="fgc-eyebrow" style={{ margin: "12px 0 6px" }}>OPENING SOON</p>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 34, margin: "0 0 8px" }}>Fun Guy Chocolate</div>
          <p style={{ font: "400 13.5px/1.6 var(--font-body)", color: "var(--muted)", margin: "0 0 18px" }}>
            Small batches. No added caffeine. Opening soon.
          </p>
          <label className="fgc-label" htmlFor="pw">Store password</label>
          <input className="fgc-input" id="pw" type="password" />
          <button className="fgc-btn fgc-btn--dark" type="button" style={{ width: "100%", marginTop: 10 }}>Enter</button>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>The whole form fits in the first viewport — a gate you have to scroll to is a gate nobody passes.</li>
            <li>Roundel, brand name, one line of copy, one field, one button. Nothing else.</li>
            <li>It uses the same field and button as the rest of the site, because it is the same site.</li>
          </ul>
        </Block>
        <Block title="Why brand it">
          <ul>
            <li>The password page is often the first thing a customer ever sees.</li>
            <li>A generic gate reads as &ldquo;this shop is not finished&rdquo;; a branded one reads as &ldquo;not open yet&rdquo;.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <Demo label="404" surface="white">
        <div style={{ maxWidth: 460 }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 38, margin: "0 0 8px" }}>Page not found</div>
          <p style={{ font: "400 14px/1.6 var(--font-body)", color: "var(--muted)", margin: "0 0 16px" }}>
            That page has gone to ground. Try the shop, or search below.
          </p>
          <a className="fgc-btn fgc-btn--gold" href="#pages">Back to the shop</a>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Say what happened in plain words, then give one route back.</li>
            <li>The header and footer still render, so navigation is never lost.</li>
            <li>No &ldquo;Oops!&rdquo;, no illustration of a sad mushroom.</li>
          </ul>
        </Block>
        <Block title="Copy">
          <ul>
            <li>One sentence of explanation, one CTA. Nothing that blames the customer.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
