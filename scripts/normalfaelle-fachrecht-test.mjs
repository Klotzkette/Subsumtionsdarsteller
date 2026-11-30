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
function validate(node, key, yes, sources, cited = [], active = true) {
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
    children.forEach((child, i) => validate(child, key + "." + i, yes, sources, cited, active));
    return;
  }
  if (!node.branches) {
    yes[key] = "yes";
    // Only a cited leaf on the selected route can change the result.
    if (node.rechtsprechung && active) cited.push(key);
    return;
  }
  yes[key + "-choice"] = 0;
  node.branches.forEach((branch, i) => {
    // A branch either carries further checks or a fixed outcome with its own statement.
    if (branch.outcome) assert.ok(branch.conclusion || branch.negativeConclusion, branch.label);
    (branch.checks || []).forEach((child, j) =>
      validate(child, key + ".b" + i + "." + j, yes, sources, cited, active && i === 0));
  });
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
  const cited = [];
  schema.checks.forEach((node, i) => validate(node, "p" + i, allYes, schema.sources, cited));
  assert.equal(model.groupStatus(schema.checks, "p", allYes), "yes");
  assert.ok(cited.length, item.path);
  allYes[cited[0]] = "unknown";
  assert.equal(model.groupStatus(schema.checks, "p", allYes), "unknown");
  allYes[cited[0]] = "no";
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
// Bemerkt das Personal den Vorgang, fehlt aber der Irrtum, bleibt der Versuch zu prüfen.
const seen = {p0:"yes", p1:"yes", p3:"yes", "p2-choice":0, "p2.b0.0":"no", "p2.b0.1":"yes", "p2.b0.2":"yes"};
assert.equal(model.groupStatus(fraud.checks, "p", seen), "no");
assert.match(model.conclusionFor(fraud, seen, "no"), /versuchte Betrug/);
assert.match(fraud.checks[2].branches[1].label, /nicht feststellbar/);
assert.match(fraud.checks[0].question, /§ 246 StGB/);
// Ein formeller Begründungsmangel trägt den Eilantrag ohne Folgenabwägung.
const interim = model.paths("VwGO", "80").find((s) => s.title.startsWith("Normalfall · Eilantrag"));
assert.equal(model.groupStatus(interim.checks, "p", {"p0-choice":1}), "yes");
assert.match(model.conclusionFor(interim, {"p0-choice":1}), /§ 80 Abs\. 3 Satz 1 VwGO/);
assert.equal(model.groupStatus(interim.checks, "p", {"p0-choice":2}), "no");
assert.match(model.conclusionFor(interim, {"p0-choice":2}, "no"), /nicht statthaft/);
const weighed = {"p0-choice":0, "p0.b0.0":"yes", "p0.b0.1":"yes"};
assert.equal(model.groupStatus(interim.checks, "p", weighed), "yes");
assert.match(model.conclusionFor(interim, weighed), /Abwägung trägt die Wiederherstellung/);
weighed["p0.b0.1"] = "no";
assert.match(model.conclusionFor(interim, weighed, "no"), /Diese Fallvariante trägt die Wiederherstellung nicht/);
// Der Zuschnitt des Normalfalls ist Prämisse und kein Tatbestandsmerkmal.
const standing = model.paths("VwGO", "42").find((s) => s.title.startsWith("Normalfall · Eigene Rechte"));
assert.equal(standing.checks[0].premise, true);
const pocket = model.paths("StGB", "242").find((s) => s.title.startsWith("Normalfall · Zur Ansicht"));
assert.equal(pocket.checks[1].premise, true);
const bank = model.paths("KWG", "32").find((s) => s.title.startsWith("Normalfall · Gelder"));
const rueckzahlung = bank.checks[1].all;
assert.equal(rueckzahlung[1].rechtsprechung.az, "IX ZR 77/19");
assert.equal(rueckzahlung[3].rechtsprechung.herkunft, "richterrecht");
assert.equal(rueckzahlung[3].rechtsprechung.az, "VI ZR 245/09");
const scale = {p0:"yes", "p2.0":"no", p3:"yes"};
rueckzahlung.forEach((_, index) => { scale["p1." + index] = "yes"; });
assert.equal(model.groupStatus(bank.checks, "p", scale), "unknown");
scale["p2.1"] = "yes";
assert.equal(model.groupStatus(bank.checks, "p", scale), "yes");
for (const index of [1, 2, 3]) {
  assert.equal(model.groupStatus(bank.checks, "p", {...scale, ["p1." + index]: "no"}), "no");
}
console.log("Sieben fachrechtliche Normalfälle mit Fundstellen, unbekannten Merkmalen und der Fallweiche Vollendung/Versuch geprüft.");
