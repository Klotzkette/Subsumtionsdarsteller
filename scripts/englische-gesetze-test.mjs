import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const scope = vm.createContext({});
scope.window = scope;
for (const name of ["data/norms.js", "data/gesetze.js", "data/geas-gesetze.js", "data/ki-gesetz.js",
  "data/englische-gesetze.js", "data/englische-gesetze-arbeitsfassung.js", "rechtsenglisch.js"]) {
  vm.runInContext(readFileSync(new URL("../" + name, import.meta.url), "utf8"), scope, {filename: name});
}

const {get} = scope.EnglishLaw;
const {national, eu} = scope.ENGLISH_LEGAL_SOURCES;
let workingCount = 0;
for (const [law, book] of Object.entries(scope.ENGLISH_WORKING_STATUTES)) {
  const de = law === "BGB" ? scope.BGB_NORMS : scope.GESETZE[law].norms;
  for (const [id, row] of Object.entries(book)) {
    const source = de.find(norm => norm.id === id);
    assert.ok(source, law + " " + id);
    assert.equal(createHash("sha256").update(source.text).digest("hex"), row.sourceHash,
      "German text changed; review its English working translation: " + law + " " + id);
    assert.equal(get(law, id).kind, "working");
    assert.ok(get(law, id).text.trim());
    assert.match(row.source, /^https:\/\/www\.gesetze-im-internet\.de\//);
    workingCount++;
  }
}

for (const [law, book] of Object.entries(eu)) {
  assert.deepEqual(Object.keys(book.sections).sort(), Array.from(scope.GESETZE[law].norms, n => n.id).sort());
  for (const id of Object.keys(book.sections)) {
    const record = get(law, id);
    assert.equal(record.kind, "eu");
    assert.ok(record.text.trim() && record.edition && record.credit && record.title);
    assert.match(record.source, /^https:\/\/eur-lex\.europa\.eu\/legal-content\/EN\/TXT\/\?uri=CELEX:/);
  }
}
assert.match(get("KI-VO", "113").text, /2 December 2027/);
assert.match(get("RückkehrgrenzVO", "1").source, /CELEX:32024R1349#art_1$/);
assert.match(get("EurodacVO", "Anhang I").source, /#anx_1$/);
assert.equal(get("KI-VO", "999"), null);

for (const [law, book] of Object.entries(national)) {
  assert.ok(book.edition, law);
  assert.match(book.source, /^https:\/\/www\.gesetze-im-internet\.de\/englisch_/);
  for (const [id, anchor] of Object.entries(book.anchors)) {
    assert.match(anchor, /^p\d+$/);
    const ref = get(law, id);
    assert.match(ref.sectionLink, /#p\d+$/);
    if (ref.kind === "link") assert.equal(ref.text, "");
  }
}
// Partial books, repeated headings, and sections within articles require distinct links.
assert.equal(get("SGB V", "27").sectionLink, "");
assert.match(get("SGB V", "64e").sectionLink, /#p0013$/);
assert.equal(get("HGB", "452").sectionLink, "");
assert.match(get("EGBGB", "240 § 1").sectionLink, /#p0238$/);
assert.match(get("BGB", "433").sectionLink, /#p1753$/);
assert.match(get("BGB", "433").text, /agreed price/);
assert.equal(get("BGB", "823").kind, "working");
for (const law of ["ZAG", "KWG", "GwG"]) {
  assert.match(get(law, "1").edition, /Historical edition/);
  assert.equal(get(law, "1").sectionLink, "");
}
assert.equal(get("Not a law", "1"), null);
assert.equal(get("constructor", "toString"), null);
console.log("English sources verified:", Object.keys(eu).length, "EU acts,", workingCount, "working translations,", Object.keys(national).length, "federal portal titles.");
