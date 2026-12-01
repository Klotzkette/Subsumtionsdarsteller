import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const context = { window: {} };
vm.runInNewContext(
  await readFile(
    new URL("../data/relationsprofile.js", import.meta.url),
    "utf8",
  ),
  context,
);
const { get, list, resolve, caseCosts } = context.window.RelationsProfile;
const expected = [
  ["materiell", { law: "BGB", id: "433" }],
  ["zivil", { law: "BGB", id: 433, procedure: "zivil" }],
  [
    "materiell",
    { law: "BGB", id: "164", procedure: "zivil", profile: "materiell" },
  ],
  ["arb", { law: "BGB", id: "611a", procedure: "arb" }],
  ["weg-beschluss", { law: "WEG", id: 44, procedure: "zivil" }],
  ["weg-beschluss", { law: "WEG", id: 45 }],
  ["zivil", { law: "WEG", id: 28, procedure: "zivil" }],
  ["agg-arbeit", { law: "AGG", id: 15, procedure: "arb" }],
  ["agg-dienst", { law: "AGG", id: 15, procedure: "vg" }],
  ["agg-dienst", { law: "AGG", id: 24, procedure: "arb" }],
  ["agg-zivil", { law: "AGG", id: 21 }],
  ["materiell", { law: "AGG", id: 22, procedure: "arb" }],
  ["materiell", { law: "AGG", id: 15 }],
  ["prozessfrage", { law: "ArbGG", id: "61b", procedure: "arb" }],
  ["arb-beschluss", { law: "ArbGG", id: "83", procedure: "arb" }],
  [
    "familie-streit",
    { law: "BGB", id: "1601", procedure: "familie", topic: "unterhalt" },
  ],
  [
    "familie-ehe",
    { law: "BGB", id: "1565", procedure: "familie", topic: "scheidung" },
  ],
  ["familie", { law: "FamFG", id: "151" }],
  ["nachlass", { law: "FamFG", id: "352e" }],
  ["nachlass", { law: "FamFG", id: "26", procedure: "nachlass" }],
  ["famfg-allgemein", { law: "FamFG", id: "26" }],
  ["straf-materiell", { law: "StGB", id: "263", procedure: "straf" }],
  ["straf-materiell", { law: "KWG", id: 54, scope: "public", procedure: "vg" }],
  ["straf-materiell", { law: "ZAG", id: 63 }],
  ["aufsicht", { law: "KWG", id: 37 }],
  ["aufsicht", { law: "ZAG", id: 7 }],
  ["vg", { law: "KWG", id: 54, profile: "vg" }],
  ["straf-anfang", { law: "StPO", id: 152 }],
  ["straf-anklage", { law: "StPO", id: "170" }],
  ["straf-eroeffnung", { law: "StPO", id: "203" }],
  ["straf-haupt", { law: "StPO", id: "261" }],
  ["straf-verfahren", { law: "StPO", id: "112" }],
  ["owi", { law: "GwG", id: "56", procedure: "owi" }],
  ["vollzug", { law: "StVollzG", id: "109" }],
  ["vg", { law: "VwGO", id: "86" }],
  ["vg-eil", { law: "VwGO", id: "123" }],
  ["fg", { law: "FGO", id: "76" }],
  ["fg-eil", { law: "FGO", id: "69" }],
  ["sg", { law: "SGG", id: "103" }],
  ["sg-eil", { law: "SGG", id: "86b" }],
  ["steuer-behoerde", { law: "AO", id: "347", procedure: "fg" }],
  ["aufsicht", { law: "VwVfG", id: "24" }],
  ["gwg", { law: "GwG", id: "43", procedure: "vg" }],
  ["aufsicht", { law: "GwG", id: "51" }],
  ["vergabe-verfahren", { law: "UVgO", id: "8" }],
  ["vergabe", { law: "GWB", id: "160" }],
  ["vergabe-beschwerde", { law: "GWB", id: "171" }],
  ["bverfg", { law: "BVerfGG", id: "90" }],
  ["bverfg-verfahren", { law: "BVerfGG", id: "63" }],
  ["bverfg-eil", { law: "BVerfGG", id: "32" }],
  ["patent", { law: "PatG", id: "73" }],
  ["kosten", { law: "PatKostG", id: "2", procedure: "patent" }],
  ["kosten", { law: "BGB", id: "433", procedure: "zivil", mode: "costs" }],
  ["straf-haupt", { law: "StGB", id: "263", profile: "straf-haupt" }],
  ["prozessfrage", { law: "ZPO", id: "253" }],
  ["kosten", { law: "GvKostG", id: "9" }],
  ["materiell", { law: "unbekannt" }],
  ["materiell", {}],
  ["aufenthaltsbehoerde", { law: "AufenthG", id: "28", procedure: "vg" }],
  ["aufenthaltsbehoerde", { law: "FreizügG/EU", id: "2" }],
  ["einbuergerung", { law: "StAG", id: "10" }],
  ["auslaenderregister", { law: "AZRG", id: "35" }],
  ["migrationshaft", { law: "AufenthG", id: "62" }],
  ["straf-materiell", { law: "AufenthG", id: "95" }],
  ["asyl-behoerde", { law: "AsylG", id: "5", procedure: "vg" }],
  ["asyl-behoerde", { law: "AsylG", id: "34a" }],
  ["asyl-gericht", { law: "AsylG", id: "74" }],
  ["asyl-eil", { law: "AsylG", id: "36" }],
  ["kosten", { law: "AsylG", id: "83b" }],
  ["asyl-gericht", { law: "AsylVfVO", id: "67" }],
  ["asyl-eil", { law: "AsylVfVO", id: "68" }],
  ["asyl-gericht", { law: "AMMVO", id: "43" }],
  ["geas-zeit", { law: "AMMVO", id: "84", procedure: "vg" }],
  ["geas-zeit", { law: "AsylVfVO", id: "79" }],
  ["geas-zeit", { law: "AnerkennungsVO", id: "42" }],
  ["geas-screening", { law: "ScreeningVO", id: "5" }],
  ["geas-eurodac", { law: "EurodacVO", id: "15" }],
  ["geas-aufnahme", { law: "AufnahmeRL", id: "19" }],
  ["geas-rueckkehrgrenze", { law: "RückkehrgrenzVO", id: "4" }],
  ["geas-krise", { law: "KrisenVO", id: "10" }],
  ["geas-neuansiedlung", { law: "NeuansiedlungsVO", id: "5" }],
  ["ki-einstufung", { law: "KI-VO", id: "113" }],
  ["ki-einstufung", { law: "KI-VO", id: "Anhang III" }],
  ["ki-aufsicht", { law: "KI-VO", id: "85" }],
  ["ki-aufsicht", { law: "KI-VO", id: "101" }],
  ["materiell", { law: "KI-VO", id: "50" }],
  ["asyl-leistungen", { law: "AsylbLG", id: "4", procedure: "sg" }],
  ["pflege-pruefung", { law: "SGB XI", id: "15" }],
  ["pflegekasse", { law: "SGB XI", id: "18c" }],
  ["pflege-widerspruch", { law: "SGG", id: "84", topic: "pflege-bescheid" }],
  ["pflege-widerspruch", { law: "SGB XI", id: "14", topic: "pflege-bescheid" }],
  ["pflege-privat", { law: "SGB XI", id: "23", topic: "pflege-privat" }],
  ["pflege-privat-gericht", { law: "SGG", id: "54", topic: "pflege-privat" }],
  ["sg-eil", { law: "SGG", id: "86b", topic: "pflege-privat" }],
  ["hilfe-pflege", { law: "SGB XII", id: "63" }],
  ["haeusliche-krankenpflege", { law: "SGB V", id: "37" }],
  ["zivil", { law: "WBVG", id: "10", procedure: "zivil" }],
  ["arb", { law: "PflegeZG", id: "3", procedure: "arb" }],
  ["materiell", { law: "FPfZG", id: "3", procedure: "arb" }],
  ["betreuung", { law: "BGB", id: "1814" }],
  ["betreuung", { law: "FamFG", id: "278" }],
  ["sozial-widerspruch", { law: "SGG", id: "78", topic: "asylblg-bescheid" }],
  [
    "pflege-beruf",
    {
      law: "PflBG",
      id: "40",
      topic: "migration-pflege-qualifikation",
      procedure: "vg",
    },
  ],
];
for (const [id, ctx] of expected)
  assert.equal(resolve(ctx).id, id, JSON.stringify(ctx));
