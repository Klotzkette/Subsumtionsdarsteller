// Rechtsfolgen der ausgewählten Migrationstatbestände über den regulären Klickmotor.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const run = vm.createContext({});
run.window = run;
const html = readFileSync(new URL("index.html", root), "utf8");
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  if (file === "klick.js") continue;
  vm.runInContext(readFileSync(new URL(file, root), "utf8"), run, {
    filename: file,
  });
}
const M = run.KlickModell;
const path = (law, id, title) => {
  const found = M.paths(law, id).find((s) => s.title === title);
  assert.ok(found, [law, id, title].join(" · "));
  return found;
};
const status = (schema, answers) => M.groupStatus(schema.checks, "p", answers);

// Bei einem Familiennachzug darf die offene Ehegattenfrage den geklärten
// Kindernachzug nicht blockieren. Der geänderte Zweig braucht eigene Tatsachen.
const family = path("AufenthG", "28", "Familiennachzug zu Deutschen");
const fk = family.checks.findIndex((n) => n.label === "Familienbeziehung");
const facts = Object.fromEntries(family.checks.map((_, i) => ["p" + i, "yes"]));
const familyKey = "p" + fk;
assert.equal(status(family, facts), "unknown");
facts[familyKey + "-choice"] = 1;
facts[familyKey + ".b1.0"] = "yes";
facts[familyKey + ".b1.1"] = "yes";
assert.equal(status(family, facts), "yes");
facts[familyKey + "-choice"] = 0;
assert.equal(status(family, facts), "unknown");
facts[familyKey + "-choice"] = 1;
facts[familyKey + ".b1.1"] = "no";
assert.equal(status(family, facts), "no");

// Beim vorübergehenden Schutz müssen Gruppe, Zeit und die seit August 2026
// geltende Sonderregel getrennt entschieden werden.
const temporary = path("AufenthG", "24", "Vorübergehender Schutz");
const keys = Object.fromEntries(
  temporary.checks.map((_, i) => ["p" + i, "yes"]),
);
const group = "p" + temporary.checks.findIndex((n) => n.branches);
keys[group + "-choice"] = 0;
keys[group + ".b0.0"] = "yes";
keys[group + ".b0.1"] = "yes";
assert.equal(status(temporary, keys), "unknown");
keys[group + ".b0.2.1"] = "yes";
assert.equal(status(temporary, keys), "yes");
assert.ok(temporary.sources.some((s) => s.url.includes("02026D1912-20260804")));

// Auch bei vollziehbarer Ausreisepflicht ist die richterliche Haftprüfung
// ohne einzelne Feststellungen zu Haftgrund, Verhältnismäßigkeit und Gehör offen.
const detention = path(
  "AufenthG",
  "62",
  "Richterliche Prüfung der Sicherungshaft",
);
const ground = "p" + detention.checks.findIndex((n) => n.label === "Haftgrund");
const hearing = "p" + detention.checks.findIndex((n) => n.ref === "FamFG:420");
const custody = Object.fromEntries(
  detention.checks.map((_, i) => ["p" + i, "yes"]),
);
assert.equal(status(detention, custody), "unknown");
custody[ground + ".1"] = "yes";
delete custody[hearing];
assert.equal(status(detention, custody), "unknown");
custody[hearing] = "no";
assert.equal(status(detention, custody), "no");

const card = path("AufenthG", "18g", "Blaue Karte EU");
assert.equal(status(card, {}), "unknown");
const nursing = path(
  "AufenthG",
  "16d",
  "Qualifizierungsmaßnahme zur Berufsanerkennung",
);
assert.ok(nursing.checks.some((n) => n.ref === "PflBG:40"));
assert.ok(M.lookup("PflBG", "40"));
assert.ok(M.lookup("FamFG", "417"));
assert.ok(M.lookup("FreizügG/EU", "1"));
assert.equal(M.scope("FreizügG/EU"), "public");
const citizenship = path("StAG", "10", "Einbürgerung auf Antrag");
assert.match(citizenship.conclusion, /Aushändigung/);

console.log(
  "Migrationsrecht über die regulären Prüfpfade geprüft. Familiennachzug, Schutzzeitraum, Sicherungshaft, Pflegeberuf und Einbürgerung unterscheiden ihre Voraussetzungen.",
);
