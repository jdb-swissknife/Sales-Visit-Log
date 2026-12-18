import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAP_DEFAULT_CENTER,
  MARKET_TIME_ZONE,
  SAVANNAH_ZONES,
  resolveCronOffsetMin,
  resolveSeedMarket,
} from "@workspace/db/market";
import { SAVANNAH_BUSINESSES } from "@workspace/db/seed-savannah";
import { KNOWN_COORDS } from "../src/lib/geocode-coords";

describe("Savannah market", () => {
  it("centers the map on Savannah and uses Eastern Time", () => {
    assert.deepEqual(MAP_DEFAULT_CENTER, [-81.09, 32.08]);
    assert.equal(MARKET_TIME_ZONE, "America/New_York");
  });

  it("defines eight rotatable zones, Z1–Z8", () => {
    assert.equal(SAVANNAH_ZONES.length, 8);
    assert.deepEqual(
      SAVANNAH_ZONES.map((zone) => zone.code),
      ["Z1", "Z2", "Z3", "Z4", "Z5", "Z6", "Z7", "Z8"],
    );
    assert.deepEqual(
      SAVANNAH_ZONES.map((zone) => zone.dayNumber),
      [1, 2, 3, 4, 5, 6, 7, 8],
    );
    const expansion = SAVANNAH_ZONES.filter((zone) => zone.kind === "expansion").map((zone) => zone.code);
    assert.deepEqual(expansion, ["Z7", "Z8"]);
  });

  it("defaults the seed book to savannah and rejects unknown markets", () => {
    assert.equal(resolveSeedMarket(undefined), "savannah");
    assert.equal(resolveSeedMarket("  Savannah "), "savannah");
    assert.equal(resolveSeedMarket("minneapolis"), "minneapolis");
    assert.equal(resolveSeedMarket("none"), "none");
    assert.throws(() => resolveSeedMarket("both"), /Unknown SEED_MARKET/);
  });

  it("follows Eastern Time for the cron, including daylight saving, unless a fixed offset is set", () => {
    const summer = new Date("2026-06-19T16:00:00Z");
    const winter = new Date("2026-12-18T16:00:00Z");
    assert.equal(resolveCronOffsetMin(summer, {}), -240);
    assert.equal(resolveCronOffsetMin(winter, {}), -300);
    assert.equal(resolveCronOffsetMin(summer, { CALLBACK_CRON_TZ_OFFSET_MIN: "0" }), 0);
    assert.equal(resolveCronOffsetMin(summer, { CALLBACK_CRON_TZ_OFFSET_MIN: "-300" }), -300);
    assert.equal(resolveCronOffsetMin(summer, { CALLBACK_CRON_TZ: "America/Chicago" }), -300);
  });

  it("ships 47 verified Savannah leads with coordinates on every zone", () => {
    assert.equal(SAVANNAH_BUSINESSES.length, 47);
    const allowed = new Set([
      "ROOFING",
      "TREE SERVICE",
      "HVAC",
      "PLUMBING",
      "LANDSCAPING",
      "HOME SERVICES",
      "PEST CONTROL",
    ]);
    const counts = new Map<number, number>();
    for (const business of SAVANNAH_BUSINESSES) {
      assert.equal(business.isBonus, false);
      assert.equal(business.callType, "walk_in");
      assert.ok(business.phone && business.address && business.notes);
      assert.ok(business.latitude != null && business.longitude != null);
      assert.ok(allowed.has(business.sector), business.sector);
      assert.doesNotMatch(business.name, /^\[EXAMPLE\]/);
      const coords = KNOWN_COORDS[business.address!];
      assert.ok(coords, business.address);
      assert.equal(coords[0], business.latitude);
      assert.equal(coords[1], business.longitude);
      counts.set(business.routeDay!, (counts.get(business.routeDay!) ?? 0) + 1);
    }
    assert.deepEqual(
      [1, 2, 3, 4, 5, 6, 7, 8].map((day) => counts.get(day)),
      [8, 9, 4, 9, 7, 4, 3, 3],
    );
    const talya = SAVANNAH_BUSINESSES.find((business) => business.name === "Talya Roofing");
    assert.equal(talya?.latitude, 32.016605);
    assert.equal(talya?.longitude, -81.111659);
    assert.equal(KNOWN_COORDS["1000 Boone Ave N #760, Golden Valley"]?.[0], 44.99008);
  });
});
