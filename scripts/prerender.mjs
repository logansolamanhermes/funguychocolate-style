#!/usr/bin/env node
/**
 * Render the guide to static HTML and inject it into dist/index.html.
 *
 * Two passes: `vite build --ssr` produces a Node module, this script renders it to markup and
 * replaces the empty root div. The client then hydrates, so interactivity is identical while
 * the document itself already contains every section, heading and rule.
 */
import { build } from "vite";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ssrOut = join(root, ".ssr-tmp");

await build({
  root,
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.tsx",
    outDir: ssrOut,
    emptyOutDir: true,
    minify: false,
    cssCodeSplit: false,
  },
});

const { render } = await import(pathToFileURL(join(ssrOut, "entry-server.js")).href);
const html = render();

const indexPath = join(root, "dist/index.html");
let doc = readFileSync(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!doc.includes(marker)) {
  console.error("prerender: root marker not found in dist/index.html");
  process.exit(1);
}
doc = doc.replace(marker, `<div id="root">${html}</div>`);
writeFileSync(indexPath, doc);

rmSync(ssrOut, { recursive: true, force: true });

const text = doc.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
console.log(`prerender: ${html.length.toLocaleString()} bytes of markup, ${text.length.toLocaleString()} chars of served text`);

/* The point of this step is that the served document IS the guide. If a section or a rule is
   missing from the markup, the prerender silently produced a shell again — fail loudly. */
const h2s = (html.match(/<h2 class="ds-h2"/g) || []).length;
const h1s = (html.match(/<h1/g) || []).length;
const problems = [];
if (text.length < 20000) problems.push(`only ${text.length} chars of served text`);
if (h2s < 30) problems.push(`only ${h2s} section headings in the markup`);
if (h1s !== 1) problems.push(`${h1s} h1 elements — expected exactly 1`);
if (html.includes('<div id="root"></div>')) problems.push("root is empty — markup was not injected");

/* Markup that reached the page as text. This happens when a component passes an HTML string
   through dangerouslySetInnerHTML with entities already escaped, or when an HTML string is
   rendered as a child instead of a node — the reader then sees the tags. Both cases shipped
   once; this gate is why they cannot ship again. */
for (const tag of ["code", "b", "em", "span", "strong", "a"]) {
  /* Two shapes reach the page as text: single-escaped (&lt;code&gt;) when a string is rendered
     as a child, and double-escaped (&amp;lt;code&amp;gt;) when markup goes through
     dangerouslySetInnerHTML with entities already in it. Both showed raw tags to a reader. */
  const one = (html.match(new RegExp(`&lt;${tag}[\\s&]`, "g")) || []).length;
  const two = (html.match(new RegExp(`&amp;lt;${tag}[\\s&]`, "g")) || []).length;
  if (one + two) problems.push(`${one + two} escaped <${tag}> tag(s) visible as text`);
}
if (problems.length) {
  console.error("prerender: FAILED");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}
console.log(`prerender: ok — ${h2s} sections, ${h1s} h1, ${text.length.toLocaleString()} chars readable without JS`);
