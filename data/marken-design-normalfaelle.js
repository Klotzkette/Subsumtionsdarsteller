// Nationale Kennzeichen und eingetragene deutsche Designs.
(() => {
  "use strict";
  const paths = (window.KLICK_PFADE ||= {});
  const catalogue = (window.GRUNDLAGEN_MARKENDESIGN = []);
  function group(label) {
    const items = [];
    catalogue.push({ label, items });
    return items;
  }
  const infringement = group("Marken und geschäftliche Bezeichnungen");
  const registration = group("Markenregister und Benutzung");
  const limits = group("Schranken des Kennzeichenrechts");
  const designs = group("Eingetragene Designs");
  function add(items, law, id, title, basis, claim, obersatz, conclusion, checks) {
    const book = (paths[law] ||= {});
    (book[id] ||= []).push({
      title, obersatz, conclusion, checks, relationsprofil: claim ? "zivil" : "materiell", ergaenzung: true,
    });
    items.push({ law, id, label: title, path: title, basis, claim });
  }
  const fact = (label, question, ref, rechtsprechung) => ({
    label, question, ref, ...(rechtsprechung ? { rechtsprechung } : {}),
  });
  const premise = (label, question, ref) => ({ ...fact(label, question, ref), premise: true });
  const choose = (label, question, ...branches) => ({ label, question, branches });
  const way = (label, ...checks) => ({ label, checks });
  const any = (label, ...children) => ({ label, any: children });
  function bgh(datum, az, doc, fundstelle, aussage) {
    return { gericht: "BGH", datum, az, fundstelle, aussage,
      url: "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=" + doc + "&psml=bsjrsprod.psml&doc.part=L" };
  }
  const cases = {
    identisch: bgh("2019-03-07", "I ZR 195/17", "KORE312602019", "Rn. 24–25",
      "Bei Doppelidentität muss die Benutzung eine Funktion der Marke beeinträchtigen können. Dazu gehört insbesondere der Hinweis auf die betriebliche Herkunft."),
    verwechslung: bgh("2020-07-09", "I ZB 80/19", "KORE303932020", "Rn. 19",
      "Zeichenähnlichkeit, Waren- oder Dienstleistungsähnlichkeit und Kennzeichnungskraft der älteren Marke sind in ihrer Wechselwirkung zu beurteilen."),
    bekannt: bgh("2023-01-12", "I ZR 86/22", "KORE310722023", "Rn. 18–20, 29",
      "Ein gedanklicher Bezug zur bekannten Marke genügt für die Verknüpfung. Ob die Benutzung unlauter ausnutzt oder beeinträchtigt, verlangt eine gesonderte Würdigung."),
    branche: bgh("2011-01-20", "I ZR 10/09", "KORE311452011", "Rn. 22–24",
      "Für die Branchennähe zählen die typischen Produkte und Arbeitsgebiete sowie Berührungspunkte auf den Märkten. Ob jegliche Branchennähe fehlt, ist unabhängig von der Kennzeichnungskraft zu bestimmen."),
    werktitel: bgh("2016-01-28", "I ZR 202/14", "KORE308492016", "Rn. 18–23, 39",
      "Für die Unterscheidungskraft eines Werktitels kommt es auf das Verkehrsverständnis und die Bezeichnungsgewohnheiten der Werkart an. Fehlt sie, kommt Verkehrsgeltung in Betracht."),
    herkunft: bgh("2016-05-31", "I ZB 39/15", "KORE308472016", "Rn. 9–10",
      "Unterscheidungskraft ist gesondert für die beanspruchten Waren oder Dienstleistungen aus Sicht des angesprochenen Publikums zu beurteilen."),
    beschreibung: bgh("2021-05-27", "I ZB 21/20", "KORE302292021", "Rn. 13–14",
      "Eine beschreibende Angabe soll für andere Wirtschaftsteilnehmer frei verwendbar sein. Entscheidend ist das Verständnis der Abnehmer oder Interessenten."),
    benutzung: bgh("2021-01-14", "I ZR 40/20", "KORE300902021", "Rn. 18–20",
      "Im Verfallsprozess trägt der Markeninhaber grundsätzlich die Darlegungs- und Beweislast für die ernsthafte Benutzung. Der Normalfall fragt die Tatsachen zur Nutzung ab."),
    absatz: bgh("2012-12-05", "I ZR 135/11", "KORE311022013", "Rn. 37–39",
      "Ernsthaft ist eine herkunftshinweisende Benutzung, die einen Absatzmarkt für die geschützten Waren oder Leistungen erschließen oder sichern soll. Eine rein symbolische Benutzung zur Rechtswahrung genügt nicht."),
    einrede: bgh("2024-05-02", "I ZR 23/23", "KORE310742024", "Rn. 14",
      "Im Verletzungsprozess muss der Kläger auf die Einrede für die anspruchstragenden Waren oder Dienstleistungen die Benutzung nachweisen oder berechtigte Gründe für die Nichtbenutzung dartun."),
    redlich: bgh("2011-04-14", "I ZR 33/10", "KORE311702011", "Rn. 20–24",
      "Beim Hinweis einer Werkstatt auf die Bestimmung ihrer Leistungen sind die Erforderlichkeit des Markenhinweises und die Wahrung der berechtigten Interessen des Inhabers gesondert zu prüfen."),
    erschoepfung: bgh("2011-02-03", "I ZR 26/10", "KORE311502011", "Rn. 13–14",
      "Inverkehrbringen setzt die Übertragung der Verfügungsgewalt über die gekennzeichnete Ware im Europäischen Wirtschaftsraum voraus."),
    auskunft: bgh("2022-07-14", "I ZR 121/21", "KORE302212022", "Rn. 43–44",
      "§ 19 Abs. 3 MarkenG legt den Umfang der nach Absatz 1 geschuldeten Angaben abschließend fest."),
    neuheit: bgh("2016-01-28", "I ZR 40/14", "KORE303982016", "Rn. 21",
      "Für die Neuheitsprüfung wird die Gestaltung jeweils einzeln mit einer vorbekannten Gestaltung verglichen."),
    designvergleich: bgh("2016-01-28", "I ZR 40/14", "KORE303982016", "Rn. 29–31",
      "Der Gesamteindruck beider Gestaltungen ist zu vergleichen. Bei der Bestimmung des Schutzumfangs zählt insbesondere der Gestaltungsspielraum des Entwerfers."),
    darstellung: bgh("2022-03-24", "I ZR 16/21", "KORE317032022", "Rn. 15–17",
      "Bei Unterschieden zwischen den Abbildungen ist zunächst durch Auslegung zu klären, ob sich ein gemeinsamer Schutzgegenstand bestimmen lässt."),
    vorbenutzung: bgh("2017-06-29", "I ZR 9/16", "KORE319152017", "Rn. 30–31, 33–39",
      "Auch Vorbereitungshandlungen müssen im Inland getroffen worden sein. Eine im Ausland getroffene Vorbereitung allein genügt für das deutsche Vorbenutzungsrecht nicht."),
  };

  function collision(registry) {
    const ref = registry ? "MarkenG:9" : "MarkenG:14";
    return choose("Kollision der Zeichen", "Auf welchen Tatbestand wird der Schutz gestützt?",
      way("Doppelidentität",
        fact("Zeichen identisch", "Sind die Zeichen identisch oder bestehen nur so geringfügige Unterschiede, dass sie einem Durchschnittsverbraucher entgehen können?", ref),
        fact("Waren oder Dienstleistungen identisch", "Betreffen beide Zeichen dieselben Waren oder Dienstleistungen?", ref),
        ...(registry ? [] : [fact("Markenfunktion betroffen", "Kann diese Verwendung eine Funktion der älteren Marke beeinträchtigen, etwa die Herkunft, Qualität, Werbung, Kommunikation oder Investition?", ref, cases.identisch)])),
      way("Verwechslungsgefahr",
        fact("Zeichen identisch oder ähnlich", "Stimmen die Zeichen überein oder sind sie nach Bild, Klang oder Bedeutung ähnlich?", ref),
        fact("Waren oder Leistungen identisch oder ähnlich", "Sind die konkreten Waren oder Dienstleistungen identisch oder ähnlich? Die Einteilung in Nizza-Klassen entscheidet dies nicht.", ref),
        fact("Verwechslungsgefahr beim Publikum", "Kann das Publikum bei Würdigung von Zeichenabstand, Produktnähe und Kennzeichnungskraft irrtümlich eine gemeinsame oder wirtschaftlich verbundene betriebliche Herkunft annehmen?", ref, cases.verwechslung)),
      way("Im Inland bekannte Marke",
        fact("Bekanntheit im Inland", "Ist die ältere Marke im Inland bei einem bedeutenden Teil des für ihre Waren oder Dienstleistungen maßgeblichen Publikums bekannt?", ref),
        fact("Ähnlichkeit und gedankliche Verknüpfung", "Ist das andere Zeichen identisch oder ähnlich und stellt das Publikum einen gedanklichen Bezug zur bekannten Marke her?", ref, cases.bekannt),
        fact("Ausnutzung oder Beeinträchtigung", registry
          ? "Würde die Benutzung des jüngeren Zeichens Unterscheidungskraft oder Wertschätzung der bekannten Marke ohne rechtfertigenden Grund in unlauterer Weise ausnutzen oder beeinträchtigen?"
          : "Nutzt die konkrete Verwendung Unterscheidungskraft oder Wertschätzung der bekannten Marke ohne rechtfertigenden Grund in unlauterer Weise aus oder beeinträchtigt sie diese in solcher Weise?", ref)));
  }
  const markUse = (future) => [
    fact("Inhaber eines geschützten Markenrechts", "Steht dem Anspruchsteller für die maßgeblichen Waren oder Dienstleistungen in Deutschland ein prioritätsälteres, wirksames Markenrecht nach § 4 zu?", "MarkenG:4"),
    fact("Benutzung im geschäftlichen Verkehr", future
      ? "Benutzt der Dritte das Zeichen im Inland für Waren oder Dienstleistungen im geschäftlichen Verkehr ohne Zustimmung oder droht genau eine solche Verwendung konkret?"
      : "Hat der Dritte das Zeichen im Inland für Waren oder Dienstleistungen im geschäftlichen Verkehr ohne Zustimmung benutzt?", "MarkenG:14"),
    collision(false),
    fact("Durchsetzbares Markenrecht", "Tragen Priorität und gegebenenfalls Benutzungsnachweis die Rechtsverfolgung, ohne dass Duldung, Bestandskraft einer jüngeren Marke, zulässige Benutzung oder Erschöpfung entgegenstehen? §§ 21–25 regeln diese Grenzen.", "MarkenG:25"),
  ];
  const danger = (ref) => any("Gefahr weiterer oder erstmaliger Verletzung",
    fact("Wiederholungsgefahr", "Hat der Dritte bereits verletzt und besteht die Gefahr einer Wiederholung fort?", ref),
    fact("Erstbegehungsgefahr", "Droht eine erstmalige Verletzung konkret?", ref));
  const fault = (ref) => fact("Vorsatz oder Fahrlässigkeit", "Hat der Verletzer vorsätzlich oder fahrlässig gehandelt?", ref);
  const damage = (ref) => fact("Schaden", "Ist durch die Verletzung ein ersatzfähiger Schaden entstanden? Für die Berechnung kommen konkreter Schaden, Verletzergewinn oder angemessene Lizenzvergütung in Betracht.", ref);
  add(infringement, "MarkenG", "14", "Markenverletzung unterbinden", "§ 14 Abs. 2, 5 MarkenG", true,
    "Der Markeninhaber könnte vom unmittelbar handelnden Dritten Unterlassung der konkreten Zeichenbenutzung verlangen.",
    "Der Markeninhaber kann vom Dritten Unterlassung der geprüften Benutzung verlangen.", [...markUse(true), danger("MarkenG:14")]);
  add(infringement, "MarkenG", "14", "Schadensersatz wegen Markenverletzung", "§ 14 Abs. 2, 6 MarkenG", true,
    "Der Markeninhaber könnte Ersatz für den Schaden aus einer bereits begangenen Zeichenverletzung verlangen.",
    "Der unmittelbar handelnde Verletzer schuldet Ersatz des durch die Markenverletzung entstandenen Schadens.", [...markUse(false), fault("MarkenG:14"), damage("MarkenG:14")]);

  function commercialSign() {
    return choose("Geschäftliche Bezeichnung", "Welches Kennzeichen ist betroffen?",
      way("Unternehmenskennzeichen",
        fact("Kennzeichen des Betriebs", "Wird das Zeichen im geschäftlichen Verkehr zur Unterscheidung des Unternehmens als Name, Firma oder besondere Geschäftsbezeichnung genutzt? Bei Geschäftsabzeichen oder ähnlichen Zeichen ist ihre Geltung als Kennzeichen in den beteiligten Verkehrskreisen erforderlich.", "MarkenG:5"),
        fact("Kennzeichnungskraft", "Ist die Bezeichnung für diesen Betrieb unterscheidungskräftig oder hat sie die erforderliche Verkehrsgeltung erlangt?", "MarkenG:5")),
      way("Werktitel",
        fact("Bezeichnung eines Werkes", "Wird ein unterscheidbares Druck-, Film-, Ton-, Bühnenwerk oder vergleichbares Werk mit diesem Namen oder Titel bezeichnet?", "MarkenG:5"),
        fact("Titel unterscheidet das Werk", "Hat der benutzte Titel ausreichende Unterscheidungskraft für diese Werkart oder hat er Verkehrsgeltung erlangt?", "MarkenG:5", cases.werktitel)));
  }
  add(infringement, "MarkenG", "5", "Unternehmenskennzeichen oder Werktitel einordnen", "§ 5 MarkenG", false,
    "Die verwendete Bezeichnung könnte als Unternehmenskennzeichen oder Werktitel geschützt sein.",
    "Die Bezeichnung genießt für den geprüften Tätigkeits- oder Werkbereich Kennzeichenschutz.", [commercialSign()]);
  function misuse(future) {
    return [commercialSign(),
      fact("Älterer Schutz im betroffenen Gebiet", "Gehört dem Anspruchsteller die prioritätsältere Bezeichnung und wirkt ihr Schutz im Gebiet der angegriffenen Nutzung?", "MarkenG:6"),
      fact("Benutzung durch einen Dritten", future ? "Benutzt der Dritte die Bezeichnung oder ein ähnliches Zeichen im geschäftlichen Verkehr unbefugt oder droht diese Benutzung konkret?" : "Hat der Dritte die Bezeichnung oder ein ähnliches Zeichen im geschäftlichen Verkehr unbefugt benutzt?", "MarkenG:15"),
      choose("Art des Eingriffs", "Welcher Verletzungstatbestand liegt vor?",
        way("Verwechslungsgefahr", fact("Verwechslung im geschützten Tätigkeits- oder Werkbereich", "Eignet sich die Benutzung bei Berücksichtigung von Kennzeichnungskraft, Zeichenähnlichkeit und Nähe der Tätigkeitsbereiche oder Werke dazu, Verwechslungen hervorzurufen?", "MarkenG:15", cases.branche)),
        way("Bekannte geschäftliche Bezeichnung ohne Verwechslungsgefahr",
          fact("Bekanntheit und Bezug", "Ist die Bezeichnung im Inland bekannt und stellt das Publikum einen Bezug zu ihr her?", "MarkenG:15"),
          fact("Unlautere Ausnutzung oder Beeinträchtigung", "Wird ihre Unterscheidungskraft oder Wertschätzung ohne rechtfertigenden Grund in unlauterer Weise ausgenutzt oder beeinträchtigt?", "MarkenG:15"))),
      fact("Keine entgegenstehende Befugnis", "Besteht das Verbietungsrecht auch nach Prüfung der §§ 21–24, insbesondere der Befugnis zur Namensnutzung und einer etwaigen Duldung?", "MarkenG:23")];
  }
  add(infringement, "MarkenG", "15", "Verletzung einer geschäftlichen Bezeichnung unterbinden", "§§ 5, 15 Abs. 2–4 MarkenG", true,
    "Der Inhaber einer geschäftlichen Bezeichnung könnte die Unterlassung ihrer unbefugten Benutzung verlangen.",
    "Der Inhaber kann die geprüfte Zeichenbenutzung untersagen.", [...misuse(true), danger("MarkenG:15")]);
  add(infringement, "MarkenG", "15", "Schadensersatz wegen Verletzung einer geschäftlichen Bezeichnung", "§§ 5, 15 Abs. 2, 3, 5 MarkenG", true,
    "Der Inhaber könnte Ersatz des durch die Verletzung des Unternehmenskennzeichens oder Werktitels entstandenen Schadens verlangen.",
    "Der unmittelbar handelnde Verletzer schuldet Ersatz des aus der Verletzung entstandenen Schadens.", [...misuse(false), fault("MarkenG:15"), damage("MarkenG:15")]);
  add(infringement, "MarkenG", "19", "Herkunft und Vertriebsweg erfahren", "§ 19 Abs. 1–4 MarkenG", true,
    "Der Kennzeicheninhaber könnte vom Verletzer oder einem gewerblich beteiligten Dritten unverzüglich Auskunft verlangen.",
    "Der Anspruchsgegner muss unverzüglich die geprüften Angaben über Herkunft und Vertriebsweg mitteilen.", [
      fact("Kennzeichenverletzung", "Ist der Anspruchsteller Inhaber der verletzten Marke oder geschäftlichen Bezeichnung und liegt eine Verletzung nach § 14, § 15 oder § 17 vor?", "MarkenG:19"),
      choose("Anspruchsgegner", "Wer soll die Auskunft erteilen?",
        way("Verletzer", fact("Eigene Verletzung", "Hat der Auskunftspflichtige die Kennzeichenverletzung begangen?", "MarkenG:19")),
        way("Gewerblich beteiligter Dritter",
          fact("Offensichtlichkeit oder Klage", "Ist die Rechtsverletzung offensichtlich oder hat der Inhaber bereits Klage gegen den Verletzer erhoben?", "MarkenG:19"),
          fact("Gewerbliche Beteiligung", "Hatte der Dritte in gewerblichem Ausmaß Verletzungsware in Besitz, nahm er verletzende Dienstleistungen in Anspruch, leistete er einen hierfür genutzten Dienst oder wurde er von einer solchen Person als Beteiligter an Herstellung, Erzeugung, Vertrieb oder Dienstleistung benannt?", "MarkenG:19"),
          fact("Kein Zeugnisverweigerungsrecht", "Besteht für den Dritten im Prozess gegen den Verletzer kein einschlägiges Zeugnisverweigerungsrecht nach §§ 383–385 ZPO?", "ZPO:383"))),
      fact("Umfang der Auskunft", "Geht es um die Namen und Anschriften der in Absatz 3 genannten Beteiligten, um Mengen oder um die für die betreffenden Waren oder Dienstleistungen bezahlten Preise?", "MarkenG:19", cases.auskunft),
      fact("Durchsetzbares Recht", "Ist der Auskunftsanspruch aus dem verletzten Recht durchsetzbar, insbesondere bei einer eingetragenen Marke nach Prüfung der Benutzung gemäß § 25?", "MarkenG:25"),
      fact("Verhältnismäßigkeit", "Ist die Inanspruchnahme im Einzelfall verhältnismäßig und liegt bei notwendiger Nutzung von Verkehrsdaten die vorherige gerichtliche Anordnung vor?", "MarkenG:19"),
    ]);

  const ordinaryBars = () => choose("Fehlende Unterscheidung oder beschreibende Angabe", "Welches Hindernis nach § 8 Abs. 2 Nr. 1 bis 3 liegt für die geprüften Waren oder Dienstleistungen vor?",
    way("Fehlende Unterscheidungskraft", fact("Kein betrieblicher Herkunftshinweis", "Fehlt dem Zeichen aus Sicht der angesprochenen Verkehrskreise jegliche Eignung, diese Waren oder Dienstleistungen einem bestimmten Unternehmen zuzuordnen?", "MarkenG:8", cases.herkunft)),
    way("Beschreibende Angabe", fact("Ausschließlich beschreibend", "Besteht die Marke ausschließlich aus Angaben, die zur Bezeichnung von Merkmalen der beanspruchten Waren oder Dienstleistungen dienen können?", "MarkenG:8", cases.beschreibung)),
    way("Übliche Bezeichnung", fact("Verkehrsüblichkeit", "Besteht die Marke ausschließlich aus Zeichen oder Angaben, die für diese Waren oder Dienstleistungen im allgemeinen Sprachgebrauch oder in redlichen und ständigen Verkehrsgepflogenheiten üblich geworden sind?", "MarkenG:8")));
  const otherBars = () => choose("Weiteres absolutes Hindernis", "Welche Regelung greift für das Zeichen?",
    way("Täuschung, öffentliche Ordnung oder gute Sitten", fact("§ 8 Abs. 2 Nr. 4 oder 5", "Ist die Marke zur Täuschung des Publikums geeignet oder verstößt sie gegen die öffentliche Ordnung oder die guten Sitten?", "MarkenG:8")),
    way("Hoheits-, Prüf- oder Organisationszeichen", fact("§ 8 Abs. 2 Nr. 6–8, Abs. 4", "Enthält die Marke ein geschütztes Zeichen oder seine Nachahmung und greift keine der in Absatz 4 genannten Befugnisse oder Ausnahmen?", "MarkenG:8")),
    way("Besondere Herkunfts-, Wein-, Spezialitäten- oder Sortenbezeichnung", fact("§ 8 Abs. 2 Nr. 9–12", "Ist eine einschlägige unionsrechtliche, völkerrechtliche oder nationale Ausschlussvorschrift nach Nr. 9 bis 11 erfüllt oder enthält die Marke eine nach Nr. 12 entgegenstehende frühere Sortenbezeichnung?", "MarkenG:8")),
    way("Sonstiges öffentliches Benutzungsverbot", fact("§ 8 Abs. 2 Nr. 13", "Kann die Benutzung ersichtlich nach einer anderen Vorschrift im öffentlichen Interesse untersagt werden?", "MarkenG:8")));
  const badFaith = () => fact("Bösgläubige Anmeldung", "Hat der Anmelder die Marke bösgläubig angemeldet?", "MarkenG:8");
  add(registration, "MarkenG", "8", "Absolutes Schutzhindernis bei der Anmeldung", "§ 8 MarkenG", false,
    "Für die beanspruchten Waren oder Dienstleistungen könnte ein absolutes Hindernis der Eintragung entgegenstehen.",
    "Das geprüfte absolute Schutzhindernis steht der Eintragung für die betroffenen Waren oder Dienstleistungen entgegen.", [
      choose("Hindernis der Eintragung", "Welcher Einwand ist zu prüfen?",
        way("Schutzgegenstand unklar", fact("Registerdarstellung", "Ist das nach § 3 schutzfähige Zeichen im Register nicht so darstellbar, dass Behörden und Publikum den Schutzgegenstand klar und eindeutig bestimmen können?", "MarkenG:8")),
        way("§ 8 Abs. 2 Nr. 1–3", ordinaryBars(), fact("Keine Verkehrsdurchsetzung", "Fehlt bis zur Entscheidung über die Eintragung eine Durchsetzung des Zeichens infolge Benutzung in den beteiligten Verkehrskreisen für diese Waren oder Dienstleistungen?", "MarkenG:8")),
        way("§ 8 Abs. 2 Nr. 4–13", otherBars()),
        way("Bösgläubigkeit", badFaith())),
    ]);
  const seniorRegister = () => fact("Ältere Registermarke", "Besteht eine wirksame eingetragene Marke mit älterem Zeitrang? Eine frühere Anmeldung begründet das Hindernis nur, wenn sie zur Eintragung führt.", "MarkenG:9");
  add(registration, "MarkenG", "9", "Relative Schutzhindernisse einer jüngeren Marke", "§ 9 MarkenG", false,
    "Eine ältere Registermarke könnte der jüngeren Marke für bestimmte Waren oder Dienstleistungen entgegenstehen.",
    "Die ältere Marke begründet im geprüften Umfang ein relatives Schutzhindernis. Widerspruch oder Nichtigkeit haben zusätzliche Verfahrensvoraussetzungen.", [seniorRegister(), collision(true)]);
  add(registration, "MarkenG", "50", "Nichtigkeit wegen absoluter Schutzhindernisse beantragen", "§ 50 Abs. 1, 2, 4 MarkenG", false,
    "Eine eingetragene Marke könnte auf Antrag wegen eines absoluten Hindernisses ganz oder teilweise für nichtig zu erklären sein.",
    "Die Eintragung ist auf Antrag im betroffenen Waren- oder Dienstleistungsumfang für nichtig zu erklären und zu löschen.", [
      premise("Antrag gegen eine Registermarke", "Geht es um einen zulässigen Antrag gegen die bereits eingetragene deutsche Marke?", "MarkenG:53"),
      choose("Hindernis bei der Eintragung", "Warum wurde die Marke entgegen §§ 3, 7 oder 8 eingetragen?",
        way("Fehlende Unterscheidungskraft, beschreibende oder übliche Angaben", ordinaryBars(),
          fact("Beide Zeitpunkte und Verkehrsdurchsetzung", "Lag das Schutzhindernis bereits zum maßgeblichen Anmeldezeitpunkt vor, bestand es bei der Eintragung und besteht es noch bei der Entscheidung? Fehlte bis zum Nichtigkeitsantrag eine Verkehrsdurchsetzung durch Benutzung?", "MarkenG:50", cases.herkunft),
          fact("Zehnjahresfrist", "Wurde der Löschungsantrag innerhalb von zehn Jahren seit dem Tag der Eintragung gestellt?", "MarkenG:50")),
        way("Fehlende Markenfähigkeit oder fehlende Inhaberfähigkeit", fact("§ 3 oder § 7", "Erfolgte die Eintragung entgegen § 3 oder § 7 und besteht das Hindernis auch bei der Entscheidung über den Antrag?", "MarkenG:50")),
        way("Fehlende klare Registerdarstellung", fact("§ 8 Abs. 1", "War das Zeichen entgegen § 8 Abs. 1 eingetragen worden, weil sein Schutzgegenstand im Register nicht klar und eindeutig bestimmbar war?", "MarkenG:8")),
        way("§ 8 Abs. 2 Nr. 4–13", otherBars(), fact("Fortbestand", "Bestand das geltend gemachte Hindernis schon bei der Eintragung und besteht es bei der Entscheidung noch?", "MarkenG:50")),
        way("Bösgläubige Anmeldung", badFaith())),
    ]);
  add(registration, "MarkenG", "51", "Nichtigkeit wegen einer älteren Registermarke", "§§ 9, 51 MarkenG", false,
    "Die jüngere Registermarke könnte auf Antrag oder Klage des Berechtigten wegen der älteren Registermarke für nichtig zu erklären sein.",
    "Die jüngere Eintragung ist für die betroffenen Waren oder Dienstleistungen für nichtig zu erklären und zu löschen.", [
      premise("Antrag oder Klage", "Verfolgt der Berechtigte die Nichtigkeit wegen einer älteren eingetragenen Marke mit zulässigem Antrag nach § 53 oder Klage nach § 55?", "MarkenG:51"),
      seniorRegister(), collision(true),
      fact("Vorrang am maßgeblichen Stichtag", "War die ältere Eintragung bei Anmeldung oder Priorität der jüngeren Marke weder wegen Verfalls noch wegen eines absoluten Hindernisses löschungsreif? Sind die erforderliche Kennzeichnungskraft bei Verwechslungsgefahr oder die Bekanntheit bei Bekanntheitsschutz schon am Stichtag vorhanden?", "MarkenG:51"),
      fact("Keine Sperre durch Zustimmung oder Duldung", "Fehlt eine vor Antragstellung erteilte Zustimmung zur Eintragung und greift die fünfjährige wissentliche Duldung der Benutzung nicht ein? Die Duldung schützt eine bösgläubige jüngere Anmeldung nicht.", "MarkenG:51"),
      fact("Benutzungsnachweis bei Bestreiten", "Ist die Benutzung der älteren Marke, soweit im gewählten Verfahren bestritten und erforderlich, für die maßgeblichen Benutzungszeiträume nachgewiesen oder liegen berechtigte Gründe der Nichtbenutzung vor?", "MarkenG:53"),
    ]);

  const useFacts = () => [
    fact("Benutzung durch Inhaber oder mit Zustimmung", "Benutzt der Inhaber selbst die Marke oder stimmt er der Benutzung durch einen Dritten zu?", "MarkenG:26"),
    fact("Ernsthafte inländische Benutzung", "Erfolgt eine herkunftshinweisende Benutzung zur Erschließung oder Sicherung eines Absatzmarktes für die eingetragenen Waren oder Dienstleistungen in Deutschland? Auch das inländische Anbringen auf ausschließlich zur Ausfuhr bestimmten Waren, ihrer Aufmachung oder Verpackung zählt.", "MarkenG:26", cases.absatz),
    fact("Form der Benutzung", "Entspricht die benutzte Form der Registermarke oder lässt die Abweichung deren kennzeichnenden Charakter unverändert?", "MarkenG:26"),
  ];
  add(registration, "MarkenG", "26", "Rechtserhaltende Benutzung feststellen", "§ 26 Abs. 1–4 MarkenG", false,
    "Der tatsächliche Gebrauch könnte als rechtserhaltende Benutzung für die untersuchten Waren oder Dienstleistungen gelten.",
    "Der Gebrauch gilt für die geprüften Waren oder Dienstleistungen als rechtserhaltende Benutzung.", useFacts());
  add(limits, "MarkenG", "25", "Einrede mangelnder Benutzung im Verletzungsprozess", "§ 25 Abs. 2, § 26 MarkenG", false,
    "Der Beklagte könnte den geltend gemachten Anspruch des Markeninhabers durch die Einrede mangelnder Benutzung abwehren.",
    "Der Anspruch lässt sich im geprüften Waren- oder Dienstleistungsumfang wegen der erhobenen Nichtbenutzungseinrede nicht durchsetzen.", [
      premise("Klage aus einer eingetragenen Marke", "Geht es um eine Verletzungsklage wegen eines Anspruchs nach § 14 oder §§ 18–19c aus einer eingetragenen Marke?", "MarkenG:25"),
      fact("Einrede erhoben", "Beruft sich der Beklagte im Prozess auf mangelnde Benutzung?", "MarkenG:25", cases.einrede),
      choose("Maßgeblicher Fünfjahreszeitraum", "Wann ist die Schonfrist einschließlich eines etwaigen Widerspruchsverfahrens abgelaufen?",
        way("Bei Klageerhebung bereits abgelaufen", fact("Fünf Jahre vor Klage", "War seit mindestens fünf Jahren kein Widerspruch mehr möglich oder war das Widerspruchsverfahren so lange beendet, und fehlt für die fünf Jahre vor der Klage der Nachweis rechtserhaltender Benutzung?", "MarkenG:25")),
        way("Erst im laufenden Verfahren", fact("Fünf Jahre vor Verhandlungsschluss", "Endete der Fünfjahreszeitraum erst nach Klageerhebung und fehlt der Benutzungsnachweis für die fünf Jahre vor Schluss der mündlichen Verhandlung?", "MarkenG:25"))),
      fact("Keine berechtigten Gründe", "Fehlt auch der Nachweis berechtigter Gründe für die Nichtbenutzung?", "MarkenG:26"),
    ]);
  add(registration, "MarkenG", "49", "Verfall wegen fünfjähriger Nichtbenutzung", "§ 49 Abs. 1, 3, § 26 MarkenG", false,
    "Eine eingetragene Marke könnte für die betroffenen Waren oder Dienstleistungen wegen Nichtbenutzung für verfallen zu erklären sein.",
    "Die Marke ist auf Antrag für die betroffenen Waren oder Dienstleistungen für verfallen zu erklären und zu löschen.", [
      premise("Verfallsantrag oder Verfallsklage", "Liegt ein zulässiger Verfallsantrag oder eine zulässige Verfallsklage gegen die eingetragene Marke vor?", "MarkenG:49"),
      fact("Ununterbrochene fünf Jahre", "Fehlte nach Ablauf der Widerspruchsmöglichkeit beziehungsweise nach rechtskräftiger Beendigung oder Rücknahme des Widerspruchs für mindestens fünf Jahre ohne Unterbrechung eine rechtserhaltende Benutzung für die betroffenen Waren oder Dienstleistungen?", "MarkenG:26", cases.benutzung),
      fact("Keine berechtigten Gründe", "Fehlen berechtigte Gründe, welche die Nichtbenutzung entschuldigen?", "MarkenG:26"),
      any("Keine heilende Benutzungsaufnahme",
        fact("Keine Wiederaufnahme", "Blieb eine rechtserhaltende Benutzung auch nach Ablauf der fünf Jahre bis zum Verfallsantrag aus?", "MarkenG:49"),
        fact("Unbeachtliche Vorbereitung", "Wurde sie erst innerhalb der drei Monate vor dem maßgeblichen Antrag aufgenommen und erst vorbereitet, nachdem der Inhaber mit dem Antrag rechnen musste, weil er von seiner möglichen Stellung erfahren hatte? Bei anschließender Klage gilt die Fristenregel des § 49 Abs. 1 Satz 4.", "MarkenG:49")),
    ]);

  add(limits, "MarkenG", "23", "Erlaubte Namensnennung, Beschreibung oder Bezugnahme", "§ 23 Abs. 1, 2 MarkenG", false,
    "Die Benutzung eines geschützten Zeichens im geschäftlichen Verkehr könnte durch § 23 gedeckt sein.",
    "Der Inhaber darf die geprüfte redliche Benutzung seines Kennzeichens nach § 23 nicht untersagen.", [
      choose("Wofür wird das Zeichen benutzt?", "Welche Art der Benutzung ist gegeben?",
        way("Eigener Name oder Anschrift", fact("Natürliche Person", "Nutzt die natürliche Person ihren eigenen Namen oder ihre eigene Anschrift?", "MarkenG:23")),
        way("Nicht unterscheidungskräftiges Zeichen oder Sachangabe", fact("Nicht unterscheidungskräftig oder beschreibend verwendet", "Fehlt dem identischen oder ähnlichen Zeichen jegliche Unterscheidungskraft oder wird es als Angabe über Merkmale oder Eigenschaften der Waren oder Dienstleistungen verwendet?", "MarkenG:23")),
        way("Verweis auf Waren oder Leistungen des Inhabers", fact("Identifizierung oder Bezugnahme", "Dient die Verwendung der Identifizierung von oder dem Verweis auf Waren oder Leistungen des Inhabers, etwa als erforderlicher Hinweis auf die Bestimmung eines Zubehörs, Ersatzteils oder einer Dienstleistung?", "MarkenG:23", cases.redlich))),
      fact("Redliche Benutzung", "Entspricht die konkrete Aufmachung den anständigen Gepflogenheiten in Gewerbe oder Handel, auch im Hinblick auf eine vermeintliche geschäftliche Verbindung und die mögliche unlautere Ausnutzung des Rufs?", "MarkenG:23"),
    ]);
  add(limits, "MarkenG", "24", "Erschöpfung bei Weiterverkauf von Markenware", "§ 24 MarkenG", false,
    "Ein Händler könnte sich beim Weitervertrieb der konkreten Ware auf Erschöpfung berufen.",
    "Für die geprüften Warenstücke ist das Verbietungsrecht dem weiteren Vertrieb gegenüber erschöpft.", [
      fact("Dieselben Warenstücke", "Geht es um die konkreten Waren, die zuvor unter demselben Kennzeichen auf den Markt gelangt sind?", "MarkenG:24"),
      fact("Inverkehrbringen im EWR", "Wurden diese Waren in der EU oder einem anderen EWR-Vertragsstaat vom Inhaber oder mit seiner Zustimmung in Verkehr gebracht?", "MarkenG:24", cases.erschoepfung),
      fact("Keine berechtigten Gründe für Widerspruch", "Fehlen berechtigte Gründe, aus denen sich der Inhaber dem weiteren Vertrieb widersetzen kann, insbesondere nach einer Veränderung oder Verschlechterung der Ware?", "MarkenG:24"),
    ]);

  function materialDesign() {
    return [
      fact("Design eines Erzeugnisses", "Betrifft die Anmeldung die zwei- oder dreidimensionale Erscheinungsform eines ganzen Erzeugnisses oder eines Teils davon im Sinne von § 1 Nr. 1?", "DesignG:1"),
      fact("Neuheit", "Fehlt vor dem maßgeblichen Anmelde- oder Prioritätstag eine beachtliche Offenbarung eines identischen Designs? Unterschiede nur in unwesentlichen Einzelheiten lassen Identität bestehen. §§ 5, 6 bestimmen die öffentliche Zugänglichkeit und die zwölfmonatige Neuheitsschonfrist für bestimmte Offenbarungen.", "DesignG:2", cases.neuheit),
      fact("Eigenart", "Unterscheidet sich der Gesamteindruck beim informierten Benutzer unter Berücksichtigung der Gestaltungsfreiheit von jedem einzeln verglichenen, zuvor beachtlich offenbarten Design?", "DesignG:2"),
      fact("Bauelement eines komplexen Erzeugnisses", "Ist das betroffene Erzeugnis kein solches Bauelement oder bleibt es bei bestimmungsgemäßer Verwendung durch den Endbenutzer sichtbar und erfüllen die sichtbaren Merkmale selbst Neuheit und Eigenart?", "DesignG:4"),
    ];
  }
  add(designs, "DesignG", "2", "Neuheit und Eigenart eines Designs", "§§ 1, 2, 4–6 DesignG", false,
    "Die Gestaltung könnte die materiellen Voraussetzungen Neuheit und Eigenart für ein eingetragenes deutsches Design erfüllen.",
    "Die geprüfte Gestaltung erfüllt die Voraussetzungen der Neuheit und Eigenart. Ausschlüsse nach § 3 und die Eintragung sind gesondert zu prüfen.", materialDesign());

  function scope() {
    return [
      fact("Registerwiedergabe", "Lässt sich aus den in der Anmeldung sichtbar wiedergegebenen Merkmalen der Schutzgegenstand bestimmen? Bei mehreren Ansichten sind alle Wiedergaben auszulegen.", "DesignG:37", cases.darstellung),
      fact("Kein anderer Gesamteindruck", "Erweckt die untersuchte Gestaltung beim informierten Benutzer unter Berücksichtigung des Gestaltungsspielraums keinen anderen Gesamteindruck als das eingetragene Design?", "DesignG:38", cases.designvergleich),
    ];
  }
  add(designs, "DesignG", "38", "Schutzumfang des eingetragenen Designs vergleichen", "§§ 37, 38 Abs. 2 DesignG", false,
    "Die konkret verglichene Gestaltung könnte vom Schutzumfang des eingetragenen Designs erfasst sein.",
    "Die Vergleichsgestaltung fällt in den sachlichen Schutzumfang des eingetragenen Designs.", scope());
  add(designs, "DesignG", "41", "Vorbenutzungsrecht eines Dritten", "§ 41 DesignG", false,
    "Der Dritte könnte trotz der Eintragung ein eigenes Vorbenutzungsrecht an der unabhängig entwickelten Gestaltung besitzen.",
    "Der Vorbenutzer darf das Design selbst verwerten. Lizenzen darf er nicht vergeben. Übertragen lässt sich das Recht nur mit dem betroffenen Unternehmensteil.", [
      fact("Identisch und unabhängig entwickelt", "Ist das vorbenutzte Design identisch mit dem eingetragenen und wurde es unabhängig von diesem entwickelt?", "DesignG:41"),
      fact("Vor dem maßgeblichen Anmelde- oder Prioritätstag", "Erfolgte die Benutzung oder Vorbereitung schon vor dem für das eingetragene Design maßgeblichen Tag?", "DesignG:41"),
      fact("Gutgläubigkeit", "War der Dritte bei Benutzungsbeginn oder Vorbereitung gutgläubig?", "DesignG:41"),
      any("Inländische Benutzung oder ernsthafte Vorbereitung",
        fact("Benutzung im Inland", "Hatte der Dritte das Design in Deutschland bereits in Benutzung genommen?", "DesignG:41"),
        fact("Wirkliche und ernsthafte Anstalten im Inland", "Hatte er in Deutschland wirkliche und ernsthafte Anstalten zur Benutzung getroffen, aus denen sein ernstlicher Benutzungswille erkennbar wird?", "DesignG:41", cases.vorbenutzung)),
    ]);
  function designUse(future) {
    return [
      fact("Berechtigter und laufender Schutz", "Steht dem Anspruchsteller das Recht aus einem in Deutschland geschützten eingetragenen Design oder eine Befugnis zur Rechtsverfolgung zu? Besteht der Schutz im maßgeblichen Zeitraum unter Beachtung der Aufrechterhaltung?", "DesignG:27"),
      ...scope(),
      fact("Benutzung im Inland ohne Zustimmung", future
        ? "Benutzt der Dritte die Gestaltung ohne Zustimmung in Deutschland, etwa durch Herstellen, Anbieten, Vertreiben oder Einführen, oder droht eine solche Benutzung konkret?"
        : "Hat der Dritte die Gestaltung ohne Zustimmung in Deutschland benutzt, etwa durch Herstellen, Anbieten, Vertreiben oder Einführen?", "DesignG:38"),
      fact("Bekanntmachung oder Nachahmung", "Ist die Bekanntmachung nicht aufgeschoben oder ist die angegriffene Gestaltung während des Aufschubs das Ergebnis einer Nachahmung?", "DesignG:38"),
      fact("Keine einschlägige Nutzungsbefugnis", "Fehlen eine erlaubte Handlung nach § 40, die im maßgeblichen Zeitraum anwendbare Reparaturausnahme (§§ 40a, 73), ein Vorbenutzungsrecht (§ 41) und Erschöpfung (§ 48)?", "DesignG:40"),
    ];
  }
  add(designs, "DesignG", "42", "Designverletzung unterbinden", "§§ 38, 42 Abs. 1 DesignG", true,
    "Der Berechtigte könnte vom Dritten Unterlassung einer konkreten Benutzung des eingetragenen Designs verlangen.",
    "Der Dritte hat die geprüfte Benutzung zu unterlassen.", [...designUse(true), danger("DesignG:42")]);
  add(designs, "DesignG", "42", "Beeinträchtigung durch Designverletzung beseitigen", "§§ 38, 42 Abs. 1 DesignG", true,
    "Der Berechtigte könnte vom Verletzer verlangen, eine bestehende Beeinträchtigung seines Designrechts zu beseitigen.",
    "Der Verletzer muss die fortbestehende Beeinträchtigung im geprüften Umfang beseitigen.", [
      ...designUse(false), fact("Fortdauernde Beeinträchtigung", "Besteht noch ein durch die Benutzung geschaffener Störungszustand, den der Verletzer mit der verlangten Maßnahme beseitigen kann?", "DesignG:42"),
    ]);
  add(designs, "DesignG", "42", "Schadensersatz wegen Designverletzung", "§§ 38, 42 Abs. 2 DesignG", true,
    "Der Berechtigte könnte wegen der Verletzung des Designs einen Schadensersatzanspruch haben.",
    "Der Verletzer schuldet Ersatz des durch die Designverletzung verursachten Schadens.", [...designUse(false), fault("DesignG:42"), damage("DesignG:42")]);
  add(designs, "DesignG", "33", "Nichtigkeit des eingetragenen Designs feststellen oder erklären lassen", "§§ 33, 34 DesignG", false,
    "Ein Grund für die Feststellung oder Erklärung der Nichtigkeit des eingetragenen Designs könnte vorliegen.",
    "Die Voraussetzungen für die Nichtigkeitsfeststellung oder -erklärung liegen im geprüften Verfahren vor. Mit Unanfechtbarkeit des Beschlusses oder Rechtskraft des Urteils gelten die Schutzwirkungen als von Anfang an entfallen.", [
      premise("Verfahren um ein eingetragenes deutsches Design", "Geht es um einen zulässigen Antrag beim DPMA oder eine zulässige Widerklage im Verletzungsverfahren? Auch nach Schutzende kann Nichtigkeit festgestellt oder erklärt werden.", "DesignG:33"),
      choose("Nichtigkeitsgrund", "Welcher Grund soll festgestellt oder geltend gemacht werden?",
        way("Kein Design im Rechtssinn",
          fact("Kein bestimmbarer Designgegenstand", "Fehlt eine Erscheinungsform im Sinne des § 1 Nr. 1, etwa weil sich auch nach Auslegung der Wiedergaben kein einheitlicher Designgegenstand bestimmen lässt?", "DesignG:33", cases.darstellung)),
        way("Fehlende Neuheit oder Eigenart",
          any("§ 33 Abs. 1 Nr. 2", fact("Nicht neu", "Ist vor dem maßgeblichen Stichtag ein identisches Design beachtlich offenbart worden? Unwesentliche Unterschiede zählen noch als identisch; §§ 5 und 6 sind einzubeziehen.", "DesignG:2", cases.neuheit),
            fact("Keine Eigenart", "Erweckt mindestens eine beachtliche Vorveröffentlichung denselben Gesamteindruck beim informierten Benutzer, oder fehlt bei einem Bauelement die nach § 4 notwendige Sichtbarkeit?", "DesignG:4"))),
        way("Ausschluss vom Designschutz",
          fact("§ 3 DesignG", "Erfasst ein Designschutzausschluss das angegriffene Design in seinem für die Nichtigkeit maßgeblichen Umfang? Bei technisch bedingten und verbindungsbedingten Merkmalen sind die übrigen Merkmale und die Bausteinausnahme mitzuprüfen.", "DesignG:3"),
          fact("Befugnis bei amtlichen Zeichen", "Geht es um einen anderen Ausschlussgrund als § 3 Abs. 1 Nr. 4 oder macht bei einem amtlichen Zeichen der Betroffene bzw. die zuständige Behörde den Grund geltend?", "DesignG:34")),
        way("Kollision mit einem anderen Recht",
          fact("Inhaber des betroffenen Rechts", "Macht der Inhaber des entgegenstehenden Rechts den Grund selbst geltend?", "DesignG:34"),
          any("§ 33 Abs. 2", fact("Urheberrecht", "Stellt das eingetragene Design eine unerlaubte Benutzung des geschützten Werkes dar?", "DesignG:33"),
            fact("Älteres eingetragenes Design", "Fällt das angegriffene Design in den Schutzumfang eines eingetragenen Designs mit älterem Zeitrang, gegebenenfalls auch bei erst später erfolgter Offenbarung?", "DesignG:38", cases.designvergleich),
            fact("Älteres Zeichen", "Wird im Design ein unterscheidungskräftiges Zeichen älteren Zeitrangs benutzt, dessen Inhaber diese Verwendung untersagen kann?", "DesignG:33")))),
    ]);
})();
