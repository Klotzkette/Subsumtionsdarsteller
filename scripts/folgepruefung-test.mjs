// Confirm each authored link against the locally bundled assessment and its active branch.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const ctx = vm.createContext({});
ctx.window = ctx;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"><\/script>/g)) {
  if (file === "klick.js") break;
  vm.runInContext(read(file), ctx, {filename: file});
}
const M = ctx.KlickModell;
const follow = ctx.Folgepruefung.passend;
const rules = ctx.FOLGEPRUEFUNGEN;
const seen = new Set();

function pathFor(ref) {
  assert(M.lookup(ref.law, ref.id), JSON.stringify(ref));
  const paths = M.paths(ref.law, ref.id);
  if (!ref.title) return paths[M.defaultIndex(ref.law, ref.id)];
  const found = paths.filter(path => path.title === ref.title);
  assert.equal(found.length, 1, JSON.stringify(ref));
  return found[0];
}

function indexChecks(schema) {
  const index = new Map();
  function visit(nodes, prefix, choices) {
    nodes.forEach((node, i) => {
      const key = prefix + i;
      index.set(key, {node, choices});
      node.branches?.forEach((branch, j) => {
        if (!branch.checks) return;
        const chosen = branch.id ?? j;
        visit(branch.checks, key + ".b" + chosen + ".", {...choices, [key + "-choice"]: chosen});
      });
      if (node.any || node.all) visit(node.any || node.all, key + ".", choices);
    });
  }
  visit(schema.checks, "p", {});
  return index;
}

function setStatus(node, key, answers, value) {
  if (node.all || node.any) {
    (node.all || node.any).forEach((child, j) => setStatus(child, key + "." + j, answers, value));
  } else if (node.branches) {
    const j = node.branches.findIndex(branch => branch.outcome === value || branch.checks);
    assert(j >= 0);
    const branch = node.branches[j];
    const choice = branch.id ?? j;
    answers[key + "-choice"] = choice;
    branch.checks?.forEach((child, i) => setStatus(child, key + ".b" + choice + "." + i, answers, value));
  } else answers[key] = value;
}

for (const rule of rules) {
  assert.match(rule.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert(!seen.has(rule.id) && rule.id !== "auswahl", rule.id);
  seen.add(rule.id);
  const source = pathFor(rule.source);
  const target = pathFor(rule.target);
  const index = indexChecks(source);
  const answers = {};
  let tone = "unknown";
  const match = () => follow(rule.source.law, rule.source.id, source, answers, tone).find(item => item.id === rule.id);
  assert(!match(), rule.id + " with no findings");
  const conditions = rule.when.all || [rule.when];
  for (const test of conditions) {
    if (test.result) {
      assert(["yes","no","defense"].includes(test.result));
      tone = test.result;
    } else {
      const {node, choices} = index.get(test.key) || {};
      assert.equal(node?.label, test.label, rule.id + " at " + test.key);
      Object.assign(answers, choices);
      if (test.branch) {
        const j = node.branches.findIndex(branch => branch.label === test.branch);
        assert(j >= 0, rule.id);
        answers[test.key + "-choice"] = node.branches[j].id ?? j;
      } else {
        assert(["yes","no"].includes(test.status), rule.id);
        setStatus(node, test.key, answers, test.status);
      }
    }
  }
  const hit = match();
  assert(hit, rule.id + " should match");
  assert.equal(M.paths(hit.law, hit.norm)[hit.variant], target);
  for (const [de, en] of [rule.label, rule.note]) {
    assert(de && en && de !== en, rule.id);
    assert.equal(ctx.SPRACHE_EN[de], en);
  }
  for (const test of conditions) {
    const saved = {...answers};
    const savedTone = tone;
    if (test.result) tone = "disputed";
    else {
      const {node, choices} = index.get(test.key);
      if (test.branch) delete answers[test.key + "-choice"];
      else setStatus(node, test.key, answers, "disputed");
      assert(!match(), rule.id + " should not match a disputed or unchosen trigger");
      Object.assign(answers, saved);
      for (const parent of Object.keys(choices)) {
        delete answers[parent];
        assert(!match(), rule.id + " retained an answer from an inactive branch");
        Object.assign(answers, saved);
      }
    }
    if (test.result) assert(!match(), rule.id);
    tone = savedTone;
  }
}
assert(seen.size > 0);
console.log(seen.size + " bedingte Verbindungen mit erreichbaren Fachpfaden, Auslösern, Zweigen und Übersetzungen geprüft.");
