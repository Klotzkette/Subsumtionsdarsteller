// Strafnormen aus der Direktwahl und ihre Rechtsfolgen über den produktiven Baum.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const app = vm.createContext({});
app.window = app;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  if (file === "klick.js") continue;
  vm.runInContext(read(file), app, { filename: file });
}
const model = app.KlickModell;
const entries = app.GRUNDLAGEN_STRAF.flatMap((group) => group.items);
assert.ok(entries.length >= 24);
function path(entry) {
  const found = model
    .paths(entry.law, entry.id)
    .filter((schema) => schema.title.startsWith(entry.path));
  assert.equal(found.length, 1, entry.label);
  return found[0];
}
for (const item of entries) {
  assert.equal(item.law, "StGB");
  assert.ok(model.lookup(item.law, item.id));
  assert.ok(item.basis.includes(item.id));
  const schema = path(item);
  assert.equal(model.groupStatus(schema.checks, "p", {}), "unknown");
}
// Unnummerierte Links öffnen den neuen Baum, die frühere Variante bleibt an Index 0.
for (const [id, priorTitle] of [
  ["242", "Diebstahl · Tatbestand"],
  ["223", "Vorsätzliche Körperverletzung · Tatbestand"],
  ["263", "Betrug · Tatbestand"],
]) {
  const schemas = model.paths("StGB", id);
  assert.equal(schemas[0].title, priorTitle);
  const main = path(entries.find((entry) => entry.id === id));
  assert.equal(schemas[model.defaultIndex("StGB", id)], main);
  assert.equal(schemas.filter((schema) => schema.standardpfad).length, 1);
}
function fill(node, key, answers) {
  if (node.all)
    node.all.forEach((child, index) => fill(child, key + "." + index, answers));
  else if (node.any) fill(node.any[0], key + ".0", answers);
  else answers[key] = "yes";
}
const status = (s, a) => model.groupStatus(s.checks, "p", a);
function subcategory(schema, steps, expected) {
  const input = {};
  fill(schema.checks[0], "p0", input);
  assert.equal(status(schema, input), "unknown");
  assert.match(schema.grundergebnis.text, expected.base);
  let node = schema.checks[1],
    key = "p1",
    active;
  for (const i of steps) {
    input[key + "-choice"] = i;
    active = model.chosenBranch(node, key, input);
    assert.ok(active);
    if (active.branch.checks) {
      node = active.branch.checks[0];
      key = active.prefix + "0";
    }
  }
  assert.equal(status(schema, input), "yes");
  assert.match(active.branch.conclusion, expected.exact);
  assert.equal(model.conclusionFor(schema, input), active.branch.conclusion);
  return input;
}
const theft = path(entries.find((e) => e.id === "242"));
const tst = (picked, exact) =>
  subcategory(theft, picked, { base: /§ 242 Abs. 1/, exact });
tst([0], /§ 242 Abs. 1 StGB/);
tst([1, 1], /Raum-Regelbeispiel.*nicht/);
tst([1, 0, 0], /§ 243 Abs. 2 StGB schließt/);
tst(
  [1, 0, 1, 0],
  /besonders schweren Fall nach § 243 Abs. 1 Satz 1 und Satz 2 Nr. 1/,
);
tst([1, 0, 1, 1], /Indizwirkung.*entkräftet/);
tst([2, 0, 1], /§ 244 Abs. 1 Nr. 3 StGB/);
const apartment = tst([2, 0, 0], /§ 244 Abs. 1 Nr. 3 und Abs. 4 StGB/);
delete apartment["p1.b2.0.b0.0-choice"];
assert.equal(status(theft, apartment), "unknown");
apartment["p1-choice"] = 0;
assert.equal(status(theft, apartment), "yes"); // Die offene Wohnungsfrage ist im Grundfall unerheblich.
apartment["p0.0"] = "no";
assert.equal(status(theft, apartment), "no"); // Ohne fremde Sache trägt keine Raumvariante.
tst([3, 0, 0, 0], /§ 244a Abs. 1 StGB/);
tst([3, 0, 0, 1], /§ 244 Abs. 1 Nr. 2 StGB/);
tst([3, 0, 1], /§ 242 Abs. 1.*Mitwirkung/);
const bodily = path(entries.find((e) => e.id === "223"));
subcategory(bodily, [4, 0], {
  base: /§ 223 Abs. 1/,
  exact: /§ 224 Abs. 1 Nr. 4/,
});
subcategory(bodily, [4, 1], {
  base: /§ 223 Abs. 1/,
  exact: /§ 223 Abs. 1 StGB.*verneint/,
});

const fraud = path(entries.find((e) => e.id === "263"));
const input = { "p0-choice": 0 };
fill(fraud.checks[0].branches[0].checks[0], "p0.b0.0", input);
fill(fraud.checks[1], "p1", input);
assert.equal(status(fraud, input), "yes");
input["p0-choice"] = 1;
assert.equal(status(fraud, input), "unknown");
fill(fraud.checks[0].branches[1].checks[0], "p0.b1.0", input);
assert.equal(status(fraud, input), "yes");
assert.match(
  model.chosenBranch(fraud.checks[0], "p0", input).branch.conclusion,
  /§ 263a Abs. 1/,
);
assert.match(model.conclusionFor(fraud, input), /§ 263a Abs. 1/);
input["p0-choice"] = 0;
assert.match(model.conclusionFor(fraud, input), /§ 263 Abs. 1/);
console.log(
  entries.length +
    " materiell-strafrechtliche Einstiege sowie offene, bejahte und verneinte Grund- und Zusatzmerkmale geprüft.",
);
