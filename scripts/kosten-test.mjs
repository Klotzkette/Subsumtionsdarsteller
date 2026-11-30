import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const context = { window: {} };
for (const path of ["../data/kostentarife.js", "../kosten-modell.js"]) {
  runInNewContext(
    await readFile(new URL(path, import.meta.url), "utf8"),
    context,
  );
}
const { defaults, baseFee, calculate } = context.window.KostenModell;
function scenario(edit) {
  const input = defaults();
  edit(input, ...input.stages);
  return calculate(input);
}
function approx(x, y) {
  assert.ok(Math.abs(x - y) < 0.00001, x + " ≠ " + y);
}
function row(party, prefix) {
  const found = party.rows.find((item) => item.label.startsWith(prefix));
  assert.ok(found, prefix);
  return found.amount;
}

// Anlage 2 RVG und Anlage 2 GKG, jeweils einschließlich beider Seiten jeder Wertgrenze.
const fees = [
  [500, 51.5, 40],
  [1000, 93, 61],
  [1500, 134.5, 82],
  [2000, 176, 103],
  [3000, 235.5, 125.5],
  [4000, 295, 148],
  [5000, 354.5, 170.5],
  [6000, 414, 193],
  [7000, 473.5, 215.5],
  [8000, 533, 238],
  [9000, 592.5, 260.5],
  [10000, 652, 283],
  [13000, 707, 313.5],
  [16000, 762, 344],
  [19000, 817, 374.5],
  [22000, 872, 405],
  [25000, 927, 435.5],
  [30000, 1013, 476],
  [35000, 1099, 516.5],
  [40000, 1185, 557],
  [45000, 1271, 597.5],
  [50000, 1357, 638],
  [65000, 1456.5, 778],
  [80000, 1556, 918],
  [95000, 1655.5, 1058],
  [110000, 1755, 1198],
  [125000, 1854.5, 1338],
  [140000, 1954, 1478],
  [155000, 2053.5, 1618],
  [170000, 2153, 1758],
  [185000, 2252.5, 1898],
  [200000, 2352, 2038],
  [230000, 2492, 2248],
  [260000, 2632, 2458],
  [290000, 2772, 2668],
  [320000, 2912, 2878],
  [350000, 3052, 3088],
  [380000, 3192, 3298],
  [410000, 3332, 3508],
  [440000, 3472, 3718],
  [470000, 3612, 3928],
  [500000, 3752, 4138],
  [550000, 3927, 4348],
];
let lower = 0;
for (const [upper, rvg, gkg] of fees) {
  for (const value of [lower + 0.01, upper]) {
    assert.equal(baseFee("rvg", value), rvg);
    assert.equal(baseFee("gkg", value), gkg);
  }
  lower = upper;
}
for (const [tariff, amount] of [
  ["2004", 2201.56],
  ["2013", 2288.46],
  ["2021", 2517.9],
  ["2025", 2668.38],
]) {
  const result = scenario((input) => (input.tariff = tariff));
  assert.equal(result.totals.total, amount);
  assert.equal(result.totals.ownBurden, amount);
}
assert.equal(baseFee("pkh", 3000.01, "2004"), 195);
assert.equal(baseFee("pkh", 4000, "2013"), 252);
assert.equal(baseFee("pkh", "4000,01", "2013"), 257);
assert.equal(baseFee("pkh", 4000, "2025"), 295);
assert.equal(baseFee("pkh", 4000.01, "2025"), 319);
assert.equal(baseFee("pkh", 80000.01, "2025"), 786);
assert.equal(baseFee("rvg", 30000000), 107002);
assert.equal(baseFee("gkg", 30000000), 128038);
assert.throws(() => baseFee("rvg", 30000000.01));
for (const value of [NaN, Infinity, -1, "5.000,00", 0.001, "", null]) {
  assert.throws(() => baseFee("rvg", value));
}
const defaultStage = calculate().stages[0];
assert.equal(defaultStage.id, "first");
assert.equal(defaultStage.own.gross, 1078.44);
assert.equal(defaultStage.own.rows[0].hint, "1,3 × 354,50 €");
assert.equal(defaultStage.court.gross, 511.5);

let result = scenario((s, pre, first) => {
  pre.enabled = true;
  s.own.clients = 2;
  first.creditValue = 1000;
  first.pkhOwn = true;
});
assert.equal(row(result.stages[0].own, "Geschäftsgebühr"), 567.2);
assert.equal(row(result.stages[1].own, "Anrechnung"), -69.75);
assert.equal(row(result.stages[1].own, "Verfahrensgebühr"), 567.2);
assert.equal(result.stages[1].own.pkhGross, 1086.71);
assert.ok(result.stages[1].own.eligible > result.stages[1].own.gross);
result = scenario((s, pre, first) => {
  pre.enabled = true;
  pre.ownTariff = "2021";
  first.creditValue = 5000;
  first.ownCreditAgainstOpponent = true;
  first.courtTariff = "2013";
});
assert.equal(row(result.stages[1].own, "Anrechnung"), -217.1);
assert.equal(result.stages[1].own.eligible, result.stages[1].own.gross);
assert.equal(result.stages[1].court.gross, 438);
assert.throws(() =>
  scenario((s, pre, first) => {
    pre.enabled = true;
    first.creditValue = 5000.01;
  }),
);
result = scenario((s, pre, first) => {
  s.value = 500;
  s.own.clients = 23;
  s.other.clients = 1;
  first.hearing = false;
  first.pkhOwn = true;
});
assert.equal(row(result.stages[0].own, "Verfahrensgebühr"), 169.95);
assert.equal(row(result.stages[0].other, "Postpauschale"), 13.39);

