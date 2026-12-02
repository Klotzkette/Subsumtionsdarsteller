import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (file === "klick.js") break;
  vm.runInContext(read(file), app, { filename: file });
}
const M = app.KlickModell;
const catalogue = app.SCHUTZNORMEN;
assert.ok(Array.isArray(catalogue) && catalogue.length, "Belegkatalog über die Anwendung laden");
const schemas = M.paths("BGB", "823").filter((s) => s.title.startsWith("Schutzgesetz auswählen"));
assert.equal(schemas.length, 1);
const [schema] = schemas;
assert.equal(schema.relationsprofil, "zivil");
assert.equal(schema.ergaenzung, true);
const [picker] = schema.checks;
assert.equal(picker.branches.length, catalogue.length);
// A judgment may be reversed while the provision, or another version of it,
// remains in force. The version controls the link to the local statute.
const citationFixture = {
  window: {
    BGB_NORMS: [{ id: "823" }],
    SCHUTZNORMEN: [
      { id: "urteil", law: "BGB", norm: "§ 823 BGB", status: "offen", grenze: "Das Urteil wurde aufgehoben." },
      { id: "norm", law: "BGB", norm: "§ 823 BGB", status: "offen", fassung: "aufgehoben" },
    ],
  },
};
vm.runInNewContext(read("data/schutzpruefung.js"), citationFixture);
const [references] = citationFixture.window.KLICK_PFADE.BGB["823"];
assert.equal(references.checks[0].branches[0].normVerweis, "BGB:823");
assert.equal(references.checks[0].branches[1].normVerweis, undefined);
assert.equal(new Set(picker.branches.map((b) => b.label)).size, catalogue.length, "Auswahleinträge müssen unterscheidbar sein");
for (const [key, label] of [["anerkannt", "anerkannt"], ["verneint", "gerichtlich abgegrenzt"], ["offen", "ungeklärt"]]) {
  const count = catalogue.filter((entry) => entry.status === key).length;
  assert.ok(picker.katalogInfo.includes(count + " " + label));
}
const decisions = catalogue.filter((entry) => entry.gericht && entry.az).length;
assert.ok(picker.katalogInfo.includes("Für " + decisions + " Fallgruppen"));

