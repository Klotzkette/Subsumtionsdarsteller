// Confirm that every authored criminal-law and criminal-procedure branch in
// these case modules still has an English question, label and conclusion.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = vm.createContext({ KLICK_PFADE: { StGB: {}, StPO: {} } });
ctx.window = ctx;
for (const name of [
  "strafrecht", "grundlagen-strafrecht", "ergaenzung-normalfaelle", "fachliche-vertiefung",
  "sprache-ui", "sprache-faelle", "sprache-strafrecht",
]) {
  const file = new URL("../data/" + name + ".js", import.meta.url);
  vm.runInContext(readFileSync(file, "utf8"), ctx, { filename: file.pathname });
}
const translatable = ["title", "label", "question", "obersatz", "conclusion", "negativeConclusion", "note", "aussage", "text"];
const visited = new Set();
function check(node) {
  for (const key of translatable) {
    if (typeof node[key] !== "string" || !node[key]) continue;
    const source = node[key].trim().replace(/\s+/gu, " ");
    assert.ok(typeof ctx.SPRACHE_EN[source] === "string" && ctx.SPRACHE_EN[source].trim(), source);
    visited.add(source);
  }
  for (const key of ["checks", "branches", "all", "any"]) node[key]?.forEach(check);
  if (node.rechtsprechung) check(node.rechtsprechung);
  if (node.grundergebnis) check(node.grundergebnis);
}
for (const law of ["StGB", "StPO"]) {
  const paths = Object.values(ctx.KLICK_PFADE[law]).flat();
  assert.ok(paths.length);
  paths.forEach(check);
  console.log(`${paths.length} ${law}-Pfade auf englische Prüftexte geprüft.`);
}
console.log(`${visited.size} unterschiedliche Prüftexte zugeordnet.`);
