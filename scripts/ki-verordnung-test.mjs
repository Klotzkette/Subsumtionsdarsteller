import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const app = vm.createContext({});
app.window = app;
for (const file of [
  "data/norms.js",
  "data/gesetze.js",
  "data/geas-gesetze.js",
  "data/ki-gesetz.js",
  "generic.js",
  "regelpruefung.js",
  "data/streitfragen.js",
  "data/ki-verordnung.js",
  "klick-modell.js",
]) {
  vm.runInContext(readFileSync(new URL(file, root), "utf8"), app, {
    filename: file,
  });
}
const M = app.KlickModell;
const menu = app.GRUNDLAGEN_KI.flatMap((g) => g.items);
assert.equal(menu.length, 7);
function validate(node) {
  for (const link of [node.ref, ...(node.refs || [])].filter(Boolean)) {
    const [law, id] = link.split(":");
    assert.ok(M.lookup(law, id), link);
  }
  for (const child of node.all || node.any || []) validate(child);
  for (const b of node.branches || []) (b.checks || []).forEach(validate);
}
for (const e of menu) {
  assert.equal(e.law, "KI-VO");
  assert.equal(e.claim, false);
  assert.equal(e.label, e.path);
  const schemas = M.paths(e.law, e.id).filter((s) => s.title === e.path);
  assert.equal(schemas.length, 1);
  const schema = schemas[0];
  assert.equal(schema.relationsprofil, "ki-einstufung");
  assert.ok(schema.obersatz && schema.conclusion && schema.sources.length);
  schema.checks.forEach(validate);
  for (const link of e.kette || [])
    assert.ok(M.lookup(link.law, link.id) && link.rolle);
}
function find(prefix) {
  const targets = menu.filter((e) => e.label.startsWith(prefix));
  assert.equal(targets.length, 1, prefix);
  const e = targets[0];
  return M.paths(e.law, e.id).find((p) => p.title === e.path);
}
// Defaults model the first option and affirmative established facts. A null choice is still unanswered.
function evaluate(schema, selections = {}) {
  const answers = {};
  function visit(node, key) {
    if (node.all || node.any) {
      (node.all || node.any).forEach((child, i) => visit(child, key + "." + i));
      return;
    }
    const selection = selections[node.label];
    if (!node.branches) {
      answers[key] = selection ?? "yes";
      return;
    }
    if (selection === null) return;
    const i =
      selection === undefined
        ? 0
        : node.branches.findIndex((b) => b.label.startsWith(selection));
    assert.ok(i >= 0, node.label + " / " + selection);
    answers[key + "-choice"] = i;
    (node.branches[i].checks || []).forEach((child, j) =>
      visit(child, key + ".b" + i + "." + j),
    );
  }
  schema.checks.forEach((node, i) => visit(node, "p" + i));
  return {
    status: M.groupStatus(schema.checks, "p", answers),
    conclusion: M.conclusionFor(schema, answers),
  };
}
function expect(schema, selections, status, conclusion) {
  const result = evaluate(schema, selections);
  assert.equal(
    result.status,
    status,
    schema.title + " " + JSON.stringify(selections),
  );
  if (conclusion) assert.match(result.conclusion, conclusion);
}
for (const e of menu)
  assert.equal(M.groupStatus(find(e.path).checks, "p", {}), "unknown");
