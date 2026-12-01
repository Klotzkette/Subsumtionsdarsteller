// Count complete model paths conservatively. Citations, user input, judicial
// references, and separate worksheets are outside this UI wording metric.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const ctx = vm.createContext({});
ctx.window = ctx;
for (const [, file] of read("index.html").matchAll(/<script src="([^"]+)"><\/script>/g)) {
  if (file !== "klick.js") vm.runInContext(read(file), ctx, {filename: file});
}
const texts = ["title", "label", "question", "obersatz", "conclusion", "negativeConclusion", "note"];
const children = ["checks", "branches", "all", "any"];
function covered(node) {
  for (const field of texts) {
    if (typeof node[field] !== "string") continue;
    const source = node[field].trim().replace(/\s+/gu, " ");
    if (/[\p{L}]{3}/u.test(source) && !ctx.SPRACHE_EN[source] && !ctx.Pruefsprache.format(source)) return false;
  }
  return children.every(field => (node[field] || []).every(covered));
}

let total = 0, translated = 0, eu = 0, working = 0, portal = 0;
for (const [law, book] of Object.entries(ctx.KlickModell.laws)) {
  for (const {id} of book.norms) {
    const source = ctx.EnglishLaw.get(law, id);
    if (source?.kind === "eu") eu++;
    if (source?.kind === "working") working++;
    if (source?.sectionLink && source.kind !== "eu") portal++;
    for (const path of ctx.KlickModell.paths(law, id)) {
      if (path.statutory || path.isWorksheet) continue;
      total++;
      if (covered(path)) translated++;
    }
  }
}
console.log("Englisch hinterlegte Fragen, Auswahlzweige und Ergebnisse in Fachpfaden:", translated, "von", total);
console.log("Amtliche EU-Texte offline:", eu, "· Eigene Übersetzungen:", working, "· Normen mit Bundesportal-Direktlink:", portal);
