import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "./brand.css";
import "./shell.css";
import { DocsShell } from "./shell";
import { Guide, PAGES, GROUPS, TOTAL_PAGES, statusCounts } from "./guide";

/* One continuous document, like the reference styleguide: every section is on the page, the
   sidebar is the index into it, and the right rail tracks the block you are reading. A
   chapter-per-route split would break "⌘K then Enter lands you on the rule" — the whole point
   of a reference is that a link to a rule opens at that rule. */

/* prerender wrote the markup into #root; hydrate so the served HTML works before JS runs
   and the page becomes interactive without a second render */
hydrateRoot(document.getElementById("root")!, 
  <StrictMode>
    <DocsShell
      groups={GROUPS}
      pages={PAGES}
      activeId="identity"
      crumb={["Fun Guy Chocolate", "Design system"]}
      title="The Fun Guy design system"
      intro={`Every token, component, section and page pattern the storefront is built from — ${TOTAL_PAGES} entries, each one running the production stylesheet rather than a picture of it.`}
    >
      <Guide />
    </DocsShell>
  </StrictMode>,
);
