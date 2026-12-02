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
const {KlickModell: M, Ergebnisgrund: reasons} = ctx;
function view(schema, answers, extra = {}) {
  const state = {answers, counter: "", defenses: [], ...extra};
  const tone = extra.tone || M.groupStatus(schema.checks, "p", answers);
  const proof = reasons.explain(schema, state, tone, extra.offered || null);
  const flatten = rows => Array.from(rows).flatMap(row => [row, ...flatten(row.children || [])]);
  return flatten(proof);
}
const keys = rows => rows.flatMap(row => row.key ? [row.key] : []);

// An established alternative supplies the reason. A saved answer on another arm
// does not become a necessary fact, and a decisive NO short-circuits the claim.
const damage = M.paths("StGB", "303")[0];
const answers = {p0:"yes", "p1.0":"yes", "p1.1":"unknown", p2:"yes", p3:"yes"};
assert.deepEqual(keys(view(damage, answers)), ["p0","p1.0","p2","p3"]);
assert.deepEqual(keys(view(damage, {...answers, p0:"no"})), ["p0"]);
assert.deepEqual(keys(view(damage, {...answers, "p1.0":"no"})), ["p1.1"]);
assert.deepEqual(keys(view(damage, {...answers, "p1.0":"no", "p1.1":"no"})), ["p1.0","p1.1"]);
assert.equal(view(damage, {p0:"unknown"}).find(row => row.key === "p0").value, "unknown");
assert.equal(view(damage, {}).find(row => row.key === "p0").value, "open");

// A premise controls the applicability of the whole normal case. Other facts
// cannot supply a reason for failure while the premise remains disputed.
const premise = {checks:[{label:"Zuschnitt",premise:true},{label:"Merkmal"}]};
assert.deepEqual(keys(view(premise, {p0:"disputed",p1:"no"})), ["p0"]);
assert.deepEqual(keys(view(premise, {p0:"no",p1:"unknown"})), ["p0"]);
assert.equal(view(premise, {p0:"no"})[1].premise, true);

const protection = M.paths("BGB", "823").find(schema => schema.checks[0].branches?.some(b => b.id === "stgb-284"));
assert.ok(protection);
const unresolved = view(protection, {"p0-choice":"stgb-284"});
assert.equal(unresolved.find(row => row.key === "p0").note, "Offener Ausgang dieser Variante");
assert.equal(view(protection, {"p0-choice":-1})[1].note, "Auswahl offengelassen");

// A recognized defense must retain its own decisive facts. Previously stored
// defenses outside the current list carry no conclusion about their validity.
const price = M.paths("BGB", "433")[0];
const facts = {p0:"yes", p1:"yes", "p2.0":"yes", "p3.0":"yes"};
const paid = ctx.BGB_DEFENSES.find(d => d.id === "362");
const counter = {counter:"yes", defenses:["362"], offered:[paid]};
assert.deepEqual(keys(view(price, facts, {...counter, tone:"unknown"})).slice(0,3), ["d362-0","d362-1","d362-2"]);
assert.equal(keys(view(price, facts, {...counter, defenses:[], tone:"unknown"}))[0], "counter-choices");
assert.equal(keys(view(price, facts, {...counter, defenses:["986"], tone:"unknown"}))[0], "counter-choice/986");
assert.equal(keys(view(price, facts, {...counter, counter:"none", tone:"yes"}))[0], "counter-mode");
const disputed = {...facts, "d362-0":"disputed","d362-1":"yes","d362-2":"yes"};
assert.equal(keys(view(price, disputed, {...counter, tone:"disputed"}))[0], "d362-0");
assert.equal(view(price, {...disputed, "d362-0":"yes"}, {...counter, tone:"defense"})[0].note, "Einwand greift");
assert.equal(view(price, {...disputed, "d362-0":"no"}, {...counter, tone:"yes"})[0].note, "Einwand nicht erfüllt");
console.log("Ergebnisbegründung mit Alternativen, Prämissen, streitigen Angaben, offener Rechtsfrage und Gegenrechten geprüft.");
