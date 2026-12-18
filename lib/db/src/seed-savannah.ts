import type { BusinessSeed } from "./seed-types";

/**
 * Savannah starter book — EXAMPLE TEMPLATE ONLY.
 *
 * These rows are not real businesses. They exist so a fresh Savannah database
 * shows one stop in each zone (Z1–Z8) and the bonus-stop UI. They have no
 * phone number and no street address on purpose: do not invent either.
 *
 * Before reps knock doors, delete these rows and add verified prospects
 * (name, real street address, real phone) in the app or by replacing this
 * array. Copy the shape below. Leave `phone` off until you have a number
 * you personally confirmed.
 *
 * ```ts
 * {
 *   name: "Verified Company Name",
 *   address: "123 Real St, Pooler, GA 31322",
 *   phone: "(###) ###-####", // only after you confirm it
 *   sector: "ROOFING", // ROOFING | TREE SERVICE | LANDSCAPING | HVAC | PLUMBING
 *   priority: "medium",
 *   routeDay: 2, // Z2 — see SAVANNAH_ZONES in market.ts
 *   isBonus: false,
 *   buildingGroup: null,
 *   callType: "walk_in",
 *   notes: "Owner name, gate, parking.",
 * }
 * ```
 *
 * Loaded only when SEED_MARKET is unset or `savannah`, and only into an
 * empty database. If Minneapolis sentinel businesses are already present,
 * seeding refuses and does not write.
 */
const TEMPLATE_NOTE =
  "EXAMPLE TEMPLATE — not a real business. No phone is listed because none should be invented. Delete this row and add a verified Savannah-area prospect before anyone knocks.";

function example(input: {
  zone: number;
  zoneLabel: string;
  sector: string;
  isBonus?: boolean;
}): BusinessSeed {
  const bonus = input.isBonus ? " bonus" : "";
  return {
    name: `[EXAMPLE] Z${input.zone} ${input.zoneLabel} — ${input.sector.toLowerCase()}${bonus} (not a real business)`,
    sector: input.sector,
    priority: "medium",
    routeDay: input.zone,
    isBonus: input.isBonus ?? false,
    buildingGroup: null,
    callType: "walk_in",
    notes: TEMPLATE_NOTE,
  };
}

export const SAVANNAH_EXAMPLE_BUSINESSES: BusinessSeed[] = [
  example({ zone: 1, zoneLabel: "Midtown/Southside", sector: "ROOFING" }),
  example({
    zone: 1,
    zoneLabel: "Midtown/Southside",
    sector: "TREE SERVICE",
    isBonus: true,
  }),
  example({ zone: 2, zoneLabel: "Pooler", sector: "TREE SERVICE" }),
  example({ zone: 3, zoneLabel: "Richmond Hill", sector: "LANDSCAPING" }),
  example({ zone: 4, zoneLabel: "Bluffton/Hilton Head", sector: "HVAC" }),
  example({ zone: 5, zoneLabel: "Islands", sector: "PLUMBING" }),
  example({ zone: 6, zoneLabel: "Rincon/Effingham", sector: "ROOFING" }),
  example({ zone: 7, zoneLabel: "Downtown/Historic", sector: "LANDSCAPING" }),
  example({ zone: 8, zoneLabel: "West Chatham", sector: "HVAC" }),
];
