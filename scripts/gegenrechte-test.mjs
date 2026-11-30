import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const run = vm.createContext({});
run.window = run;
for (const file of [
  "data/defenses.js",
  "data/schemas.js",
  "data/weg.js",
  "data/agg.js",
  "fallrelation.js",
  "relation-modell.js",
])
  vm.runInContext(
    await readFile(new URL("../" + file, import.meta.url), "utf8"),
    run,
    { filename: file },
  );
const defenses = run.gegenrechteFuer;
const special = new Set(["986", "1004", "818", "676b", "zahl387"]);
const check = (law, id, schema, ...expected) => {
  const offered = Array.from(defenses(law, id, schema), (d) => d.id);
  assert.deepEqual(
    offered.filter((item) => special.has(item)).sort(),
    expected.sort(),
    law + " " + id,
  );
  for (const general of ["362", "214", "320", "273"])
    assert.ok(offered.includes(general), general);
};
const purchase = run.BGB_SCHEMAS["433"][0];
check("BGB", "433", purchase);
check("BGB", "985", undefined, "986");
check("BGB", "1007", {}, "986");
check("BGB", "1004", {}, "1004");
check("BGB", "1027", {}, "1004");
check("BGB", "812", run.BGB_SCHEMAS["812"][0], "818");
check("BGB", "818", {}, "818");
check("BGB", "531", { title: "Widerruf erklären" });
check("BGB", "531", { title: "Rückgewähr nach Widerruf" }, "818");
check("BGB", "655", { title: "Herausgabe des Ausweises" });
check(
  "BGB",
  "823",
  {
    title: "Beseitigung oder Unterlassung",
    obersatz: "Unterlassung aus §§ 823 Abs. 1, 1004 BGB analog.",
  },
  "1004",
);
check("BGB", "823", {
  title: "Schadensersatz wegen Eigentumsverletzung",
  checks: [{ ref: "1004" }],
});
check("BGB", "1227", { title: "Herausgabe des Pfandgegenstands" }, "986");
check(
  "BGB",
  "1227",
  { title: "Unterlassung der Störung des Pfandrechts" },
  "1004",
);
check("BGB", "951", { title: "Vergütung für Rechtsverlust" }, "818");
for (const id of ["675c", "675u", "675z", "676", "676b", "676c"])
  check("BGB", id, {}, "676b", "zahl387");
for (const id of ["675", "675a", "675b", "676d"]) check("BGB", id, {});
check("HGB", "812", {});
check("StPO", "986", { title: "Herausgabe aus § 985 StPO" });
for (const group of [...run.GRUNDLAGEN_WEG, ...run.GRUNDLAGEN_AGG]) {
  for (const item of group.items) {
    const schema = run.KLICK_PFADE[item.law][item.id].find((s) => s.title === item.path);
    assert.ok(schema, item.path);
    assert.equal(run.Fallrelation.isClaim(schema, item.law, item.id), item.claim, item.path);
    const offered = Array.from(defenses(item.law, item.id, schema), (d) => d.id);
    if (item.law === "WEG" || item.law === "AGG") {
      for (const inappropriate of ["142", "275", "323", "320", "986", "818"])
        assert.ok(!offered.includes(inappropriate), item.path);
      if (!item.claim || (item.law === "AGG" && /^Unterlassung/.test(item.path)))
        assert.deepEqual(offered, [], item.path);
      if ((item.law === "WEG" && item.id === "28") || (item.law === "AGG" && item.id === "15"))
        assert.ok(offered.includes("362") && offered.includes("214"), item.path);
    }
  }
}

const saved = {
  counter: "yes",
  defenses: ["986"],
  relation: {
    facts: {
      p0: { kind: "fact", allegation: "yes", reply: "admit" },
      "d986-0": { kind: "fact", allegation: "yes", reply: "admit" },
      "d986-1": { kind: "fact", allegation: "yes", reply: "admit" },
    },
    extents: { 986: "full" },
  },
  answers: {},
};
const original = JSON.stringify(saved);
const options = {
  schema: { title: "Kaufpreis", checks: [{ label: "Kaufvertrag" }] },
  state: saved,
  defenses: defenses("BGB", "433", purchase),
  profile: "civil",
  civilClaim: true,
};
const result = run.RelationModell.evaluate(options);
assert.equal(result.defenses.length, 0);
assert.equal(result.stations.finding.status, "unknown");
assert.equal(JSON.stringify(saved), original);
// Eine bewusste Änderung der Verfahrenslage macht alte Beweisnotizen weder
// zu einem Gegenrecht im neuen Verfahren noch beseitigt sie deren Speicherung.
const changed = run.RelationModell.evaluate({
  ...options,
  state: { ...saved, counter: "none" },
});
assert.equal(changed.stations.finding.status, "yes");
check("BGB", "985", { title: "Herausgabeklage" }, "986");
assert.equal(JSON.stringify(saved), original);
console.log(
  "Gegenrechte nach Anspruchsgrundlage, Zahlungsdiensterecht und gespeicherte Altzuordnungen geprüft.",
);
