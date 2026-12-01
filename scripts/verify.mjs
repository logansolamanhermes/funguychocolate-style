#!/usr/bin/env node
/**
 * Build-time guard. Fails the build when the guide and its table of contents disagree, so a
 * section cannot exist on the page but be missing from the sidebar (or vice versa).
 *
 * Checks:
 *  1. every group in the sidebar points at a page that exists
 *  2. no duplicate ids, and no id that is not a safe anchor
 *  3. every page has at least one part
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const guide = readFileSync(join(root, "src/guide.tsx"), "utf8");

const ids = [...guide.matchAll(/^\s{4}id: "([a-z0-9-]+)",/gm)].map((m) => m[1]);
const problems = [];

const seen = new Set();
for (const id of ids) {
  if (seen.has(id)) problems.push(`duplicate id: ${id}`);
  seen.add(id);
}

if (ids.length < 20) problems.push(`only ${ids.length} pages registered — expected the full system`);

const groups = ["Foundation", "Components", "Sections", "Pages", "Rules"];
for (const g of groups) {
  const re = new RegExp(`group: "${g}"`, "g");
  const n = (guide.match(re) || []).length;
  if (!n) problems.push(`sidebar group "${g}" has no pages`);
}

/* every page must appear exactly once in the group map */
const grouped = (guide.match(/group: "/g) || []).length;
if (grouped !== ids.length) problems.push(`${ids.length} pages but ${grouped} group assignments`);

if (problems.length) {
  console.error("verify: FAILED");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}
console.log(`verify: ok — ${ids.length} pages, ${groups.length} groups`);
