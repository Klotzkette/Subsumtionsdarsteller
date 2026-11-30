import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const context = { window: {} };
vm.runInNewContext(
  await readFile(
    new URL("../data/gerichtskosten-ordentlich.js", import.meta.url),
    "utf8",
  ),
  context,
);
const { courts, fields, calculate } = context.window.GerichtskostenOrdentlich;
const tested = new Set();

function check(court, stage, input, expected, kv) {
  const result = calculate({ court, stage, ...input });
  assert.equal(
    result.status,
    "calculated",
    JSON.stringify({ court, stage, input, result }),
  );
  assert.equal(
    result.amount,
    expected,
    JSON.stringify({ court, stage, input }),
  );
  assert.equal(result.fee, expected);
  assert.ok(result.kv.includes(kv || stage), result.kv);
  assert.match(result.sourceUrl, /^https:\/\/www\.gesetze-im-internet\.de\//);
  tested.add([court, input.familyType || "", stage].join("/"));
  return result;
}

// Stufengrenzen und Vergleichswerte der amtlichen Anlagen 2 GKG/FamGKG.
for (const [value, base] of [
  [500, 40],
  [500.01, 61],
  [2000, 103],
  [2000.01, 125.5],
  [5000, 170.5],
  [10000, 283],
  [25000, 435.5],
  [50000, 638],
  [200000, 2038],
  [500000, 4138],
  [500000.01, 4348],
  [1000000, 6238],
  [10000000, 44038],
]) {
  assert.equal(check("zivil", "1210", { value }, base * 3).base, base);
}
for (const [stage, fee] of Object.entries({
  1210: 511.5,
  1211: 170.5,
  1220: 682,
  1221: 170.5,
  1222: 341,
  1230: 852.5,
  1231: 170.5,
  1232: 511.5,
  1100: 85.25,
  1410: 255.75,
  1411: 170.5,
  1412: 511.5,
}))
  check("zivil", stage, { value: "5.000,00" }, fee);
check("zivil", "1100", { value: 1 }, 38);
assert.equal(
  calculate({ court: "zivil", stage: "1210", value: 31000000 }).amount,
  calculate({ court: "zivil", stage: "1210", value: 30000000 }).amount,
);

// Gegenüberstellung der regulären und ermäßigten FamGKG-Gebührensätze bei 5.000 €.
const familyRates = {
  ehe: {
    1110: 2,
    1111: 0.5,
    1120: 3,
    1121: 0.5,
    1122: 1,
    1130: 4,
    1131: 1,
    1132: 2,
  },
  streit: {
    1220: 3,
    1221: 1,
    1222: 4,
    1223: 1,
    1224: 2,
    1225: 5,
    1226: 1,
    1227: 3,
  },
  vereinfacht: { 1210: 0.5, 1211: 1, 1212: 0.5, 1213: 1.5, 1214: 0.5, 1215: 1 },
  kind: { 1310: 0.5, 1314: 1, 1315: 0.5, 1316: 1.5, 1317: 0.5, 1318: 1 },
};
for (const [familyType, stages] of Object.entries(familyRates)) {
  for (const [stage, rate] of Object.entries(stages))
    check("familie", stage, { familyType, value: 5000 }, 170.5 * rate);
}

for (const [penalty, amount] of Object.entries({
  3110: 169,
  3111: 338,
  3112: 507,
  3113: 676,
  3114: 845,
  3115: 1200,
}))
  check("straf", "urteil", { penalty }, amount, penalty);
for (const [stage, amount, ref] of [
  ["3118", 84.5],
  ["3118+3119", 169, "3119"],
  ["3120", 253.5],
  ["3121", 84.5],
  ["3130", 338],
  ["3131", 169],
  ["3121-frei", 0, "3121"],
  ["3131-frei", 0, "3131"],
  ["3116", 84],
  ["freispruch", 0, "§ 467"],
])
  check("straf", stage, { penalty: "3110" }, amount, ref);
assert.equal(
  calculate({ court: "straf", stage: "3118", penalty: "3115" }).status,
  "open",
);
check("owi", "behoerde", { fine: 10 }, 25, "§ 107");
check("owi", "behoerde", { fine: 1000 }, 50, "§ 107");
check("owi", "behoerde", { fine: 160000 }, 7500, "§ 107");
check("owi", "halter", {}, 20, "§ 107");
for (const [stage, small, large, ref] of [
  ["4110", 60, 18000],
  ["4111", 19, 4500],
  ["4112", 30, 9000],
  ["4120", 120, 36000],
  ["4121", 60, 18000],
  ["4111-frei", 0, 0, "4111"],
  ["4121-frei", 0, 0, "4121"],
]) {
  check("owi", stage, { fine: 10 }, small, ref);
  check("owi", stage, { fine: 200000 }, large, ref);
}

for (const [stage, amount] of Object.entries({
  3810: 170.5,
  3811: 85.25,
  3820: 341,
  3821: 170.5,
  3830: 85.25,
}))
  check("vollzug", stage, { value: 5000 }, amount);
check("nachlass", "12100", {}, 82);
check("nachlass", "12101", {}, 109);
for (const [stage, amount] of Object.entries({
  12210: 273,
  23300: 273,
  12211: 81.9,
  12212: 136.5,
  12220: 273,
  12230: 409.5,
}))
  check("nachlass", stage, { value: 100000 }, amount);
for (const [stage, amount] of Object.entries({
  12211: 218,
  12212: 436,
  12220: 872,
  12230: 1308,
}))
  check("nachlass", stage, { value: 5000000 }, amount);
check("nachlass", "12211", { value: 500 }, 15);
check("nachlass", "12210", { value: 0 }, 15);
check("nachlass", "12210", { value: 500.01 }, 19);
check("nachlass", "12210", { value: 2000 }, 27);
check("nachlass", "12210", { value: 10000 }, 75);
check("bverfg", "frei", { misuseFee: 200 }, 0, "§ 34 Abs. 1");
check("bverfg", "festgesetzt", { misuseFee: 2600 }, 2600, "§ 34 Abs. 2");
check("bverfg", "festgesetzt", { misuseFee: "17,49" }, 17.49, "§ 34 Abs. 2");
for (const amount of ["", 0, -1, 2600.01, Infinity, 1.123, "12 Euro"]) {
  const result = calculate({
    court: "bverfg",
    stage: "festgesetzt",
    misuseFee: amount,
  });
  assert.equal(result.status, "open");
  assert.equal(result.amount, null);
}
for (const value of ["", undefined, NaN, 0, -2, 1.003, "100 00", "100,001"]) {
  assert.equal(
    calculate({ court: "zivil", stage: "1210", value }).status,
    "open",
  );
}
for (const court of ["straf", "owi", "vollzug"]) {
  assert.equal(calculate({ court, stage: "einzelfall" }).status, "manual");
  tested.add(court + "//einzelfall");
}
assert.equal(
  calculate({
    court: "familie",
    familyType: "andere",
    stage: "1110",
    value: 5000,
  }).status,
  "manual",
);
assert.equal(
  calculate({
    court: "familie",
    familyType: "kind",
    stage: "1110",
    value: 5000,
  }).status,
  "open",
);
assert.equal(calculate({ court: "inexistent" }).status, "open");
assert.equal(
  calculate({ court: "straf", stage: "urteil", fine: 5000 }).status,
  "open",
);
for (const { value: court } of courts) {
  assert.equal(calculate({ court }).status, "open");
  for (const familyType of court === "familie"
    ? Object.keys(familyRates)
    : [""]) {
    const { options } = fields({ court, familyType }).find(
      (f) => f.key === "stage",
    );
    for (const { value: stage } of options)
      assert.ok(
        tested.has([court, familyType, stage].join("/")),
        "Ungeprüfte Auswahl " + court + "/" + familyType + "/" + stage,
      );
  }
}
console.log(
  tested.size +
    " Gerichtskostenpfade der ordentlichen und Verfassungsgerichtsbarkeit sowie Grenzfälle geprüft.",
);
