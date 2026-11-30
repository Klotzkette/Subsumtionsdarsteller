// Fachliche Einordnung und zeitliche Geltung der Verordnung (EU) 2024/1689.
(() => {
  "use strict";
  const law = "KI-VO";
  const registry = ((window.KLICK_PFADE ||= {})[law] ||= {});
  const entries = [];
  const source = (label, url) => ({ label, url });
  const sources = [
    source(
      "KI-Verordnung · konsolidierte Fassung vom 27. Juli 2026",
      "https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/deu",
    ),
    source(
      "Digital-Omnibus zur KI · ABl. L 2026/1744 vom 24. Juli 2026",
      "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu",
    ),
    source(
      "Berichtigung zum Digital-Omnibus · ABl. L 2026/90810 vom 29. September 2026",
      "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32026R1744R%2801%29",
    ),
    source(
      "Europäische Kommission · Inkrafttreten und Anwendungsfristen",
      "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force",
    ),
  ];
  const ref = (id) => law + ":" + id;
  const q = (label, question, id, refs) => ({
    label,
    question,
    ref: ref(id),
    ...(refs && { refs }),
  });
  const pick = (label, question, id, ...branches) => ({
    label,
    question,
    ref: ref(id),
    branches,
  });
  const way = (label, ...checks) => ({ label, checks });
  const yes = (label, conclusion) => ({
    label,
    outcome: "yes",
    ...(conclusion && { conclusion }),
  });
  const no = (label, note) => ({ label, outcome: "no", ...(note && { note }) });
  function add(id, basis, title, obersatz, conclusion, checks, extra = {}) {
    (registry[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      sources,
      relationsprofil: "ki-einstufung",
    });
    entries.push({
      law,
      id,
      basis,
      label: title,
      path: title,
      claim: false,
      ...extra,
    });
  }
  function system() {
    return q(
      "KI-System",
      "Liegt ein maschinengestütztes, in unterschiedlichem Grad autonomes System vor, das aus Eingaben ableitet, wie es etwa Vorhersagen, Inhalte, Empfehlungen oder Entscheidungen erzeugt, die reale oder virtuelle Umgebungen beeinflussen können?",
      "3",
    );
  }
  function jurisdiction() {
    return pick(
      "Bezug zur EU",
      "In welcher Rolle betrifft der Vorgang den Unionsmarkt oder Personen in der Union?",
      "2",
      yes(
        "Anbieter bringt das System in der EU in Verkehr oder nimmt es hier in Betrieb",
      ),
      yes("Betreiber ist in der EU niedergelassen oder befindet sich hier"),
      yes(
        "Anbieter oder Betreiber im Drittstaat und in der EU verwendete Ausgabe",
      ),
      yes(
        "Einführer, Händler, erfasster Produkthersteller oder Bevollmächtigter",
      ),
      yes("Betroffene Person befindet sich in der EU"),
      no("Kein Anknüpfungspunkt nach Art. 2 Abs. 1"),
    );
  }
  function exclusions() {
    return pick(
      "Besonderer Verwendungszweck",
      "Welche Ausnahme betrifft den untersuchten Akteur oder Vorgang?",
      "2",
      yes("Regulärer ziviler Einsatz"),
      no("Ausschließlich Militär, Verteidigung oder nationale Sicherheit"),
      no(
        "Speziell und ausschließlich für wissenschaftliche Forschung und Entwicklung entwickelt und in Betrieb genommen",
      ),
      no(
        "Forschung, Erprobung oder Entwicklung vor dem Inverkehrbringen, ohne Test unter Realbedingungen",
      ),
      no(
        "Pflichten des Betreibers bei ausschließlich persönlicher, nicht beruflicher Nutzung",
      ),
      way(
        "Freie und quelloffene Lizenz",
        q(
          "Ausnahme vom Open-Source-Privileg",
          "Wird das System als Hochrisiko-KI, für eine unter Art. 5 fallende Praxis oder als unter Art. 50 fallendes System in Verkehr gebracht oder in Betrieb genommen?",
          "2",
          [ref("5"), ref("6"), ref("50")],
        ),
      ),
      way(
        "Zusammenarbeit mit Drittstaat oder internationaler Organisation",
        q(
          "Keine Sonderausnahme",
          "Fehlt mindestens eine Voraussetzung des Art. 2 Abs. 4 für die Zusammenarbeit bei Strafverfolgung oder justizieller Zusammenarbeit mit ausreichenden Grundrechtsschutzgarantien?",
          "2",
        ),
      ),
    );
  }
  add(
    "2",
    "Art. 2 i. V. m. Art. 3 Nr. 1 KI-VO",
    "Anwendungsbereich für ein KI-System prüfen",
    "Fällt der bezeichnete Akteur oder Vorgang mit einem KI-System in den Anwendungsbereich der KI-Verordnung?",
    "Der Vorgang ist vom Anwendungsbereich erfasst. Die konkrete Pflicht richtet sich nach Akteursrolle, System und Anwendungsbeginn.",
    [system(), jurisdiction(), exclusions()],
  );

  const annexCases = [
    [
      "Biometrie",
      "Geht es um eine zugelassene biometrische Fernidentifizierung über die bloße Identitätsbestätigung hinaus, eine erfasste biometrische Kategorisierung oder Emotionserkennung?",
    ],
    [
      "Kritische Infrastruktur",
      "Dient das System als Sicherheitsbauteil bei Verwaltung oder Betrieb kritischer digitaler Infrastruktur, des Straßenverkehrs oder der Versorgung mit Wasser, Gas, Wärme oder Strom?",
    ],
    [
      "Bildung und Berufsbildung",
      "Bestimmt es etwa Zugang oder Zuweisung, bewertet Lernergebnisse oder Bildungsniveau oder überwacht unzulässiges Verhalten bei Prüfungen?",
    ],
    [
      "Beschäftigung und Personal",
      "Dient es zur Personalauswahl, etwa zur Filterung von Bewerbungen, oder trifft oder unterstützt es erfasste Personalentscheidungen, Aufgabenzuweisung oder Leistungsüberwachung?",
    ],
    [
      "Wesentliche Dienste und Leistungen",
      "Entscheidet es etwa über öffentliche Unterstützungsleistungen, Kreditwürdigkeit außerhalb der Betrugserkennung, Risiken oder Preise bei Lebens- oder Krankenversicherungen oder die Priorisierung von Notfällen?",
    ],
    [
      "Strafverfolgung",
      "Erfüllt die konkrete Verwendung durch eine Strafverfolgungsbehörde, in ihrem Auftrag oder durch eine erfasste Unionsstelle einen Tatbestand der Nr. 6, etwa die Bewertung der Verlässlichkeit von Beweismitteln?",
    ],
    [
      "Migration, Asyl und Grenzkontrolle",
      "Erfüllt der Behördeneinsatz einen Tatbestand der Nr. 7, etwa die Unterstützung bei Asylentscheidungen, die Bewertung der Verlässlichkeit von Beweismitteln oder erfasste Risikobewertungen?",
    ],
    [
      "Rechtspflege und demokratische Prozesse",
      "Unterstützt es die Rechtsanwendung auf einen Einzelfall durch die Justiz oder vergleichbare alternative Streitbeilegung oder dient es der in Nr. 8 erfassten Beeinflussung von Wahlen oder Abstimmungen?",
    ],
  ];
  function exceptionTests(asylum = false) {
    const asylumDecision = asylum
      ? " Über den Schutzantrag entscheidet die zuständige Behörde im gesonderten Asylverfahren."
      : "";
    return pick(
      "Profiling und Risiko",
      "Welche Wirkung hat dieser in Anhang III gelistete Einsatz nach seiner Zweckbestimmung?",
      "6",
      yes(
        "Profiling natürlicher Personen",
        "Ein gelistetes System, das persönliche Aspekte natürlicher Personen automatisiert im Sinne des Art. 3 Nr. 52 bewertet, ist nach Art. 6 Abs. 3 hochriskant." +
          asylumDecision,
      ),
      yes(
        "Erhebliches Risiko für Gesundheit, Sicherheit oder Grundrechte",
        "Das gelistete System ist hochriskant. Die Ausnahme des Art. 6 Abs. 3 greift nicht." +
          asylumDecision,
      ),
      way(
        "Kein Profiling und kein erhebliches Risiko",
        pick(
          "Aufgabe nach Art. 6 Abs. 3",
          "Welche Aufgabe erfüllt das System ohne wesentlichen Einfluss auf die Entscheidung?",
          "6",
          no(
            "Eng gefasste Verfahrensaufgabe",
            "Bei zulässiger Ausnahme die Bewertung vorab dokumentieren und das System nach Art. 49 Abs. 2 registrieren.",
          ),
          no(
            "Verbesserung einer bereits abgeschlossenen menschlichen Tätigkeit",
            "Bei zulässiger Ausnahme gelten die Dokumentations- und Registrierungspflichten nach Art. 6 Abs. 4.",
          ),
          no(
            "Erkennt Muster oder Abweichungen in abgeschlossenen Entscheidungen, ohne diese ohne angemessene menschliche Prüfung zu ersetzen oder zu beeinflussen",
            "Bei zulässiger Ausnahme gelten die Dokumentations- und Registrierungspflichten nach Art. 6 Abs. 4.",
          ),
          no(
            "Vorbereitende Aufgabe für eine gelistete Bewertung",
            "Bei zulässiger Ausnahme gelten die Dokumentations- und Registrierungspflichten nach Art. 6 Abs. 4.",
          ),
          yes(
            "Keine der vier gesetzlich genannten Aufgaben",
            "Der gelistete Einsatz ist hochriskant. Die besondere Ausnahme nach Art. 6 Abs. 3 ist nicht erfüllt." +
              asylumDecision,
          ),
        ),
      ),
    );
  }
  function listedUse() {
    return [
      pick(
        "Gelistete Zweckbestimmung",
        "Welchen konkreten Einsatz beschreibt Anhang III?",
        "Anhang III",
        ...annexCases.map(([label, question]) =>
          way(label, q("Listenmerkmal erfüllt", question, "Anhang III")),
        ),
        no("Keiner der gelisteten Einsätze"),
      ),
      exceptionTests(),
    ];
  }
  function productTests() {
    return [
      pick(
        "Produktrecht nach Anhang I",
        "Welche Harmonisierungsregel gilt für das Produkt?",
        "Anhang I",
        yes("Abschnitt A, etwa Medizinprodukte, Spielzeug oder Aufzüge"),
        yes("Abschnitt B, etwa Fahrzeuge, Luftfahrt oder Maschinen"),
        no("Kein Rechtsakt des Anhangs I einschlägig"),
      ),
      pick(
        "Rolle des KI-Systems",
        "Ist das System selbst Produkt oder hat es eine Sicherheitsfunktion?",
        "6",
        yes("Das KI-System ist selbst das erfasste Produkt"),
        yes(
          "Sicherheitsbauteil, dessen Ausfall oder Fehlfunktion Gesundheit und Sicherheit gefährden würde",
        ),
        way(
          "Anderes mögliches Sicherheitsbauteil",
          q(
            "Sicherheitsfunktion",
            "Ist das System nach seinem Zweck ein Sicherheitsbauteil nach Art. 3 Nr. 14 und Art. 6 Abs. 1a und 1b?",
            "6",
            [ref("3")],
          ),
        ),
        no(
          "Ausschließlich nicht sicherheitsrelevante Unterstützung, Optimierung, Automatisierung oder Qualitätskontrolle",
        ),
      ),
      pick(
        "Konformitätsbewertung durch Dritte",
        "Welche Bewertung verlangt das Produktrecht für das Inverkehrbringen oder die Inbetriebnahme?",
        "6",
        yes(
          "Drittbewertung vorgeschrieben, jedenfalls auch wegen Gesundheits- oder Sicherheitsrisiken",
        ),
        no(
          "Drittbewertung ausschließlich wegen anderer Risiken, etwa störender Funkfrequenzen ohne Gesundheits- oder Sicherheitsbezug",
        ),
        no("Keine vorgeschriebene Drittbewertung"),
      ),
    ];
  }
  add(
    "6",
    "Art. 6 Abs. 1 bis 4 mit Anhängen I und III KI-VO",
    "Hochrisiko-KI nach Zweckbestimmung einstufen",
    "Erfüllt das System nach seiner Zweckbestimmung eine der Hochrisiko-Kategorien der KI-Verordnung?",
    "Das System ist nach Art. 6 als Hochrisiko-KI einzuordnen. Für konkrete Pflichten sind insbesondere Art. 2, 111 und 113 maßgeblich.",
    [
      system(),
      pick(
        "Einordnungsweg",
        "Welcher Bezug kommt für dieses System in Betracht? Eine Tätigkeit in einem sensiblen Bereich allein genügt nicht.",
        "6",
        way("Gelisteter Einsatz nach Anhang III", ...listedUse()),
        way("Produkt oder Sicherheitsbauteil nach Anhang I", ...productTests()),
        way("Beide Einordnungswege kommen in Betracht", {
          label: "Mindestens ein Einordnungsweg erfüllt",
          any: [
            { label: "Produkt nach Anhang I", all: productTests() },
            { label: "Verwendung nach Anhang III", all: listedUse() },
          ],
        }),
        no("Weder produktbezogene noch gelistete Zweckbestimmung"),
      ),
    ],
  );

  add(
    "Anhang III",
    "Anhang III Nr. 7 Buchst. c i. V. m. Art. 6 Abs. 2 bis 4 KI-VO",
    "Hochrisiko-KI im Asylverfahren einstufen",
    "Ist die geplante KI-Unterstützung der Asylbehörde ein Hochrisiko-Einsatz nach Anhang III Nr. 7 Buchstabe c?",
    "Die behördliche Unterstützung erfüllt die Hochrisiko-Kategorie. Zuständigkeit und Sachentscheidung über den Schutzantrag richten sich eigenständig nach Asylrecht.",
    [
      system(),
      q(
        "Zuständige Stelle",
        "Wird das System bestimmungsgemäß von einer zuständigen Behörde, in deren Namen oder durch eine erfasste Stelle der Union eingesetzt?",
        "Anhang III",
      ),
      pick(
        "Aufgabe im Einzelfall",
        "Welche Unterstützung erhält die Behörde?",
        "Anhang III",
        yes(
          "Prüfung der Berechtigung auf Asyl oder einer damit verbundenen Beschwerde",
        ),
        yes(
          "Bewertung der Verlässlichkeit von Beweismitteln für diese Prüfung",
        ),
        yes("Vorbereitung einer Bewertung im konkreten Antragsverfahren"),
        no(
          "Nur allgemeine Termin- oder Aktenverwaltung ohne Bezug zur inhaltlichen Bewertung",
          "Die allgemeine Büroorganisation erfüllt Anhang III Nr. 7 Buchstabe c für sich genommen nicht.",
        ),
      ),
      exceptionTests(true),
    ],
    {
      kette: [
        {
          law,
          id: "Anhang III",
          rolle: "Behördliche Verwendung bei Asylentscheidungen",
        },
        {
          law,
          id: "6",
          rolle:
            "Einstufung, Profiling und Ausnahme für vorbereitende Aufgaben",
        },
        {
          law: "AsylVfVO",
          id: "79",
          rolle: "Eigenständiges Asylverfahren und Übergangsrecht",
        },
      ],
    },
  );

  function dateGate(date, effect) {
    return pick(
      "Prüfdatum",
      "In welchen Zeitraum fällt der zu beurteilende Vorgang?",
      "113",
      {
        ...no("Vor dem " + date),
        negativeConclusion:
          "Der Geltungsbeginn oder Übergangsstichtag am " +
          date +
          " ist zum gewählten Prüfzeitpunkt noch nicht erreicht.",
      },
      yes("Ab dem " + date, effect),
    );
  }
  const listedDate = "2. Dezember 2027";
  const productDate = "2. August 2028";
  add(
    "113",
    "Art. 113 UAbs. 3 Buchst. c Ziff. i und ii KI-VO",
    "Geltungsbeginn der Hochrisiko-Regeln prüfen",
    "Ist für die gewählte Einstufung der Geltungsbeginn von Kapitel III Abschnitte 1 bis 3 erreicht? Bei doppelter Einstufung beide Kategorien einzeln prüfen.",
    "Der Geltungsbeginn der gewählten Hochrisiko-Regeln ist erreicht. Art. 111 regelt bestehende Systeme gesondert.",
    [
      pick(
        "Hochrisiko-Kategorie",
        "Welche Einstufung nach Art. 6 ist für die untersuchte Regel maßgeblich? Art. 6 Abs. 5 ist von der Verschiebung ausgenommen.",
        "113",
        way(
          "Gelistete Verwendung nach Anhang III",
          dateGate(
            listedDate,
            "Seit dem 2. Dezember 2027 gilt Kapitel III Abschnitte 1 bis 3 für Hochrisiko-KI nach Art. 6 Abs. 2 und Anhang III. Für Bestandsfälle ist Art. 111 zu prüfen.",
          ),
        ),
        way(
          "Produkt oder Sicherheitsbauteil nach Anhang I",
          dateGate(
            productDate,
            "Seit dem 2. August 2028 ist der Hochrisiko-Stichtag für Art. 6 Abs. 1 und Anhang I erreicht. Für den Umfang gelten insbesondere Art. 2 Abs. 2 und 13 sowie das Übergangsrecht nach Art. 111.",
          ),
        ),
        no(
          "Kein Hochrisiko-System nach Art. 6",
          "Andere Pflichten, etwa Art. 5 oder Art. 50, haben eigene Voraussetzungen und Fristen.",
        ),
      ),
    ],
  );

  add(
    "2",
    "Art. 2 Abs. 2 und 13 mit Anhang I KI-VO",
    "Unmittelbare Pflichten für ein Hochrisiko-Produkt bestimmen",
    "Gilt die ausgewählte KI-Pflicht unmittelbar für das nach Art. 6 Abs. 1 eingestufte Produkt?",
    "Die gewählte Vorschrift gilt für das Produkt im ermittelten Umfang, sobald ihr jeweiliger Geltungsbeginn erreicht ist.",
    [
      pick(
        "Harmonisierungsrecht",
        "Unter welchen Abschnitt des Anhangs I fällt das Hochrisiko-Produkt?",
        "Anhang I",
        way(
          "Abschnitt A",
          pick(
            "Betroffene Anforderung",
            "Greift eine Beschränkung der Anwendung nach Art. 2 Abs. 13?",
            "2",
            yes(
              "Keine Beschränkung der konkret geprüften Pflicht durch delegierten Rechtsakt",
            ),
            no(
              "Einschlägiger delegierter Rechtsakt beschränkt die geprüfte Pflicht im untersuchten Umfang",
              "Die Beschränkung für Art. 9 bis 15 oder 17 bis 25 setzt gleichwertigen oder höheren sektoralen Schutz ohne Absenkung des Gesamtschutzniveaus voraus.",
            ),
          ),
        ),
        way(
          "Abschnitt B, einschließlich Maschinen",
          pick(
            "Geprüfte Vorschrift",
            "Welche Regel soll unmittelbar auf das Produkt angewendet werden?",
            "2",
            yes("Art. 6 Abs. 1, Art. 60a oder Art. 102 bis 112"),
            way(
              "Reallabore nach Art. 57 bis 59",
              q(
                "Sektorale Übernahme",
                "Wurden die Anforderungen an Hochrisiko-KI im betreffenden sektoralen Harmonisierungsrecht übernommen?",
                "2",
              ),
            ),
            no(
              "Andere unmittelbar aus der KI-Verordnung abgeleitete Produktpflicht",
              "Für das Produkt ist das jeweilige sektorale Harmonisierungsrecht zu prüfen.",
            ),
          ),
        ),
        no("Kein nach Art. 6 Abs. 1 eingestuftes Produkt"),
      ),
    ],
  );
  add(
    "113",
    "Art. 113 UAbs. 2 und 3 i. V. m. Art. 111 Abs. 3 und 4 KI-VO",
    "Geltungsbeginn weiterer KI-Pflichten prüfen",
    "Ist der für die gewählte Vorschrift geltende Stichtag erreicht?",
    "Der zeitliche Anwendungsbeginn der ausgewählten Regel ist erreicht.",
    [
      pick(
        "Gegenstand der Regel",
        "Wofür soll der Geltungsbeginn bestimmt werden?",
        "113",
        way(
          "Ursprüngliche Kapitel I und II, insbesondere die ursprünglichen Verbote des Art. 5",
          dateGate(
            "2. Februar 2025",
            "Die ursprünglichen Vorschriften der Kapitel I und II gelten ab dem 2. Februar 2025.",
          ),
        ),
        way(
          "Neue Verbote nach Art. 5 Abs. 1 Buchst. ba und bb nebst Abs. 1a und 1b",
          dateGate(
            "2. Dezember 2026",
            "Die neuen Verbote für bestimmte künstlich erzeugte intime bzw. missbrauchsbezogene Inhalte gelten ab dem 2. Dezember 2026.",
          ),
        ),
        way(
          "Kapitel V zu KI-Modellen mit allgemeinem Verwendungszweck",
          pick(
            "Zeitpunkt des Inverkehrbringens",
            "Wann wurde das Modell auf den Markt gebracht?",
            "111",
            way(
              "Vor dem 2. August 2025",
              dateGate(
                "2. August 2027",
                "Für das Bestandsmodell ist der Umstellungsstichtag nach Art. 111 Abs. 3 erreicht.",
              ),
            ),
            way(
              "Ab dem 2. August 2025",
              dateGate(
                "2. August 2025",
                "Kapitel V gilt für erfasste Neumodelle ab dem 2. August 2025.",
              ),
            ),
          ),
        ),
        way(
          "Kapitel III Abschnitt 4, Kapitel VII, Kapitel XII außer Art. 101 oder Art. 78",
          dateGate(
            "2. August 2025",
            "Die gewählte Regelgruppe gilt grundsätzlich ab dem 2. August 2025.",
          ),
        ),
        way(
          "Art. 102 bis 110 zu sektoralen Rechtsakten",
          dateGate(
            "27. Juli 2026",
            "Art. 102 bis 110 gelten ab dem 27. Juli 2026.",
          ),
        ),
        way(
          "Art. 50 Abs. 2 · Kennzeichnung durch Anbieter synthetischer Inhalte",
          pick(
            "Inverkehrbringen des Systems",
            "Wann wurde das von Art. 50 Abs. 2 erfasste System in Verkehr gebracht?",
            "111",
            way(
              "Vor dem 2. August 2026",
              dateGate(
                "2. Dezember 2026",
                "Für das Bestandssystem muss der Anbieter Art. 50 Abs. 2 bis zum 2. Dezember 2026 nachkommen.",
              ),
            ),
            way(
              "Ab dem 2. August 2026",
              dateGate(
                "2. August 2026",
                "Für das neue System gilt die Kennzeichnungspflicht nach Maßgabe des Art. 50 Abs. 2.",
              ),
            ),
          ),
        ),
        way(
          "Sonstige Transparenzpflicht nach Art. 50 oder Art. 101",
          dateGate(
            "2. August 2026",
            "Hier greift der allgemeine Geltungsbeginn am 2. August 2026.",
          ),
        ),
      ),
    ],
  );

  function existingHighRisk(date) {
    return [
      q(
        "Bestand vor dem Stichtag",
        "Wurde das System vor dem " +
          date +
          " rechtmäßig in Verkehr gebracht oder in Betrieb genommen? Erwägungsgrund 39 des Digital-Omnibus erfasst auch unveränderte Einheiten derselben Art und desselben Modells.",
        "111",
      ),
      pick(
        "Änderung oder Behördenverwendung",
        "Welche Situation liegt am Prüfdatum vor?",
        "111",
        yes(
          "Seit dem Stichtag erheblich in der Konzeption verändert",
          "Die erhebliche Änderung nach dem jeweiligen Geltungsbeginn löst die Anwendung der einschlägigen Anforderungen auf das Bestandssystem aus.",
        ),
        way(
          "Unverändert, bestimmungsgemäß für Behörden",
          dateGate(
            "2. August 2030",
            "Für Anbieter und Betreiber des zur Behördenverwendung bestimmten Systems ist der Erfüllungsstichtag am 2. August 2030 erreicht.",
          ),
        ),
        no(
          "Unverändert, ohne bestimmungsgemäße Behördenverwendung",
          "Art. 111 Abs. 2 erfasst das unveränderte Bestandssystem grundsätzlich erst bei erheblicher konzeptioneller Änderung. Die Verbote des Art. 5 behalten ihren eigenen Geltungsbeginn.",
        ),
      ),
    ];
  }
  add(
    "111",
    "Art. 111 Abs. 1 bis 4 i. V. m. Art. 113 KI-VO",
    "Übergangsrecht für bestehende KI-Systeme prüfen",
    "Ist für den ausgewählten Bestandsfall die Umstellungspflicht fällig oder durch eine erhebliche Änderung ausgelöst?",
    "Die Übergangsregel verlangt die Erfüllung der einschlägigen Anforderungen.",
    [
      pick(
        "Bestandsfall",
        "Welche Art System oder Modell wird geprüft? Die Verbote nach Art. 5 gesondert prüfen.",
        "111",
        way(
          "Hochrisiko-KI nach Anhang III außerhalb der IT-Großsysteme",
          ...existingHighRisk(listedDate),
        ),
        way(
          "Hochrisiko-Produkt nach Anhang I außerhalb der IT-Großsysteme",
          ...existingHighRisk(productDate),
        ),
        way(
          "Komponente eines IT-Großsystems nach Anhang X",
          q(
            "Frühere Markteinführung oder Inbetriebnahme",
            "Handelt es sich um den von Art. 111 Abs. 1 erfassten Bestand vor dem 2. August 2027?",
            "111",
            [ref("Anhang X")],
          ),
          dateGate(
            "31. Dezember 2030",
            "Für die betroffene Komponente eines IT-Großsystems ist der Erfüllungsstichtag am 31. Dezember 2030 erreicht.",
          ),
        ),
        way(
          "Früheres KI-Modell mit allgemeinem Verwendungszweck",
          q(
            "Bestandsmodell",
            "Wurde das Modell vor dem 2. August 2025 in Verkehr gebracht?",
            "111",
          ),
          dateGate(
            "2. August 2027",
            "Für Anbieter des früheren Modells ist der Erfüllungsstichtag am 2. August 2027 erreicht.",
          ),
        ),
        way(
          "Früheres System für synthetische Inhalte",
          q(
            "Bestandssystem für synthetische Inhalte",
            "Wurde das System vor dem 2. August 2026 in Verkehr gebracht und erzeugt es synthetische Audio-, Bild-, Video- oder Textinhalte im Sinne von Art. 50 Abs. 2?",
            "111",
            [ref("50")],
          ),
          dateGate(
            "2. Dezember 2026",
            "Für den Anbieter ist der Übergangsstichtag zur Einhaltung von Art. 50 Abs. 2 erreicht.",
          ),
        ),
      ),
    ],
  );
  window.GRUNDLAGEN_KI = [
    { label: "KI-Verordnung · Einstufung und Geltungsbeginn", items: entries },
  ];
})();
