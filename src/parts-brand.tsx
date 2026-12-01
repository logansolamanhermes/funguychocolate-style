/**
 * The brand — as distinct from the design system.
 *
 * The rest of this guide answers "what does a button look like". This page answers the questions
 * that a designer, a copywriter and a packaging printer actually ask before they make anything:
 * what is this brand for, who is it talking to, what does it sound like, and which words are
 * finished and which are still mine to invent.
 *
 * Every claim here is either verifiable against the store or marked as proposed.
 */
import { Block, Demo, Grid2, PageSection } from "./shell";
import { PRODUCT_COPY, SKUS } from "./data";

export function BrandIdea() {
  return (
    <>
      <Demo label="The idea" surface="dark" chrome>
        <div style={{ display: "grid", gap: 10, textAlign: "center", padding: "clamp(10px,2vw,22px) 0" }}>
          <p className="fgc-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>
            THE STRATEGIC IDEA
          </p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px,4.6vw,48px)",
              lineHeight: 1.06,
              margin: 0,
              color: "var(--cream)",
            }}
          >
            A premium chocolate brand
            <br />
            that happens to be obsessed
            <br />
            with mushrooms.
          </p>
          <p style={{ font: "italic 400 15px/1.5 var(--font-display)", color: "var(--gold)", margin: "6px 0 0" }}>
            Not a mushroom supplement company that happens to sell chocolate.
          </p>
        </div>
      </Demo>

      <Grid2>
        <Block title="Why this order matters">
          <ul>
            <li>It puts <b>chocolate</b> first, so the product is judged as confectionery — taste, texture, provenance — not as a delivery mechanism.</li>
            <li>It keeps <b>mushrooms</b> as the interesting part, so the range has a reason to exist beyond flavour.</li>
            <li>It makes the claims rule structural rather than a restriction bolted on later: a chocolate brand has nothing to promise about a body.</li>
            <li>It survives expansion. A bar can become a gift box, a collaboration, a piece of writing. A supplement cannot leave its category.</li>
          </ul>
        </Block>
        <Block title="What it rules out">
          <ul>
            <li>Supplement language: <i>dosage, serving, formula, actives, clinically</i>.</li>
            <li>Wellness photography: bright white clinical shots, powder scoops, capsule bottles.</li>
            <li>Benefit-led headlines. The headline sells the object; the spec strip answers the question.</li>
            <li>Apothecary costume — mortar and pestle, latin script, aged paper. It is a costume, not a position.</li>
          </ul>
        </Block>
      </Grid2>

      <Grid2>
        <Block title="Positioning, in one sentence">
          <ul>
            <li><b>For</b> people who buy chocolate as a small luxury and are bored by the supplement aisle.</li>
            <li><b>The Fun Guy is</b> a Hong Kong chocolate house making five bars, each built around one functional mushroom.</li>
            <li><b>That</b> tastes like chocolate first, and is unusually honest about what is in it.</li>
            <li><b>Because</b> the curiosity is the reason to buy, and the flavour is the reason to come back.</li>
          </ul>
        </Block>
        <Block title="The three audiences, in order">
          <ul>
            <li><b>1. The chocolate buyer.</b> Buys on taste and looks. Will not read a spec table. Must be won in one viewport.</li>
            <li><b>2. The curious.</b> Noticed the mushroom and wants to know why. Reads the accordion, then the standard page.</li>
            <li><b>3. The repeat.</b> Knows the bar, buys the flight, gifts it. Decides on packaging and shipping, not on argument.</li>
            <li>Design for 1, be honest for 2, and make 3 easy. Inverting that order produces a supplement shop.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function BrandVoice() {
  return (
    <>
      <Demo label="Voice — one fact, said right and said wrong" surface="white">
        <table className="ds-table">
          <thead>
            <tr><th>The fact</th><th>Say this</th><th>Not this</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>What is in it</td>
              <td>2,000 mg of lion&rsquo;s mane extract, in an 85% bar.</td>
              <td>Powered by clinically studied functional mushrooms.</td>
            </tr>
            <tr>
              <td>Why five bars</td>
              <td>One recipe. Five reasons to reach for it.</td>
              <td>Our comprehensive mushroom range.</td>
            </tr>
            <tr>
              <td>The price</td>
              <td>HK$100 a bar. HK$85 if it comes every month.</td>
              <td>Affordable luxury for your wellness journey.</td>
            </tr>
            <tr>
              <td>The moment</td>
              <td>The hour after the laptop closes.</td>
              <td>Optimise your evening wind-down routine.</td>
            </tr>
            <tr>
              <td>Sourcing</td>
              <td>Fruiting body, not mycelium-on-grain.</td>
              <td>Premium, sustainably sourced, best-in-class.</td>
            </tr>
          </tbody>
        </table>
      </Demo>

      <Grid2>
        <Block title="The four rules of the voice">
          <ul>
            <li><b>Concrete beats evocative.</b> A number, a moment, an ingredient. If a sentence could belong to any brand, delete it.</li>
            <li><b>Short sentence, one idea.</b> Then a line break. The rhythm is the personality.</li>
            <li><b>Warm, not cute.</b> &ldquo;The hour after the laptop closes&rdquo; is warm. &ldquo;Time to unwind, bestie!&rdquo; is not.</li>
            <li><b>Confident, never boastful.</b> State the spec. Let the reader be impressed.</li>
          </ul>
        </Block>
        <Block title="Words we own, words we refuse">
          <ul>
            <li><b>Ours:</b> ritual, moment, square, extract, fruiting body, small batch, single origin, the flight.</li>
            <li><b>Refused:</b> dose, serving, formula, actives, stack, regimen, wellness journey, superfood.</li>
            <li>&ldquo;Dose&rdquo; is the one in transition: it survives in one product metafield, and the approved replacement copy is on the copy page.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function BrandProductStack() {
  return (
    <>
      <Demo label="The five identities" note="name · species · ritual · field" surface="white">
        <div style={{ display: "grid", gap: 10 }}>
          {SKUS.map((s) => (
            <div
              key={s.handle}
              style={{
                display: "grid",
                gridTemplateColumns: "4px minmax(0,1fr) auto",
                gap: 14,
                alignItems: "center",
                border: "1px solid var(--rule-light)",
                borderRadius: "var(--fgc-radius)",
                background: "#fff",
                overflow: "hidden",
              }}
            >
              <span style={{ background: s.field, alignSelf: "stretch" }} aria-hidden="true" />
              <div style={{ padding: "11px 0", minWidth: 0 }}>
                <p className="fgc-eyebrow" style={{ margin: "0 0 3px" }}>{s.ritual}</p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 21, margin: 0, lineHeight: 1.15 }}>{s.name}</p>
                <p style={{ font: "400 11px/1.4 var(--font-body)", color: "var(--muted)", margin: "3px 0 0" }}>{s.ritualNote}</p>
              </div>
              <div style={{ paddingRight: 14, textAlign: "right", minWidth: 118 }}>
                <p className="fgc-data" style={{ fontSize: 10, margin: 0, color: "var(--muted)", whiteSpace: "nowrap" }}>{s.species}</p>
                <p className="fgc-data" style={{ fontSize: 10, margin: 0, color: "var(--muted)", whiteSpace: "nowrap" }}>{s.field}</p>
              </div>
            </div>
          ))}
        </div>
      </Demo>

      <Grid2>
        <Block title="What is identical across all five">
          <ul>
            <li>Recipe, cacao percentage, extract weight, ratio, square count, net weight.</li>
            <li>The type stack, the frame, the wordmark, the spine formula.</li>
            <li>The price. A collection where one bar costs more is a range, not a flight.</li>
            <li>The spec strip&rsquo;s three figures — only the species name changes.</li>
          </ul>
        </Block>
        <Block title="What changes, and only this">
          <ul>
            <li><b>Species</b> — the one real difference in the bar.</li>
            <li><b>Ritual</b> — the moment it is for, in the customer&rsquo;s own words.</li>
            <li><b>Field colour</b> — the 4 px identity strip and the product media ground.</li>
            <li>Four of five fields are too close to tell apart on a swatch page. That is measured on the identity page, and fixing it is a packaging decision, not a design-system one.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function BrandCopyLibrary() {
  return (
    <>
      <Demo label="Copy that is approved and shipping" note="from templates/ and config/settings_data.json" surface="white">
        <div style={{ display: "grid", gap: 14 }}>
          <div>
            <p className="fgc-eyebrow" style={{ margin: "0 0 4px" }}>Headline</p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 26, margin: 0, lineHeight: 1.12 }}>
              Real Chocolate.
              <br />
              Real Dose.
              <br />
              Made by Hand.
            </p>
          </div>
          <hr className="fgc-rule" />
          <div>
            <p className="fgc-eyebrow" style={{ margin: "0 0 4px" }}>Supporting line</p>
            <p style={{ font: "400 14px/1.6 var(--font-body)", margin: 0, maxWidth: "44rem" }}>{PRODUCT_COPY.sub}</p>
          </div>
          <hr className="fgc-rule" />
          <div>
            <p className="fgc-eyebrow" style={{ margin: "0 0 4px" }}>Announcement bar</p>
            <p className="fgc-data" style={{ fontSize: 10.5, letterSpacing: ".1em", margin: 0 }}>
              2,000MG FRUITING-BODY EXTRACT PER BAR · 85% SINGLE-ORIGIN DARK · NO ADDED CAFFEINE
            </p>
          </div>
          <hr className="fgc-rule" />
          <div>
            <p className="fgc-eyebrow" style={{ margin: "0 0 4px" }}>The denial — the only one, and only here</p>
            <p style={{ font: "400 13.5px/1.6 var(--font-body)", margin: 0, maxWidth: "46rem" }}>{PRODUCT_COPY.noClaim}</p>
          </div>
        </div>
      </Demo>
      <Grid2>
        <Block title="How this library is kept">
          <ul>
            <li>Approved copy lives in the theme — a template or <code>config/settings_data.json</code> — not in a document.</li>
            <li>If a line is here and not in the theme, it is not approved. The guide does not invent brand copy.</li>
            <li>The headline still says <b>&ldquo;Real Dose&rdquo;</b>. Changing it is a one-line edit to <code>sections/fgc-home-hero.liquid</code> and <code>templates/index.json</code>; it is not changed here, because a guide that disagrees with the store is worse than one that is quiet.</li>
          </ul>
        </Block>
        <Block title="The claim boundary, restated">
          <ul>
            <li>A <b>fact</b> about the bar is publishable: weight, percentage, extract, ingredients.</li>
            <li>A <b>promise</b> about a body is not, whatever the evidence.</li>
            <li>The denial sentence exists once. Repeating it in a new wording creates a new claim.</li>
            <li>Product names are exempt from the word ban: Brain Booster is a name, not a sentence about cognition.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
