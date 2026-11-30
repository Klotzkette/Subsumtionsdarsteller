// Test the GEAS cutover, different protection routes and age-specific benefits.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const context = vm.createContext({});
context.window = context;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (file !== "klick.js")
    vm.runInContext(read(file), context, { filename: file });
}
const model = context.KlickModell;
for (const [law, count, last] of [
  ["AsylVfVO", 81, 79],
  ["AMMVO", 87, 85],
  ["AnerkennungsVO", 44, 42],
]) {
  assert.equal(model.laws[law].norms.length, count);
  assert.equal(model.citation(law, String(last)), "Art. " + last + " " + law);
  assert.match(model.lookup(law, String(last)).text, /12\. Juni 2026/g);
  assert.match(model.lookup(law, "Anhang II").url, /#anx_II$/);
}
assert.match(
  model.lookup("AsylVfVO", "79").text,
  /12\. Juni 2026 eingereicht werden/,
);
assert.match(
  model.lookup("AMMVO", "84").text,
  /vor dem 12\. Juni 2026 registriert/,
);
assert.match(model.lookup("AMMVO", "Anhang I").text, /GDP effect/);
assert.match(model.lookup("AsylVfVO", "62").text, /\(1a\)/);
const transition = model.paths("AsylG", "87e")[
  model.defaultIndex("AsylG", "87e")
];
const state = {};
const result = (path) => model.groupStatus(path.checks, "p", state);
assert.equal(result(transition), "unknown");
state["p0-choice"] = 0;
state["p0.b0.0"] = "yes";
state["p0.b0.1"] = "yes";
assert.equal(result(transition), "yes");
state["p0-choice"] = 1;
assert.equal(result(transition), "unknown");
state["p0-choice"] = 4;
state["p0.b4.0"] = "yes";
state["p0.b4.1-choice"] = 0;
state["p0.b4.1.b0.0"] = "disputed";
assert.equal(result(transition), "disputed");
state["p0.b4.1-choice"] = 1;
assert.equal(result(transition), "unknown");

const care = context.KLICK_PFADE.AsylbLG["4"][0];
const facts = { p0: "yes", p1: "yes", "p2-choice": 3, "p2.b3.0": "yes" };
assert.equal(model.groupStatus(care.checks, "p", facts), "yes");
facts["p2-choice"] = 0;
assert.equal(model.groupStatus(care.checks, "p", facts), "unknown");
const protection = context.KLICK_PFADE.AsylG["3"][0];
assert.deepEqual(
  Array.from(protection.checks[3].branches, (b) => b.label),
  ["Flüchtlingseigenschaft", "Subsidiärer Schutz"],
);
assert.equal(
  context.KLICK_PFADE.GG["16a"].find((p) =>
    p.title.startsWith("Asylberechtigung bei"),
  ).ergaenzung,
  true,
);
console.log(
  "EU-Textfassungen, Stichtage, Schutzformen und Minderjährigenversorgung geprüft.",
);
