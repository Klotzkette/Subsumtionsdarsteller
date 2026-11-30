// Use the production picker, DOM click handlers, data and model without a browser dependency.
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (["klick.js", "gerichtskosten.js"].includes(file)) continue;
  vm.runInContext(read(file), app, { filename: file });
}
const guide = app.SemantikStart;
const model = app.KlickModell;
const doc = { createElement: (tag) => new Element(tag) };
class Element {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.events = {};
    this.textContent = "";
    this.ownerDocument = doc;
  }
  append(...nodes) {
    this.children.push(...nodes);
  }
  prepend(...nodes) {
    this.children.unshift(...nodes);
  }
  replaceChildren(...nodes) {
    this.children = nodes;
  }
  addEventListener(event, handler) {
    this.events[event] = handler;
  }
  focus() {}
  *walk() {
    yield this;
    for (const child of this.children) yield* child.walk();
  }
}
const container = new Element("main");
let opened = null;
const control = guide.mount(container, {
  onOpen: (value) => {
    assert.equal(opened, null);
    opened = value;
  },
});
const buttons = () =>
  [...container.walk()].filter((n) => n.tagName === "BUTTON");
function click(text) {
  const match = buttons().filter((b) => b.textContent === text);
  assert.equal(match.length, 1, "Fehlende oder mehrdeutige Wahl: " + text);
  assert.ok(!match[0].disabled);
  match[0].events.click();
}
const labels = {
  law: "Rechtsfrage prüfen",
  costs: "Nur Gerichtskosten",
  both: "Rechtsfrage und Gerichtskosten",
};
const knownCourts = new Set(
  [
    app.GerichtskostenFach,
    app.GerichtskostenOrdentlich,
    app.GerichtskostenPatent,
  ].flatMap((p) => Array.from(p.courts, (c) => c.value)),
);
const used = new Set();
function checkOpened(context, mode, key, court = context.procedure) {
  assert.ok(opened);
  const target = guide.resolve(key);
  for (const prop of ["law", "id", "variant", "scope"])
    assert.equal(opened[prop], target[prop]);
  assert.equal(opened.mode, mode);
  assert.equal(opened.procedure, court);
  assert.ok(
    knownCourts.has(court) ||
      (court === null && context.procedure === null),
    "Unbekannter Gerichtskostenbereich " + court,
  );
  assert.equal(opened.topic, context.id);
  assert.equal(opened.companions.length, context.targets.length - 1);
  assert.ok(
    !opened.answers,
    "Thematische Auswahl darf keine Tatsachen vorbefüllen",
  );
  for (const other of opened.companions)
    assert.ok(model.paths(other.law, other.id)[other.variant], other.label);
  assert.equal(buttons()[0].textContent, "Ich kenne den Sachverhalt");
  used.add(target.law + ":" + target.id + "~" + target.variant);
  opened = null;
}
function chooseTarget(context, mode, idx) {
  const key = context.targets[idx],
    target = guide.resolve(key);
  click(labels[mode]);
  if (mode !== "law" && context.clarifyCourt)
    click("Verwaltungsgerichtliches Verfahren gegen eine Aufsichtsmaßnahme");
  if (mode !== "costs" && context.targets.length > 1) {
    assert.equal(opened, null);
    click(target.label + " · " + model.citation(target.law, target.id));
  }
  checkOpened(context, mode, key);
}
let examples = 0;
for (const group of guide.examples) {
  for (const context of group.cases) {
    examples++;
    for (const mode of Object.keys(labels)) {
      const length = mode === "costs" ? 1 : context.targets.length;
      for (let i = 0; i < length; i++) {
        click("Ich kenne den Sachverhalt");
        if (group.topics?.length) click(guide.topicLabels[group.topics[0]]);
        click(group.label);
        click(context.label);
        assert.equal(opened, null);
        chooseTarget(context, mode, i);
      }
    }
  }
}
for (const [court, entry] of Object.entries(guide.proceedings)) {
  click("Ich möchte nur Gerichtskosten berechnen");
  click(entry.label);
  checkOpened(
    { ...entry, procedure: court, id: "verfahren-" + court },
    "costs",
    entry.targets[0],
  );
  click("Ich kenne das Verfahren");
  click(entry.label);
  chooseTarget(
    { ...entry, procedure: court, id: "verfahren-" + court },
    "both",
    0,
  );
}
// The shared and deep-linked topic entries use the same facts and never assume a court decision.
const themes = [
  ["ai-act", "KI-Verordnung und Hochrisiko-KI", "ai-act-hochrisiko-frist", "aiTiming"],
  ["geas", "Gemeinsames Europäisches Asylsystem (GEAS)", "geas-stichtag", "geasLodging"],
  [
    "migration",
    "Migration, Aufenthalt und Asyl",
    "asylg-bescheid",
    "asylumClaim",
  ],
  [
    "pflege",
    "Pflege, Pflegegrad und Angehörige",
    "pflege-bescheid",
    "careObjection",
  ],
];
const aiDeadline = guide.resolve("aiTiming");
assert.equal(aiDeadline.law, "KI-VO");
assert.equal(aiDeadline.id, "113");
const geasDeadline = guide.resolve("geasLodging");
assert.equal(geasDeadline.law, "AsylVfVO");
assert.equal(geasDeadline.id, "79");
const jurisdictionDate = guide.resolve("geasRegistration");
assert.equal(jurisdictionDate.law, "AMMVO");
assert.equal(jurisdictionDate.id, "84");
for (const group of guide.examples) {
  for (const scenario of group.cases) {
    if (
      [
        "ai-act-hochrisiko-frist",
        "geas-stichtag",
        "ai-act-asylverfahren",
        "geas-aufnahmebedarf",
        "geas-aussengrenze",
      ].includes(scenario.id)
    )
      assert.equal(scenario.procedure, null, scenario.id);
    if (scenario.id === "geas-asylbescheid")
      assert.equal(scenario.procedure, "vg", scenario.id);
  }
}
for (const [topic, label, caseId, targetKey] of themes) {
  const group = guide.examples.find((g) =>
    g.cases.some((c) => c.id === caseId),
  );
  const scenario = group.cases.find((c) => c.id === caseId);
  assert.ok(group.topics.includes(topic));
  assert.equal(control.openTopic(topic), true);
  assert.ok(
    !buttons().some(
      (button) => button.textContent === "Kauf, Zahlung oder Rückzahlung",
    ),
  );
  click("Zurück");
  click(label);
  click(group.label);
  click(scenario.label);
  chooseTarget(scenario, "both", scenario.targets.indexOf(targetKey));
}
assert.equal(control.openTopic("unbekannt"), false);
// A private-employer application and a refused consumer contract go to different courts.
const allCases = guide.examples.flatMap((group) => group.cases);
for (const [id, procedure, law, norm] of [
  ["weg-beschluss", "zivil", "WEG", "44"],
  ["weg-einsicht", "zivil", "WEG", "18"],
  ["weg-ladestation", "zivil", "WEG", "20"],
  ["agg-bewerbung", "arb", "AGG", "15"],
  ["agg-zugang", "zivil", "AGG", "21"],
  ["agg-hotel", "zivil", "AGG", "21"],
]) {
  const example = allCases.find((c) => c.id === id);
  const openedCase = guide.result(example, "both", example.targets[0]);
  assert.deepEqual([openedCase.procedure, openedCase.law, openedCase.id], [procedure, law, norm]);
}
const privateInsurance = guide.examples
  .flatMap((group) => group.cases)
  .find((c) => c.id === "pflege-privat");
