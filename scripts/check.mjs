// Run from any directory with Node.js 20 or later.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("../", import.meta.url);
const read = (name) => readFileSync(new URL(name, root), "utf8");
const scripts = [...read("index.html").matchAll(/<script src="([^"]+)"/g)].map(
  (m) => m[1],
);
const context = vm.createContext({});
context.window = context;
for (const file of scripts) {
  const script = new vm.Script(read(file), { filename: file });
  if (file !== "app.js") script.runInContext(context);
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
function checkNode(node) {
  assert.ok(node.label);
  const children = node.any || node.all;
  if (children) {
    assert.ok(children.length);
    children.forEach(checkNode);
  } else assert.ok(node.question);
  for (const id of [node.ref, ...(node.refs || [])].filter(Boolean))
    assert.ok(ids.has(String(id)), "Ungültiger Verweis § " + id);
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
    path.checks.forEach(checkNode);
  }
}
defenses.forEach((d) => d.checks.forEach(checkNode));
JSON.parse(read("github-auftrag.json"));
console.table(counts);
console.log(totals);
