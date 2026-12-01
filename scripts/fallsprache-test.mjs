// Confirm that the English catalog and the translated case trees still match the German model.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const ctx = vm.createContext({});
ctx.window = ctx;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"><\/script>/g)) {
  if (file === "grundlagen.js") break;
  vm.runInContext(read(file), ctx, { filename: file });
}
vm.runInContext(read("data/sprache-faelle.js"), ctx);
const checked = new Set();
function translated(de) {
  const en = ctx.SPRACHE_EN[de.trim().replace(/\s+/gu, " ")];
  assert.ok(typeof en === "string" && en.trim(), de);
  checked.add(de);
}

for (const groups of Object.values(ctx.KlickModell.goals)) {
  for (const [heading, options] of groups) {
    translated(heading);
    for (const [label] of options) translated(label);
  }
}
for (const [key, catalog] of Object.entries(ctx)) {
  if (!key.startsWith("NORMALFAELLE_") && !key.startsWith("GRUNDLAGEN_")) continue;
  for (const group of catalog) {
    translated(group.label);
    for (const item of group.items) translated(item.label);
  }
}
for (const term of ctx.MERKMALSHILFEN) {
  translated(term.match);
  translated(term.text);
}

const caseIds = {
  BGB: ["130", "145", "147", "164", "177", "280", "307", "433", "439", "675u", "812", "985", "1601"],
  StGB: ["242", "263"],
  StPO: ["152"],
  InsO: ["133"],
  HeizkostenV: ["12"],
  KWG: ["32"],
  GwG: ["10"],
  VwVfG: ["35"],
  AsylG: ["3"],
  "SGB XI": ["14", "15"],
};
const fields = ["title", "label", "question", "obersatz", "conclusion", "negativeConclusion", "note", "aussage"];
function checkTree(node) {
  for (const key of fields) if (node[key]) translated(node[key]);
  for (const key of ["checks", "branches", "all", "any"]) {
    if (node[key]) node[key].forEach(checkTree);
  }
  if (node.rechtsprechung) checkTree(node.rechtsprechung);
}
for (const [law, ids] of Object.entries(caseIds)) {
  for (const id of ids) {
    const index = ctx.KlickModell.defaultIndex(law, id);
    checkTree(ctx.KlickModell.paths(law, id)[index]);
  }
}
const additionalPaths = [
  ["BGB", "551", "Mietkaution nach Mietende zurückverlangen"],
  ["BGB", "543", "Fristlose Kündigung der Wohnung wegen Zahlungsverzugs"],
  ["BGB", "573", "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs"],
  ["BGB", "556", "Betriebskostennachzahlung aus der Jahresabrechnung verlangen"],
  ["WEG", "44", "Wohnungseigentümerbeschluss anfechten"],
  ["WEG", "45", "Fristen der Beschlussanfechtung prüfen"],
  ["AGG", "15", "Schadensersatz wegen Benachteiligung im Arbeitsleben"],
  ["AGG", "15", "Entschädigung wegen Benachteiligung im Arbeitsleben"],
  ["InsO", "143", "Rückgewähr nach Vorsatzanfechtung"],
  ["AsylVfVO", "79", "Zuerkennungsverfahren zeitlich zuordnen"],
  ["KI-VO", "113", "Geltungsbeginn der Hochrisiko-Regeln prüfen"],
  ["KI-VO", "6", "Hochrisiko-KI nach Zweckbestimmung einstufen"],
];
for (const [law, id, title] of additionalPaths) {
  const path = ctx.KlickModell.paths(law, id).find(entry => entry.title === title);
  assert.ok(path, title);
  checkTree(path);
}
for (const catalog of [ctx.GRUNDLAGEN_WEG, ctx.GRUNDLAGEN_AGG, ctx.GRUNDLAGEN_GEAS, ctx.GRUNDLAGEN_KI]) {
  for (const group of catalog) {
    for (const item of group.items) {
      const path = ctx.KlickModell.paths(item.law, item.id).find(p => p.title.startsWith(item.path));
      assert.ok(path, item.path);
      checkTree(path);
    }
  }
}
console.log(checked.size + " englische Fall- und Katalogtexte geprüft.");
