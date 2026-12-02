// A reader-friendly question must still refer to the wording of the modeled
// element. If that wording changes, review the paraphrase alongside it.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const ctx = vm.createContext({});
ctx.window = ctx;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"><\/script>/g)) {
  if (file === "klick.js") break;
  vm.runInContext(read(file), ctx, { filename: file });
}
const seen = new Set();
function inspect(node) {
  if (node.question) seen.add(node.question);
  for (const field of ["checks", "branches", "all", "any"]) (node[field] || []).forEach(inspect);
}
for (const [law, id] of [
  ["BGB", "433"], ["BGB", "439"], ["BGB", "675u"], ["StGB", "242"], ["KWG", "32"], ["BGB", "823"], ["StGB", "303"],
  ["BGB", "305"], ["BGB", "307"], ["BGB", "812"], ["BGB", "985"], ["BGB", "280"], ["StGB", "263"], ["VwGO", "80"], ["GwG", "43"],
]) {
  const index = ctx.KlickModell.defaultIndex(law, id);
  inspect(ctx.KlickModell.paths(law, id)[index]);
}
for (const [original, question] of ctx.Alltagsfragen) {
  assert.ok(seen.has(original), "Juristische Ausgangsfrage erneut prüfen: " + original);
  assert.notEqual(question, original);
  assert.ok(ctx.SPRACHE_EN[question]?.includes("?"), "Englische Lesefrage fehlt: " + question);
}
for (const [original, example] of ctx.MerkmalBeispiele) {
  assert.ok(ctx.Alltagsfragen.has(original), "Beispiel ohne zugehörige Frage");
  assert.ok(ctx.SPRACHE_EN[example], "Englisches Beispiel fehlt: " + example);
}
console.log(ctx.Alltagsfragen.size + " verständliche Fragen am jeweiligen Fachpfad geprüft.");
