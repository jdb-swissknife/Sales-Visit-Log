import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAP_DEFAULT_CENTER,
  MARKET_TIME_ZONE,
  SAVANNAH_ZONES,
  resolveCronOffsetMin,
  resolveSeedMarket,
} from "@workspace/db/market";
import { SAVANNAH_EXAMPLE_BUSINESSES } from "@workspace/db/seed-savannah";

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

  it("ships example templates with no phone numbers and one stop per zone", () => {
    assert.ok(SAVANNAH_EXAMPLE_BUSINESSES.length >= 8);
    for (const business of SAVANNAH_EXAMPLE_BUSINESSES) {
      assert.equal(business.phone, undefined);
      assert.equal(business.address, undefined);
      assert.match(business.name, /^\[EXAMPLE\]/);
      assert.match(business.notes ?? "", /not a real business/i);
    }
    const zones = new Set(SAVANNAH_EXAMPLE_BUSINESSES.map((business) => business.routeDay));
    assert.deepEqual([...zones].sort(), [1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
