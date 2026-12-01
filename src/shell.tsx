/**
 * DocsShell — the three-region frame the whole guide sits in.
 *
 * Adopted from the docs shell on nextstopmarketplace (itself the 21st.dev @larsen66
 * nextra-docs-starter layout): a fixed 58px header, a page sidebar with collapsible groups and
 * an active row, one continuous article, and an "on this page" rail.
 *
 * Changed for this brand: the identity is the Fun Guy wordmark stack on champagne cream, the
 * accent is the gold hairline, headings carry a cream rule instead of a grey one, and the page
 * search is a real parser (operators + fuzzy) rather than a substring filter — the same
 * vocabulary as the storefront's ⌘K palette, so the guide cannot teach a different search.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon, Roundel } from "./components/ui";
import { runQuery, type Hit } from "./search";
import { STATUS_META, type Status } from "./status";

export type DocPage = {
  id: string;
  label: string;
  /** the individual blocks inside the page, in document order — this is the "on this page" list */
  parts: { id: string; label: string }[];
  /** extra search vocabulary — tokens, class names, file paths */
  terms?: string;
  status?: Status;
};

export type NavGroup = { label: string; items: { id: string; label: string }[] };

export function DocsShell({
  groups,
  pages,
  activeId,
  title,
  crumb,
  intro,
  children,
}: {
  groups: NavGroup[];
  pages: DocPage[];
  activeId: string;
  title: string;
  crumb: string[];
  intro: string;
  children: React.ReactNode;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const o: Record<string, boolean> = {};
    groups.forEach((g) => (o[g.label] = g.items.some((i) => i.id === activeId)));
    return o;
  });
  const [activePage, setActivePage] = useState(activeId);
  const [activePart, setActivePart] = useState("");
  const [lastOpened, setLastOpened] = useState(activeId);
  const pagesRef = useRef(pages);
  pagesRef.current = pages;
  const pageSig = pages.map((p) => p.id).join(",");

  /* Scroll spy by geometry, not IntersectionObserver: a headless capture never dispatches
     intersection events, and the reading position must be right in a screenshot too. */
  useEffect(() => {
    let raf = 0;
    let lastPage = "";
    let lastPart = "";
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const line = 130;
      const list = pagesRef.current;
      let page = list[0]?.id ?? "";
      for (const p of list) {
        const el = document.getElementById(p.id);
        if (el && el.getBoundingClientRect().top <= line) page = p.id;
      }
      if (page !== lastPage) {
        lastPage = page;
        setActivePage((prev) => (prev === page ? prev : page));
      }
      const cur = list.find((p) => p.id === page);
      let part = cur?.parts[0]?.id ?? "";
      for (const c of cur?.parts ?? []) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) part = c.id;
      }
      if (part !== lastPart) {
        lastPart = part;
        setActivePart((prev) => (prev === part ? prev : part));
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pageSig]);

  useEffect(() => {
    if (activePage === lastOpened) return;
    const g = groups.find((gr) => gr.items.some((i) => i.id === activePage));
    if (g) {
      setOpen((o) => ({ ...o, [g.label]: true }));
      setLastOpened(activePage);
    }
  }, [activePage, groups, lastOpened]);

  /* Search covers the guide's own structure plus its tokens and classes, so "radius" and
     "--gold" are findable, not just page titles. */
  const catalogue: Hit[] = useMemo(
    () =>
      pages.flatMap((p) =>
        p.parts.length
          ? p.parts.map((c) => ({ title: c.label, where: p.label, kind: "part" as const, terms: p.terms }))
          : [{ title: p.label, where: p.label, kind: "page" as const, terms: p.terms }],
      ),
    [pages],
  );
  const results = useMemo(() => runQuery(q, catalogue), [q, catalogue]);

  const filtered = useMemo(() => {
    if (!q.trim()) return groups;
    const matched = new Set(results.hits.map((h) => h.title));
    if (!matched.size) return groups;
    return groups
      .map((g) => ({ ...g, items: g.items.filter((i) => matched.has(i.label) || matched.has(pages.find((p) => p.id === i.id)?.label ?? "")) }))
      .filter((g) => g.items.length);
  }, [groups, q, results, pages]);

  const total = groups.reduce((a, g) => a + g.items.length, 0);

  const jump = (id: string) => {
    const page = pages.find((p) => p.id === id || p.parts.some((c) => c.id === id));
    if (page) {
      const target = document.getElementById(id) ?? document.getElementById(page.id);
      target?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    setQ("");
  };

  return (
    <div className="ds">
      <header className="ds-head">
        <a className="ds-brand" href="#top">
          <span className="ds-brandmark" aria-hidden="true" />
          <span>
            Fun Guy <em>design system</em>
          </span>
        </a>

        <nav className="ds-headlinks" aria-label="System">
          <a href="#identity">Identity</a>
          <a href="#buttons">Components</a>
          <a href="#announcement">Sections</a>
          <a href="#home-page">Pages</a>
        </nav>

        <div className="ds-search">
          <span className="ds-search-icon" aria-hidden="true">
            <Icon name="search" size={13} />
          </span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") e.currentTarget.blur();
              if (e.key === "Enter") {
                const first = results.hits[0];
                if (first) {
                  const page = pages.find((p) => p.parts.some((c) => c.label === first.title) || p.label === first.title);
                  if (page) jump(page.id);
                }
              }
            }}
            placeholder="Search tokens, components, rules"
            aria-label="Search the design system"
            aria-expanded={Boolean(q.trim())}
          />
          <span className="ds-kbd" aria-hidden="true">⌘K</span>

          {q.trim() && (
            <div className="ds-results" role="listbox" aria-label="Search results">
              <div className="ds-results-head">
                {results.hits.length
                  ? `${results.hits.length} match${results.hits.length === 1 ? "" : "es"}`
                  : "No match — try removing an operator"}
                <span className="ds-results-ops">
                  {results.parsed.terms.map((t) => <code key={t}>{t}</code>)}
                  {results.parsed.exclude.map((t) => <code key={"x" + t}>-{t}</code>)}
                  {Object.entries(results.parsed.facets).map(([k, v]) => <code key={k}>{k}:{v}</code>)}
                </span>
              </div>
              {results.hits.slice(0, 8).map((h) => (
                <button
                  key={h.title + h.where}
                  type="button"
                  role="option"
                  aria-selected={false}
                  className="ds-result"
                  onClick={() => jump(pages.find((p) => p.parts.some((c) => c.label === h.title) || p.label === h.title)?.id ?? "")}
                >
                  <span className="ds-result-title">{h.title}</span>
                  <span className="ds-result-meta">
                    {h.where}
                    {h.how === "fuzzy" && <em className="ds-fuzzy">close match</em>}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <a className="ds-dl" href="./manual.pdf" download>
          <Icon name="book-open" size={14} />
          <span>PDF</span>
        </a>
        <a
          className="ds-iconlink"
          href="https://github.com/logansolamanhermes/funguychocolate-style"
          target="_blank"
          rel="noreferrer"
          aria-label="Repository"
        >
          <Icon name="code" size={15} />
        </a>
      </header>

      <div className="ds-body">
        <aside className="ds-side" aria-label="Pages">
          <div className="ds-sidenote">{total} pages</div>
          <nav>
            {filtered.map((g) => {
              const isOpen = q.trim() ? true : open[g.label];
              return (
                <div className="ds-group" key={g.label}>
                  <button
                    type="button"
                    className="ds-grouphead"
                    aria-expanded={isOpen}
                    onClick={() => setOpen((o) => ({ ...o, [g.label]: !isOpen }))}
                  >
                    <span>{g.label}</span>
                    <span className={`ds-chev${isOpen ? " open" : ""}`} aria-hidden="true">
                      <Icon name="chevron-down" size={12} />
                    </span>
                  </button>
                  {isOpen && (
                    <ul>
                      {g.items.map((i) => (
                        <li key={i.id}>
                          <a href={`#${i.id}`} className={i.id === activePage ? "on" : undefined} aria-current={i.id === activePage ? "page" : undefined}>
                            {(pages.find((p) => p.id === i.id)?.status ?? "in-force") !== "in-force" && (
                              <span
                                className={`ds-stdot ds-stdot--${pages.find((p) => p.id === i.id)?.status}`}
                                title={STATUS_META[(pages.find((p) => p.id === i.id)?.status ?? "in-force") as Status].label}
                                aria-label={STATUS_META[(pages.find((p) => p.id === i.id)?.status ?? "in-force") as Status].label}
                              />
                            )}
                            {i.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            {!filtered.length && <p className="ds-empty">No page matches “{q}”.</p>}
          </nav>
          <div className="ds-sidefoot">
            <span className="ds-dot live" aria-hidden="true" />
            Mirrors the live theme
          </div>
        </aside>

        <main className="ds-main">
          <article className="ds-article" id="top">
            <nav className="ds-crumb" aria-label="Breadcrumb">
              {crumb.map((c, i) => (
                <span key={c}>
                  {i > 0 && <i aria-hidden="true">/</i>}
                  {c}
                </span>
              ))}
            </nav>
            <h1 className="ds-title">{title}</h1>
            <p className="ds-intro">{intro}</p>
            {children}
          </article>
        </main>

        <aside className="ds-toc" aria-label="On this page">
          <div className="ds-tocinner">
            <b>On this page</b>
            {(() => {
              const page = pages.find((p) => p.id === activePage);
              if (!page) return null;
              return (
                <>
                  <span className="ds-tocpage">{page.label}</span>
                  <ul>
                    {(page.parts.length ? page.parts : [{ id: page.id, label: page.label }]).map((c, i) => (
                      <li key={c.id}>
                        <a href={`#${c.id}`} className={activePart === c.id ? "on" : undefined}>
                          <span className="ds-tocn">{String(i + 1).padStart(2, "0")}</span>
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              );
            })()}
            <div className="ds-tocfoot">
              <a href="https://github.com/logansolamanhermes/funguychocolate-style/issues" target="_blank" rel="noreferrer">
                Something wrong? Raise it →
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** One documented page. The h2 carries the section kicker, like the storefront's eyebrows. */
export function PageSection({
  id,
  kicker,
  title,
  lede,
  status,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  lede: string;
  status?: Status;
  children: React.ReactNode;
}) {
  return (
    <section className="ds-section" id={id}>
      <h2 className="ds-h2">
        <span className="ds-kicker">
          {kicker}
          {status && <StatusPill status={status} />}
        </span>
        {title}
      </h2>
      <p className="ds-lede">{lede}</p>
      {children}
    </section>
  );
}

/** The status, said once, in the same place every time. */
export function StatusPill({ status }: { status: Status }) {
  const m = STATUS_META[status];
  return (
    <span className={`ds-status ds-status--${status}`} title={m.note}>
      <span className="ds-status-dot" aria-hidden="true" />
      {m.label}
    </span>
  );
}

/** A demo canvas: the thing itself, on the surface it really lives on. */
export function Demo({
  label,
  note,
  surface = "parchment",
  dark,
  children,
  chrome = true,
}: {
  label: string;
  note?: string;
  surface?: "parchment" | "white" | "plain";
  dark?: boolean;
  children: React.ReactNode;
  chrome?: boolean;
}) {
  return (
    <div className="ds-demo">
      {chrome && (
        <div className="ds-demo-bar">
          <span className="ds-demo-label">{label}</span>
          {note && <span className="ds-demo-note">{note}</span>}
        </div>
      )}
      <div className={`ds-demo-surface ${dark ? "dark" : surface}`}>{children}</div>
    </div>
  );
}

/** A rules card. Two of these side by side is the width the reference uses. */
export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="ds-card">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

export function Grid2({ children }: { children: React.ReactNode }) {
  return <div className="ds-grid2">{children}</div>;
}
