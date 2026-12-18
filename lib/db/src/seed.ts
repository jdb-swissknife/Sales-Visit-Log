import { db, businessesTable, visitsTable } from "./index";
import { eq, inArray } from "drizzle-orm";
import { resolveSeedMarket, type SeedMarket } from "./market";
import { MINNEAPOLIS_BUSINESSES, MINNEAPOLIS_SENTINEL_NAMES } from "./seed-minneapolis";
import { SAVANNAH_BUSINESSES } from "./seed-savannah";
import type { BusinessSeed } from "./seed-types";

function seedKey(name: string, callType: "walk_in" | "cold_call"): string {
  return `${name.toLowerCase()}::${callType}`;
}

async function loadExisting(): Promise<Array<{ id: number; name: string; callType: string }>> {
  return db
    .select({
      id: businessesTable.id,
      name: businessesTable.name,
      callType: businessesTable.callType,
    })
    .from(businessesTable);
}

/**
 * Upsert a full book. Used for the preserved Minneapolis list only.
 * Matching rows are updated in place; nothing is deleted.
 */
async function upsertBook(
  businesses: BusinessSeed[],
  log: (msg: string) => void,
): Promise<void> {
  const existing = await loadExisting();
  const existingByKey = new Map(
    existing.map((business) => [
      seedKey(business.name, business.callType as "walk_in" | "cold_call"),
      business.id,
    ]),
  );

  const missing = businesses.filter(
    (business) => !existingByKey.has(seedKey(business.name, business.callType ?? "walk_in")),
  );

  if (missing.length === 0) {
    log(
      `Seed skipped — all ${businesses.length} seed entries already present (${existing.length} total rows)`,
    );
    return;
  }

  log(
    `Seeding businesses (${missing.length} missing of ${businesses.length} seed entries; ${existing.length} rows in DB)...`,
  );

  let inserted = 0;
  let updated = 0;

  for (const business of businesses) {
    const callType = business.callType ?? "walk_in";
    const existingId = existingByKey.get(seedKey(business.name, callType));
    if (existingId !== undefined) {
      await db
        .update(businessesTable)
        .set({
          address: business.address,
          phone: business.phone,
          website: business.website,
          sector: business.sector,
          rating: business.rating,
          reviewCount: business.reviewCount,
          mapsUrl: business.mapsUrl,
          priority: business.priority,
          routeDay: business.routeDay ?? null,
          isBonus: business.isBonus,
          buildingGroup: business.buildingGroup ?? null,
          callType,
          notes: business.notes,
        })
        .where(eq(businessesTable.id, existingId));
      updated++;
    } else {
      await db.insert(businessesTable).values({ ...business, callType });
      inserted++;
    }
  }

  log(`Seed complete — inserted: ${inserted}, updated: ${updated}`);
}

const EXAMPLE_PREFIX = "[EXAMPLE]";

/**
 * Load the verified Savannah book.
 * Refuses to write when Minneapolis sentinel rows are already present.
 * An empty database, or one that only still has unvisited [EXAMPLE] starter
 * rows, receives the 47 leads. Leads already stored under the same name and
 * call type are left alone so a later boot does not duplicate or overwrite them.
 */
async function seedSavannahBook(log: (msg: string) => void): Promise<void> {
  const existing = await loadExisting();
  const sentinel = existing.find((business) =>
    (MINNEAPOLIS_SENTINEL_NAMES as readonly string[]).includes(business.name),
  );

  if (sentinel) {
    log(
      `Savannah seed refused — "${sentinel.name}" is already in this database, so this looks like the Minneapolis book. No rows were inserted, updated, or deleted. Point Savannah at its own DATABASE_URL.`,
    );
    return;
  }

  const exampleIds = existing
    .filter((business) => business.name.startsWith(EXAMPLE_PREFIX))
    .map((business) => business.id);

  let removed = 0;
  if (exampleIds.length > 0) {
    const visited = await db
      .select({ businessId: visitsTable.businessId })
      .from(visitsTable)
      .where(inArray(visitsTable.businessId, exampleIds));
    const visitedIds = new Set(visited.map((row) => row.businessId));
    const removable = exampleIds.filter((id) => !visitedIds.has(id));
    if (removable.length > 0) {
      await db.delete(businessesTable).where(inArray(businessesTable.id, removable));
      removed = removable.length;
    }
  }

  const current = await loadExisting();
  const existingKeys = new Set(
    current.map((business) => seedKey(business.name, business.callType as "walk_in" | "cold_call")),
  );
  const missing = SAVANNAH_BUSINESSES.filter(
    (business) => !existingKeys.has(seedKey(business.name, business.callType ?? "walk_in")),
  );

  if (missing.length === 0) {
    log(
      `Savannah seed skipped — all ${SAVANNAH_BUSINESSES.length} verified leads already present (${current.length} rows). Removed ${removed} unvisited example templates.`,
    );
    return;
  }

  log(
    `Seeding ${missing.length} verified Savannah leads (${SAVANNAH_BUSINESSES.length} in the book; ${current.length} rows already in the database)...`,
  );

  for (const business of missing) {
    const callType = business.callType ?? "walk_in";
    await db.insert(businessesTable).values({
      ...business,
      callType,
      geocodedAt: business.latitude != null && business.longitude != null ? new Date() : null,
    });
  }

  log(
    `Savannah seed complete — inserted ${missing.length} verified leads, removed ${removed} unvisited example templates.`,
  );
}

export async function seedBusinesses(
  log: (msg: string) => void = () => {},
  market: SeedMarket = resolveSeedMarket(process.env.SEED_MARKET),
): Promise<void> {
  if (market === "none") {
    log("Seed skipped — SEED_MARKET=none");
    return;
  }
  if (market === "minneapolis") {
    log("SEED_MARKET=minneapolis — loading the preserved Minneapolis book. Do not use this on the Savannah database.");
    await upsertBook(MINNEAPOLIS_BUSINESSES, log);
    return;
  }
  await seedSavannahBook(log);
}
