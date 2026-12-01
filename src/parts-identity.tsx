/**
 * Identity — the tokens everything else is built from.
 *
 * The rule that governs this page: these are not style suggestions, they are the only values the
 * theme is allowed to use. Every demo in this guide imports the same stylesheet the store does,
 * so what you see here is what ships.
 */
import { Block, Demo, Grid2 } from "./shell";
import { Icon, Roundel } from "./components/ui";
import { SKUS } from "./data";

const COLOURS: { name: string; token: string; value: string; role: string; group: string }[] = [
  { name: "Cacao Obsidian", token: "--obsidian", value: "#161311", role: "Primary ink; the dominant dark field", group: "Brand" },
  { name: "Champagne Gold", token: "--gold", value: "#D4AF6A", role: "Linework, eyebrow caps, primary CTA", group: "Brand" },
  { name: "Champagne Cream", token: "--cream", value: "#EDE2C2", role: "The frame — borders on dark surfaces", group: "Brand" },
  { name: "Parchment", token: "--parchment", value: "#F2ECE1", role: "Page background", group: "Brand" },
  { name: "Bronze", token: "--bronze", value: "#8C6239", role: "Secondary accent, hover, rules", group: "Brand" },
  { name: "Muted", token: "--muted", value: "#6B6257", role: "Secondary copy, captions, metadata", group: "Brand" },
  { name: "Cobalt", token: "--cobalt", value: "#1B4DFF", role: "Verification only — never a brand colour", group: "Reserved" },
];

