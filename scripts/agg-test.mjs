// Test material prerequisites and deadlines against the decision model used by the browser.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const app = vm.createContext({});
app.window = app;
for (const file of [
  "data/norms.js",
  "data/gesetze.js",
  "generic.js",
  "regelpruefung.js",
  "data/streitfragen.js",
  "data/agg.js",
  "klick-modell.js",
]) {
  vm.runInContext(readFileSync(new URL(file, root), "utf8"), app, {
    filename: file,
  });
}
const M = app.KlickModell;
const entries = app.GRUNDLAGEN_AGG.flatMap((group) => group.items);
assert.equal(entries.length, 12);
const byTitle = new Map();
for (const entry of entries) {
  assert.ok(M.lookup(entry.law, entry.id), entry.basis);
  const matches = M.paths(entry.law, entry.id).filter(
    (s) => s.title === entry.path,
  );
  assert.equal(matches.length, 1, entry.path);
  const schema = matches[0];
  assert.ok(
    schema.obersatz &&
      schema.conclusion &&
      schema.checks.length &&
      schema.sources.length,
  );
  assert.equal(entry.label, entry.path);
  assert.equal(entry.claim, ["15", "21"].includes(entry.id));
  assert.equal(byTitle.has(entry.label), false);
  const expectedProfile = {
    7: "materiell",
    19: "materiell",
    13: "materiell",
    14: "materiell",
    15: "agg-arbeit",
    21: "agg-zivil",
    22: "prozessfrage",
    "61b": "prozessfrage",
  };
  assert.equal(schema.relationsprofil, expectedProfile[entry.id]);
  byTitle.set(entry.label, schema);
  const verify = (node) => {
    for (const ref of [node.ref, ...(node.refs || [])].filter(Boolean)) {
      const [law, id] = ref.split(":");
      assert.ok(M.lookup(law, id), ref);
      if (entry.id !== "22")
        assert.notEqual(ref, "AGG:22", "Beweislast bleibt optional");
    }
    (node.branches || []).forEach((b) => (b.checks || []).forEach(verify));
  };
  schema.checks.forEach(verify);
}
const get = (start) => {
  const matches = [...byTitle].filter(([title]) => title.startsWith(start));
  assert.equal(matches.length, 1, start);
  return matches[0][1];
};
const result = (schema, answers) => M.groupStatus(schema.checks, "p", answers);
function checkState(schema, selections = {}) {
  const answers = {};
  const visit = (node, key) => {
    if (!node.branches) {
      answers[key] = selections[node.label] ?? "yes";
      return;
    }
    const pick = selections[node.label];
    if (pick === null) return;
    const i =
      pick === undefined ? 0 : node.branches.findIndex((b) => b.label === pick);
    assert.notEqual(i, -1, node.label + " / " + pick);
    answers[key + "-choice"] = i;
    (node.branches[i].checks || []).forEach((child, n) =>
      visit(child, key + ".b" + i + "." + n),
    );
  };
  schema.checks.forEach((node, index) => visit(node, "p" + index));
  return answers;
}
function expect(schema, selections, expected) {
  assert.equal(
    result(schema, checkState(schema, selections)),
    expected,
    schema.title + " " + JSON.stringify(selections),
  );
}
for (const schema of byTitle.values()) {
  assert.equal(result(schema, {}), "unknown");
  expect(schema, {}, "yes");
}

const complaint = get("Beschwerde");
assert.deepEqual(
  Array.from(complaint.checks, (x) => x.label),
  ["Beschäftigte Person", "Empfundene Benachteiligung"],
);
expect(complaint, { "Empfundene Benachteiligung": "no" }, "no");
const stopWork = get("Arbeit zum");
expect(stopWork, { "Art des Übergriffs": "Andere Benachteiligung" }, "no");
expect(
  stopWork,
  {
    "Art des Übergriffs": "Sexuelle Belästigung",
    "Reaktion des Arbeitgebers": "Offensichtlich ungeeignete Maßnahme",
  },
  "yes",
);
expect(
  stopWork,
  {
    "Reaktion des Arbeitgebers":
      "Geeignete oder nicht offensichtlich ungeeignete Maßnahme",
  },
  "no",
);
expect(stopWork, { "Zum Schutz erforderlich": "unknown" }, "unknown");

const laborDamage = get("Schadensersatz wegen Benachteiligung im Arbeits");
const laborComp = get("Entschädigung wegen Benachteiligung im Arbeits");
expect(laborDamage, { Vertretenmüssen: "no" }, "no");
expect(
  laborDamage,
  {
    "Geltendmachung beim Arbeitgeber": "Abweichende tarifliche Frist",
    "Tarifregel gewahrt": "no",
  },
  "no",
);
assert.equal(
  laborDamage.checks.some((q) => q.label === "Klagefrist der Entschädigung"),
  false,
);
expect(
  laborComp,
  {
    "Klagefrist der Entschädigung":
      "Dreimonatsfrist ohne rechtzeitige Klage abgelaufen",
  },
  "no",
);
expect(
  laborComp,
  {
    "Geltendmachung beim Arbeitgeber": "Bewerbung oder beruflicher Aufstieg",
    "Zwei Monate ab Ablehnung und Kenntnis": "unknown",
  },
  "unknown",
);
expect(
  laborComp,
  {
    "Zulässige unterschiedliche Behandlung": "Altersunterschied",
    "Altersgrenze ungerechtfertigt": "no",
  },
  "no",
);
expect(
  laborComp,
  {
    "Form der Benachteiligung": "Scheinbar neutrales Kriterium",
    "Regel sachlich ungerechtfertigt": "no",
  },
  "no",
);
expect(
  laborComp,
  {
    "Kollektivrechtliche Vereinbarung":
      "Anwendung einer kollektivrechtlichen Vereinbarung",
    "Vorsatz oder grobe Fahrlässigkeit": "no",
  },
  "no",
);
assert.match(
  M.conclusionFor(laborComp, checkState(laborComp)),
  /höchstens drei Monatsgehältern/,
);
assert.match(
  M.conclusionFor(
    laborComp,
    checkState(laborComp, {
      "Höchstbetrag bei Nichteinstellung":
        "Anspruchsgrund prüfen, Auswahlverlauf offen",
    }),
  ),
  /dem Grunde nach.*offen/,
);
assert.equal(
  laborComp.checks.some((q) => q.label === "Vertretenmüssen"),
  false,
);

