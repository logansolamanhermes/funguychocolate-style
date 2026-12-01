/**
 * Every entry in this guide carries a status. Without one, a brand manual becomes a place where
 * approved decisions and someone's good idea look identical — and six months later nobody can tell
 * which is which.
 *
 *   in-force   shipping in the theme or the store right now; verifiable
 *   decided    approved, artwork or copy exists, not yet live
 *   proposed   on the table, needs a decision; nothing depends on it yet
 *
 * The governance page counts these, so the number is never a feeling.
 */
export type Status = "in-force" | "decided" | "proposed";

export const STATUS_META: Record<Status, { label: string; short: string; note: string }> = {
  "in-force": {
    label: "In force",
    short: "Live",
    note: "Ships in the theme or the store today. If this page and the store disagree, the store is right and the page is a bug.",
  },
  decided: {
    label: "Decided",
    short: "Decided",
    note: "Signed off and the artwork or copy exists, but it is not live yet. Do not cite it to a customer as current.",
  },
  proposed: {
    label: "Proposed",
    short: "Proposed",
    note: "A direction on the table. Nothing downstream depends on it, and it can be rejected without unpicking anything.",
  },
};
