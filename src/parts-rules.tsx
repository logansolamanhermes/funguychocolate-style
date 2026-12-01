/**
 * Rules & governance — the parts of the system that are decided rather than drawn.
 *
 * This page exists because the most expensive bugs in this storefront have not been visual:
 * they were a leaked template token, a price that disagreed with the selling plan, and copy
 * that drifted into a health claim. Those are rules, and rules belong in the guide.
 */
import { Block, Demo, Grid2, StatusPill } from "./shell";
import { PRODUCT_COPY } from "./data";
import { STATUS_META, type Status } from "./status";

export function CopyRules() {
  return (
    <>
      <Grid2>
        <Block title="Allowed">
          <ul>
            <li>What is in the bar: <code>2,000 mg</code>, <code>8:1</code>, <code>85%</code>, <code>10 squares</code>.</li>
            <li>Sensory description: <i>deep, velvety, single-origin, made in small batches</i>.</li>
            <li>The moment: <i>the hour after the laptop closes</i>, <i>the walk that turns into a hike</i>.</li>
            <li>The process: <i>cold-folded, hand-tempered, packed by hand</i>.</li>
          </ul>
        </Block>
        <Block title="Banned">
          <ul>
            <li>Outcomes: <i>boost, focus, immunity, calm, detox, nootropic</i> — <b>as a claim about a body</b>. The product <i>names</i> (Brain Booster, Energy Spark) are brand assets and stay; a sentence saying a bar boosts focus is what is banned. Name vs claim, not word vs word.</li>
            <li>Superlatives without a comparator: <i>best, strongest, purest, clinically</i>.</li>
            <li>Controlled-substance vocabulary — even inside a denial. The denial has its own sentence.</li>
            <li>Invented numbers. If it is not a metafield it does not appear.</li>
          </ul>
        </Block>
      </Grid2>

      <Demo label="The one denial, worded once" surface="white">
        <p style={{ font: "400 14px/1.7 var(--font-body)", margin: 0, maxWidth: "48rem" }}>{PRODUCT_COPY.noClaim}</p>
        <p style={{ font: "400 11px/1.6 var(--font-data)", color: "var(--muted)", margin: "10px 0 0" }}>
          Appears on the product page, in the safety accordion, and nowhere else. Paraphrasing it is how it becomes a claim.
        </p>
      </Demo>

      <Grid2>
        <Block title="The three-sentence product voice">
          <ul>
            <li><b>Sentence 1 — what it is.</b> Concrete, no adjective stacking.</li>
            <li><b>Sentence 2 — what is in it.</b> The numbers, in order of importance.</li>
            <li><b>Sentence 3 — the moment.</b> A scene the reader recognises, not a benefit.</li>
          </ul>
        </Block>
        <Block title="Reading level and rhythm">
          <ul>
            <li>Short sentences. One idea each, and a line break before the next.</li>
            <li>Never three adjectives in a row — that is a voice turning into a brochure.</li>
            <li>Second person for the customer, first person plural for the brand.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function SystemRules() {
  /* Rows are data, not HTML strings. Building a <code> chip from a string meant either raw tags
     leaking to the page (they did) or an escaping bug. Explicit nodes cannot be wrong. */
  type Cell = string | React.ReactNode;
  const rows: [string, Cell, string][] = [
    ["Nothing hardcoded", "Every string, price, colour, radius and logo is a setting or a metafield.", "A hardcoded value is a value the merchant cannot change."],
    ["No leaked tokens", <>A <Code>[token]</Code> that reaches the DOM is a bug, not a placeholder.</>, <>We shipped <Code>[sub_price]</Code> to production once.</>],
    ["2px radius", <><Code>var(--fgc-radius)</Code>, circles excepted.</>, "The box is a rectangle."],
    ["No gradients", "The only loop is the button glint, on hover/focus.", "Foil catches light; a page does not."],
    ["One h1", <>The page&rsquo;s subject, once.</>, "Screen-reader navigation depends on it."],
    ["Prices from data", <>Through <Code>fgc-money</Code>; never a literal in markup.</>, "A typed price cannot follow a selling plan."],
    ["Every image has srcset", <>Widths and sizes on every <Code>image_tag</Code>.</>, "A 1200px photo in a 300px card costs 8× the bytes."],
    ["Labels, not placeholders", <>A real <Code>&lt;label for&gt;</Code> on every field.</>, "A placeholder vanishes the moment you type."],
    ["Reduce motion respected", <>Every transition is off under <Code>prefers-reduced-motion</Code>.</>, "Motion is not ours to impose."],
    ["Verified copy", "No claim ships without the approved wording.", "A claim is a legal liability, not a tone choice."],
  ];
  return (
    <>
      <table className="ds-table">
        <thead><tr><th>Rule</th><th>What it means</th><th>Why it exists</th></tr></thead>
        <tbody>
          {rows.map(([a, b, c], i) => (
            <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** One chip, one place. Everything that renders inline code goes through this. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className="ds-inline-code">{children}</code>;
}

export function AccessibilityRules() {
  return (
    <>
      <Grid2>
        <Block title="Non-negotiables">
          <ul>
            <li>Body text ≥ 4.5:1 against its surface; gold on obsidian is for caps only, never paragraphs.</li>
            <li>Every control is reachable and operable by keyboard, in DOM order.</li>
            <li>Focus is always visible: 2px bronze ring, 3px offset.</li>
            <li>A skip link is the first focusable element on every page.</li>
            <li>Motion, including the glint, stops under <code>prefers-reduced-motion</code>.</li>
          </ul>
        </Block>
        <Block title="How it is checked">
          <ul>
            <li>Heading order is audited on every template — no skipped levels.</li>
            <li>Contrast is computed, not eyeballed: the pair list is in <code>DESIGN.md</code>.</li>
            <li>Focus order is walked with the keyboard, at 1280 and at 390.</li>
            <li>The cart count is a live region, so it is announced.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function PerformanceRules() {
  return (
    <>
      <Grid2>
        <Block title="Budget">
          <ul>
            <li>LCP image ≤ 90 KB; every other image ≤ 30 KB through <code>srcset</code>.</li>
            <li>Eleven font faces, loaded non-blocking, with a <code>noscript</code> fallback.</li>
            <li>CLS 0.000 — no element may shift after paint.</li>
            <li>One CSS bundle per concern; no framework on the storefront.</li>
          </ul>
        </Block>
        <Block title="Measured on the live store">
          <ul>
            <li>TTFB 25–53 ms from Hong Kong.</li>
            <li>DOMContentLoaded 482–621 ms.</li>
            <li>Card images 79 KB → 10–11 KB after <code>srcset</code>.</li>
            <li>Zero Liquid errors, zero missing translations across every template.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}

export function StatusTally({ compute }: { compute: () => Record<Status, number> }) {
  /* Called during render, not module init: the entry registry is built from a list that
     references this component, so any eager count would read it before it exists. */
  const counts = compute();
  const total = counts["in-force"] + counts.decided + counts.proposed;
  return (
    <>
      <Demo label="What is approved" note="counted from the entry registry, not typed" surface="white">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}>
          {(Object.keys(STATUS_META) as Status[]).map((s) => (
            <div key={s} style={{ border: "1px solid var(--rule-light)", borderRadius: "var(--fgc-radius)", padding: "12px 13px", background: "#fff" }}>
              <StatusPill status={s} />
              <p className="fgc-data" style={{ fontSize: 26, margin: "8px 0 0", lineHeight: 1 }}>{counts[s]}</p>
              <p style={{ font: "400 11.5px/1.45 var(--font-body)", color: "var(--muted)", margin: "6px 0 0" }}>{STATUS_META[s].note}</p>
            </div>
          ))}
        </div>
        <p style={{ font: "400 12px/1.6 var(--font-body)", color: "var(--muted)", margin: "12px 0 0" }}>
          {total} entries documented. A zero in any column is a statement: <b>Decided 0</b> means
          nothing has been signed off but left unbuilt — every decision has either shipped or is
          still an open proposal. The tally is generated from the same list that builds the
          sidebar and the search index, so it cannot be stale.
        </p>
      </Demo>
    </>
  );
}

export function GovernanceRules() {
  return (
    <>
      <Block title="How this guide stays true">
        <ul>
          <li>The brand layer in <code>src/brand/</code> is a <b>copy</b> of the theme&rsquo;s <code>assets/</code>. <code>scripts/sync-brand.sh</code> refreshes it from the theme repo and fails if they diverge.</li>
          <li>A component ships here only after it ships in the theme — the guide documents, it does not prototype ahead.</li>
          <li>Every rule on this site names the file or setting that enforces it, where one exists.</li>
          <li>If a demo and the theme disagree, the theme wins and the guide is wrong. Fix the guide the same day.</li>
        </ul>
      </Block>
      <Grid2>
        <Block title="Adding a component">
          <ul>
            <li>Build it in the theme first, with real content.</li>
            <li>Give it a section in <code>src/parts-components.tsx</code> with anatomy, rules and a live demo.</li>
            <li>Register it in <code>src/guide.tsx</code> so it appears in the sidebar and the search index.</li>
            <li>Run <code>npm run build</code> — the build fails if a section id is unregistered.</li>
          </ul>
        </Block>
        <Block title="Versioning">
          <ul>
            <li>The guide tracks the live theme, not a version number. There is one storefront and it is live.</li>
            <li>A breaking change is announced in the commit message that makes it.</li>
            <li>The footer of this site prints the commit the brand layer was synced from.</li>
          </ul>
        </Block>
      </Grid2>
    </>
  );
}
