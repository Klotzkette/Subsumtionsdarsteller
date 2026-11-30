// Die Datumsauswahl trennt Ereignis, Rechtsinstrument und Rechtsfolge.
(() => {
  "use strict";
  const registry = (window.KLICK_PFADE ||= {});
  const point = (label, question, ref) => ({ label, question, ref });
  const choice = (label, question, branches) => ({ label, question, branches });
  const route = (label, conclusion, ...checks) => ({
    label,
    conclusion,
    checks,
  });
  const euSource = (label, celex) => ({
    label,
    url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:" + celex,
  });
  const entry = (law, id, title, basis) => ({
    law,
    id,
    label: title,
    path: title,
    basis,
  });
  function add(
    law,
    id,
    title,
    basis,
    obersatz,
    conclusion,
    checks,
    sources = [],
  ) {
    const book = (registry[law] ||= {});
    (book[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      sources,
      ergaenzung: true,
    });
    return entry(law, id, title, basis);
  }

  const procedure = add(
    "AsylVfVO",
    "79",
    "Zuerkennungsverfahren zeitlich zuordnen",
    "Art. 79 Abs. 2 und 3 AsylVfVO, § 87e AsylG",
    "Für die zeitliche Einordnung des Zuerkennungsverfahrens kommt es auf die Einreichung des Schutzantrags an.",
    "Das zeitliche Verfahrensregime ist für diesen Antrag bestimmt.",
    [
      choice(
        "Einreichung des Schutzantrags",
        "Wann wurde der Antrag eingereicht?",
        [
          route(
            "Vor dem 12. Juni 2026 eingereicht",
            "Das Zuerkennungsverfahren unterliegt grundsätzlich der Richtlinie 2013/32/EU. Die vorgezogene Anwendung einzelner Vorschriften nach Art. 79 Abs. 2 und 3 AsylVfVO ist gesondert zu beachten.",
            point(
              "Einreichung im Altverfahren",
              "Belegen die Akten eine Einreichung vor dem 12. Juni 2026? Ein früher geäußertes Schutzgesuch allein genügt dafür nicht.",
              "AsylVfVO:79",
            ),
          ),
          route(
            "Am oder nach dem 12. Juni 2026 eingereicht",
            "Für das Zuerkennungsverfahren gilt die Asylverfahrensverordnung (EU) 2024/1348.",
            point(
              "Einreichung im neuen Verfahren",
              "Ist die Einreichung des Schutzantrags am oder nach dem 12. Juni 2026 belegt?",
              "AsylVfVO:28",
            ),
          ),
        ],
      ),
    ],
  );

  const responsibility = add(
    "AMMVO",
    "84",
    "Zuständigkeitskriterien nach Registrierung bestimmen",
    "Art. 84 Abs. 1 und 2, Art. 85 AMMVO",
    "Die Registrierung des Schutzantrags bestimmt, welche Kriterien zur Ermittlung des zuständigen Mitgliedstaats heranzuziehen sind.",
    "Das für die Zuständigkeitskriterien maßgebliche Regime ist bestimmt.",
    [
      choice(
        "Registrierung des Antrags",
        "Wann wurde der Antrag auf internationalen Schutz registriert?",
        [
          route(
            "Vor dem 12. Juni 2026 registriert",
            "Die Zuständigkeit bestimmt sich nach den Kriterien der Dublin-III-Verordnung (EU) Nr. 604/2013.",
            point(
              "Registrierung vor dem Stichtag",
              "Ist die Registrierung vor dem 12. Juni dokumentiert? Maßgeblich ist hier die Registrierung, auch bei späterer Einreichung oder Entscheidung.",
              "AMMVO:84",
            ),
          ),
          route(
            "Genau am 12. Juni 2026 registriert",
            "Es gelten die neuen Zuständigkeitskriterien. Art. 84 Abs. 2 erfasst nur frühere Registrierungen. Die Sonderregel für frühere Sachverhalte in Abs. 1 nennt ausdrücklich Registrierungen nach dem 12. Juni.",
            point(
              "Registrierung am Stichtag",
              "Bestätigt der Registrierungsnachweis genau den 12. Juni 2026?",
              "AMMVO:85",
            ),
          ),
          route(
            "Nach dem 12. Juni 2026 registriert",
            "Es gelten die neuen Zuständigkeitskriterien. Nach Art. 84 Abs. 1 zählen auch frühere Sachverhalte, die eine Zuständigkeit nach der AMMVO begründen können.",
            point(
              "Registrierung nach dem Stichtag",
              "Ist die Registrierung frühestens am 13. Juni 2026 belegt?",
              "AMMVO:84",
            ),
          ),
        ],
      ),
    ],
    [
      euSource(
        "AMMVO-Berichtigung zum ursprünglich genannten 1. Juli 2026 (Art. 84 und 85)",
        "32024R1351R(02)",
      ),
    ],
  );

  const familyState = add(
    "AMMVO",
    "26",
    "Zuständiger Mitgliedstaat bei Familienangehörigen",
    "Art. 2, 24–26 und 84 AMMVO",
    "Der Mitgliedstaat eines Familienangehörigen könnte nach Art. 26 für die Prüfung des Schutzantrags zuständig sein.",
    "Nach dem geprüften Familienkriterium ist der Mitgliedstaat des Familienangehörigen für die Antragsprüfung zuständig.",
    [
      point(
        "Zeitpunkt und Rangfolge",
        "Gelten nach der ersten Registrierung die Kriterien der AMMVO und geht insbesondere kein Kriterium für unbegleitete Minderjährige vor?",
        "AMMVO:24",
      ),
      point(
        "Familienangehöriger",
        "Ist die betroffene Person ein Familienangehöriger im Sinne von Art. 2 und 26? Auch nach der Ankunft geborene Kinder werden von Art. 26 Abs. 3 erfasst.",
        "AMMVO:2",
      ),
      choice(
        "Rechtsstellung im anderen Mitgliedstaat",
        "Welche Stellung hatte der Familienangehörige zum maßgeblichen Zeitpunkt?",
        [
          route(
            "Internationaler Schutz",
            "",
            point(
              "Schutzstatus",
              "War der Angehörige als international Schutzberechtigter dort aufenthaltsberechtigt?",
              "AMMVO:26",
            ),
          ),
          route(
            "Langfristige Aufenthaltsgenehmigung",
            "",
            point(
              "Daueraufenthalt",
              "Hat der Angehörige dort eine langfristige Aufenthaltsgenehmigung nach der Richtlinie 2003/109/EG oder bei deren Nichtanwendbarkeit den entsprechenden nationalen Titel?",
              "AMMVO:26",
            ),
          ),
          route(
            "Spätere Einbürgerung",
            "",
            point(
              "Früherer Schutzstatus",
              "War der Angehörige dort zunächst als Schutzberechtigter aufenthaltsberechtigt und wurde er später Staatsangehöriger dieses Staates?",
              "AMMVO:26",
            ),
          ),
        ],
      ),
      point(
        "Schriftlich erklärter Wunsch",
        "Haben die betroffenen Personen schriftlich den Wunsch erklärt, dass dieser Mitgliedstaat den Antrag prüft?",
        "AMMVO:26",
      ),
    ],
  );

  const recognition = add(
    "AnerkennungsVO",
    "42",
    "Geltung der Anerkennungsverordnung einordnen",
    "Art. 2, 41 und 42 AnerkennungsVO",
    "Für die materielle Anerkennungsfrage ist die zeitliche Geltung der Anerkennungsverordnung zu prüfen.",
    "Der zeitliche Geltungsmaßstab für die materielle Schutzfrage ist eingeordnet.",
    [
      point(
        "Materieller Gegenstand",
        "Geht es um Flüchtlingseigenschaft, subsidiären Schutz oder den Schutzstatus in einem durch diese Verordnung gebundenen Mitgliedstaat?",
        "AnerkennungsVO:2",
      ),
      choice(
        "Maßgeblicher Beurteilungszeitpunkt",
        "Für welchen Zeitpunkt soll die materielle Rechtslage bestimmt werden?",
        [
          route(
            "Vor dem 12. Juni 2026",
            "Die Anerkennungsverordnung galt zu diesem Zeitpunkt noch nicht. Der frühere materielle Schutzmaßstab ist gesondert zu prüfen.",
            point(
              "Früherer Bezugspunkt",
              "Ist für die konkrete materielle Frage ein Zeitpunkt vor dem 12. Juni 2026 rechtlich maßgeblich?",
              "AnerkennungsVO:41",
            ),
          ),
          route(
            "Ab dem 12. Juni 2026",
            "Die Anerkennungsverordnung gilt seit dem 12. Juni 2026. Ob das frühere Asylverfahrensrecht anwendbar bleibt, bestimmt Art. 79 Abs. 3 AsylVfVO gesondert.",
            point(
              "Materielle Anwendbarkeit im Einzelfall",
              "Liegt der für diese materielle Frage rechtlich maßgebliche Zeitpunkt am oder nach dem 12. Juni 2026? Bei anhängigen Verfahren das einschlägige Übergangsrecht einbeziehen.",
              "AnerkennungsVO:42",
            ),
          ),
        ],
      ),
    ],
    [
      euSource(
        "Berichtigung zum ursprünglich genannten 1. Juli 2026 (Art. 42 AnerkennungsVO)",
        "32024R1347R(02)",
      ),
    ],
  );

  const screening = add(
    "ScreeningVO",
    "5",
    "Überprüfung an der Außengrenze einordnen",
    "Art. 5, 8 und 25 ScreeningVO",
    "Eine Person könnte wegen ihrer Situation an der Außengrenze der Überprüfung nach Art. 5 unterliegen.",
    "Die eingeordneten Angaben eröffnen die Überprüfung an der Außengrenze.",
    [
      point(
        "Person und Einreisevoraussetzungen",
        "Betrifft der Fall ab dem 12. Juni 2026 einen Drittstaatsangehörigen, der die Einreisevoraussetzungen nach Art. 6 des Schengener Grenzkodex nicht erfüllt?",
        "ScreeningVO:5",
      ),
      choice("Anlass", "Was ist an der Außengrenze geschehen?", [
        route(
          "Aufgriff beim unbefugten Grenzübertritt",
          "",
          point(
            "Aufgriff",
            "Wurde die Person beim unbefugten Überschreiten der Außengrenze aufgegriffen, ohne dass die Ausnahme nach Art. 5 Abs. 1 Buchst. a zur biometrischen Erfassung greift?",
            "ScreeningVO:5",
          ),
        ),
        route(
          "Ausschiffung nach Seenotrettung",
          "",
          point(
            "Such- und Rettungseinsatz",
            "Wurde die Person nach einem Such- und Rettungseinsatz im Hoheitsgebiet des Mitgliedstaats ausgeschifft?",
            "ScreeningVO:5",
          ),
        ),
        route(
          "Schutzgesuch am Grenzübergang oder in der Transitzone",
          "",
          point(
            "Schutzgesuch an der Grenze",
            "Hat die Person an einer Außengrenzübergangsstelle oder in einer Transitzone internationalen Schutz beantragt?",
            "ScreeningVO:5",
          ),
        ),
      ]),
      point(
        "Einreisegestattung und Abschluss",
        "Ist die Überprüfung trotz einer etwaigen Einreisegestattung nach Art. 5 Abs. 3 zulässig und besteht ihr Anlass noch? Bei festgestellter Erfüllung der Einreisevoraussetzungen endet sie.",
        "ScreeningVO:5",
      ),
    ],
  );

  const vulnerability = add(
    "ScreeningVO",
    "12",
    "Besonderen Schutzbedarf bei der Überprüfung feststellen",
    "Art. 12 und 13 ScreeningVO",
    "Ein im Screening erkennbarer besonderer Bedarf könnte eine zeitnahe Unterstützung erfordern.",
    "Der festgestellte Bedarf erfordert zeitnahe und angemessene Unterstützung. Für Minderjährige gelten zusätzliche Schutzvorkehrungen.",
    [
      point(
        "Laufende Überprüfung",
        "Unterliegt die Person einer Überprüfung an der Außengrenze oder im Hoheitsgebiet?",
        "ScreeningVO:8",
      ),
      point(
        "Vorläufige Feststellung",
        "Liegen bei der vorläufigen Prüfung Hinweise auf Vulnerabilität oder besondere Aufnahme- oder Verfahrensbedürfnisse vor?",
        "ScreeningVO:12",
      ),
      point(
        "Konkreter Unterstützungsbedarf",
        "Ergeben die individuellen körperlichen oder psychischen Umstände einen Bedarf an Unterstützung? Bei Minderjährigen sind Kindeswohl und altersgerechte Hilfe einzubeziehen.",
        "ScreeningVO:13",
      ),
    ],
  );

  const biometric = add(
    "EurodacVO",
    "15",
    "Biometrische Daten von Schutzsuchenden erfassen",
    "Art. 13–15, 17 und 63 EurodacVO",
    "Der Mitgliedstaat könnte zur Erfassung und Übermittlung der biometrischen Daten eines Schutzsuchenden verpflichtet sein.",
    "Für diese Person besteht die eingeordnete Erfassungs- und Übermittlungspflicht. Eine Fristversäumung lässt die Pflicht fortbestehen.",
    [
      point(
        "Persönlicher und zeitlicher Anwendungsbereich",
        "Beantragt die Person internationalen Schutz, gilt die EurodacVO für diesen Vorgang ab dem 12. Juni 2026 und steht die Ausnahme des Art. 63 Abs. 3 für den dort bezeichneten vorübergehenden Schutz nicht entgegen?",
        "EurodacVO:63",
      ),
      point(
        "Alter und Garantien",
        "Ist die Person mindestens sechs Jahre alt? Bei Minderjährigen gelten die altersgerechten Verfahrensgarantien nach Art. 14.",
        "EurodacVO:14",
      ),
      choice(
        "Zeitpunkt der Erfassung",
        "In welcher Situation wurde der Antrag gestellt?",
        [
          route(
            "Regelfall",
            "Die Daten sind bei Registrierung zu erfassen und grundsätzlich spätestens 72 Stunden nach der Registrierung zu übermitteln. Die besonderen Fristen nach Art. 15 Abs. 1 und 2 bleiben zu prüfen.",
            point(
              "Registrierung",
              "Liegt eine Registrierung nach Art. 27 AsylVfVO außerhalb des Sonderfalls von Art. 15 Abs. 1 Buchst. b vor?",
              "AsylVfVO:27",
            ),
          ),
          route(
            "Außengrenzübergang oder Transitzone",
            "Die Daten sind bei Antragstellung zu erfassen und grundsätzlich spätestens 72 Stunden nach der Erfassung zu übermitteln. Bei gesundheitlichen oder technischen Hindernissen gelten die besonderen Vorgaben des Art. 15.",
            point(
              "Grenzantrag",
              "Wurde der Antrag am Außengrenzübergang oder in der Transitzone gestellt, während die Einreisevoraussetzungen nicht erfüllt waren?",
              "EurodacVO:15",
            ),
          ),
        ],
      ),
    ],
  );

  const reception = add(
    "AufnahmeRL",
    "19",
    "Materielle Aufnahmeleistungen ab Antragstellung prüfen",
    "Art. 3, 19–21 und 35 AufnahmeRL, §§ 1, 3 AsylbLG",
    "Ein Schutzsuchender könnte nach den nationalen Umsetzungsvorschriften materielle Aufnahmeleistungen beanspruchen.",
    "Die bestätigten Angaben tragen die Bereitstellung materieller Aufnahmeleistungen nach dem einschlägigen Umsetzungsrecht.",
    [
      point(
        "Antragstellung und Verbleib",
        "Hat die Person im räumlichen Anwendungsbereich um internationalen Schutz nachgesucht und darf sie dort als Antragsteller verbleiben?",
        "AufnahmeRL:3",
      ),
      point(
        "Nationale Leistungsgrundlage",
        "Ist die Leistung nach den für Zeitpunkt und Mitgliedstaat maßgeblichen Umsetzungsvorschriften eröffnet? In Deutschland insbesondere die Leistungsberechtigung nach dem AsylbLG prüfen.",
        "AsylbLG:1",
      ),
      point(
        "Zuständiger Aufenthaltsstaat",
        "Ist die beantragte Leistung im Aufenthaltsstaat unter Einbeziehung der besonderen Regeln des Art. 21 verfügbar?",
        "AufnahmeRL:21",
      ),
      point(
        "Bedarf und eigene Mittel",
        "Ist der konkrete Bedarf ab Antragstellung gedeckt zu stellen, wenn der Staat vorhandene Mittel sowie individuelle oder besondere Bedürfnisse nach Art. 19 berücksichtigt?",
        "AufnahmeRL:19",
      ),
      point(
        "Kürzung oder Entzug",
        "Steht der konkret verlangten Leistung keine rechtmäßige, verhältnismäßige Einzelfallentscheidung nach Art. 23 entgegen?",
        "AufnahmeRL:23",
      ),
    ],
  );

  const asylumBorder = add(
    "AsylVfVO",
    "43",
    "Zulässigkeit des Asylverfahrens an der Grenze prüfen",
    "Art. 43–45, 51 und 53 AsylVfVO",
    "Ein Antrag auf internationalen Schutz könnte im Asylverfahren an der Grenze geprüft werden.",
    "Der bestätigte Antrag fällt in den eröffneten Anwendungsbereich des Grenzverfahrens. Die Pflicht zur Anwendung richtet sich gesondert nach Art. 45 ff.",
    [
      point(
        "Anwendbares Verfahren",
        "Ist die Asylverfahrensverordnung auf diesen Antrag zeitlich und räumlich anwendbar?",
        "AsylVfVO:79",
      ),
      point(
        "Grenzsituation und Einreise",
        "Sind die Einreisevoraussetzungen unerfüllt, ist die Einreise noch nicht gestattet und liegt eine der Situationen des Art. 43 Abs. 1 vor, etwa Antrag am Grenzübergang oder Ausschiffung nach Seenotrettung?",
        "AsylVfVO:43",
      ),
      point(
        "Vorherige Überprüfung",
        "Ist eine nach der ScreeningVO erforderliche Überprüfung abgeschlossen oder war sie im konkreten Fall entbehrlich?",
        "ScreeningVO:18",
      ),
      choice(
        "Gegenstand der Entscheidung",
        "Worüber soll im Grenzverfahren entschieden werden?",
        [
          route(
            "Unzulässigkeit des Antrags",
            "",
            point(
              "Unzulässigkeitsgrund",
              "Kommt eine Unzulässigkeitsentscheidung nach Art. 38 in Betracht?",
              "AsylVfVO:38",
            ),
          ),
          route(
            "Begründetheit des Antrags",
            "",
            point(
              "Beschleunigungsgrund",
              "Liegt ein von Art. 44 Abs. 1 Buchst. b ausdrücklich erfasster Umstand des Art. 42 vor?",
              "AsylVfVO:44",
            ),
          ),
        ],
      ),
      point(
        "Persönliche Garantien und Dauer",
        "Steht kein Ausschluss- oder Beendigungsgrund entgegen, etwa wegen Minderjährigkeit, medizinischen Bedarfs, fehlender Unterstützung, Haftgarantien oder Fristablaufs?",
        "AsylVfVO:53",
      ),
    ],
  );

  const returnAtBorder = add(
    "RückkehrgrenzVO",
    "4",
    "Rückkehrverfahren nach abgelehntem Grenzantrag prüfen",
    "Art. 4 und 14 RückkehrgrenzVO, Art. 68 AsylVfVO",
    "Nach der Ablehnung eines Schutzantrags im Grenzverfahren könnte das besondere Rückkehrverfahren eingreifen.",
    "Für den bestätigten Zeitraum sind die besonderen Rückkehrregeln an der Grenze eröffnet. Haft setzt eine eigene Rechtsgrundlage voraus.",
    [
      point(
        "Ablehnung im Grenzverfahren",
        "Wurde der Antrag nach dem einschlägigen Asylverfahren an der Grenze abgelehnt und gilt für den Fall die RückkehrgrenzVO?",
        "RückkehrgrenzVO:1",
      ),
      point(
        "Verbleibsrecht und Gestattung",
        "Hat die Person kein Recht auf Verbleib mehr und ist ihr der Verbleib auch nicht länger gestattet? Den gerichtlichen Rechtsschutz gesondert prüfen.",
        "AsylVfVO:68",
      ),
      point(
        "Dauer und Standort",
        "Liegt der Fall innerhalb der grundsätzlich höchstens zwölf Wochen ab Ende des Verbleibsrechts und der Gestattung, an einem gesetzlich zugelassenen Standort und unter den vorgeschriebenen Bedingungen?",
        "RückkehrgrenzVO:4",
      ),
      point(
        "Rückkehrgarantien",
        "Sind die für den Fall maßgeblichen Rückkehrgarantien gewahrt, einschließlich des Verbots der Zurückweisung in eine drohende Verfolgung oder Misshandlung?",
        "RückkehrgrenzVO:4",
      ),
    ],
  );

  const crisis = add(
    "KrisenVO",
    "10",
    "Verlängerte Registrierung in einer Krisensituation prüfen",
    "Art. 2–5, 10 und 20 KrisenVO, Art. 27 AsylVfVO",
    "Für die Registrierung eines Schutzantrags könnte im Ausnahmefall eine Frist von bis zu vier Wochen gelten.",
    "Der Mitgliedstaat darf unter den bestätigten Voraussetzungen spätestens vier Wochen nach Antragstellung registrieren. Die Rechte ab Antragstellung und die besondere Eurodac-Frist bleiben gewahrt.",
    [
      choice(
        "Grundlage der Abweichung",
        "Welche Entscheidung trägt die Abweichung?",
        [
          route(
            "Durchführungsbeschluss des Rates",
            "",
            point(
              "Ermächtigung",
              "Deckt ein noch wirksamer Durchführungsbeschluss des Rates genau diese Ausnahme und den betreffenden Mitgliedstaat? Bei Art. 1 Abs. 4 Buchst. a gilt Art. 10 Abs. 4 nur für den ursprünglich festgesetzten Zeitraum.",
              "KrisenVO:4",
            ),
          ),
          route(
            "Vorläufige Anwendung nach begründetem Ersuchen",
            "",
            point(
              "Mitteilung und Zehntagesfrist",
              "Hat der Mitgliedstaat das begründete Ersuchen gestellt, der Kommission die Gründe für sofortiges Handeln mitgeteilt und liegt der Fall innerhalb der höchstens zehn Tage ab dem Folgetag der Einreichung?",
              "KrisenVO:10",
            ),
          ),
        ],
      ),
      point(
        "Konkreter Antrag",
        "Wurde der Antrag in dem Zeitraum gestellt, in dem die Abweichung gilt?",
        "KrisenVO:10",
      ),
      point(
        "Vorrang und Rechte",
        "Bleiben Rechte ab Antragstellung sowie die vorrangige Registrierung von Personen mit besonderen Aufnahmebedürfnissen, Minderjährigen und ihren Familienangehörigen gewahrt?",
        "KrisenVO:10",
      ),
    ],
  );

  const resettlement = add(
    "NeuansiedlungsVO",
    "5",
    "Berechtigung zur Neuansiedlung prüfen",
    "Art. 3, 5–9 NeuansiedlungsVO",
    "Eine Person könnte für die Aufnahme im Rahmen der Neuansiedlung in Betracht kommen.",
    "Die Person kommt für die Neuansiedlung in Betracht. Die individuelle Aufnahmeentscheidung nach Art. 9 steht gesondert aus.",
    [
      point(
        "Verfahrensrahmen",
        "Geht es um eine Neuansiedlung im Rahmen des Unionsplans und des dafür vorgesehenen Auswahlverfahrens?",
        "NeuansiedlungsVO:9",
      ),
      choice("Berechtigte Person", "Wessen Aufnahme soll geprüft werden?", [
        route(
          "Person mit eigenem Schutzbedarf",
          "",
          point(
            "Berechtigung und Vulnerabilität",
            "Erfüllt die Person die Schutzvoraussetzungen des Art. 5 Abs. 1 einschließlich einer der Kategorien des Abs. 3 Buchst. a?",
            "NeuansiedlungsVO:5",
          ),
        ),
        route(
          "Familienangehöriger einer berechtigten Person",
          "",
          point(
            "Familieneinheit",
            "Gehört die Person zum Familienkreis des Art. 5 Abs. 4 und sind die dortigen Voraussetzungen, einschließlich des Kindeswohls, erfüllt?",
            "NeuansiedlungsVO:5",
          ),
        ),
      ]),
      point(
        "Ablehnungsgründe",
        "Fehlt ein zwingender Ablehnungsgrund, und ist bei einem fakultativen Grund die Aufnahme weiterhin möglich?",
        "NeuansiedlungsVO:6",
      ),
      point(
        "Fortbestehende Einwilligung",
        "Hat die Person ihrer Aufnahme zugestimmt und besteht die Einwilligung fort?",
        "NeuansiedlungsVO:7",
      ),
    ],
  );

  window.GRUNDLAGEN_GEAS = [
    {
      label: "Anwendbares Recht und Zuständigkeit",
      items: [
        procedure,
        responsibility,
        familyState,
        recognition,
        entry(
          "AsylG",
          "87e",
          "Welches Asylverfahrensrecht gilt?",
          "§ 87e AsylG, Art. 79 Abs. 3 AsylVfVO",
        ),
      ],
    },
    {
      label: "Schutzstatus",
      items: [
        entry(
          "AnerkennungsVO",
          "13",
          "Flüchtlingseigenschaft zuerkennen",
          "Art. 4–14 AnerkennungsVO",
        ),
        entry(
          "AnerkennungsVO",
          "18",
          "Subsidiären Schutz zuerkennen",
          "Art. 15–19 AnerkennungsVO",
        ),
      ],
    },
    {
      label: "Überprüfung, Aufnahme und weitere Verfahren",
      items: [
        screening,
        vulnerability,
        biometric,
        reception,
        asylumBorder,
        returnAtBorder,
        crisis,
        resettlement,
      ],
    },
  ];
})();
