// Prüft die WEG-Fachpfade mit dem echten Klickmodell und dem lokalen Gesetzesbestand.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const context = vm.createContext({});
context.window = context;
for (const file of [
  "data/norms.js",
  "data/gesetze.js",
  "generic.js",
  "regelpruefung.js",
  "data/streitfragen.js",
  "data/weg.js",
  "klick-modell.js",
]) {
  vm.runInContext(readFileSync(new URL(file, root), "utf8"), context, {
    filename: file,
  });
}

const model = context.KlickModell;
const choices = context.GRUNDLAGEN_WEG.flatMap((group) => group.items);
const routes = new Map();
function walk(nodes, prefix, visit) {
  nodes.forEach((node, index) => {
    const key = prefix + index;
    visit(node, key);
    if (node.any || node.all) walk(node.any || node.all, key + ".", visit);
    for (const [branchIndex, branch] of (node.branches || []).entries()) {
      walk(branch.checks || [], key + ".b" + branchIndex + ".", visit);
    }
  });
}

for (const item of choices) {
  assert.equal(item.law, "WEG");
  assert.ok(model.lookup(item.law, item.id)?.text);
  assert.equal(item.claim, !["16", "26", "43", "44", "45"].includes(item.id));
  const matches = model
    .paths(item.law, item.id)
    .filter((s) => s.title.startsWith(item.path));
  assert.equal(matches.length, 1, item.path);
  const [schema] = matches;
  assert.ok(!routes.has(item.path), item.path);
  routes.set(item.path, schema);
  assert.equal(model.groupStatus(schema.checks, "p", {}), "unknown", item.path);
  assert.ok(
    schema.sources.some((s) =>
      s.url.endsWith("/woeigg/__" + item.id + ".html"),
    ),
  );
  if (["44", "45"].includes(item.id))
    assert.equal(schema.relationsprofil, "weg-beschluss");
  for (const entry of item.kette || [])
    assert.ok(model.lookup(entry.law, entry.id) && entry.rolle);
  const yes = {},
    no = {};
  walk(schema.checks, "p", (node, key) => {
    if (node.ref) {
      const [law, id] = node.ref.split(":");
      assert.ok(model.lookup(law, id), node.ref);
    }
    if (node.branches) {
      assert.ok(node.branches.length >= 2 && node.question);
      yes[key + "-choice"] = no[key + "-choice"] = 0;
    } else if (!node.any && !node.all) {
      assert.ok(node.question);
      yes[key] = "yes";
      no[key] = "no";
    }
  });
  assert.equal(model.groupStatus(schema.checks, "p", yes), "yes", item.path);
  assert.equal(model.groupStatus(schema.checks, "p", no), "no", item.path);
}
function status(title, answers) {
  assert.ok(routes.has(title), title);
  return model.groupStatus(routes.get(title).checks, "p", answers);
}

// Verwaltungsunterlagen: Ein besonderes Interesse ist kein zusätzliches Merkmal.
const inspection = "Einsicht in die Verwaltungsunterlagen verlangen";
const ownerRequest = { p0: "yes", p1: "yes", p2: "yes", p3: "yes" };
assert.equal(status(inspection, ownerRequest), "yes");
assert.equal(status(inspection, { ...ownerRequest, p1: "unknown" }), "unknown");
assert.equal(status(inspection, { ...ownerRequest, p0: "no" }), "no");

// Genau ein Viertel genügt nicht. Ein wichtiger Grund ist für einen Mehrheits-
// beschluss zur Abberufung entbehrlich. Der Anspruch des Einzelnen geht weiter.
const minority =
  "Einberufung der Eigentümerversammlung als Minderheit verlangen";
const request = { p0: "yes", p1: "yes", p2: "yes", p3: "yes", p4: "yes" };
assert.equal(status(minority, request), "yes");
assert.equal(status(minority, { ...request, p0: "no" }), "no");
assert.equal(status(minority, { ...request, p3: "unknown" }), "unknown");
assert.equal(
  status("Abberufung des Verwalters durch Beschluss prüfen", {
    p0: "yes",
    p1: "yes",
    p2: "yes",
  }),
  "yes",
);
assert.equal(
  status("Abberufung des Verwalters als Eigentümer verlangen", {
    ...ownerRequest,
    p3: "no",
  }),
  "no",
);