const removal = get("Beseitigung");
const injunction = get("Unterlassung");
const civilDamage = get("Schadensersatz wegen Benachteiligung im Zivil");
const civilComp = get("Entschädigung wegen Benachteiligung im Zivil");
expect(removal, { "Fortdauernde Beeinträchtigung": "no" }, "no");
expect(injunction, { "Weitere Beeinträchtigung zu besorgen": "no" }, "no");
expect(
  removal,
  {
    "Ausnahme oder besondere Fördermaßnahme":
      "Familien- oder erbrechtliches Schuldverhältnis",
  },
  "no",
);
expect(
  civilComp,
  {
    "Grund und Anwendungsbereich":
      "Nur Weltanschauung oder anderer von § 19 nicht erfasster Grund",
  },
  "no",
);
expect(
  civilComp,
  {
    "Grund und Anwendungsbereich":
      "Geschlecht, Religion, Behinderung, Alter oder sexuelle Identität",
    "Geschäft nach § 19 Abs. 1": "Sonstiges individuelles Geschäft",
  },
  "no",
);
const insurance = {
  "Grund und Anwendungsbereich":
    "Geschlecht, Religion, Behinderung, Alter oder sexuelle Identität",
  "Geschäft nach § 19 Abs. 1": "Privatrechtliche Versicherung",
  Versicherungsbedingungen:
    "Religion, Behinderung, Alter oder sexuelle Identität",
  "Unzulässige Kalkulation": "no",
};
expect(civilComp, insurance, "no");
expect(
  civilComp,
  {
    ...insurance,
    Versicherungsbedingungen:
      "Kosten für Schwangerschaft oder Mutterschaft verändern Prämie oder Leistung",
  },
  "yes",
);
expect(civilDamage, { "Vermögensschaden durch den Verstoß": "no" }, "no");
expect(
  civilDamage,
  {
    Vertretenmüssen:
      "Gegenseite hat den Verstoß nach § 21 Abs. 2 Satz 2 nicht zu vertreten",
  },
  "no",
);
expect(
  civilComp,
  {
    Vertretenmüssen: "Kein Vertretenmüssen · Entschädigung streitig",
    "Rechtliche Beurteilung": "Streitfrage offenlassen",
  },
  "unknown",
);
expect(
  civilComp,
  {
    Vertretenmüssen: "Kein Vertretenmüssen · Entschädigung streitig",
    "Rechtliche Beurteilung":
      "Entschädigung ist in diesem Fall verschuldensunabhängig",
  },
  "yes",
);
expect(
  removal,
  {
    Zweimonatsfrist: "Erst nach Fristablauf",
    "Unverschuldete Verhinderung": "yes",
  },
  "yes",
);
expect(
  removal,
  {
    Zweimonatsfrist: "Erst nach Fristablauf",
    "Unverschuldete Verhinderung": "no",
  },
  "no",
);

const deadline = get("Klagefrist");
assert.equal(deadline.ergaenzung, true);
assert.ok(M.paths("ArbGG", "61b").indexOf(deadline) > 0);
expect(deadline, { "Entschädigung aus § 15 Abs. 2": "no" }, "no");
expect(deadline, { "Rechtzeitige Klage": "unknown" }, "unknown");
expect(get("Indizien"), { Vermutungswirkung: "no" }, "no");
const workRule = get("Benachteiligungsverbot im Arbeits");
expect(
  workRule,
  { "Form der Benachteiligung": "Keine dieser Benachteiligungsformen" },
  "no",
);
expect(workRule, { "Zulässige unterschiedliche Behandlung": null }, "unknown");
const civilRule = get("Benachteiligungsverbot im Zivil");
expect(
  civilRule,
  { "Geschäft nach § 19 Abs. 1 oder 2": "Keines dieser Geschäfte" },
  "no",
);
expect(
  civilRule,
  {
    "Geschäft nach § 19 Abs. 1 oder 2":
      "Öffentlich angebotene Güter oder Dienstleistungen einschließlich Wohnraum",
    "Öffentliches Angebot": "unknown",
  },
  "unknown",
);
assert.equal(
  civilRule.checks.some((n) => n.label === "Zweimonatsfrist"),
  false,
);
console.log(
  "AGG: 12 Fachpfade, Normverweise, Anspruchsvoraussetzungen, Ausnahmen und Fristen geprüft.",
);