export function FoundationTokens() {
  return (
    <>
      <Demo label="Colour tokens" note="var(--token) — never the hex" surface="white">
        {["Brand", "Reserved"].map((g) => (
          <div key={g} style={{ marginBottom: g === "Brand" ? 14 : 0 }}>
            <p className="fgc-eyebrow" style={{ margin: "0 0 8px" }}>{g}</p>
            <div className="ds-swatches">
              {COLOURS.filter((c) => c.group === g).map((c) => (
                <div className="ds-swatch" key={c.token}>
                  <div className="ds-swatch-chip" style={{ background: `var(${c.token})` }}>
                    {g === "Reserved" && (
                      <span className="ds-swatch-flag">verification only</span>
                    )}
                  </div>
                  <div className="ds-swatch-meta">
                    <span className="ds-swatch-name">{c.name}</span>
                    <span className="ds-swatch-value">{c.token}</span>
                    <span className="ds-swatch-value">{c.value}</span>
                    <span className="ds-swatch-role">{c.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p style={{ font: "400 12px/1.6 var(--font-body)", color: "var(--muted)", margin: "12px 0 0" }}>
          Each SKU also carries its own field colour, read from the <code className="ds-inline-code">fgc.field_color</code>{" "}
          metafield and applied as <code className="ds-inline-code">--sku-field</code>. The five fields:
        </p>
        <div className="ds-swatches" style={{ marginTop: 10 }}>
          {SKUS.map((s) => (
            <div className="ds-swatch" key={s.handle}>
              <div className="ds-swatch-chip" style={{ background: s.field, height: 44 }} />
              <div className="ds-swatch-meta">
                <span className="ds-swatch-name">{s.name}</span>
                <span className="ds-swatch-value">{s.field}</span>
              </div>
            </div>
          ))}
        </div>
      </Demo>

      <Grid2>
        <Block title="Why a token, not a hex">
          <ul>
            <li>A merchant can change <code>--fgc-radius</code> in the theme editor; a hardcoded <code>2px</code> would not follow.</li>
            <li>Gold is a <b>line</b>, not a fill. The only filled gold in the system is the primary button.</li>
            <li>Colour changes happen at a gold contour — never a gradient seam between two fields.</li>
            <li>Cobalt is reserved. Using it for anything else makes verification meaningless.</li>
          </ul>
        </Block>
        <Block title="The frame law">
          <ul>
            <li>Every dark surface carries <code>2px solid var(--cream)</code>, inset from the edge by the gutter.</li>
            <li>This is the box&rsquo;s cream border, translated to the page. It is not decoration.</li>
            <li>Depth comes from the frame and the dark field — not from drop shadows.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FoundationType() {
  return (
    <>
      <Demo label="Type specimens" note="Cinzel · Cormorant Garamond · Inter · IBM Plex Mono" surface="white">
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            <p className="fgc-eyebrow" style={{ marginBottom: 6 }}>Cinzel — caps</p>
            <p className="fgc-sku" style={{ fontSize: 34, margin: 0 }}>The Fun Guy Chocolate</p>
            <p style={{ font: "400 11px/1.5 var(--font-data)", color: "var(--muted)", marginTop: 4 }}>
              --font-caps · 400/600 · wordmark, section caps, SKU names
            </p>
          </div>
          <hr className="fgc-rule" />
          <div>
            <p className="fgc-eyebrow" style={{ marginBottom: 6 }}>Cormorant Garamond — display</p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px,5vw,52px)", lineHeight: 1.04, margin: 0 }}>
              Real Chocolate.<br />Real Dose.<br />Made by Hand.
            </p>
            <p style={{ font: "italic 400 16px/1.5 var(--font-display)", color: "var(--muted)", marginTop: 6 }}>
              For the hours that need a wide horizon.
            </p>
            <p style={{ font: "400 11px/1.5 var(--font-data)", color: "var(--muted)" }}>
              --font-display · 400/500 · italic 400 · h1, h2, product names, pull-quotes
            </p>
          </div>
          <hr className="fgc-rule" />
          <div>
            <p className="fgc-eyebrow" style={{ marginBottom: 6 }}>Inter — body</p>
            <p style={{ font: "400 16px/1.6 var(--font-body)", margin: 0, maxWidth: "46rem" }}>
              Five bars. Ten squares each. Deep, velvety 85% single-origin dark — rich chocolate first,
              mushroom quietly in the background. Made in small batches.
            </p>
            <p style={{ font: "400 11px/1.5 var(--font-data)", color: "var(--muted)", marginTop: 6 }}>
              --font-body · 400/500/600 · paragraphs, navigation, buttons, labels
            </p>
          </div>
          <hr className="fgc-rule" />
          <div>
            <p className="fgc-eyebrow" style={{ marginBottom: 6 }}>IBM Plex Mono — data</p>
            <p className="fgc-data" style={{ fontSize: 26, margin: 0 }}>HK$100.00 · 2,000 mg · 8:1 · 10 squares</p>
            <p style={{ font: "400 11px/1.5 var(--font-data)", color: "var(--muted)", marginTop: 6 }}>
              --font-data · 400/500/600 · prices, mg/ratio specs, counts, legal fine print
            </p>
          </div>
        </div>
      </Demo>

      <Grid2>
        <Block title="The type law">
          <ul>
            <li><b>Two families maximum</b> in any one component: display + body, or data + body.</li>
            <li>H1 is one scale: <code>clamp(40px, 6vw, 72px)</code>. Never override per page.</li>
            <li>Caps labels are 9–11px at <code>.14em–.16em</code> tracking. Body copy is never letterspaced.</li>
            <li>Numerals in prices and specs are tabular: <code>font-variant-numeric: tabular-nums</code>.</li>
            <li>No third sans. No script. No all-caps paragraphs.</li>
          </ul>
        </Block>
        <Block title="Where each one is earned">
          <ul>
            <li><b>Cinzel</b> for authority: the wordmark, a SKU name, a section cap. Never a paragraph.</li>
            <li><b>Cormorant</b> for voice: headlines and product names. It is the brand&rsquo;s handwriting.</li>
            <li><b>Inter</b> for work: everything a customer has to read to act.</li>
            <li><b>Plex Mono</b> for facts: a number you might compare or copy is set in mono.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FoundationSpace() {
  return (
    <>
      <Demo label="Spacing, radius and the content line" surface="white">
        <div style={{ display: "grid", gap: 10 }}>
          {[8, 16, 24, 32, 48, 64].map((n) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span className="fgc-data" style={{ width: 46, color: "var(--muted)", fontSize: 11 }}>{n}px</span>
              <span style={{ height: 10, width: n * 3, background: "var(--gold)", opacity: 0.75 }} />
            </div>
          ))}
          <hr className="fgc-rule" style={{ margin: "10px 0" }} />
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <span className="fgc-btn fgc-btn--dark" style={{ minHeight: 40, padding: "10px 16px", fontSize: 10 }}>Radius 2px</span>
            <span className="fgc-btn fgc-btn--gold" style={{ minHeight: 40, padding: "10px 16px", fontSize: 10 }}>Same token</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--bronze)" }}>
              <Roundel size={26} /> <span className="fgc-label">circles exempt</span>
            </span>
          </div>
        </div>
      </Demo>

      <Grid2>
        <Block title="The spacing law">
          <ul>
            <li>8px grid. Text tiers inside a block sit <b>8–12px</b> apart.</li>
            <li>Distinct blocks sit <b>32–48px</b> apart.</li>
            <li>A section opens and closes with <code>clamp(64px, 8vw, 128px)</code>.</li>
            <li>Horizontal gutter is one token: <code>--gutter: clamp(20px, 5vw, 72px)</code>.</li>
            <li>Max content width 1320px, centred.</li>
          </ul>
        </Block>
        <Block title="One content line, everywhere">
          <ul>
            <li>Content starts on the gutter on every page, in every section, in every block.</li>
            <li>Inside the cart drawer, search palette and mobile menu, measure the <b>first text or icon</b>, not the panel edge.</li>
            <li>Radius is <code>--fgc-radius</code> = 2px, because the box is a rectangle. Circles are the only exception.</li>
            <li>No shadows on content surfaces.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function FoundationMark() {
  return (
    <>
      <Demo label="The roundel" note="snippets/fgc-roundel.liquid" surface="white">
        <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
          <span style={{ color: "var(--bronze)" }}><Roundel size={96} /></span>
          <span style={{ color: "var(--cream)", background: "var(--obsidian)", padding: 18, borderRadius: "var(--fgc-radius)" }}><Roundel size={64} /></span>
          <span style={{ color: "var(--gold)" }}><Roundel size={40} /></span>
          <span style={{ color: "var(--obsidian)" }}><Roundel size={24} /></span>
        </div>
      </Demo>
      <Grid2>
        <Block title="Rules">
          <ul>
            <li>Continuous line, 1.5 stroke, drawn on a 96-box. It scales to 24px without breaking.</li>
            <li>Inherits <code>currentColor</code>, so it is bronze on parchment and gold on obsidian.</li>
            <li>It is the only purely ornamental element allowed. Everything else must carry meaning.</li>
            <li>Never place it on a photograph without a cream frame.</li>
          </ul>
        </Block>
        <Block title="The wordmark stack">
          <ul>
            <li>Four tiers: THE / FUN GUY / CHOCOLATE / SKU. The header uses the middle two.</li>
            <li>Cinzel, uppercase, tracked <code>.14em</code>. The SKU line is smaller and wider.</li>
            <li>The logo image picker replaces the whole stack — never half of it.</li>
            <li>Alt text is the brand name, not &ldquo;logo&rdquo;.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

/** The five SKU fields, measured. A swatch row is a claim about distinguishability,
    so the numbers that justify it belong next to it. */
export function SkuFieldAudit() {
  const rows = [
    { name: "Brain Booster", hex: "#171614", nearest: "Cacao Obsidian #161311", de: 1.5 },
    { name: "Energy Spark", hex: "#3A2119", nearest: "Lady Glow #4A2E28", de: 6.6 },
    { name: "Body Guard", hex: "#1E3328", nearest: "Brain Booster #171614", de: 16.8 },
    { name: "Chill Shield", hex: "#6B3A22", nearest: "Lady Glow #4A2E28", de: 18.4 },
    { name: "Lady Glow", hex: "#4A2E28", nearest: "Energy Spark #3A2119", de: 6.6 },
  ];
  return (
    <>
      <Demo label="SKU field audit" note="CIE76 ΔE — where each field is closest to another" surface="white">
        <table className="ds-table">
          <thead><tr><th>Bar</th><th>Field</th><th>Nearest neighbour</th><th className="num">ΔE</th><th>Reads as</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td><b>{r.name}</b></td>
                <td><code>{r.hex}</code></td>
                <td>{r.nearest}</td>
                <td className="num"><code>{r.de.toFixed(1)}</code></td>
                <td>{r.de < 2 ? "indistinct — a trained eye only" : r.de < 8 ? "close — same family" : "clearly separate"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Demo>
      <Grid2>
        <Block title="Where the demo data comes from">
          <ul>
            <li>Rituals, ritual notes, species and field colours in every demo are copied from each product&rsquo;s <code>fgc.*</code> metafields — not remembered.</li>
            <li><code>scripts/check-demo-data.mjs</code> diffs <code>src/data.ts</code> against the Admin API and runs in the build against a snapshot; a mismatch fails the build.</li>
            <li>This exists because it drifted: four of the five rituals were invented, and a 90 g weight contradicted the store&rsquo;s 100 g. No test touched both the guide and the store, so nothing noticed.</li>
          </ul>
        </Block>
      </Grid2>
      <Grid2>
        <Block title="What the numbers say">
          <ul>
            <li><b>Brain Booster is effectively Cacao Obsidian.</b> ΔE 1.5 is below the threshold where a person sees two colours at all — the bar&rsquo;s field reads as &ldquo;default&rdquo;, not as its own identity.</li>
            <li><b>Energy Spark and Lady Glow are the same brown.</b> ΔE 6.6 between <code>#3A2119</code> and <code>#4A2E28</code>: adjacent cards look like a printing inconsistency.</li>
            <li><b>Body Guard and Chill Shield carry the set.</b> 16.8 and 18.4 are the only pairs that read immediately as different objects.</li>
            <li>Minimum pairwise ΔE across the five: <b>6.6</b>. A usable floor for five cards in one grid is roughly <b>12</b>.</li>
          </ul>
        </Block>
        <Block title="What to change, and what not to">
          <ul>
            <li>Keep five fields. Keep them dark and warm — that is the brand, and brightening them turns the shelf into a sweet shop.</li>
            <li>Move whichever pair collides, one at a time, and re-measure. There is no need to redesign the palette: the set is <i>under-separated</i>, not wrong.</li>
            <li>Do not add a sixth hue. Five bars, five fields; a sixth is a collection, not a flight.</li>
            <li>The accent line is <b>4px</b> (<code>.fgc-card::before</code>) — a 4px strip of a near-identical colour is invisible at card size, which is why the collision matters more than it looks on a swatch page.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
