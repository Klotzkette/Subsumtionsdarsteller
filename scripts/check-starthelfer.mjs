// Run with node scripts/check-starthelfer.mjs from any directory.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const context = vm.createContext({});
context.window = context;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(read(file), context, { filename: file });
  if (file === "starthelfer.js") break;
}
const guide = context.Starthelfer;
const model = context.KlickModell;
assert.ok(guide && model);
assert.deepEqual(
  Object.keys(guide.scenarios).sort(),
  Object.keys(model.areas).sort(),
);
const visited = new Set();
let findings = 0;
for (const [scope, rootQuestion] of Object.entries(guide.scenarios)) {
  function checkRoute(node, depth) {
    if (node.choices) {
      assert.ok(node.question && node.choices.length >= 2);
      assert.equal(
        new Set(node.choices.map(([label]) => label)).size,
        node.choices.length,
      );
      for (const [label, next] of node.choices) {
        assert.ok(label.trim());
        checkRoute(next, depth + 1);
      }
      return;
    }
    assert.ok(depth >= 2, "Fallziel ohne zweite Sachverhaltsfrage");
    const { law, id, variant, path } = guide.resolve(node);
    assert.ok(
      path && !path.statutory,
      law + " " + id + " benötigt einen Fachpfad",
    );
    assert.equal(model.scope(law), scope);
    assert.equal(path, model.paths(law, id)[variant]);
    assert.deepEqual(Object.keys(guide.selection(node).answers), []);
    for (const [index, finding] of node.findings.entries()) {
      const { answers } = guide.selection(node, [index]);
      assert.equal(
        Object.keys(answers).length,
        finding.labels.length,
        path.title + " / " + finding.text,
      );
      for (const [key, value] of Object.entries(answers)) {
        assert.equal(value, "yes");
        let children = path.checks;
        for (const position of key.slice(1).split(".")) {
          const child = children[Number(position)];
          assert.ok(child);
          children = child.any || child.all || child.branches || [];
        }
        assert.equal(
          children.length,
          0,
          "Gruppen dürfen nicht vorbestätigt werden",
        );
      }
      findings++;
    }
    visited.add(law + ":" + id + "~" + variant);
  }
  checkRoute(rootQuestion, 0);
  const remaining = guide.possible(rootQuestion);
  assert.ok(remaining.length > 1);
  assert.equal(
    new Set(remaining.map((c) => guide.resolve(c).path)).size,
    remaining.length,
  );
}
const purchase = guide
  .possible(guide.scenarios.civil)
  .find(
    (c) => c.law === "BGB" && c.id === "433" && c.title.startsWith("Kaufpreis"),
  );
assert.deepEqual(Object.keys(guide.selection(purchase, [2]).answers).sort(), [
  "p2.0",
  "p3.0",
]);
assert.deepEqual(
  Object.keys(guide.selection(purchase, [-1, 99, "0"]).answers),
  [],
);
console.log(
  visited.size +
    " erreichbare Prüfpfade, " +
    findings +
    " ausdrücklich bestätigbare Feststellungen geprüft.",
);
