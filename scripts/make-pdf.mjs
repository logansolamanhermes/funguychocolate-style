#!/usr/bin/env node
/**
 * Render the guide to an A4 PDF.
 *
 * A brand manual that only exists as a URL cannot be attached to a printer's brief, signed off in
 * a meeting, or read on a flight. The print stylesheet already collapses the three-column layout
 * to one; this script drives headless Chrome over the built page and writes dist/manual.pdf.
 *
 *   node scripts/make-pdf.mjs [--url http://127.0.0.1:4173/] [--out dist/manual.pdf]
 */
import { existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const url = arg("--url", "http://127.0.0.1:4173/");
const out = arg("--out", join(root, "dist/manual.pdf"));

const CHROME = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean).find((p) => existsSync(p));

if (!CHROME) {
  console.error("make-pdf: no Chrome/Chromium found. Set CHROME_PATH.");
  process.exit(2);
}

const { spawnSync } = await import("node:child_process");
mkdirSync(dirname(out), { recursive: true });

const r = spawnSync(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--no-pdf-header-footer",
  "--virtual-time-budget=12000",
  `--print-to-pdf=${out}`,
  url,
], { stdio: "inherit" });

if (r.status !== 0) {
  console.error("make-pdf: chrome exited", r.status);
  process.exit(1);
}
console.log(`make-pdf: wrote ${out}`);
