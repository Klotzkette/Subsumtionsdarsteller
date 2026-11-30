// Redaktionsstand 30. November 2026. Die Stationen strukturieren eine Fallbearbeitung.
(() => {
  "use strict";

  const statutes = {
    BGB: "bgb",
    ZPO: "zpo",
    ArbGG: "arbgg",
    FamFG: "famfg",
    StPO: "stpo",
    StGB: "stgb",
    OWiG: "owig_1968",
    StVollzG: "stvollzg",
    VwGO: "vwgo",
    FGO: "fgo",
    SGG: "sgg",
    VwVfG: "vwvfg",
    GwG: "gwg_2017",
    GWB: "gwb",
    PatG: "patg",
    BVerfGG: "bverfgg",
    GKG: "gkg_2004",
    FamGKG: "famgkg",
    GNotKG: "gnotkg",
    RVG: "rvg",
    KSchG: "kschg",
  };
  function refs(law, ...ids) {
    return ids.map((id) => ({
      label: "§ " + id + " " + law,
      url:
        "https://www.gesetze-im-internet.de/" +
        statutes[law] +
        "/__" +
        id +
        ".html",
    }));
  }
  const emrk = {
    label: "Art. 6 Abs. 2 EMRK",
    url: "https://www.echr.coe.int/documents/d/echr/convention_deu",
  };
  const uvgo = {
    label: "§§ 1, 2, 6 und 8 UVgO",
    url: "https://www.verwaltungsvorschriften-im-internet.de/bsvwvbund_02022017_IB6261902.htm",
  };
  const station = (id, label, question, hint) => ({
    id,
    kind: id,
    label,
    question,
    hint,
  });
  const profiles = new Map();
  function add(id, method, label, summary, stations, sources, example) {
    profiles.set(id, {
      id,
      method,
      kernel: method === "civil" ? "civil" : "neutral",
      label,
      summary,
      stations,
      sources,
      example,
    });
  }

  const pleading = station(
    "pleading",
    "Klägerstation · Schlüssigkeit",
    "Welche konkreten Tatsachen tragen, als wahr unterstellt, den geltend gemachten Anspruch?",
    "Antrag, Anspruchsgrundlage und Tatsachen zu jedem Merkmal zuordnen. Erkennbare Gegenrechte im eigenen Vortrag mitprüfen.",
  );
  const response = station(
    "response",
    "Beklagtenstation · Erheblichkeit",
    "Bestreitet die Gegenseite eine erhebliche Tatsache oder trägt sie ein selbständiges Gegenrecht vor?",
    "Bestreiten, rechtshindernde und rechtsvernichtende Einwendungen sowie Einreden auseinanderhalten. Erklärungen mit Nichtwissen und das Bestreiten mit ausreichender Substanz richten sich nach § 138 ZPO.",
  );
  const reply = station(
    "reply",
    "Replik · Antwort auf den Gegenvortrag",
    "Was wird zugestanden, bestritten oder als Gegeneinwand erwidert?",
    "Den behaupteten Gegeneinwand zunächst als wahr unterstellen. Auch die weitere Erwiderung kann darüber entscheiden, welche Tatsachen streitig bleiben.",
  );
  const proof = station(
    "proof",
    "Beweisstation",
    "Welche entscheidungserheblichen Tatsachen sind streitig und wie können sie bewiesen werden?",
    "Beweisthema, Beweismittel, Darlegungs- und Beweislast sowie gesetzliche Vermutungen festhalten. Ein Beweisangebot ersetzt die Beweisaufnahme nicht. Ein non liquet setzt ausgeschöpfte Erkenntnismöglichkeiten voraus.",
  );
  const civilFinding = station(
    "finding",
    "Ergebnis der Anspruchsprüfung",
    "Welcher Antrag wäre nach den ausdrücklich zugrunde gelegten Annahmen in welchem Umfang begründet?",
    "Zulässigkeit vorab eigens prüfen. Offene Beweisthemen bedingt ausweisen. Das Gericht würdigt den Prozessstoff und trifft die Entscheidung.",
  );
  const civilStations = [pleading, response, reply, proof, civilFinding];
  const civilSources = refs("ZPO", 138, 139, 286, 288, 292);
  add(
    "zivil",
    "civil",
    "Zivilprozess · Anspruchsklage",
    "Ein Parteivortrag wird zunächst als wahr unterstellt. Erhebliches Bestreiten führt zur Beweisfrage. Bei Einwendungen und Einreden kommt es auf deren eigene Voraussetzungen an.",
    civilStations,
    civilSources,
    "Der Verkäufer verlangt den Kaufpreis. Der Käufer bestreitet den Vertragsschluss und beruft sich hilfsweise auf Zahlung.",
  );
  add(
    "arb",
    "civil",
    "Arbeitsgericht · Urteilsverfahren",
    "Vor dem Arbeitsgericht gelten im Urteilsverfahren die ZPO-Regeln nach Maßgabe des § 46 Abs. 2 ArbGG. Je nach Streitgegenstand gelten besondere Darlegungs- und Beweisregeln.",
    civilStations,
    [...refs("ArbGG", 2, 46), ...refs("KSchG", 1), ...civilSources],
    "Im Vergütungsprozess bestreitet der Arbeitgeber den Umfang der behaupteten Arbeitsleistung.",
  );
  const investigate = station(
    "investigation",
    "Weitere Aufklärung",
    "Welche entscheidungserheblichen Tatsachen sind weiter aufzuklären?",
    "Konkrete Informationslücken, erreichbare Beweismittel und Mitwirkungsmöglichkeiten festhalten. Für erwiesen dürfen nur entsprechend festgestellte Tatsachen eingesetzt werden.",
  );
  const authoritiesFinding = station(
    "finding",
    "Bedingtes Ergebnis",
    "Welche Rechtsfolge käme bei den festgehaltenen Annahmen in Betracht?",
    "Tragende Tatsachen, den rechtlichen Maßstab und verbleibende Ungewissheit getrennt benennen. Die zuständige Stelle entscheidet.",
  );
  add(
    "arb-beschluss",
    "investigation",
    "Arbeitsgericht · Beschlussverfahren",
    "Im Beschlussverfahren erforscht das Arbeitsgericht den Sachverhalt im Rahmen der gestellten Anträge von Amts wegen. Die Beteiligten wirken an der Aufklärung mit.",
    [
      station(
        "matter",
        "Antrag und Beteiligte",
        "Welcher betriebsverfassungsrechtliche oder andere zugewiesene Gegenstand wird verfolgt?",
        "Verfahrensart nach §§ 2a, 80 ArbGG und Beteiligtenstellung klären.",
      ),
      investigate,
      authoritiesFinding,
    ],
    refs("ArbGG", "2a", 80, 83),
    "Ein Betriebsrat begehrt die Feststellung eines Mitbestimmungsrechts.",
  );
  add(
    "familie",
    "investigation",
    "Familiengericht · Verfahren mit Amtsermittlung",
    "Etwa in selbständigen Kindschaftssachen gilt § 26 FamFG. Ehesachen und Familienstreitsachen haben eigene Verfahrensregeln. Die Art der Familiensache ist zuerst zu bestimmen.",
    [
      station(
        "matter",
        "Verfahrensart und Beteiligte",
        "Welches familienrechtliche Begehren liegt vor?",
        "Den Gegenstand nach §§ 111, 112 FamFG einordnen und die einschlägigen Anhörungen bestimmen.",
      ),
      station(
        "record",
        "Beteiligtenvorbringen",
        "Welche Umstände und Unterlagen haben die Beteiligten eingebracht?",
        "Mitwirkung nach § 27 FamFG berücksichtigen; ein unbestrittenes Vorbringen beendet die gerichtliche Aufklärung nicht automatisch.",
      ),
      investigate,
      station(
        "proof",
        "Beweiserhebung",
        "Welche Feststellungen erfordern eine förmliche Beweisaufnahme?",
        "§§ 29, 30 FamFG und das rechtliche Gehör der Beteiligten prüfen.",
      ),
      authoritiesFinding,
    ],
    refs("FamFG", 26, 27, 29, 30, 37, 111, 112, 113),
    "In einer Umgangssache sind die entscheidungserheblichen Umstände des Kindes aufzuklären.",
  );
  add(
    "familie-streit",
    "civil",
    "Familiengericht · selbständige Familienstreitsache",
    "Für die in § 112 FamFG bestimmten Familienstreitsachen verweist § 113 FamFG auf die ZPO. Der Antragsteller und der Antragsgegner tragen vor. Besondere familienrechtliche Vorschriften bleiben maßgeblich.",
    [
      station(
        "pleading",
        "Antragstellerstation",
        "Welche Tatsachen tragen den geltend gemachten familienrechtlichen Anspruch?",
        "Antrag, Zeitraum, Anspruchsgrund und Höhe konkretisieren.",
      ),
      station(
        "response",
        "Antragsgegnerstation",
        "Welche anspruchserheblichen Tatsachen werden bestritten oder welche Gegenrechte geltend gemacht?",
        "Die Darlegungslast für jede einzelne Voraussetzung bestimmen, besondere Auskunfts- und Aufklärungsbefugnisse beachten.",
      ),
      reply,
      proof,
      station(
        "finding",
        "Ergebnis zum Antrag",
        "In welchem Umfang wäre der Antrag nach den zugrunde gelegten Annahmen begründet?",
        "Die Entscheidung im Familienstreit ergeht durch Beschluss.",
      ),
    ],
    [...refs("FamFG", 112, 113, 116, 235), ...civilSources],
    "Ein volljähriges Kind beantragt Unterhalt. Die Leistungsfähigkeit wird bestritten.",
  );
  add(
    "familie-ehe",
    "investigation",
    "Familiengericht · Ehesache",
    "§ 113 FamFG verweist auf die ZPO. In Ehesachen ordnet § 127 FamFG eigene Ermittlungen von Amts wegen an und begrenzt die Verwertung nicht vorgebrachter Tatsachen.",
    [
      station(
        "matter",
        "Eheantrag",
        "Welche Ehesache und welcher Antrag liegen vor?",
        "Bei einem Scheidungsantrag das Scheitern der Ehe und die gesetzlichen Vermutungen prüfen.",
      ),
      station(
        "record",
        "Vorbringen beider Ehegatten",
        "Welche Angaben gibt es zu Trennung, Scheitern und etwaigen Härtegründen?",
        "Anhörungen und die Beschränkungen nach § 127 Abs. 2 und 3 FamFG berücksichtigen.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [...refs("FamFG", 113, 121, 127, 128), ...refs("BGB", 1565, 1566)],
    "Ein Ehegatte beantragt die Scheidung. Der andere widerspricht den Angaben über das Getrenntleben.",
  );
  add(
    "nachlass",
    "investigation",
    "Nachlassgericht · Erbschein",
    "Das Nachlassgericht ermittelt von Amts wegen. Den Erbschein darf es erst erteilen, wenn es die zur Begründung des Antrags erforderlichen Tatsachen für festgestellt erachtet.",
    [
      station(
        "matter",
        "Erbscheinsantrag",
        "Welche Erbenstellung und Erbquoten soll der Erbschein ausweisen?",
        "Gesetzliche oder gewillkürte Erbfolge und Art des beantragten Erbscheins bestimmen.",
      ),
      station(
        "record",
        "Unterlagen und Erklärungen",
        "Welche Urkunden, Verfügungen von Todes wegen und Angaben liegen vor?",
        "Nachweise und gegebenenfalls eidesstattliche Versicherung nach § 352 FamFG prüfen.",
      ),
      investigate,
      authoritiesFinding,
    ],
    refs("FamFG", 26, 29, 37, 352, "352e"),
    "Mehrere Beteiligte legen unterschiedliche Testamente vor. Die Wirksamkeit und zeitliche Abfolge sind offen.",
  );

  const presumption =
    "Bis zum gesetzlichen Nachweis der Schuld gilt die Unschuldsvermutung. Die beschuldigte Person muss ihre Unschuld nicht beweisen.";
  const criminalRecord = station(
    "record",
    "Belastende und entlastende Umstände",
    "Welche konkreten Anhaltspunkte sprechen für und welche gegen die Annahme?",
    "Quelle, Verlässlichkeit, alternative Erklärungen und offene Fragen vermerken. Schweigen der beschuldigten Person füllt eine Tatsachenlücke nicht.",
  );
  const prognosis = station(
    "prognosis",
    "Prognose zum Verfahrensstadium",
    "Trägt der bisherige Erkenntnisstand die konkret geprüfte Verfahrensschwelle?",
    "Maßstab, tatsächliche Grundlage und offene Punkte benennen. Die vorläufige Einschätzung enthält keinen Schuldspruch.",
  );
  add(
    "straf-materiell",
    "material",
    "Strafrecht · materielle Vorprüfung",
    "Tatbestand, Rechtswidrigkeit und Schuld lassen sich unter einer Sachverhaltsannahme prüfen. " +
      presumption,
    [
      station(
        "matter",
        "Tatbestand",
        "Welches Verhalten und welche subjektiven Voraussetzungen sind behauptet?",
        "Vorsatz, Fahrlässigkeit und gegebenenfalls Versuch anhand des konkreten Delikts prüfen.",
      ),
      criminalRecord,
      station(
        "standard",
        "Rechtfertigung und Schuld",
        "Gibt es tatsächliche Anhaltspunkte für Rechtfertigung, Entschuldigung oder Schuldausschluss?",
        "Offene Entlastungsmöglichkeiten benennen und die anwendbare Vorschrift zuordnen.",
      ),
      station(
        "finding",
        "Hypothetische rechtliche Einordnung",
        "Wie wäre der ausdrücklich unterstellte Sachverhalt rechtlich einzuordnen?",
        "Ob das Verhalten tatsächlich erwiesen ist, bleibt einer verfahrensgerechten Feststellung vorbehalten.",
      ),
    ],
    [...refs("StGB", 15, 16, 32), ...refs("StPO", 261), emrk],
    "Eine Äußerung wird als Täuschung geschildert. Kenntnis und Vorsatz sind ungeklärt.",
  );
  add(
    "straf-anfang",
    "investigation",
    "Strafverfahren · Anfangsverdacht",
    "Zureichende tatsächliche Anhaltspunkte für eine verfolgbare Straftat lösen die Prüfung nach § 152 Abs. 2 StPO aus. Die Staatsanwaltschaft erforscht auch entlastende Umstände. " +
      presumption,
    [
      criminalRecord,
      station(
        "standard",
        "Anfangsverdacht",
        "Welche nachprüfbaren tatsächlichen Anhaltspunkte bestehen für die konkrete Straftat?",
        "Eine bloße Vermutung reicht nicht. Die Schwelle für weitere Ermittlungen ist eigenständig zu beurteilen.",
      ),
      investigate,
      prognosis,
    ],
    [...refs("StPO", 152, 160), emrk],
    "Eine Anzeige schildert eine konkrete Zahlung. Die behauptete Täuschung ist anhand weiterer Umstände einzuordnen.",
  );
  add(
    "straf-anklage",
    "investigation",
    "Strafverfahren · Anklageprognose",
    "Die Staatsanwaltschaft prüft am Ende der Ermittlungen, ob genügender Anlass zur Anklage besteht. Für den hinreichenden Tatverdacht muss eine Verurteilung nach vorläufiger Bewertung wahrscheinlicher sein als ein Freispruch. " +
      presumption,
    [
      criminalRecord,
      station(
        "standard",
        "Hinreichender Tatverdacht",
        "Welche verwertbaren Beweismittel könnten eine Verurteilung in einer Hauptverhandlung tragen?",
        "Belastbarkeit, Entlastung, Verfahrenshindernisse und gegebenenfalls weitere Ermittlungen berücksichtigen.",
      ),
      prognosis,
    ],
    [...refs("StPO", 160, 170), emrk],
    "Die Ermittlungsakte enthält widersprüchliche Aussagen. Die Staatsanwaltschaft prüft Anklage oder Einstellung.",
  );
  add(
    "straf-eroeffnung",
    "review",
    "Strafverfahren · gerichtliches Zwischenverfahren",
    "Das Gericht prüft nach Anklage eigenständig, ob die Ergebnisse des vorbereitenden Verfahrens hinreichenden Tatverdacht begründen (§ 203 StPO). " +
      presumption,
    [
      station(
        "matter",
        "Gegenstand der Anklage",
        "Welche Tat in welchem prozessualen Sinn wird angeklagt?",
        "Anklageschrift, Verfahrensvoraussetzungen und Einwendungen des Angeschuldigten erfassen.",
      ),
      criminalRecord,
      station(
        "standard",
        "Gerichtliche Eröffnungsprüfung",
        "Lassen die Ergebnisse eine spätere Verurteilung hinreichend wahrscheinlich erscheinen?",
        "Das Gericht kann vor seiner Entscheidung ergänzende Beweiserhebungen anordnen.",
      ),
      prognosis,
    ],
    [...refs("StPO", 199, 201, 202, 203), emrk],
    "Die Anklage liegt beim Gericht. Der Angeschuldigte hat Einwendungen gegen die Eröffnung erhoben.",
  );
  add(
    "straf-haupt",
    "evidence",
    "Strafverfahren · Hauptverhandlung",
    "Das Gericht erhebt die entscheidungserheblichen Beweise von Amts wegen und entscheidet nach seiner aus dem Inbegriff der Verhandlung geschöpften Überzeugung. " +
      presumption,
    [
      station(
        "matter",
        "Gegenstand der Hauptverhandlung",
        "Welche angeklagte Tat ist Gegenstand des Verfahrens?",
        "Prüfungsgegenstand und Verfahrenshindernisse vor der materiellen Würdigung bestimmen.",
      ),
      criminalRecord,
      station(
        "proof",
        "Beweisaufnahme und Würdigung",
        "Welche Beweise sind zulässig in die Hauptverhandlung eingeführt und was ergibt deren Gesamtwürdigung?",
        "Auch entlastende Beweise würdigen. Ein Verdacht genügt für eine Verurteilung nicht.",
      ),
      station(
        "finding",
        "Grenze der Feststellung",
        "Welche entscheidungserheblichen Tatsachen bleiben nach dem unterstellten Beweisergebnis zweifelhaft?",
        "Verbleibende erhebliche Zweifel an der Schuld wirken zugunsten des Angeklagten. Eine Entscheidung trifft allein das Gericht.",
      ),
    ],
    [...refs("StPO", 244, 261, 264), emrk],
    "Welche tatsächliche Bedeutung eine Zeugenaussage hat, wird in der Hauptverhandlung gewürdigt.",
  );
  add(
    "owi",
    "investigation",
    "Bußgeldverfahren · Behörde und Gericht",
    "Die Verwaltungsbehörde entscheidet über die Verfolgung nach pflichtgemäßem Ermessen. Nach zulässigem Einspruch richtet sich das gerichtliche Verfahren nach dem OWiG und ergänzend nach der StPO.",
    [
      station(
        "matter",
        "Verfahrensstand",
        "Liegt ein Bußgeldbescheid, ein Einspruch oder ein gerichtliches Verfahren vor?",
        "Behördliche Verfolgung, Einspruchsfrist und gerichtlichen Verfahrensgegenstand unterscheiden.",
      ),
      criminalRecord,
      station(
        "proof",
        "Tatnachweis im Bußgeldverfahren",
        "Welche Merkmale und welcher Verschuldensvorwurf lassen sich auf welcher Grundlage feststellen?",
        "Im gerichtlichen Verfahren gilt die Aufklärungspflicht mit den Besonderheiten des § 77 OWiG. Die betroffene Person muss ihre Unschuld nicht beweisen.",
      ),
      authoritiesFinding,
    ],
    [...refs("OWiG", 46, 47, 67, 69, 71, 77), emrk],
    "Nach Einspruch ist zu prüfen, welche Feststellungen den Bußgeldvorwurf tragen könnten.",
  );
  add(
    "vollzug",
    "review",
    "Strafvollzug · gerichtliche Kontrolle",
    "Gegen eine Maßnahme oder ihre Ablehnung oder Unterlassung kommt ein Antrag auf gerichtliche Entscheidung nach § 109 StVollzG in Betracht. Die materielle Grundlage kann sich aus Landesrecht ergeben.",
    [
      station(
        "admissibility",
        "Antrag und eigene Rechte",
        "Welche einzelne Vollzugsmaßnahme betrifft den Antragsteller in eigenen Rechten?",
        "Statthafte Antragsart, Zuständigkeit und Frist prüfen. Für Eilanträge gelten eigene Voraussetzungen nach § 114 StVollzG.",
      ),
      station(
        "record",
        "Unterlagen der Vollzugsbehörde",
        "Was tragen Bescheid, Akte und die Angaben des Antragstellers zur Entscheidung bei?",
        "Maßgebliches Vollzugsrecht, Anhörung und Ermessensausübung nachvollziehen.",
      ),
      station(
        "standard",
        "Kontrollmaßstab",
        "Liegt eine Rechtsverletzung vor und reicht die Sache für die beantragte Entscheidung aus?",
        "Aufhebung, Verpflichtung oder erneute Bescheidung nach § 115 StVollzG unterscheiden.",
      ),
      authoritiesFinding,
    ],
    refs("StVollzG", 109, 112, 114, 115, 120),
    "Ein Gefangener begehrt die gerichtliche Überprüfung einer abgelehnten Vollzugsmaßnahme.",
  );

  function publicCourt(
    id,
    label,
    issue,
    law,
    investigation,
    valuation,
    extra,
    example,
  ) {
    add(
      id,
      "investigation",
      label,
      "Das Gericht ermittelt die entscheidungserheblichen Tatsachen von Amts wegen. Mitwirkung, Beweismittel und eine nach Ausschöpfung der Aufklärung verbleibende objektive Feststellungslast sind getrennt zu behandeln.",
      [
        station(
          "admissibility",
          "Rechtsweg und Begehren",
          issue,
          "Klageart, Beteiligte, Vorverfahren, Frist und Rechtsschutzbedürfnis prüfen, soweit einschlägig.",
        ),
        station(
          "record",
          "Verwaltungsakte und Beteiligtenvortrag",
          "Welche Tatsachen tragen Bescheid und Akte, was tragen die Beteiligten ergänzend vor?",
          "Auch günstige Tatsachen und abweichende Beweismittel aufnehmen.",
        ),
        investigate,
        station(
          "proof",
          "Beweiswürdigung und Feststellungslast",
          "Welche Tatsachen tragen das Ergebnis, und was bleibt nach der Aufklärung ungeklärt?",
          "Das Gericht würdigt das Gesamtergebnis des Verfahrens. Die objektive Feststellungslast ergibt sich aus der jeweiligen Sachnorm.",
        ),
        authoritiesFinding,
      ],
      [...refs(law, investigation, valuation), ...refs(law, ...extra)],
      example,
    );
  }
  publicCourt(
    "vg",
    "Verwaltungsgericht · Hauptsache",
    "Soll ein Verwaltungsakt aufgehoben, eine Leistung gewährt oder eine Feststellung getroffen werden?",
    "VwGO",
    86,
    108,
    [40, 42, 113],
    "Eine belastende Verfügung wird angefochten und die Akte enthält abweichende Angaben zur Entscheidungsgrundlage.",
  );
  publicCourt(
    "fg",
    "Finanzgericht · Hauptsache",
    "Welcher Steuerbescheid oder welche andere abgabenrechtliche Entscheidung ist Gegenstand des Begehrens?",
    "FGO",
    76,
    96,
    [40, 44, 100],
    "Angefochten ist ein Steuerbescheid. Die Beteiligten legen unterschiedliche Belege zu geltend gemachten Ausgaben vor.",
  );
  publicCourt(
    "sg",
    "Sozialgericht · Hauptsache",
    "Welche Sozialleistung oder welcher Bescheid wird mit welcher Klage verfolgt?",
    "SGG",
    103,
    128,
    [51, 54, 78],
    "Eine Rente wird abgelehnt. Die Auswirkungen der gesundheitlichen Einschränkungen auf das Leistungsvermögen sind zu klären.",
  );
  function interim(id, law, label, question, standard, sources, example) {
    add(
      id,
      "interim",
      label,
      "Der vorläufige Rechtsschutz hat eigene Voraussetzungen. Prüfungsdichte, erforderliche tatsächliche Grundlage und Eilbedürfnis richten sich nach dem konkret gewählten Rechtsbehelf.",
      [
        station(
          "admissibility",
          "Art des Eilrechtsschutzes",
          question,
          "Verfahrensgegenstand, Rechtsschutzbedürfnis, zuständiges Gericht und etwaige vorherige Anträge bestimmen.",
        ),
        station(
          "record",
          "Eillage und tatsächliche Grundlage",
          "Was droht bis zur Entscheidung in der Hauptsache und welche aktuellen Belege liegen vor?",
          "Zeitbezug, Folgen, Gegeninteressen und verbleibende Unsicherheiten dokumentieren.",
        ),
        station(
          "standard",
          "Maßstab des konkreten Eilrechtsbehelfs",
          "Welche Voraussetzungen gelten für die begehrte vorläufige Entscheidung?",
          standard,
        ),
        station(
          "prognosis",
          "Vorläufiges Ergebnis",
          "Welche vorläufige Regelung käme nach den dokumentierten Annahmen in Betracht?",
          "Tragweite und Vorläufigkeit des Ergebnisses kenntlich machen. Die gerichtliche Entscheidung und die Hauptsache bleiben eigenständig.",
        ),
      ],
      refs(law, ...sources),
      example,
    );
  }
  interim(
    "vg-eil",
    "VwGO",
    "Verwaltungsgericht · Eilrechtsschutz",
    "Geht es um die Vollziehung eines Verwaltungsakts (§§ 80, 80a) oder um eine einstweilige Anordnung (§ 123 VwGO)?",
    "Im Aussetzungsverfahren sind Vollziehbarkeit und regelmäßig die gegenläufigen Interessen unter Einbeziehung der Erfolgsaussichten zu prüfen. Für § 123 sind Anordnungsanspruch und Anordnungsgrund glaubhaft zu machen.",
    [80, "80a", 123],
    "Ein Verwaltungsakt soll sofort vollzogen werden. Der Betroffene möchte den Vollzug vorläufig aussetzen.",
  );
  interim(
    "fg-eil",
    "FGO",
    "Finanzgericht · Eilrechtsschutz",
    "Wird Aussetzung oder Aufhebung der Vollziehung nach § 69 FGO oder eine einstweilige Anordnung nach § 114 FGO begehrt?",
    "Bei § 69 FGO ernstliche Zweifel an der Rechtmäßigkeit oder unbillige Härte sowie das behördliche Vorverfahren nach Abs. 4 prüfen. Bei § 114 FGO Anordnungsanspruch und Anordnungsgrund glaubhaft machen.",
    [69, 114],
    "Ein Steuerbescheid wird angegriffen. Es soll vorerst nicht vollstreckt werden.",
  );
  interim(
    "sg-eil",
    "SGG",
    "Sozialgericht · Eilrechtsschutz",
    "Geht es um den Vollzug nach § 86b Abs. 1 SGG oder eine Sicherungs- oder Regelungsanordnung nach Abs. 2?",
    "Die Vollziehungsregelung richtet sich nach § 86a und § 86b Abs. 1 SGG. Bei der einstweiligen Anordnung sind Anordnungsanspruch und Anordnungsgrund glaubhaft zu machen. Die drohenden Grundrechtsbeeinträchtigungen bestimmen die erforderliche Prüfungsdichte mit.",
    ["86a", "86b"],
    "Eine Person beantragt die einstweilige Gewährung einer existenzsichernden Leistung.",
  );
  add(
    "aufsicht",
    "administrative",
    "Aufsichtsbehörde · Verwaltungsverfahren",
    "Die Behörde ermittelt den Sachverhalt nach dem anwendbaren Verfahrensrecht. Ermächtigung, Zuständigkeit, Verfahren, Tatbestand und Rechtsfolge sind eigenständig zu prüfen.",
    [
      station(
        "matter",
        "Aufgabe und Befugnis",
        "Welche Behörde darf welche Maßnahme gegen wen treffen?",
        "Anwendbares Fachrecht sowie das einschlägige Verwaltungsverfahrensrecht des Bundes oder Landes bestimmen. Auch gebundene Entscheidungen sind möglich.",
      ),
      station(
        "investigation",
        "Amtsermittlung und Anhörung",
        "Welche belastenden und günstigen Umstände kennt die Behörde?",
        "Ermittlungsumfang und Anhörung nach §§ 24, 28 VwVfG bzw. dem einschlägigen Verfahrensrecht sowie gesetzliche Ausnahmen prüfen.",
      ),
      station(
        "standard",
        "Rechtsfolge und Ermessen",
        "Tragen die Tatsachen die konkrete Maßnahme und das gewählte Mittel?",
        "Tatbestandsvoraussetzungen, Verhältnismäßigkeit, etwaige Ermessensgrenzen und Begründung prüfen.",
      ),
      authoritiesFinding,
    ],
    [...refs("VwVfG", 24, 28, 39, 40), ...refs("GwG", 51)],
    "Eine Aufsichtsbehörde erwägt eine Anordnung und hört das betroffene Unternehmen an.",
  );
  add(
    "gwg",
    "compliance",
    "Geldwäscheprävention · Pflichtenprüfung",
    "Ein Verpflichteter bestimmt die im konkreten Fall einschlägigen Präventions-, Sorgfalts-, Melde- und Aufzeichnungspflichten. Die Meldeschwelle des § 43 GwG hat einen eigenen Maßstab.",
    [
      station(
        "matter",
        "Rolle und Pflicht",
        "Wer ist verpflichtet und welcher Anlass löst eine konkrete Prüfung aus?",
        "Verpflichteteneigenschaft, Geschäftsvorfall, Risikolage und die einschlägige Einzelpflicht zuordnen.",
      ),
      station(
        "record",
        "Feststellungen und Unterlagen",
        "Welche tatsächlichen Informationen liegen für diese Pflichtprüfung vor?",
        "Quelle, Zeitpunkt und offene Angaben erfassen. Für eine Verdachtsmeldung nach § 43 GwG sind Tatsachen maßgeblich, die auf einen gesetzlichen Meldegrund hindeuten.",
      ),
      station(
        "standard",
        "Gesetzliche Handlungspflicht",
        "Welche konkrete Sorgfalts-, Dokumentations- oder Meldepflicht folgt aus diesen Umständen?",
        "Zeitpunkt, Zuständigkeit und besondere gesetzliche Vorgaben wie §§ 46, 47 GwG je nach Vorgang eigenständig prüfen.",
      ),
      station(
        "finding",
        "Dokumentiertes Prüfergebnis",
        "Was ist auf welcher Tatsachengrundlage geklärt, was muss die zuständige Stelle noch prüfen?",
        "Die fachlich verantwortliche Stelle trifft die Entscheidung über das weitere gesetzlich gebotene Vorgehen.",
      ),
    ],
    refs("GwG", 2, 4, 8, 10, 43, 46, 47),
    "Ein Verpflichteter prüft, welche kundenbezogenen Feststellungen zu dokumentieren sind.",
  );
  add(
    "vergabe-verfahren",
    "administrative",
    "Öffentliche Auftragsvergabe · Verfahren des Auftraggebers",
    "Anwendbare Vergabevorschriften richten sich unter anderem nach Auftragsgegenstand, Auftragswert, öffentlichem Auftraggeber und haushaltsrechtlicher Einführung. Rechtsschutz unterhalb der Schwellenwerte ist gesondert zu bestimmen.",
    [
      station(
        "matter",
        "Anwendungsbereich",
        "Welche Leistung beschafft welcher Auftraggeber zu welchem geschätzten Auftragswert?",
        "Schwellenwert, Losbildung sowie das sachlich und örtlich geltende Vergaberegime prüfen.",
      ),
      station(
        "record",
        "Dokumentation des Verfahrens",
        "Welche Entscheidung und welche dokumentierten Umstände werden geprüft?",
        "Bekanntmachung, Vergabeunterlagen, tatsächliche Wertung und Gleichbehandlung nachvollziehen.",
      ),
      station(
        "standard",
        "Verfahrensanforderung",
        "Welche Anforderungen stellt die einschlägige Vergabevorschrift an diesen Schritt?",
        "Bei Unterschwellenvergaben Landes- und Haushaltsrecht sowie die konkret eingeführte Verfahrensordnung prüfen.",
      ),
      authoritiesFinding,
    ],
    [...refs("GWB", 97, 106), uvgo],
    "Ein öffentlicher Auftraggeber prüft die Verfahrenswahl für eine Lieferleistung.",
  );
  add(
    "vergabe",
    "review",
    "Vergabekammer · Nachprüfungsverfahren",
    "Für die Nachprüfung nach Teil 4 GWB sind Antragsbefugnis und Rügeobliegenheiten vorab zu prüfen. Die Vergabekammer erforscht den Sachverhalt von Amts wegen im Rahmen des § 163 GWB.",
    [
      station(
        "admissibility",
        "Zugang zur Nachprüfung",
        "Sind Vergaberechtsweg, Antragsbefugnis, drohender Schaden und die jeweils erforderliche rechtzeitige Rüge dargelegt?",
        "Sonderregeln und Ausnahmen des § 160 Abs. 3 GWB sowie den Stand des Zuschlags prüfen.",
      ),
      station(
        "record",
        "Vergabeakte und Vorbringen",
        "Welche Vorgabe und welcher Verfahrensschritt sollen Rechte des Antragstellers verletzt haben?",
        "Vergabeunterlagen, Rüge, Antwort und Wertungsunterlagen zusammenführen.",
      ),
      station(
        "investigation",
        "Ermittlung durch die Kammer",
        "Welche entscheidungserheblichen Umstände sind noch aufzuklären?",
        "Nach § 163 GWB kann sich die Kammer auf Vorbringen und Tatsachen beschränken, die ihr sonst bekannt sein müssen.",
      ),
      authoritiesFinding,
    ],
    refs("GWB", 155, 160, 163, 168),
    "Ein Bieter rügt eine Anforderung und beantragt die Nachprüfung vor der Vergabekammer.",
  );
  add(
    "vergabe-beschwerde",
    "review",
    "Oberlandesgericht · Vergabebeschwerde",
    "Entscheidungen der Vergabekammer werden auf sofortige Beschwerde durch das zuständige Oberlandesgericht geprüft. Beschwer und die besondere Frist und Form sind gesondert zu untersuchen.",
    [
      station(
        "admissibility",
        "Beschwerdezugang",
        "Wer greift welche Kammerentscheidung frist- und formgerecht an?",
        "Beschwerdeberechtigung, Antrag, Begründung und Vertretung nach §§ 171, 172, 175 GWB prüfen.",
      ),
      station(
        "record",
        "Beschwerdepunkte und Akte",
        "Welchen Rechts- oder Tatsachenfehler benennt der Beschwerdeführer?",
        "Entscheidungsgründe, Vergabeakte und Vorbringen zuordnen.",
      ),
      station(
        "standard",
        "Rechtsmittelprüfung",
        "Welche Entscheidung darf das Beschwerdegericht bei einem durchgreifenden Fehler treffen?",
        "Wirkung des Rechtsmittels und etwaige Eilanträge eigenständig nach §§ 173 ff. GWB behandeln.",
      ),
      authoritiesFinding,
    ],
    refs("GWB", 171, 172, 173, 175, 178),
    "Ein Beteiligter greift die Entscheidung der Vergabekammer beim Vergabesenat an.",
  );
  add(
    "bverfg",
    "review",
    "Bundesverfassungsgericht · Verfassungsbeschwerde",
    "Die Verfassungsbeschwerde prüft die eigene Grundrechts- oder grundrechtsgleiche Rechtsverletzung. Die Zulässigkeit, Annahme zur Entscheidung und Begründetheit sind getrennte Fragen.",
    [
      station(
        "admissibility",
        "Beschwerde und Zugang",
        "Wer rügt welchen Akt öffentlicher Gewalt und welche eigene Rechtsverletzung?",
        "Beschwerdebefugnis, Rechtswegerschöpfung, Subsidiarität, Form, Begründung und Frist prüfen.",
      ),
      station(
        "record",
        "Darlegung der Grundrechtsverletzung",
        "Welche angegriffenen Entscheidungen und Unterlagen tragen die Rüge?",
        "Bei Urteilsverfassungsbeschwerden den spezifisch verfassungsrechtlichen Fehler des Fachgerichts darlegen.",
      ),
      station(
        "standard",
        "Annahme und verfassungsrechtlicher Maßstab",
        "Welche Annahmevoraussetzung und welcher Prüfungsmaßstab sind einschlägig?",
        "Annahmegründe nach § 93a BVerfGG und Inhalt des betroffenen Rechts auseinanderhalten. Eine einstweilige Anordnung folgt eigenen Voraussetzungen (§ 32 BVerfGG).",
      ),
      authoritiesFinding,
    ],
    refs("BVerfGG", 23, 26, 32, 90, 92, 93, "93a"),
    "Eine letztinstanzliche Entscheidung soll den Anspruch auf rechtliches Gehör verletzt haben.",
  );
  add(
    "patent",
    "review",
    "Bundespatentgericht · patentgerichtliches Verfahren",
    "Das Bundespatentgericht ermittelt den Sachverhalt von Amts wegen und würdigt das Gesamtergebnis. Eine Beschwerde gegen einen Beschluss des Patentamts und eine Patentnichtigkeitsklage haben unterschiedliche Voraussetzungen.",
    [
      station(
        "admissibility",
        "Verfahrensart und Gegenstand",
        "Liegt eine Beschwerde nach § 73 PatG oder eine Nichtigkeitsklage nach § 81 PatG vor?",
        "Angegriffene Entscheidung oder Patent, Antrag, Berechtigung sowie die verfahrensspezifischen Form- und Fristvorgaben prüfen.",
      ),
      station(
        "record",
        "Technische und rechtliche Grundlage",
        "Welche Merkmale, Entgegenhaltungen oder Verfahrensfehler sind für den konkreten Antrag erheblich?",
        "Antragsfassung, maßgeblichen Zeitrang und Akteninhalt dokumentieren.",
      ),
      investigate,
      station(
        "finding",
        "Bedingte fachliche Beurteilung",
        "Wie stellt sich die untersuchte technische oder rechtliche Frage unter den Annahmen dar?",
        "Vorbringen der Beteiligten, Beweisergebnisse und rechtliches Gehör nach § 93 PatG beachten. Zivilrechtliche Verletzungsstreitigkeiten haben einen anderen Rechtsweg.",
      ),
    ],
    refs("PatG", 65, 73, 81, 87, 93, 143),
    "Ein Anmelder wendet sich gegen einen Zurückweisungsbeschluss des Patentamts.",
  );
  add(
    "kosten",
    "fees",
    "Kosten · Gebühren und Kostentragung",
    "Gebührenentstehung, Gebührenhöhe, Kostenschuld und Erstattung sind unterschiedliche Fragen. Eine Kostenschätzung entscheidet den zugrunde liegenden Rechtsstreit nicht.",
    [
      station(
        "matter",
        "Verfahren und Tarif",
        "Welches Verfahren, welcher Rechtszug und welcher Tarifzeitraum sind betroffen?",
        "Anwendbares Kostengesetz, Übergangsrecht und einschlägige Nummer des Kostenverzeichnisses bestimmen.",
      ),
      station(
        "record",
        "Berechnungsgrundlagen",
        "Welche feststehenden Werte, Gebührenauslöser und gerichtlichen Kostenentscheidungen liegen vor?",
        "Streit-, Verfahrens- oder Geschäftswert, Festgebühren und tatsächliche Auslagen einzeln erfassen.",
      ),
      station(
        "finding",
        "Berechnetes oder offenes Kostenergebnis",
        "Welcher Betrag lässt sich aus den feststehenden Eingaben berechnen und wen trifft er?",
        "Den Umfang der Berechnung angeben. Eine Erstattungsquote setzt eine eigene Grundlage voraus.",
      ),
    ],
    [
      ...refs("GKG", 3, 34),
      ...refs("FamGKG", 28),
      ...refs("GNotKG", 34),
      ...refs("RVG", 13),
    ],
    "Der Streitwert steht fest, die Kostenquote der Parteien ist offen.",
  );
  add(
    "materiell",
    "material",
    "Materielles Recht · Norm oder Anspruch vorprüfen",
    "Unter einer ausdrücklich bezeichneten Sachverhaltsannahme lässt sich bestimmen, welche Rechtsfolge eine Norm anordnet. Prozessrollen und Beweislast ergeben sich erst aus der konkreten Rechts- und Verfahrensfrage.",
    [
      station(
        "matter",
        "Norm und Rechtsfolge",
        "Welche konkrete Rechtsfolge oder welches Teilmerkmal soll geprüft werden?",
        "Anspruch, Gegenrecht, Definition und ergänzende Vorschrift unterscheiden.",
      ),
      station(
        "record",
        "Sachverhaltsannahmen",
        "Welche Tatsachen werden für diese Frage unterstellt und worauf stützen sie sich?",
        "Streitige, bekannte und fehlende Tatsachen gesondert vermerken.",
      ),
      station(
        "standard",
        "Tatbestand und Gegenrechte",
        "Welche Voraussetzungen sind nach der einschlägigen Norm und ihren Verweisen erforderlich?",
        "Maßstab, Gegenargumente und Ausnahmen dokumentieren.",
      ),
      station(
        "finding",
        "Bedingtes rechtliches Ergebnis",
        "Welche Rechtsfolge ergäbe sich bei diesen Annahmen?",
        "Offene Tatbestandsmerkmale ausdrücklich offen lassen und weitere Prüfungsfragen benennen.",
      ),
    ],
    [
      {
        label: "Bundesrecht · amtliche Gesetzestexte",
        url: "https://www.gesetze-im-internet.de/",
      },
    ],
    "Die Vertretungsmacht wird als Vorfrage geprüft, bevor ein konkreter Klageantrag feststeht.",
  );

  add(
    "straf-verfahren",
    "review",
    "Strafverfahren · besondere Verfahrensfrage",
    "Die einzelne strafprozessuale Befugnis oder Verfahrensentscheidung hat eigene Voraussetzungen. Eine Verdachtsschwelle ist nur anzuwenden, wenn sie für diesen Gegenstand maßgeblich ist. " +
      presumption,
    [
      station(
        "matter",
        "Verfahrensgegenstand",
        "Welche Verfahrenshandlung, Maßnahme oder welches Rechtsmittel soll beurteilt werden?",
        "Zuständigkeit, Verfahrensstand und einschlägige Befugnis festhalten.",
      ),
      criminalRecord,
      station(
        "standard",
        "Maßstab der konkreten Norm",
        "Welche Voraussetzungen, Prüfungsgrenzen und Rechte gelten für diese Entscheidung?",
        "Beispielsweise erfordert ein Haftbefehl nach § 112 StPO grundsätzlich dringenden Tatverdacht und weitere Voraussetzungen. Eine Revision prüft Rechtsfehler.",
      ),
      authoritiesFinding,
    ],
    [...refs("StPO", 112, 160, 337), emrk],
    "Zu prüfen ist allein die Zulässigkeit einer Verfahrensmaßnahme oder eines Rechtsmittels.",
  );
  add(
    "steuer-behoerde",
    "administrative",
    "Finanzbehörde · Besteuerungs- und Einspruchsverfahren",
    "Die Finanzbehörde ermittelt nach der Abgabenordnung von Amts wegen. Beteiligte wirken nach ihren gesetzlichen Pflichten mit. Im Einspruchsverfahren überprüft die Behörde den Verwaltungsakt grundsätzlich in vollem Umfang.",
    [
      station(
        "matter",
        "Gegenstand bei der Finanzbehörde",
        "Geht es um die Erstentscheidung, eine Erstattung oder einen Einspruch gegen einen Verwaltungsakt?",
        "Behördliche und finanzgerichtliche Anträge sowie Zuständigkeit getrennt festhalten.",
      ),
      station(
        "record",
        "Angaben und Nachweise",
        "Welche Tatsachen, Erklärungen und Belege liegen vor und welche können die Beteiligten beibringen?",
        "Untersuchungsgrundsatz, Mitwirkung und erforderliches rechtliches Gehör nach der Abgabenordnung feststellen.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [88, 90, 91, 347, 367].map((id) => ({
      label: "§ " + id + " AO",
      url: "https://www.gesetze-im-internet.de/ao_1977/__" + id + ".html",
    })),
    "Eine Frist für den Einspruch gegen einen Steuerbescheid ist zu prüfen.",
  );

  add(
    "famfg-allgemein",
    "investigation",
    "Freiwillige Gerichtsbarkeit · Verfahrensart klären",
    "Das FamFG regelt auch Betreuungs-, Nachlass-, Register- und andere Verfahren. Bei einer allgemeinen Verfahrensnorm entscheidet der konkrete Gegenstand darüber, welche Sonderregeln und Ermittlungsgrundsätze gelten.",
    [
      station(
        "matter",
        "Gegenstand und Verfahrensart",
        "Welches konkrete FamFG-Verfahren betrifft die ausgewählte Norm?",
        "Einleitung von Amts wegen oder auf Antrag und die jeweils zuständige Stelle bestimmen. Bei Familienangelegenheiten den Anwendungsbereich des § 113 FamFG abgrenzen.",
      ),
      station(
        "record",
        "Beteiligte und Verfahrensstand",
        "Wer ist beteiligt und welche Anträge, Anregungen oder Unterlagen liegen vor?",
        "Gesetzliche Hinzuziehung, Gehör und Beteiligung nach den einschlägigen Vorschriften beachten.",
      ),
      investigate,
      authoritiesFinding,
    ],
    refs("FamFG", 7, 23, 24, 26, 37, 113),
    "Für die Anwendung einer allgemeinen FamFG-Vorschrift ist zunächst die konkrete Verfahrensart zu bestimmen.",
  );
  add(
    "bverfg-verfahren",
    "review",
    "Bundesverfassungsgericht · Verfahrensart klären",
    "Die Zuständigkeit und die Prüfungsbefugnisse des Bundesverfassungsgerichts richten sich nach der konkreten Verfahrensart. Organstreit, Normenkontrolle und Verfassungsbeschwerde haben unterschiedliche Voraussetzungen.",
    [
      station(
        "matter",
        "Verfahrensart",
        "Welche Zuständigkeit und welcher Verfahrensgegenstand sind betroffen?",
        "Verfahren nach § 13 BVerfGG einordnen und die zugehörigen Spezialvorschriften heranziehen.",
      ),
      station(
        "admissibility",
        "Zugang und Vorbringen",
        "Welche Verfahrensbeteiligten, Anträge und besonderen Zugangsvoraussetzungen sieht die Verfahrensordnung vor?",
        "Form, Begründung und Frist anhand des konkreten Verfahrens bestimmen.",
      ),
      station(
        "standard",
        "Verfassungsrechtlicher Maßstab",
        "Welche verfassungsrechtlichen Fragen kann das Gericht in diesem Verfahren entscheiden?",
        "Verfahrensspezifische Prüfungsbefugnisse und mögliche Entscheidungswirkungen bestimmen.",
      ),
      authoritiesFinding,
    ],
    refs("BVerfGG", 13, 23, 26, 31),
    "Eine abstrakte Normenkontrolle erfordert eine andere Zulässigkeitsprüfung als eine Verfassungsbeschwerde.",
  );
  add(
    "bverfg-eil",
    "interim",
    "Bundesverfassungsgericht · einstweilige Anordnung",
    "Im Streitfall kann das Gericht unter den Voraussetzungen des § 32 BVerfGG vorläufig regeln. Der strenge Maßstab ist an der besonderen Funktion verfassungsgerichtlichen Eilrechtsschutzes auszurichten.",
    [
      station(
        "admissibility",
        "Hauptsache und Eilbegehren",
        "Welche Hauptsache ist denkbar und welche Regelung soll vorläufig getroffen werden?",
        "Offensichtliche Unzulässigkeit oder Unbegründetheit der Hauptsache und besondere verfahrensrechtliche Anforderungen prüfen.",
      ),
      station(
        "record",
        "Drohende Nachteile",
        "Welche konkreten Folgen treten bis zur möglichen Hauptsacheentscheidung ein?",
        "Eilbedürftigkeit und die verfügbaren Belege benennen.",
      ),
      station(
        "standard",
        "Folgenabwägung",
        "Welche Nachteile ergeben sich beim Erlass und beim Unterbleiben der Anordnung, falls die Hauptsache jeweils anders ausgeht?",
        "Die Folgen für die Beteiligten und die Allgemeinheit gegenüberstellen. Besonderheiten des jeweiligen Streitgegenstands berücksichtigen.",
      ),
      station(
        "prognosis",
        "Vorläufige Einschätzung",
        "Unter welchen tatsächlichen Annahmen erscheint eine vorläufige Regelung begründbar?",
        "Die Hauptsache und die eigenständige Entscheidung des Bundesverfassungsgerichts bleiben offen.",
      ),
    ],
    refs("BVerfGG", 32),
    "Eine vorläufige Regelung soll einen später nicht mehr behebbaren Zustand verhindern.",
  );

  add(
    "prozessfrage",
    "review",
    "Verfahrensrecht · einzelne Prozessfrage",
    "Eine Zuständigkeits-, Zulässigkeits-, Beweis- oder Rechtsmittelfrage kann selbständig unter den Voraussetzungen ihrer Verfahrensnorm geprüft werden.",
    [
      station(
        "matter",
        "Antrag und Verfahrensstand",
        "Welcher Verfahrensschritt und welche Norm sind betroffen?",
        "Das tatsächlich anhängige oder ausdrücklich angenommene Verfahren und den einschlägigen Rechtszug benennen.",
      ),
      station(
        "record",
        "Verfahrenstatsachen",
        "Welche Anträge, Erklärungen, Zustellungen oder Fristen sind für die Frage erheblich?",
        "Akteninhalt, Daten und Nachweise den einzelnen Merkmalen zuordnen.",
      ),
      station(
        "standard",
        "Verfahrensvoraussetzungen",
        "Welche Voraussetzungen, Ausnahmen und besonderen Folgen gelten für diesen Schritt?",
        "Prüfung von Amts wegen, Rügeerfordernisse und die Folgen verbleibender Zweifel nach der konkreten Verfahrensnorm unterscheiden.",
      ),
      authoritiesFinding,
    ],
    refs("ZPO", 138, 139, 253, 286),
    "Eine einzelne Zustellungs- oder Zulässigkeitsfrage wird unabhängig von der Begründetheit des Anspruchs geprüft.",
  );

  const feeLaws = new Set([
    "GKG",
    "FamGKG",
    "GNotKG",
    "RVG",
    "GvKostG",
    "JVEG",
    "PatKostG",
  ]);
  const interimNorms = {
    VwGO: ["80", "80a", "80b", "123"],
    FGO: ["69", "114"],
    SGG: ["86a", "86b"],
  };
  const administration = new Set(["KWG", "ZAG", "WpIG", "VwVfG"]);
  const criminalStages = {
    152: "straf-anfang",
    160: "straf-anfang",
    170: "straf-anklage",
    199: "straf-eroeffnung",
    200: "straf-eroeffnung",
    201: "straf-eroeffnung",
    202: "straf-eroeffnung",
    203: "straf-eroeffnung",
    204: "straf-eroeffnung",
    243: "straf-haupt",
    244: "straf-haupt",
    261: "straf-haupt",
    264: "straf-haupt",
    267: "straf-haupt",
  };
  const publicCourts = { VwGO: "vg", FGO: "fg", SGG: "sg" };
  function autoId(context) {
    const { law, procedure, topic, mode } = context;
    const id = String(context.id ?? "");
    if (
      mode === "costs" ||
      feeLaws.has(law) ||
      (law === "BVerfGG" && id === "34")
    )
      return "kosten";
    if (Object.hasOwn(publicCourts, law))
      return publicCourts[law] + (interimNorms[law].includes(id) ? "-eil" : "");
    if (law === "StPO") return criminalStages[id] || "straf-verfahren";
    if (law === "OWiG" || (law === "GwG" && id === "56")) return "owi";
    if (law === "StVollzG") return "vollzug";
    if (law === "GwG")
      return ["50", "51", "51a", "52", "53", "54", "55"].includes(id)
        ? "aufsicht"
        : "gwg";
    if (law === "GWB" && /^\d+$/.test(id)) {
      const section = Number(id);
      if (section >= 171 && section <= 179) return "vergabe-beschwerde";
      if (section >= 155 && section <= 170) return "vergabe";
      if (section >= 97 && section <= 154) return "vergabe-verfahren";
    }
    if (law === "UVgO") return "vergabe-verfahren";
    if (law === "BVerfGG") {
      if (id === "32") return "bverfg-eil";
      if (
        procedure === "bverfg" ||
        [
          "90",
          "91",
          "91a",
          "92",
          "93",
          "93a",
          "93b",
          "93c",
          "93d",
          "94",
          "95",
          "96",
        ].includes(id)
      )
        return "bverfg";
      return "bverfg-verfahren";
    }
    if (law === "AO" && ["347", "355", "357", "361", "367"].includes(id))
      return "steuer-behoerde";
    if (law === "PatG") {
      if (id === "143") return "zivil";
      if (/^\d+$/.test(id) && Number(id) >= 65 && Number(id) <= 99)
        return "patent";
    }
    if (administration.has(law)) return "aufsicht";
    if (
      law === "ArbGG" &&
      (id === "2a" || (Number(id) >= 80 && Number(id) <= 98))
    )
      return "arb-beschluss";
    if (
      law === "FamFG" &&
      Number.parseInt(id, 10) >= 342 &&
      Number.parseInt(id, 10) <= 373
    )
      return "nachlass";
    if (
      law === "FamFG" &&
      (!procedure || procedure === "nachlass") &&
      (Number(id) < 111 || Number.parseInt(id, 10) >= 271)
    )
      return procedure === "nachlass" ? "nachlass" : "famfg-allgemein";
    if (procedure === "familie" || law === "FamFG") {
      if (
        topic === "scheidung" ||
        (law === "FamFG" && Number(id) >= 121 && Number(id) <= 132)
      )
        return "familie-ehe";
      if (topic === "unterhalt" || (law === "FamFG" && id === "112"))
        return "familie-streit";
      return "familie";
    }
    if (procedure === "vergabe")
      return topic === "vergabebeschwerde"
        ? "vergabe-beschwerde"
        : topic === "unterschwelle"
          ? "vergabe-verfahren"
          : "vergabe";
    if (procedure === "straf" || law === "StGB") return "straf-materiell";
    if (profiles.has(procedure)) return procedure;
    if (law === "ArbGG" && ["2", "46"].includes(id)) return "arb";
    if (law === "AO") return "steuer-behoerde";
    if (["ZPO", "GVG", "ArbGG"].includes(law)) return "prozessfrage";
    return "materiell";
  }
  function resolve(context = {}) {
    const chosen =
      typeof context.profile === "object" && context.profile !== null
        ? context.profile.id
        : context.profile;
    return profiles.get(chosen) || profiles.get(autoId(context));
  }
  window.RelationsProfile = {
    resolve,
    get: (id) => profiles.get(id),
    list: () => Array.from(profiles.values()),
  };
})();
