// Run from any directory with Node.js 20 or later.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("../", import.meta.url);
const read = (name) => readFileSync(new URL(name, root), "utf8");
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(
  (m) => m[1],
);
const context = vm.createContext({});
context.window = context;
for (const file of scripts) {
  const script = new vm.Script(read(file), { filename: file });
  if (file !== "klick.js") script.runInContext(context);
}
const {
  BGB_NORMS: norms,
  BGB_SCHEMAS: original,
  BGB_BOOKS: books,
  BGB_DEFENSES: defenses,
} = context;
const ids = new Set(norms.map((n) => n.id));
assert.equal(ids.size, norms.length);
const totals = {
  norms: 0,
  curatedNorms: 0,
  curated: 0,
  passages: 0,
  worksheets: 0,
};
const counts = {};
const engine = context.KlickModell;
const isText = (s) => typeof s === "string" && s.trim().length > 0;
const nonempty = (a) => Array.isArray(a) && a.length > 0;
let decisionNodes = 0;
function checkNode(node, law, at) {
  assert.ok(node && isText(node.label), at + ": fehlende Bezeichnung");
  const here = at + " / " + node.label;
  const kinds = ["any", "all", "branches"].filter((k) => Object.hasOwn(node, k));
  assert.ok(kinds.length <= 1, here + ": widersprüchliche Knotentypen");
  const [kind] = kinds;
  if (!kind || kind === "branches") assert.ok(isText(node.question), here);
  for (const raw of [node.ref, ...(node.refs || [])].filter(Boolean)) {
    const [targetLaw, id] = String(raw).includes(":")
      ? String(raw).split(":")
      : [law, String(raw)];
    assert.ok(engine.lookup(targetLaw, id), here + ": unbekannter Verweis " + raw);
    if (node.refVariant !== undefined) {
      assert.ok(Number.isInteger(node.refVariant) && engine.paths(targetLaw, id)[node.refVariant],
        here + ": unbekannte Variante " + node.refVariant);
    }
  }
  if (!kind) return;
  assert.ok(nonempty(node[kind]), here + ": leere Gruppe");
  if (kind !== "branches") {
    node[kind].forEach((child) => checkNode(child, law, here));
    return;
  }
  decisionNodes++;
  assert.ok(node.branches.length >= 2, here + ": Auswahl ohne Alternative");
  const labels = new Set();
  for (const branch of node.branches) {
    assert.ok(isText(branch.label) && !labels.has(branch.label), here + ": ungültige Auswahl");
    labels.add(branch.label);
    const name = here + " / " + branch.label;
    if (branch.source) {
      assert.ok(branch.source.length === 2 && isText(branch.source[0]) &&
        /^https?:\/\//.test(branch.source[1]), name + ": ungültige Quelle");
    }
    if (Object.hasOwn(branch, "outcome")) {
      assert.ok(["yes", "no", "unknown", "disputed"].includes(branch.outcome), name);
      assert.equal(branch.checks, undefined, name + ": Prüfmerkmale durch festen Ausgang verdeckt");
    } else {
      assert.ok(nonempty(branch.checks), name + ": Folgeprüfung fehlt");
      branch.checks.forEach((child) => checkNode(child, law, name));
    }
  }
}
function checkPath(path, law, id) {
  const at = engine.citation(law, id) + " / " + path.title;
  assert.ok([path.title, path.obersatz, path.conclusion].every(isText) && nonempty(path.checks), at);
  path.checks.forEach((node) => checkNode(node, law, at));
}
for (const book of Object.values(books))
  for (const id of Object.keys(book))
    assert.ok(ids.has(id), "Ungültige Norm § " + id);
for (const n of norms) {
  const old = original[n.id] || [],
    legacy = context.genericSchema(n);
  const authored = [
    ...old,
    ...legacy.filter(
      (v) => !v.isWorksheet && !old.some((c) => c.title === v.title),
    ),
    ...Object.values(books).flatMap((book) => book[n.id] || []),
  ];
  const worksheets = legacy.filter((v) => v.isWorksheet);
  const statutory = context.statutorySchemas(n, worksheets);
  assert.ok(
    statutory.length && worksheets.length,
    "Unerschlossene Norm § " + n.id,
  );
  const stats = (counts[n.book] ||= {
    norms: 0,
    curatedNorms: 0,
    curated: 0,
    passages: 0,
    worksheets: 0,
  });
  for (const tally of [stats, totals]) {
    tally.norms++;
    tally.curatedNorms += Number(authored.length > 0);
    tally.curated += authored.length;
    tally.passages += statutory.length;
    tally.worksheets += worksheets.length;
  }
  if (
    (parseInt(n.id) >= 305 && parseInt(n.id) <= 310) ||
    /^675[c-z]$|^676[a-c]?$/.test(n.id)
  )
    assert.ok(
      authored.length,
      "Fachlicher Schwerpunkt ohne Einzelprüfung § " + n.id,
    );
  for (const path of [...authored, ...statutory, ...worksheets]) {
    assert.ok(
      path.title && path.obersatz && path.conclusion && path.checks.length,
      "Unvollständiges Schema § " + n.id,
    );
    checkPath(path, "BGB", n.id);
  }
}
defenses.forEach((d) => checkPath(d, "BGB", d.id));
JSON.parse(read("github-auftrag.json"));
console.table(counts);
console.log(totals);

// Check the complete compiled catalogue and the source-to-picker wiring.
let additional = 0, editorial = 0;
for (const [law, catalog] of Object.entries(context.GESETZE)) {
  assert.ok(catalog.source && catalog.stand && nonempty(catalog.norms));
  assert.equal(new Set(catalog.norms.map((n) => n.id)).size, catalog.norms.length);
  additional += catalog.norms.length;
  for (const norm of catalog.norms) {
    const variants = engine.paths(law, norm.id);
    assert.ok(norm.text && norm.url && nonempty(variants), law + ":" + norm.id);
    for (const path of variants) {
      checkPath(path, law, norm.id);
      if (law === "GG" && path.statutory) {
        const prefix = /^\d/.test(norm.id) ? "Art. " : "";
        assert.ok(path.sourceLabel.startsWith(prefix + norm.id), path.sourceLabel);
        assert.ok(!path.sourceLabel.startsWith("§"), path.sourceLabel);
      }
    }
  }
}
for (const registry of [context.KLICK_PFADE, context.STREITFRAGEN]) {
  for (const [law, book] of Object.entries(registry)) {
    for (const [id, paths] of Object.entries(book)) {
      assert.ok(engine.lookup(law, id), law + ":" + id);
      const visible = engine.paths(law, id);
      for (const path of paths) {
        assert.ok(visible.includes(path), "Nicht erreichbar: " + law + " " + id + " " + path.title);
        if (law === "BGB") checkPath(path, law, id);
      }
      editorial += paths.length;
    }
  }
}
const europeanPublicLaws = ["KI-VO", "AsylVfVO", "AnerkennungsVO", "AMMVO", "ScreeningVO", "ScreeningÄndVO", "EurodacVO", "RückkehrgrenzVO", "KrisenVO", "AufnahmeRL", "NeuansiedlungsVO"];
const scopes = {
  civil: ["WEG", "AGG", "WBVG", "PflegeZG", "FPfZG", "BGB", "HGB", "GmbHG", "AktG", "InsO", "ZPO", "StaRUG", "UWG", "GWB", "GVG", "RVG", "GKG", "FamGKG", "GNotKG", "GvKostG", "JVEG", "ArbGG", "KSchG", "FamFG", "PatKostG", "PatG",
    "MarkenG", "DesignG", "MaBV", "AbschlagsV", "HOAI", "BetrKV", "HeizkostenV", "WoFlV", "EGBGB"],
  criminal: ["StGB", "StPO", "StVollzG", "OWiG", "WiStG"],
  public: ["AufenthG", "AufenthV", "AsylG", "AsylbLG", "FreizügG/EU", "StAG", "AZRG", "BeschV", "IntV", ...europeanPublicLaws, "SGB I", "SGB V", "SGB IX", "SGB X", "SGB XI", "SGB XII", "PflBG", "KWG", "ZAG", "WpIG", "GG", "VwVfG", "VwGO", "FGO", "AO", "SGG", "SGB VI", "BVerfGG", "UVgO"],
  aml: ["GwG"],
};
assert.deepEqual(Object.keys(engine.areas).sort(), Object.keys(scopes).sort());
assert.deepEqual(Object.keys(engine.goals).sort(), Object.keys(scopes).sort());
for (const [scope, expectedLaws] of Object.entries(scopes)) {
  assert.match(html, new RegExp('<a id="' + scope + '"'));
  const area = engine.areas[scope];
  assert.ok(isText(area.heading) && area.parties.length === 2 && area.parties.every(isText));
  assert.ok(nonempty(area.roles) && area.roles.every(isText));
  for (const law of expectedLaws) {
    assert.ok(engine.laws[law], "Gesetz fehlt: " + law);
    assert.equal(engine.scope(law), scope, law);
  }
  for (const [groupLabel, choices] of engine.goals[scope]) {
    assert.ok(isText(groupLabel) && nonempty(choices));
    for (const [label, law, id, title] of choices) {
      assert.ok(isText(label) && engine.lookup(law, id), "Ungültige Auswahl " + law + " " + id);
      assert.equal(engine.scope(law), scope, "Falsch zugeordneter Einstieg: " + label);
      const path = title
        ? engine.paths(law, id).find((p) => p.title.startsWith(title))
        : engine.paths(law, id)[engine.defaultIndex(law, id)];
      assert.ok(path, "Fehlende Variante: " + law + " " + id + " " + (title || ""));
    }
  }
}
assert.equal(engine.citation("GG", "19"), "Art. 19 GG");
assert.equal(engine.citation("EGBGB", "229 § 51"), "Art. 229 § 51 EGBGB");
assert.match(engine.lookup("EGBGB", "229 § 51").text, /31\. März 2020/);
assert.match(engine.lookup("EGBGB", "244").text, /Abschlagszahlungen/);
assert.match(engine.lookup("HeizkostenV", "9").text, /B = Q \/ Hᵢ/);
assert.ok(engine.lookup("HOAI", "35").tables.some((table) => table.rows.length > 5));
assert.equal(engine.citation("GG", "20a"), "Art. 20a GG");
assert.equal(engine.citation("GG", "Präambel"), "Präambel GG");
assert.equal(engine.citation("VwGO", "80a"), "§ 80a VwGO");
for (const law of ["WEG", "AGG", ...europeanPublicLaws]) {
  const domain = context.GrundlagenWahl.domainFor(law);
  const entries = context.GrundlagenWahl.list(domain).flatMap(group => group.items);
  for (const norm of engine.laws[law].norms) {
    assert.ok(entries.some(item => item.law === law && item.id === norm.id),
      "Vorschrift in der Direktwahl nicht erreichbar: " + law + " " + norm.id);
  }
}
assert.equal(engine.combine(["unknown", "yes"], true), "yes");
assert.equal(engine.combine(["unknown", "no"]), "no");
assert.equal(engine.combine(["disputed", "yes"]), "disputed");
assert.equal(engine.combine(["unknown", "yes"]), "unknown");
assert.equal(engine.combine(["disputed", "no"], true), "disputed");

// A selection is independent of answers in its siblings, even under AND/OR.
const leaf = {label:"Merkmal", question:"Erfüllt?"};
const decision = {label:"Variante", question:"Welcher Fall?", branches:[
  {label:"Erster Fall", checks:[{label:"Alternativen", any:[leaf, leaf]}, leaf]},
  {label:"Zweiter Fall", checks:[leaf]},
  {label:"Fester Abschluss", outcome:"no"},
]};
const tree = [{label:"Gesamtprüfung", all:[leaf, decision]}];
const answers = {p0: "yes", "p0.0": "yes", "p0.1": "yes"};
const status = () => engine.groupStatus(tree, "p", answers);
assert.equal(status(), "unknown", "Ein Altwert am Entscheidungsknoten ist keine Auswahl");
for (const value of [-1, 17, "0", null]) {
  answers["p0.1-choice"] = value;
  assert.equal(status(), "unknown");
}
answers["p0.1-choice"] = 0;
assert.equal(status(), "unknown");
answers["p0.1.b0.0.0"] = "disputed";
answers["p0.1.b0.0.1"] = "no";
answers["p0.1.b0.1"] = "yes";
assert.equal(status(), "disputed");
answers["p0.1.b0.0.1"] = "yes";
assert.equal(status(), "yes");
answers["p0.1-choice"] = 1;
assert.equal(status(), "unknown");
answers["p0.1.b1.0"] = "no";
assert.equal(status(), "no");
answers["p0.1-choice"] = 2;
assert.equal(status(), "no");
answers["p0.1-choice"] = -1;
assert.equal(status(), "unknown");
answers["p0.1-choice"] = 0;
assert.equal(status(), "yes");

// Exercise the actual change handler, storage writer and reload path with
// dependency-free adapters for the DOM and localStorage.
const source = read("klick.js");
const stored = new Map();
const dispute = context.STREITFRAGEN.BGB["145"][0];
const variant = engine.paths("BGB", "145").indexOf(dispute);
const key = "p" + dispute.checks.findIndex((n) => n.branches);
function openCase() {
  const elements = new Map(), events = {};
  const element = () => ({
    innerHTML: "", dataset: {}, setAttribute() {}, remove() {}, focus() {},
    querySelector() { return null; }, querySelectorAll() { return []; }, scrollIntoView() {},
    insertAdjacentHTML(_, markup) { this.innerHTML += markup; },
  });
  const document = {
    documentElement: {dataset:{}},
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element());
      return elements.get(id);
    },
    addEventListener(type, handler) { events[type] = handler; },
    querySelectorAll() { return []; },
    querySelector() { return element(); },
  };
  const app = vm.createContext({
    document, location: {hash: "#BGB:145~" + variant},
    matchMedia: () => ({matches: false}),
    localStorage: {
      getItem: (key) => stored.get(key) ?? null,
      setItem: (key, value) => stored.set(key, value),
    },
    window: {KlickModell: engine, Gesetzessprache: context.Gesetzessprache, MERKMALSHILFEN: context.MERKMALSHILFEN,
      BGB_DEFENSES: defenses, Folgepruefung: context.Folgepruefung, Folgeauswahl: {mount() {}}, addEventListener() {}},
  });
  vm.runInContext(source, app, {filename:"klick.js"});
  events.click({target:{ dataset:{view:"menus"}, matches:()=>false, hasAttribute:()=>false, closest() { return this; } }});
  return {
    choose(value) { events.change({target:{dataset:{branch:key},value:String(value)}}); },
    answer(key, value) { events.change({target:{dataset:{answer:key},value}}); },
    result(value) { assert.ok(elements.get("outcome").innerHTML.includes("click-result " + value + '"'), "Unerwarteter Ergebnisstatus: " + value); },
    checks() { return elements.get("checks").innerHTML; },
  };
}
let app = openCase();
app.result("unknown");
app.choose(1);
app.result("unknown");
app.answer("p0", "yes");
app.answer("p1", "disputed");
app.result("disputed");
for (const [i, node] of dispute.checks.entries()) if (!node.branches) app.answer("p" + i, "yes");
app.choose(0);
const branch = dispute.checks.find((n) => n.branches).branches[0];
for (const [i] of branch.checks.entries()) app.answer(key + ".b0." + i, "yes");
app.result("yes");
app.choose(1);
app.result("no");
assert.ok(!app.checks().includes('data-answer="' + key + '.b0.0"'));
app = openCase();
app.result("no");
app.choose(-1);
app.result("unknown");
app = openCase();
app.result("unknown");
app.choose(0);
app.result("yes");
assert.ok(app.checks().includes('data-answer="' + key + '.b0.0"'));

console.log("Weitere Normen und Anlagen:", additional, "Fachpfade einschließlich Streitfragen:", editorial);
console.log("Geprüfte Auswahlknoten:", decisionNodes, "Prüfbereiche:", Object.keys(scopes).length);
