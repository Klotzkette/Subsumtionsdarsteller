// Verify every curated menu choice against the variants users can actually open.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (file === "klick.js") break;
  vm.runInContext(read(file), app, { filename: file });
}
const model = app.KlickModell;
const groups = app.GRUNDLAGEN_BGB;
assert.ok(Array.isArray(groups), "BGB-Auswahl in index.html laden");
assert.equal(new Set(groups.map((group) => group.label)).size, groups.length);
const selections = new Map();
for (const group of groups) {
  assert.ok(group.label && group.items.length);
  for (const row of group.items) {
    const key = row.law + ":" + row.id + "/" + row.path;
    assert.ok(!selections.has(key), "Doppelte Normvariante: " + key);
    assert.equal(app.GrundlagenWahl.domainFor(row.law), "bgb", key);
    assert.ok(
      row.label && row.basis.includes(row.law) && row.basis.includes("§"),
    );
    const registry = model.paths(row.law, row.id);
    const matches = registry.filter((schema) =>
      schema.title.startsWith(row.path),
    );
    assert.equal(matches.length, 1, key);
    const [schema] = matches;
    assert.ok(!schema.statutory && !schema.isWorksheet, key);
    assert.equal(model.groupStatus(schema.checks, "p", {}), "unknown", key);
    selections.set(key, schema);
  }
}

const all = groups.flatMap((group) => group.items);
assert.ok(
  !all.some((row) => row.law === "BGB" && row.claim !== false && ["305", "305c", "307", "309", "434"].includes(row.id)),
);
for (const id of [
  "433",
  "280",
  "346",
  "637",
  "812",
  "675u",
  "675x",
  "823",
  "985",
  "1570",
  "2303",
]) {
  assert.ok(
    all.some((row) => row.id === id),
    "Anspruchsziel fehlt: " + id,
  );
}
function selected(label) {
  const row = all.find((entry) => entry.label === label);
  assert.ok(row, label);
  return selections.get(row.law + ":" + row.id + "/" + row.path);
}
const refund = selected(
  "Zahlung aufgrund einer unwirksamen AGB-Klausel zurückfordern",
);
assert.ok(refund.checks.some((check) => check.ref === "307"));
const answers = Object.fromEntries(
  refund.checks.map((_, index) => ["p" + index, "yes"]),
);
assert.equal(model.groupStatus(refund.checks, "p", answers), "yes");
answers.p0 = "no"; // Eine unwirksame Bestimmung allein löst keine Rückzahlung aus.
assert.equal(model.groupStatus(refund.checks, "p", answers), "no");

const work = selected("Vorschuss für die Mangelbeseitigung am Werk");
const deadline = work.checks.findIndex((check) => check.any);
assert.notEqual(deadline, -1);
const prefix = "p" + deadline;
assert.equal(
  model.nodeStatus(work.checks[deadline], prefix, { [prefix + ".0"]: "no" }),
  "unknown",
);
assert.equal(
  model.nodeStatus(work.checks[deadline], prefix, {
    [prefix + ".0"]: "no",
    [prefix + ".1"]: "yes",
  }),
  "yes",
);
console.log(
  selections.size +
    " BGB-Anspruchsgrundlagen und Varianten in " +
    groups.length +
    " Gruppen mit offenen Ergebnissen und konkreten Anspruchsketten geprüft.",
);
