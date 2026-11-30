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

// Validate every picker target and every new statute-specific path.
const engine = context.KlickModell;
let additional = 0,
  editorial = 0;
for (const [law, catalog] of Object.entries(context.GESETZE)) {
  assert.ok(catalog.source && catalog.stand && catalog.norms.length);
  assert.equal(
    new Set(catalog.norms.map((n) => n.id)).size,
    catalog.norms.length,
  );
  additional += catalog.norms.length;
  for (const norm of catalog.norms) {
    assert.ok(
      norm.text && norm.url && engine.paths(law, norm.id).length,
      law + ":" + norm.id,
    );
  }
}
function inspectClick(node, law) {
  assert.ok(node.label && (node.question || node.any || node.all));
  for (const ref of [node.ref, ...(node.refs || [])].filter(Boolean)) {
    const [l, id] = String(ref).includes(":")
      ? String(ref).split(":")
      : [law, String(ref)];
    assert.ok(engine.lookup(l, id), "Unbekannter Verweis " + l + " " + id);
  }
  (node.all || node.any || []).forEach((n) => inspectClick(n, law));
}
for (const [law, book] of Object.entries(context.KLICK_PFADE)) {
  for (const [id, variants] of Object.entries(book)) {
    assert.ok(engine.lookup(law, id));
    editorial += variants.length;
    for (const path of variants) {
      assert.ok(
        path.title && path.obersatz && path.conclusion && path.checks.length,
      );
      path.checks.forEach((n) => inspectClick(n, law));
    }
  }
}
for (const groups of Object.values(engine.goals))
  for (const [, choices] of groups) {
    for (const [, law, id, title] of choices) {
      assert.ok(engine.lookup(law, id), "Ungültige Auswahl " + law + " " + id);
      if (title)
        assert.ok(
          engine.paths(law, id).some((s) => s.title.startsWith(title)),
          law + " " + id + " Variante " + title,
        );
    }
  }
assert.equal(engine.combine(["unknown", "yes"], true), "yes");
assert.equal(engine.combine(["unknown", "no"]), "no");
assert.equal(engine.combine(["disputed", "yes"]), "disputed");
assert.equal(engine.combine(["unknown", "yes"]), "unknown");
assert.equal(engine.combine(["disputed", "no"], true), "disputed");
console.log("Weitere Normen und Anlagen:", additional, "Fachpfade:", editorial);
