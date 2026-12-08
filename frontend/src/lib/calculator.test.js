import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateEstimate, defaultSelection } from "./calculator.js";

const base = { ...defaultSelection };

test("business package alone", () => {
  const r = calculateEstimate({ ...base, packageId: "business" });
  assert.equal(r.oneTimeTotal, 449);
  assert.equal(r.monthlyTotal, 0);
});

test("extra languages are charged beyond the included ones", () => {
  const r = calculateEstimate({ ...base, packageId: "starter", languages: 3 });
  assert.equal(r.extraLanguages, 2);
  assert.equal(r.oneTimeTotal, 249 + 2 * 99);
});

test("premium already includes two languages (no double charge)", () => {
  const two = calculateEstimate({ ...base, packageId: "premium", languages: 2 });
  assert.equal(two.extraLanguages, 0);
  assert.equal(two.oneTimeTotal, 749);
  const three = calculateEstimate({ ...base, packageId: "premium", languages: 3 });
  assert.equal(three.oneTimeTotal, 749 + 99);
});

test("add-ons and maintenance are split into one-time and monthly", () => {
  const r = calculateEstimate({
    ...base,
    packageId: "starter",
    seoAudit: true,
    googleBusiness: true,
    chatbot: true,
    maintenance: true,
  });
  assert.equal(r.oneTimeTotal, 249 + 79 + 79 + 199);
  assert.equal(r.monthlyTotal, 39);
});

test("no package selected still allows add-ons", () => {
  const r = calculateEstimate({ ...base, packageId: "none", seoAudit: true });
  assert.equal(r.packageId, null);
  assert.equal(r.oneTimeTotal, 79);
});

test("language count is clamped to 1..4", () => {
  assert.equal(calculateEstimate({ ...base, languages: 0 }).languages, 1);
  assert.equal(calculateEstimate({ ...base, languages: 9 }).languages, 4);
});
