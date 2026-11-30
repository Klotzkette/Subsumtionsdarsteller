// Exercise the actual click model, including dormant branches and selected legal grounds.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const context = vm.createContext({});
context.window = context;
for (const file of [
  "data/norms.js",
  "data/gesetze.js",
  "generic.js",
  "regelpruefung.js",
  "data/gesellschaft.js",
  "data/verfahren.js",
  "data/wettbewerb.js",
  "data/streitfragen.js",
  "data/grundlagen-wirtschaft.js",
  "klick-modell.js",
]) {
  vm.runInContext(readFileSync(new URL(file, root), "utf8"), context, {
    filename: file,
  });
}
const M = context.KlickModell;
const selection = context.GRUNDLAGEN_WIRTSCHAFT.flatMap((group) => group.items);
const distinctTargets = new Set();
for (const { law, id, path, basis, label } of selection) {
  assert.ok(M.lookup(law, id) && basis && label);
  assert.equal(
    M.paths(law, id).filter((schema) => schema.title.startsWith(path)).length,
    1,
    law + " " + id + " " + path,
  );
  const target = law + ":" + id + ":" + path;
  assert.ok(!distinctTargets.has(target), target);
  distinctTargets.add(target);
}
const avoidanceEntries = selection.filter(
  (option) => option.law === "InsO" && option.id === "143",
);
assert.equal(avoidanceEntries.length, 4);
for (const option of avoidanceEntries) {
  const ids = Array.from(option.kette, (link) => link.id);
  assert.deepEqual(ids, ["143", option.basis.match(/§§ (\d+), 129/)[1], "129"]);
  for (const link of option.kette) {
    assert.equal(link.law, "InsO");
    assert.ok(M.lookup(link.law, link.id) && link.rolle.trim());
  }
  assert.match(option.kette[0].rolle, /Rechtsfolge/);
  assert.match(option.kette[1].rolle, /Anfechtungsgrund/);
  assert.match(option.kette[2].rolle, /Allgemeine Voraussetzungen/);
}
const oldPath = M.paths("InsO", "143")[0];
assert.equal(oldPath.title, "Rückgewähr zur Insolvenzmasse");
const entry = selection.find(
  (x) => x.path === "Rückgewähr nach Vorsatzanfechtung",
);
const main = M.paths(entry.law, entry.id).find((s) => s.title === entry.path);
assert.ok(main.ergaenzung && main.checks[1].premise);
assert.match(main.obersatz, /143 Abs. 1 in Verbindung mit §§ 133, 129/);
const result = (schema, state) => M.groupStatus(schema.checks, "p", state);

// Rückübertragung einer unentgeltlich übertragenen und noch vorhandenen Sache.
const gift = {
  p0: "yes",
  p1: "yes",
  p2: "yes",
  p3: "yes",
  "p4-choice": 0,
  "p4.b0.0": "yes",
  "p4.b0.1": "yes",
  "p4.b0.2.0": "yes",
  "p4.b0.3.0": "yes",
  "p5.0": "yes",
  "p6-choice": 1,
  "p6.b1.0.0": "yes",
};
assert.equal(result(main, {}), "unknown");
assert.equal(result(main, gift), "yes");
assert.equal(result(main, { ...gift, "p4.b0.1": "no" }), "no");
assert.equal(result(main, { ...gift, "p4.b0.2.0": "unknown" }), "unknown");
assert.equal(result(main, { ...gift, "p4-choice": 1 }), "unknown");
assert.equal(
  result(main, { ...gift, "p6.b1.0.0": "no", "p6.b1.0.1": "no" }),
  "no",
);
assert.equal(
  result(main, { ...gift, "p6.b1.0.0": "no", "p6.b1.0.1": "yes" }),
  "yes",
);

// Bei kongruenter Deckung: Die unmittelbare Kenntnis trägt auch ohne Vermutung.
// Für deren Alternative allein reichen weder drohende Insolvenz noch eine Ratenabrede.
const debt = {
  ...gift,
  "p4-choice": 1,
  "p4.b1.0": "yes",
  "p4.b1.1": "yes",
  "p4.b1.2.0": "yes",
  "p4.b1.3.0": "yes",
  "p6-choice": 0,
  "p6.b0.0": "yes",
};
assert.equal(result(main, debt), "yes");
const presumption = {
  ...debt,
  "p4.b1.2.0": "no",
  "p4.b1.2.1.0.0": "yes",
  "p4.b1.2.1.0.1": "yes",
  "p4.b1.2.1.0.2.0": "no",
  "p4.b1.2.1.0.2.1": "no",
  "p4.b1.2.1.1": "yes",
  "p4.b1.2.1.2": "yes",
};
assert.equal(result(main, presumption), "no");
assert.equal(result(main, { ...presumption, "p4.b1.2.1.0.2.1": "yes" }), "yes");
assert.equal(
  result(main, {
    ...presumption,
    "p4.b1.2.1.0.2.0": "yes",
    "p4.b1.2.1.0.0": "no",
  }),
  "no",
);
assert.equal(
  result(main, {
    ...debt,
    "p4.b1.3.0": "no",
    "p4.b1.3.1.0": "yes",
    "p4.b1.3.1.1": "unknown",
  }),
  "unknown",
);
assert.equal(
  result(main, {
    ...debt,
    "p4.b1.3.0": "no",
    "p4.b1.3.1.0": "yes",
    "p4.b1.3.1.1": "no",
  }),
  "no",
);
assert.equal(
  result(main, {
    ...debt,
    "p4.b1.3.0": "no",
    "p4.b1.3.1.0": "yes",
    "p4.b1.3.1.1": "yes",
  }),
  "yes",
);
const near = { ...debt, "p4-choice": 3 };
for (let i = 0; i < main.checks[4].branches[3].checks.length; i++)
  near["p4.b3." + i] = "yes";
assert.equal(result(main, near), "yes");
assert.equal(result(main, { ...near, "p4.b3.2": "no" }), "no");
assert.equal(result(main, { ...near, "p4.b3.3": "no" }), "no");
assert.equal(result(main, { ...near, "p4.b3.4": "unknown" }), "unknown");
assert.equal(result(main, { ...near, "p4.b3.4": "no" }), "no");
assert.equal(result(main, { ...near, p1: "no" }), "no");
const standalone = M.paths("InsO", "133")[M.defaultIndex("InsO", "133")];
assert.equal(
  standalone.title,
  "Vorsätzliche Benachteiligung als Anfechtungsgrund",
);
assert.equal(standalone.checks.at(-1).branches.length, 4);
console.log(
  selection.length +
    " wirtschaftsrechtliche Anspruchsziele und Rückgewähr nach §§ 143, 133, 129 InsO einschließlich Vermutung, Bargeschäft und Nähevertrag geprüft.",
);
