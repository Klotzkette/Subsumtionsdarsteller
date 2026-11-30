import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const run = vm.createContext({});
run.window = run;
for (const name of [
  "relation-modell.js",
  "data/defenses.js",
  "data/schemas.js",
  "data/streitfragen.js",
]) {
  vm.runInContext(readFileSync(new URL(name, root), "utf8"), run, {
    filename: name,
  });
}
const { evaluate, options } = run.RelationModell;
const leaf = (label) => ({ label, question: "Was trägt " + label + "?" });
const one = {
  title: "Ein Anspruch",
  conclusion: "Die geprüfte Rechtsfolge greift.",
  checks: [leaf("Voraussetzung")],
};
const party = { allegation: "yes", kind: "fact" };
const agreed = { ...party, reply: "admit" };
const disputed = { ...party, reply: "deny" };
const fixed = { ...disputed, proof: "yes" };
const defense = {
  id: "362",
  title: "Erfüllung",
  conclusion: "Die Forderung ist im Umfang der Leistung erloschen.",
  checks: [leaf("Leistung"), leaf("Zuordnung")],
};
const runCase = ({
  schema = one,
  facts = {},
  answers = {},
  counter = "none",
  selected = [],
  defenses = [],
  relation = {},
  ...rest
} = {}) =>
  evaluate({
    schema,
    profile: "civil",
    state: {
      answers,
      counter,
      defenses: selected,
      relation: { facts, ...relation },
    },
    defenses,
    ...rest,
  });
const stat = (r, key) => r.stations[key].status;
const keys = (list) => Array.from(list, (x) => x.key);
const equal = assert.equal;
const eq = assert.deepEqual;
const outputs = ["pleading", "response", "reply", "proof", "finding"];
const has = (list, key) => keys(list).includes(key);

