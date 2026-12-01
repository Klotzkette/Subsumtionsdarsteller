// Redaktionsstand 30. November 2026. Die Stationen strukturieren eine Fallbearbeitung.
(() => {
  "use strict";

  const statutes = {
    BGB: "bgb",
    ZPO: "zpo",
    ArbGG: "arbgg",
    AGG: "agg",
    WEG: "woeigg",
    GVG: "gvg",
    BBG: "bbg_2009",
    BeamtStG: "beamtstg",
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
    AsylG: "asylvfg_1992",
    AufenthG: "aufenthg_2004",
    "FreizügG/EU": "freiz_gg_eu_2004",
    AsylbLG: "asylblg",
    StAG: "stag",
    "SGB XI": "sgb_11",
    "SGB X": "sgb_10",
    "SGB XII": "sgb_12",
    VVG: "vvg_2008",
    "SGB V": "sgb_5",
    AZRG: "azrg",
    PflBG: "pflbg",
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
    "Wer verlangt was? (Schlüssigkeit)",
    "Angenommen, die Angaben der klagenden Seite stimmen. Reichen sie aus, um den Anspruch zu begründen?",
    "Antrag, Anspruchsgrundlage und Tatsachen zu jedem Merkmal zuordnen. Erkennbare Gegenrechte im eigenen Vortrag mitprüfen.",
  );
  const response = station(
    "response",
    "Was hält die Gegenseite entgegen? (Erheblichkeit)",
    "Bestreitet die Gegenseite eine Tatsache, auf die es ankommt? Oder bringt sie eigene Tatsachen vor, die das Ergebnis ändern könnten?",
    "Bestreiten, rechtshindernde und rechtsvernichtende Einwendungen sowie Einreden auseinanderhalten. Erklärungen mit Nichtwissen und das Bestreiten mit ausreichender Substanz richten sich nach § 138 ZPO.",
  );
  const reply = station(
    "reply",
    "Wie antwortet die klagende Seite? (Replik)",
    "Welche Angaben der Gegenseite erkennt die klagende Seite an? Welche bestreitet sie, und was hält sie ihnen entgegen?",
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
  const wegKosten =
    "Für eine Beschlussklage nach § 44 Abs. 1 WEG zählt nach § 49 GKG das Interesse aller Wohnungseigentümer. Der Streitwert ist auf das Siebeneinhalbfache des Interesses des Klägers und seiner Streithelfer sowie auf den Verkehrswert ihres Wohnungseigentums begrenzt. Den niedrigsten dieser drei Werte im Kostenrechner einsetzen.";
  const aggArbeitskosten =
    "Im arbeitsgerichtlichen Urteilsverfahren erster Instanz trägt jede Partei die Kosten ihres eigenen Prozessbevollmächtigten selbst (§ 12a Abs. 1 ArbGG). Die Gerichtsgebühren sind gesondert zu berechnen.";
  add(
    "weg-beschluss",
    "review",
    "Amtsgericht · WEG-Beschlussklage",
    "Ein Wohnungseigentümer klagt gegen die Gemeinschaft. Der Antrag bestimmt, ob das Gericht einen Beschluss für ungültig erklärt, seine Nichtigkeit feststellt oder einen unterbliebenen Beschluss ersetzt.",
    [
      station("matter", "Klageart und Antrag", "Welcher Beschluss wird angegriffen oder welche notwendige Beschlussfassung ist unterblieben?", "Beschluss und Rechtsschutzziel bestimmen. Für die Klage ist das Amtsgericht am Ort des Grundstücks ausschließlich zuständig (§ 43 Abs. 2 Nr. 4 WEG, § 23 Nr. 2 Buchst. c GVG)."),
      station("record", "Vortrag und Erwiderung", "Welche Tatsachen tragen den geltend gemachten Beschlussmangel oder den Bedarf an einer gerichtlichen Ersetzung?", "Bei Anfechtung die Klagefrist von einem Monat und die Begründungsfrist von zwei Monaten ab Beschlussfassung prüfen (§ 45 WEG). Diese Fristen gelten nur für die Anfechtung. Bei Ersetzung insbesondere eine erforderliche Vorbefassung prüfen."),
      station("proof", "Streitige Tatsachen", "Welche konkreten Angaben sind bestritten und für den Antrag erheblich?", "Einladung, Tagesordnung, Protokoll, Zeugenaussagen und weitere Beweismittel der jeweiligen Behauptung zuordnen. § 286 ZPO regelt die freie Beweiswürdigung."),
      station("finding", "Entscheidung über den Beschluss", "Welche Entscheidung entspricht dem Antrag und den festgestellten Tatsachen?", "Die Anfechtung führt zur gerichtlichen Ungültigerklärung, die Nichtigkeitsklage zur Feststellung und die Beschlussersetzung zur gerichtlichen Beschlussfassung. Das Urteil wirkt für und gegen alle Wohnungseigentümer (§ 44 Abs. 3 WEG)."),
    ],
    [...refs("WEG", 23, 43, 44, 45), ...refs("GVG", 23), ...refs("ZPO", 286), ...refs("GKG", 49)],
    "Ein Eigentümer rügt, dass die Einladung zur Versammlung den Gegenstand des gefassten Beschlusses unzureichend bezeichnete.",
  );
  const aggProof = station(
    "proof", "Beweisstation · Indizien nach § 22 AGG",
    "Sind Tatsachen bewiesen, die eine Benachteiligung wegen eines Grundes nach § 1 AGG vermuten lassen?",
    "Erst dann trägt die Gegenseite die Beweislast dafür, dass kein Verstoß gegen die Bestimmungen zum Schutz vor Benachteiligung vorlag. Die übrigen Anspruchsvoraussetzungen gesondert prüfen.",
  );
  const aggStations = [pleading, response, reply, aggProof, civilFinding];
  add(
    "agg-arbeit", "civil", "Arbeitsgericht · Benachteiligung im Arbeitsverhältnis",
    "Für privatrechtliche Arbeitsverhältnisse einschließlich der Bewerbung die Ansprüche auf Schadensersatz und Entschädigung nach § 15 Abs. 1 und 2 AGG getrennt prüfen. Neben der schriftlichen Geltendmachung nach § 15 Abs. 4 AGG gilt für die Entschädigungsklage die Klagefrist des § 61b Abs. 1 ArbGG.",
    aggStations, [...refs("AGG", 6, 7, 15, 22), ...refs("ArbGG", 2, "12a", 46, "61b"), ...civilSources],
    "Eine Bewerberin verlangt eine Entschädigung. Sie legt eine Absage vor, in der ihr Alter angesprochen wird.",
  );
  add(
    "agg-zivil", "civil", "Zivilgericht · Benachteiligung im Zivilrechtsverkehr",
    "Bei einem vom Benachteiligungsverbot erfassten zivilrechtlichen Schuldverhältnis sind Beseitigung, Unterlassung, Schadensersatz und Geldentschädigung nach § 21 AGG gesondert zu prüfen. Für die Geltendmachung gilt § 21 Abs. 5 AGG.",
    aggStations, [...refs("AGG", 19, 20, 21, 22), ...refs("GVG", 13), ...civilSources],
    "Ein Hotel lehnt eine Buchung ab. Der Gast verlangt Ersatz der Mehrkosten für ein anderes Zimmer.",
  );
  add(
    "agg-dienst", "review", "AGG · öffentlich-rechtliches Dienstverhältnis",
    "§ 24 AGG ordnet die entsprechende Anwendung des AGG unter Berücksichtigung der besonderen Rechtsstellung an. Rechtsweg und Klageart richten sich nach Dienstverhältnis und Begehren.",
    [
      station("matter", "Dienstverhältnis und Begehren", "Geht es um ein Beamtenverhältnis, ein Richterverhältnis oder den in § 24 Nr. 3 AGG genannten Personenkreis?", "Bei beamtenrechtlichen Ansprüchen den Verwaltungsrechtsweg nach § 54 BeamtStG oder § 126 BBG prüfen. Für Richter und den Zivildienst den Rechtsweg nach dem jeweiligen Fachrecht bestimmen."),
      station("record", "Sachverhalt und Stellungnahme", "Welche Auswahlentscheidung oder sonstige dienstliche Maßnahme wird beanstandet?", "Dienstherrn, geltend gemachten Benachteiligungsgrund und Rechtsschutzziel festhalten. Besonderheiten der Rechtsstellung und des erforderlichen Vorverfahrens prüfen."),
      aggProof,
      station("finding", "Ergebnis im Dienstverhältnis", "Welche Rechtsfolge ergibt sich aus der entsprechend anzuwendenden Vorschrift?", "Eine Entschädigung und die Überprüfung der dienstlichen Maßnahme haben unterschiedliche Voraussetzungen."),
    ],
    [...refs("AGG", 15, 22, 24), ...refs("BeamtStG", 54), ...refs("BBG", 126), ...refs("VwGO", 40)],
    "Ein Landesbeamter verlangt nach einer Beförderungsauswahl eine Entschädigung wegen Altersbenachteiligung.",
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

  const verfahrensVO = {
    label: "Verordnung (EU) 2024/1348 · Asylverfahren",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1348/oj/deu",
  };
  const managementVO = {
    label: "Verordnung (EU) 2024/1351 · Zuständigkeit und Überstellung",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1351/oj/deu",
  };
  const euAct = (label, number, kind = "reg") => ({
    label,
    url: "https://eur-lex.europa.eu/eli/" + kind + "/2024/" + number + "/oj/deu",
  });
  const kiVerordnung = {
    label: "KI-Verordnung · konsolidierte Fassung vom 27. Juli 2026",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/deu",
  };
  const geasInstruments = {
    AsylVfVO: verfahrensVO,
    AMMVO: managementVO,
    AnerkennungsVO: euAct("Verordnung (EU) 2024/1347 · Anerkennung", 1347),
    ScreeningVO: euAct("Verordnung (EU) 2024/1356 · Überprüfung", 1356),
    EurodacVO: euAct("Verordnung (EU) 2024/1358 · Eurodac", 1358),
    RückkehrgrenzVO: euAct("Verordnung (EU) 2024/1349 · Rückkehrgrenzverfahren", 1349),
    KrisenVO: euAct("Verordnung (EU) 2024/1359 · Krise und höhere Gewalt", 1359),
    AufnahmeRL: euAct("Richtlinie (EU) 2024/1346 · Aufnahmebedingungen", 1346, "dir"),
    NeuansiedlungsVO: euAct(
      "Verordnung (EU) 2024/1350 · Neuansiedlung und humanitäre Aufnahme",
      1350,
    ),
  };
  add(
    "ki-einstufung",
    "material",
    "KI-Verordnung · Einstufung und Anwendbarkeit",
    "Ausgangspunkt sind Zweckbestimmung, konkreter Einsatz und Rolle des Beteiligten. Einstufung und zeitliche Geltung der jeweils geprüften Pflicht erfordern eigene Entscheidungen.",
    [
      station(
        "matter",
        "Einsatz und Beteiligte",
        "Welchem Zweck dient das System und wer bringt es in Verkehr, nimmt es in Betrieb oder setzt es ein?",
        "Anwendungsbereich und Ausnahmen nach Art. 2 sowie die Rollen nach Art. 3 KI-VO prüfen.",
      ),
      station(
        "record",
        "Anknüpfung für Hochrisiko-KI",
        "Geht es um ein reguliertes Produkt oder um einen Einsatzbereich des Anhangs III?",
        "Für die Produktgruppe die Voraussetzungen des Art. 6 Abs. 1 prüfen. Im Bereich des Anhangs III auch die Ausnahme und die Profiling-Regel des Art. 6 Abs. 3 prüfen.",
      ),
      station(
        "standard",
        "Geltungsbeginn und Bestandssysteme",
        "Welche Pflicht wird zu welchem Zeitpunkt geprüft?",
        "Art. 113 der maßgeblichen Fassung bestimmt den Geltungsbeginn. Art. 111 kann für bereits in Verkehr gebrachte oder in Betrieb genommene Systeme eine Übergangsregel enthalten.",
      ),
      station(
        "finding",
        "Einordnung des Einsatzes",
        "Welche Einstufung und welche zeitlich anwendbare Pflicht ergeben sich für die gewählte Rolle?",
        "Offene Angaben zur Zweckbestimmung, zum Einsatz oder zur Änderung eines bestehenden Systems einzeln festhalten.",
      ),
    ],
    [
      kiVerordnung,
      {
        label: "Änderungsverordnung (EU) 2026/1744",
        url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu",
      },
    ],
    "Ein Unternehmen prüft die Hochrisiko-Einstufung einer Software, die Bewerbungen filtert. Ob die konkret betrachtete Pflicht am Einsatztag gilt, wird anschließend geprüft.",
  );
  add(
    "geas-zeit",
    "material",
    "GEAS · zeitlich anwendbares Recht",
    "Die Überleitung richtet sich nach der einzelnen Vorschrift. Registrierung, Einreichung und der Beginn einer Überprüfung zum Entzug des Schutzes können zu unterschiedlichen Ergebnissen führen.",
    [
      station(
        "matter",
        "Rechtsfrage und Regelwerk",
        "Geht es um das Zuerkennungsverfahren, eine Zuständigkeitsbestimmung, eine Statusprüfung oder eine andere Regelung?",
        "Den geprüften Verfahrensschritt bezeichnen. Bei einem Altverfahren auch die frühere Rechtsgrundlage ermitteln.",
      ),
      station(
        "record",
        "Maßgebliche Handlung",
        "Wann wurde der Antrag registriert, wann eingereicht oder wann begann die maßgebliche Überprüfung?",
        "Das jeweilige Ereignis etwa anhand des Registrierungsnachweises, der Eingangsbestätigung oder der Akte zeitlich einordnen.",
      ),
      station(
        "standard",
        "Stichtag der Einzelvorschrift",
        "Welche Übergangsbestimmung erfasst dieses Ereignis?",
        "Art. 79 AsylVfVO und Art. 84 AMMVO knüpfen an verschiedene Vorgänge an. Die amtlich berichtigte Fassung des Art. 84 AMMVO nennt den 12. Juni 2026.",
      ),
      station(
        "finding",
        "Ergebnis für den Verfahrensschritt",
        "Welche Fassung gilt für die konkret ausgewählte Frage?",
        "Die Zuordnung für die Zuständigkeitsbestimmung und die Zuordnung für das Zuerkennungsverfahren können auseinanderfallen.",
      ),
    ],
    [
      verfahrensVO,
      managementVO,
      geasInstruments.AnerkennungsVO,
      {
        label: "Berichtigung zu Art. 84 und 85 AMMVO",
        url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1351R(02)",
      },
      {
        label: "Berichtigung zu Art. 42 Anerkennungsverordnung",
        url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1347R(02)",
      },
      ...refs("AsylG", "87e"),
    ],
    "Ein Schutzantrag wurde am 11. Juni 2026 registriert und am 12. Juni eingereicht. Beide Daten gehören in die Prüfung.",
  );
  add(
    "ki-aufsicht",
    "administrative",
    "KI-Verordnung · Aufsicht und Maßnahmen",
    "Die Aufgaben der nationalen Behörden, des Büros für Künstliche Intelligenz und der Kommission richten sich nach dem betroffenen System oder Modell und der konkret beanspruchten Befugnis.",
    [
      station(
        "matter",
        "Stelle und Befugnis",
        "Welche Stelle handelt gegenüber welchem Anbieter, Betreiber oder anderen Akteur?",
        "Die Zuständigkeit für ein KI-System von der Aufsicht über KI-Modelle mit allgemeinem Verwendungszweck unterscheiden.",
      ),
      station(
        "record",
        "Anlass und Sachverhalt",
        "Welche konkrete Pflicht, welches Risiko oder welche Beschwerde veranlasst die Prüfung?",
        "Unterlagen, Feststellungen und Stellungnahmen der Beteiligten zuordnen.",
      ),
      station(
        "standard",
        "Maßnahme und Verfahrensrechte",
        "Welche Voraussetzungen und Verfahrensgarantien verlangt die ausgewählte Rechtsgrundlage?",
        "Aufsichtsmaßnahmen und die Verhängung einer Geldbuße jeweils nach ihrer eigenen Rechtsgrundlage prüfen.",
      ),
      station(
        "finding",
        "Ergebnis und Rechtsschutz",
        "Welche Maßnahme kommt in Betracht und wer könnte darüber entscheiden?",
        "Bei einem Rechtsbehelf zuerst Urheber und Gegenstand der angegriffenen Entscheidung bestimmen.",
      ),
    ],
    [kiVerordnung],
    "Eine nationale Marktüberwachungsbehörde fordert vom Anbieter eines KI-Systems Unterlagen zu einem möglichen Verstoß an.",
  );
  const geasProfileByLaw = new Map();
  function geasProfile(id, law, label, question, rule, example) {
    geasProfileByLaw.set(law, id);
    add(
      id,
      "material",
      label,
      rule,
      [
        station(
          "matter",
          "Anliegen und Anwendungsbereich",
          question,
          "Betroffene Person, zuständige Stelle und den konkreten Verfahrensschritt bestimmen.",
        ),
        station(
          "record",
          "Entscheidungserhebliche Angaben",
          "Welche Tatsachen und Unterlagen betreffen den ausgewählten Prüfpunkt?",
          rule,
        ),
        station(
          "finding",
          "Folge für die geprüfte Frage",
          "Welche Rechtsfolge trägt der festgehaltene Sachverhalt?",
          "Zuständigkeit, konkrete Maßnahme und einen möglichen Rechtsbehelf anhand des Verfahrensstands gesondert prüfen.",
        ),
      ],
      [geasInstruments[law]],
      example,
    );
  }
  geasProfile(
    "geas-screening",
    "ScreeningVO",
    "GEAS · Überprüfung an der Grenze oder im Hoheitsgebiet",
    "Aus welchem Anlass wird die Person überprüft?",
    "Ort, erfasster Personenkreis, Anlass, Dauer und Garantien der Überprüfung sowie die anschließende Weiterleitung prüfen.",
    "Eine Person wird nach einem Außengrenzübertritt identifiziert und über die nächsten Verfahrensschritte informiert.",
  );
  geasProfile(
    "geas-eurodac",
    "EurodacVO",
    "Eurodac · Erhebung und Verarbeitung",
    "Wer will welche Daten zu welchem Zweck erfassen, abgleichen oder abrufen?",
    "Personengruppe, Alter, zugriffsberechtigte Stelle, Zweckbindung und Rechte der betroffenen Person anhand der einschlägigen Regelung prüfen.",
    "Nach einem Schutzgesuch soll geklärt werden, welche biometrischen Daten der betroffenen Person erfasst werden dürfen.",
  );
  geasProfile(
    "geas-aufnahme",
    "AufnahmeRL",
    "GEAS · Aufnahmebedingungen",
    "Welche Aufnahmeleistung oder Schutzvorkehrung wird für eine schutzsuchende Person geprüft?",
    "Persönlichen Anwendungsbereich, besonderen Aufnahmebedarf und einschlägige nationale Umsetzung bestimmen. Für einen Leistungsanspruch die konkrete nationale Anspruchsgrundlage prüfen.",
    "Eine schutzsuchende Person mit besonderem Aufnahmebedarf fragt nach geeigneter Unterbringung.",
  );
  geasProfile(
    "geas-rueckkehrgrenze",
    "RückkehrgrenzVO",
    "GEAS · Rückkehrgrenzverfahren",
    "Welches Verfahren ist der geplanten Rückkehrmaßnahme vorausgegangen?",
    "Die Entscheidung im vorausgegangenen Asylgrenzverfahren, das Recht zum Verbleib und die Voraussetzungen der konkreten Rückkehrmaßnahme prüfen.",
    "Nach Ablehnung eines Antrags im Grenzverfahren prüft die zuständige Stelle den weiteren Verfahrensweg.",
  );
  geasProfile(
    "geas-krise",
    "KrisenVO",
    "GEAS · Krise und höhere Gewalt",
    "Auf welche unionsrechtliche Entscheidung wird eine Abweichung vom regulären Verfahren gestützt?",
    "Den betroffenen Mitgliedstaat, die festgestellte Situation sowie sachliche und zeitliche Reichweite einer genehmigten Abweichung prüfen.",
    "Ein Mitgliedstaat beruft sich bei einer Verfahrensfrist auf eine vorübergehende Abweichung.",
  );
  geasProfile(
    "geas-neuansiedlung",
    "NeuansiedlungsVO",
    "GEAS · Neuansiedlung und humanitäre Aufnahme",
    "Welcher Aufnahmeweg und welches Auswahlverfahren stehen im Raum?",
    "Unionsrahmen, Aufnahmeplan, beteiligten Mitgliedstaat sowie die Voraussetzungen der Auswahl und Zulassung bestimmen. Die Verordnung begründet kein individuelles Recht auf Aufnahme.",
    "Eine Person wird für die humanitäre Aufnahme nach dem Unionsrahmen vorgeschlagen.",
  );
  const asylZeit = station(
    "standard",
    "Welche Fassung gilt?",
    "Wann wurde der Antrag gestellt, registriert und eingereicht? Geht es um den Entzug eines Schutzstatus?",
    "Die verfahrensrechtliche Überleitung richtet sich nach Art. 79 Abs. 3 der Verordnung (EU) 2024/1348 und § 87e AsylG. Für die Zuständigkeit den Zeitpunkt der Registrierung nach Art. 84 der Verordnung (EU) 2024/1351 prüfen.",
  );
  add(
    "aufenthaltsbehoerde",
    "administrative",
    "Aufenthalt und Freizügigkeit · Verwaltungsverfahren",
    "Die zuständige Stelle prüft Aufenthaltszweck, Rechtsstellung und die Voraussetzungen der konkreten Entscheidung. Bei Visum, Inlandsantrag und unionsrechtlicher Freizügigkeit gelten unterschiedliche Verfahrenswege.",
    [
      station(
        "matter",
        "Begehren und Zuständigkeit",
        "Was wird bei welcher Stelle beantragt oder überprüft?",
        "Aufenthaltsort und bisherigen Status klären. Auslandsvertretung und Ausländerbehörde haben unterschiedliche Aufgaben. Das unionsrechtliche Aufenthaltsrecht kann kraft Gesetzes bestehen.",
      ),
      station(
        "record",
        "Urkunden und Sachvortrag",
        "Welche Tatsachen belegen Identität, zeitlichen Verlauf, Familienverhältnis oder Erwerbstätigkeit?",
        "Dokumente, erkennbare Lücken, abweichende Angaben und besondere Mitwirkungspflichten getrennt erfassen.",
      ),
      investigate,
      station(
        "finding",
        "Entscheidung über den Aufenthalt",
        "Welche Rechtsfolge kommt nach den festgestellten Voraussetzungen in Betracht?",
        "Gebundene Entscheidung, Regelvoraussetzung, Ausnahme und Ermessen auseinanderhalten. Rechtsbehelfe erst anhand der konkreten Maßnahme und des Verfahrensstands prüfen.",
      ),
    ],
    [...refs("AufenthG", 5, 71, 81, 82), ...refs("FreizügG/EU", 2, 5)],
    "Ein Familienangehöriger beantragt bei der deutschen Auslandsvertretung ein Visum zum Nachzug.",
  );
  add(
    "einbuergerung",
    "administrative",
    "Staatsangehörigkeit · Verwaltungsverfahren",
    "Die Staatsangehörigkeitsbehörde prüft den konkret geltend gemachten Erwerbs-, Feststellungs- oder Verlusttatbestand. Für eine Einbürgerung sind Anspruch, etwaige Ausnahmen und Ausschlussgründe einzeln zu prüfen.",
    [
      station(
        "matter",
        "Anliegen und maßgeblicher Zeitpunkt",
        "Soll eine bestehende Staatsangehörigkeit festgestellt oder eine Einbürgerung erteilt werden?",
        "Einen früheren Erwerb oder Verlust anhand des jeweils maßgeblichen Rechts beurteilen.",
      ),
      station(
        "record",
        "Status und Nachweise",
        "Welche Angaben zur Person, zu Aufenthaltszeiten oder zur Abstammung sind belegt?",
        "Widersprüche in Urkunden und noch zu prüfende Ausnahmetatbestände festhalten.",
      ),
      investigate,
      authoritiesFinding,
    ],
    refs("StAG", 4, 8, 10, 11, 16, 30),
    "Eine Person beantragt nach langjährigem rechtmäßigen gewöhnlichen Aufenthalt die Einbürgerung.",
  );
  add(
    "asyl-behoerde",
    "administrative",
    "Internationaler Schutz · Asylverfahren",
    "Das Bundesamt prüft den Schutzantrag nach dem einschlägigen Verfahrensregime. Zuständigkeit, Zulässigkeit, materielle Schutzgründe und nationale Abschiebungsverbote haben eigene Voraussetzungen.",
    [
      station(
        "matter",
        "Schutzbegehren und Verfahrensstand",
        "Liegt ein Erst-, Folge- oder Überstellungsverfahren oder die Überprüfung eines Schutzstatus vor?",
        "Gegenstand, zuständige Behörde, betroffene Personen und bisherige Entscheidungen erfassen.",
      ),
      asylZeit,
      station(
        "record",
        "Anhörung und Schutzgründe",
        "Welche individuellen Angaben, Urkunden und aktuellen Herkunftslandinformationen liegen vor?",
        "Durchgeführte Anhörung, besondere Verfahrensbedürfnisse und ergänzenden Vortrag festhalten. Widersprüche bedürfen einer nachvollziehbaren Würdigung.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [
      ...refs("AsylG", 5, 13, "13a", 14, 25, 31, "87e"),
      verfahrensVO,
      managementVO,
    ],
    "Eine Person beantragt internationalen Schutz und schildert individuelle Verfolgung.",
  );
  add(
    "asyl-gericht",
    "investigation",
    "Verwaltungsgericht · asylrechtliche Hauptsache",
    "Das Gericht prüft den tatsächlich angegriffenen Teil der Entscheidung. Für Entscheidungen nach dem AsylG entfällt das Widerspruchsverfahren. Klagefrist, Prüfungsumfang und maßgebliche Sach- und Rechtslage richten sich nach der anwendbaren Fassung.",
    [
      station(
        "matter",
        "Streitgegenstand und Rechtsschutz",
        "Welche Regelung des Bescheids greift die Person mit welchem Antrag an?",
        "Zustellung bzw. Bekanntgabe, Belehrung, Frist und gegebenenfalls getrennte Anträge zum vorläufigen Rechtsschutz prüfen.",
      ),
      asylZeit,
      station(
        "record",
        "Akte und Vortrag",
        "Was ist im Bescheid festgestellt und welche Angaben oder Umstände sind neu oder streitig?",
        "Anhörungsniederschrift, individuelle Nachweise und aktuelle Erkenntnisquellen einordnen.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [
      ...refs("AsylG", 11, 74, 75, 77, "83b", "87e"),
      ...refs("VwGO", 86, 108),
      verfahrensVO,
      managementVO,
    ],
    "Ein abgelehnter Schutzantrag soll gerichtlich überprüft werden.",
  );
  add(
    "asyl-eil",
    "interim",
    "Verwaltungsgericht · asylrechtlicher Eilrechtsschutz",
    "Der statthafte Eilantrag und die Wirkung einer Klage richten sich nach der konkreten Entscheidung und dem anwendbaren Recht. Überstellungsentscheidung und Ablehnung des Schutzantrags gesondert einordnen.",
    [
      station(
        "matter",
        "Maßnahme und aufschiebende Wirkung",
        "Welche Regelung ist vollziehbar und welcher vorläufige Schutz wird begehrt?",
        "Recht zum Verbleib, aufschiebende Wirkung kraft Gesetzes, erforderlichen Antrag und seine besondere Frist getrennt prüfen.",
      ),
      asylZeit,
      station(
        "record",
        "Eilvortrag und Akte",
        "Welche konkreten Umstände werden gegen einen Vollzug vor der Hauptsacheentscheidung vorgebracht?",
        "Zustellung, Vollzugsstand, drohende Folgen und verfügbare Belege erfassen.",
      ),
      station(
        "investigation",
        "Vorläufiger Prüfungsmaßstab",
        "Welchen Prüfungsmaßstab verlangt die einschlägige Norm in dieser Entscheidungsart?",
        "Spezialregelungen und die Verfahrensgarantien des anwendbaren Unionsrechts einbeziehen. Eine pauschale Wochenfrist oder einheitliche Interessenabwägung trägt nicht alle Fälle.",
      ),
      authoritiesFinding,
    ],
    [
      ...refs("AsylG", "34a", 36, 74, 75, "83b", "87e"),
      ...refs("VwGO", 80),
      verfahrensVO,
      managementVO,
    ],
    "Gegen eine unmittelbar vollziehbare Entscheidung wird gerichtlicher Schutz vor der Überstellung begehrt.",
  );
  add(
    "asyl-leistungen",
    "administrative",
    "Asylbewerberleistungen · Leistungsbehörde",
    "Die nach Landesrecht zuständige Stelle prüft den Zugang zu den Leistungen und den konkreten Bedarf. Streitigkeiten in Angelegenheiten des AsylbLG gehören vor die Sozialgerichte.",
    [
      station(
        "matter",
        "Beantragte Leistung",
        "Welche Leistung ist für welchen Zeitraum und welche Person beantragt?",
        "Aufenthaltsstatus, tatsächlichen Aufenthalt, zuständige Behörde und gegebenenfalls bisherige Leistungsentscheidung erfassen.",
      ),
      station(
        "record",
        "Bedarf, Mittel und Mitwirkung",
        "Welche Tatsachen zu Bedarf, vorhandenen Mitteln und vorrangigen Leistungen sind belegt?",
        "Die konkreten Verweise des § 9 AsylbLG auf das Sozialgesetzbuch beachten.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [
      ...refs("AsylbLG", 1, 3, 4, 6, 9, 10, "10a"),
      ...refs("SGG", 51, 78, "86b", 183),
    ],
    "Die Leistungsbehörde lehnt die Übernahme einer konkret benötigten Leistung ab.",
  );
  add(
    "pflege-pruefung",
    "material",
    "Pflegegrad und Pflegeleistungen · Versicherungsweg klären",
    "Für den Pflegegrad sind die gesundheitlich bedingten Beeinträchtigungen der Selbständigkeit oder Fähigkeiten in den gesetzlich bestimmten Bereichen maßgeblich. Für eine konkrete Leistung kommen abhängig vom Träger weitere Voraussetzungen hinzu.",
    [
      station(
        "matter",
        "Betroffene Person und Versicherungsweg",
        "Geht es um soziale Pflegeversicherung, private Pflegepflichtversicherung oder Hilfe zur Pflege?",
        "Versicherungsnachweis, Antrag und bisherige Leistungsentscheidung zuordnen.",
      ),
      station(
        "record",
        "Alltag und Unterstützungsbedarf",
        "Welche konkreten Verrichtungen gelingen selbständig und wobei wird personelle Hilfe benötigt?",
        "Dauerprognose und Auswirkungen im Alltag erfassen. Bei Kindern den gesetzlich vorgesehenen Vergleich mit altersentsprechend entwickelten Kindern beachten.",
      ),
      station(
        "investigation",
        "Begutachtung und Zuordnung",
        "Welche gesetzlich bewerteten Einzelkriterien, gewichteten Module und Sonderregeln sind belegt?",
        "Diagnosen, tatsächlich benötigte Hilfe und Einordnung im Begutachtungsinstrument getrennt prüfen. Ein Pflegegrad setzt eine nachvollziehbare Gesamtbewertung voraus.",
      ),
      station(
        "finding",
        "Pflegegrad oder konkrete Leistung",
        "Ist nur die Einstufung zu prüfen oder sind bereits die Voraussetzungen der beantragten Leistung geklärt?",
        "Stichtag, beantragte Leistungsart, Leistungsumfang und gegebenenfalls noch ungedeckten Bedarf einer anderen Leistung getrennt ausweisen.",
      ),
    ],
    refs("SGB XI", 14, 15, 18, "18a", "18b", 23, 33, 36, 37, 38),
    "Die Familie kennt die täglichen Hilfen, aber noch keinen festgestellten Pflegegrad.",
  );
  add(
    "pflegekasse",
    "administrative",
    "Soziale Pflegeversicherung · Pflegekasse",
    "Über den Leistungsantrag entscheidet die Pflegekasse. Das Gutachten liefert medizinisch-pflegerische Feststellungen. Die Verträge der privaten Pflegepflichtversicherung haben einen eigenen Prüfweg.",
    [
      station(
        "matter",
        "Antrag und Leistungszeitraum",
        "Welche versicherte Person verlangt welche Leistung ab wann?",
        "Versicherungszuordnung, Vorversicherungszeit, Antrag und gegebenenfalls Pflegegrad oder vorhandenen Bescheid festhalten.",
      ),
      station(
        "record",
        "Gutachten und Angaben im Alltag",
        "Welche tatsächlichen Einschränkungen nennt das Gutachten und welche zusätzlichen Angaben liegen vor?",
        "Beobachtungszeitraum und Unterschiede zwischen Eigenbericht, Angehörigenbericht und Gutachten prüfen.",
      ),
      investigate,
      station(
        "finding",
        "Bescheid der Pflegekasse",
        "Welche Leistung kommt ab welchem Zeitpunkt in Betracht und was muss noch geklärt werden?",
        "Antragsbearbeitung, Verwaltungsentscheidung und Rechtsbehelfsbelehrung unterscheiden.",
      ),
    ],
    [
      ...refs("SGB XI", 14, 15, 18, "18a", "18c", 33, 46),
      ...refs("SGB X", 20, 35, 36),
    ],
    "Eine gesetzlich versicherte Person beantragt Pflegegeld bei der Pflegekasse.",
  );
  add(
    "pflege-privat",
    "review",
    "Private Pflegepflichtversicherung · Leistungsanspruch",
    "Für den privaten Pflichtversicherungsvertrag gelten die gesetzlichen Vorgaben des SGB XI und die Versicherungsbedingungen. Leistungsverlangen und Mitteilung des Unternehmens sind privatrechtlich. Streitigkeiten über die private Pflegepflichtversicherung gehören vor die Sozialgerichte.",
    [
      station(
        "matter",
        "Versicherungsvertrag und Anspruch",
        "Beruht das Begehren auf der privaten Pflegepflichtversicherung oder auf einem gesonderten Zusatzvertrag?",
        "Tarif, Versicherungsnachweis, versicherte Person, Leistungsantrag und Zeitraum erfassen. Die gerichtliche Zuordnung richtet sich nach dem konkreten Vertrag.",
      ),
      station(
        "record",
        "Leistungsmitteilung und Gutachten",
        "Was hat der Versicherer gezahlt oder abgelehnt und welche Tatsachen tragen die abweichende Einschätzung?",
        "Eine Leistungsmitteilung des privaten Versicherers löst kein förmliches Widerspruchsverfahren gegen einen Verwaltungsakt aus.",
      ),
      investigate,
      station(
        "finding",
        "Vertraglicher Leistungsanspruch",
        "Welcher vertragliche Anspruch käme nach den gesetzlichen Vorgaben im geprüften Umfang in Betracht?",
        "Für eine Klage auf Leistungen aus der Pflichtversicherung § 51 Abs. 2 Satz 2 und § 54 Abs. 5 SGG prüfen. Bei reinen Pflegezusatzversicherungen ist der Zivilrechtsweg gesondert zu prüfen.",
      ),
    ],
    [
      ...refs("SGB XI", 14, 15, 23, 110),
      ...refs("SGG", 51, 54, 183),
      ...refs("VVG", 192),
    ],
    "Ein privater Pflegepflichtversicherer lehnt nach der Begutachtung eine höhere Leistung ab.",
  );
  add(
    "pflege-widerspruch",
    "review",
    "Pflegekasse · Widerspruch gegen den Bescheid",
    "Das Vorverfahren betrifft den angefochtenen Verwaltungsakt der Pflegekasse. Für ein höheres Pflegegeld können Pflegegrad, Leistungsart und Zeitraum unterschiedlich streitig sein.",
    [
      station(
        "matter",
        "Widerspruchsgegenstand und Zulässigkeit",
        "Welcher Bescheid wurde wann und mit welcher Belehrung bekannt gegeben, und welcher Teil wird angegriffen?",
        "Form und Frist anhand der tatsächlichen Bekanntgabe prüfen. Ein Gutachten ist vom angefochtenen Bescheid zu unterscheiden.",
      ),
      station(
        "record",
        "Begründung und Akte",
        "Welche Alltagseinschränkungen oder sonstigen Voraussetzungen wurden bei der Entscheidung übersehen?",
        "Widerspruch, Eigenangaben, Gutachten, neue Befunde und Aussagen über den maßgeblichen Zeitraum zusammenführen.",
      ),
      investigate,
      station(
        "finding",
        "Abhilfe oder Widerspruchsentscheidung",
        "Welche Änderung ist nach dem geprüften Sachstand begründet?",
        "Abhilfe, Widerspruchsbescheid und ein nachfolgendes gerichtliches Verfahren gesondert erfassen.",
      ),
    ],
    [
      ...refs("SGG", 66, 78, 83, 84, 85),
      ...refs("SGB X", 20, 25, 36, 37),
      ...refs("SGB XI", "18c"),
    ],
    "Die versicherte Person widerspricht einem Bescheid, der ihren höheren Pflegebedarf nicht anerkennt.",
  );
  add(
    "hilfe-pflege",
    "administrative",
    "Sozialhilfe · Hilfe zur Pflege",
    "Der zuständige Träger der Sozialhilfe prüft den pflegerischen Bedarf und welche Leistungen und Mittel zu seiner Deckung zur Verfügung stehen. Eine Leistung der Pflegeversicherung beantwortet diese zweite Frage nur für ihren Umfang.",
    [
      station(
        "matter",
        "Person, Bedarf und zuständiger Träger",
        "Wer benötigt in welchem Zeitraum häusliche oder stationäre Pflege?",
        "Kenntnis des Sozialhilfeträgers, Versicherungsstatus und vorhandene Leistungsentscheidungen einordnen.",
      ),
      station(
        "record",
        "Bedarf und vorrangige Leistungen",
        "Welche Pflegeleistungen und Mittel stehen fest und welche Aufwendungen bleiben offen?",
        "Leistungsumfang, persönliche und wirtschaftliche Voraussetzungen sowie Einkommen und Vermögen nach den einschlägigen Vorschriften prüfen.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [
      ...refs("SGB XII", 18, 19, 61, "61a", "62a", 63, "63b", 82, 90),
      ...refs("SGG", 51),
    ],
    "Nach den Leistungen der Pflegekasse verbleibt ein ungedeckter Bedarf im Pflegeheim.",
  );
  add(
    "betreuung",
    "investigation",
    "Betreuungsgericht · rechtliche Betreuung",
    "Das Betreuungsgericht prüft die rechtliche Betreuung für konkrete Aufgabenbereiche. Ein Pflegegrad oder der Wunsch nach Unterstützung allein beantwortet die Voraussetzungen einer Betreuung nicht.",
    [
      station(
        "matter",
        "Aufgabenbereich und Alternativen",
        "Welche rechtliche Angelegenheit kann die volljährige Person krankheits- oder behinderungsbedingt nicht selbst besorgen?",
        "Vorsorgevollmacht, tatsächlich verfügbare andere Hilfen und Erforderlichkeit für den einzelnen Aufgabenbereich prüfen.",
      ),
      station(
        "record",
        "Wille und persönliche Anhörung",
        "Was äußert die betroffene Person, und wie wurde sie persönlich angehört?",
        "Den freien Willen und die konkreten Wünsche erfassen. Die Betreuerauswahl und der Aufgabenkreis sind eigene Schritte.",
      ),
      station(
        "investigation",
        "Ermittlungen des Gerichts",
        "Welche Feststellungen, Anhörungen und gegebenenfalls welches Gutachten sind noch erforderlich?",
        "Die gesetzlichen Voraussetzungen und Ausnahmen für die Sachverständigenbegutachtung prüfen.",
      ),
      authoritiesFinding,
    ],
    [...refs("BGB", 1814, 1815, 1816), ...refs("FamFG", 26, 271, 278, 280)],
    "Im Zusammenhang mit einer Pflegebedürftigkeit wird eine Betreuung für rechtliche Angelegenheiten angeregt.",
  );

  add(
    "migrationshaft",
    "investigation",
    "Amtsgericht · ausländerrechtliche Freiheitsentziehung",
    "Über eine richterliche Anordnung der Freiheitsentziehung wird nach dem FamFG entschieden. Der Haftantrag, das zugrunde liegende aufenthaltsrechtliche Verfahren und die Bedingungen des Vollzugs haben verschiedene Prüfgegenstände.",
    [
      station(
        "matter",
        "Beantragte Freiheitsentziehung",
        "Beantragt die zuständige Behörde Sicherungshaft, Vorbereitungshaft oder Ausreisegewahrsam?",
        "Konkrete Rechtsgrundlage, gestellten Antrag, Dauer, Tatsachen und gerichtliche Zuständigkeit bestimmen.",
      ),
      station(
        "record",
        "Behördlicher Antrag und Anhörung",
        "Welche konkreten Tatsachen trägt die Behörde vor und was ergibt die persönliche Anhörung?",
        "Sprachmittlung, rechtliches Gehör und anwendbare Verfahrensgarantien prüfen.",
      ),
      station(
        "investigation",
        "Erforderlichkeit und Dauer",
        "Sind die Voraussetzungen der gewählten Maßnahme gegeben und kommt ein milderes Mittel in Betracht?",
        "Durchführbarkeit und Dauer, zeitliche Grenzen und Änderungen des Sachverhalts berücksichtigen.",
      ),
      authoritiesFinding,
    ],
    [
      ...refs("AufenthG", 62, "62b", "62c"),
      ...refs("FamFG", 415, 417, 420, 426),
    ],
    "Die Ausländerbehörde beantragt gegenüber einer ausreisepflichtigen Person Sicherungshaft.",
  );
  add(
    "auslaenderregister",
    "administrative",
    "Ausländerzentralregister · Daten und Betroffenenrechte",
    "Bei einem Registervorgang ist der Datenverarbeitungsschritt zu bestimmen. Für Auskunft, Berichtigung, Löschung und Übermittlung gelten unterschiedliche gesetzliche Voraussetzungen.",
    [
      station(
        "matter",
        "Anliegen und zuständige Stelle",
        "Welcher Eintrag, welches Auskunftsbegehren oder welche Übermittlung ist betroffen?",
        "Registerbehörde, aktenführende Stelle und gegebenenfalls Datenempfänger zuordnen.",
      ),
      station(
        "record",
        "Daten und Herkunftsnachweise",
        "Welche Daten sind gespeichert und was ergibt sich aus Urkunden oder Mitteilungen der übermittelnden Stelle?",
        "Eine bestehende Zweifelhaftigkeit von einer festgestellten Unrichtigkeit unterscheiden.",
      ),
      investigate,
      authoritiesFinding,
    ],
    refs("AZRG", 1, 3, 10, 34, 35, 36),
    "Eine Person begehrt die Berichtigung einer unrichtigen Angabe im Register.",
  );
  add(
    "pflege-privat-gericht",
    "investigation",
    "Sozialgericht · private Pflegepflichtversicherung",
    "Auch für Streitigkeiten über die private Pflegepflichtversicherung ist der Sozialrechtsweg eröffnet. Das Gericht prüft das Leistungsbegehren aus dem Pflichtversicherungsvertrag und ermittelt den Sachverhalt von Amts wegen.",
    [
      station(
        "matter",
        "Klageziel und Vertrag",
        "Welche vertragliche Leistung soll der Versicherer für welchen Zeitraum erbringen?",
        "Vertrag der privaten Pflegepflichtversicherung und Zusatzvertrag unterscheiden. Bei einer Leistungsklage ohne vorausgehenden Verwaltungsakt § 54 Abs. 5 SGG prüfen.",
      ),
      station(
        "record",
        "Leistungsmitteilung und Versicherungsbedingungen",
        "Welche Leistung hat der Versicherer abgelehnt oder bereits erbracht und worauf stützt sich die Forderung?",
        "Vertrag, Akte der Begutachtung, Umfang des Begehrens und Gegenäußerung zuordnen.",
      ),
      investigate,
      station(
        "finding",
        "Mögliche gerichtliche Entscheidung",
        "Welche Leistung ist bei den festgestellten Anspruchsvoraussetzungen geschuldet?",
        "Kostenprivilegierung nach Beteiligtenrolle, offene Beweisfragen und persönliche Tatsachenfeststellungen gesondert ausweisen.",
      ),
    ],
    [...refs("SGG", 51, 54, 103, 128, 183), ...refs("SGB XI", 23, 110)],
    "Die Versicherte verlangt vom privaten Pflegepflichtversicherer höhere Leistungen.",
  );
  add(
    "haeusliche-krankenpflege",
    "administrative",
    "Krankenkasse · häusliche Krankenpflege",
    "Die Krankenkasse prüft Leistungen der gesetzlichen Krankenversicherung. Zu unterscheiden sind die ärztliche Behandlungspflege und die Leistungen wegen Pflegebedürftigkeit nach dem SGB XI.",
    [
      station(
        "matter",
        "Konkreter Bedarf und Anspruchsgrundlage",
        "Geht es um die Sicherung ärztlicher Behandlung oder darum, Krankenhausbehandlung zu vermeiden oder zu verkürzen?",
        "Welche konkrete Leistung wird für welchen Zeitraum an welchem Ort beantragt? Für außerklinische Intensivpflege den eigenen Tatbestand prüfen.",
      ),
      station(
        "record",
        "Verordnung und Versorgung",
        "Welche medizinisch-pflegerische Maßnahme ist verordnet, und welche zumutbare Hilfe im Haushalt steht tatsächlich zur Verfügung?",
        "Verordnung, Leistungsentscheidung und tatsächliche Hilfeleistungen nach ihren jeweiligen Voraussetzungen bewerten.",
      ),
      investigate,
      authoritiesFinding,
    ],
    [...refs("SGB V", 37, "37c"), ...refs("SGB X", 20, 35), ...refs("SGG", 51)],
    "Für verordnete Wundversorgung wird häusliche Krankenpflege bei der Krankenkasse beantragt.",
  );

  add(
    "pflege-beruf",
    "administrative",
    "Pflegeberuf · Berufszulassung und Anerkennung",
    "Die zuständige Stelle prüft die Erlaubnis zur Führung der Berufsbezeichnung. Bei ausländischer Ausbildung richtet sich der Nachweis der Qualifikation nach dem einschlägigen Anerkennungsweg. Die Erlaubnis zur Erwerbstätigkeit ist ein eigener Prüfgegenstand.",
    [
      station(
        "matter",
        "Beantragte Berufsbezeichnung",
        "Welche Ausbildung und welcher Qualifikationsnachweis liegen aus welchem Staat vor?",
        "Berufsbezeichnung, bereits erfolgte Anerkennungen, Ausbildungsstaat und vorgesehenen Einsatz klären.",
      ),
      station(
        "record",
        "Ausbildungsnachweise und persönliche Voraussetzungen",
        "Welche Urkunden, Ausgleichsmaßnahmen und Nachweise zu weiteren Erlaubnisvoraussetzungen liegen vor?",
        "Gleichwertigkeitsprüfung und die für bestimmte Ausbildungsgänge geltenden Anerkennungsregeln auseinanderhalten.",
      ),
      investigate,
      authoritiesFinding,
    ],
    refs("PflBG", 1, 2, 40, 41),
    "Eine Pflegefachkraft legt ihren ausländischen Berufsabschluss für die Anerkennung in Deutschland vor.",
  );
  add(
    "sozial-widerspruch",
    "review",
    "Sozialleistungen · Widerspruchsverfahren",
    "Der erhobene Widerspruch richtet sich gegen einen bestimmten Verwaltungsakt. Zulässigkeit, Abhilfe und Widerspruchsentscheidung werden im Verfahrensstand der zuständigen Stelle geprüft.",
    [
      station(
        "matter",
        "Angegriffener Verwaltungsakt",
        "Welcher Bescheid ist wann bekannt gegeben worden und welche Änderung wird verlangt?",
        "Widerspruchsfrist, Belehrung, richtige Stelle, vorgeschriebene Form und mögliche gesetzliche Ausnahme vom Vorverfahren prüfen.",
      ),
      station(
        "record",
        "Leistungsakte und Widerspruchsbegründung",
        "Welche Anspruchsvoraussetzungen sind streitig und welche Angaben oder Belege ergänzen die Leistungsakte?",
        "Maßgeblichen Leistungszeitraum, tatsächlich anwendbare Mitwirkungsregeln und Umfang des Begehrens bestimmen.",
      ),
      investigate,
      station(
        "finding",
        "Abhilfe oder Widerspruchsbescheid",
        "Kann dem Widerspruch ganz oder teilweise abgeholfen werden?",
        "Entscheidung über den noch streitigen Umfang und anschließenden gerichtlichen Rechtsschutz getrennt prüfen.",
      ),
    ],
    [...refs("SGG", 66, 78, 83, 84, 85), ...refs("AsylbLG", 9, 10)],
    "Eine Person widerspricht der Ablehnung von Leistungen nach dem AsylbLG.",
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
  const financialOffences = new Set(["KWG:54", "ZAG:63"]);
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
  function migrationPflegeProfil(law, id, topic, procedure) {
    if (law === "PflBG" && ["1", "2", "40", "41"].includes(id))
      return "pflege-beruf";
    if (
      law === "SGG" &&
      ["78", "83", "84", "85"].includes(id) &&
      String(topic || "").startsWith("asylblg-")
    )
      return "sozial-widerspruch";
    if (law === "AsylG") {
      if (id === "83b") return "kosten";
      if (["36", "75", "82"].includes(id)) return "asyl-eil";
      if (/^(?:7[46789]|80a?|81|83[ac]?)$/.test(id)) return "asyl-gericht";
      if (["84", "84a", "85"].includes(id)) return "straf-materiell";
      if (id === "86") return "owi";
      return "asyl-behoerde";
    }
    if (law === "AsylVfVO" || law === "AMMVO" || law === "AnerkennungsVO") {
      if (
        (law === "AsylVfVO" && id === "79") ||
        (law === "AMMVO" && ["84", "85"].includes(id)) ||
        (law === "AnerkennungsVO" && id === "42")
      ) return "geas-zeit";
      if (law === "AsylVfVO" && id === "68") return "asyl-eil";
      if (
        (law === "AsylVfVO" && id === "67") ||
        (law === "AMMVO" && id === "43")
      )
        return "asyl-gericht";
      return "asyl-behoerde";
    }
    if (geasProfileByLaw.has(law)) return geasProfileByLaw.get(law);
    if (law === "AufenthG") {
      if (["95", "95a", "96", "97"].includes(id)) return "straf-materiell";
      if (id === "98") return "owi";
      if (["62", "62b", "62c"].includes(id)) return "migrationshaft";
      if (id === "98a") return "materiell";
      return "aufenthaltsbehoerde";
    }
    if (law === "FreizügG/EU") {
      if (id === "9") return "straf-materiell";
      if (id === "10") return "owi";
      return "aufenthaltsbehoerde";
    }
    if (law === "AsylbLG") return id === "13" ? "owi" : "asyl-leistungen";
    if (law === "AZRG")
      return id === "42" ? "straf-materiell" : "auslaenderregister";
    if (law === "SGB V" && ["37", "37c"].includes(id))
      return "haeusliche-krankenpflege";
    if (
      law === "SGG" &&
      topic === "pflege-privat" &&
      ["51", "54", "103", "128"].includes(id)
    )
      return "pflege-privat-gericht";
    if (law === "StAG")
      return id === "42" ? "straf-materiell" : "einbuergerung";
    if (law === "AufenthV" || law === "BeschV" || law === "IntV")
      return law === "AufenthV" && id === "77" ? "owi" : "aufenthaltsbehoerde";
    if (law === "SGB XI") {
      if (topic === "pflege-privat" || ["23", "110"].includes(id))
        return "pflege-privat";
      if (topic === "pflege-bescheid") return "pflege-widerspruch";
      if (["18", "18a", "18b", "18c", "46"].includes(id)) return "pflegekasse";
      if (topic === "pflege-antrag") return "pflegekasse";
      if (
        [
          "14",
          "15",
          "33",
          "36",
          "37",
          "38",
          "39",
          "40",
          "41",
          "42",
          "42a",
          "43",
          "45b",
        ].includes(id)
      )
        return "pflege-pruefung";
      return "materiell";
    }
    if (law === "SGB XII" && /^6[1-6][a-z]?$/.test(id)) return "hilfe-pflege";
    if (law === "SGB X" && topic === "pflege-bescheid")
      return "pflege-widerspruch";
    if (
      law === "SGG" &&
      ["78", "83", "84", "85"].includes(id) &&
      topic === "pflege-bescheid"
    )
      return "pflege-widerspruch";
    if (
      (law === "BGB" && ["1814", "1815", "1816"].includes(id)) ||
      (law === "FamFG" &&
        Number.parseInt(id, 10) >= 271 &&
        Number.parseInt(id, 10) <= 311)
    )
      return "betreuung";
    if (law === "PflegeZG" || law === "FPfZG") {
      if (law === "FPfZG" && id === "12") return "owi";
      if (
        procedure === "arb" &&
        ["2", "2a", "3", "4", "5"].includes(id) &&
        !(law === "FPfZG" && Number(id) >= 3)
      )
        return "arb";
      return "materiell";
    }
    if (law === "WBVG") return procedure === "zivil" ? "zivil" : "materiell";
    return null;
  }

  function autoId(context) {
    const { law, procedure, topic, mode } = context;
    const id = String(context.id ?? "");
    if (
      mode === "costs" ||
      feeLaws.has(law) ||
      (law === "BVerfGG" && id === "34")
    )
      return "kosten";
    const fachprofil = migrationPflegeProfil(law, id, topic, procedure);
    if (fachprofil) return fachprofil;
    if (law === "KI-VO") {
      if (["2", "3", "6", "111", "113", "Anhang I", "Anhang III"].includes(id)) return "ki-einstufung";
      const article = Number(id);
      if (
        (article >= 74 && article <= 85) ||
        (article >= 88 && article <= 94) ||
        ["99", "100", "101"].includes(id)
      ) return "ki-aufsicht";
      return "materiell";
    }
    if (law === "WEG" && ["44", "45"].includes(id)) return "weg-beschluss";
    if (law === "AGG") {
      if (id === "24") return "agg-dienst";
      if (id === "21") return "agg-zivil";
      if (id === "15" && procedure === "arb") return "agg-arbeit";
      if (id === "15" && procedure === "vg") return "agg-dienst";
      return "materiell";
    }
    if (law === "ArbGG" && id === "61b") return "prozessfrage";
    if (Object.hasOwn(publicCourts, law))
      return publicCourts[law] + (interimNorms[law].includes(id) ? "-eil" : "");
    if (law === "StPO") return criminalStages[id] || "straf-verfahren";
    if (financialOffences.has(law + ":" + id)) return "straf-materiell";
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
  function caseCosts(context) {
    const { law } = context;
    const id = String(context.id);
    if (financialOffences.has(law + ":" + id)) return { court: "straf", note: "" };
    if (law === "KI-VO") {
      if (resolve(context).id === "ki-aufsicht") return {
        court: "",
        note: "Eine Aufsichtsprüfung löst für sich keine Gerichtskosten aus. Für einen Rechtsbehelf gegen eine nationale Maßnahme oder einen Bußgeldbescheid das einschlägige Verfahren bestimmen. Für Entscheidungen von Unionsorganen gelten eigene Rechtsschutzregeln.",
      };
      return {
        court: "",
        note: "Die Einstufung eines KI-Systems oder die Prüfung einer Pflicht legt keinen Gerichtszweig fest. Für einen Rechtsbehelf die handelnde nationale oder europäische Stelle und die konkrete Maßnahme bestimmen.",
      };
    }
    if (Object.hasOwn(geasInstruments, law)) {
      if (["asyl-gericht", "asyl-eil"].includes(resolve(context).id)) return {
        court: "vg",
        note: "Im deutschen verwaltungsgerichtlichen Verfahren prüfen, ob die konkrete Streitigkeit nach dem AsylG unter § 83b AsylG fällt. Bei Gerichtskostenfreiheit können Anwaltskosten verbleiben.",
      };
      return {
        court: "",
        note: law === "AufnahmeRL"
          ? "Für Aufnahmeleistungen zuerst die nationale Anspruchsgrundlage bestimmen. Bei Leistungen nach dem AsylbLG kommt der Sozialrechtsweg in Betracht. Gerichtskosten richten sich nach dem konkreten Verfahren und der Beteiligtenstellung."
          : "Die Prüfung dieser EU-Vorschrift legt noch keinen Gerichtszweig fest. Für die Kosten sind die konkrete Maßnahme und der nationale oder unionsrechtliche Rechtsbehelf maßgeblich.",
      };
    }
    if (law === "WEG") {
      if (["44", "45"].includes(id) || context.topic === "weg-ladestation" || resolve(context).id === "weg-beschluss")
        return { court: "zivil", note: wegKosten };
      return {
        court: ["16", "18", "20", "21", "24", "26", "28", "43"].includes(id) ? "zivil" : "",
        note: "Für Streitigkeiten nach § 43 Abs. 2 WEG ist das Amtsgericht am Ort des Grundstücks ausschließlich zuständig. § 49 GKG regelt den Streitwert für Beschlussklagen nach § 44 Abs. 1 WEG.",
      };
    }
    if (law === "ArbGG" && id === "61b") return { court: "arb", note: aggArbeitskosten };
    if (law !== "AGG") return null;
    const profile = resolve(context).id;
    if (profile === "agg-arbeit") return { court: "arb", note: aggArbeitskosten };
    if (profile === "agg-zivil") return { court: "zivil", note: "Für Ansprüche aus einer Benachteiligung im Zivilrechtsverkehr (§ 21 AGG) gelten die zivilgerichtlichen Kostenregeln. Den Streitwert nach dem geltend gemachten Begehren bestimmen." };
    if (profile === "agg-dienst") return {
      court: context.procedure === "vg" ? "vg" : "",
      note: "Für beamtenrechtliche Ansprüche den Verwaltungsrechtsweg nach § 54 BeamtStG oder § 126 BBG prüfen. Bei den weiteren Dienstverhältnissen des § 24 AGG hängen Rechtsweg und Kosten von der besonderen Stellung und dem Rechtsschutzziel ab.",
    };
    return { court: "", note: "Die Kosten hängen vom Rechtsverhältnis ab. Für ein privatrechtliches Arbeitsverhältnis, ein zivilrechtliches Geschäft oder eine öffentlich-rechtliche Dienstsache den jeweiligen Rechtsweg wählen." };
  }
  window.RelationsProfile = {
    resolve,
    caseCosts,
    get: (id) => profiles.get(id),
    list: () => Array.from(profiles.values()),
  };
})();
