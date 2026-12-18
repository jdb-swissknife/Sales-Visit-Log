import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { APP_NAV, MOBILE_NAV } from "./nav";

describe("app navigation", () => {
  it("includes Training on desktop and on the phone bar", () => {
    const training = APP_NAV.find((item) => item.href === "/training");
    assert.ok(training);
    assert.equal(training.label, "Training");
    assert.equal(training.mobile, true);
    assert.ok(MOBILE_NAV.some((item) => item.href === "/training"));
    assert.ok(APP_NAV.some((item) => item.href === "/script"));
  });
});