{
  const r = runCase();
  for (const key of outputs) equal(typeof r.stations[key].label, "string");
  equal(stat(r, "pleading"), "unknown");
  equal(stat(r, "response"), "unknown");
  equal(stat(r, "finding"), "unknown");
  eq(keys(r.proofQuestions), []);
  eq(keys(r.clarifications), ["p0"]);
  equal(evaluate().stations.finding.status, "unknown");
  for (const field of ["allegation", "reply", "kind", "proof", "burden"]) {
    equal(options[field][0].value, "unknown");
    equal(
      new Set(options[field].map((o) => o.value)).size,
      options[field].length,
    );
  }
}
{
  for (const [legacy, p, closing] of [
    ["yes", "yes", "unknown"],
    ["no", "no", "no"],
    ["disputed", "unknown", "unknown"],
    ["anything", "unknown", "unknown"],
  ]) {
    const r = runCase({ answers: { p0: legacy } });
    equal(stat(r, "pleading"), p);
    equal(stat(r, "finding"), closing);
    equal(r.rows[0].proof, "unknown");
    equal(r.rows[0].reply, "unknown");
    eq(keys(r.proofQuestions), []);
  }
  equal(
    stat(
      runCase({
        answers: { p0: "yes" },
        facts: { p0: { allegation: "unknown" } },
      }),
      "pleading",
    ),
    "unknown",
  );
  equal(
    stat(runCase({ answers: { p0: "no" }, facts: { p0: fixed } }), "pleading"),
    "yes",
  );
  const r = runCase({ facts: { p0: { ...party, reply: "counter" } } });
  equal(stat(r, "pleading"), "yes");
  equal(stat(r, "response"), "yes");
  equal(stat(r, "finding"), "unknown");
  eq(keys(r.proofQuestions), ["p0"]);
  equal(stat(runCase({ facts: { p0: agreed } }), "finding"), "yes");
  equal(
    stat(runCase({ facts: { p0: { ...agreed, proof: "no" } } }), "finding"),
    "unknown",
  );
  equal(
    stat(
      runCase({ facts: { p0: { ...party, reply: "ineffective" } } }),
      "finding",
    ),
    "yes",
  );
  const missing = runCase({ facts: { p0: { kind: "fact", proof: "yes" } } });
  equal(stat(missing, "pleading"), "unknown");
  equal(stat(missing, "finding"), "unknown");
  const legal = runCase({
    facts: { p0: { allegation: "yes", kind: "law", reply: "deny" } },
  });
  equal(stat(legal, "response"), "no");
  eq(keys(legal.proofQuestions), []);
  equal(stat(legal, "finding"), "unknown");
  equal(
    stat(
      runCase({
        facts: { p0: { allegation: "yes", kind: "law", reply: "admit" } },
      }),
      "finding",
    ),
    "unknown",
  );
}
{
  for (const [burden, expected] of [
    ["unknown", "unknown"],
    ["positive", "no"],
    ["negative", "yes"],
  ]) {
    const r = runCase({
      facts: { p0: { ...disputed, proof: "unresolved", burden } },
    });
    equal(stat(r, "pleading"), "yes");
    equal(stat(r, "response"), "yes");
    equal(stat(r, "finding"), expected);
    eq(keys(r.proofQuestions), []);
    equal(
      stat(runCase({ facts: { p0: { ...disputed, burden } } }), "finding"),
      "unknown",
    );
  }
  for (const proof of ["yes", "no"]) {
    const r = runCase({ facts: { p0: { ...disputed, proof } } });
    equal(stat(r, "pleading"), "yes");
    equal(stat(r, "response"), "yes");
    equal(stat(r, "finding"), proof);
    eq(keys(r.proofQuestions), []);
  }
}
{
  const schema = {
    checks: [
      {
        label: "Zurechnung",
        any: [
          leaf("Eigene Erklärung"),
          {
            label: "Vertretung",
            all: [leaf("Fremder Name"), leaf("Vollmacht")],
          },
        ],
      },
      leaf("Zugang"),
    ],
  };
  const ids = ["p0.0", "p0.1.0", "p0.1.1", "p1"];
  // Exhaustive independent reference: compare every possible completion of
  // the adjudicated facts, including all still outcome-sensitive disputed leaves.
  const outcome = (v) => (v[0] || (v[1] && v[2])) && v[3];
  for (let ternary = 0; ternary < 81; ternary++) {
    const cases = ids.map(
      (_, i) => ["unknown", "yes", "no"][Math.floor(ternary / 3 ** i) % 3],
    );
    const facts = Object.fromEntries(
      ids.map((id, i) => [id, { ...disputed, proof: cases[i] }]),
    );
    const r = runCase({ schema, facts });
    const possible = [];
    for (let n = 0; n < 16; n++) {
      const assignment = cases.map(
        (v, i) => v === "yes" || (v === "unknown" && !!(n & (1 << i))),
      );
      possible.push(outcome(assignment));
    }
    const expected = possible.every(Boolean)
      ? "yes"
      : possible.some(Boolean)
        ? "unknown"
        : "no";
    equal(stat(r, "finding"), expected);
    const relevant = ids.filter(
      (_, i) =>
        cases[i] === "unknown" &&
        possible.some((v, n) => v !== possible[n ^ (1 << i)]),
    );
    eq(keys(r.proofQuestions), relevant);
  }
  const facts = Object.fromEntries(ids.map((id) => [id, agreed]));
  facts["p0.1.1"] = disputed;
  let r = runCase({ schema, facts });
  equal(stat(r, "response"), "no");
  eq(keys(r.proofQuestions), []);
  facts["p0.0"] = disputed;
  r = runCase({ schema, facts });
  equal(stat(r, "response"), "yes");
  eq(keys(r.proofQuestions), ["p0.0", "p0.1.1"]);
  eq(Array.from(r.rows.find((x) => x.key === "p0.1.1").trail), [
    "Zurechnung",
    "Vertretung",
  ]);
}
{
  const schema = {
    checks: [
      { label: "Sachlicher Anwendungsbereich", premise: true },
      {
        label: "Streitfrage",
        kind: "Streitfrage",
        branches: [
          { label: "Ansicht A", checks: [leaf("Voraussetzung A")] },
          { label: "Ansicht B", outcome: "no" },
        ],
      },
    ],
  };
  let r = runCase({
    schema,
    answers: { "p1-choice": 1 },
    facts: { p0: disputed },
  });
  equal(stat(r, "pleading"), "no");
  equal(r.choices[0].kind, "Streitfrage");
  r = runCase({ schema, answers: { "p1-choice": 1 }, facts: {} });
  equal(stat(r, "pleading"), "unknown");
  r = runCase({
    schema,
    answers: { "p1-choice": 0 },
    facts: { p0: agreed, "p1.b0.0": disputed, "p1.b1.0": fixed },
  });
  equal(stat(r, "pleading"), "yes");
  eq(keys(r.rows), ["p0", "p1.b0.0"]);
  eq(keys(r.proofQuestions), ["p1.b0.0"]);
  eq(Array.from(r.rows[1].trail), ["Streitfrage", "Ansicht A"]);
  equal(r.choices[0].selected, 0);
  for (const invalid of [null, -1, 9, "0", 0.5]) {
    r = runCase({
      schema,
      answers: { "p1-choice": invalid },
      facts: { p0: agreed, "p1.b0.0": fixed },
    });
    equal(stat(r, "pleading"), "unknown");
    eq(keys(r.rows), ["p0"]);
    equal(r.choices[0].selected, -1);
  }
  const actual = run.STREITFRAGEN.StGB["15"][0];
  r = runCase({
    schema: actual,
    profile: "straf-materiell",
    answers: { "p0-choice": 0 },
  });
  assert.ok(r.rows.every((row) => row.key.startsWith("p0.b0.")));
}
{
  const selected = { counter: "yes", selected: ["362"], defenses: [defense] };
  const hypotheses = { p0: agreed, "d362-0": disputed, "d362-1": agreed };
  let r = runCase({ ...selected, facts: hypotheses });
  equal(stat(r, "pleading"), "yes");
  equal(stat(r, "response"), "yes");
  equal(stat(r, "reply"), "yes");
  equal(stat(r, "finding"), "unknown");
  equal(r.defenses[0].effect, "Erfüllung");
  eq(keys(r.proofQuestions), ["d362-0"]);
  r = runCase({
    ...selected,
    facts: { ...hypotheses, "d362-0": { ...disputed, proof: "no" } },
  });
  equal(stat(r, "finding"), "yes");
  r = runCase({ ...selected, facts: { ...hypotheses, "d362-0": fixed } });
  equal(stat(r, "finding"), "qualified");
  assert.match(r.stations.finding.detail, /Umfang der Leistung/);
  r = runCase({
    ...selected,
    facts: { ...hypotheses, "d362-0": agreed },
    relation: { disclosedDefenses: ["362"] },
  });
  equal(stat(r, "pleading"), "qualified");
  equal(stat(r, "reply"), "no");
  r = runCase({
    ...selected,
    facts: { ...hypotheses, p0: { ...disputed, proof: "no" } },
  });
  equal(stat(r, "finding"), "no");
  eq(keys(r.proofQuestions), []);
  for (const id of ["362", "320", "273"]) {
    const args = {
      counter: "yes",
      selected: [id],
      defenses: [{ ...defense, id }],
      facts: {
        p0: disputed,
        ["d" + id + "-0"]: agreed,
        ["d" + id + "-1"]: agreed,
      },
    };
    const full = runCase({ ...args, relation: { extents: { [id]: "full" } } });
    const partial = runCase({
      ...args,
      relation: { extents: { [id]: "partial" } },
    });
    if (id === "362") {
      equal(stat(full, "finding"), "no");
      eq(keys(full.proofQuestions), []);
    } else {
      equal(stat(full, "finding"), "unknown");
      eq(keys(full.proofQuestions), ["p0"]);
    }
    equal(stat(partial, "finding"), "unknown");
    eq(keys(partial.proofQuestions), ["p0"]);
  }
  for (const [counter, selectedIds] of [
    ["", []],
    ["yes", []],
    ["yes", ["missing"]],
  ]) {
    const q = runCase({
      counter,
      selected: selectedIds,
      defenses: [defense],
      facts: { p0: agreed },
    });
    equal(stat(q, "finding"), "unknown");
    equal(stat(q, "response"), "unknown");
  }
  const ignored = runCase({
    counter: "none",
    selected: ["362"],
    defenses: [defense],
    facts: hypotheses,
  });
  equal(stat(ignored, "finding"), "yes");
  eq(keys(ignored.rows), ["p0"]);
  const noPleading = runCase({
    ...selected,
    facts: {
      p0: agreed,
      "d362-0": { kind: "fact", proof: "yes" },
      "d362-1": agreed,
    },
  });
  equal(stat(noPleading, "finding"), "unknown");
}
{
  const counter = run.BGB_DEFENSES;
  const schema = run.BGB_SCHEMAS["433"].find((s) =>
    s.title.includes("Kaufpreiszahlung"),
  );
  let r = runCase({
    schema,
    counter: "yes",
    selected: ["214"],
    defenses: counter,
  });
  assert.ok(r.rows.some((x) => x.key === "p2.0"));
  assert.ok(
    r.rows.some((x) => x.label.includes("Einrede wirksam geltend gemacht")),
  );
  const facts = Object.fromEntries(r.rows.map((x) => [x.key, agreed]));
  r = runCase({
    schema,
    counter: "yes",
    selected: ["214"],
    defenses: counter,
    facts,
  });
  equal(stat(r, "finding"), "qualified");
  assert.match(r.stations.finding.detail, /Anspruch besteht fort/);
  const last = r.rows.find(
    (row) => row.label === "Einrede wirksam geltend gemacht",
  );
  facts[last.key] = { ...agreed, allegation: "no" };
  r = runCase({
    schema,
    counter: "yes",
    selected: ["214"],
    defenses: counter,
    facts,
  });
  equal(stat(r, "finding"), "yes");
}
{
  for (const profile of [
    "straf-materiell",
    "vg",
    "sg",
    "kosten",
    { id: "aufsicht", kernel: "neutral" },
  ]) {
    const r = runCase({
      profile,
      civilClaim: true,
      facts: { p0: agreed },
      counter: "yes",
      selected: ["362"],
      defenses: [defense],
    });
    equal(r.civil, false);
    equal(stat(r, "finding"), "unknown");
    equal(r.defenses.length, 0);
    assert.doesNotMatch(r.stations.pleading.label, /schlüssig/i);
    const after = runCase({
      profile,
      facts: { p0: { ...disputed, proof: "unresolved", burden: "positive" } },
    });
    equal(stat(after, "finding"), "unknown");
    equal(
      stat(
        runCase({ profile, facts: { p0: { ...disputed, proof: "yes" } } }),
        "finding",
      ),
      "yes",
    );
  }
  equal(
    runCase({ profile: { id: "arb", kernel: "civil" }, civilClaim: false })
      .civil,
    false,
  );
  equal(
    runCase({ profile: { id: "arb", kernel: "civil" }, civilClaim: true })
      .civil,
    true,
  );
  equal(runCase({ profile: "familie-streit", civilClaim: true }).civil, true);
}
{
  const facts = Object.freeze({ p0: Object.freeze({ ...disputed }) });
  const q = Object.freeze({
    schema: one,
    state: Object.freeze({
      answers: Object.freeze({}),
      counter: "none",
      relation: Object.freeze({ facts }),
    }),
    profile: "civil",
  });
  eq(JSON.stringify(evaluate(q)), JSON.stringify(evaluate(q)));
}

