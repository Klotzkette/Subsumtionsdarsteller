import assert from "node:assert/strict";
globalThis.window = globalThis;
await import("../data/kostentarife.js");
await import("../kosten-modell.js");
await import("../kostenerfolg.js");
const { netAt, threshold, scenarios, settlement } = globalThis.Kostenerfolg;
const input = globalThis.KostenModell.defaults();
const principal = 500000,
  pool = 266838;
assert.equal(netAt(principal, pool, 0, 0), -pool);
assert.equal(netAt(principal, pool, 0, 10000), principal);
assert.equal(netAt(principal, pool, 0, 5000), 116581);
assert.equal(Math.round(threshold(principal, pool, 0)), 3480);
assert.equal(threshold(principal, pool, principal + 1), null);
assert.equal(threshold(principal, 0, 0), 0);
const [first] = scenarios(input, principal);
assert.equal(first.pool, pool);
assert.equal(Math.round(first.threshold), 3480);
input.stages.find((s) => s.id === "appeal").enabled = true;
const cases = scenarios(input, principal);
assert.equal(cases.length, 2);
assert.equal(cases[0].pool, pool);
assert.equal(cases[1].pool, 576036);
assert.equal(Math.round(cases[1].threshold), 5353);
input.stages.find((s) => s.id === "revision").enabled = true;
const last = scenarios(input, principal).at(-1);
assert.equal(last.pool, 986656);
assert.equal(Math.round(last.threshold), 6637);
const split = settlement(input, principal, 5000, null);
assert.equal(split.paid, 250000);
assert.equal(split.net, split.paid - split.burden);
const win = settlement(input, principal, 10000, 0);
assert.equal(win.burden, 0);

// Public FORIS standard inputs: both parties represented, hearing in each instance,
// same value throughout, no settlement or advance mandate, 19 percent VAT.
for (const [tariff, first, total] of [
  ["2004", 220156, 811386],
  ["2013", 228846, 845720],
  ["2021", 251790, 930858],
  ["2025", 266838, 986656],
]) {
  const all = scenarios({ ...input, tariff }, principal);
  assert.equal(all[0].pool, first);
  assert.equal(all.at(-1).pool, total);
}

const outside = globalThis.KostenModell.defaults();
outside.stages.forEach((stage) => {
  stage.enabled = stage.id === "pre";
});
assert.equal(settlement(outside, principal, 7500, 0).burden, 0);
assert.ok(settlement(outside, principal, 7500, 50).burden > 0);
console.log("Kostendeckung, Teilerfolg und Vergleich geprüft.");
