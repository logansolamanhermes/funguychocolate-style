/**
 * The guide's own search — the same operator grammar the storefront's palette uses.
 *
 * Why not substring: a design system is searched with the same impatience as a shop
 * ("radius", "press", "sub_price"), and a guide that answers differently from the product
 * teaches the wrong thing. Quoted phrases, -exclusions and facet:value all work; matching runs
 * strict first, then trigram-ish, and a loose hit says so.
 */
export type Hit = { title: string; where: string; kind: "page" | "part"; terms?: string };

export type Parsed = {
  phrases: string[];
  terms: string[];
  exclude: string[];
  facets: Record<string, string>;
};

export function parse(q: string): Parsed {
  const out: Parsed = { phrases: [], terms: [], exclude: [], facets: {} };
  const phraseRe = /"([^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = phraseRe.exec(q))) out.phrases.push(m[1].toLowerCase());
  const rest = q.replace(phraseRe, " ");
  for (const raw of rest.split(/\s+/).filter(Boolean)) {
    const tok = raw.toLowerCase();
    if (tok.startsWith("-") && tok.length > 1) { out.exclude.push(tok.slice(1)); continue; }
    const facet = tok.match(/^(where|kind):(.+)$/);
    if (facet) { out.facets[facet[1]] = facet[2]; continue; }
    out.terms.push(tok);
  }
  return out;
}

/** Damerau-ish distance, capped — the UI stand-in for pg_trgm's similarity(). */
export function distance(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m || !n) return Math.max(m, n);
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export function similar(term: string, word: string): boolean {
  if (word.includes(term) || term.includes(word)) return true;
  if (term.length < 3) return false;
  /* a typo of two characters is still readable; three is a different word. Short terms get
     no slack at all, because one edit from "sub" is "sum", "sun" and "sob". */
  const slack = term.length >= 8 ? 2 : term.length >= 5 ? 1 : 0;
  if (!slack) return false;
  let best = Infinity;
  for (const w of word.split(/[^a-z0-9]+/).filter(Boolean)) {
    if (Math.abs(w.length - term.length) > slack + 1) continue;
    const d = distance(term, w);
    if (d < best) best = d;
    if (best === 0) break;
  }
  return best <= slack;
}

export function runQuery(q: string, catalogue: Hit[]): { parsed: Parsed; hits: (Hit & { score: number; how: "exact" | "fuzzy" | "facet" })[] } {
  const parsed = parse(q);
  if (!q.trim()) return { parsed, hits: [] };
  const hits = catalogue
    .map((h) => {
      const hay = `${h.title} ${h.where} ${h.kind} ${h.terms ?? ""}`.toLowerCase();
      const words = hay.split(/\s+/);
      if (parsed.exclude.some((e) => hay.includes(e))) return null;
      if (parsed.facets.where && !h.where.toLowerCase().includes(parsed.facets.where)) return null;
      if (parsed.facets.kind && h.kind !== parsed.facets.kind) return null;
      if (parsed.phrases.some((ph) => !hay.includes(ph))) return null;
      let how: "exact" | "fuzzy" | "facet" = "exact";
      let score = 0;
      for (const t of parsed.terms) {
        const titleHit = h.title.toLowerCase().includes(t);
        if (titleHit) { score += 5; continue; }
        if (hay.includes(t)) { score += 3; continue; }
        if (words.some((w) => similar(t, w))) { score += 1; how = "fuzzy"; continue; }
        return null;
      }
      if (parsed.facets.where || parsed.facets.kind) how = "facet";
      return { ...h, score, how };
    })
    .filter(Boolean)
    .sort((a, b) => b!.score - a!.score || a!.title.localeCompare(b!.title)) as (Hit & { score: number; how: "exact" | "fuzzy" | "facet" })[];
  return { parsed, hits };
}
