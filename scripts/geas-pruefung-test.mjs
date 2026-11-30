// Verify the regulation-specific dates, the picker and case decisions against the imported acts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const [, path] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (path !== "klick.js") vm.runInContext(read(path), app, { filename: path });
}
const model = app.KlickModell;
const curated = app.GRUNDLAGEN_GEAS.flatMap((group) => group.items);
const picker = app.GrundlagenWahl.list("geas").flatMap((group) => group.items);
const entries = curated.map((target) => {
  const item = picker.find(
    (e) => e.law === target.law && e.id === target.id && e.path === target.path,
  );
  assert.ok(item, target.path);
  return item;
});
assert.equal(entries.length, 15);

function schema(law, id) {
  const item = entries.find((e) => e.law === law && e.id === id);
  assert.ok(item, law + " " + id);
  const path = model.paths(law, id)[item.variant];
  assert.equal(path.title, item.path);
  return path;
}
function walk(node) {
  for (const ref of [node.ref, ...(node.refs || [])].filter(Boolean)) {
    const [law, id] = ref.split(":");
    assert.ok(model.lookup(law, id), "Fehlendes Verweisziel " + ref);
  }
  for (const child of [...(node.all || []), ...(node.any || [])]) walk(child);
  for (const branch of node.branches || []) branch.checks.forEach(walk);
}
for (const item of entries) {
  const path = schema(item.law, item.id);
  path.checks.forEach(walk);
  assert.equal(model.groupStatus(path.checks, "p", {}), "unknown");
}
const statutory = (law, id) => model.lookup(law, id).text;
assert.match(statutory("AMMVO", "84"), /nach dem 12\. Juni 2026 registriert/);
assert.match(statutory("AMMVO", "84"), /vor dem 12\. Juni 2026 registriert/);
assert.match(statutory("AnerkennungsVO", "42"), /gilt ab dem 12\. Juni 2026/);
assert.match(statutory("AsylVfVO", "79"), /ab dem 12\. Juni 2026 eingereicht/);
assert.match(
  statutory("AsylVfVO", "79"),
  /Entzug .*ab dem 12\. Juni 2026 begonnen/,
);

const procedure = schema("AsylVfVO", "79");
const responsibility = schema("AMMVO", "84");
for (const [path, idx, wording] of [
  [procedure, 0, /Richtlinie 2013\/32\/EU/],
  [procedure, 1, /Asylverfahrensverordnung/],
  [responsibility, 0, /Dublin-III/],
  [responsibility, 1, /nur frühere Registrierungen/],
  [responsibility, 2, /auch frühere Sachverhalte/],
]) {
  const value = "p0.b" + idx + ".0";
  const state = { "p0-choice": idx };
  assert.equal(model.groupStatus(path.checks, "p", state), "unknown");
  for (const status of ["disputed", "no", "yes"]) {
    state[value] = status;
    assert.equal(model.groupStatus(path.checks, "p", state), status);
  }
  assert.match(model.conclusionFor(path, state), wording);
  state["p0-choice"] = idx === 0 ? 1 : 0;
  assert.equal(model.groupStatus(path.checks, "p", state), "unknown");
}
// Existing numeric selections continue to lead to the original material.
assert.equal(
  model.paths("AMMVO", "84")[0].title,
  "Zuständigkeit · Übergang von Dublin III",
);
assert.ok(model.paths("AsylVfVO", "79")[0].statutory);
const biometric = schema("EurodacVO", "15");
for (const [i, wording] of [
  [0, /nach der Registrierung/],
  [1, /nach der Erfassung/],
]) {
  const state = {
    p0: "yes",
    p1: "yes",
    "p2-choice": i,
    ["p2.b" + i + ".0"]: "yes",
  };
  assert.equal(model.groupStatus(biometric.checks, "p", state), "yes");
  assert.match(model.conclusionFor(biometric, state), wording);
  state.p1 = "no";
  assert.equal(model.groupStatus(biometric.checks, "p", state), "no");
}
assert.match(
  statutory("EurodacVO", "63"),
  /Artikel 26 gilt jedoch ab dem 12\. Juni 2029/,
);
assert.match(
  statutory("NeuansiedlungsVO", "16"),
  /Artikel 9 Absatz 24 gilt ab dem 12\. Juni 2026/,
);
assert.match(statutory("ScreeningVO", "8"), /innerhalb von sieben Tagen/);
assert.match(statutory("KrisenVO", "10"), /höchstens zehn Tagen/);
assert.match(statutory("RückkehrgrenzVO", "4"), /höchstens 12 Wochen/);
console.log(
  "15 GEAS-Auswahlziele, Altverfahren, Grenztag, Alttatsachen und besondere Fristen geprüft.",
);
