// Prüft den geschlossenen Frage-Antwort-Einstieg: Jeder Weg endet bei einer vorhandenen
// Prüfung, einem Themenkatalog, der Gesetzesauswahl oder einer vorhandenen Seite.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("../", import.meta.url);
const read = (name) => readFileSync(new URL(name, root), "utf8");
const scripts = [...read("index.html").matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const context = vm.createContext({});
context.window = context;
for (const file of scripts)
  if (file !== "klick.js") new vm.Script(read(file), { filename: file }).runInContext(context);
const { Wegweiser: W, WEGWEISER: data, KlickModell: M, GrundlagenWahl: G } = context;

// 1. Geschlossenheit des handgeschriebenen Baums.
const { problems, nodes, leaves } = W.check();
assert.deepEqual(Array.from(problems), [], "Wegweiser ist nicht geschlossen");
assert.ok(nodes >= 30 && leaves.length >= 150, "Wegweiser zu klein: " + nodes + "/" + leaves.length);
for (const [id, node] of Object.entries(data.knoten)) {
  const last = node.antworten.at(-1)[1];
  assert.ok(last.katalog || last.gesetz, id + ": letzter Weg muss eine freie Auswahl anbieten");
}

// 2. Jeder Katalog und jede Gesetzesauswahl endet bei einer Prüfung.
const domains = new Set();
for (const node of Object.values(data.knoten))
  for (const [, next] of node.antworten) if (next?.katalog) domains.add(next.katalog);
for (const domain of domains) {
  const groups = G.list(domain);
  assert.ok(groups.length, domain);
  for (const group of groups)
    for (const item of group.items) assert.ok(M.paths(item.law, item.id)[item.variant], domain + " " + item.label);
}
// Vollständigkeit: jede Vorschrift jedes eingebundenen Gesetzes ist über die
// Gesetzesauswahl erreichbar und hat mindestens einen Prüfpfad.
let reachable = 0;
for (const [law, entry] of Object.entries(M.laws))
  for (const norm of entry.norms) {
    const index = M.defaultIndex(law, norm.id);
    assert.ok(M.paths(law, norm.id)[index], law + " " + norm.id);
    reachable++;
  }
assert.ok(reachable > 13000, String(reachable));
for (const law of ["BGB", "InsO", "StaRUG", "KWG", "ZAG", "KI-VO", "StGB", "GwG"])
  assert.ok(M.laws[law].norms.length, law);

// 3. Wege aus dem Auftrag: Laienantworten führen zur fachlich richtigen Prüfung.
const first = (id) => data.knoten[id].antworten;
function follow(...labels) {
  let node = { type: "frage", id: data.start };
  const tokens = [];
  for (const label of labels) {
    const answers = first(node.id);
    const index = answers.findIndex(([text]) => text.startsWith(label));
    assert.ok(index >= 0, "Antwort fehlt: " + label + " in " + node.id);
    tokens.push(String(answers[index][3] ?? index));
    node = W.walk(tokens).node;
  }
  return { ...W.walk(tokens), tokens };
}
function target(state) {
  assert.equal(state.node.type, "ziel");
  const [law, id, path] = state.node.spec.ziel;
  const found = W.resolveZiel([law, id, path]);
  return law + ":" + id + " · " + found.schema.title;
}
assert.match(target(follow("Geld", "Aus einem Mietverhältnis", "Ich bin Mieter und will meine Kaution")), /^BGB:551 · Mietkaution/);
assert.match(target(follow("Miete und Wohnung", "Der Vermieter hat gekündigt", "Eigenbedarf")), /^BGB:573 · Ordentliche Kündigung der Wohnung wegen Eigenbedarfs/);
assert.match(target(follow("Miete und Wohnung", "Der Vermieter hat gekündigt", "Mietrückstand")), /^BGB:543 · Fristlose Kündigung der Wohnung/);
assert.match(target(follow("Miete und Wohnung", "Der Vermieter verlangt eine höhere Miete")), /^BGB:558 · Zustimmung zur Mieterhöhung/);
assert.match(target(follow("Miete und Wohnung", "Die Miete war von Anfang an zu hoch")), /^BGB:556g · Zu viel gezahlte Miete/);
assert.match(target(follow("Miete und Wohnung", "Streit um die Betriebskostenabrechnung")), /^BGB:556 · Betriebskostennachzahlung/);
assert.match(target(follow("Miete und Wohnung", "Die Wohnung hat einen Mangel", "Weniger Miete zahlen")), /^BGB:536 · Mietminderung/);
assert.match(target(follow("Geld", "Aus Arbeit, Werkvertrag oder Auftrag", "Bauen", "Ich bin Bauunternehmer oder Handwerker und verlange Sicherheit")), /^BGB:650f · Bauhandwerkersicherung/);
assert.match(target(follow("Eine Sache", "Am Bau", "Ich bin Bauunternehmer oder Handwerker und verlange eine Abschlagszahlung")), /^BGB:632a · Abschlagszahlung/);
const defect = follow("Eine Sache", "Reparatur oder Ersatz", "Ja, privat", "Reparatur oder Ersatzlieferung");
assert.match(target(defect), /^BGB:439 · Nacherfüllung beim Kauf/);
assert.equal(defect.flags.verbraucher, true);
assert.match(target(follow("Regeln für Banken", "Zahlungsdienste", "Ist das ein Finanztransfergeschäft")), /^ZAG:1 · Finanztransfergeschäft/);
assert.match(target(follow("Regeln für Banken", "Bank- oder Finanzgeschäfte", "Ich nehme Geld")), /^KWG:32 · Normalfall/);
assert.match(target(follow("Regeln für Banken", "Künstliche Intelligenz", "Welche Konformitätsbewertung")), /^KI-VO:43 · Konformitätsbewertung/);
assert.match(target(follow("Ein Unternehmen ist in der Krise", "Das Unternehmen will sich im Insolvenzverfahren")), /^InsO:270a · Eigenverwaltung/);
assert.match(target(follow("Ein Unternehmen ist in der Krise", "Sanierung ohne Insolvenzverfahren", "Vollstreckungen der Gläubiger stoppen")), /^StaRUG:51 · Stabilisierungsanordnung/);
assert.match(target(follow("Ein Unternehmen ist in der Krise", "Sanierung ohne Insolvenzverfahren", "Den Plan vom Gericht")), /^StaRUG:60 · Gerichtliche Bestätigung/);
assert.match(target(follow("Eine mögliche Straftat", "Jemandem wurde etwas weggenommen", "Raub mit Waffe")), /^StGB:250 · Schwerer Raub/);
assert.match(target(follow("Eine mögliche Straftat", "Jemand wurde verletzt", "Sie wurde mit Waffe")), /^StGB:224 · Qualifikation/);
assert.match(target(follow("Eine mögliche Straftat", "Jemand wurde verletzt", "Sie ist an der Körperverletzung gestorben")), /^StGB:227 · Körperverletzung mit Todesfolge/);
assert.match(target(follow("Vertrag, Erklärung oder Testament", "Ein Testament anfechten", "Der Erblasser hat sich geirrt")), /^BGB:2078 · /);
assert.match(target(follow("Eine mögliche Straftat", "Jemand wurde getäuscht", "Getankt und weggefahren")), /^StGB:263 · Normalfall · Unbezahlte Tankfüllung/);
assert.match(target(follow("Vertrag, Erklärung oder Testament", "Eine Bürgschaft für den Ehepartner")), /^BGB:138 · Ehegattenbürgschaft/);
// Die Antwort verspricht nur, was der Zielpfad prüft: Drohung, Haustürkauf, Demenz, volle Erwerbsminderung.
assert.match(target(follow("Vertrag, Erklärung oder Testament", "Ich wurde bedroht")), /^BGB:123 · Widerrechtliche Drohung/);
assert.match(target(follow("Vertrag, Erklärung oder Testament", "Ich wurde getäuscht")), /^BGB:123 · Arglistige Täuschung/);
assert.match(target(follow("Vertrag, Erklärung oder Testament", "Ein Testament anfechten", "Der Erblasser wurde bedroht")), /^BGB:2078 · § 2078 Abs\. 2/);
const doorstep = W.resolveZiel(follow("Vertrag, Erklärung oder Testament", "Einen Online-, Telefon- oder Haustürkauf widerrufen").node.spec.ziel).schema;
assert.match(doorstep.title, /außerhalb von Geschäftsräumen/);
const doorstepAnswers = { "p0.0": "no", "p0.1": "yes", p1: "yes", p2: "yes", p3: "yes" };
assert.equal(M.groupStatus(doorstep.checks, "p", doorstepAnswers), "yes");
assert.equal(M.groupStatus(doorstep.checks, "p", { ...doorstepAnswers, "p0.1": "no" }), "no");
assert.match(target(follow("Mich gegen eine Forderung", "Der Vertrag ist nicht wirksa", "Ein Beteiligter war geschäftsunfähig")), /^BGB:104 · Ausschluss freier Willensbestimmung/);
assert.match(target(follow("Mich gegen eine Forderung", "Der Vertrag ist nicht wirksa", "Die Klausel wurde nie Vertragsbestandteil")), /^BGB:305 · Einbeziehung bei Vertragsschluss/);
assert.match(target(follow("Eine mögliche Straftat", "Jemand wurde genötigt", "Jemand wurde mit einer Straftat bedroht")), /^StGB:241 · /);
assert.match(target(follow("Eine Sache", "Reparatur oder Ersatz", "Ja, privat", "Geld statt Reparatur")), /^BGB:280 · Schadensersatz statt der Leistung/);

// 4. Katalog- und Gesetzeswege bleiben geschlossen.
const catalog = follow("Geld", "Nichts davon passt");
assert.equal(catalog.node.type, "katalog");
const groups = G.list("bgb");
const inGroup = W.walk([...catalog.tokens, "0"]);
assert.equal(inGroup.node.group, 0);
assert.equal(W.walk([...catalog.tokens, "0", "0"]).node.type, "ziel");
const viaLaw = W.walk([...catalog.tokens, String(groups.length)]);
assert.equal(viaLaw.node.type, "gesetz");
assert.ok(viaLaw.node.laws.includes("BGB"));
const single = follow("Ein Unternehmen ist in der Krise", "Sanierung ohne Insolvenzverfahren", "Eine andere Vorschrift des StaRUG");
assert.equal(single.node.law, "StaRUG");
// Ungültige Adressen enden am letzten gültigen Schritt.
assert.equal(W.walk(["99"]).tokens.length, 0);
assert.equal(W.walk(["0", "x"]).tokens.length, 1);
assert.deepEqual(Array.from(W.parse("#wegweiser=0.2")), ["0", "2"]);
assert.deepEqual(Array.from(W.parse("#wegweiser")), []);
assert.equal(W.parse("#start"), null);
assert.equal(W.parse("#wegweiserx"), null);

// 5. Fristenhilfen nach §§ 187 Abs. 1, 188 Abs. 2 und 3 BGB.
const day = (iso) => W.parseDate(iso);
const iso = (date) => date.toISOString().slice(0, 10);
assert.equal(iso(W.addPeriod(day("2025-03-15"), 2, "jahre")), "2027-03-15");
assert.equal(iso(W.addPeriod(day("2024-02-29"), 2, "jahre")), "2026-02-28");
assert.equal(iso(W.addPeriod(day("2026-08-31"), 6, "monate")), "2027-02-28");
assert.equal(iso(W.addPeriod(day("2026-01-31"), 1, "monate")), "2026-02-28");
assert.equal(iso(W.addPeriod(day("2026-11-10"), 3, "wochen")), "2026-12-01");
assert.equal(iso(W.addPeriod(day("2026-12-20"), 14, "tage")), "2027-01-03");
assert.equal(W.parseDate("2026-02-30"), null);
assert.equal(W.parseDate(""), null);
const today = day("2026-11-30");
const sale = W.frist("kaufmangel", "2025-03-15", { verbraucher: true }, today);
assert.equal(sale.lines.length, 3);
assert.equal(sale.lines[0].ende, "2027-03-15");
assert.match(sale.lines[0].stand, /noch nicht verstrichen/);
assert.equal(sale.lines[1].ende, "2026-03-15");
assert.match(sale.lines[1].stand, /bereits verstrichen/);
assert.match(sale.lines[1].norm, /§ 477 Abs\. 1 Satz 1 BGB/);
assert.match(sale.lines[2].text, /mindestens zwei Monate nach Rückgabe/);
assert.match(sale.lines[2].text, /Nur bei Verträgen ab 31\. Juli 2026/);
assert.match(M.lookup("EGBGB", "229 § 72").text, /vor dem 31\. Juli 2026/);
const unbelehrt = W.frist("widerruf", "", {}, today);
assert.equal(unbelehrt.lines.length, 1);
assert.equal(unbelehrt.lines[0].ende, undefined);
assert.match(unbelehrt.lines[0].text, /zwölf Monaten und 14 Tagen/);
const belehrt = W.frist("widerruf", "2026-11-07", {}, today);
assert.equal(belehrt.lines[0].ende, "2026-11-21");
assert.match(belehrt.lines[0].vorbehalt, /23\.11\.2026/);
assert.match(belehrt.lines[1].text, /regelmäßiger Lieferung.*erste Ware/);
assert.equal(W.frist("kaufmangel", "2025-03-15", {}, today).lines.length, 1);
// Ohne Datum bleibt die Frist offen; nur datumsunabhängige Hinweise erscheinen.
assert.equal(W.frist("kaufmangel", "", {}, today).lines.length, 0);
assert.equal(W.frist("mietkaution", "", {}, today).lines.length, 1);
const dismissal = W.frist("kuendigung", "2026-11-07", {}, today);
assert.equal(dismissal.lines[0].ende, "2026-11-28");
assert.match(dismissal.lines[0].vorbehalt, /Sonnabend oder Sonntag/);
// § 193 BGB: Fällt das Fristende auf einen Sonnabend, läuft die Frist am folgenden Montag noch.
assert.match(dismissal.lines[0].stand, /bereits verstrichen; der nächste Werktag, der 30\.11\.2026 \(Montag\), ist noch nicht verstrichen/);
assert.match(W.frist("kuendigung", "2026-11-07", {}, day("2026-12-01")).lines[0].stand, /bereits verstrichen\.$/);
assert.match(W.frist("kuendigung", "2026-11-04", {}, today).lines[0].vorbehalt, /Feiertage prüft die Rechenhilfe nicht/);
const filing = W.frist("insolvenzantrag", "2026-11-02", {}, today);
assert.deepEqual(Array.from(filing.lines, (line) => line.ende), ["2026-11-23", "2026-12-14"]);
// § 558b BGB rechnet nach Kalendermonaten: Zugang im November, Zustimmung bis Ende Januar.
const increase = W.frist("mieterhoehung", "2026-11-12", {}, today);
assert.deepEqual(Array.from(increase.lines, (line) => line.ende || ""), ["", "2027-01-31", "2027-04-30"]);
assert.equal(W.frist("betriebskosten", "2025-12-31", {}, today).lines[0].ende, "2026-12-31");
// "Ablauf des zwölften Monats" (§ 556 Abs. 3 Satz 2 BGB) rechnet ab dem Folgetag (§ 187 Abs. 2 BGB).
assert.equal(W.frist("betriebskosten", "2027-02-28", {}, today).lines[0].ende, "2028-02-29");
assert.equal(W.frist("betriebskosten", "2024-02-29", {}, today).lines[0].ende, "2025-02-28");
assert.equal(W.frist("betriebskosten", "2025-06-15", {}, today).lines[0].ende, "2026-06-15");
assert.match(W.frist("betriebskosten", "2025-06-15", {}, today).lines[0].vorbehalt, /taggenaue Berechnung umstritten/);
assert.match(W.frist("betriebskosten", "2022-12-31", {}, today).lines[0].vorbehalt, /Sonnabend oder Sonntag/);
assert.equal(W.frist("betriebskosten", "2025-06-30", {}, today).lines[0].ende, "2026-06-30");
const weg = W.frist("wegBeschluss", "2026-10-15", {}, today);
assert.deepEqual(Array.from(weg.lines, (line) => line.ende), ["2026-11-15", "2026-12-15"]);

// 6. Die ergänzten Normalfälle entscheiden Gegenbeispiele und offene Angaben richtig.
function leavesOf(nodes, prefix, answers, pick) {
  nodes.forEach((node, i) => {
    const key = prefix + i;
    if (node.branches) {
      const index = pick(node, key);
      answers[key + "-choice"] = index;
      leavesOf(node.branches[index].checks || [], key + ".b" + index + ".", answers, pick);
    } else if (node.all || node.any) leavesOf(node.all || node.any, key + ".", answers, pick);
    else answers[key] = "yes";
  });
  return answers;
}
const path = (law, id, title) => M.paths(law, id).find((schema) => schema.title.startsWith(title));
const cases = [
  ["StGB", "250", "Schwerer Raub"],
  ["StGB", "227", "Körperverletzung mit Todesfolge"],
  ["InsO", "270a", "Eigenverwaltung"],
  ["StaRUG", "51", "Stabilisierungsanordnung"],
  ["StaRUG", "60", "Gerichtliche Bestätigung"],
  ["KI-VO", "43", "Konformitätsbewertung"],
  ["BGB", "551", "Mietkaution"],
  ["BGB", "543", "Fristlose Kündigung der Wohnung"],
  ["BGB", "573", "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs"],
  ["BGB", "558", "Zustimmung zur Mieterhöhung"],
  ["BGB", "556", "Betriebskostennachzahlung"],
  ["BGB", "556g", "Zu viel gezahlte Miete"],
  ["BGB", "632a", "Abschlagszahlung für erbrachte Bauleistungen"],
  ["BGB", "650f", "Bauhandwerkersicherung"],
];
for (const [law, id, title] of cases) {
  const schema = path(law, id, title);
  assert.ok(schema, title);
  assert.equal(M.groupStatus(schema.checks, "p", {}), "unknown", title);
  const yes = leavesOf(schema.checks, "p", {}, () => 0);
  assert.equal(M.groupStatus(schema.checks, "p", yes), "yes", title);
  assert.ok(M.conclusionFor(schema, yes, "yes"), title);
  // Jedes einzelne beantwortete Blatt ist notwendig oder liegt in einer gewählten Weiche.
  for (const key of Object.keys(yes).filter((k) => !k.endsWith("-choice"))) {
    assert.equal(M.groupStatus(schema.checks, "p", { ...yes, [key]: "no" }), "no", title + " " + key);
    const open = { ...yes };
    delete open[key];
    assert.equal(M.groupStatus(schema.checks, "p", open), "unknown", title + " " + key);
  }
  // Verweise auf Unterprüfungen müssen auflösbar sein.
  (function refs(nodes) {
    for (const node of nodes) {
      if (node.ref) {
        const [refLaw, refId] = node.ref.includes(":") ? node.ref.split(":") : [law, node.ref];
        assert.ok(M.lookup(refLaw, refId), title + " → " + node.ref);
      }
      refs(node.all || node.any || []);
      for (const branch of node.branches || []) refs(branch.checks || []);
    }
  })(schema.checks);
}
const robbery = path("StGB", "250", "Schwerer Raub");
const none = leavesOf(robbery.checks, "p", {}, (node) => node.label === "Erschwerender Umstand" ? node.branches.length - 1 : 0);
assert.equal(M.groupStatus(robbery.checks, "p", none), "no");
assert.match(M.conclusionFor(robbery, none, "no"), /§ 249 Abs\. 1 StGB/);
const weapon = leavesOf(robbery.checks, "p", {}, () => 0);
assert.match(M.conclusionFor(robbery, weapon, "yes"), /§ 250 Abs\. 2 Nr\. 1 StGB/);
const own = path("InsO", "270a", "Eigenverwaltung");
const veto = leavesOf(own.checks, "p", {}, (node) => node.label.startsWith("Vorläufiger Gläubigerausschuss") ? 2 : 0);
assert.equal(M.groupStatus(own.checks, "p", veto), "no");
assert.match(M.conclusionFor(own, veto, "no"), /§ 270b Abs\. 3 Satz 4/);
const ai = path("KI-VO", "43", "Konformitätsbewertung");
const annex3 = leavesOf(ai.checks, "p", {}, (node) => node.label === "Einstufungsweg" ? 1 : 0);
assert.match(M.conclusionFor(ai, annex3, "yes"), /Anhang VI.*Art\. 43 Abs\. 2 KI-VO/);
const heal = path("BGB", "543", "Fristlose Kündigung der Wohnung");
const paid = leavesOf(heal.checks, "p", {}, (node) => node.label.startsWith("Schonfristzahlung") ? 1 : 0);
assert.equal(M.groupStatus(heal.checks, "p", paid), "no");
assert.match(M.conclusionFor(heal, paid, "no"), /§ 569 Abs\. 3 Nr\. 2 Satz 1 BGB/);
// Ausnahmen des § 549 BGB: kein positives Ergebnis, sondern ein offener Hinweis; § 577a Abs. 1a BGB sperrt.
const own573 = path("BGB", "573", "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs");
const exempt = leavesOf(own573.checks, "p", {}, (node) => node.label.startsWith("Geschütztes Mietverhältnis") ? 2 : 0);
assert.equal(M.groupStatus(own573.checks, "p", exempt), "unknown");
const fixedTerm = leavesOf(own573.checks, "p", {}, (node) => node.label.startsWith("Geschütztes Mietverhältnis") ? 1 : 0);
assert.equal(M.groupStatus(own573.checks, "p", fixedTerm), "no");
assert.match(M.conclusionFor(own573, fixedTerm, "no"), /§ 542 Abs\. 2 BGB/);
assert.match(JSON.stringify(own573.checks), /§ 577a Abs\. 1a Satz 1 BGB/);
const annexB = leavesOf(ai.checks, "p", {}, (node) => node.label === "Einstufungsweg" ? node.branches.length - 1 : 0);
assert.equal(M.groupStatus(ai.checks, "p", annexB), "no");
assert.match(M.conclusionFor(ai, annexB, "no"), /Art\. 2 Abs\. 2 KI-VO/);
assert.match(M.conclusionFor(ai, annex3, "yes"), /2\. Dezember 2027/);
const brake = path("BGB", "556g", "Zu viel gezahlte Miete");
const oldLease = leavesOf(brake.checks, "p", {}, (node) => node.label.startsWith("Zeitraum der Rückforderung") ? 2 : 0);
assert.equal(M.groupStatus(brake.checks, "p", oldLease), "yes");
assert.match(M.conclusionFor(brake, oldLease, "yes"), /nur die nach Zugang der Rüge fällig gewordene/);
console.log("Wegweiser geprüft: " + nodes + " Fragen, " + leaves.length + " Prüfziele, " + reachable + " Vorschriften erreichbar");
