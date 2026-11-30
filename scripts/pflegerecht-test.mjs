// Exercise the same case evaluation and path registry as the click-through UI.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (name) => readFileSync(new URL(name, root), "utf8");
const env = vm.createContext({});
env.window = env;
for (const match of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (match[1] !== "klick.js")
    vm.runInContext(read(match[1]), env, { filename: match[1] });
}
const model = env.KlickModell;
function find(law, id, title) {
  const path = model.paths(law, id).find((path) => path.title === title);
  assert.ok(path, law + " " + id + " · " + title);
  return path;
}
const grade = find("SGB XI", "15", "Pflegegrad anhand des Gutachtens prüfen");
const evaluate = (schema, answers) =>
  model.groupStatus(schema.checks, "p", answers);
const adult = { p0: "yes", "p1-choice": 0, "p1.b0.0": "yes", "p1.b0.1": "yes" };
const child = { p0: "yes", "p1-choice": 1, "p1.b1.0": "yes" };
assert.equal(evaluate(grade, {}), "unknown");
assert.equal(evaluate(grade, adult), "unknown");
for (const [range, expected] of [
  "no",
  "yes",
  "yes",
  "yes",
  "yes",
  "yes",
].entries()) {
  assert.equal(
    evaluate(grade, { ...adult, "p1.b0.2-choice": range }),
    expected,
  );
}
assert.match(
  grade.checks[1].branches[0].checks[2].branches[1].label,
  /12,5.*unter 27.*Pflegegrad 1/,
);
assert.match(
  grade.checks[1].branches[1].checks[1].branches[1].label,
  /12,5.*unter 27.*Pflegegrad 2/,
);
assert.match(
  grade.checks[1].branches[1].checks[1].branches[4].label,
  /70 bis 100.*Pflegegrad 5/,
);
assert.equal(evaluate(grade, { ...child, "p1.b1.1-choice": 0 }), "no");
assert.equal(evaluate(grade, { ...child, "p1.b1.1-choice": 4 }), "yes");
assert.equal(
  evaluate(grade, { ...child, "p1.b1.1-choice": 4, "p1.b1.0": "disputed" }),
  "disputed",
);
assert.equal(
  evaluate(grade, {
    p0: "yes",
    "p1-choice": 2,
    "p1.b2.0": "yes",
    "p1.b2.1": "yes",
  }),
  "yes",
);

const careNeed = find("SGB XI", "14", "Pflegebedürftigkeit feststellen");
const terminalNeed = {
  p0: "yes",
  "p1.3": "yes",
  "p2-choice": 1,
  "p2.b1.0": "yes",
  p3: "yes",
};
assert.equal(evaluate(careNeed, terminalNeed), "yes");
assert.equal(
  evaluate(careNeed, { ...terminalNeed, "p2.b1.0": "unknown" }),
  "unknown",
);

const careMoney = find(
  "SGB XI",
  "37",
  "Pflegegeld bei selbst beschaffter Pflege",
);
assert.equal(evaluate(careMoney, { p1: "no" }), "no");
const relief = find("SGB XI", "45b", "Entlastungsbetrag für Aufwendungen");
assert.equal(
  evaluate(relief, {
    p0: "yes",
    p1: "yes",
    "p2.3": "yes",
    p3: "yes",
    p4: "yes",
  }),
  "yes",
);
assert.equal(
  evaluate(relief, {
    p0: "yes",
    p1: "yes",
    "p2.3": "yes",
    p3: "yes",
    p4: "unknown",
  }),
  "unknown",
);
const respite = find(
  "SGB XI",
  "39",
  "Verhinderungspflege bei Ausfall der Pflegeperson",
);
const respiteAnswers = {
  p0: "yes",
  p1: "yes",
  p2: "yes",
  p3: "yes",
  "p4-choice": 0,
  "p4.b0.0": "yes",
  p5: "yes",
  p6: "yes",
};
assert.equal(evaluate(respite, respiteAnswers), "yes");
assert.equal(evaluate(respite, { ...respiteAnswers, p6: "no" }), "no");
assert.equal(
  evaluate(respite, { ...respiteAnswers, "p4-choice": 1 }),
  "unknown",
);
assert.equal(
  find("SGB XI", "23", "Private Pflegepflichtversicherung").relationsprofil,
  "pflege-privat",
);
assert.equal(
  find("SGG", "84", "Widerspruch gegen den Pflegekassenbescheid")
    .relationsprofil,
  "pflege-widerspruch",
);
assert.equal(
  find("BGB", "1814", "Betreuung bei Pflegebedarf prüfen").ergaenzung,
  true,
);
assert.equal(
  evaluate(find("PflegeZG", "3", "Pflegezeit für nahe Angehörige"), {
    p1: "no",
  }),
  "no",
);
assert.equal(
  evaluate(find("FPfZG", "2", "Familienpflegezeit bei Teilzeitarbeit"), {
    p3: "no",
  }),
  "no",
);
assert.equal(
  evaluate(find("PflBG", "4", "Vorbehaltene Aufgaben der Pflegefachperson"), {
    "p0.1": "yes",
    p1: "no",
  }),
  "no",
);
console.log(
  "Pflegerecht geprüft: reguläre und frühkindliche Einstufung, besondere Bedarfslage, Ersatzpflege, Entlastung, Pflichtversicherung, Angehörigenpflege und Berufsberechtigung.",
);