for (const p of list()) {
  assert.equal(resolve({ profile: p }), p);
  assert.equal(resolve({ profile: p.id }), get(p.id));
  assert.equal(
    p.kernel,
    ["zivil", "arb", "familie-streit", "agg-arbeit", "agg-zivil"].includes(p.id) ? "civil" : "neutral",
  );
  assert.ok(
    p.stations.length >= 3 &&
      p.summary &&
      p.label &&
      p.example &&
      p.sources.length,
  );
  assert.equal(new Set(p.stations.map((s) => s.id)).size, p.stations.length);
  for (const s of p.stations)
    assert.ok(s.label && s.question && s.kind && s.hint);
  for (const source of p.sources)
    assert.match(
      source.url,
      /^https:\/\/(?:www\.gesetze-im-internet\.de|www\.verwaltungsvorschriften-im-internet\.de|www\.echr\.coe\.int|eur-lex\.europa\.eu)\//,
    );
}
assert.equal(get("gibt-es-nicht"), undefined);
for (const [law, id] of [["KWG", 54], ["ZAG", 63]]) {
  assert.equal(caseCosts({ law, id }).court, "straf");
}
assert.equal(caseCosts({ law: "WEG", id: 44 }).court, "zivil");
assert.match(caseCosts({ law: "WEG", id: 44 }).note, /Siebeneinhalbfache.+Verkehrswert/);
assert.equal(caseCosts({ law: "WEG", id: 7 }).court, "");
assert.equal(caseCosts({ law: "AGG", id: 15 }).court, "");
assert.equal(caseCosts({ law: "AGG", id: 15, profile: "agg-arbeit" }).court, "arb");
assert.match(caseCosts({ law: "ArbGG", id: "61b" }).note, /12a Abs. 1 ArbGG/);
assert.equal(caseCosts({ law: "AGG", id: 21 }).court, "zivil");
assert.equal(caseCosts({ law: "AGG", id: 24 }).court, "");
assert.equal(caseCosts({ law: "AGG", id: 24, procedure: "vg" }).court, "vg");
assert.equal(caseCosts({ law: "BGB", id: 433 }), null);
assert.equal(caseCosts({ law: "KI-VO", id: 113 }).court, "");
assert.equal(caseCosts({ law: "KI-VO", id: 101 }).court, "");
assert.match(caseCosts({ law: "KI-VO", id: 101 }).note, /Unionsorganen/);
assert.equal(caseCosts({ law: "AsylVfVO", id: 79 }).court, "");
assert.equal(caseCosts({ law: "AMMVO", id: 84 }).court, "");
assert.equal(caseCosts({ law: "AufnahmeRL", id: 19 }).court, "");
assert.match(caseCosts({ law: "AufnahmeRL", id: 19 }).note, /Sozialrechtsweg/);
assert.equal(caseCosts({ law: "AMMVO", id: 43 }).court, "vg");
assert.equal(caseCosts({ law: "AsylVfVO", id: 68 }).court, "vg");
assert.match(caseCosts({ law: "AsylVfVO", id: 68 }).note, /§ 83b AsylG/);
console.log(
  list().length +
    " Relationsprofile und " +
    expected.length +
    " Kontextzuordnungen geprüft.",
);
