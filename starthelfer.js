// Scenario choices select an examination, never establish its elements.
// Only the separately confirmed findings below may be carried into a case.
(() => {
  "use strict";

  const target = (law, id, title, findings = []) => ({
    law,
    id,
    title,
    findings,
  });
  const ask = (question, choices) => ({ question, choices });
  const fact = (text, ...labels) => ({ text, labels });
  const personalSale = [
    fact(
      "Eine Partei hat der anderen den bestimmten Kaufgegenstand zu einem bestimmten Preis verbindlich angeboten.",
      ["Angebot"],
    ),
    fact(
      "Die andere Partei hat dieses Angebot rechtzeitig und unverändert angenommen. Die Annahme ist wirksam geworden.",
      ["Annahme"],
    ),
    fact(
      "Käufer und Verkäufer haben beide persönlich ihre eigenen Erklärungen abgegeben.",
      ["Zurechnung auf der Verkäuferseite", "Eigene Erklärung"],
      ["Zurechnung auf der Käuferseite", "Eigene Erklärung"],
    ),
  ];
  const tenancy = [
    fact(
      "Die Parteien haben sich wirksam über die entgeltliche Überlassung der bestimmten Mietsache geeinigt.",
      ["Mietvertrag"],
    ),
  ];
  const transfer = target(
    "BGB",
    "812",
    "Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1",
  );
  const challenge = target("VwGO", "42", "Zulässigkeit der Anfechtungsklage");
  const permit = target("VwGO", "42", "Zulässigkeit der Verpflichtungsklage");
  const suspiciousReport = target(
    "GwG",
    "43",
    "Verdachtsmeldung an die FIU prüfen",
  );

  const familyMigration = ask(
    "Auf welche Person in Deutschland bezieht sich der Nachzug?",
    [
      [
        "Die Bezugsperson hat die deutsche Staatsangehörigkeit.",
        target("AufenthG", "28"),
      ],
      [
        "Es geht um den Ehegatten einer ausländischen Person.",
        target("AufenthG", "30"),
      ],
      [
        "Ein Kind zieht zu einem ausländischen Elternteil.",
        target("AufenthG", "32"),
      ],
      [
        "Die Familie beruft sich auf unionsrechtliche Freizügigkeit.",
        target("FreizügG/EU", "3"),
      ],
      [
        "Ein sonstiger Angehöriger wird wegen eines besonderen Pflege- oder Unterstützungsbedarfs gebraucht.",
        target("AufenthG", "36", "Familiennachzug bei außergewöhnlicher Härte"),
      ],
    ],
  );
  const stay = ask("Wodurch ist die aufenthaltsrechtliche Frage entstanden?", [
    ["Eine Person will zu Angehörigen in Deutschland ziehen.", familyMigration],
    [
      "Eine Ausbildung oder ein Arbeitsverhältnis steht an.",
      ask("Welche Berechtigung ist zu klären?", [
        [
          "Ein nationales Visum für den längeren Aufenthalt wird benötigt.",
          target("AufenthG", "6"),
        ],
        ["Ein Vollzeitstudium ist geplant.", target("AufenthG", "16b")],
        [
          "Eine betriebliche Berufsausbildung ist geplant.",
          target("AufenthG", "16a"),
        ],
        [
          "Eine Stelle mit beruflicher Fachqualifikation ist geplant.",
          target("AufenthG", "18a"),
        ],
        [
          "Eine Stelle mit akademischer Fachqualifikation ist geplant.",
          target("AufenthG", "18b"),
        ],
        [
          "Für eine hochqualifizierte Beschäftigung wird die Blaue Karte EU erwogen.",
          target("AufenthG", "18g"),
        ],
        [
          "Die Anerkennung eines Pflegeabschlusses aus einem Drittstaat ist offen.",
          target("PflBG", "40"),
        ],
        [
          "Die Anerkennung eines Pflegeabschlusses aus EU, EWR oder Schweiz ist offen.",
          target("PflBG", "41"),
        ],
      ]),
    ],
    [
      "Ein bestehender Aufenthalt soll verlängert oder auf Dauer gesichert werden.",
      ask("Welche Rechtswirkung wird gebraucht?", [
        [
          "Nach der Trennung der Eheleute ist ein eigenständiges Aufenthaltsrecht offen.",
          target("AufenthG", "31"),
        ],
        [
          "Ein Bleiberecht wegen nachhaltiger Integration wird erwogen.",
          target("AufenthG", "25b"),
        ],
        [
          "Die bisherige Aufenthaltserlaubnis soll verlängert werden.",
          target("AufenthG", "8"),
        ],
        [
          "Es ist offen, ob der bisherige Titel während des Antragsverfahrens fortgilt.",
          target("AufenthG", "81"),
        ],
        [
          "Eine Niederlassungserlaubnis wird beantragt.",
          target("AufenthG", "9"),
        ],
        [
          "Eine unionsrechtlich freizügigkeitsberechtigte Person beruft sich auf Daueraufenthalt.",
          target("FreizügG/EU", "4a"),
        ],
        ["Es geht um die Einbürgerung.", target("StAG", "10")],
      ]),
    ],
    [
      "Eine Person sucht Schutz aufgrund einer EU-Aufnahmeentscheidung.",
      target("AufenthG", "24"),
    ],
    [
      "Eine Person soll Deutschland verlassen.",
      ask("Welche Frage ist jetzt entscheidend?", [
        [
          "Ob die Ausweisung nach Abwägung der Interessen trägt.",
          target("AufenthG", "53"),
        ],
        ["Ob die Person ausreisepflichtig ist.", target("AufenthG", "50")],
        [
          "Ob die Abschiebung vorübergehend ausgesetzt werden muss.",
          target("AufenthG", "60a"),
        ],
        [
          "Ob ein festgestelltes Abschiebungsverbot eine Aufenthaltserlaubnis trägt.",
          target("AufenthG", "25"),
        ],
      ]),
    ],
  ]);
  const asylum = ask(
    "Geht es um Schutz, um einen Bescheid oder um den Lebensunterhalt?",
    [
      [
        "Eine Person möchte Schutz beantragen.",
        ask("Was ist vorab zu klären?", [
          [
            "Das anwendbare Recht hängt vom Zeitpunkt des Antrags ab.",
            target("AsylG", "87e"),
          ],
          ["Es geht um die Einreichung des Antrags.", target("AsylG", "14")],
          [
            "Es geht um die materiellen Voraussetzungen für internationalen Schutz.",
            target("AsylG", "3"),
          ],
        ]),
      ],
      [
        "Eine Entscheidung des Bundesamts liegt vor.",
        ask("Welche Entscheidung oder Frist wird geprüft?", [
          [
            "Der Asylbescheid soll mit Klage angegriffen werden.",
            target("AsylG", "74"),
          ],
          [
            "Eine Ablehnung soll im Eilverfahren geprüft werden.",
            target("AsylG", "36"),
          ],
          [
            "Es geht um die Überstellung in einen anderen zuständigen Staat.",
            target("AsylG", "34a"),
          ],
        ]),
      ],
      [
        "Eine Person benötigt Leistungen nach dem AsylbLG.",
        ask("Welche Leistung oder Vorfrage steht im Vordergrund?", [
          [
            "Die persönliche Leistungsberechtigung ist offen.",
            target("AsylbLG", "1"),
          ],
          [
            "Eine Behandlung oder Hilfe bei Schwangerschaft wird benötigt.",
            target("AsylbLG", "4"),
          ],
          [
            "Ein besonderer Bedarf im Einzelfall ist ungedeckt.",
            target("AsylbLG", "6"),
          ],
          [
            "Ein längerer Aufenthalt kann zu Analogleistungen führen.",
            target("AsylbLG", "2"),
          ],
        ]),
      ],
    ],
  );
  const care = ask(
    "An welcher Stelle der Pflegeversorgung besteht Klärungsbedarf?",
    [
      [
        "Ein Pflegegrad oder der Bescheid der gesetzlichen Pflegekasse steht zur Prüfung.",
        ask("Welche Frage soll zuerst beantwortet werden?", [
          [
            "Ob die Beeinträchtigungen Pflegebedürftigkeit im Rechtssinn begründen.",
            target("SGB XI", "14"),
          ],
          [
            "Wie das vorliegende Gutachten den Pflegegrad bestimmt.",
            target("SGB XI", "15"),
          ],
          [
            "Welche Begutachtung auf einen Antrag folgt.",
            target("SGB XI", "18"),
          ],
          [
            "Ob der Widerspruch gegen den Bescheid der Pflegekasse rechtzeitig ist.",
            target("SGG", "84", "Widerspruch gegen den Pflegekassenbescheid"),
          ],
        ]),
      ],
      [
        "Die pflegebedürftige Person wird zu Hause versorgt.",
        ask("Welche Hilfe wird gesucht?", [
          [
            "Pflegegeld bei selbst sichergestellter Pflege.",
            target("SGB XI", "37"),
          ],
          [
            "Hilfe durch einen zugelassenen Pflegedienst.",
            target("SGB XI", "36"),
          ],
          ["Pflegegeld und Sachleistung zusammen.", target("SGB XI", "38")],
          [
            "Entlastung von Angehörigen durch ein anerkanntes Angebot.",
            target("SGB XI", "45b"),
          ],
          ["Ein Pflegehilfsmittel wird benötigt.", target("SGB XI", "40")],
          [
            "Zu Hause wird ärztlich verordnete Krankenpflege benötigt.",
            target("SGB V", "37"),
          ],
        ]),
      ],
      [
        "Die Pflegeperson fällt aus oder die häusliche Pflege reicht nicht mehr.",
        ask("Welche Lösung steht im Raum?", [
          [
            "Eine andere Person soll vorübergehend einspringen.",
            target("SGB XI", "39"),
          ],
          [
            "Eine Einrichtung übernimmt vorübergehend die Pflege.",
            target("SGB XI", "42"),
          ],
          [
            "Der gemeinsame Jahresbetrag für die beiden Leistungen ist unklar.",
            target("SGB XI", "42a"),
          ],
          [
            "Die Person benötigt dauerhaft Pflege im Heim.",
            target("SGB XI", "43"),
          ],
          [
            "Der Bedarf kann mit Einkommen, Vermögen und vorrangigen Leistungen nicht vollständig gedeckt werden.",
            target("SGB XII", "61"),
          ],
        ]),
      ],
      [
        "Es geht um die Versicherung, den Antrag oder die Vorversicherungszeit.",
        ask("Welche Voraussetzung ist offen?", [
          [
            "Antrag und Versicherungszeiten in der sozialen Pflegeversicherung.",
            target("SGB XI", "33"),
          ],
          [
            "Eine private Pflegepflichtversicherung ist zu prüfen.",
            target("SGB XI", "23"),
          ],
        ]),
      ],
    ],
  );
  const scenarios = {
    civil: ask("Was ist in Ihrem Fall passiert?", [
      [
        "Ein Pflegefall betrifft Arbeit, Heimvertrag oder rechtliche Vertretung.",
        ask("Was wird konkret benötigt?", [
          [
            "Die Arbeit muss kurzfristig unterbrochen werden, um Pflege zu organisieren.",
            target("PflegeZG", "2"),
          ],
          [
            "Ein Angehöriger braucht eine längere Freistellung zur Pflege.",
            target("PflegeZG", "3"),
          ],
          [
            "Die Arbeitszeit soll für die Familienpflege reduziert werden.",
            target("FPfZG", "2"),
          ],
          [
            "Der Wohn- und Betreuungsvertrag ist einzuordnen.",
            target("WBVG", "1"),
          ],
          ["Der Heimbetreiber erhöht das Entgelt.", target("WBVG", "9")],
          [
            "Die Person benötigt Unterstützung bei rechtlichen Entscheidungen.",
            target("BGB", "1814", "Betreuung bei Pflegebedarf prüfen"),
          ],
        ]),
      ],
      [
        "Es geht um einen Kauf.",
        ask("Worüber sind sich Käufer und Verkäufer uneinig?", [
          [
            "Der Verkäufer wartet auf den Kaufpreis.",
            target("BGB", "433", "Kaufpreiszahlung · Abs. 2", personalSale),
          ],
          [
            "Der Käufer wartet auf Übergabe und Eigentum.",
            target(
              "BGB",
              "433",
              "Übergabe und Übereignung · Abs. 1",
              personalSale,
            ),
          ],
          [
            "Der gelieferte Gegenstand hat einen Fehler.",
            ask("Welche Frage ist bei dem Fehler offen?", [
              [
                "Der Käufer möchte Ersatz oder Reparatur.",
                target("BGB", "439", "Nacherfüllung beim Kauf · Abs. 1"),
              ],
              [
                "Zwei Kaufleute streiten über eine verspätete Mängelanzeige.",
                target("HGB", "377", "Genehmigungsfiktion beim Handelskauf"),
              ],
            ]),
          ],
          [
            "Jemand hat für eine andere Person bestellt.",
            ask("Was steht bei der Bestellung im Streit?", [
              [
                "Ob die Person für den anderen handeln durfte.",
                target(
                  "BGB",
                  "164",
                  "Unmittelbare Wirkung der Stellvertretung",
                ),
              ],
              [
                "Ob der andere den Vertrag nachträglich genehmigt hat.",
                target("BGB", "177"),
              ],
            ]),
          ],
        ]),
      ],
      [
        "Geld wurde abgebucht oder überwiesen.",
        ask("Wer hat den Zahlungsvorgang veranlasst?", [
          [
            "Das Konto wurde ohne meine Zustimmung belastet. Ich wende mich an die Bank.",
            target(
              "BGB",
              "675u",
              "Erstattung einer nicht autorisierten Zahlung",
            ),
          ],
          [
            "Ich habe selbst gezahlt und fordere das Geld vom Empfänger zurück.",
            transfer,
          ],
        ]),
      ],
      [
        "Es geht um die Nutzung einer Wohnung oder Sache.",
        ask("Was verlangt die betroffene Person?", [
          [
            "Der Vermieter fordert Miete.",
            target("BGB", "535", "Mietzahlung · Abs. 2", tenancy),
          ],
          [
            "Der Mieter möchte die Mietsache nutzen.",
            target("BGB", "535", "Gebrauchsgewährung · Abs. 1", tenancy),
          ],
          [
            "Der Eigentümer möchte eine Sache vom Besitzer zurück.",
            target("BGB", "985", "Herausgabe des Besitzes"),
          ],
        ]),
      ],
      [
        "Es geht um eine Wohnungseigentümergemeinschaft.",
        ask("Was ist in der Gemeinschaft zu klären?", [
          [
            "Ein Eigentümer möchte einen Beschluss anfechten.",
            target("WEG", "44", "Wohnungseigentümerbeschluss anfechten"),
          ],
          [
            "Die Verwaltung verweigert die Einsicht in Unterlagen.",
            target(
              "WEG",
              "18",
              "Einsicht in die Verwaltungsunterlagen verlangen",
            ),
          ],
          [
            "Ein Eigentümer möchte eine Ladestation einbauen lassen.",
            target("WEG", "20", "Privilegierte bauliche Veränderung verlangen"),
          ],
        ]),
      ],
      [
        "Eine Person sieht sich benachteiligt.",
        ask("In welcher Situation wird Schutz gesucht?", [
          [
            "Nach einer abgelehnten Bewerbung wird eine Entschädigung verlangt.",
            target(
              "AGG",
              "15",
              "Entschädigung wegen Benachteiligung im Arbeitsleben",
            ),
          ],
          [
            "Ein Beschäftigter möchte sich bei der zuständigen Stelle im Betrieb beschweren.",
            target("AGG", "13"),
          ],
          [
            "Beim Zugang zu einer Dienstleistung wird eine Benachteiligung geltend gemacht.",
            target("AGG", "19", "Benachteiligungsverbot im Zivilrechtsverkehr"),
          ],
        ]),
      ],
      [
        "Ein Zivilverfahren steht an oder eine Kostenrechnung liegt vor.",
        ask("Was möchten Sie anhand der Unterlagen klären?", [
          [
            "Bei welchem Gericht soll die Zivilklage eingereicht werden?",
            target(
              "GVG",
              "23",
              "Amtsgericht oder Landgericht · Zuständigkeit des Amtsgerichts",
            ),
          ],
          [
            "Der Anwalt hat Gebühren für seine Tätigkeit angesetzt.",
            ask("Was fällt an der Rechnung auf?", [
              [
                "Ich möchte Gebührentatbestand und Berechnungsgrundlage prüfen.",
                target("RVG", "2", "Gesetzliche Anwaltsvergütung bestimmen"),
              ],
              [
                "Die Höhe einer Gebühr innerhalb eines Gebührenrahmens ist unklar.",
                target("RVG", "14", "Bemessung einer Rahmengebühr"),
              ],
            ]),
          ],
          [
            "Die Höhe der Gerichtsgebühr nach dem Streitwert ist unklar.",
            target("GKG", "34", "Wertgebühr nach Streitwert bestimmen"),
          ],
        ]),
      ],
      [
        "Ein Unternehmen hat Schwierigkeiten oder streitet mit Wettbewerbern.",
        ask("Was ist konkret zu klären?", [
          [
            "Das Unternehmen kann fällige Rechnungen nicht bezahlen.",
            target("InsO", "17", "Zahlungsunfähigkeit am Stichtag"),
          ],
          [
            "Ein Kunde hält eine Werbeaussage für falsch.",
            target("UWG", "5", "Irreführung durch eine geschäftliche Angabe"),
          ],
          [
            "Wettbewerber haben Preise oder Konditionen miteinander abgestimmt.",
            target(
              "GWB",
              "1",
              "Kartellverbot · koordinierte Wettbewerbsbeschränkung",
            ),
          ],
        ]),
      ],
    ]),
    criminal: ask("Welcher Vorgang soll geklärt werden?", [
      [
        "Etwas wurde weggenommen, herausgegeben oder beschädigt.",
        ask("Wie kam es zum Verlust?", [
          [
            "Jemand hat einen Gegenstand ohne Einverständnis an sich genommen.",
            target("StGB", "242", "Diebstahl · Tatbestand"),
          ],
          [
            "Jemand hat aufgrund einer falschen Angabe Geld oder eine Sache herausgegeben.",
            target("StGB", "263", "Betrug · Tatbestand"),
          ],
          [
            "Ein Gegenstand wurde beschädigt oder zerstört.",
            target("StGB", "303", "Sachbeschädigung · Abs. 1", [
              fact(
                "Die betroffene körperliche Sache stand zur Tatzeit im Eigentum einer anderen Person.",
                ["Fremde Sache"],
              ),
            ]),
          ],
        ]),
      ],
      [
        "Eine Person wurde körperlich angegriffen.",
        ask("Welches Verhalten steht im Mittelpunkt?", [
          [
            "Jemand soll eine andere Person verletzt haben.",
            target("StGB", "223", "Vorsätzliche Körperverletzung · Tatbestand"),
          ],
          [
            "Jemand hat sich oder eine andere Person gegen einen Angriff verteidigt.",
            target("StGB", "32", "Rechtfertigung durch Notwehr oder Nothilfe"),
          ],
        ]),
      ],
      [
        "Es geht um eine Anzeige, eine Anklage oder eine Zeugenaussage.",
        ask("In welcher Situation befinden sich die Beteiligten?", [
          [
            "Eine Anzeige liegt vor und Ermittlungen sollen beginnen.",
            target("StPO", "152", "Anfangsverdacht und Verfolgungspflicht"),
          ],
          [
            "Nach den Ermittlungen steht die Anklageentscheidung an.",
            target(
              "StPO",
              "170",
              "Anklagereife nach Abschluss der Ermittlungen",
            ),
          ],
          [
            "Das Gericht hat eine Anklage erhalten und prüft die Eröffnung.",
            target("StPO", "203", "Eröffnung des Hauptverfahrens"),
          ],
          [
            "Eine Person soll als Zeuge gegen einen Angehörigen aussagen.",
            target("StPO", "52", "Zeugnisverweigerungsrecht von Angehörigen", [
              fact(
                "Die betreffende Person soll im Strafverfahren als Zeuge über eine andere beschuldigte Person aussagen.",
                ["Zeugenstellung"],
              ),
            ]),
          ],
        ]),
      ],
    ]),
    public: ask("Was ist der Anlass für die Prüfung?", [
      [
        "Ein KI-System soll eingesetzt oder weiterbetrieben werden.",
        ask("Welche Frage soll zuerst geklärt werden?", [
          [
            "Ob die Zweckbestimmung das System zu Hochrisiko-KI macht.",
            target(
              "KI-VO",
              "6",
              "Hochrisiko-KI nach Zweckbestimmung einstufen",
            ),
          ],
          [
            "Ab wann die Hochrisiko-Regeln für dieses System gelten.",
            target(
              "KI-VO",
              "113",
              "Geltungsbeginn der Hochrisiko-Regeln prüfen",
            ),
          ],
          [
            "Ob für ein bestehendes System Übergangsrecht greift.",
            target(
              "KI-VO",
              "111",
              "Übergangsrecht für bestehende KI-Systeme prüfen",
            ),
          ],
          [
            "Ob die Unterstützung einer Asylbehörde unter Anhang III fällt.",
            target(
              "KI-VO",
              "Anhang III",
              "Hochrisiko-KI im Asylverfahren einstufen",
            ),
          ],
        ]),
      ],
      [
        "Es geht um Einreise, Aufenthalt, Staatsangehörigkeit oder Familiennachzug.",
        stay,
      ],
      [
        "Eine Person sucht Asyl, Rechtsschutz oder Leistungen nach dem AsylbLG.",
        asylum,
      ],
      [
        "Eine Person braucht Pflege oder streitet mit einem Leistungsträger.",
        care,
      ],
      [
        "Ein Unternehmen möchte Finanzgeschäfte anbieten.",
        ask("Welche Tätigkeit ist konkret geplant?", [
          [
            "Kredite gewähren oder Einlagen entgegennehmen.",
            target("KWG", "32", "Erlaubnispflicht für die geplante Tätigkeit"),
          ],
          [
            "Zahlungsvorgänge für Kunden ausführen.",
            target("ZAG", "10", "Erlaubnis für Zahlungsdienste"),
          ],
          [
            "Elektronisch gespeicherte Geldwerte ausgeben.",
            target("ZAG", "11", "Erlaubnis für das E-Geld-Geschäft"),
          ],
          [
            "Kunden zu Wertpapieren beraten oder Geschäfte vermitteln.",
            target(
              "WpIG",
              "15",
              "Erlaubnispflicht für Wertpapierdienstleistungen",
            ),
          ],
        ]),
      ],
      [
        "Die Behörde bereitet eine Maßnahme vor oder hat geschrieben.",
        ask("Worum geht es bei dem Schreiben?", [
          [
            "Die Behörde gibt vor der Entscheidung Gelegenheit zur Stellungnahme.",
            target("VwVfG", "28", "Anhörung vor einem Eingriffsbescheid", [
              fact(
                "Die Behörde bereitet einen Verwaltungsakt vor, der in eigene Rechte des Beteiligten eingreift.",
                ["Eingreifender Verwaltungsakt"],
              ),
            ]),
          ],
          [
            "Ob die Mitteilung überhaupt verbindlich etwas regelt.",
            target("VwVfG", "35", "Aufsichtsmaßnahme als Verwaltungsakt"),
          ],
          [
            "Die Behörde will laufende Bankgeschäfte ohne Erlaubnis stoppen.",
            target(
              "KWG",
              "37",
              "Einstellungs- oder Abwicklungsanordnung · Abs. 1 Nr. 1",
            ),
          ],
        ]),
      ],
      [
        "Eine Person oder ein Unternehmen braucht gerichtlichen Rechtsschutz.",
        ask("Was soll sich für den Betroffenen ändern?", [
          [
            "Ein bestehender belastender Bescheid soll aufgehoben werden.",
            challenge,
          ],
          ["Die Behörde soll den beantragten Bescheid erlassen.", permit],
          [
            "Es wird dringend eine vorläufige Entscheidung gebraucht.",
            ask("Was duldet keinen Aufschub?", [
              [
                "Ein bereits erlassener Verwaltungsakt wird vollzogen.",
                target("VwGO", "80", "Eilrechtsschutz gegen die Vollziehung"),
              ],
              [
                "Ein Recht soll vorläufig gesichert oder eine Lage vorläufig geregelt werden.",
                target("VwGO", "123", "Einstweilige Anordnung"),
              ],
            ]),
          ],
        ]),
      ],
    ]),
    aml: ask("An welcher Stelle ist die Frage aufgetreten?", [
      [
        "Ein Geschäft oder eine Kundenbeziehung beginnt.",
        ask("Was ist beim Beginn noch offen?", [
          [
            "Ob mein Unternehmen in dieser Tätigkeit überhaupt verpflichtet ist.",
            target("GwG", "2", "Verpflichtetenstatus nach Tätigkeit bestimmen"),
          ],
          [
            "Ob dieser Kundenkontakt die Sorgfaltspflichten auslöst.",
            target("GwG", "10", "Kundenprüfung bei einem Geschäft auslösen"),
          ],
          [
            "Welche Person identifiziert und welche Angaben erhoben werden müssen.",
            target("GwG", "11", "Identitätsangaben erheben und überprüfen"),
          ],
          [
            "Welche natürliche Person hinter einer Gesellschaft steht.",
            target("GwG", "3", "Wirtschaftlich Berechtigte ermitteln"),
          ],
        ]),
      ],
      [
        "Ein Geschäft fällt bei der Prüfung auf.",
        ask("Was ist bereits geschehen?", [
          [
            "Es gibt Auffälligkeiten. Eine Meldung wird erwogen.",
            suspiciousReport,
          ],
          [
            "Es wurde bereits gemeldet. Die Transaktion steht noch aus.",
            target("GwG", "46", "Transaktion nach erfolgter Meldung", [
              fact(
                "Eine Meldung nach § 43 Abs. 1 GwG ist für genau diese Transaktion bereits abgegangen. Der Abgangszeitpunkt steht fest.",
                ["Gemeldete Transaktion"],
              ),
            ]),
          ],
          [
            "Ein erhöhtes Risiko wurde erkannt. Es geht um zusätzliche Sorgfalt.",
            target("GwG", "15", "Verstärkte Sorgfalt nach Risikofall"),
          ],
        ]),
      ],
      [
        "Es geht um Aufzeichnungen oder einen Registereintrag.",
        ask("Welcher Vorgang ist betroffen?", [
          [
            "Unterlagen zu einer Geschäftsbeziehung sollen aufbewahrt werden.",
            target("GwG", "8", "Aufzeichnungen und Aufbewahrung prüfen"),
          ],
          [
            "Eine Vereinigung muss Angaben zum Transparenzregister machen.",
            target("GwG", "20", "Mitteilung an das Transparenzregister"),
          ],
        ]),
      ],
    ]),
  };

  function resolve(candidate) {
    const model = window.KlickModell;
    const variants = model.paths(candidate.law, candidate.id);
    const variant = candidate.title
      ? variants.findIndex((path) => path.title === candidate.title)
      : model.defaultIndex(candidate.law, candidate.id);
    if (!variants[variant])
      throw new Error(
        "Fehlender Prüfpfad " + candidate.law + " " + candidate.id,
      );
    return {
      law: candidate.law,
      id: candidate.id,
      variant,
      path: variants[variant],
    };
  }

  // Match the full chain of labels so later rearrangement of a schema cannot
  // silently assign an answer to another element with the same index.
  function factKeys(candidate, finding) {
    const { path } = resolve(candidate);
    const keys = [];
    for (const chain of finding.labels) {
      let children = path.checks;
      let key = "p";
      for (const [depth, label] of chain.entries()) {
        const matches = children
          .map((child, i) => (child.label === label ? i : -1))
          .filter((i) => i >= 0);
        if (matches.length !== 1) return [];
        const index = matches[0],
          child = children[index];
        key += (depth ? "." : "") + index;
        if (child.branches) return [];
        children = child.all || child.any || [];
        if (depth === chain.length - 1 && children.length) return [];
      }
      keys.push(key);
    }
    return keys;
  }

  function selection(candidate, confirmed = []) {
    const { law, id, variant } = resolve(candidate);
    const answers = {};
    for (const i of new Set(confirmed)) {
      if (!Number.isInteger(i) || !candidate.findings[i]) continue;
      for (const key of factKeys(candidate, candidate.findings[i]))
        answers[key] = "yes";
    }
    return { law, id, variant, answers };
  }

  function possible(node) {
    const unique = new Map();
    function visit(current) {
      if (current.choices) {
        current.choices.forEach(([, next]) => visit(next));
      } else {
        unique.set([current.law, current.id, current.title].join("/"), current);
      }
    }
    visit(node);
    return [...unique.values()];
  }

  const mounts = new WeakMap();
  function mount(container, options) {
    const { scope, caseKey } = options;
    if (!scenarios[scope]) throw new Error("Unbekannter Prüfbereich " + scope);
    const previous = mounts.get(container);
    if (previous?.scope === scope && previous.caseKey === caseKey) {
      previous.options = options;
      return;
    }
    const session = {
      scope,
      caseKey,
      options,
      mode: null,
      stack: [],
      done: false,
    };
    mounts.set(container, session);
    const doc = container.ownerDocument;
    const element = (tag, cls, text) => {
      const el = doc.createElement(tag);
      if (cls) el.className = cls;
      if (text) el.textContent = text;
      return el;
    };
    function button(text, cls, action) {
      const el = element("button", cls, text);
      el.type = "button";
      el.addEventListener("click", action);
      return el;
    }
    function paint(focus = false) {
      const body = element("div", "starthelfer");
      const modes = element("div", "starthelfer-modes");
      modes.setAttribute("role", "group");
      modes.setAttribute("aria-label", "Einstieg wählen");
      const facts = button(
        "Ich kenne den Sachverhalt",
        "starthelfer-mode",
        () => {
          session.mode = "facts";
          if (!session.stack.length || session.done)
            session.stack = [{node: scenarios[scope]}];
          session.done = false;
          session.options.onMode?.("facts");
          paint(true);
        },
      );
      const manual = button(
        "Ich kenne das Prüfziel oder die Norm",
        "starthelfer-mode",
        () => {
          session.mode = "manual";
          session.options.onMode?.("manual");
          paint();
          session.options.onManual?.();
        },
      );
      facts.setAttribute("aria-pressed", String(session.mode === "facts"));
      manual.setAttribute("aria-pressed", String(session.mode === "manual"));
      modes.append(facts, manual);
      if (!session.mode || session.done) {
        body.append(
          element(
            "h1",
            "starthelfer-title",
            "Was wissen Sie schon über Ihren Fall?",
          ),
        );
      }
      if (!session.mode || session.done) body.append(element("p", "auswahl-zeiger", "Einstieg wählen"));
      body.append(modes);
      let heading;
      if (session.mode === "facts" && !session.done) {
        const {node: screen, label: lastChoice} = session.stack.at(-1);
        const panel = element("div", "starthelfer-panel");
        const next = (node, label) => {
          session.stack.push({node, label});
          paint(true);
        };
        const headingText = screen.choices
          ? screen.question
          : screen.candidates
            ? "Welche Prüfung passt zu Ihrem Fall?"
            : resolve(screen).path.title;
        heading = element("h1", "starthelfer-question", headingText);
        heading.tabIndex = -1;
        if (lastChoice) panel.append(element("p", "starthelfer-stand auswahl-gewaehlt", lastChoice));
        panel.append(heading);
        const choices = element("div", "starthelfer-choices");
        if (screen.choices) {
          panel.append(element("p", "auswahl-zeiger", "Antwort wählen"));
          for (const [text, destination] of screen.choices) {
            choices.append(
              button(text, "starthelfer-option", () => next(destination, text)),
            );
          }
          choices.append(
            button("Das ist noch unklar", "starthelfer-link", () =>
              next({ candidates: possible(screen) }, "Das ist noch unklar"),
            ),
          );
        } else if (screen.candidates) {
          panel.append(element("p", "auswahl-zeiger", "Prüfpfad wählen"));
          choices.append(
            element(
              "p",
              "starthelfer-note",
              "Sie können einen dieser Prüfpfade ansehen. Die offenen Angaben bleiben unbewertet.",
            ),
          );
          for (const candidate of screen.candidates) {
            const { path, law, id } = resolve(candidate);
            choices.append(
              button(
                path.title + " · " + window.KlickModell.citation(law, id),
                "starthelfer-option",
                () => next(candidate, path.title),
              ),
            );
          }
        } else {
          const { law, id, path } = resolve(screen);
          choices.append(
            element(
              "p",
              "starthelfer-citation",
              window.KlickModell.citation(law, id),
            ),
            element("p", "starthelfer-note", path.obersatz),
          );
          const confirmed = new Set();
          const available = screen.findings
            .map((finding, i) => ({ finding, i }))
            .filter(({ finding }) => factKeys(screen, finding).length);
          if (available.length) {
            const field = element("fieldset", "starthelfer-findings");
            field.append(
              element("legend", "", "Welche Tatsachen stehen bereits fest?"),
              element(
                "p",
                "starthelfer-note",
                "Nur markierte Angaben werden als erfüllt übernommen.",
              ),
            );
            for (const { finding, i } of available) {
              const label = element("label", "starthelfer-finding");
              const input = element("input");
              input.type = "checkbox";
              input.addEventListener("change", () =>
                input.checked ? confirmed.add(i) : confirmed.delete(i),
              );
              label.append(input, element("span", "", finding.text));
              field.append(label);
            }
            choices.append(field);
          }
          choices.append(
            button("Prüfpfad öffnen", "starthelfer-open auswahl-weiter", () => {
              const result = selection(screen, [...confirmed]);
              session.done = true;
              paint();
              session.options.onOpen(result);
            }),
          );
          if (law === "GKG" || law === "RVG") {
            const calculator = element(
              "a",
              "starthelfer-link",
              "Prozesskosten berechnen",
            );
            calculator.href = "kosten.html";
            choices.append(calculator);
          }
        }
        panel.append(
          choices,
          button("Zurück", "starthelfer-back", () => {
            session.stack.pop();
            if (!session.stack.length) {
              session.mode = null;
            }
            paint(true);
          }),
        );
        body.append(panel);
      }
      container.replaceChildren(body);
      if (focus) (heading || facts).focus({ preventScroll: true });
    }
    paint();
  }

  window.Starthelfer = { mount, scenarios, resolve, selection, possible };
})();