// Insufficient pleading remains distinct from a negative finding and from a
// sufficient but disputed allegation. Staffing an evidence list is not proof.
{
  const schema = { checks: [leaf("Vertrag"), leaf("Fälligkeit")] };
  for (const [allegation, expected] of [
    ["insufficient", "no"],
    ["unknown", "unknown"],
  ]) {
    const q = runCase({
      schema,
      facts: { p0: { ...disputed, allegation }, p1: disputed },
    });
    equal(stat(q, "pleading"), expected);
    eq(keys(q.proofQuestions), []);
    eq(keys(q.clarifications), ["p0"]);
    equal(stat(q, "proof"), "unknown");
  }
  const other = runCase({
    schema,
    facts: {
      p0: disputed,
      p1: { ...disputed, allegation: "insufficient", proof: "yes" },
    },
  });
  equal(stat(other, "finding"), "no");
  eq(keys(other.proofQuestions), []);
  const neutral = runCase({
    profile: "sg",
    facts: { p0: { ...agreed, allegation: "insufficient" } },
  });
  equal(stat(neutral, "pleading"), "unknown");
}
{
  const available = run.BGB_DEFENSES;
  for (const id of ["362", "214", "320"]) {
    const args = { counter: "yes", selected: [id], defenses: available };
    const template = runCase(args);
    const facts = Object.fromEntries(
      template.rows.map((row) => [
        row.key,
        row.side === "main" ? disputed : { ...party },
      ]),
    );
    for (const extent of ["unknown", "partial", "full"]) {
      const q = runCase({
        ...args,
        facts,
        relation: { disclosedDefenses: [id], extents: { [id]: extent } },
      });
      if (extent === "full" && id !== "320") {
        const expected = id === "214" ? "qualified" : "no";
        equal(stat(q, "pleading"), expected);
        equal(stat(q, "finding"), expected);
        eq(keys(q.proofQuestions), []);
        equal(stat(q, "response"), "no");
        if (id === "214")
          assert.match(q.stations.finding.detail, /Anspruch besteht fort/);
      } else {
        equal(stat(q, "pleading"), "qualified");
        equal(stat(q, "finding"), "unknown");
        eq(keys(q.proofQuestions), ["p0"]);
      }
      if (id === "320") assert.match(q.stations.pleading.detail, /Zug um Zug/);
    }
  }
  const defense = available.find((d) => d.id === "214");
  const args = { counter: "yes", selected: ["214"], defenses: [defense] };
  const r = runCase(args);
  const facts = Object.fromEntries(r.rows.map((x) => [x.key, agreed]));
  const assertion = r.rows.find(
    (x) => x.label === "Einrede wirksam geltend gemacht",
  );
  facts[assertion.key] = { ...party, allegation: "no" };
  const q = runCase({
    ...args,
    facts,
    relation: { disclosedDefenses: ["214"], extents: { 214: "full" } },
  });
  equal(stat(q, "pleading"), "yes");
  equal(stat(q, "finding"), "yes");
}
{
  const field = {
    label: "Fehlende Autorisierung",
    question: "Was erteilte der Zahler?",
    ref: "675j",
    refVariant: 0,
    refs: ["675w"],
  };
  const r = runCase({ schema: { checks: [field] } });
  equal(r.rows[0].ref, "675j");
  equal(r.rows[0].refVariant, 0);
  eq(r.rows[0].refs, ["675w"]);
  const incomplete = { ...one, pendingConclusion: true };
  equal(
    stat(runCase({ schema: incomplete, facts: { p0: agreed } }), "finding"),
    "unknown",
  );
  equal(
    stat(
      runCase({
        schema: incomplete,
        facts: { p0: { ...agreed, allegation: "no" } },
      }),
      "finding",
    ),
    "no",
  );
  const hearing = runCase({
    profile: "straf-haupt",
    facts: {
      p0: {
        kind: "fact",
        allegation: "yes",
        reply: "admit",
        proof: "unresolved",
        burden: "negative",
      },
    },
  });
  equal(stat(hearing, "finding"), "unknown");
  assert.match(hearing.stations.finding.detail, /§ 261 StPO/);
  const concession = runCase({ profile: "straf-haupt", facts: { p0: agreed } });
  equal(stat(concession, "finding"), "unknown");
}
// Even a fully pleaded limitation defense does not affirm existence of a
// claim when an independent required fact was affirmatively disproved.
{
  const def = run.BGB_DEFENSES.find((d) => d.id === "214");
  const args = { counter: "yes", selected: ["214"], defenses: [def] };
  const rows = runCase(args).rows;
  const facts = Object.fromEntries(
    rows.map((r) => [
      r.key,
      r.side === "main" ? { ...disputed, proof: "no" } : agreed,
    ]),
  );
  const q = runCase({
    ...args,
    facts,
    relation: { disclosedDefenses: ["214"], extents: { 214: "full" } },
  });
  equal(stat(q, "pleading"), "qualified");
  equal(stat(q, "finding"), "no");
  assert.doesNotMatch(q.stations.finding.detail, /Anspruch besteht fort/);
}
console.log(
  "Relationsmodell geprüft: Parteivortrag, konditionale Gegenrechte, Replik, Lastentscheidung, Fachprofile und 81 Beweisstände für AND/OR.",
);
