import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const env = vm.createContext({});
env.window = env;
vm.runInContext(
  readFileSync(new URL("../pflegegrad.js", import.meta.url), "utf8"),
  env,
);
const { evaluate } = env.PflegegradHilfe;
const levels = [
  [0, 2.5, 5, 7.5, 10],
  [0, 3.75, 7.5, 11.25, 15],
  [0, 3.75, 7.5, 11.25, 15],
  [0, 10, 20, 30, 40],
  [0, 5, 10, 15, 20],
  [0, 3.75, 7.5, 11.25, 15],
];
// The independent oracle uses integer quarter-points and counts threshold crossings.
const thresholds = [50, 108, 190, 280, 360];
let count = 0;
function checkModules(chosen) {
  if (chosen.length < levels.length) {
    for (const level of levels[chosen.length]) checkModules([...chosen, level]);
    return;
  }
  const [mobility, cognition, behavior, care, therapy, daily] = chosen;
  const expected =
    (mobility + Math.max(cognition, behavior) + care + therapy + daily) * 4;
  const state = Object.fromEntries(
    chosen.map((v, i) => ["m" + (i + 1), String(v)]),
  );
  const result = evaluate({ ...state, age: "older", special: "none" });
  assert.equal(result.total * 4, expected);
  assert.equal(
    result.grade,
    thresholds.filter((limit) => expected >= limit).length,
  );
  count++;
}
checkModules([]);
const baseline = {
  age: "older",
  special: "none",
  m1: "0",
  m2: "0",
  m3: "0",
  m4: "0",
  m5: "0",
  m6: "0",
};
assert.equal(evaluate(baseline).grade, 0);
for (const invalid of [
  null,
  undefined,
  "",
  " ",
  false,
  "0x0",
  "5 Punkte",
  "12",
  Infinity,
]) {
  assert.equal(evaluate({ ...baseline, m1: invalid }).grade, null);
}
assert.equal(evaluate({ ...baseline, m2: "", m3: "15" }).total, 15);
assert.equal(evaluate({ ...baseline, m2: "", m3: "11.25" }).total, null);
assert.equal(
  evaluate({ ...baseline, m2: "3.75", m3: "11.25" }).combined,
  11.25,
);
const openSpecial = evaluate({ ...baseline, m1: "10", m4: "20", special: "" });
assert.equal(openSpecial.total, 30);
assert.equal(openSpecial.regularGrade, 2);
assert.equal(openSpecial.grade, null);
assert.equal(
  evaluate({ ...baseline, age: "unknown", special: "assigned" }).grade,
  null,
);
assert.equal(evaluate({ age: "older", special: "assigned" }).grade, 5);
assert.equal(evaluate({ age: "older", special: "assigned" }).total, null);
assert.equal(
  evaluate({ age: "older", m1: 10, m2: 15, m3: 15, m4: 40, m5: 20, m6: 15 })
    .grade,
  5,
);
for (const [total, grade] of [
  [0, 0],
  [11.25, 0],
  [12.5, 2],
  [26.25, 2],
  [27.5, 3],
  [47.5, 4],
  [65, 4],
]) {
  const result = evaluate({
    ...baseline,
    age: "infant",
    infantTotal: String(total),
  });
  assert.equal(result.grade, grade, "Kind mit " + total + " Punkten");
  assert.equal(result.total, total);
  assert.equal(result.combined, null);
}
assert.equal(
  evaluate({ ...baseline, age: "infant", infantTotal: "other" }).reason,
  "review",
);
assert.equal(
  evaluate({ ...baseline, age: "infant", infantTotal: 100 }).grade,
  null,
);
assert.equal(evaluate({ age: "infant", infantTotal: "65" }).regularGrade, 4);
assert.equal(evaluate({ age: "infant", special: "assigned" }).grade, 5);
console.log(
  count +
    " Kombinationen der gewichteten Modulwerte sowie Kindergutachten, offene und besondere Einstufungen geprüft.",
);
