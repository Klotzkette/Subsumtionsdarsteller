import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const [, src] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (src === "klick.js") break;
  vm.runInContext(read(src), app, { filename: src });
}
const M = app.KlickModell;
const build = app.GRUNDLAGEN_BAURECHT.flatMap((group) => group.items);
const rent = app.GRUNDLAGEN_BGB.find((g) => g.label.includes("Kosten, Reparaturen")).items;
const entries = [...build, ...rent];
const pick = (law, id, title) => M.paths(law, id).find((s) => s.title === title);
const schema = (law, id) => {
  const item = entries.find((e) => e.law === law && e.id === id);
  return pick(law, id, item.path);
};
function walk(node, key, answers, choices) {
  for (const ref of [node.ref, ...(node.refs || [])].filter(Boolean)) {
    const [law, id] = ref.split(":");
    assert.ok(M.lookup(law, id)?.text, ref);
  }
  if (node.rechtsprechung) {
    const court = node.rechtsprechung;
    for (const field of ["gericht", "datum", "az", "fundstelle", "url"]) assert.ok(court[field], node.label + "/" + field);
  }
  if (node.branches) {
    const selected = choices[key] ?? 0;
    answers[key + "-choice"] = selected;
    for (const [i, branch] of node.branches.entries()) {
      const target = i === selected ? answers : {};
      (branch.checks || []).forEach((child, j) => walk(child, key + ".b" + i + "." + j, target, choices));
    }
  } else {
    answers[key] = "yes";
  }
}
function evaluate(path, choices = {}, edits = {}) {
  const answers = {};
  path.checks.forEach((n, i) => walk(n, "p" + i, answers, choices));
  Object.assign(answers, edits);
  const state = M.groupStatus(path.checks, "p", answers);
  return [state, M.conclusionFor(path, answers, state)];
}
for (const e of entries) {
  const s = pick(e.law, e.id, e.path);
  assert.ok(s, e.path);
  assert.equal(M.groupStatus(s.checks, "p", {}), "unknown", e.path);
  assert.equal(evaluate(s)[0], "yes", e.path);
  const area = build.includes(e) ? "baurecht" : "bgb";
  assert.ok(app.GrundlagenWahl.list(area).flatMap((g) => g.items).some((c) =>
    c.law === e.law && c.id === e.id && c.variant === M.paths(e.law,e.id).indexOf(s)), e.path);
}
const rates = schema("MaBV", "3");
assert.match(evaluate(rates)[1], /vereinbarte Rate/);
assert.equal(evaluate(rates, {}, {p3:"no"})[0], "no", "Vormerkung fehlt");
assert.equal(evaluate(rates, {p7:2,"p7.b2.0":11}, {"p7.b2.0.b11.0":"unknown"})[0], "unknown", "Fertigstellung ungeklärt");
assert.equal(evaluate(schema("MaBV", "7"), {}, {p2:"no"})[0], "no", "Sicherungsumfang unzureichend");
assert.match(evaluate(schema("HOAI","7"), {p3:3})[1], /Stelle des höheren/);
assert.match(evaluate(schema("HOAI","34"), {p3:4})[1], /25 Prozent.*30 Prozent/);
assert.match(evaluate(schema("HOAI","35"), {p3:3})[1], /Honorarzone IV/);
assert.equal(evaluate(schema("HOAI","15"), {p4:2})[0], "no");
assert.equal(evaluate(schema("BetrKV","2"), {p2:17})[0], "no", "Verwaltungsanteil");
assert.equal(evaluate(schema("HeizkostenV","12"), {p3:3})[0], "no");
assert.match(evaluate(schema("HeizkostenV","12"), {p3:1})[1], /3 Prozent/);
assert.match(evaluate(schema("WoFlV","4"), {p2:5})[1], /Viertel/);
assert.equal(evaluate(schema("WiStG","5"), {}, {p2:"no"})[0], "no", "Mangellage war nicht ursächlich");
assert.equal(evaluate(schema("BGB","307"), {}, {p3:"no"})[0], "no", "Unrenoviert ohne Ausgleich");
assert.equal(evaluate(schema("BGB","559"), {p3:2}, {"p3.b2.0":"no"})[0], "no", "Keine Drittmittel für 10-Prozent-Verfahren");
assert.equal(evaluate(schema("BGB","557b"), {}, {p4:"no"})[0], "no", "Erklärung ohne die erforderlichen Angaben");
const security = pick("BGB", "650f", "Bauhandwerkersicherung verlangen");
assert.equal(M.groupStatus(security.checks, "p", {p0:"yes", "p1-choice":2, p2:"yes", p3:"yes"}), "no");
assert.equal(M.groupStatus(security.checks, "p", {p0:"yes", "p1-choice":3, p2:"yes", p3:"yes"}), "yes");
assert.equal(evaluate(schema("BGB", "650v"), {p0:2})[0], "no");
const oldRent = pick("BGB", "556g", "Zu viel gezahlte Miete zurückverlangen wegen Verstoßes gegen die Mietpreisbremse")
  ?? M.paths("BGB","556g").find((s) => s.title.startsWith("Zu viel gezahlte Miete zurückverlangen"));
assert.ok(oldRent.checks.some((n) => n.ref === "EGBGB:229 § 51"));
const cash = pick("BGB","551","Mietkaution nach Mietende zurückverlangen");
assert.match(cash.checks[3].question, /Vorbehalt/);
assert.match(cash.checks[4].branches[1].checks[0].question, /§ 215 BGB/);
console.log(entries.length + " Bau- und Mietrechtsprüfungen mit Pflichtmerkmalen, Fundstellen und Rückwegen geprüft.");
