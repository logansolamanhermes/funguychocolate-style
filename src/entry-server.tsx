/**
 * Prerender entry.
 *
 * The guide is a single continuous document, so it can be rendered to static HTML at build
 * time and then hydrated in the browser. Without this the served HTML is an empty
 * <div id="root">, which means: a reader that does not execute JavaScript (crawler, link
 * preview, an assistant fetching the URL) sees a blank page and reports that the guide has no
 * content. The content existing only after 320 kB of JS runs is a real defect, not a quirk of
 * the viewer.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { DocsShell } from "./shell";
import { Guide, PAGES, GROUPS, TOTAL_PAGES } from "./guide";

export function render() {
  return renderToStaticMarkup(
    <DocsShell
      groups={GROUPS}
      pages={PAGES}
      activeId="identity"
      crumb={["Fun Guy Chocolate", "Design system"]}
      title="The Fun Guy design system"
      intro={`Every token, component, section and page pattern the storefront is built from — ${TOTAL_PAGES} entries, each one running the production stylesheet rather than a picture of it.`}
    >
      <Guide />
    </DocsShell>,
  );
}
