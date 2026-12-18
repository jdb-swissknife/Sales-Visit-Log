import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import TrainingPage from "./index";

describe("Training page", () => {
  it("is a coming-soon placeholder that links to the live script", () => {
    const html = renderToStaticMarkup(
      <Router hook={() => ["/training", () => {}]}>
        <TrainingPage />
      </Router>,
    );
    assert.match(html, /Training — Coming Soon/);
    assert.match(html, /Door Opener Drills/);
    assert.match(html, /Objection Handling &amp; ARM Framework|Objection Handling & ARM Framework/);
    assert.match(html, /Live Demo Walkthrough/);
    assert.match(html, /Rep Onboarding Checklist/);
    assert.match(html, /href="\/script"/);
    assert.match(html, /Open Script &amp; Role-Play|Open Script & Role-Play/);
  });
});
