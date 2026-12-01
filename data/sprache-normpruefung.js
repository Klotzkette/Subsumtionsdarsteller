// Fixed language templates for checks generated from statutory provisions.
// An excerpt stays visibly identified as German unless the exact provision
// or a complete, explicitly numbered subsection has an English counterpart.
(() => {
  "use strict";
  const terms = {
    "Prüfformular": "Assessment form",
    "Vermutung oder Auslegungsregel": "Presumption or rule of interpretation",
    "Welche feststehenden Tatsachen lösen die Vermutung oder Auslegungsregel aus? Was spricht im Fall für oder gegen ihr Ergebnis?": "Which established facts trigger the presumption or rule of interpretation? What facts support or rebut the resulting inference?",
    "Frist oder Zeitvoraussetzung": "Deadline or timing requirement",
    "Welches Ereignis ist maßgeblich? Berechnen Sie anhand der Daten, ob die zeitliche Voraussetzung erfüllt ist.": "Which event controls the timing? Use the relevant dates to determine whether the time requirement is met.",
    "Formprüfung": "Required form",
    "Wer hat welche Erklärung in welcher Form abgegeben? Ordnen Sie die Ausführung den Formanforderungen dieser Regelung zu.": "Who made the declaration, and in what form? Compare it with the formal requirements of this provision.",
    "Anwendung einer Verweisung": "Application of a cross-reference",
    "Auf welche Fallgestaltung erstreckt sich die Verweisung? Wie wirkt die in Bezug genommene Vorschrift hier?": "What situation does the cross-reference cover? How does the referenced provision apply here?",
    "Ausschluss oder Unwirksamkeit": "Exclusion or lack of legal effect",
    "Welche Tatsachen sprechen für den gesetzlichen Ausschluss? Wie weit reicht er im konkreten Fall?": "Which facts support the statutory exclusion? How far does it extend in this case?",
    "Anspruchsprüfung": "Elements of a claim",
    "Wer verlangt welche Leistung von wem? Welche Tatsachen tragen den Anspruch nach dieser Regelung?": "Who seeks what from whom? Which facts support the claim under this provision?",
    "Prüfung einer Pflicht": "Existence and scope of a duty",
    "Wer schuldet wem welches Verhalten? Welche Tatsachen begründen die Pflicht und bestimmen ihren Umfang?": "Who owes a duty to whom, and what must that person do? Which facts establish the duty and its scope?",
    "Zustimmung oder Genehmigung": "Consent or subsequent approval",
    "Wer durfte über das Geschäft entscheiden? Welche Zustimmung lag zu welchem Zeitpunkt vor?": "Who had authority to approve the transaction? What consent had been given, and when?",
    "Begriffsprüfung": "Statutory definition",
    "Welche Eigenschaften der Person, Sache oder Handlung erfüllen die gesetzlichen Begriffsmerkmale?": "Which characteristics of the person, thing, or act satisfy the statutory definition?",
    "Befugnis": "Authority to act",
    "Wer kann unter welchen Umständen die genannte Befugnis ausüben? Welche Tatsachen tragen diese Einordnung?": "Who may exercise this authority, and under what circumstances? Which facts support that conclusion?",
    "Gesetzliche Regelung": "Statutory rule",
    "Welche konkreten Tatsachen lassen sich den Aussagen dieser Regelung zuordnen? Erläutern Sie, wie sie im Fall wirkt.": "Which facts correspond to the elements of this provision? Determine how it applies to the case.",
    "Zusammenhang mit der übrigen Vorschrift": "Context within the provision",
    "Reichweite der Rechtsfolge": "Scope of the legal consequence",
    "Rechtsfolge im Fall": "Legal consequence in this case",
    "Gesetzliche Verweisung": "Statutory cross-reference",
    "Anwendungsbereich": "Scope of application",
    "Tatbestandsmerkmale": "Legal elements",
    "Sind die für Ihre Fallgestaltung einschlägigen Verweisungen im Wortlaut in der dort bestimmten Weise berücksichtigt?": "Have you applied the relevant cross-references as directed by the provision?",
    "Welche Voraussetzungen nennt die gewählte Regelung, welche gehören zusammen und welche gelten alternativ? Trägt der Sachverhalt die erforderliche Merkmalskombination?": "Which elements does the provision require? Which must be met together, and which are alternatives? Do the facts satisfy the required combination?",
    "Ergibt sich die von Ihnen bezeichnete Rechtsfolge nach Wortlaut und Reichweite dieser Regelung, einschließlich einschlägiger Ausnahmen?": "Does the provision support the stated legal consequence, taking its wording, scope, and applicable exceptions into account?",
    "Prüfung am Wortlaut": "Assessment under the statutory text",
    "Geltung der ausgewählten Regelung": "Applicability of the selected rule",
    "Prüffragen zum Wortlaut": "Questions on the statutory text",
    "Merkmale und Fallvarianten": "Elements and case variants",
    "Gesetzeswortlaut": "Statutory text",
    "Vollständiger Regelungszusammenhang": "Full provision",
    "Gesetzestext und Quelle": "Statutory text and source",
    "Wortlaut für die eigene Prüfung": "Statutory passage for your assessment",
    "Markierten Wortlaut als Merkmal übernehmen": "Use the selected text as an element",
  };
  const dictionary = globalThis.SPRACHE_EN ||= {};
  const headings = new Map();
  function addHeading(de, en) {
    if (!de || !en) return;
    if (headings.has(de) && headings.get(de) !== en) headings.set(de, null);
    else headings.set(de, en);
  }
  // The actual section title is available for local EU texts and our own translations.
  // Linked federal editions identify the book, not the title of a particular section.
  const eu = globalThis.ENGLISH_LEGAL_SOURCES?.eu || {};
  const national = globalThis.ENGLISH_LEGAL_SOURCES?.national || {};
  const working = globalThis.ENGLISH_WORKING_STATUTES || {};
  for (const [law, book] of Object.entries(globalThis.GESETZE || {})) {
    if (national[law]) addHeading(book.title, national[law].title);
    if (!eu[law] && !working[law]) continue;
    for (const n of book.norms) addHeading(n.title, eu[law]?.sections[n.id]?.[0] || working[law]?.[n.id]?.title);
  }
  for (const n of globalThis.BGB_NORMS || []) addHeading(n.title, working.BGB?.[n.id]?.title);
  for (const [de, en] of headings) if (en && !Object.hasOwn(dictionary, de)) dictionary[de] = en;
  Object.assign(dictionary, terms);
  const known = text => globalThis.SPRACHE_EN?.[text];
  const clean = text => String(text).replace(/\s+/gu, " ").trim();

  function citation(text) {
    return text.replace(/^§§\s*/, "Sections ").replace(/^§\s*/, "Section ").replace(/^Art\.\s*/, "Article ")
      .replace(/ Abs\. (\d+[a-z]?)/g, "($1)").replace(/ Satz /g, ", sentence ").replace(/ Nr\. /g, ", no. ");
  }
  function quotation(text, reference) {
    const cite = reference?.match(/^(?:§|Art\.)\s*(\d+[a-z]*)(?: Abs\. (\d+[a-z]?))? (.+)$/u);
    if (cite) {
      const [, id, number, law] = cite;
      const german = globalThis.KlickModell?.lookup(law, id)?.text ??
        (law === "BGB" ? globalThis.BGB_NORMS?.find(n => n.id === id)?.text : null);
      const english = globalThis.EnglishLaw?.get(law, id)?.text;
      if (german && english) {
        if (clean(german) === clean(text)) return "“" + clean(english) + "”";
        if (number && globalThis.normParagraphs) {
          const de = globalThis.normParagraphs(german).find(part => part.number === number);
          const en = globalThis.normParagraphs(english).find(part => part.number === number);
          if (de && en && clean(de.text) === clean(text)) return "“" + clean(en.text) + "”";
        }
      }
    }
    return "German text: “" + text + "”";
  }
  function format(text) {
    if (/^(?:§{1,2}|Art\.)\s*\d+[a-z]?(?: Abs\. \d+[a-z]?)?(?: Satz \d+)?(?: Nr\. \d+[a-z]?)?(?: [\p{Lu}][\p{L}\d-]*(?: [IVX]+)?)?$/u.test(text)) return citation(text);
    let match = text.match(/^Zu prüfen ist, ob die folgende Regelung aus (.+?) auf den Sachverhalt Anwendung findet: „(.+)“$/u);
    if (match) return "Does this rule in " + citation(match[1]) + " apply to these facts? " + quotation(match[2], match[1]);
    match = text.match(/^Der erfasste Vortrag trägt die Anwendung der geprüften Regelung aus (.+?) auf den Fall\. „(.+)“$/u);
    if (match) return "The facts entered support applying the rule in " + citation(match[1]) + " to this case. " + quotation(match[2], match[1]);
    match = text.match(/^(.+?) Maßgeblicher Wortlaut: „(.+)“$/u);
    if (match && terms[match[1]]) return terms[match[1]] + " " + quotation(match[2]);
    match = text.match(/^Ist folgende gesetzliche Voraussetzung nach dem konkreten Vortrag erfüllt\? „(.+)“$/u);
    if (match) return "Do the facts alleged satisfy the following statutory requirement? " + quotation(match[1]);
    match = text.match(/^Trägt die gesetzliche Folge die im Fall geprüfte Beurteilung\? Rechtsfolgenpassage: „(.+)“$/u);
    if (match) return "Does the legal consequence in this passage support the proposed conclusion? " + quotation(match[1]);
    match = text.match(/^Trägt die gewählte Regelung die Beurteilung auch unter Berücksichtigung der einschlägigen weiteren Aussagen, Verweisungen und Ausnahmen der Vorschrift (.+)\? Welche Bedeutung haben sie für den Fall\?$/u);
    if (match) return "Does that conclusion still follow after considering the other rules, cross-references, and exceptions in " + citation(match[1]) + "? How do they affect this case?";
    match = text.match(/^Ist die konkret geprüfte Regelung trotz der amtlichen Einschränkung auf diesen Fall anwendbar\? (.+)$/u);
    if (match) return "Does this rule apply in this case given the official limitation? " + quotation(match[1]);
    match = text.match(/^Absatz (\d+[a-z]?) · Wortlautprüfung$/u);
    if (match) return "Subsection (" + match[1] + ") · Assessment under the statutory text";
    match = text.match(/^Zu prüfen ist, ob sich die für den Fall geltend gemachte Rechtsfolge aus (.+?) \(„(.+)“\) ergibt\.$/u);
    if (match) return "Does the legal consequence asserted in this case follow from " + citation(match[1]) + " (“" + (known(match[2]) || match[2]) + "”)?";
    match = text.match(/^Nach der eigenen Subsumtion greift die bezeichnete Rechtsfolge aus (.+?) ein\.$/u);
    if (match) return "On your assessment, the legal consequence in " + citation(match[1]) + " applies.";
    match = text.match(/^Erfasst (.+?) die beteiligten Personen und den geschilderten Vorgang \(„(.+)“\)\?$/u);
    if (match) return "Does " + citation(match[1]) + " cover the parties and the events described (“" + (known(match[2]) || match[2]) + "”)?";
    match = text.match(/^Verwirklichen die konkreten Tatsachen die gesetzliche Voraussetzung „(.+)“\? Ordnen Sie jedem Merkmal den Parteivortrag zu\.$/u);
    if (match) return "Do the facts satisfy this statutory requirement? Match the allegations to each element. " + quotation(match[1]);
    match = text.match(/^Passage (\d+)$/u);
    if (match) return "Passage " + match[1];
  }
  globalThis.Pruefsprache = {format};
})();
