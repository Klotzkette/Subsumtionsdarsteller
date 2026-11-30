// Prüft die veröffentlichten Prüfbäume mit denselben Normverweisen und demselben Modell wie die Oberfläche.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const app = vm.createContext({});
app.window = app;
for (const file of [
  "data/norms.js", "data/gesetze.js", "generic.js", "regelpruefung.js",
  "data/streitfragen.js", "data/marken-design-normalfaelle.js", "klick-modell.js", "grundlagen.js",
]) vm.runInContext(readFileSync(new URL(file, root), "utf8"), app, { filename: file });

const model = app.KlickModell;
const entries = app.GRUNDLAGEN_MARKENDESIGN.flatMap((group) => group.items);
const menu = app.GrundlagenWahl.list("markendesign").flatMap((group) => group.items);
const urls = new Set();
const schemas = new Map();
const expected = {
  MarkenG: ["5", "8", "9", "14", "15", "19", "23", "24", "25", "26", "49", "50", "51"],
  DesignG: ["2", "33", "38", "41", "42"],
};
for (const [law, ids] of Object.entries(expected))
  assert.deepEqual(new Set(entries.filter((item) => item.law === law).map((item) => item.id)), new Set(ids));

function walk(nodes, prefix, visit) {
  nodes.forEach((node, i) => {
    const key = prefix + i;
    visit(node, key);
    if (node.all || node.any) walk(node.all || node.any, key + ".", visit);
    node.branches?.forEach((branch, b) => walk(branch.checks, key + ".b" + b + ".", visit));
  });
}
function fill(schema, choice = 0) {
  const answers = {};
  walk(schema.checks, "p", (node, key) => {
    if (node.branches) answers[key + "-choice"] = Math.min(choice, node.branches.length - 1);
    else if (!node.all && !node.any) answers[key] = "yes";
  });
  return answers;
}
for (const item of entries) {
  assert.equal(typeof item.claim, "boolean", item.path);
  const options = menu.filter((entry) => entry.law === item.law && entry.id === item.id && entry.path === item.path);
  assert.equal(options.length, 1, item.path);
  const schema = model.paths(item.law, item.id)[options[0].variant];
  assert.equal(schema.title, item.path);
  assert.ok(model.lookup(item.law, item.id)?.text);
  assert.ok(!schemas.has(item.path));
  schemas.set(item.path, schema);
  walk(schema.checks, "p", (node) => {
    if (node.ref) {
      const [law, id] = node.ref.split(":");
      assert.ok(model.lookup(law, id)?.text, node.ref);
    }
    if (node.rechtsprechung) {
      const r = node.rechtsprechung;
      for (const field of ["gericht", "datum", "az", "fundstelle", "aussage"]) assert.ok(r[field]);
      assert.match(r.url, /^https:\/\/www\.rechtsprechung-im-internet\.de\//);
      assert.equal(new URL(r.url).searchParams.get("doc.part"), "L");
      urls.add(r.url);
    }
  });
  assert.equal(model.groupStatus(schema.checks, "p", {}), "unknown");
  for (let branch = 0; branch < 6; branch++) {
    const yes = fill(schema, branch);
    assert.equal(model.groupStatus(schema.checks, "p", yes), "yes", item.path);
    assert.equal(model.conclusionFor(schema, yes), schema.conclusion);
  }
}
const stop = schemas.get("Markenverletzung unterbinden");
const redress = schemas.get("Schadensersatz wegen Markenverletzung");
const stopAnswers = fill(stop);
stopAnswers["p4.0"] = "no";
assert.equal(model.groupStatus(stop.checks, "p", stopAnswers), "yes", "Erstbegehungsgefahr kann allein genügen");
stopAnswers["p4.1"] = "unknown";
assert.equal(model.groupStatus(stop.checks, "p", stopAnswers), "unknown");
const payAnswers = fill(redress);
payAnswers.p4 = "no";
assert.equal(model.groupStatus(redress.checks, "p", payAnswers), "no", "Kein Schadensersatz ohne Verschulden");
const priority = schemas.get("Vorbenutzungsrecht eines Dritten");
const abroad = fill(priority);
abroad["p3.0"] = "no";
abroad["p3.1"] = "no";
assert.equal(model.groupStatus(priority.checks, "p", abroad), "no", "Ausschließlich ausländische Anstalten genügen nicht");
const barred = schemas.get("Verfall wegen fünfjähriger Nichtbenutzung");
const renewed = fill(barred);
renewed["p3.0"] = "no";
renewed["p3.1"] = "no";
assert.equal(model.groupStatus(barred.checks, "p", renewed), "no", "Beachtliche Wiederaufnahme heilt die Nichtbenutzung");
console.log(entries.length, "Normalfälle zu Marken und Designs mit", urls.size, "verschiedenen BGH-Volltexten geprüft.");