const scope = find("Anwendungsbereich");
expect(scope, {}, "yes");
expect(scope, { "Bezug zur EU": "Kein Anknüpfungspunkt" }, "no");
expect(
  scope,
  { "Besonderer Verwendungszweck": "Ausschließlich Militär" },
  "no",
);
expect(
  scope,
  {
    "Besonderer Verwendungszweck": "Freie und quelloffene Lizenz",
    "Ausnahme vom Open-Source-Privileg": "no",
  },
  "no",
);
const classify = find("Hochrisiko-KI nach");
const product = { Einordnungsweg: "Produkt oder Sicherheitsbauteil" };
expect(classify, {}, "yes", /Profiling|persönliche Aspekte/);
expect(classify, { "Profiling und Risiko": null }, "unknown");
expect(
  classify,
  { "Gelistete Zweckbestimmung": "Keiner der gelisteten Einsätze" },
  "no",
);
expect(
  classify,
  {
    ...product,
    "Rolle des KI-Systems": "Ausschließlich nicht sicherheitsrelevante",
  },
  "no",
);
expect(
  classify,
  {
    ...product,
    "Konformitätsbewertung durch Dritte":
      "Drittbewertung ausschließlich wegen anderer Risiken",
  },
  "no",
);
expect(
  classify,
  { ...product, "Rolle des KI-Systems": "Sicherheitsbauteil, dessen Ausfall" },
  "yes",
);
expect(
  classify,
  {
    Einordnungsweg: "Beide Einordnungswege",
    "Produktrecht nach Anhang I": "Kein Rechtsakt",
  },
  "yes",
);
expect(
  classify,
  {
    Einordnungsweg: "Beide Einordnungswege",
    "Produktrecht nach Anhang I": "Kein Rechtsakt",
    "Gelistete Zweckbestimmung": "Keiner der gelisteten Einsätze",
  },
  "no",
);
const asylum = find("Hochrisiko-KI im Asyl");
expect(
  asylum,
  {
    "Aufgabe im Einzelfall": "Bewertung der Verlässlichkeit",
    "Profiling und Risiko": "Erhebliches Risiko",
  },
  "yes",
  /gesonderten Asylverfahren/,
);
const preparation = {
  "Aufgabe im Einzelfall": "Vorbereitung",
  "Profiling und Risiko": "Kein Profiling und kein erhebliches Risiko",
};
for (const task of [
  "Eng gefasste",
  "Verbesserung",
  "Erkennt Muster",
  "Vorbereitende Aufgabe",
]) {
  expect(asylum, { ...preparation, "Aufgabe nach Art. 6 Abs. 3": task }, "no");
}
expect(
  asylum,
  { ...preparation, "Aufgabe nach Art. 6 Abs. 3": "Keine der vier" },
  "yes",
);
expect(
  asylum,
  { ...preparation, "Aufgabe nach Art. 6 Abs. 3": null },
  "unknown",
);
expect(
  asylum,
  { ...preparation, "Profiling und Risiko": "Profiling natürlicher Personen" },
  "yes",
);
expect(asylum, { "Aufgabe im Einzelfall": "Nur allgemeine Termin" }, "no");
const highStart = find("Geltungsbeginn der Hochrisiko");
for (const [category, date] of [
  ["Gelistete Verwendung", "2. Dezember 2027"],
  ["Produkt oder Sicherheitsbauteil", "2. August 2028"],
]) {
  const before = highStart.checks[0].branches.find((b) =>
    b.label.startsWith(category),
  ).checks[0].branches[0];
  assert.ok(before.negativeConclusion.includes(date));
  assert.match(
    before.negativeConclusion,
    /Geltungsbeginn.*noch nicht erreicht/,
  );
  expect(
    highStart,
    { "Hochrisiko-Kategorie": category, Prüfdatum: "Vor dem " + date },
    "no",
  );
  expect(
    highStart,
    { "Hochrisiko-Kategorie": category, Prüfdatum: "Ab dem " + date },
    "yes",
  );
  expect(
    highStart,
    { "Hochrisiko-Kategorie": category, Prüfdatum: null },
    "unknown",
  );
}
const sector = find("Unmittelbare Pflichten");
expect(
  sector,
  {
    Harmonisierungsrecht: "Abschnitt B",
    "Geprüfte Vorschrift": "Andere unmittelbar",
  },
  "no",
);
expect(
  sector,
  {
    Harmonisierungsrecht: "Abschnitt B",
    "Geprüfte Vorschrift": "Reallabore",
    "Sektorale Übernahme": "unknown",
  },
  "unknown",
);
expect(
  sector,
  {
    Harmonisierungsrecht: "Abschnitt B",
    "Geprüfte Vorschrift": "Art. 6 Abs. 1",
  },
  "yes",
);
const legacy = find("Übergangsrecht");
expect(
  legacy,
  { "Änderung oder Behördenverwendung": "Unverändert, ohne" },
  "no",
);
expect(legacy, { "Bestand vor dem Stichtag": "unknown" }, "unknown");
expect(
  legacy,
  { "Änderung oder Behördenverwendung": "Seit dem Stichtag erheblich" },
  "yes",
);
expect(
  legacy,
  {
    "Änderung oder Behördenverwendung": "Unverändert, bestimmungsgemäß",
    Prüfdatum: "Vor dem 2. August 2030",
  },
  "no",
);
expect(
  legacy,
  {
    "Änderung oder Behördenverwendung": "Unverändert, bestimmungsgemäß",
    Prüfdatum: "Ab dem 2. August 2030",
  },
  "yes",
);
for (const [item, date] of [
  ["Komponente eines IT-Großsystems", "31. Dezember 2030"],
  ["Früheres KI-Modell", "2. August 2027"],
  ["Früheres System für synthetische", "2. Dezember 2026"],
]) {
  expect(legacy, { Bestandsfall: item, Prüfdatum: "Vor dem " + date }, "no");
  expect(legacy, { Bestandsfall: item, Prüfdatum: "Ab dem " + date }, "yes");
}
const others = find("Geltungsbeginn weiterer");
for (const [subject, date] of [
  ["Ursprüngliche Kapitel", "2. Februar 2025"],
  ["Neue Verbote", "2. Dezember 2026"],
  ["Kapitel III Abschnitt 4", "2. August 2025"],
  ["Art. 102 bis 110", "27. Juli 2026"],
  ["Sonstige Transparenzpflicht", "2. August 2026"],
  ["Art. 50 Abs. 2", "2. Dezember 2026"],
]) {
  expect(
    others,
    { "Gegenstand der Regel": subject, Prüfdatum: "Vor dem " + date },
    "no",
  );
  expect(
    others,
    { "Gegenstand der Regel": subject, Prüfdatum: "Ab dem " + date },
    "yes",
  );
}
expect(
  others,
  {
    "Gegenstand der Regel": "Kapitel V",
    "Zeitpunkt des Inverkehrbringens": "Vor dem 2. August 2025",
    Prüfdatum: "Ab dem 2. August 2027",
  },
  "yes",
);
expect(
  others,
  {
    "Gegenstand der Regel": "Art. 50 Abs. 2",
    "Inverkehrbringen des Systems": "Ab dem 2. August 2026",
    Prüfdatum: "Ab dem 2. August 2026",
  },
  "yes",
);
const enacted = M.lookup("KI-VO", "113").text.replace(/\s+/g, " ");
assert.match(enacted, /2\. Dezember 2027/);
assert.match(enacted, /2\. August 2028/);
assert.match(enacted, /6 Absatz 5/);
console.log(
  "KI-Verordnung: sieben Fachpfade, Anhang I/III, Asyl, Stichtage und Bestandsfälle geprüft.",
);
