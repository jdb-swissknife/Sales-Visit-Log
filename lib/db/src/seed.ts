import { db, businessesTable } from "./index";
import { eq } from "drizzle-orm";
import { resolveSeedMarket, type SeedMarket } from "./market";
import { MINNEAPOLIS_BUSINESSES, MINNEAPOLIS_SENTINEL_NAMES } from "./seed-minneapolis";
import { SAVANNAH_EXAMPLE_BUSINESSES } from "./seed-savannah";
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

/**
 * Insert the Savannah example templates into an empty database.
 * Refuses to write when Minneapolis sentinel rows are already present, and
 * does not resurrect templates once any row exists (so reps can delete the
 * examples without the next boot putting them back).
 */
async function seedSavannahExamples(log: (msg: string) => void): Promise<void> {
  const existing = await loadExisting();
  const sentinel = existing.find((business) =>
    (MINNEAPOLIS_SENTINEL_NAMES as readonly string[]).includes(business.name),
  );

  if (sentinel) {
    log(
      `Savannah seed refused — "${sentinel.name}" is already in this database, so this looks like the Minneapolis book. No rows were inserted or updated. Point Savannah at its own empty DATABASE_URL.`,
    );
    return;
  }

  if (existing.length > 0) {
    log(
      `Savannah seed skipped — database already has ${existing.length} businesses. Example templates are only inserted into an empty database.`,
    );
    return;
  }

  log(
    `Seeding ${SAVANNAH_EXAMPLE_BUSINESSES.length} Savannah EXAMPLE templates (not real businesses, no phone numbers)...`,
  );

  for (const business of SAVANNAH_EXAMPLE_BUSINESSES) {
    await db.insert(businessesTable).values({
      ...business,
      callType: business.callType ?? "walk_in",
    });
  }

  log("Savannah example seed complete. Replace the [EXAMPLE] rows with verified prospects before field use.");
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
  await seedSavannahExamples(log);
}