const status = (answers, rules = schema) => M.groupStatus(rules.checks, "p", answers);
assert.equal(status({}), "unknown");
assert.equal(status({ "p0-choice": "nicht-im-katalog" }), "unknown");
const ids = new Set();
const confirmed = [];
for (const entry of catalogue) {
  const hasDecision = !!(entry.gericht && entry.az);
  const fields = ["norm", "law", "bereich", "schutz", "grenze", "url"];
  if (hasDecision || ["anerkannt", "verneint"].includes(entry.status))
    fields.push("gericht", "datum", "az", "fundstelle");
  for (const field of fields)
    assert.ok(typeof entry[field] === "string" && entry[field].trim(), entry.id + " / " + field);
  assert.match(entry.id, /^[a-zA-Z0-9-]+$/);
  assert.ok(!ids.has(entry.id), "Doppelte Schutzgesetz-ID: " + entry.id);
  ids.add(entry.id);
  assert.equal(new URL(entry.url).protocol, "https:");
  const answers = { "p0-choice": entry.id };
  const selected = M.chosenBranch(picker, "p0", answers);
  assert.ok(selected, "Gespeicherte Norm-ID auflösen: " + entry.id);
  const { branch, prefix } = selected;
  assert.equal(branch.id, entry.id);
  assert.equal(branch.group, entry.bereich);
  assert.ok(branch.label.includes(entry.norm));
  const detailedScope = branch.sourceNote || branch.note;
  assert.ok(detailedScope.includes(entry.schutz) && detailedScope.includes(entry.grenze));
  if (entry.falltext) {
    assert.ok(branch.note.includes(entry.falltext));
    assert.ok(entry.falltextEn && app.SPRACHE_EN[branch.note]?.includes(entry.falltextEn));
    assert.doesNotMatch(branch.note, /\b(?:BGH|OLG|BAG|Landgericht)\b/u);
    if (entry.status === "anerkannt")
      assert.ok(app.SPRACHE_EN[branch.checks[1].question]?.endsWith(entry.falltextEn));
  }
  assert.equal(branch.source[1], entry.url);
  if (hasDecision) {
    for (const field of ["gericht", "datum", "az", "fundstelle"])
      assert.ok(branch.source[0].includes(field === "datum" ? entry.datum.split("-").reverse().join(".") : entry[field]));
  } else {
    assert.ok(branch.source[0].startsWith("Gesetzestext"));
  }
  assert.equal(status(answers), "unknown", entry.id + ": Auswahl allein genügt nicht");

  switch (entry.status) {
    case "anerkannt": {
      const keys = branch.checks.map((node, i) => {
        assert.ok(node.question && node.label, entry.id);
        for (const ref of [node.ref, ...(node.refs || [])].filter(Boolean))
          assert.ok(M.lookup(...ref.split(":")), ref);
        return prefix + i;
      });
      assert.ok(keys.length >= 7);
      const offense = branch.checks.find((node) => node.label === "Objektiver Normverstoß");
      if (entry.norm === "§ 263 Abs. 1 StGB")
        assert.equal(offense.ref, "StGB:263", "Verweis auf den Betrugstatbestand");
      if (entry.historisch || /\ba\.\s*F\./i.test(entry.norm))
        assert.equal(offense.ref, undefined);
      if (offense.ref) assert.ok(offense.ref.startsWith(entry.law + ":"));
      for (const key of keys) answers[key] = "yes";
      assert.equal(status(answers), "yes", entry.id);
      assert.ok(M.conclusionFor(schema, answers).includes(entry.norm));
      for (const key of keys) {
        assert.equal(status({ ...answers, [key]: "no" }), "no", entry.id + " / " + key);
        assert.equal(status({ ...answers, [key]: "unknown" }), "unknown");
        assert.equal(status({ ...answers, [key]: "disputed" }), "disputed");
      }
      assert.ok(M.conclusionFor(schema, { ...answers, [keys[0]]: "no" }, "no").includes(entry.norm));
      confirmed.push({ id: entry.id, answers, prefix });
      break;
    }
    case "verneint": {
      const sameCase = { ...answers, [prefix + "0-choice"]: 0 };
      assert.equal(status(sameCase), "no", entry.id);
      assert.ok(M.conclusionFor(schema, sameCase, "no").includes(entry.falltext || entry.grenze));
      const distinctCase = { ...answers, [prefix + "0-choice"]: 1 };
      assert.equal(status(distinctCase), "unknown", "Abweichende Fallgruppe: " + entry.id);
      break;
    }
    case "offen":
    case "eigenstaendig":
      assert.equal(branch.outcome, "unknown");
      assert.equal(status({ ...answers, [prefix + "0"]: "yes" }), "unknown");
      break;
    default:
      assert.fail("Unbekannter Schutzgesetzstatus: " + entry.status);
  }
}

assert.ok(confirmed.length >= 2, "Mehrere Anspruchsgrundlagen für den Wechseltest");
const [first, second] = confirmed;
assert.notEqual(first.prefix, second.prefix);
assert.equal(status({ ...first.answers, "p0-choice": second.id }), "unknown");
const reordered = { ...schema, checks: [{ ...picker, branches: [...picker.branches].reverse() }] };
assert.equal(status(first.answers, reordered), "yes", "Umsortieren muss Altfälle erhalten");
assert.equal(M.chosenBranch(reordered.checks[0], "p0", first.answers).prefix, first.prefix);
console.log(catalogue.length + " Schutzgesetz-Fallgruppen mit Beleg, Rechtsstand und getrennten Antworten geprüft.");
