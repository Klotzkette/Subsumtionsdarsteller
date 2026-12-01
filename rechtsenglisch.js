// Display sources never participate in the German-law decision rules.
(() => {
  "use strict";
  const {national, eu} = window.ENGLISH_LEGAL_SOURCES;
  const working = window.ENGLISH_WORKING_STATUTES;
  const authorities = {
    KWG: {
      title: "Banking Act",
      source: "https://www.bundesbank.de/resource/blob/622628/18f965c6da261cdce6cb5be3a023f8ad/mL/gesetz-ueber-das-kreditwesen-kwg-data.pdf",
      edition: "Historical edition incorporating amendments through July 15, 2014.",
      credit: "Unofficial working translation by Deutsche Bundesbank."
    },
    ZAG: {
      title: "Payment Services Oversight Act",
      source: "https://www.bundesbank.de/en/homepage/payment-services-oversight-act-zahlungs-dienste-aufsichts-gesetz-zag--836488",
      edition: "Historical edition incorporating amendments through December 12, 2019.",
      credit: "Unofficial working translation published by Deutsche Bundesbank."
    },
    GwG: {
      title: "Anti-Money Laundering Act",
      source: "https://www.bafin.de/SharedDocs/Veroeffentlichungen/EN/Aufsichtsrecht/Gesetz/GwG_en.html",
      edition: "Historical edition incorporating amendments through June 23, 2017.",
      credit: "Unofficial English translation published by BaFin."
    }
  };
  const entry = (object, key) => Object.prototype.hasOwnProperty.call(object, key) ? object[key] : undefined;

  function get(law, id) {
    const european = entry(eu, law);
    if (european) {
      const row = entry(european.sections, id);
      if (!row) return null;
      const source = european.source + "#" + row[2];
      const credit = european.source.includes("CELEX:0")
        ? "© European Union. EUR-Lex consolidation, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Reformatted for offline reading."
        : "© European Union. English Official Journal text, reformatted for offline reading.";
      return {kind: "eu", title: row[0], text: row[1], source, sectionLink: source, edition: european.edition, credit};
    }

    const federal = entry(national, law);
    const anchor = federal && entry(federal.anchors, id);
    const sectionLink = anchor ? federal.source + "#" + anchor : "";
    const project = entry(working, law);
    const own = project && entry(project, id);
    if (own) {
      return {kind: "working", title: own.title, text: own.text, source: own.source, sectionLink,
        edition: own.edition, credit: "Project translation of the German text. Only the German text is authoritative."};
    }
    if (federal) {
      return {kind: "link", title: federal.title, text: "", source: federal.source, sectionLink,
        edition: federal.edition, credit: "Translation published on Gesetze im Internet. Its edition can differ from the German text shown here."};
    }
    const agency = entry(authorities, law);
    return agency ? {kind: "link", text: "", sectionLink: "", ...agency} : null;
  }

  window.EnglishLaw = {get};
})();
