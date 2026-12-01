/**
 * Demo data — the real SKUs, the real prices, the real selling plans.
 *
 * Prices are the HK$100 anchor from the live store and the 15% subscription discount that the
 * selling plan group actually applies. If the store changes, this file changes with it; a guide
 * that invents a price teaches a price that does not exist.
 *
 * Rituals, ritual notes, species and field colours are copied from each product's `fgc.*`
 * metafields, not remembered. They drifted: four of the five rituals were invented (the store
 * uses "The 3 PM Rescue", "The Commuter Defense", "The Deep Sleep Ritual" and "The Morning Beauty
 * Ritual"), and a 90 g net weight contradicted the 100 g the store actually holds. Nothing caught
 * it, because no test touched both the guide and the store. scripts/check-demo-data.mjs now does.
 */
export type Sku = {
  handle: string;
  name: string;
  species: string;
  ritual: string;
  field: string;
  ritualNote: string;
  cacao: string;
  extractMg: number;
  ratio: string;
  squares: number;
  netWeightG: number;
};

export const SUB_DISCOUNT_PCT = 15;
export const BASE_CENTS = 10000;
export const SUB_CENTS = Math.round((BASE_CENTS * (100 - SUB_DISCOUNT_PCT)) / 100);

export const SKUS: Sku[] = [
  { handle: "the-brain-booster", name: "Brain Booster", species: "LION'S MANE", ritual: "The Deep Work Dose", field: "#171614",
    ritualNote: "A square, a notepad, and the part of the day that actually needs you.", cacao: "85%", extractMg: 2000, ratio: "8:1", squares: 10, netWeightG: 100 },
  { handle: "energy-spark-cordyceps", name: "Energy Spark", species: "CORDYCEPS", ritual: "The 3 PM Rescue", field: "#3A2119",
    ritualNote: "A square, a glass of water, back to the desk.", cacao: "85%", extractMg: 2000, ratio: "8:1", squares: 10, netWeightG: 100 },
  { handle: "body-guard-chaga", name: "Body Guard", species: "CHAGA", ritual: "The Commuter Defense", field: "#1E3328",
    ritualNote: "One square before the door. Coat on, phone down.", cacao: "85%", extractMg: 2000, ratio: "8:1", squares: 10, netWeightG: 100 },
  { handle: "chill-shield-reishi", name: "Chill Shield", species: "REISHI", ritual: "The Deep Sleep Ritual", field: "#6B3A22",
    ritualNote: "Two squares on a gold tray. Lights low.", cacao: "85%", extractMg: 2000, ratio: "8:1", squares: 10, netWeightG: 100 },
  { handle: "lady-glow-bamboo-fungus", name: "Lady Glow", species: "BAMBOO FUNGUS", ritual: "The Morning Beauty Ritual", field: "#4A2E28",
    ritualNote: "One square beside the mirror, before the day.", cacao: "85%", extractMg: 2000, ratio: "8:1", squares: 10, netWeightG: 100 },
];

export const FLIGHT_CENTS = BASE_CENTS * 5;
export const FLIGHT_NAME = "The Five-Bar Flight";

/** The four purchases the PDP offers, in the order the plan cards render. */
export const PLANS = [
  { id: "onetime", name: "One-time", desc: "A single bar", period: "", cents: BASE_CENTS, badge: "", features: [
    "One delivery, no repeats", "10 squares · 2,000 mg extract", "Ships from Hong Kong" ] },
  { id: "monthly", name: "Monthly", desc: "every 30 days", period: "per month", cents: SUB_CENTS, badge: "SAVE 15%", features: [
    "Delivered every 30 days", "Pause or cancel any time", "15% off the single-bar price" ] },
  { id: "biweekly", name: "Bi-weekly", desc: "every 14 days", period: "every 2 weeks", cents: SUB_CENTS, badge: "SAVE 15%", features: [
    "Delivered every 14 days", "For a daily square habit", "15% off the single-bar price" ] },
  { id: "flight", name: "The Flight", desc: "all five bars", period: "per month", cents: Math.round((FLIGHT_CENTS * (100 - SUB_DISCOUNT_PCT)) / 100), badge: "BEST VALUE", features: [
    "All five bars, every 30 days", "One of each ritual", "15% off five bars" ] },
];

export const PRODUCT_COPY = {
  tagline: "Real Chocolate. Real Dose. Made by Hand.",
  sub: "Five bars. Ten squares each. Deep, velvety 85% single-origin dark — rich chocolate first, mushroom quietly in the background. Made in small batches.",
  micro: "Playful name. Serious standards. Every ingredient named. Nothing hidden. No added caffeine.",
  noClaim: "Contains zero psilocybin, amanita muscaria, cannabinoids, or added caffeine.",
  ingredients: "Cocoa mass, cane sugar, cocoa butter, fruiting-body extract, sunflower lecithin, vanilla.",
};

export const STATIONS_NOTE = "Hong Kong MTR station names are the canonical meetup vocabulary.";
