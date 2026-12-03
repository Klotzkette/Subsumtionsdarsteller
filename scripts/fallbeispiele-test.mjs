// Confirm that the published teaching cases resolve on their real assessment
// paths. A renamed or removed element must not silently explain another fact.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const context = vm.createContext({});
context.window = context;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (file.startsWith("data/") || ["generic.js", "regelpruefung.js", "klick-modell.js", "fallbeispiele.js", "alltagsintake.js"].includes(file))
    new vm.Script(read(file), {filename: file}).runInContext(context);
}
const {KlickModell: M, Fallbeispiele: gallery, NORMALFALL_BEISPIELE: cases} = context;
assert.equal(gallery.list().length, cases.length);
const seen = new Set();
const urls = new Set();
const covered = new Set();
let questionCount = 0;
for (const example of cases) {
  const {law, id, title, change} = example;
  const slug = [law, id, title].join("/");
  assert.ok(!seen.has(slug), slug);
  seen.add(slug);
  const schema = M.paths(law, id).find(path => path.title === title);
  assert.ok(schema, "Missing assessment: " + slug);
  assert.ok(M.lookup(law, id)?.text, slug);
  const answers = Object.fromEntries(example.facts.map(fact => [fact.key, fact.value]));
  assert.equal(Object.keys(answers).length, example.facts.length, slug + " duplicate key");
  const elements = new Map();
  function visit(node, key) {
    elements.set(key, node);
    if (node.branches) {
      elements.set(key + "-choice", node);
      const selected = M.chosenBranch(node, key, answers);
      assert.ok(selected?.branch, slug + ": branch " + key);
      selected.branch.checks?.forEach((child, j) => visit(child, selected.prefix + j));
    } else {
      (node.any || node.all)?.forEach((child, j) => visit(child, key + "." + j));
    }
  }
  schema.checks.forEach((node, i) => visit(node, "p" + i));
  const {area, situation, questions} = example.intake;
  assert.ok(context.AlltagsIntake.areas[area], slug + " unknown area");
  assert.ok(situation[0] && situation[1], slug);
  covered.add(area);
  const v = M.paths(law, id).findIndex(path => path.title === title);
  const url = "#intake/" + area + "/" + encodeURIComponent(law) + ":" + encodeURIComponent(id) + "~" + v;
  assert.equal(context.AlltagsIntake.parse(url)?.example, example, url);
  assert.ok(!urls.has(url), url);
  urls.add(url);
  assert.ok(questions.length >= 1 && questions.length <= 3, slug);
  assert.equal(new Set(questions.map(q => q.key)).size, questions.length, slug);
  for (const q of questions) {
    questionCount++;
    const node = elements.get(q.key);
    assert.match(q.key, /^p\d+(?:\.\d+)*$/, slug + " intake must not choose a branch");
    assert.ok(node && !node.branches && !node.any && !node.all, slug + " intake must map to a leaf");
    assert.ok(example.facts.some(f => f.key === q.key && f.label === node.label), slug + " intake label");
    assert.ok(q.text[0] && q.text[1], slug);
  }
  for (const fact of example.facts) {
    assert.equal(elements.get(fact.key)?.label, fact.label, slug + ": " + fact.key);
    assert.ok(fact.de && fact.en && fact.labelEn);
    const remaining = {...answers};
    delete remaining[fact.key];
    assert.equal(M.groupStatus(schema.checks, "p", remaining), "unknown", slug + ": redundant fact " + fact.key);
  }
  assert.equal(M.groupStatus(schema.checks, "p", answers), "yes", slug);
  for (const key of Object.keys(change.answers)) assert.ok(Object.hasOwn(answers, key), slug + ": " + key);
  assert.equal(M.groupStatus(schema.checks, "p", {...answers, ...change.answers}), "no", slug);
  for (const pair of [example.label, example.question, example.story, example.result, change.question, change.result])
    assert.ok(pair[0]?.length && pair[1]?.length, slug);
  const rendered = gallery.render(law, id, schema);
  assert.ok(rendered.includes('data-status="yes"') && rendered.includes('data-status="no"'), slug);
  assert.equal(gallery.render(law, id, {...schema, title: ""}), "", slug);
}
// Specifically check provisions supporting the legal distinctions used in
// the changed offers, setoff example, possessory defense, and mistake of fact.
for (const [law, id, passage] of [
  ["BGB", "150", "mit einem neuen Antrag"], ["BGB", "986", "zum Besitz berechtigt"],
  ["BGB", "309", "mit einer unbestrittenen oder rechtskräftig festgestellten Forderung aufzurechnen"],
  ["BGB", "306", "gesetzlichen Vorschriften"], ["BGB", "387", "gleichartig"],
  ["StGB", "16", "handelt nicht vorsätzlich"], ["GwG", "43", "unabhängig vom Wert des betroffenen Vermögensgegenstandes"],
]) assert.ok(M.lookup(law, id)?.text.includes(passage), law + " " + id + ": source text");
console.log(cases.length + " Normalfälle und " + cases.length + " Abwandlungen gegen ihre echten Prüfmerkmale und Modellergebnisse geprüft.");
assert.equal(covered.size, Object.keys(context.AlltagsIntake.areas).length);
for (const area of covered) assert.equal(context.AlltagsIntake.parse("#intake/" + area).area, area);
for (const hash of ["", "#start", "#intakes", "#intake/", "#intake/zivil/X:1~0", "#intake/toString"]) assert.equal(context.AlltagsIntake.parse(hash), null);
console.log(questionCount + " Intake-Fragen und " + urls.size + " eindeutige Situationsadressen in " + covered.size + " Lebensbereichen geprüft.");
