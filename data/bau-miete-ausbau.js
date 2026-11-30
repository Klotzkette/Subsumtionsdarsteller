// Ausgearbeitete Fälle zu Bauträgern, Architektenhonorar und Wohnraummiete.
(() => {
  "use strict";
  const registry = (window.KLICK_PFADE ||= {});
  const build = [], architect = [], rent = [];
  const fact = (label, question, ref, rechtsprechung) => ({
    label, question, ref, ...(rechtsprechung ? { rechtsprechung } : {}),
  });
  const premise = (label, question, ref) => ({ ...fact(label, question, ref), premise: true });
  const choice = (label, question, ...branches) => ({ label, question, branches });
  const path = (label, ...checks) => ({ label, checks });
  const yes = (label, conclusion) => ({ label, outcome: "yes", conclusion });
  const no = (label, negativeConclusion) => ({ label, outcome: "no", negativeConclusion });
  const add = (group, law, id, title, basis, claim, obersatz, conclusion, checks) => {
    ((registry[law] ||= {})[id] ||= []).push({ title, obersatz, conclusion, checks, ergaenzung: true });
    group.push({ law, id, label: title, basis, path: title, claim });
  };
  const bgh = (datum, az, url, fundstelle, aussage) => ({
    gericht: "BGH", datum, az, url, fundstelle, aussage,
  });
  const rii = (id) => "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=" + id + "&psml=bsjrsprod.psml&doc.part=L";
  const securedTitle = bgh("2008-12-05", "V ZR 144/07",
    "https://www.anwalt24.de/urteile/bgh/2008-12-05/v-zr-144_07", "Leitsätze a und b",
    "Die Sicherheit nach § 7 MaBV erfasst auch das Risiko, dass das Eigentum am Grundstück nicht verschafft wird.");
  const developer = () => premise("Bauträgervertrag", "Schuldet der Unternehmer die Errichtung oder den Umbau eines Hauses oder vergleichbaren Bauwerks und zugleich Eigentum am Grundstück oder ein Erbbaurecht daran?", "BGB:650u");
  const consumerSecurity = () => choice("Fertigstellungssicherheit", "Welche Situation liegt bei der Sicherheit für die rechtzeitige Herstellung ohne wesentliche Mängel vor?",
    { label: "Kein Verbraucher als Besteller", outcome: "yes" },
    path("Verbraucher als Besteller",
      fact("Fünf Prozent und etwaige weitere Sicherheit", "Ist die Sicherheit von fünf Prozent der Gesamtvergütung bei der ersten Rate geleistet oder durch Einbehalt gedeckt? Bei einer Vergütungserhöhung um mehr als zehn Prozent ist bei der nächsten Rate auch eine weitere Sicherheit von fünf Prozent des zusätzlichen Vergütungsanspruchs zu leisten.", "BGB:650m")));
  const rateParts = [
    ["Rohbau einschließlich Zimmererarbeiten", 40], ["Dachflächen und Dachrinnen", 8],
    ["Rohinstallation Heizung", 3], ["Rohinstallation Sanitär", 3], ["Rohinstallation Elektro", 3],
    ["Fenster einschließlich Verglasung", 10], ["Innenputz ohne Beiputzarbeiten", 6],
    ["Estrich", 3], ["Fliesen im Sanitärbereich", 4], ["Bezugsfertigkeit und Besitzübergabe Zug um Zug", 12],
    ["Fassadenarbeiten", 3], ["Vollständige Fertigstellung", 5],
  ];
  add(build, "MaBV", "3", "Bauträgerrate nach Baufortschritt", "§ 650v BGB, § 1 AbschlagsV, § 3 MaBV", true,
    "Der Bauträger könnte die vereinbarte Rate nach dem Baufortschritt verlangen.",
    "Die vereinbarte Rate darf in der geprüften Höhe verlangt werden.",
    [developer(),
      { ...fact("Wirksame Ratenabrede", "Ist ein vertraglicher Anspruch auf die verlangte Rate vereinbart? Die weiteren Voraussetzungen für diese Rate werden nachfolgend geprüft.", "AbschlagsV:1"), refs: ["BGB:650v", "EGBGB:244"] },
      fact("Vertrag, Genehmigungen und Notarmitteilung", "Ist der Vertrag wirksam, sind die erforderlichen Vollzugsgenehmigungen erteilt und hat der Notar beides schriftlich bestätigt? Fehlt ein vertraglicher Rücktrittsvorbehalt für den Bauträger?", "MaBV:3"),
      fact("Vormerkung", "Sichert eine Vormerkung an der vereinbarten Rangstelle den Erwerber? Ist bei Wohnungs- oder Teileigentum bzw. entsprechendem Erbbaurecht das Recht schon im Grundbuch begründet?", "MaBV:3"),
      fact("Lastenfreistellung", "Ist die Freistellung von vorrangigen und gleichrangigen, nicht zu übernehmenden Grundpfandrechten auch bei Nichtvollendung nach § 3 Abs. 1 gesichert? Sind die Erklärungen ausgehändigt und die vorgeschriebenen Vertragshinweise erfolgt?", "MaBV:3"),
      choice("Baurechtliche Voraussetzungen", "Worauf beruht die Zulässigkeit des Baubeginns?",
        { label: "Baugenehmigung erteilt", outcome: "yes" },
        path("Baugenehmigung nicht oder nicht zwingend vorgesehen",
          fact("Bestätigung und nötigenfalls Monatsfrist", "Hat die Behörde das Gelten der Genehmigung oder den zulässigen Beginn bestätigt? Ist eine Behördenbestätigung nicht vorgesehen, muss nach Eingang der entsprechenden Bestätigung des Gewerbetreibenden beim Auftraggeber mindestens ein Monat vergangen sein.", "MaBV:3"))),
      fact("Höchstens sieben Teilbeträge", "Hält der vereinbarte Plan die Grenze von sieben Teilbeträgen ein und fasst er die gesetzlichen Bauabschnitte entsprechend dem Bauablauf zusammen?", "MaBV:3"),
      choice("Höhe nach erreichtem Bauabschnitt", "Welche Rate ist zu beurteilen?",
        path("Grundstückseigentum · erste Rate", fact("Beginn der Erdarbeiten", "Haben die Erdarbeiten begonnen und beträgt die erste Rate höchstens 30 Prozent der Vertragssumme?", "MaBV:3")),
        path("Erbbaurecht · erste Rate", fact("Beginn der Erdarbeiten", "Haben die Erdarbeiten begonnen und beträgt die erste Rate höchstens 20 Prozent der Vertragssumme?", "MaBV:3")),
        path("Weitere Rate · Anteil aus der restlichen Vertragssumme",
          choice("Baufortschritt", "Welcher Abschnitt wird abgerechnet? Bei einer Sammelrate muss jeder enthaltene Abschnitt erreicht sein.",
            ...rateParts.map(([label, percent]) => path(label, fact("Leistung und Höchstbetrag",
              "Ist der Abschnitt „" + label + "“ erreicht und beträgt sein Anteil höchstens " + percent + " Prozent der nach der ersten Rate verbleibenden Vertragssumme? Entfallene Leistungen werden anteilig auf die übrigen Raten verteilt.", "MaBV:3")))),
          fact("Gesamte Rate gedeckt", "Hält die gesamte verlangte Rate den Betrag der erreichten, noch nicht abgerechneten Abschnitte ein? Bei einem Altbau darf der errechnete Teilbetrag für bereits erbrachte Leistungen erst bei Vorliegen der Voraussetzungen des Absatzes 1 entgegengenommen werden.", "MaBV:3"))),
      consumerSecurity()]);
  add(build, "MaBV", "7", "Bauträgervorauszahlung gegen Bürgschaft", "§ 650v BGB, § 1 Satz 2 AbschlagsV, § 7 MaBV", true,
    "Der Bauträger könnte aufgrund einer Bürgschaft eine von § 3 MaBV abweichend vereinbarte Zahlung verlangen.",
    "Die Ausgestaltung der Sicherheit trägt die vereinbarte, nun fällige Zahlung.",
    [developer(), fact("Abweichende Abschlagsabrede", "Ist die Zahlung durch eine wirksame Abrede nach § 1 Satz 2 AbschlagsV vereinbart und nach dieser jetzt fällig?", "AbschlagsV:1"),
      fact("Sicherungsumfang", "Deckt die Sicherheit alle etwaigen Ansprüche auf Rückgewähr oder Auszahlung der eingesetzten Vermögenswerte, auch bei Scheitern der Eigentumsverschaffung?", "MaBV:7", securedTitle),
      fact("Zugelassener Bürge", "Ist der Bürge nach § 2 Abs. 2 MaBV zugelassen und verzichtet er auf die Einrede der Vorausklage?", "MaBV:2"),
      fact("Urkunde vor Zahlung", "Ist dem Erwerber die zur unmittelbaren Inanspruchnahme erforderliche Urkunde ausgehändigt, bevor der Bauträger über die Vermögenswerte verfügt?", "MaBV:2"),
      fact("Sicherungsdauer", "Ist die Bürgschaft bis zur Erfüllung der Voraussetzungen des § 3 Abs. 1 und zur vollständigen Fertigstellung aufrechtzuerhalten, solange kein zulässiger Sicherungsaustausch erfolgt?", "MaBV:7"),
      consumerSecurity()]);
  add(build, "BGB", "650v", "Bauträgerabschlag nach Sicherungsmodell", "§§ 650u, 650v BGB, § 1 AbschlagsV, §§ 3, 7 MaBV", true,
    "Der Unternehmer könnte beim Bauträgervertrag nach der vereinbarten Sicherung eine bestimmte Abschlagszahlung verlangen.",
    "Die geprüfte Abschlagszahlung ist nach dem gewählten Sicherungsmodell in der vereinbarten Höhe fällig.",
    [choice("Sicherungsmodell", "Welche Vereinbarung soll den verlangten Abschlag tragen?",
      path("Baufortschritt und Ratenplan nach § 3 MaBV", ...registry.MaBV["3"].find((s) => s.title === "Bauträgerrate nach Baufortschritt").checks),
      path("Vorauszahlung mit Bürgschaft nach § 7 MaBV", ...registry.MaBV["7"].find((s) => s.title === "Bauträgervorauszahlung gegen Bürgschaft").checks),
      no("Keines der beiden Modelle vereinbart", "§ 650v BGB und § 1 AbschlagsV tragen den verlangten Abschlag auf dieser Grundlage nicht."))]);
  add(build, "MaBV", "12", "Abweichende Bauträgervereinbarung", "§§ 7, 12 MaBV, § 1 AbschlagsV", false,
    "Die konkrete Abrede könnte eine unabdingbare Schutzpflicht des Bauträgers ausschließen oder beschränken.",
    "Der Bauträger kann sich auf diese vertragliche Einschränkung der Schutzpflicht nicht stützen.",
    [developer(), fact("Geschützte Pflicht", "Schließt die Abrede Verpflichtungen aus §§ 2 bis 8 MaBV oder nach § 2 Abs. 1 zu sichernde Schadensersatzansprüche aus oder schränkt sie diese ein?", "MaBV:12",
        bgh("2000-12-22", "VII ZR 310/99", "https://www.judicialis.de/Bundesgerichtshof_VII-ZR-310-99_Urteil_22.12.2000.html", "Leitsätze a und b zur damaligen MaBV", "Der BGH erklärte eine zu Lasten des Erwerbers von § 3 Abs. 2 MaBV abweichende Abschlagszahlungsvereinbarung insgesamt für nichtig. Die übrigen Vereinbarungen des Bauträgervertrags blieben bestehen.")),
      fact("Kein gesetzlich gestatteter Weg", "Fehlt eine gesetzlich zugelassene Gestaltung, etwa eine Sicherheit nach § 7 Abs. 1 oder ein Verzicht nach § 7 Abs. 2? Für Letzteren sind persönlicher Anwendungsbereich, gesonderte Urkunde und gegebenenfalls Registerauszug zu prüfen.", "MaBV:7")]);
  const oldHOAI = bgh("2022-06-02", "VII ZR 174/19", rii("KORE301542022"), "Leitsätze 1 und 2 zur HOAI 2013",
    "Für das frühere Mindestsatzrecht hat der BGH die unionsrechtlichen Grenzen im Streit zwischen Privaten beurteilt. Die Entscheidung betrifft § 7 HOAI 2013.");
  const contemporary = () => ({ ...fact("Vertrag ab 2021", "Wurde das Vertragsverhältnis nach dem 31. Dezember 2020 begründet? Für ältere Verträge bestimmt § 57 HOAI die maßgebliche Fassung.", "HOAI:57", oldHOAI), premise: true });
  const designContract = () => ({
    ...fact("Entgeltlicher Auftrag", "Sind die konkreten Planungs- oder Überwachungsleistungen wirksam gegen Honorar beauftragt? Für noch offene wesentliche Ziele hat der Unternehmer zunächst Planungsgrundlage und Kosteneinschätzung vorzulegen.", "BGB:650p"),
    refs: ["BGB:650q"],
  });
  add(architect, "HOAI", "1", "Anwendungsbereich der HOAI", "§§ 1, 3 und 57 HOAI, § 650p BGB", false,
    "Die vereinbarte Ingenieur- oder Architektenleistung könnte in den Anwendungsbereich der HOAI fallen.",
    "Die Leistung fällt in den geprüften Anwendungsbereich. Die Honorarhöhe richtet sich nach der Vereinbarung und den einschlägigen Honorarregeln.",
    [contemporary(), designContract(), fact("Erfasste Leistung", "Wird die Ingenieur- oder Architektenleistung von einem Leistungsbild oder einer anderen Regelung der HOAI erfasst?", "HOAI:1")]);
  add(architect, "HOAI", "7", "Honorarvereinbarung und Basishonorarsatz", "§§ 2a, 6, 7 und 57 HOAI", false,
    "Für die beauftragten Grundleistungen könnte die Höhe nach der Honorarvereinbarung oder dem Basishonorarsatz zu bestimmen sein.",
    "Der ausgewählte Maßstab bestimmt die Höhe für die geprüften Grundleistungen.",
    [contemporary(), designContract(), fact("Grundleistungen", "Geht es um Grundleistungen eines von der HOAI erfassten Leistungsbilds?", "HOAI:3"),
      choice("Honorarmaßstab", "Welche Vereinbarung und welcher Verbraucherhinweis liegen vor?",
        yes("Honorarhöhe nicht in Textform vereinbart", "Für die Grundleistungen gilt der Basishonorarsatz nach den Honorargrundlagen des § 6 HOAI."),
        yes("Textform · Auftraggeber ist kein Verbraucher", "Das in Textform vereinbarte Honorar gilt."),
        yes("Textform · Verbraucher vor seiner verbindlichen Erklärung korrekt in Textform hingewiesen", "Das in Textform vereinbarte Honorar gilt. Der Hinweis muss die Vereinbarkeit eines höheren oder niedrigeren Honorars als der Tafelwerte erläutern."),
        yes("Textform · Verbraucher ohne wirksamen Hinweis, Honorar höher als der Basishonorarsatz", "Für die vereinbarten Grundleistungen tritt der Basishonorarsatz an die Stelle des höheren Honorars."),
        yes("Textform · Verbraucher ohne wirksamen Hinweis, Honorar höchstens in Höhe des Basishonorarsatzes", "Das vereinbarte Honorar gilt. § 7 Abs. 2 Satz 2 HOAI ersetzt nur ein höheres Honorar."))]);
  const phases = [
    ["Grundlagenermittlung",2,2], ["Vorplanung",7,7], ["Entwurfsplanung",15,15],
    ["Genehmigungsplanung",3,2], ["Ausführungsplanung",25,30], ["Vorbereitung der Vergabe",10,7],
    ["Mitwirkung bei der Vergabe",4,3], ["Objektüberwachung und Dokumentation",32,32], ["Objektbetreuung",2,2],
  ];
  add(architect, "HOAI", "34", "Leistungsphase bei Gebäuden und Innenräumen", "§§ 6, 8, 33–35 HOAI", false,
    "Für die vereinbarte Honorarermittlung könnte eine bestimmte Grundleistungsphase des § 34 HOAI anzusetzen sein.",
    "Der ausgewählte Phasenanteil ist auf das maßgebliche Honorar zu beziehen.",
    [contemporary(), fact("Honorargrundlage", "Wird das Honorar nach dem Leistungsbild Gebäude oder Innenräume, der zutreffenden Honorarzone, den anrechenbaren Kosten und der Honorartafel des § 35 berechnet?", "HOAI:35"),
      fact("Übertragener Leistungsumfang", "Ist die Phase übertragen? Sind bei nur teilweise übertragenen Grundleistungen der tatsächliche Anteil und § 8 HOAI berücksichtigt?", "HOAI:8"),
      choice("Leistungsphase", "Für welche Leistungsphase soll der Anteil bestimmt werden?",
        ...phases.map(([label, building, interior], i) => yes("LPH " + (i + 1) + " · " + label,
          "Bei vollständiger Übertragung beträgt der Anteil für " + label + " bei Gebäuden " + building + " Prozent und bei Innenräumen " + interior + " Prozent (§ 34 Abs. 3 HOAI).")))]);
  add(architect, "HOAI", "35", "Honorarzone bei zweifelhafter Zuordnung", "§ 35 Abs. 2–7 HOAI", false,
    "Ein Gebäude oder Innenraum könnte anhand der Bewertungspunkte einer Honorarzone zuzuordnen sein.",
    "Die Einschätzung ergibt sich aus der gewählten Punktespanne.",
    [contemporary(), premise("Merkmale mehrerer Zonen", "Ergibt sich trotz Berücksichtigung der Objektliste in Anlage 10 eine zweifelhafte Zuordnung anhand von Bewertungsmerkmalen mehrerer Zonen?", "HOAI:35"),
      fact("Punkte nach Objektart", "Sind beim Gebäude die Merkmale des Absatzes 2 mit den Gewichten des Absatzes 4 bewertet, beim Innenraum die Merkmale des Absatzes 3 mit den Gewichten des Absatzes 5?", "HOAI:35"),
      choice("Summe der Bewertungspunkte", "Welche Punktzahl ergibt die Bewertung?",
        ...["bis 10", "11 bis 18", "19 bis 26", "27 bis 34", "35 bis 42"].map((points, i) =>
          yes(points + " Punkte", "Für die ermittelten Bewertungspunkte ist Honorarzone " + ["I", "II", "III", "IV", "V"][i] + " maßgeblich (§ 35 Abs. 6 HOAI).")))]);
  add(architect, "HOAI", "15", "Fälligkeit des Architektenhonorars", "§ 15 HOAI, §§ 650g Abs. 4, 650p, 650q BGB", true,
    "Der Auftragnehmer könnte sein verdientes Architektenhonorar aufgrund einer fälligen Schlussrechnung verlangen.",
    "Das im geprüften Umfang verdiente Schlussrechnungshonorar ist fällig.",
    [contemporary(), designContract(),
      fact("Vergütung in verlangter Höhe verdient", "Sind die vergüteten Leistungen vertragsgemäß erbracht und richtig bewertet? Bei Sonderkündigung nach § 650r zählt nur die bis dahin erbrachte Leistung.", "BGB:650r"),
      { ...fact("Abnahme oder gesetzlicher Ersatz", "Liegt eine wirksame Abnahme vor oder ist sie nach § 641 Abs. 2 BGB entbehrlich? Eine Teilabnahme nach § 650s BGB betrifft nur die davon erfassten Leistungen.", "BGB:650g"), refs: ["BGB:650s", "BGB:641"] },
      choice("Prüffähige Schlussrechnung", "Wie ist die zugegangene Schlussrechnung beschaffen?",
        yes("Übersichtliche und nachvollziehbare Aufstellung der Leistungen", "Die Schlussrechnung ist prüffähig und das verdiente Architektenhonorar ist fällig (§ 15 HOAI, § 650g Abs. 4 BGB)."),
        yes("30 Tage seit Zugang ohne begründete Einwendungen zur Prüffähigkeit abgelaufen", "Die Schlussrechnung gilt als prüffähig. Das verdiente und inhaltlich richtig berechnete Honorar ist fällig."),
        no("Unprüfbar und noch keine gesetzliche Fiktion", "Die Schlussvergütung ist noch nicht fällig. Für Abschläge gelten § 15 Satz 2 HOAI und § 632a BGB."))]);
  add(architect, "BGB", "650t", "Überwachungsfehler und Vorrang der Nacherfüllung", "§ 650t BGB", false,
    "Der wegen eines Überwachungsfehlers in Anspruch genommene Unternehmer könnte die Leistung vorläufig verweigern.",
    "Der Unternehmer darf die Leistung nach § 650t BGB vorläufig verweigern.",
    [fact("Mangel durch Überwachungsfehler", "Wird der Unternehmer wegen eines Überwachungsfehlers in Anspruch genommen, der zu einem Mangel am Bauwerk oder der Außenanlage geführt hat?", "BGB:650t"),
      fact("Auch der Ausführende haftet", "Haftet auch der ausführende Bauunternehmer für diesen Mangel?", "BGB:650t"),
      fact("Nacherfüllungsfrist", "Hat der Besteller dem Ausführenden noch keine angemessene Frist zur Nacherfüllung gesetzt, die erfolglos abgelaufen ist?", "BGB:650t")]);
  const rentLaw = () => premise("Wohnraummiete", "Gilt für die Wohnung das allgemeine Wohnraummietrecht ohne eine einschlägige Ausnahme nach § 549 Abs. 2 oder 3 BGB?", "BGB:549");
  const charges = ["Laufende öffentliche Lasten", "Wasserversorgung", "Entwässerung", "Heizung", "Warmwasser",
    "Verbundene Heizungs- und Warmwasserversorgung", "Aufzug", "Straßenreinigung und Müllbeseitigung",
    "Gebäudereinigung und Ungezieferbekämpfung", "Gartenpflege", "Beleuchtung", "Schornsteinreinigung",
    "Sach- und Haftpflichtversicherung", "Hauswart", "Antennen- und Verteilanlagen", "Wäschepflege"];
  add(rent, "BetrKV", "2", "Betriebskostenposition einordnen", "§ 556 Abs. 1 BGB, §§ 1, 2 BetrKV", false,
    "Eine einzelne Ausgabenposition könnte nach der Betriebskostenvereinbarung auf den Mieter umgelegt werden.",
    "Die Position ist ihrer Art nach auf den Mieter umlegbar. Verteilung, Nachweis und Abrechnungsfrist sind anschließend für die konkrete Jahresabrechnung zu prüfen.",
    [fact("Umlage vereinbart", "Haben die Parteien vereinbart, dass der Mieter die betreffende Betriebskostenart trägt?", "BGB:556",
        bgh("2016-02-10", "VIII ZR 137/15", rii("KORE312802016"), "Leitsatz", "Bei den gesetzlich umschriebenen Betriebskostenarten kann die Vereinbarung genügen, der Mieter trage die Betriebskosten. Der Katalog muss dem Mietvertrag nicht beigefügt sein.")),
      fact("Laufend entstehende Kosten", "Entstehen die Kosten dem Eigentümer oder Erbbauberechtigten laufend durch das Eigentum bzw. den bestimmungsgemäßen Gebrauch? Eigenleistungen dürfen nur mit gleichwertigen Drittpreisen ohne Umsatzsteuer angesetzt werden.", "BetrKV:1"),
      choice("Kostenart", "Welche einzelne Position oder welcher trennbare Kostenanteil wird umgelegt?",
        ...charges.map((label, i) => path(label, fact("Position aus Nummer " + (i + 1),
          i === 13 ? "Ist der geltend gemachte Anteil reine Hauswarttätigkeit nach Nr. 14, bereinigt um Verwaltung, Reparaturen, sonstige ausgeschlossene Tätigkeiten und Doppelansätze?" :
          i === 14 ? "Ist die einzelne Leistung nach Nr. 15 für Anlagenart, Errichtungs- und Abrechnungszeitraum zulässig? Für ab 1. Dezember 2021 errichtete Anlagen entfallen Buchst. a und b. Frühere Kabelgrundgebühren nach Buchst. b sind nur bis 30. Juni 2024 erfasst." :
          "Fällt die konkrete Ausgabe nach Art und Umfang unter § 2 Nr. " + (i + 1) + " BetrKV und sind Verwaltungs-, Instandhaltungs- und Instandsetzungsanteile sowie Doppelansätze ausgeschieden?", "BetrKV:2"))),
        path("Sonstige Betriebskosten nach Nr. 17", fact("Einzelne Art vereinbart", "Ist die konkrete sonstige Kostenart von der Umlagevereinbarung erfasst, fällt sie außerhalb der Nrn. 1 bis 16 und erfüllt sie § 1 BetrKV?", "BetrKV:1")),
        no("Verwaltung, Instandhaltung oder Instandsetzung", "Dieser Anteil fällt nach § 1 Abs. 2 BetrKV aus der Betriebskostenumlage."))]);
  const heatScope = () => premise("Anwendungsbereich der HeizkostenV", "Gilt die HeizkostenV für diese Verteilung einschließlich der Regeln des § 1 und etwaiger Übergangsbestimmungen? Bei höchstens zwei Wohnungen mit einer vom Vermieter selbst bewohnten Wohnung ist eine abweichende Vereinbarung zu prüfen.", "HeizkostenV:2");
  const heatException = () => fact("Keine Ausnahme", "Greift für die betreffende Abrechnung keine einschlägige Ausnahme nach § 11 HeizkostenV?", "HeizkostenV:11");
  add(rent, "HeizkostenV", "7", "Wärme und Warmwasser nach Verbrauch verteilen", "§§ 6–9b HeizkostenV", false,
    "Der angesetzte Schlüssel könnte dem gesetzlichen Verteilungsmaßstab für Wärme oder Warmwasser entsprechen.",
    "Der geprüfte Verteilungsschlüssel entspricht dem gewählten Abrechnungsfall.",
    [heatScope(), heatException(),
      choice("Versorgung und Schlüssel", "Welche Kosten werden verteilt?",
        path("Zentrale Wärmeversorgung",
          fact("Verbrauchsanteil", "Sind regelmäßig 50 bis 70 Prozent nach gemessenem Verbrauch verteilt? Treffen alle Merkmale des § 7 Abs. 1 Satz 2 zu, sind 70 Prozent anzusetzen. Ein zulässig vereinbarter höherer Anteil nach § 10 ist zu berücksichtigen.", "HeizkostenV:7"),
          fact("Übrige Kosten", "Wird der Rest nach zulässiger Wohn- oder Nutzfläche oder umbautem Raum verteilt?", "HeizkostenV:7")),
        path("Zentrales Warmwasser",
          fact("Verbrauchsanteil und Flächenschlüssel", "Sind 50 bis 70 Prozent nach gemessenem Warmwasserverbrauch und der Rest nach Wohn- oder Nutzfläche verteilt, vorbehaltlich einer zulässigen Vereinbarung nach § 10?", "HeizkostenV:8")),
        path("Verbrauchsermittlung teilweise unmöglich",
          fact("Gesetzliche Ersatzermittlung", "Ist der Verbrauch wegen Geräteausfalls oder eines anderen zwingenden Grundes nicht ordnungsgemäß erfassbar und wurde er nach § 9a Abs. 1 bestimmt? Bei mehr als 25 Prozent betroffener Fläche bzw. betroffenen Raums gilt ausschließlich der Ersatzmaßstab des Absatzes 2.", "HeizkostenV:9a"))),
      fact("Verbundene Anlage und Nutzerwechsel", "Sind bei einer verbundenen Anlage Wärme und Warmwasser nach § 9 getrennt und bei einem Nutzerwechsel die Anteile nach § 9b bestimmt, soweit jeweils einschlägig?", "HeizkostenV:9")]);
  const rate = (label, percent, check) => ({
    label, checks: [check], conclusion: "Der Nutzer kann den betroffenen Kostenanteil wegen dieses Verstoßes um " + percent + " Prozent kürzen.",
  });
  add(rent, "HeizkostenV", "12", "Heizkostenanteil kürzen", "§ 12 Abs. 1 HeizkostenV", false,
    "Der Nutzer könnte seinen Kostenanteil für die konkret betroffene Abrechnungsposition kürzen.",
    "Der Nutzer kann seinen Anteil hinsichtlich des ausgewählten Verstoßes um den angegebenen Satz kürzen.",
    [heatScope(), heatException(), fact("Nutzerstellung", "Wird gegenüber einem Nutzer außerhalb des Verhältnisses des einzelnen Wohnungseigentümers zu seiner Gemeinschaft abgerechnet?", "HeizkostenV:12"),
      choice("Verstoß in der konkreten Abrechnung", "Welchen einzelnen Kürzungstatbestand prüfst du?",
        rate("Verbrauchsabhängige Abrechnung fehlt · 15 Prozent", 15,
          fact("Gesetzlich vorgeschriebene Verbrauchsabrechnung unterblieben", "Wurden Wärme- oder Warmwasserkosten entgegen der Verordnung verbrauchsunabhängig verteilt? Eine zulässige Ersatzverteilung nach § 9a genügt für einen Verstoß nicht.", "HeizkostenV:9a",
            bgh("2016-01-20", "VIII ZR 329/14", rii("KORE302802016"), "Leitsätze 1 und 2", "Im entschiedenen Fall war trotz fehlerhafter Vorerfassung grundsätzlich der ermittelte Verbrauch zugrunde zu legen. Die Kürzung berechnet sich aus dem für den Nutzer ausgewiesenen Anteil an den Gesamtkosten."))),
        rate("Vorgeschriebene Fernablesbarkeit fehlt · 3 Prozent", 3,
          fact("Ausstattungspflicht verletzt", "Ist nach § 5 Abs. 2 oder 3 für die betroffenen Geräte schon Fernablesbarkeit vorgeschrieben und fehlt die Ausstattung ohne anwendbare Ausnahme?", "HeizkostenV:5")),
        rate("Abrechnungs- oder Verbrauchsinformation fehlt · 3 Prozent", 3,
          fact("Information fällig", "Hat der Eigentümer für diesen Abrechnungsfall vorgeschriebene Informationen nach § 6a nicht oder nicht vollständig mitgeteilt?", "HeizkostenV:6a")),
        no("Keiner dieser Verstöße", "Für die ausgewählte Abrechnung greift kein Kürzungsrecht aus § 12 Abs. 1 Sätze 1 bis 3 HeizkostenV."))]);
  const squeeze = bgh("2004-01-28", "VIII ZR 190/03", "https://lexetius.com/2004,718", "Leitsatz und Gründe II 2",
    "Die Mangellage muss im Einzelfall ursächlich für den Abschluss des konkreten, ungünstigen Mietvertrags gewesen sein.");
  add(rent, "WiStG", "5", "Mietpreisüberhöhung", "§ 5 WiStG", false,
    "Das Fordern, Sichversprechenlassen oder Annehmen des Entgelts könnte eine Ordnungswidrigkeit nach § 5 WiStG sein.",
    "Die ausgewählten Umstände erfüllen den Tatbestand der Mietpreisüberhöhung nach § 5 WiStG. Eine Geldbuße ist bis zu 50.000 Euro möglich.",
    [fact("Wohnraum oder Nebenleistung", "Hat die Person für die Vermietung von Räumen zum Wohnen oder damit verbundene Nebenleistungen ein Entgelt gefordert, sich versprechen lassen oder angenommen?", "WiStG:5"),
      fact("Überschreitung um mehr als 20 Prozent", "Übersteigt das Entgelt die in der Gemeinde oder vergleichbaren Gemeinden üblichen Entgelte vergleichbarer Räume bzw. Nebenleistungen um mehr als 20 Prozent? Vergleichszeitraum sind die letzten sechs Jahre, ohne bloße Betriebskostenerhöhungen.", "WiStG:5"),
      fact("Ausnutzung eines geringen Angebots", "War das geringe Angebot vergleichbaren Wohnraums im konkreten Fall für das Entgelt ursächlich? Welche zumutbaren Ausweichmöglichkeiten und Suchbemühungen gab es?", "WiStG:5", squeeze),
      fact("Aufwendungsdeckung", "Liegt das Entgelt über den zur Deckung laufender Aufwendungen nötigen Beträgen oder steht es trotz erforderlicher Aufwendungsdeckung in auffälligem Missverhältnis zur Leistung?", "WiStG:5"),
      fact("Vorsätzlich oder leichtfertig", "Hat die betroffene Person hinsichtlich der maßgeblichen Tatumstände vorsätzlich oder leichtfertig gehandelt?", "WiStG:5")]);
  add(rent, "WoFlV", "4", "Anrechenbare Wohnfläche", "§§ 1–5 WoFlV", false,
    "Für einen Teil der gemessenen Grundfläche einer Wohnung könnte ein bestimmter Anrechnungsanteil gelten.",
    "Für die bezeichnete Teilfläche gilt der ausgewählte Anteil.",
    [{ ...fact("Berechnung nach der WoFlV", "Gilt die WoFlV nach § 1, aufgrund einer Vereinbarung oder nach Auslegung des Mietvertrags? Bei bestehenden Berechnungen ist die Überleitung in § 5 zu prüfen.", "WoFlV:1",
        bgh("2019-04-17", "VIII ZR 33/18", rii("KORE301042019"), "Leitsätze 2 und 3",
          "Auch bei frei finanziertem Wohnraum sind grundsätzlich die beim Vertragsschluss für preisgebundenen Wohnraum geltenden Bestimmungen heranzuziehen. Eine abweichende Vereinbarung oder örtliche Verkehrssitte ist zu prüfen.")), premise: true },
      fact("Grundfläche ermittelt", "Ist die einzelne Grundfläche nach § 3 WoFlV ausgemessen oder aus geeigneten Bauzeichnungen bestimmt?", "WoFlV:3"),
      choice("Art der Teilfläche", "Welcher räumliche Teil liegt vor?",
        yes("Zubehör-, Geschäfts- oder baurechtlich ungeeigneter Raum nach § 2 Abs. 3", "Diese Grundfläche wird nicht zur Wohnfläche gerechnet."),
        yes("Zugehöriger Raumteil unter 1 m lichter Höhe", "Die Fläche bleibt außer Ansatz."),
        yes("Zugehöriger Raumteil ab 1 m und unter 2 m lichter Höhe", "Die Grundfläche wird zur Hälfte angerechnet."),
        yes("Zugehöriger regulärer Raumteil ab 2 m lichter Höhe", "Die Grundfläche wird vollständig angerechnet."),
        yes("Unbeheizbarer Wintergarten, Schwimmbad oder ähnlicher geschlossener Raum", "Die zugehörige Grundfläche wird zur Hälfte angerechnet."),
        yes("Zugehöriger Balkon, Loggia, Dachgarten oder Terrasse", "Die Fläche wird in der Regel zu einem Viertel, höchstens zur Hälfte angerechnet."))]);
  const wear = bgh("2020-06-17", "VIII ZR 81/19", rii("KORE301562020"), "Leitsatz 2",
    "Auch bei einem noch funktionstüchtigen Bauteil kann der erhebliche Verbrauch seiner üblichen Lebensdauer einen anteiligen Erhaltungsabzug erfordern.");
  const maxRent = () => fact("Kappungsgrenzen", "Bleibt die monatliche Erhöhung innerhalb von sechs Jahren bei höchstens 3 Euro je Quadratmeter, bei einer Ausgangsmiete unter 7 Euro höchstens 2 Euro? Für einen Heizungseinbau nach § 559 Abs. 3a Satz 3 gilt daneben eine Grenze von 0,50 Euro je Quadratmeter in sechs Jahren.", "BGB:559");
  const hardship = () => fact("Wirtschaftliche Härte", "Ist der Betrag auch nach § 559 Abs. 4 und 5 umlagefähig? Zu prüfen sind rechtzeitig mitgeteilte Härten, künftige Betriebskosten und Vermieterinteressen sowie die gesetzlichen Ausnahmen und die Überschreitung der angekündigten Erhöhung um mehr als 10 Prozent.", "BGB:559");
  const notice = () => fact("Erklärung und Fälligkeitsmonat", "Hat der Mieter eine zugegangene, in Textform berechnete und erläuterte Erhöhungserklärung erhalten? Ist der dritte Monat nach Zugang erreicht, bei fehlender ordnungsgemäßer Ankündigung oder mehr als zehn Prozent Überschreitung der angekündigten Erhöhung einschließlich der zusätzlichen sechs Monate?", "BGB:559b");
  add(rent, "BGB", "559", "Mieterhöhung nach Modernisierung", "§§ 555b, 559–559c, 559e BGB", true,
    "Der Vermieter könnte für den geprüften Monat nach einer abgeschlossenen Modernisierung eine höhere Miete verlangen.",
    "Der Vermieter kann die erhöhte Miete in dem geprüften Umfang für den bezeichneten Monat verlangen.",
    [rentLaw(), premise("Anwendbares Recht", "Unterliegt die abgeschlossene Maßnahme der hier geprüften aktuellen Fassung? Für ältere Ankündigungen, Verträge und Erklärungen gilt das Übergangsrecht.", "EGBGB:229 § 49"),
      fact("Mietanpassung zugelassen", "Sind die Voraussetzungen einschließlich einer etwaigen Staffel- oder Indexmietvereinbarung erfüllt und steht weder ein wirksamer vertraglicher Ausschluss noch die Sperre nach § 559c Abs. 4 entgegen?", "BGB:557"),
      choice("Verfahren und Kosten", "Nach welcher Vorschrift wird die Erhöhung berechnet?",
        path("Regelverfahren nach § 559 · 8 Prozent im Jahr",
          fact("Begünstigte Modernisierung", "Ist eine Modernisierung nach § 555b Nr. 1, 3, 4, 5 oder 6 abgeschlossen oder im Fall der Nr. 4a freie Anbieterwahl ohne Umlage eines Bereitstellungsentgelts gewährleistet?", "BGB:555b"),
          fact("Erhaltungsanteil ausgeschieden", "Sind die ersparten Erhaltungskosten, gegebenenfalls durch Schätzung und unter Berücksichtigung des Abnutzungsgrades, abgezogen?", "BGB:559", wear),
          fact("Wohnungsanteil, Drittmittel und Rechenweg", "Sind die verbleibenden Kosten angemessen auf die Wohnungen verteilt, Zuschüsse und weitere Drittmittel nach § 559a berücksichtigt und jährlich höchstens acht Prozent umgelegt?", "BGB:559a"), hardship()),
        path("Vereinfachtes Verfahren nach § 559c",
          fact("Maßnahme und Kostenrahmen", "Ist die Maßnahme nach § 559 umlagefähig und liegt der Betrag vor Abzug der Pauschale im verfügbaren Rahmen von höchstens 10.000 Euro je Wohnung, vermindert um anrechenbare Kosten der letzten fünf Jahre?", "BGB:559c"),
          fact("Pauschale und Berechnung", "Sind 30 Prozent pauschal für Erhaltung abgezogen und der verbleibende Betrag nach den anwendbaren Umlage- und Drittmittelregeln berechnet? Ist der Sonderfall wirtschaftlicher Härte beim Heizungseinbau berücksichtigt?", "BGB:559c"),
          fact("Verfahrenswahl mitgeteilt", "Weist die Erhöhungserklärung das vereinfachte Verfahren aus und ist für den Fälligkeitszeitpunkt eine fehlende oder unvollständige Ankündigung berücksichtigt?", "BGB:559c")),
        path("Geförderte Heizung nach § 559e · 10 Prozent im Jahr",
          fact("Förderfähiger Heizungseinbau und Drittmittel", "Ist eine Maßnahme nach § 555b Nr. 1a durchgeführt, die dem Grunde nach öffentlich förderfähig war und für die der Vermieter Drittmittel tatsächlich in Anspruch genommen hat?", "BGB:559e"),
          fact("Abzüge und Grenze", "Sind Drittmittel abgezogen, der vorgeschriebene Erhaltungsabzug von pauschal 15 Prozent samt gesetzlicher Ausnahme beachtet und höchstens 10 Prozent jährlich umgelegt? Für diese Maßnahme beträgt die Sechsjahresgrenze 0,50 Euro je Quadratmeter monatlich.", "BGB:559e"), hardship())),
      maxRent(), notice()]);
  const decoration = bgh("2015-03-18", "VIII ZR 185/14", rii("KORE300572015"), "Leitsätze a und b",
    "Bei einer unrenoviert oder renovierungsbedürftig überlassenen Wohnung ist die formularmäßige Überwälzung laufender Schönheitsreparaturen ohne angemessenen Ausgleich unwirksam. Unerhebliche Gebrauchsspuren bleiben außer Betracht.");
  const schedule = bgh("2004-06-23", "VIII ZR 361/03", "https://www.iww.de/quellenmaterial/id/9978", "Leitsatz und Gründe II 2",
    "Ein starrer Fristenplan für die Ausführung von Schönheitsreparaturen benachteiligt den Mieter unangemessen.");
  add(rent, "BGB", "307", "Schönheitsreparaturen in Wohnraum-AGB", "§§ 305–307, 535 Abs. 1 Satz 2 BGB", false,
    "Die Verpflichtung zu laufenden Schönheitsreparaturen könnte durch die geprüfte Formularklausel wirksam auf den Mieter übertragen sein.",
    "Die geprüfte Klausel überträgt laufende Schönheitsreparaturen im vereinbarten Umfang auf den Mieter. Ob konkrete Arbeiten bereits nötig sind, hängt vom Zustand der Räume ab.",
    [rentLaw(), premise("Gestellte Formularklausel", "Handelt es sich um eine vom Vermieter gestellte Klausel über laufende Schönheitsreparaturen, die nach §§ 305 ff. kontrolliert wird?", "BGB:305"),
      fact("Klausel wurde einbezogen", "Ist die Klausel wirksam einbezogen und stehen ihr weder eine vorrangige Individualabrede noch § 305c BGB entgegen?", "BGB:305c"),
      fact("Zustand bei Übergabe oder Ausgleich", "Vermittelte die Wohnung bei Übergabe den Gesamteindruck einer renovierten Wohnung, oder erhielt der Mieter für die erkennbare Vorabnutzung einen angemessenen Ausgleich?", "BGB:307", decoration),
      fact("Bedarfsabhängige Ausführung", "Ist der Mieter nur bei tatsächlichem Renovierungsbedarf verpflichtet und kann er auch nach Ablauf eines Richtzeitraums fehlenden Bedarf einwenden?", "BGB:307", schedule),
      fact("Inhaltlich begrenzte Pflicht", "Ist die Pflicht transparent auf übliche Schönheitsreparaturen begrenzt und fehlt eine weitere unangemessene Belastung, etwa eine bedarfsunabhängige Endrenovierung?", "BGB:307")]);
  add(rent, "BGB", "557a", "Staffelmiete verlangen", "§ 535 Abs. 2, § 557a BGB", true,
    "Der Vermieter könnte ab dem vereinbarten Termin die Miete der nächsten Staffel verlangen.",
    "Die geprüfte Staffel ist ab dem vereinbarten Termin in der zulässigen Höhe geschuldet.",
    [rentLaw(), fact("Schriftliche Staffelvereinbarung", "Sind die Zeiträume und die jeweilige Miete oder Erhöhung in Geldbeträgen schriftlich vereinbart?", "BGB:557a",
        bgh("2012-02-15", "VIII ZR 197/11", rii("KORE300502012"), "Leitsatz 1", "Der BGH hielt hinreichend bestimmte frühere Staffeln trotz erst für spätere Jahre vorgesehener bloßer Prozentsätze für wirksam.")),
      fact("Mindestdauer und Termin", "Bleibt die Miete jeweils mindestens ein Jahr unverändert und ist der vereinbarte Beginn der geprüften Staffel erreicht?", "BGB:557a"),
      fact("Zulässige Höhe der Staffel", "Hält die geprüfte Staffel die auf sie anwendbare Mietpreisbremse ein? Für spätere Staffeln ist die erste Fälligkeit der jeweiligen Staffel maßgeblich. Eine zuvor wirksam begründete Miethöhe bleibt erhalten.", "BGB:556d")]);
  add(rent, "BGB", "557b", "Indexmiete anpassen", "§ 535 Abs. 2, § 557b BGB", true,
    "Der Vermieter könnte die nach einer Indexänderung erhöhte Wohnraummiete verlangen.",
    "Die angepasste Miete ist für den geprüften Monat in der errechneten Höhe geschuldet.",
    [rentLaw(), fact("Schriftliche Indexvereinbarung", "Knüpft eine wirksame schriftliche Vereinbarung an den deutschen Preisindex für die Lebenshaltung aller privaten Haushalte des Statistischen Bundesamtes an?", "BGB:557b"),
      fact("Zulässige Ausgangsmiete", "Legt die Berechnung eine wirksame Ausgangsmiete zugrunde? §§ 556d bis 556g BGB sind bei einer Indexmiete auf die Ausgangsmiete anzuwenden.", "BGB:556d"),
      fact("Jahresfrist", "War die Miete abgesehen von zulässigen Erhöhungen nach §§ 559 bis 560 mindestens ein Jahr unverändert?", "BGB:557b"),
      fact("Indexänderung und Erklärung", "Ist die nach der Vereinbarung richtige Indexänderung durch zugegangene Textformerklärung geltend gemacht und enthält sie sowohl die Änderung des Index als auch die neue Miete oder Erhöhung in Geld?", "BGB:557b",
        bgh("2017-11-22", "VIII ZR 291/16", rii("KORE319322017"), "Leitsatz", "Die prozentuale Veränderung der Indexdaten muss die Erklärung nicht zusätzlich angeben.")),
      fact("Fälligkeit", "Ist der übernächste Monat nach Zugang der Erklärung erreicht?", "BGB:557b")]);
  const pledge = bgh("2016-07-20", "VIII ZR 263/14", rii("KORE308752016"), "Leitsätze 1 und 2 sowie Rn. 12, 21–22",
    "Für das verpfändete Kautionssparguthaben prüft der BGH die Freigabe nach Ende der Sicherung. Bei verjährten Betriebskostennachforderungen greift § 216 Abs. 3 BGB.");
  add(rent, "BGB", "1223", "Verpfändetes Kautionssparguthaben freigeben", "Sicherungsabrede, §§ 1273, 1223 Abs. 1 BGB", true,
    "Der Mieter könnte die Freigabe seines verpfändeten Sparguthabens und die Rückgabe des hinterlegten Sparbuchs verlangen.",
    "Der Vermieter hat die Sicherheit im geprüften Umfang freizugeben und ein bei ihm hinterlegtes Sparbuch bei vollständiger Freigabe herauszugeben.",
    [premise("Sparguthaben verpfändet", "Hat der Mieter sein eigenes Sparguthaben als Mietsicherheit zugunsten des Vermieters verpfändet?", "BGB:1273"),
      fact("Mietende und Überlegungsfrist", "Ist das Mietverhältnis beendet und die nach den Umständen angemessene Prüfungsfrist verstrichen?", "BGB:1223", pledge),
      fact("Kein Sicherungsbedarf mehr", "Stehen dem Vermieter keine gesicherten Forderungen mehr zu, wegen derer er das Pfand noch verwerten darf? Bereits verjährte Betriebskostennachforderungen berechtigen ihn nach § 216 Abs. 3 BGB nicht zur Befriedigung aus dem Pfand.", "BGB:216", pledge)]);
  window.GRUNDLAGEN_BAURECHT = [
    { label: "Bauträger und Erwerber", items: build },
    { label: "Architekten- und Ingenieurleistungen", items: architect },
  ];
  (window.GRUNDLAGEN_BGB ||= []).push({ label: "Wohnraummiete · Kosten, Reparaturen und Mietanpassung", items: rent });
})();
