/**
 * Savannah, GA market defaults for the MindVault Studio D2D deployment.
 *
 * This branch is a dedicated Savannah instance. Minneapolis route metadata
 * stays in seed-minneapolis.ts and is not the default.
 */

export const MARKET_NAME = "Savannah";

/** IANA zone for reps, Hermes behaviors, and the callback cron. */
export const MARKET_TIME_ZONE = "America/New_York";

/** MapLibre center as [longitude, latitude]. Downtown Savannah. */
export const MAP_DEFAULT_CENTER: [number, number] = [-81.09, 32.08];

/** Metro view: Savannah plus the near suburbs. Islands and Bluffton are a short pan out. */
export const MAP_DEFAULT_ZOOM = 11;

export interface TerritoryZone {
  /** Stored on businesses.route_day. 1–8, not a calendar weekday. */
  dayNumber: number;
  code: string;
  areaName: string;
  neighborhoods: string;
  /** Core launch zones vs. later coverage as the team grows toward 10 reps. */
  kind: "core" | "expansion";
}

/**
 * Eight territories so 3 reps can rotate a subset and 10 can split the map.
 * Z1–Z6 are the launch core. Z7–Z8 are expansion.
 */
export const SAVANNAH_ZONES: readonly TerritoryZone[] = [
  {
    dayNumber: 1,
    code: "Z1",
    areaName: "Midtown / Southside",
    neighborhoods: "Midtown Savannah · Southside · Abercorn corridor",
    kind: "core",
  },
  {
    dayNumber: 2,
    code: "Z2",
    areaName: "Pooler / Port Wentworth",
    neighborhoods: "Pooler · Garden City · Port Wentworth",
    kind: "core",
  },
  {
    dayNumber: 3,
    code: "Z3",
    areaName: "Richmond Hill",
    neighborhoods: "Richmond Hill · Bryan County",
    kind: "core",
  },
  {
    dayNumber: 4,
    code: "Z4",
    areaName: "Bluffton / Hilton Head",
    neighborhoods: "Bluffton · Hilton Head corridor",
    kind: "core",
  },
  {
    dayNumber: 5,
    code: "Z5",
    areaName: "Islands",
    neighborhoods: "Skidaway · Wilmington Island · Whitemarsh · Dutch Island",
    kind: "core",
  },
  {
    dayNumber: 6,
    code: "Z6",
    areaName: "Rincon / Effingham",
    neighborhoods: "Rincon · Effingham County · Springfield",
    kind: "core",
  },
  {
    dayNumber: 7,
    code: "Z7",
    areaName: "Downtown / Historic",
    neighborhoods: "Historic District · Victorian District · Downtown Savannah",
    kind: "expansion",
  },
  {
    dayNumber: 8,
    code: "Z8",
    areaName: "West Chatham",
    neighborhoods: "Bloomingdale · Georgetown · Southbridge · west Chatham expansion",
    kind: "expansion",
  },
];

export function zoneByDay(dayNumber: number | null | undefined): TerritoryZone | undefined {
  if (dayNumber == null) return undefined;
  return SAVANNAH_ZONES.find((zone) => zone.dayNumber === dayNumber);
}

export type SeedMarket = "savannah" | "minneapolis" | "none";

/** Default is savannah. Unknown values throw so a typo cannot load the wrong book. */
export function resolveSeedMarket(raw: string | undefined): SeedMarket {
  const value = (raw ?? "savannah").trim().toLowerCase();
  if (value === "" || value === "savannah") return "savannah";
  if (value === "minneapolis") return "minneapolis";
  if (value === "none") return "none";
  throw new Error(
    `Unknown SEED_MARKET "${raw}". Use savannah (default), minneapolis, or none.`,
  );
}

/**
 * Minutes east of UTC for `timeZone` at instant `now`.
 * Positive for zones ahead of UTC. Eastern Daylight is -240, Eastern Standard is -300.
 */
export function zoneOffsetMinutes(now: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = dtf.formatToParts(now);
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = Number(part.value);
  }
  const asUtc = Date.UTC(
    map.year,
    map.month - 1,
    map.day,
    map.hour % 24,
    map.minute,
    map.second,
  );
  return Math.round((asUtc - now.getTime()) / 60000);
}

export interface CronEnv {
  CALLBACK_CRON_TZ?: string;
  CALLBACK_CRON_TZ_OFFSET_MIN?: string;
}

/**
 * Offset for the callback cron.
 * An explicit CALLBACK_CRON_TZ_OFFSET_MIN wins (including "0" for UTC).
 * When it is unset, follow CALLBACK_CRON_TZ or America/New_York, including DST.
 */
export function resolveCronOffsetMin(now: Date, env: CronEnv = process.env): number {
  const raw = env.CALLBACK_CRON_TZ_OFFSET_MIN;
  if (raw !== undefined && raw.trim() !== "") {
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) return parsed;
  }
  const timeZone = env.CALLBACK_CRON_TZ?.trim() || MARKET_TIME_ZONE;
  return zoneOffsetMinutes(now, timeZone);
}
