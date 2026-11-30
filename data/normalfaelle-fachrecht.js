// Fallvarianten mit entscheidungstragenden Merkmalen aus gerichtlichen Volltexten.
(() => {
  "use strict";
  const paths = (window.KLICK_PFADE ||= {});
  const decision = (gericht, datum, az, url, fundstelle) => ({ gericht, datum, az, url, fundstelle });
  const fact = (label, question, ref, rechtsprechung) => ({
    label, question, ...(ref ? { ref } : {}), ...(rechtsprechung ? { rechtsprechung } : {}),
  });
  const bgh = (date, az, documentId, passage) => decision("BGH", date, az,
    "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=" + documentId + "&psml=bsjrsprod.psml&doc.part=L", passage);
  const theft = bgh("13.11.2019", "3 StR 342/19", "KORE615902020", "Rn. 6");
  const fraud = bgh("08.11.2022", "5 StR 318/22", "KORE624032023", "Rn. 4–6");
  const standing = decision("BVerwG", "24.05.2018", "3 C 18.16",
    "https://www.bverwg.de/de/240518U3C18.16.0", "Rn. 9–11");
  const interim = decision("BVerwG", "23.01.2015", "7 VR 6.14",
    "https://www.bverwg.de/de/230115B7VR6.14.0", "Rn. 8 zum allgemeinen Maßstab des § 80 Abs. 5 VwGO");
  const deposit = decision("BVerwG", "23.11.2011", "8 C 18.10",
    "https://www.bverwg.de/231111U8C18.10.0", "Rn. 14");
  const rang = bgh("12.12.2019", "IX ZR 77/19", "KORE303102020", "Rn. 19–20");
  const besicherung = {
    ...decision("BGH", "23.11.2010", "VI ZR 245/09",
      "https://www.anwalt24.de/urteile/bgh/2010-11-23/vi-zr-245_09", "Rn. 14"),
    herkunft: "richterrecht",
    aussage: "Der BGH leitet aus dem Gesetzeszweck eine ungeschriebene Ausnahme für banküblich besicherte Rückzahlungsansprüche ab.",
  };
  const transfer = bgh("09.01.2025", "3 StR 111/24", "KORE706082025", "Rn. 39–40");
  const suspicious = decision("OLG Frankfurt am Main", "29.05.2024", "3 U 192/23",
    "https://de.openlegaldata.io/case/olghe-2024-05-29-3-u-19223",
    "Gründe II mit Bezug auf den abgedruckten Hinweisbeschluss vom 15.04.2024, dort zur Meldeberechtigung unter b) aa)");

  function example(law, id, label, basis, obersatz, conclusion, checks, ...citations) {
    const book = (paths[law] ||= {});
    const title = "Normalfall · " + label;
    (book[id] ||= []).push({
      title, obersatz, conclusion, checks, ergaenzung: true,
      sources: citations.map((citation) => ({
        label: citation.gericht + ", " + citation.datum + " – " + citation.az + ", " + citation.fundstelle,
        url: citation.url,
      })),
    });
    return { law, id, path: title, label, basis, claim: false };
  }

  const pocket = example("StGB", "242", "Zur Ansicht überlassene Kleinsache", "§ 242 Abs. 1 StGB",
    "Wer eine nur zum Anschauen überlassene Kleinsache an sich nimmt, könnte einen vollendeten Diebstahl begehen.",
    "Die Angaben tragen einen vollendeten Diebstahl der zur Ansicht überlassenen Sache.",
    [
      fact("Fremde bewegliche Sache", "Gehörte die bewegliche Sache bei der Tat zumindest auch einer anderen Person?", "StGB:242"),
      { ...fact("Übergabe zur Ansicht", "Durfte die Person die Sache nur kurz in Anwesenheit des Inhabers ansehen, sodass dieser seine tatsächliche Herrschaft zunächst behielt?", "StGB:242", theft), premise: true },
      fact("Gewahrsamswechsel", "Hat die Person die kleine Sache anschließend ohne Einverständnis in ihren persönlichen Herrschaftsbereich verbracht, sodass der Inhaber nicht mehr frei darauf zugreifen konnte?", "StGB:242", theft),
      fact("Vorsatz und Zueignung", "Wusste die Person um Fremdheit und Gewahrsamsbruch und wollte sie sich oder einem Dritten die Sache zumindest vorübergehend aneignen, wobei sie eine dauernde Verdrängung des Eigentümers zumindest billigend in Kauf nahm?", "StGB:15"),
      fact("Rechtswidrige Zueignung und Schuld", "War die beabsichtigte Zueignung rechtswidrig, war dies vom Vorsatz umfasst und handelte die Person ohne Rechtfertigung und schuldhaft?", "StGB:242"),
    ], theft);

  const fuel = example("StGB", "263", "Unbezahlte Tankfüllung an der Selbstbedienungstankstelle", "§ 263 Abs. 1 und 2, §§ 22, 23 StGB",
    "Wer bereits bei Beginn des Tankens nicht zahlen will, könnte einen vollendeten oder versuchten Betrug begehen.",
    "Die strafrechtliche Einordnung der unbezahlten Tankfüllung folgt aus dem bestätigten Verlauf.",
    [
      fact("Erklärte Zahlungsbereitschaft", "War im üblichen Selbstbedienungsbetrieb nach dem Tanken zu zahlen und spiegelte die Person bei der Entnahme Zahlungsbereitschaft vor, obwohl sie bereits dann nicht zahlen wollte? Fasste sie den Entschluss erst nach dem Tanken, scheidet ein Betrug durch den Tankvorgang aus; dann kommt allenfalls Unterschlagung (§ 246 StGB) in Betracht.", "StGB:263", fraud),
      fact("Täuschungs- und Bereicherungsabsicht", "Wollte die Person das Personal im Vertrauen auf Bezahlung zur Kraftstoffabgabe veranlassen und sich oder einem Dritten durch den entsprechenden Vermögensnachteil einen rechtswidrigen Vorteil verschaffen?", "StGB:263"),
      {
        label: "Wahrnehmung beim Tanken", question: "Welcher Geschehensablauf ist festgestellt?",
        rechtsprechung: fraud,
        branches: [
          { label: "Personal bemerkte den Tankvorgang", checks: [
              fact("Irrtum über die Zahlungsbereitschaft", "Hielt das Personal die Person wegen ihres Auftretens irrtümlich für zahlungsbereit?", "StGB:263", fraud),
              fact("Vermögensverfügung", "Ließ das Personal die Kraftstoffentnahme wegen dieses Irrtums zu und gab dadurch den Kraftstoff aus dem Bestand der Tankstelle frei?", "StGB:263", {
                ...fraud, herkunft: "richterrecht",
                aussage: "Das irrtumsbedingte Dulden der Entnahme kann die Vermögensverfügung sein. Dieses Bindeglied zwischen Irrtum und Schaden ist im Wortlaut des § 263 Abs. 1 StGB nicht ausdrücklich benannt.",
              }),
              fact("Vermögensschaden", "Führte die Entnahme unter Berücksichtigung des wirtschaftlichen Werts des Zahlungsanspruchs zu einem Vermögensnachteil?", "StGB:263"),
            ], conclusion: "Nach den bestätigten Tatsachen ist der Betrug vollendet (§ 263 Abs. 1 StGB).",
            negativeConclusion: "Der vollendete Betrug ist nicht belegt, weil Irrtum, Vermögensverfügung oder Vermögensschaden fehlt. Sind die vorgespiegelte Zahlungsbereitschaft und die Bereicherungsabsicht bestätigt, bleibt der versuchte Betrug zu prüfen (§ 263 Abs. 2, §§ 22, 23 StGB)." },
          { label: "Personal bemerkte den Tankvorgang nicht oder dies ist nicht feststellbar", checks: [
              fact("Unmittelbares Ansetzen", "Hat die Person nach ihrer Vorstellung bereits unmittelbar zur Täuschung angesetzt und ist sie vom Versuch nicht strafbefreiend zurückgetreten?", "StGB:22", fraud),
            ], conclusion: "Der Betrug blieb mangels feststellbaren Irrtums des Personals im strafbaren Versuch (§ 263 Abs. 2, §§ 22, 23 StGB)." },
        ],
      },
      fact("Rechtswidrigkeit und Schuld", "Handelte die Person ohne Rechtfertigung und schuldhaft?", "StGB:263"),
    ], fraud);

  const thirdParty = example("VwGO", "42", "Eigene Rechte bei der Drittanfechtung", "§ 42 Abs. 2 VwGO",
    "Ein Dritter könnte befugt sein, einen an jemand anderen gerichteten Verwaltungsakt anzufechten.",
    "Die mögliche Verletzung eines eigenen Rechts trägt die Klagebefugnis für die Drittanfechtung.",
    [
      { ...fact("Angriff auf einen Verwaltungsakt", "Wendet sich der Kläger gegen einen Verwaltungsakt, dessen Adressat jemand anderes ist?", "VwGO:42"), premise: true },
      fact("Eigene geschützte Position", "Kann sich der Kläger auf ein eigenes Recht stützen, etwa sein Grundstückseigentum oder eine Norm, die gerade auch Personen in seiner Lage schützt?", "VwGO:42", standing),
      fact("Mögliche Verletzung", "Lässt das konkrete Klagevorbringen eine Verletzung dieser eigenen Position möglich erscheinen? Die Möglichkeit entfällt, wenn eine Verletzung offensichtlich unter keinem Gesichtspunkt in Betracht kommt.", "VwGO:42", standing),
    ], standing);

  const provisional = example("VwGO", "80", "Eilantrag gegen eine Betriebsuntersagung bei offenem Prozessausgang", "§ 80 Abs. 2 Satz 1 Nr. 4, Abs. 3 und 5 VwGO",
    "Bei einem zulässigen Antrag könnte der Eilantrag Erfolg haben, weil die Vollziehungsanordnung nicht ordnungsgemäß begründet ist oder weil bei offenem Prozessausgang die Folgenabwägung für die Wiederherstellung der aufschiebenden Wirkung spricht.",
    "Die selbständige gerichtliche Abwägung trägt die Wiederherstellung der aufschiebenden Wirkung.",
    [
      {
        label: "Vollziehungsanordnung und Begründung", question: "Was ist zur behördlichen Anordnung der sofortigen Vollziehung festgestellt?", ref: "VwGO:80",
        branches: [
          { label: "Angeordnet und einzelfallbezogen schriftlich begründet oder Begründung nach § 80 Abs. 3 Satz 2 VwGO entbehrlich", checks: [
              fact("Offener Ausgang der Hauptsache", "Lassen sich die Erfolgsaussichten des Rechtsbehelfs auch nach summarischer Prüfung wegen der Dringlichkeit oder Komplexität nicht hinreichend beurteilen?", "VwGO:80", interim),
              fact("Folgenvergleich", "Wiegen die konkreten Nachteile für den Betrieb bei sofortigem Vollzug schwerer als die Gefahren für die Allgemeinheit oder Dritte bei einem Aufschub, jeweils für den Fall des späteren gegenteiligen Urteils?", "VwGO:80", interim),
            ],
            negativeConclusion: "Diese Fallvariante trägt die Wiederherstellung nicht. Sie setzt offene Erfolgsaussichten und schwerer wiegende Nachteile des Betriebs voraus. Lassen sich die Erfolgsaussichten beurteilen, sind sie in die Abwägung einzustellen." },
          { label: "Angeordnet, aber nicht oder nur formelhaft begründet (kein Fall des § 80 Abs. 3 Satz 2 VwGO)", outcome: "yes",
            conclusion: "Die Vollziehungsanordnung genügt § 80 Abs. 3 Satz 1 VwGO nicht und ist schon deshalb aufzuheben. Der Eilantrag hat insoweit Erfolg, ohne dass es auf die Folgenabwägung ankommt. Die Behörde kann die sofortige Vollziehung mit ordnungsgemäßer Begründung erneut anordnen." },
          { label: "Keine behördliche Vollziehungsanordnung", outcome: "no",
            negativeConclusion: "Ohne Anordnung nach § 80 Abs. 2 Satz 1 Nr. 4 VwGO ist ein Antrag auf Wiederherstellung der aufschiebenden Wirkung nicht statthaft. Entfällt die aufschiebende Wirkung kraft Gesetzes, ist stattdessen ihre Anordnung zu beantragen (§ 80 Abs. 5 Satz 1 Alt. 1 VwGO)." },
        ],
      },
    ], interim);

  const investments = example("KWG", "32", "Gelder mit festem Rückzahlungsversprechen annehmen", "§ 32 Abs. 1, § 1 Abs. 1 Satz 2 Nr. 1 KWG",
    "Wer im Inland Publikumsgelder mit einem festen Rückzahlungsversprechen annimmt, könnte für dieses Einlagengeschäft eine Erlaubnis benötigen.",
    "Das bestätigte Einlagengeschäft im Inland unterliegt dem Erlaubnisvorbehalt.",
    [
      fact("Annahme von Publikumsgeldern", "Nimmt der Betreiber fremde Gelder des Publikums für eigene Zwecke entgegen?", "KWG:1"),
      { label: "Rückzahlungsanspruch und Ausnahmen", all: [
        fact("Fester Rückzahlungsanspruch", "Ist den Geldgebern die Rückzahlung bei Fälligkeit unabhängig vom Geschäftserfolg und ohne weitere Bedingung versprochen?", "KWG:1", deposit),
        fact("Kein wirksamer qualifizierter Rangrücktritt", "Fehlt eine wirksame Abrede, die Zahlungen schon vor der Insolvenz auf ungebundenes Vermögen und im Insolvenzverfahren auf einen Nachrang gegenüber allen gewöhnlichen Insolvenzgläubigern beschränkt? Bei einer AGB-Klausel sind Einbeziehung und Wirksamkeit zu prüfen.", "KWG:1", rang),
        fact("Keine Verbriefung in Inhaber- oder Orderschuldverschreibungen", "Fehlt eine Verbriefung des Rückzahlungsanspruchs in Inhaber- oder Orderschuldverschreibungen?", "KWG:1"),
        fact("Keine bankübliche Besicherung", "Fehlt für den Rückzahlungsanspruch eine bankübliche Besicherung?", "KWG:1", besicherung),
      ] },
      {
        label: "Betrieb im Inland", any: [
          fact("Gewerbsmäßiges Betreiben", "War die Tätigkeit im Inland auf gewisse Dauer und die Erzielung von Gewinn angelegt? Ein tatsächlich erzielter Gewinn ist hierfür entbehrlich.", "KWG:32", deposit),
          fact("Umfang des Geschäftsbetriebs", "Wurde das Geschäft im Inland in einem Umfang betrieben, der einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert?", "KWG:32"),
        ],
      },
      fact("Anwendungsbereich der Erlaubnis", "Gilt der deutsche Erlaubnisvorbehalt für diesen Betreiber, ohne einschlägige Bereichsausnahme, Freistellung oder grenzüberschreitende Berechtigung?", "KWG:2"),
    ], deposit, rang, besicherung);

  const remittance = example("ZAG", "10", "Geld für einen benannten Empfänger weiterleiten", "§ 10 Abs. 1, § 1 Abs. 1 Satz 2 Nr. 6 ZAG",
    "Ein selbständiger Anbieter nimmt Kundengeld zur Weiterleitung an Dritte entgegen. Dafür könnte eine Erlaubnis als Zahlungsinstitut erforderlich sein.",
    "Die bestätigte Tätigkeit ist ein erlaubnispflichtiges Finanztransfergeschäft im Inland.",
    [
      fact("Zweck des Empfangs", "Nimmt der Anbieter Geld allein zu dem Zweck entgegen, einen entsprechenden Betrag an den Empfänger oder dessen Zahlungsdienstleister zu übermitteln?", "ZAG:1"),
      fact("Ohne Zahlungskonto", "Wird hierfür aufseiten des Zahlers und des Empfängers kein Zahlungskonto auf deren Namen eingerichtet?", "ZAG:1"),
      fact("Eigene Leistung", "Übernimmt der Anbieter selbst die Entgegennahme und Weiterleitung als Zahlungsdienst? Das kann auch eine natürliche Person innerhalb eines arbeitsteiligen Verbunds betreffen.", "ZAG:10", transfer),
      fact("Gewerblicher Inlandsbetrieb", "Wird die Leistung im Inland gewerbsmäßig oder in einem Umfang erbracht, der einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb erfordert?", "ZAG:10"),
      fact("Erlaubnisregime", "Gilt für den Anbieter § 10 ZAG, ohne einschlägige gesetzliche Ausnahme, anderweitige Zulassung oder Berechtigung aus dem Europäischen Wirtschaftsraum?", "ZAG:2"),
    ], transfer);

  const bankReport = example("GwG", "43", "Meldepflicht einer Bank bei möglicher strafbarer Herkunft", "§ 43 Abs. 1 Satz 1 Nr. 1 GwG",
    "Bei der Prüfung eines Kundenkontos könnte die Bank auf Tatsachen gestoßen sein, die eine Verdachtsmeldung wegen der möglichen Herkunft von Geldern aus einer Straftat erfordern.",
    "Der Sachverhalt ist unabhängig vom Betrag unverzüglich der Zentralstelle für Finanztransaktionsuntersuchungen zu melden. Die gemeldete Transaktion darf grundsätzlich erst nach Zustimmung oder nach Ablauf des dritten Werktags nach dem Abgangstag der Meldung durchgeführt werden (§ 46 Abs. 1 GwG). Der Vertragspartner, der Auftraggeber der Transaktion und sonstige Dritte dürfen von der Meldung nicht in Kenntnis gesetzt werden (§ 47 Abs. 1 GwG).",
    [
      fact("Verpflichtete Bank", "Handelt es sich um ein nach § 2 GwG verpflichtetes Kreditinstitut?", "GwG:2"),
      fact("Bezug zum Vermögensgegenstand", "Bezieht sich die fragliche Geschäftsbeziehung, das Maklergeschäft oder die Transaktion auf einen bestimmbaren Vermögensgegenstand?", "GwG:43"),
      fact("Tatsächliche Anhaltspunkte", "Deuten konkrete, im Gesamtbild bewertete Tatsachen darauf hin, dass dieser Gegenstand aus einer strafbaren Handlung stammt, die eine Vortat der Geldwäsche sein könnte? Nach dem OLG muss die Bank die Vortat weder rechtlich sicher einordnen noch den Sachverhalt ausermitteln.", "GwG:43", suspicious),
    ], suspicious);

  window.NORMALFAELLE_FACHRECHT = [
    { label: "Strafrecht", items: [pocket, fuel] },
    { label: "Verwaltungsprozess", items: [thirdParty, provisional] },
    { label: "Finanzaufsicht", items: [investments, remittance] },
    { label: "Geldwäscheprävention", items: [bankReport] },
  ];
})();
