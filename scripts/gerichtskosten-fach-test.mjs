import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const context = { window: {} };
for (const file of ["kosten-modell.js", "data/gerichtskosten-fach.js"]) {
  vm.runInNewContext(
    await readFile(new URL("../" + file, import.meta.url), "utf8"),
    context,
  );
}
const model = context.window.GerichtskostenFach;
const common = { tariff: "2025", exemption: "none", value: 5000 };
const run = (court, changes) =>
  model.calculate({ ...common, court, ...changes });
const fee = (court, changes, kv, amount) => {
  const r = run(court, changes);
  assert.equal(r.status, "calculated", JSON.stringify(r));
  assert.equal(r.kv, kv);
  assert.equal(r.amount, amount);
  assert.equal(r.fee, amount);
  assert.match(r.source, /^https:\/\/www.gesetze-im-internet.de\//);
  return r;
};
assert.equal(model.calculate({}).status, "open");
assert.equal(run("arb", { tariff: "earlier" }).status, "manual");
for (const value of [undefined, 0, -1, NaN, 1.001, Infinity, "1x"]) {
  assert.equal(
    run("arb", { procedure: "first", outcome: "regular", value }).status,
    "open",
  );
}
for (const court of ["arb", "fg", "vg", "vergabe", "sg"]) {
  assert.equal(model.calculate({ court }).status, "open");
}

const asyl = fee("vg", { exemption: "asylFree" }, "§ 83b AsylG", 0);
assert.match(asyl.source, /asylvfg_1992\/__83b\.html$/);
assert.match(asyl.note, /gerichtliche Auslagen/);
assert.equal(
  run("sg", { regime: "value", exemption: "asylFree" }).status,
  "open",
);
assert.equal(run("vg", { exemption: "" }).status, "open");
fee("arb", { exemption: "arbFree" }, "§ 2 Abs. 2 GKG", 0);
fee("arb", { procedure: "first", outcome: "regular" }, "GKG KV 8210", 341);
fee(
  "arb",
  { procedure: "first", outcome: "beforeHearing", confirmed: "yes" },
  "GKG KV 8210",
  0,
);
fee(
  "arb",
  { procedure: "first", outcome: "reduced", confirmed: "yes" },
  "GKG KV 8211",
  68.2,
);
for (const procedure of ["first", "appeal", "revision", "urgent"]) {
  fee(
    "arb",
    { procedure, outcome: "settlement", confirmed: "yes" },
    "Vorbemerkung 8 GKG KV",
    0,
  );
  assert.equal(run("arb", { procedure, outcome: "partial" }).status, "manual");
}
fee("arb", { procedure: "appeal", outcome: "regular" }, "GKG KV 8220", 545.6);
fee(
  "arb",
  { procedure: "revision", outcome: "early", confirmed: "yes" },
  "GKG KV 8231",
  136.4,
);
fee(
  "arb",
  { procedure: "urgent", outcome: "decision", confirmed: "yes" },
  "GKG KV 8311",
  341,
);
assert.equal(
  run("arb", { procedure: "first", outcome: "reduced", confirmed: "no" })
    .status,
  "manual",
);

fee("sg", { regime: "privileged" }, "§ 183 SGG", 0);
for (const [level, full] of [
  ["sg", 150],
  ["lsg", 225],
  ["bsg", 300],
]) {
  for (const [outcome, factor] of [
    ["full", 1],
    ["half", 0.5],
    ["lawChange", 0],
  ]) {
    fee(
      "sg",
      { regime: "flat", flatLevel: level, flatEnd: outcome },
      "§§ 184–187 SGG",
      full * factor,
    );
  }
}
assert.equal(run("sg", { regime: "flat", flatEnd: "full" }).status, "open");
assert.equal(
  run("sg", { regime: "flat", flatLevel: "sg", flatEnd: "other" }).status,
  "manual",
);
const sg = { regime: "value", procedure: "first", outcome: "regular" };
fee("sg", sg, "GKG KV 7110", 511.5);
fee("sg", { ...sg, value: 10000000 }, "GKG KV 7110", 37614);
fee(
  "sg",
  { ...sg, regime: "duration", procedure: "firstLsg" },
  "GKG KV 7112",
  682,
);
assert.equal(
  run("sg", { ...sg, regime: "duration", procedure: "first" }).status,
  "open",
);
fee(
  "sg",
  { ...sg, procedure: "appeal", outcome: "early", confirmed: "yes" },
  "GKG KV 7121",
  170.5,
);
fee("sg", { ...sg, procedure: "urgent" }, "GKG KV 7210", 255.75);

const fg = {
  procedure: "first",
  outcome: "regular",
  fiscal: "standard",
  value: 500,
};
fee("fg", fg, "GKG KV 6110", 328);
fee("fg", { ...fg, fiscal: "exception" }, "GKG KV 6110", 160);
fee("fg", { ...fg, procedure: "urgent" }, "GKG KV 6210", 80);
fee(
  "fg",
  { procedure: "first", outcome: "remitted", confirmed: "yes" },
  "GKG KV 6110",
  0,
);
assert.equal(run("fg", { ...fg, procedure: "appeal" }).status, "open");
const vg = { procedure: "first", outcome: "regular", vgLimit: "none" };
fee("vg", vg, "GKG KV 5110", 511.5);
assert.equal(
  run("vg", { ...vg, value: 900000, vgLimit: "assets" }).value,
  500000,
);
fee(
  "vg",
  { procedure: "admitAppeal", outcome: "admitted", confirmed: "yes" },
  "GKG KV 5121",
  0,
);
fee(
  "vg",
  { procedure: "urgentOvg", outcome: "reduced", confirmed: "yes" },
  "GKG KV 5221",
  127.88,
);
fee(
  "vergabe",
  {
    route: "gwb",
    procedure: "complaint",
    outcome: "regular",
    grossContract: 100000,
  },
  "GKG KV 1220",
  682,
);
fee(
  "vergabe",
  {
    route: "gwb",
    procedure: "application",
    outcome: "regular",
    grossContract: 100000,
  },
  "GKG KV 1630",
  511.5,
);
fee(
  "vergabe",
  {
    route: "gwb",
    procedure: "complaint",
    outcome: "regular",
    grossContract: 10000.01,
  },
  "GKG KV 1220",
  244,
);
assert.equal(run("vergabe", { route: "chamber" }).status, "manual");
assert.equal(run("vergabe", { route: "other" }).status, "manual");

// Jeder über das Auswahlschema erreichbare reguläre KV-Abschluss ist durch die
// gesetzliche Wertstufe (5.000 €) und den gesondert aus dem KV überprüften Satz gedeckt.
const rates = {
  8210: 2,
  8211: 0.4,
  8220: 3.2,
  8221: 0.8,
  8222: 1.6,
  8223: 2.4,
  8230: 4,
  8231: 0.8,
  8232: 2.4,
  8612: 1.6,
  8613: 0.8,
  8310: 0.4,
  8311: 2,
  8320: 3.2,
  8321: 0.8,
  8322: 1.6,
  8323: 2.4,
  8330: 1.2,
  8331: 0.8,
  5110: 3,
  5111: 1,
  5112: 4,
  5113: 2,
  5114: 5,
  5115: 3,
  5120: 1,
  5121: 0.5,
  5122: 4,
  5123: 1,
  5124: 2,
  5130: 5,
  5131: 1,
  5132: 3,
  5210: 1.5,
  5211: 0.5,
  5220: 2,
  5221: 0.75,
  5230: 2.5,
  5231: 1,
  5240: 2,
  5241: 1,
  5500: 2,
  5501: 1,
  6110: 4,
  6111: 2,
  6112: 5,
  6113: 3,
  6120: 5,
  6121: 1,
  6122: 3,
  6210: 2,
  6211: 0.75,
  6220: 2,
  6221: 1,
  6500: 2,
  6501: 1,
  7110: 3,
  7111: 1,
  7112: 4,
  7113: 2,
  7114: 5,
  7115: 3,
  7120: 4,
  7121: 1,
  7122: 2,
  7130: 5,
  7131: 1,
  7132: 3,
  7210: 1.5,
  7211: 0.5,
  7220: 2,
  7221: 1,
  7500: 1.5,
  7501: 0.75,
  7502: 2,
  7503: 1,
  1220: 4,
  1221: 1,
  1222: 2,
  1630: 3,
  1631: 1,
};
let checked = 0;
const seen = new Set();
for (const { value: court } of model.courts) {
  const state = {
    ...common,
    court,
    regime: "value",
    fiscal: "standard",
    vgLimit: "none",
    route: "gwb",
    grossContract: 100000,
  };
  const options = model
    .fields(state)
    .find((f) => f.key === "procedure").options;
  for (const { value: procedure } of options.filter(
    (p) => p.value !== "special",
  )) {
    const exits = model
      .fields({ ...state, procedure })
      .find((f) => f.key === "outcome").options;
    for (const { value: outcome } of exits.filter(
      (p) => p.value !== "partial",
    )) {
      const r = model.calculate({
        ...state,
        procedure,
        outcome,
        confirmed: "yes",
      });
      assert.equal(
        r.status,
        "calculated",
        JSON.stringify([court, procedure, outcome, r]),
      );
      if (!r.amount) continue;
      const id = r.kv.split(" ").at(-1);
      assert.equal(r.rate, rates[id], r.kv);
      assert.equal(r.amount, Math.round(17050 * rates[id]) / 100, r.kv);
      seen.add(id);
      checked++;
    }
  }
}
assert.equal(seen.size, Object.keys(rates).length);
console.log(
  checked +
    " KV-Abschlüsse sowie Kostenfreiheit, SGG-Pauschalen, Wertgrenzen und offene Entscheidungen geprüft.",
);