assert.equal(privateInsurance.procedure, "sg");
assert.ok(!privateInsurance.targets.includes("socialPrior"));
const careFamily = guide.examples.find(
  (group) =>
    group.topics?.includes("migration") && group.topics?.includes("pflege"),
);
assert.ok(
  careFamily.cases.some(
    (c) =>
      c.targets.includes("recognitionThird") &&
      c.targets.includes("skilledTrade"),
  ),
);
// Uncertain factual context never silently selects an administrative court.
const aml = guide.examples
  .flatMap((g) => g.cases)
  .find((c) => c.id === "verdachtsmeldung");
click("Ich kenne den Sachverhalt");
click("Kundenprüfung, Geldwäscheverdacht oder Aufsicht nach dem GwG");
click(aml.label);
click(labels.costs);
assert.equal(opened, null);
click("Gerichtliches Bußgeldverfahren");
checkOpened(aml, "costs", aml.targets[0], "owi");
click("Ich kenne das Verfahren");
click(guide.proceedings.sg.label);
click("Zurück");
assert.ok(buttons().some((b) => b.textContent === guide.proceedings.sg.label));
control.reset();
assert.equal(opened, null);
click("Ich kenne das Gesetz oder die Norm");
const [law, norm] = [...container.walk()].filter((n) => n.tagName === "SELECT");
const open = buttons().find((b) => b.textContent === "Vorschrift öffnen");
assert.ok(norm.disabled && open.disabled);
law.value = "GG";
law.events.change();
assert.ok(!norm.disabled && open.disabled);
norm.value = "19";
norm.events.change();
click("Vorschrift öffnen");
assert.equal(opened.law, "GG");
assert.equal(opened.id, "19");
assert.equal(opened.mode, "law");
assert.equal(opened.procedure, null);
console.log(
  examples +
    " konkrete Sachverhalte, " +
    Object.keys(guide.proceedings).length +
    " Verfahrenseinstiege und " +
    used.size +
    " Rechtsziele über die tatsächlichen Schaltflächen geprüft.",
);
