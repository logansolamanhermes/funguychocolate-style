/**
 * Gaps — the honest page.
 *
 * A brand manual that only contains finished work is a brochure. This page lists what the system
 * does not have, what is blocked and on what, and what a reader should do while it is missing.
 * It is the first thing a new designer should read and the last thing anyone should delete.
 */
import { Block, Demo, Grid2 } from "./shell";

/** A controlled vocabulary. Free-text statuses fragment within a month, and then a reader cannot
    tell "does not exist" from "does not exist in the theme". Five states, and a note carries detail. */
type GapState = "Missing" | "Partial" | "Defect" | "Blocked" | "In transition";

type Gap = {
  what: string;
  state: GapState;
  /** one line of detail the state cannot carry */
  note: string;
  blockedOn: string;
  workaround: string;
};

/** Text + border + fill. Never colour alone: the label carries the meaning, the tone only ranks it. */
const STATE_TONE: Record<GapState, { fg: string; bg: string; bd: string }> = {
  Missing:    { fg: "#5B5348", bg: "rgba(91,83,72,.08)",   bd: "rgba(91,83,72,.35)" },
  Partial:    { fg: "var(--bronze)", bg: "rgba(140,98,57,.10)", bd: "rgba(140,98,57,.4)" },
  Defect:     { fg: "#8C2F1F", bg: "rgba(140,47,31,.09)",  bd: "rgba(140,47,31,.4)" },
  Blocked:    { fg: "#6B4A17", bg: "rgba(212,175,106,.22)", bd: "rgba(155,116,44,.55)" },
  "In transition": { fg: "var(--obsidian)", bg: "rgba(22,19,17,.07)", bd: "rgba(22,19,17,.28)" },
};

const GAPS: Gap[] = [
  {
    what: "Mushroom illustrations — five species",
    state: "Missing",
    note: "No mascot, no species artwork, no engraving set.",
    blockedOn: "An illustration commission. There is no mascot, no species artwork and no engraving set anywhere in the theme, the brand folder or the store.",
    workaround: "The roundel and the leadlight motif carry identity. Do not substitute stock botanical art — it will read as another brand's packaging.",
  },
  {
    what: "Mascot / character system",
    state: "Missing",
    note: "Three territories proposed, none chosen.",
    blockedOn: "Art direction decision: symbol, character, or a family of five. Three territories were proposed; none was chosen.",
    workaround: "Nothing on the storefront depends on a mascot. Ship chocolate photography instead of inventing a character.",
  },
  {
    what: "Photography direction",
    state: "Partial",
    note: "One pack shot; no art direction for light, surface or props.",
    blockedOn: "A shoot. The site uses one pack shot; there is no art direction for surfaces, light or props beyond the cream/dark pair.",
    workaround: "Until a shoot exists, keep photography to the pack on the field colour, and never mix a bright white studio shot with a dark field.",
  },
  {
    what: "Packaging artwork",
    state: "Missing",
    note: "The 4 px field strip and spine are specified; the physical wrap is not.",
    blockedOn: "A printer and a finished formulation. The 4 px field strip and the spine formula are specified here; the physical wrap is not.",
    workaround: "Treat the SKU field colour as an on-screen identity only. Do not ask a printer to match #171614 without a proof.",
  },
  {
    what: "SKU field separation",
    state: "Defect",
    note: "Brain Booster 1.5 ΔE from Cacao Obsidian; Energy Spark/Lady Glow 6.6 apart.",
    blockedOn: "A packaging decision. Brain Booster sits 1.5 ΔE from Cacao Obsidian, and Energy Spark/Lady Glow 6.6 apart — indistinguishable side by side.",
    workaround: "Always pair the field with the species name in text. Never rely on colour alone to distinguish two bars.",
  },
  {
    what: "The word &ldquo;Dose&rdquo;",
    state: "In transition",
    note: "Survives in one metafield and the home headline.",
    blockedOn: "A copy decision. It survives in the Brain Booster metafield and the home headline; the other four rituals are already chocolate-first.",
    workaround: "Do not remove it from a page by hand — change the metafield or the template setting so the guide, the store and search stay in step.",
  },
  {
    what: "Multi-currency pricing",
    state: "Blocked",
    note: "Shopify Payments is not enabled, so price lists are refused.",
    blockedOn: "Shopify Payments is not enabled on the store, so price lists are refused and subscriptions cannot bill in another currency.",
    workaround: "Quote HK$ only. Any other currency shown today would be a number the checkout cannot honour.",
  },
  {
    what: "A4 print master",
    state: "Partial",
    note: "Exists as a print stylesheet; not a designed document.",
    blockedOn: "Nothing — it exists as a print stylesheet and a PDF export path. It is not yet a designed document with a cover spread and section dividers.",
    workaround: "Print from the browser at A4. It is readable and complete; it is not a portfolio piece.",
  },
];

export function GapRegister() {
  return (
    <>
      <Demo label="Gap register" note="everything the system does not yet have" surface="white">
        <div style={{ display: "grid", gap: 10 }}>
          {GAPS.map((g) => (
            <div
              key={g.what}
              style={{
                border: "1px solid var(--rule-light)",
                borderRadius: "var(--fgc-radius)",
                padding: "12px 14px",
                background: "#fff",
                display: "grid",
                gap: 6,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <b style={{ font: "600 14px/1.3 var(--font-body)" }} dangerouslySetInnerHTML={{ __html: g.what }} />
                <span
                  className="fgc-data"
                  style={{
                    fontSize: 9.5, letterSpacing: ".1em", textTransform: "uppercase",
                    color: STATE_TONE[g.state].fg, background: STATE_TONE[g.state].bg,
                    border: `1px solid ${STATE_TONE[g.state].bd}`, borderRadius: "var(--fgc-radius)",
                    padding: "3px 7px 3px 6px", whiteSpace: "nowrap",
                    display: "inline-flex", alignItems: "center",
                  }}
                >
                  <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: "50%", background: STATE_TONE[g.state].fg, display: "inline-block", marginRight: 5, opacity: .85 }} />
                  {g.state}
                </span>
              </div>
              <p style={{ font: "400 12.5px/1.55 var(--font-body)", color: "var(--muted)", margin: 0 }}>
                {g.note}
              </p>
              <p style={{ font: "400 12.5px/1.55 var(--font-body)", color: "var(--muted)", margin: 0 }}>
                <b style={{ color: "var(--ink)" }}>Blocked on:</b> {g.blockedOn}
              </p>
              <p style={{ font: "400 12.5px/1.55 var(--font-body)", margin: 0 }}>
                <b>Meanwhile:</b> {g.workaround}
              </p>
            </div>
          ))}
        </div>
      </Demo>

      <Grid2>
        <Block title="Why this page exists">
          <ul>
            <li>A guide that implies completeness gets contradicted the first time a printer asks for artwork.</li>
            <li>Each gap names what it is blocked on, so &ldquo;we don&rsquo;t have illustrations&rdquo; becomes a purchase order, not a complaint.</li>
            <li>The workaround is the useful part: it lets someone ship today without pretending the gap is closed.</li>
          </ul>
        </Block>
        <Block title="How a gap closes">
          <ul>
            <li>When the asset ships, the entry moves to the page that documents it, with a status of <b>In force</b>.</li>
            <li>When a decision is made but nothing has shipped, the entry becomes <b>Decided</b> and stays on this page until it is live.</li>
            <li>Gaps are never deleted to make the guide look finished. The count is public on the governance page.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
