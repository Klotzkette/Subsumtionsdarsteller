// Rechtsprechung zu bestehenden Prüffragen. Die Positionen gespeicherter Fälle bleiben erhalten.
(() => {
  "use strict";
  const M = window.KlickModell;
  function bgh(datum, az, doc, fundstelle, aussage) {
    return {
      gericht: "BGH", datum, az, fundstelle, aussage,
      url: "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=" +
        doc + "&psml=bsjrsprod.psml&doc.part=L",
    };
  }
  const duldung = bgh("2011-05-11", "VIII ZR 289/09", "KORE310992011", "Rn. 15",
    "Bei der Duldungsvollmacht weiß die vertretene Person, dass jemand für sie auftritt, und lässt das geschehen. Die Gegenseite muss das als Vollmacht verstehen dürfen. Im eBay-Fall wusste die Kontoinhaberin nichts vom Angebot ihres Ehemanns.");
  const anschein = bgh("2011-05-11", "VIII ZR 289/09", "KORE310992011", "Rn. 16–18",
    "Bei der Anscheinsvollmacht hätte die vertretene Person das Auftreten erkennen und verhindern können. Die Gegenseite muss auf die Vollmacht vertrauen dürfen. Dafür ist in der Regel wiederholtes Auftreten über eine gewisse Zeit nötig. Im eBay-Fall reichte die erstmalige unbefugte Nutzung des Kontos nicht aus.");
  duldung.herkunft = "richterrecht";
  anschein.herkunft = "richterrecht";
  const agb = bgh("2012-07-26", "VII ZR 262/11", "KORE311162012", "Leitsatz und Rn. 10–13",
    "Der BGH prüfte, ob die Platzierung einer Entgeltklausel bei einem gewöhnlich kostenlosen Branchenverzeichniseintrag den Kunden im konkreten Formular überrascht.");
  const gebuehr = bgh("2021-04-27", "XI ZR 26/20", "KORE304152021", "Rn. 19–29 und 37–38",
    "Die gegenüber Verbrauchern verwendete Zustimmungsfiktion erlaubte der Bank weitreichende Änderungen ihrer Geschäftsbedingungen. Der BGH erklärte die konkret geprüften Klauseln für unwirksam.");
  const zustimmung = bgh("2024-11-19", "XI ZR 139/23", "KORE700182025", "Rn. 13–18, insbesondere Rn. 17",
    "Allein die weitere Nutzung des Girokontos nach Mitteilung eines rechtsgrundlos erhöhten Entgelts begründete im entschiedenen Fall keine neue Preisvereinbarung.");
  const dreijahr = bgh("2024-11-19", "XI ZR 139/23", "KORE700182025", "Leitsatz und Rn. 21–25",
    "Der Kunde erhielt die ohne Rechtsgrund abgebuchten Entgelte zurück. Dass er sie länger als drei Jahre ohne Widerspruch gezahlt hatte, stand dem Anspruch für sich genommen nicht entgegen. Die besondere Dreijahresregel für Energieverträge ließ sich auf diesen Kontovertrag nicht übertragen.");
  const zahlung = bgh("2016-01-26", "XI ZR 91/14", "KORE303252016", "Leitsätze a–c (im verlinkten Volltext 1–3) zur damaligen Fassung des § 675w BGB",
    "Das Urteil betrifft die damals geltende Fassung von § 675w BGB. Bei einer bestrittenen Onlineüberweisung belegte die technische Aufzeichnung allein keine Zustimmung des Zahlers. Für einen Anscheinsbeweis kam es auch darauf an, wie sicher das Verfahren war und ob es im konkreten Fall richtig angewendet wurde und fehlerfrei funktionierte.");
  const items = [];
  function attach(id, title, basis, claim, rules, label = title) {
    const schema = M.paths("BGB", id).find((s) => s.title === title);
    if (!schema) return;
    function visit(node) {
      if (Object.hasOwn(rules, node.label)) node.rechtsprechung = rules[node.label];
      for (const child of node.any || node.all || []) visit(child);
    }
    schema.checks.forEach(visit);
    items.push({ law: "BGB", id, path: title, label, basis, claim });
  }
  attach("164", "Duldungsvollmacht", "§ 164 BGB · Duldungsvollmacht", false, { "Kenntnis und Dulden": duldung });
  attach("164", "Anscheinsvollmacht", "§ 164 BGB · Anscheinsvollmacht", false,
    { "Erkennbarkeit und Vermeidbarkeit": anschein });
  attach("305c", "Überraschende Klausel", "§ 305c Abs. 1 BGB", false, { Überrumpelung: agb });
  attach("812", "Bankentgelt nach unwirksamer Zustimmungsfiktion zurückverlangen",
    "§ 812 Abs. 1 Satz 1 Alt. 1 i. V. m. §§ 675g, 307 Abs. 1, 306 BGB", true,
    { "Klausel unwirksam": gebuehr, "Keine anderweitige Preisvereinbarung": zustimmung, "Kein anderer Rechtsgrund": dreijahr });
  attach("675u", "Erstattung einer nicht autorisierten Zahlung", "§ 675u Satz 2 BGB", true,
    { "Fehlende Autorisierung": zahlung }, "Nicht autorisierte Zahlung erstatten");
  window.NORMALFAELLE_VERTRAG = [{ label: "Vertretung, AGB und Zahlungsdienste", items }];
})();
