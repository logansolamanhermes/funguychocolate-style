/**
 * Icons and atoms the demos share.
 *
 * Every icon is a 24-box stroke path so a size prop is the only variation — the theme's
 * snippets/icon.liquid uses the same 1.6 stroke and the same set. A demo that invents its own
 * glyph is a demo that lies about what ships.
 */
export type IconName =
  | "search" | "bag" | "user" | "heart" | "bell" | "mail" | "plus" | "minus" | "check" | "x"
  | "chevron-down" | "chevron-right" | "arrow-up-right" | "menu" | "filter" | "leaf" | "sprout"
  | "shield" | "zap" | "brain" | "feather" | "package" | "tag" | "moon" | "book-open"
  | "help-circle" | "refresh-cw" | "briefcase" | "corner-down-left" | "code" | "trash";

const PATHS: Record<IconName, string> = {
  search: '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.34-4.34"/>',
  bag: '<path d="M6 7h12l1.2 13.2a1 1 0 0 1-1 1.1H5.8a1 1 0 0 1-1-1.1L6 7Z"/><path d="M9 7V5.6a3 3 0 0 1 6 0V7"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2c1.3-3.6 4-5.4 7.2-5.4s5.9 1.8 7.2 5.4"/>',
  heart: '<path d="M12 20.3 4.6 12.9a4.5 4.5 0 0 1 6.4-6.3L12 7.7l1-1.1a4.5 4.5 0 0 1 6.4 6.3z"/>',
  bell: '<path d="M18 8.6a6 6 0 0 0-12 0c0 6-2.4 7.4-2.4 7.4h16.8S18 14.6 18 8.6"/><path d="M10.2 19.4a2 2 0 0 0 3.6 0"/>',
  mail: '<rect x="2.6" y="4.8" width="18.8" height="14.4" rx="1"/><path d="m3.4 6.2 8.6 6.4 8.6-6.4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-right": '<path d="m9 6 6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17 17 7M9 7h8v8"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
  leaf: '<path d="M4 20c8 1 15-5 15-15-9 0-15 6-15 15Z"/><path d="M4 20c2-6 6-9 11-11"/>',
  sprout: '<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6Z"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6Z"/>',
  shield: '<path d="M12 3.5 20 6v6c0 5-3.4 7.6-8 8.5-4.6-.9-8-3.5-8-8.5V6z"/>',
  zap: '<path d="M13 3 5.5 13.5H11l-1 7.5 8-11h-5.5z"/>',
  brain: '<path d="M9.5 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.5A3 3 0 0 0 7 18.5a3 3 0 0 0 4.5 1.5V4.5a3 3 0 0 0-2 0Z"/><path d="M14.5 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.5A3 3 0 0 1 17 18.5a3 3 0 0 1-4.5 1.5"/>',
  feather: '<path d="M14 18.4a2 2 0 0 1-1.4.6H5v-7.7a2 2 0 0 1 .6-1.4L11.8 3.8a6 6 0 1 1 8.5 8.5z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
  package: '<path d="M11 21.7a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
  tag: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  "book-open": '<path d="M12 5v16"/><path d="M20 19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2l-4 .002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
  "help-circle": '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.5-1.2 1-1.2 1.9"/><path d="M12 17.2h.01"/>',
  "refresh-cw": '<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M20.5 4.5V10h-5.4"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="1.5"/><path d="M8.5 7.5V5.6A1.6 1.6 0 0 1 10.1 4h3.8a1.6 1.6 0 0 1 1.6 1.6v1.9"/>',
  "corner-down-left": '<path d="M20 5v6a3 3 0 0 1-3 3H5"/><path d="m9 10-4 4 4 4"/>',
  code: '<path d="m9 6-6 6 6 6M15 6l6 6-6 6"/>',
  trash: '<path d="M4 7h16M9.5 7V5h5v2M6.5 7l.9 13h9.2l.9-13"/>',
};

export function Icon({ name, size = 16, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: PATHS[name] }}
    />
  );
}

/** The roundel, at any size — identical geometry to snippets/fgc-roundel.liquid. */
export function Roundel({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="48" cy="48" r="43.5" strokeOpacity={0.85} />
      <path d="M28 47c0-11 9-20 20-20s20 9 20 20c0 2-1 3-3 3H31c-2 0-3-1-3-3z" strokeLinejoin="round" />
      <path d="M38 50c0 12-2 17-6 22" strokeLinecap="round" />
      <path d="M58 50c0 12 2 17 6 22" strokeLinecap="round" />
      <path d="M48 27v23" strokeOpacity={0.5} />
      <path d="M38.5 30c1.5 5 2 12 1.5 20M57.5 30c-1.5 5-2 12-1.5 20" strokeOpacity={0.5} />
      <path d="M32 72c5-3 9-4 16-4s11 1 16 4" strokeLinecap="round" strokeOpacity={0.7} />
    </svg>
  );
}

/** The spine motif — cacao · species · squares, in the data face. */
export function Spine({ cacao = "85%", species = "LION'S MANE", squares = 10 }: { cacao?: string; species?: string; squares?: number }) {
  return (
    <span className="fgc-data fgc-spine">
      {cacao} CHOCOLATE · {species} · {squares} SQUARES
    </span>
  );
}

/** Money, formatted the way snippets/fgc-money.liquid does: symbol + whole + minor units. */
export function money(cents: number, symbol = "HK$", decimals = 2) {
  const whole = Math.floor(cents / 100);
  if (decimals === 0) return `${symbol}${whole.toLocaleString("en-HK")}`;
  const frac = String(cents % 100).padStart(2, "0");
  return `${symbol}${whole.toLocaleString("en-HK")}.${frac}`;
}
