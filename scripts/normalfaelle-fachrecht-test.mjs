// Exercise the catalogue and the same three-valued evaluator the browser uses.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const file of [
  "data/norms.js", "data/gesetze.js", "generic.js", "regelpruefung.js",
  "data/strafrecht.js", "data/aufsicht.js", "data/verwaltungsrecht.js",
  "data/geldwaesche.js", "data/streitfragen.js", "data/normalfaelle-fachrecht.js", "klick-modell.js", "grundlagen.js",
]) vm.runInContext(read(file), app, { filename: file });

const model = app.KlickModell;
const catalogue = app.GrundlagenWahl.list("normalfaelle").flatMap((group) => group.items);
const sevenCases = app.NORMALFAELLE_FACHRECHT.flatMap((group) => group.items);
assert.equal(sevenCases.length, 7);
function validate(node, key, yes, sources) {
  if (node.ref) {
    const [law, id] = node.ref.split(":");
    assert.ok(model.lookup(law, id), node.ref);
  }
  if (node.rechtsprechung) {
    const citation = node.rechtsprechung;
    for (const field of ["gericht", "datum", "az", "url", "fundstelle"]) assert.ok(citation[field]);
    assert.ok(sources.some((source) => source.url === citation.url));
    assert.match(citation.url, /^https:\/\//);
  }
  const children = node.any || node.all;
  if (children) {
    children.forEach((child, i) => validate(child, key + "." + i, yes, sources));
    return;
  }
  if (!node.branches) {
    yes[key] = "yes";
    return;
  }
  yes[key + "-choice"] = 0;
  node.branches.forEach((branch, i) =>
    branch.checks.forEach((child, j) => validate(child, key + ".b" + i + "." + j, yes, sources)));
}

for (const item of sevenCases) {
  const selected = catalogue.find((e) => e.law === item.law && e.id === item.id && e.path === item.path);
  assert.ok(selected, item.path);
  assert.equal(item.claim, false);
  const schema = model.paths(item.law, item.id)[selected.variant];
  assert.equal(schema.title, item.path);
  assert.equal(schema.ergaenzung, true);
  assert.equal(model.groupStatus(schema.checks, "p", {}), "unknown");
  const allYes = {};
  schema.checks.forEach((node, i) => validate(node, "p" + i, allYes, schema.sources));
  assert.equal(model.groupStatus(schema.checks, "p", allYes), "yes");
  const idx = schema.checks.findIndex((n) => n.rechtsprechung && !n.branches);
  assert.notEqual(idx, -1, item.path);
  allYes["p" + idx] = "unknown";
  assert.equal(model.groupStatus(schema.checks, "p", allYes), "unknown");
  allYes["p" + idx] = "no";
  assert.equal(model.groupStatus(schema.checks, "p", allYes), "no");
}

const fraud = model.paths("StGB", "263").find((s) =>
  s.title === "Normalfall · Unbezahlte Tankfüllung an der Selbstbedienungstankstelle");
const state = {p0:"yes", p1:"yes", p3:"yes", "p2-choice":0, "p2.b0.0":"yes", "p2.b0.2":"yes"};
assert.equal(model.groupStatus(fraud.checks, "p", state), "unknown");
assert.equal(fraud.checks[2].branches[0].checks[1].rechtsprechung.herkunft, "richterrecht");
state["p2.b0.1"] = "yes";
assert.match(model.conclusionFor(fraud, state), /vollendet/);
state["p2-choice"] = 1;
assert.equal(model.groupStatus(fraud.checks, "p", state), "unknown");
state["p2.b1.0"] = "yes";
assert.match(model.conclusionFor(fraud, state), /strafbaren Versuch/);
const bank = model.paths("KWG", "32").find((s) => s.title.startsWith("Normalfall · Gelder"));
const scale = {p0:"yes", p1:"yes", "p2.0":"no", p3:"yes"};
assert.equal(model.groupStatus(bank.checks, "p", scale), "unknown");
scale["p2.1"] = "yes";
assert.equal(model.groupStatus(bank.checks, "p", scale), "yes");
console.log("Sieben fachrechtliche Normalfälle mit Fundstellen, unbekannten Merkmalen und der Fallweiche Vollendung/Versuch geprüft.");