result = scenario((s, pre, first, appeal, revision) => {
  first.settlement = true;
  first.reducedCourt = "settled";
  appeal.enabled = true;
  appeal.value = 1000;
  appeal.reducedCourt = "early";
  appeal.settlement = true;
  revision.enabled = true;
  revision.value = 500;
  revision.reducedCourt = "settled";
  revision.settlement = true;
});
assert.equal(row(result.stages[0].own, "Einigungsgebühr"), 354.5);
assert.equal(row(result.stages[1].own, "Einigungsgebühr"), 120.9);
assert.equal(row(result.stages[2].own, "Verfahrensgebühr"), 118.45);
assert.equal(row(result.stages[2].own, "Terminsgebühr"), 77.25);
assert.equal(result.totals.court, 170.5 + 61 + 120);
result = scenario((s, pre, first) => {
  s.ownShare = 33.33;
  s.own.deductible = true;
  s.other.vat = 0;
  first.ownHourlyRate = 270;
  first.ownHours = 12.5;
  first.witnessCost = 100;
  first.expertCost = 1500;
  first.courtExtra = 35;
  first.ownPostAmount = 4;
  first.ownExtra = 25;
});
assert.equal(result.stages[0].own.net, 3404);
assert.equal(result.stages[0].own.eligible, 915.25);
assert.equal(result.totals.court, 2146.5);
approx(
  result.totals.ownBurden + result.totals.otherBurden,
  result.totals.total - result.stages[0].own.vat,
);
result = scenario((s, pre, first) => {
  first.ownHourlyRate = 10;
  first.ownHours = 1;
  first.ownEvidenceFee = true;
  s.other.independentLawyers = 3;
});
assert.equal(result.stages[0].other.gross, 3235.32);
assert.equal(result.stages[0].other.rows[0].amount, 1382.55);
assert.equal(row(result.stages[0].own, "Ergänzung"), 982.6);
assert.throws(() =>
  scenario((s, pre, first) => {
    s.tariff = "2004";
    first.ownEvidenceFee = true;
  }),
);
assert.throws(() =>
  scenario((s) => {
    s.other.independentLawyers = 2;
    s.other.clients = 2;
  }),
);
result = scenario((s, pre, first) => {
  pre.enabled = true;
  pre.ownHourlyRate = 150;
  pre.ownHours = 1;
  first.ownProcedureRate = 0.8;
  first.ownHearingRate = 0.5;
  first.courtRate = 1;
  first.ownVat = 16;
});
assert.ok(!result.stages[1].own.rows.some((item) => item.amount < 0));
assert.equal(row(result.stages[1].own, "Verfahrensgebühr"), 283.6);
assert.equal(row(result.stages[1].own, "Terminsgebühr"), 177.25);
assert.equal(result.stages[1].court.gross, 170.5);
assert.equal(result.stages[1].own.vat, 76.94);
result = scenario((s, pre, first) => {
  s.ownShare = 0;
  s.other.represented = false;
  first.ownEvidenceFee = true;
});
assert.equal(row(result.stages[0].own, "Besonders umfangreiche"), 106.35);
assert.equal(result.totals.ownBurden, 0);
assert.equal(result.totals.otherBurden, result.totals.total);
assert.equal(result.totals.ownRefund, result.totals.total);
assert.equal(
  scenario((s) => {
    s.stages = [];
  }).totals.total,
  0,
);
// Jeder Gegnervertreter berechnet seine Pauschale und Umsatzsteuer auf seine Rechnung.
result = scenario((s) => {
  s.other.groups = [{ clients: 2 }, { clients: 1 }];
});
assert.equal(result.totals.other, 2283.43);
assert.equal(result.totals.total, 3873.37);
assert.equal(result.stages[0].other.groups[0].gross, 1204.99);
assert.equal(result.stages[0].other.groups[1].gross, 1078.44);
assert.equal(result.stages[0].other.groups[0].vat, 192.39);
assert.equal(result.stages[0].other.groups[1].vat, 172.19);

result = scenario((s, pre, first, appeal) => {
  s.other.groups = [
    { clients: 2 },
    { clients: 1, value: 1000, creditValue: 500 },
  ];
  pre.enabled = true;
  pre.otherActive = true;
  first.creditValue = 2000;
  first.pkhOther = true;
  appeal.enabled = true;
  appeal.value = 700;
});
const groups = result.stages[1].other.groups;
assert.equal(groups[1].value, 1000);
assert.equal(row(groups[1], "Verfahrensgebühr"), 120.9);
assert.equal(row(groups[0], "Anrechnung"), -132);
assert.equal(row(groups[1], "Anrechnung"), -33.48);
assert.equal(result.stages[2].other.groups[1].value, 700);
approx(
  result.stages[1].other.pkhGross,
  groups[0].pkhGross + groups[1].pkhGross,
);
assert.throws(() =>
  scenario((s) => {
    s.other.groups = [];
  }),
);
assert.throws(() =>
  scenario((s) => {
    s.other.groups = [{ clients: 0 }];
  }),
);
assert.throws(() =>
  scenario((s) => {
    s.other.groups = [{ clients: 1, value: 0 }];
  }),
);
assert.throws(() =>
  scenario((s, pre) => {
    s.other.groups = [{ clients: 1, value: 3000, creditValue: 3000.01 }];
    pre.enabled = true;
    pre.otherActive = true;
  }),
);
assert.equal(
  scenario((s) => {
    s.other.groups = [{ clients: 1 }, { clients: 1 }, { clients: 1 }];
  }).totals.other,
  3235.32,
);
console.log(
  "Kostenmodell geprüft: vier Tarife, gesetzliche Wertstufen, Anrechnung, PKH, Auslagen, Vertretung, Zeitvergütung und Kostenquote.",
);
