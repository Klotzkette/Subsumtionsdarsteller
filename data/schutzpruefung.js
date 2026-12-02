// Schadensersatz aus § 823 Abs. 2 BGB. Antworten gehören immer zur gewählten Norm und Fallgruppe.
(() => {
  "use strict";

  const entries = window.SCHUTZNORMEN || [];
  if (!entries.length) return;
  const labels = new Map();
  const totals = { anerkannt: 0, verneint: 0, offen: 0, eigenstaendig: 0 };
  for (const entry of entries) {
    labels.set(entry.norm, (labels.get(entry.norm) || 0) + 1);
    totals[entry.status]++;
  }
  const hasDecision = (entry) => !!(entry.gericht && entry.az);
  const decisions = entries.filter(hasDecision).length;

  function currentReference(entry) {
    const context = [entry.norm, entry.grenze, entry.fassung].join(" ");
    // "Aufgehoben" can describe the judgment in the case history. Only a
    // repeal attached to the cited norm or its version dates that reference.
    if (entry.historisch || /\baufgehoben\b/i.test([entry.norm, entry.fassung].join(" ")) ||
        /\ba\s*\.\s*F\.|\bhistorisch|\b(?:alte[nr]?|frühere[nr]?|damalige[nr]?) Fassung|\baußer Kraft/i.test(context))
      return undefined;
    const law = entry.law;
    const norms = law === "BGB" ? window.BGB_NORMS : window.GESETZE?.[law]?.norms;
    if (!norms) return undefined;
    // In a chain such as "§ 5 Abs. 1 i. V. m. § 3 BImSchG" the code after
    // the last section also identifies the first one.
    const lead = entry.norm.match(/^(?:§+|Art\.)\s*(\d+[a-z]*)\b/u);
    if (!lead || !entry.norm.includes(law) || !norms.some((norm) => norm.id === lead[1]))
      return undefined;
    const firstCitation = entry.norm.slice(lead[0].length).split(/§|\bArt\./u)[0];
    const otherLaw = ["BGB", ...Object.keys(window.GESETZE || {})].some((code) =>
      code !== law && firstCitation.split(/[,;()\s]+/u).includes(code));
    return otherLaw ? undefined : law + ":" + lead[1];
  }

  // The shortened fact pattern has its own translation, while the decision and
  // its procedural history stay in the language of the source.
  const english = window.SPRACHE_EN ||= {};
  const personQuestion = "Gehört die geschädigte Person in ihrer Rolle zu dem hier geschützten Personenkreis?";
  const personQuestionEn = "Is the injured person among those protected in the role they had here?";
  function registerScope(entry) {
    if (!entry.falltext || !entry.falltextEn) return;
    english[entry.falltext] = entry.falltextEn;
    english[personQuestion + " " + entry.falltext] = personQuestionEn + " " + entry.falltextEn;
    english["Eine eigenständige Anspruchs- oder Haftungsregel ist zu prüfen. " + entry.falltext] =
      "Assess the separate basis for a claim or liability. " + entry.falltextEn;
    english["Die Schutzgesetzfrage bleibt in dieser Fallgruppe offen. " + entry.falltext] =
      "Whether this rule gives an individual a damages claim remains open in this situation. " + entry.falltextEn;
    english["Für diese Fallgruppe lässt sich der geltend gemachte Ersatzanspruch aus § 823 Abs. 2 BGB nicht auf " +
      entry.norm.split(" · ")[0] + " stützen. " + entry.falltext] =
      "In this situation, " + entry.norm.split(" · ")[0] +
      " does not support the damages claim under section 823(2) BGB. " + entry.falltextEn;
  }

  function branchFor(entry) {
    registerScope(entry);
    const citation = (hasDecision(entry)
      ? [entry.gericht, /^\d{4}-\d\d-\d\d$/.test(entry.datum) ? entry.datum.split("-").reverse().join(".") : entry.datum, entry.az, entry.fundstelle]
      : ["Gesetzestext", entry.fundstelle]).filter(Boolean).join(" · ");
    const fullNote = entry.schutz + " " + entry.grenze;
    const branch = {
      id: entry.id,
      group: entry.bereich,
      schutzstatus: entry.status,
      gesetz: entry.law,
      normVerweis: currentReference(entry),
      label: labels.get(entry.norm) > 1 ? entry.norm + " · " + (entry.fallgruppe || entry.falltext || entry.schutz) : entry.norm,
      note: entry.falltext || fullNote,
      sourceNote: entry.falltext ? fullNote : undefined,
      source: [citation, entry.url],
    };
    // "… a. F." already ends the sentence; a second full stop would follow otherwise.
    const normSatz = entry.norm.replace(/\.$/u, "");
    switch (entry.status) {
      case "anerkannt":
        return {
          ...branch,
          conclusion: "Für den geprüften Schaden besteht dem Grunde nach ein Ersatzanspruch aus § 823 Abs. 2 BGB in Verbindung mit " + normSatz + ".",
          negativeConclusion: "Für den geprüften Schaden fehlt eine Voraussetzung des Anspruchs aus § 823 Abs. 2 BGB in Verbindung mit " + normSatz + ".",
          checks: [
            {
              label: "Anwendbarkeit und Normadressat",
              question: "Galt die Vorschrift zur Zeit des Verhaltens für diesen Sachverhalt und traf ihr Gebot oder Verbot die in Anspruch genommene Person?",
            },
            {
              label: "Geschützte Person",
              question: personQuestion + " " + (entry.falltext || entry.schutz),
            },
            {
              label: "Geschütztes Interesse und Gefahr",
              question: "Schützt die Vorschrift gerade das betroffene Interesse gegen die Gefahr, die sich hier verwirklicht hat?" + (entry.falltext ? "" : " " + entry.grenze),
            },
            {
              label: "Objektiver Normverstoß",
              question: "Hat die in Anspruch genommene Person die konkreten Tatbestandsmerkmale erfüllt, durch eigenes Handeln oder bei einer Handlungspflicht durch Unterlassen?",
              ref: branch.normVerweis,
            },
            {
              label: "Rechtswidrigkeit",
              question: "War das Verhalten rechtswidrig, auch nach Prüfung der im Fall in Betracht kommenden Rechtfertigungsgründe?",
            },
            {
              label: "Verschulden",
              question: "War die Person deliktsrechtlich verantwortlich und handelte sie mit der erforderlichen Schuldform? Verlangt das Schutzgesetz Vorsatz, ist dieser festzustellen. Ist der Verstoß auch ohne Verschulden möglich, setzt § 823 Abs. 2 Satz 2 BGB für den Ersatzanspruch Verschulden voraus. Bezugspunkt des Verschuldens ist der Verstoß gegen das Schutzgesetz; auf den daraus entstandenen Schaden muss es sich nicht erstrecken.",
              ref: "BGB:827",
              refs: ["BGB:828"],
            },
            {
              label: "Verursachung der Rechtsverletzung",
              question: "Hat der Verstoß die geschützte Position ursächlich und rechtlich zurechenbar beeinträchtigt? Beim Unterlassen kommt es auf die Wirkung der gebotenen Handlung an.",
            },
            {
              label: "Schaden und Folgezusammenhang",
              question: "Ist aus dieser Beeinträchtigung ein zurechenbarer, nach §§ 249 ff. BGB ersatzfähiger Schaden entstanden? Bei einem immateriellen Schaden ist die gesetzliche Grundlage für Geldentschädigung zu prüfen. Ein Mitverschulden der geschädigten Person kann den Anspruch nach § 254 BGB mindern oder ausschließen und ist gesondert zu prüfen.",
              ref: "BGB:249",
              refs: ["BGB:253", "BGB:254"],
            },
          ],
        };
      case "verneint":
        return {
          ...branch,
          checks: [{
            label: "Schutzbereich dieser Fallgruppe",
            question: "Passen die betroffene Person, ihr Interesse und der geltend gemachte Schaden zu dieser Fallgruppe?",
            branches: [
              {
                label: "Ja, die Fallgruppe trifft zu",
                outcome: "no",
                negativeConclusion: "Für diese Fallgruppe lässt sich der geltend gemachte Ersatzanspruch aus § 823 Abs. 2 BGB nicht auf " + entry.norm.split(" · ")[0] + " stützen. " + (entry.falltext || entry.grenze),
              },
              {
                label: "Nein, der Fall liegt anders",
                outcome: "unknown",
                note: "Für das abweichende Schutzbegehren ist die Schutzgesetzqualität eigenständig zu klären.",
              },
            ],
          }],
        };
      case "eigenstaendig":
        return {
          ...branch,
          outcome: "unknown",
          note: "Eine eigenständige Anspruchs- oder Haftungsregel ist zu prüfen. " + branch.note,
        };
      default:
        // An unresolved question of law cannot supply an affirmative premise.
        return {
          ...branch,
          outcome: "unknown",
          note: "Die Schutzgesetzfrage bleibt in dieser Fallgruppe offen. " + branch.note,
        };
    }
  }

  const civil = ((window.KLICK_PFADE ||= {}).BGB ||= {});
  (civil["823"] ||= []).push({
    title: "Schutzgesetz auswählen und Schadensersatz prüfen",
    obersatz: "Die geschädigte Person könnte nach § 823 Abs. 2 BGB Ersatz verlangen, wenn die gewählte Vorschrift gerade sie und ihr betroffenes Interesse schützt und ihr Verstoß den Schaden schuldhaft verursacht hat.",
    conclusion: "Die Voraussetzungen eines Schadensersatzanspruchs aus § 823 Abs. 2 BGB sind für die ausgewählte Fallgruppe erfüllt.",
    relationsprofil: "zivil",
    schutzkatalog: true,
    ergaenzung: true,
    checks: [{
      label: "Schutzgesetz und Fallgruppe",
      kind: "Schutzgesetz wählen",
      question: "Welche Vorschrift soll die betroffene Person vor diesem Schaden schützen?",
      katalogInfo: "Von " + entries.length + " Fallgruppen sind " + totals.anerkannt + " anerkannt, " +
        totals.verneint + " gerichtlich abgegrenzt und " + totals.offen + " ungeklärt. " +
        totals.eigenstaendig + " betreffen eigenständige Anspruchs- oder Haftungsregeln. " +
        "Für " + decisions + " Fallgruppen ist eine Gerichtsentscheidung hinterlegt.",
      branches: entries.map(branchFor),
    }],
  });
})();