// Ein privilegierter Zweck reicht. Unbillige Benachteiligung und grundlegende
// Umgestaltung bleiben auch beim Steckersolargerät selbständig zu prüfen.
const privilege = "Privilegierte bauliche Veränderung verlangen";
const solar = {
  p0: "yes",
  p1: "yes",
  "p2.4": "yes",
  p3: "yes",
  "p4.0": "yes",
  "p4.1": "yes",
};
assert.equal(status(privilege, solar), "yes");
assert.equal(status(privilege, { ...solar, "p4.0": "no" }), "no");
assert.equal(status(privilege, { ...solar, "p4.1": "unknown" }), "unknown");
const permission = "Gestattung einer baulichen Veränderung verlangen";
const agreement = {
  p0: "yes",
  p1: "yes",
  "p2.0": "no",
  "p2.1": "yes",
  "p3.0": "yes",
  "p3.1": "yes",
};
assert.equal(status(permission, agreement), "yes");
assert.equal(status(permission, { ...agreement, "p2.1": "no" }), "no");

// Vorschussrückstände und Abrechnungsspitze haben verschiedene Forderungstitel.
const assessment = "Nachschuss aus der Jahresabrechnung verlangen";
const payment = {
  p0: "yes",
  p1: "yes",
  p2: "yes",
  p3: "yes",
  p4: "yes",
  p5: "yes",
  p6: "yes",
};
assert.equal(status(assessment, payment), "yes");
for (const key of ["p1", "p4", "p5", "p6"]) {
  assert.equal(status(assessment, { ...payment, [key]: "no" }), "no", key);
}
const distribution = "Verteilung der Gemeinschaftskosten prüfen";
const ordinary = { p0: "yes", "p1-choice": 0, "p1.b0.0.0": "yes", p2: "yes" };
assert.equal(status(distribution, ordinary), "yes");
const modification = { ...ordinary, "p1-choice": 1 };
assert.equal(status(distribution, modification), "unknown");
assert.equal(
  status(distribution, { ...modification, "p1.b1.0.2": "yes" }),
  "yes",
);

// Klage erhoben und Klage begründet laufen unabhängig ab Beschlussfassung.
// Eine Wiedereinsetzung heilt nur die betroffene Frist.
const challenge = "Wohnungseigentümerbeschluss anfechten";
const timely = {
  p0: "yes",
  p1: "yes",
  "p2.0": "yes",
  "p3.0": "yes",
  "p4.1": "yes",
  p5: "yes",
};
assert.equal(status(challenge, { p0: "no" }), "no");
assert.equal(status(challenge, timely), "yes");
const late = { ...timely, "p2.0": "no" };
assert.equal(status(challenge, late), "unknown");
assert.equal(status(challenge, { ...late, "p2.1.0": "no" }), "no");
const reinstated = { ...late, "p2.1.0": "yes", "p2.1.1": "yes" };
assert.equal(status(challenge, reinstated), "yes");
assert.equal(
  status(challenge, { ...reinstated, "p3.0": "no", "p3.1.1": "no" }),
  "no",
);
const timeline = choices.find((item) => item.label === challenge).kette;
assert.deepEqual(
  Array.from(timeline, (n) => n.id),
  ["44", "45", "23"],
);
for (const title of [
  "Nichtigkeit eines Wohnungseigentümerbeschlusses feststellen",
  "Notwendigen Wohnungseigentümerbeschluss gerichtlich ersetzen",
]) {
  walk(routes.get(title).checks, "p", (node) =>
    assert.notEqual(node.ref, "WEG:45"),
  );
}
const replace = "Notwendigen Wohnungseigentümerbeschluss gerichtlich ersetzen";
const futile = {
  p0: "yes",
  p1: "yes",
  "p2.0": "no",
  "p2.1": "yes",
  p3: "yes",
  p4: "yes",
};
assert.equal(status(replace, futile), "yes");
assert.equal(status(replace, { ...futile, "p2.1": "no" }), "no");
console.log(
  routes.size +
    " WEG-Fachpfade mit Anspruchsgrundlagen, Klagearten, Quellen und Fallvarianten geprüft.",
);
