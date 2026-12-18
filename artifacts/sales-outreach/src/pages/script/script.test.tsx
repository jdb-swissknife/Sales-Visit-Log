import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import ScriptPage from "./index";
import { RolePlay } from "./roleplay";

describe("MindVault AOA script", () => {
  it("pitches the $1,000 audit and both Zoom paths", () => {
    const html = renderToStaticMarkup(<ScriptPage />);
    assert.match(html, /\$1,000/);
    assert.match(html, /\$10,000/);
    assert.match(html, /15-minute Zoom discovery/);
    assert.match(html, /1-hour \$1,000 audit/);
    assert.match(html, /Capture &amp; Respond|Capture & Respond/);
    assert.match(html, /Convert &amp; Close|Convert & Respond|Convert & Close/);
    assert.match(html, /Retain &amp; Collect|Retain & Collect/);
    assert.match(html, /Audit, Optimize, Automate/);
    assert.doesNotMatch(html, /30 days free/i);
    assert.doesNotMatch(html, /free 30-minute/i);
    assert.doesNotMatch(html, /first 30 days/i);
  });

  it("renders ARM role-play with a trade picker", () => {
    const html = renderToStaticMarkup(<RolePlay />);
    assert.match(html, /Acknowledge/);
    assert.match(html, /Respond/);
    assert.match(html, /Move on/);
    assert.match(html, /Roofing/);
    assert.match(html, /Tree service/);
    assert.match(html, /Landscaping/);
    assert.match(html, /HVAC \/ Plumbing/);
    assert.match(html, /They say/);
  });
});
