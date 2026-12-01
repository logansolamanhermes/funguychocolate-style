#!/usr/bin/env node
/**
 * Compare the guide's demo SKUs against the live store's product metafields.
 *
 * The demo data is a claim about the store. It drifted once — invented rituals, two species on
 * the wrong handle — and nothing caught it, because a guide is not the storefront and no test
 * touched both. This script is that test: read fgc.* metafields from the Admin API, diff against
 * src/data.ts, exit non-zero on any mismatch.
 *
 *   SHOPIFY_STORE_DOMAIN=… SHOPIFY_ACCESS_TOKEN=… node scripts/check-demo-data.mjs
 *   node scripts/check-demo-data.mjs --fixture   # compare against a saved snapshot instead
 *
 * Never prints the token. Exits 2 (skipped) when no credentials are present, so CI can run it
 * without secrets and a local run still enforces it.
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "src/data.ts"), "utf8");

/* parse the SKUS array out of the TS source — no bundler needed for a data diff */
const block = src.slice(src.indexOf("export const SKUS"), src.indexOf("export const FLIGHT_CENTS"));
const demo = {};
for (const m of block.matchAll(/handle: "([a-z0-9-]+)"[\s\S]*?ritual: "([^"]*)"[\s\S]*?field: "([^#"]*#[0-9A-Fa-f]{6})"/g)) {
  demo[m[1]] = { ritual: m[2], field: m[3].toUpperCase() };
}
if (!Object.keys(demo).length) {
  console.error("check-demo-data: could not parse SKUS from src/data.ts");
  process.exit(1);
}

const fixture = process.argv.includes("--fixture");
let truth;
if (fixture) {
  truth = JSON.parse(readFileSync(join(root, "scripts/store-snapshot.json"), "utf8"));
} else {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_ACCESS_TOKEN;
  const version = process.env.SHOPIFY_API_VERSION || "2026-10";
  if (!domain || !token) {
    console.log("check-demo-data: skipped (no SHOPIFY_STORE_DOMAIN / SHOPIFY_ACCESS_TOKEN)");
    process.exit(2);
  }
  const query = `{ products(first: 20) { nodes { handle metafields(namespace: "fgc", first: 25) { nodes { key value } } } } }`;
  const res = await fetch(`https://${domain}/admin/api/${version}/graphql.json`, {
    method: "POST",
    headers: { "X-Shopify-Access-Token": token, "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) {
    console.error(`check-demo-data: Admin API ${res.status}`);
    process.exit(1);
  }
  const body = await res.json();
  truth = {};
  for (const p of body.data.products.nodes) {
    const m = Object.fromEntries(p.metafields.nodes.map((n) => [n.key, n.value]));
    truth[p.handle] = { ritual: m.ritual ?? "", field: m.field_color ?? "" };
  }
}

const problems = [];
for (const [handle, d] of Object.entries(demo)) {
  const t = truth[handle];
  if (!t) { problems.push(`${handle}: not in the store`); continue; }
  if (d.ritual !== t.ritual) problems.push(`${handle}: ritual "${d.ritual}" but store has "${t.ritual}"`);
  if (d.field.toUpperCase() !== (t.field || "").toUpperCase()) problems.push(`${handle}: field ${d.field} but store has ${t.field}`);
}
for (const handle of Object.keys(truth)) {
  if (!demo[handle] && handle !== "the-five-bar-flight") problems.push(`${handle}: in the store, missing from the guide`);
}

if (problems.length) {
  console.error(`check-demo-data: ${problems.length} mismatch(es) between the guide and the store`);
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}
console.log(`check-demo-data: ok — ${Object.keys(demo).length} SKUs agree with the store`);
