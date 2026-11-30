import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const c = vm.createContext({});
c.window = c;
for (const file of [
  "data/norms.js", "data/gesetze.js", "data/ki-gesetz.js", "generic.js", "regelpruefung.js",
  "data/streitfragen.js", "data/ergaenzung-normalfaelle.js", "data/fachliche-vertiefung.js", "klick-modell.js", "grundlagen.js",
]) vm.runInContext(read(file), c, { filename: file });
const M = c.KlickModell;
assert.match(read("index.html"), /<script src="data\/fachliche-vertiefung\.js"><\/script>/);
assert.match(M.lookup("KI-VO", "51").text, /mehr als 10²⁵/);
assert.match(M.lookup("KI-VO", "113").text, /2\. Dezember 2027/);
assert.match(M.lookup("KI-VO", "113").text, /2\. August 2028/);
const bylaw = { StGB: "straf", StaRUG: "wirtschaft", InsO: "wirtschaft", "KI-VO": "ki" };
const groups = [
  "Körperverletzung mit Todesfolge · Sonderfälle",
  "Eigenverwaltung · Schutzschirm und Aufhebung",
  "Restrukturierung · Mehrheiten, Beauftragter und Moderation",
  "KI-Verordnung · Pflichten nach Rolle und Einsatz",
];
const cases = new Map();
for (const law of Object.keys(bylaw)) {
  for (const g of c.GrundlagenWahl.list(bylaw[law]).filter((g) => groups.includes(g.label))) {
    for (const item of g.items.filter((e) => e.law === law)) {
      const schema = M.paths(item.law, item.id)[item.variant];
      assert.equal(schema.title, item.path);
      assert.equal(item.claim, false, item.path);
      assert.ok(!cases.has(schema.title), schema.title);
      cases.set(schema.title, schema);
      assert.equal(M.groupStatus(schema.checks, "p", {}), "unknown", schema.title);
      const visit = (node) => {
        if (node.ref) {
          const [code, number] = node.ref.split(":");
          assert.ok(M.lookup(code, number)?.text, node.ref);
        }
        if (node.rechtsprechung) {
          for (const field of ["gericht", "datum", "az", "fundstelle", "url"]) assert.ok(node.rechtsprechung[field]);
        }
        if (node.branches) {
          assert.equal(new Set(node.branches.map((b) => b.label)).size, node.branches.length);
          node.branches.forEach((b) => { assert.ok(b.outcome || b.checks?.length); (b.checks || []).forEach(visit); });
        } else if (node.all || node.any) (node.all || node.any).forEach(visit);
        else assert.ok(node.ref && node.label && node.question);
      };
      schema.checks.forEach(visit);
    }
  }
}

function assess(prefix, choices = {}, leaves = {}) {
  const found = [...cases.values()].filter((s) => s.title.startsWith(prefix));
  assert.equal(found.length, 1, prefix);
  const [schema] = found;
  const answers = {};
  function walk(node, key) {
    if (node.branches) {
      const selection = choices[node.label];
      const i = selection === undefined ? 0 : node.branches.findIndex((b) => b.label.startsWith(selection));
      assert.ok(i !== -1, node.label + " / " + selection);
      answers[key + "-choice"] = i;
      (node.branches[i].checks || []).forEach((child, j) => walk(child, key + ".b" + i + "." + j));
    } else if (node.any || node.all) {
      (node.any || node.all).forEach((child, j) => walk(child, key + "." + j));
    } else {
      answers[key] = leaves[node.label] ?? "yes";
    }
  }
  schema.checks.forEach((n, i) => walk(n, "p" + i));
  const status = M.groupStatus(schema.checks, "p", answers);
  return [status, M.conclusionFor(schema, answers, status)];
}
for (const title of cases.keys()) assert.equal(assess(title)[0], "yes", title);
assert.ok(cases.size >= 19);
assert.equal(assess("Erfolgsqualifizierter Versuch", {}, { "Ursache und spezifische Gefahr": "unknown" })[0], "unknown");
assert.equal(assess("Unterlassen des Garanten", {}, { "Rechtliche Einstandspflicht": "no" })[0], "no");
assert.equal(assess("Schutzschirm", {}, { "Noch zahlungsfähig": "no" })[0], "no");
assert.equal(assess("Eigenverwaltung im eröffneten", { Aufhebungsgrund: "Antrag eines einzelnen" }, { "Erheblicher Nachteil": "unknown" })[0], "unknown");
assert.equal(assess("Eigenverwaltung im eröffneten", { Aufhebungsgrund: "Antrag der Gläubigerversammlung" }, { Kopfmehrheit: "no" })[0], "no");
assert.equal(assess("Fehlende Gruppenzustimmung", {}, { "Kein gleichrangiger Gläubiger bessergestellt": "no", "Anteil der überstimmten Gruppe": "no" })[0], "no");
assert.equal(assess("Fehlende Gruppenzustimmung", {}, { "Kein gleichrangiger Gläubiger bessergestellt": "no", "Anteil der überstimmten Gruppe": "yes" })[0], "yes");
assert.equal(assess("Fakultativen", { Antragsteller: "Gläubiger gemeinsam" }, { Kostenübernahme: "no" })[0], "no");
assert.equal(assess("Sanierungsmoderation", { Rechtsform: "Nein" }, { Überschuldung: "no" })[0], "yes");
assert.equal(assess("Sanierungsmoderation", { Rechtsform: "Ja" }, { Überschuldung: "no" })[0], "no");
assert.equal(assess("Anbieterpflicht", { "Einstufung und Stichtag": "Produkt nur nach Anhang I Abschnitt B" })[0], "no");
assert.equal(assess("Betreiberpflicht", { "Neues System oder Bestand": "Sonstiges unverändertes" })[0], "no");
assert.equal(assess("Allzweck-KI-Modell", { "Einzelfalleinwand des Anbieters": "Begründeter Einwand" })[0], "unknown");
assert.equal(assess("Allzweck-KI-Modell", {}, { "Technische Bewertung": "no", Trainingsrechenaufwand: "no" })[0], "no");
assert.equal(assess("Pflichten des Anbieters", { "Gewählte Pflicht": "Technische Dokumentation" }, { "Dokumentationspflicht trotz Lizenz": "no" })[0], "no");
assert.equal(assess("Pflichten des Anbieters", { "Gewählte Pflicht": "Urheberrechtsstrategie" }, { "Dokumentationspflicht trotz Lizenz": "no" })[0], "yes");
assert.equal(assess("Zusätzliche Anbieterpflichten", { "Schwerwiegende Vorfälle": "Mindestens ein" }, { "Dokumentation und Mitteilung": "unknown" })[0], "unknown");
assert.match(assess("Transparenzpflicht", { "Rolle und Verwendung": "Betreiber veröffentlicht Text" })[1], /Text künstlich/);
assert.equal(assess("Transparenzpflicht", { "Rolle und Verwendung": "Betreiber veröffentlicht Text" }, { "Redaktionelle Ausnahme greift nicht": "no" })[0], "no");
assert.ok(M.paths("StGB", "250").find((s) => s.title.startsWith("Schwerer Raub ·")).sources.some((s) => s.label.includes("6 StR 347/25, Rn. 2")));
console.log(cases.size + " Vertiefungspfade mit Normverweisen, Fallgrenzen und offenem Ergebnis geprüft.");
