// Prüft Fallweichen, Rechtsfolgen und historische Varianten des BGB-Klickmodells.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("../", import.meta.url);
const scripts = [
  "data/norms.js",
  "data/schemas.js",
  "data/weitere.js",
  "data/defenses.js",
  "generic.js",
  "data/buch1.js",
  "data/buch2at.js",
  "data/buch2bt.js",
  "data/buch3.js",
  "data/buch4.js",
  "data/buch5.js",
  "regelpruefung.js",
  "data/gesetze.js",
  "data/streitfragen.js",
  "data/grundlagen-bgb.js",
];
function load(extra) {
  const c = vm.createContext({});
  c.window = c;
  for (const file of [...scripts, ...extra, "klick-modell.js"]) {
    vm.runInContext(readFileSync(new URL(file, root), "utf8"), c, {
      filename: file,
    });
  }
  return c;
}
const prior = load([]).KlickModell;
const current = load(["data/normalfaelle-zivil.js"]);
const model = current.KlickModell;
const rows = current.NORMALFAELLE_ZIVIL.flatMap((g) => g.items);
const seen = new Set(),
  byTitle = new Map(),
  judgments = new Set();
function visit(nodes, prefix, fn) {
  nodes.forEach((node, i) => {
    const key = prefix + i;
    fn(node, key);
    if (node.any || node.all) visit(node.any || node.all, key + ".", fn);
    for (const [j, b] of (node.branches || []).entries())
      visit(b.checks || [], key + ".b" + j + ".", fn);
  });
}
for (const item of rows) {
  assert.equal(item.law, "BGB");
  assert.equal(typeof item.claim, "boolean");
  assert.ok(item.basis && item.label);
  const key = item.id + "/" + item.path;
  assert.ok(!seen.has(key));
  seen.add(key);
  const paths = model.paths(item.law, item.id);
  const old = Array.from(prior.paths(item.law, item.id), (p) => p.title);
  assert.deepEqual(
    Array.from(paths.slice(0, old.length), (p) => p.title),
    old,
    item.id,
  );
  const matches = paths.filter((s) => s.title.startsWith(item.path));
  assert.equal(matches.length, 1, item.path);
  const [s] = matches;
  assert.ok(s.obersatz && s.conclusion && !s.statutory);
  byTitle.set(s.title, s);
  assert.equal(model.groupStatus(s.checks, "p", {}), "unknown", item.path);
  const yes = {},
    no = {};
  visit(s.checks, "p", (n, k) => {
    if (n.ref) {
      const [law, id] = n.ref.includes(":") ? n.ref.split(":") : ["BGB", n.ref];
      assert.ok(model.lookup(law, id), n.ref);
    }
    if (n.branches) {
      yes[k + "-choice"] = no[k + "-choice"] = 0;
    } else if (!n.any && !n.all) {
      yes[k] = "yes";
      no[k] = "no";
    }
    if (n.rechtsprechung) {
      const j = n.rechtsprechung;
      assert.equal(j.gericht, "BGH");
      assert.match(j.datum, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(j.az && j.fundstelle);
      assert.match(
        new URL(j.url).hostname,
        /^www\.(rechtsprechung-im-internet|anwalt24)\.de$/,
      );
      judgments.add(j.az);
    }
  });
  assert.equal(model.groupStatus(s.checks, "p", yes), "yes", item.path);
  assert.equal(model.groupStatus(s.checks, "p", no), "no", item.path);
}
function schema(prefix) {
  const matches = Array.from(byTitle.values()).filter((p) =>
    p.title.startsWith(prefix),
  );
  assert.equal(matches.length, 1, prefix);
  return matches[0];
}
const status = (s, state) => model.groupStatus(s.checks, "p", state);
const routing = schema("Anweisung –");
assert.equal(routing.checks[1].rechtsprechung.herkunft, "richterrecht");
const deck = {
  p0: "yes",
  p1: "yes",
  "p2-choice": 0,
  "p2.b0.0": "yes",
  "p2.b0.1": "yes",
  p3: "yes",
  p4: "yes",
};
assert.equal(status(routing, deck), "yes");
assert.match(model.conclusionFor(routing, deck), /B kann von A/);
const valuta = { ...deck, "p2-choice": 1 };
assert.equal(status(routing, valuta), "unknown");
Object.assign(valuta, { "p2.b1.0": "yes", "p2.b1.1": "yes" });
assert.match(model.conclusionFor(routing, valuta), /A kann von C/);
const failed = schema("Fehlende oder widerrufene");
const unauthorized = {
  p0: "yes",
  "p1-choice": 0,
  "p1.b0.0": "yes",
  p2: "yes",
  p3: "yes",
};
assert.equal(status(failed, unauthorized), "yes");
const revoked = {
  ...unauthorized,
  "p1-choice": 1,
  "p1.b1.0": "yes",
  "p1.b1.1.0": "no",
};
assert.equal(status(failed, revoked), "unknown");
assert.equal(status(failed, { ...revoked, "p1.b1.1.1": "no" }), "no");
assert.equal(status(failed, { ...revoked, "p1.b1.1.1": "yes" }), "yes");
const privateTransfer = {
  ...unauthorized,
  "p1-choice": 2,
  "p1.b2.0": "yes",
  "p1.b2.1": "no",
};
assert.equal(status(failed, privateTransfer), "no");

const spouse = schema("Ehegattenbürgschaft");
assert.equal(spouse.checks[1].all[1].rechtsprechung.herkunft, "richterrecht");
const spouseState = {
  p0: "yes",
  "p1.0": "yes",
  "p1.1": "yes",
  "p1.2": "yes",
  p2: "yes",
  p3: "yes",
  p4: "yes",
};
assert.equal(status(spouse, spouseState), "yes");
assert.equal(status(spouse, { ...spouseState, p2: "unknown" }), "unknown");
assert.equal(status(spouse, { ...spouseState, p4: "no" }), "no");
const types = schema("Welche Sicherheit");
for (const [index, match] of [
  [0, /Bürgschaft/],
  [1, /Hypothek/],
  [2, /Pfandrecht/],
  [3, /Sicherungsgrundschuld/],
  [4, /Sicherungseigentum/],
  [5, /Garantievertrag/],
]) {
  const state = { "p0-choice": index, ["p0.b" + index + ".0"]: "yes" };
  assert.equal(status(types, state), "yes");
  assert.match(model.conclusionFor(types, state), match);
}
const land = schema("Sicherungsgrundschuld – Rückgewähr");
assert.equal(land.checks[2].rechtsprechung.herkunft, undefined);
const limited = { p0: "yes", "p1-choice": 0, "p1.b0.0": "yes", p2: "yes" };
assert.equal(status(land, limited), "yes");
assert.equal(status(land, { ...limited, "p1-choice": 1 }), "unknown");
assert.equal(
  status(land, { ...limited, "p1-choice": 1, "p1.b1.0": "no" }),
  "no",
);

const third = schema("Vertrag mit Schutzwirkung");
for (const check of third.checks[1].all) {
  assert.equal(check.rechtsprechung.herkunft, "richterrecht");
}
const injury = {
  p0: "yes",
  "p1.0": "yes",
  "p1.1": "yes",
  "p1.2": "yes",
  "p1.3": "yes",
  p2: "yes",
  p3: "yes",
  p4: "yes",
};
assert.equal(status(third, injury), "yes");
assert.equal(status(third, { ...injury, "p1.3": "no" }), "no");
assert.equal(status(third, { ...injury, "p1.2": "unknown" }), "unknown");
console.log(
  rows.length +
    " zivilrechtliche Normalfälle und " +
    judgments.size +
    " Gerichtsentscheidungen an den Tatbestandsmerkmalen geprüft.",
);
