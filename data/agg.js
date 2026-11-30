// Fachpfade zum Allgemeinen Gleichbehandlungsgesetz. Die Auswahl wertet nur die Angaben des Menschen aus.
(() => {
  "use strict";
  const registry = (window.KLICK_PFADE ||= {});
  const work = { label: "AGG · Arbeitsverhältnis und Bewerbung", items: [] };
  const civil = { label: "AGG · Verträge und Dienstleistungen", items: [] };
  const procedure = { label: "AGG · Gerichtliche Durchsetzung", items: [] };
  const workProfile = "agg-arbeit";
  const civilProfile = "agg-zivil";
  const laborDecision = {
    label: "BAG, 25. Juli 2024 · 8 AZR 21/23, Fristbeginn bei Bewerbungen",
    url: "https://www.bundesarbeitsgericht.de/entscheidung/8-azr-21-23/",
  };
  const civilHandbook = {
    label:
      "Antidiskriminierungsstelle des Bundes · Handbuch Rechtlicher Diskriminierungsschutz, Kapitel III",
    url: "https://www.antidiskriminierungsstelle.de/SharedDocs/Downloads/DE/publikationen/Handbuch_Diskriminierungsschutz/Kapitel_3.pdf?__blob=publicationFile&v=3",
  };
  const lawSource = (id, law = "AGG") => ({
    label: "§ " + id + " " + law,
    url:
      "https://www.gesetze-im-internet.de/" +
      law.toLowerCase() +
      "/__" +
      id +
      ".html",
  });
  const q = (label, question, ref, refs) => ({
    label,
    question,
    ref,
    ...(refs && { refs }),
  });
  const choice = (label, question, ref, ...branches) => ({
    label,
    question,
    ref,
    branches,
  });
  const way = (label, ...checks) => ({ label, checks });
  const pass = (label) => ({ label, outcome: "yes" });
  const fail = (label) => ({ label, outcome: "no" });
  const unresolved = (label, note) => ({ label, outcome: "unknown", note });
  function add(
    group,
    id,
    basis,
    title,
    obersatz,
    conclusion,
    checks,
    sources,
    options = {},
  ) {
    const { law = "AGG", claim = true, relationsprofil } = options;
    const byNorm = (registry[law] ||= {});
    (byNorm[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      sources,
      ...(relationsprofil && { relationsprofil }),
      ...(law !== "AGG" && { ergaenzung: true }),
    });
    group.items.push({ law, id, basis, label: title, path: title, claim });
  }

  function employee() {
    return q(
      "Beteiligte im Arbeitsleben",
      "Geht es um ein privatrechtliches Arbeits- oder Ausbildungsverhältnis, auch bei Bewerbung, früherer Beschäftigung, Leiharbeit oder Arbeitnehmerähnlichkeit? Bei Selbständigen und Organmitgliedern Zugang und Aufstieg nach § 6 Abs. 3 sowie den Rechtsweg gesondert prüfen. Für öffentlich-rechtliche Dienstverhältnisse gilt § 24.",
      "AGG:6",
      ["AGG:24"],
    );
  }
  const employmentGrounds =
    "rassistischer Zuschreibung, ethnischer Herkunft, Geschlecht, Religion oder Weltanschauung, Behinderung, Alter oder sexueller Identität";
  function harassment() {
    return q(
      "Belästigung wegen eines geschützten Merkmals",
      "Hat ein unerwünschtes Verhalten wegen eines geschützten Merkmals sowohl eine Würdeverletzung als auch ein feindliches, erniedrigendes oder beleidigendes Umfeld bezweckt oder bewirkt?",
      "AGG:3",
      ["AGG:1"],
    );
  }
  function sexualHarassment() {
    return q(
      "Sexuelle Belästigung im Arbeitsleben",
      "Hat ein unerwünschtes sexuell bestimmtes Verhalten die Würde der betroffenen Person verletzt oder diese Verletzung bezweckt?",
      "AGG:3",
    );
  }
  function treatment(atWork) {
    return choice(
      "Form der Benachteiligung",
      "Wie hat sich die Benachteiligung gezeigt?",
      "AGG:3",
      way(
        "Unmittelbar schlechter behandelt",
        q(
          "Vergleich und Grund",
          "Wurde die Person wegen des geschützten Grundes ungünstiger behandelt als eine andere in vergleichbarer Lage behandelt wurde oder würde?" +
            (atWork
              ? " Dazu gehört auch die Benachteiligung wegen Schwangerschaft oder Mutterschaft."
              : ""),
          "AGG:3",
        ),
      ),
      way(
        "Scheinbar neutrales Kriterium",
        q(
          "Besonderer Nachteil",
          "Kann die scheinbar neutrale Regel die betroffene Gruppe im Vergleich zu anderen besonders benachteiligen?",
          "AGG:3",
        ),
        q(
          "Regel sachlich ungerechtfertigt",
          "Fehlt ein rechtmäßiges Ziel oder ist das Mittel zur Erreichung dieses Ziels unangemessen oder entbehrlich?",
          "AGG:3",
        ),
      ),
      way("Belästigendes Umfeld", harassment()),
      ...(atWork ? [way("Sexuelle Belästigung", sexualHarassment())] : []),
      way(
        "Anweisung zur Benachteiligung",
        q(
          "Diskriminierende Anweisung",
          "Hat jemand angewiesen, die Person wegen des geschützten Grundes zu benachteiligen?",
          "AGG:3",
        ),
      ),
      fail("Keine dieser Benachteiligungsformen"),
    );
  }
  function workJustification() {
    return choice(
      "Zulässige unterschiedliche Behandlung",
      "Welchen rechtlichen Grund führt der Arbeitgeber an?",
      "AGG:7",
      pass("Kein Rechtfertigungsgrund ersichtlich"),
      way(
        "Positive Maßnahme",
        q(
          "Nachteilsausgleich greift nicht",
          "Fehlt ein bestehender Nachteil, den die Maßnahme geeignet und angemessen verhindern oder ausgleichen kann?",
          "AGG:5",
        ),
      ),
      way(
        "Berufliche Anforderung",
        q(
          "Berufliche Rechtfertigung scheitert",
          "Fehlt eine wesentliche und entscheidende berufliche Anforderung aufgrund der Tätigkeit oder ihrer Bedingungen, ein rechtmäßiger Zweck oder die Angemessenheit der Anforderung?",
          "AGG:8",
        ),
      ),
      way(
        "Kirche oder Religionsgemeinschaft",
        q(
          "Kirchliche Anforderung trägt nicht",
          "Fehlt im konkreten Tätigkeitskontext eine nach dem Ethos der Einrichtung wesentliche, rechtmäßige und gerechtfertigte Anforderung oder ist die Loyalitätsanforderung unverhältnismäßig?",
          "AGG:9",
        ),
      ),
      way(
        "Altersunterschied",
        q(
          "Altersgrenze ungerechtfertigt",
          "Fehlt ein legitimes Ziel oder sind Altersgrenze oder eingesetzte Mittel zur Zielerreichung unangemessen oder entbehrlich?",
          "AGG:10",
        ),
      ),
      way(
        "Mehrere Gründe",
        q(
          "Mindestens ein Grund unzulässig",
          "Bleibt bei mehreren geschützten Gründen mindestens eine Benachteiligung ohne tragfähige Rechtfertigung?",
          "AGG:4",
          ["AGG:5", "AGG:8", "AGG:9", "AGG:10"],
        ),
      ),
    );
  }
  function workViolation() {
    return [
      employee(),
      q(
        "Bezug zum Arbeitsverhältnis",
        "Betrifft der Vorgang insbesondere Bewerbung, Aufstieg, Ausbildung, Entgelt oder Arbeitsbedingungen? Bei einer Kündigung ist ihre Wirksamkeit gesondert nach dem Kündigungsschutzrecht zu prüfen.",
        "AGG:2",
        ["AGG:11"],
      ),
      q(
        "Geschützter Grund",
        "Besteht ein Zusammenhang mit " +
          employmentGrounds +
          "? Auch eine bloß zugeschriebene Eigenschaft kann genügen.",
        "AGG:1",
        ["AGG:7"],
      ),
      treatment(true),
      workJustification(),
      q(
        "Verstoß des Arbeitgebers",
        "Hat der Arbeitgeber selbst das Verbot verletzt, ist ihm das Handeln zuzurechnen oder hat er seine eigene Schutzpflicht verletzt, etwa bei Übergriffen durch Dritte?",
        "AGG:7",
        ["AGG:12"],
      ),
    ];
  }
  function laborDeadline() {
    return choice(
      "Geltendmachung beim Arbeitgeber",
      "Welche Frist war für die schriftliche Geltendmachung maßgeblich?",
      "AGG:15",
      way(
        "Bewerbung oder beruflicher Aufstieg",
        q(
          "Zwei Monate ab Ablehnung und Kenntnis",
          "Ging die schriftliche Geltendmachung binnen zwei Monaten nach Zugang der Ablehnung zu oder ist diese Frist noch offen? Bei späterer Kenntnis beginnt sie frühestens mit Kenntnis der Tatsachen, die auf die Benachteiligung schließen lassen.",
          "AGG:15",
        ),
      ),
      way(
        "Andere Benachteiligung",
        q(
          "Zwei Monate ab Kenntnis",
          "Ging die schriftliche Geltendmachung binnen zwei Monaten ab Kenntnis der Benachteiligung zu oder ist die Frist noch offen?",
          "AGG:15",
        ),
      ),
      way(
        "Abweichende tarifliche Frist",
        q(
          "Tarifregel gewahrt",
          "Wurde der Anspruch innerhalb der anwendbaren tariflich vereinbarten Frist schriftlich geltend gemacht oder ist diese Frist noch offen?",
          "AGG:15",
        ),
      ),
    );
  }
  function actionDeadline() {
    return choice(
      "Klagefrist der Entschädigung",
      "Wie steht es um die Klage nach der schriftlichen Geltendmachung?",
      "ArbGG:61b",
      pass("Klage binnen drei Monaten erhoben"),
      pass("Dreimonatsfrist läuft noch"),
      pass("Noch keine schriftliche Geltendmachung und deren Frist ist offen"),
      fail("Dreimonatsfrist ohne rechtzeitige Klage abgelaufen"),
    );
  }
  function collectiveAgreement() {
    return choice(
      "Kollektivrechtliche Vereinbarung",
      "Beruht die Benachteiligung auf der Anwendung einer kollektivrechtlichen Vereinbarung durch den Arbeitgeber?",
      "AGG:15",
      pass("Keine solche Anwendung"),
      way(
        "Anwendung einer kollektivrechtlichen Vereinbarung",
        q(
          "Vorsatz oder grobe Fahrlässigkeit",
          "Handelte der Arbeitgeber bei der Anwendung vorsätzlich oder grob fahrlässig? § 15 Abs. 3 enthält hierfür eine besondere Haftungsregel.",
          "AGG:15",
        ),
      ),
      unresolved(
        "Reichweite des Haftungsprivilegs streitig",
        "Die Anwendungsvoraussetzungen und unionsrechtliche Reichweite des § 15 Abs. 3 sind gesondert zu klären.",
      ),
    );
  }
  const laborSources = [
    lawSource("15"),
    lawSource("7"),
    lawSource("3"),
    lawSource("24"),
    laborDecision,
  ];
  const money = (label, conclusion) => ({ label, outcome: "yes", conclusion });
  add(
    work,
    "13",
    "§ 13 Abs. 1 AGG",
    "Beschwerde über eine Benachteiligung",
    "Kann sich die beschäftigte Person bei der zuständigen Stelle ihres Betriebs, Unternehmens oder ihrer Dienststelle beschweren?",
    "Die Person kann sich bei der zuständigen Stelle beschweren. Nach Eingang muss die Stelle die Beschwerde prüfen und der Person das Ergebnis mitteilen.",
    [
      q(
        "Beschäftigte Person",
        "Gehört die betroffene Person zum geschützten Beschäftigtenkreis?",
        "AGG:6",
      ),
      q(
        "Empfundene Benachteiligung",
        "Fühlt sie sich im Zusammenhang mit dem Beschäftigungsverhältnis wegen " +
          employmentGrounds +
          " durch Arbeitgeber, Vorgesetzte, Beschäftigte oder Dritte benachteiligt?",
        "AGG:13",
        ["AGG:1"],
      ),
    ],
    [lawSource("13"), lawSource("6")],
    { claim: false, relationsprofil: "materiell" },
  );
  add(
    work,
    "14",
    "§ 14 AGG",
    "Arbeit zum Schutz vor Belästigung einstellen",
    "Darf die betroffene Person die Arbeit zum eigenen Schutz unter Fortzahlung des Entgelts einstellen?",
    "Die Person darf ihre Arbeit im erforderlichen Umfang zum Schutz vor der Belästigung einstellen und behält den Entgeltanspruch.",
    [
      q(
        "Beschäftigte Person am Arbeitsplatz",
        "Ist die Person als Beschäftigte an ihrem Arbeitsplatz betroffen?",
        "AGG:6",
      ),
      choice(
        "Art des Übergriffs",
        "Was ist am Arbeitsplatz geschehen?",
        "AGG:14",
        way("Belästigung wegen geschützten Merkmals", harassment()),
        way("Sexuelle Belästigung", sexualHarassment()),
        fail("Andere Benachteiligung"),
      ),
      choice(
        "Reaktion des Arbeitgebers",
        "Wie reagierte der Arbeitgeber auf die Belästigung?",
        "AGG:14",
        pass("Keine Abhilfe ergriffen"),
        pass("Offensichtlich ungeeignete Maßnahme"),
        fail("Geeignete oder nicht offensichtlich ungeeignete Maßnahme"),
      ),
      q(
        "Zum Schutz erforderlich",
        "Ist die Einstellung der Tätigkeit gerade in diesem Umfang zum Schutz der betroffenen Person erforderlich?",
        "AGG:14",
        ["AGG:12"],
      ),
    ],
    [lawSource("14"), lawSource("3"), lawSource("12")],
    { claim: false, relationsprofil: "materiell" },
  );
  add(
    work,
    "15",
    "§ 15 Abs. 1 i. V. m. § 7 Abs. 1 AGG",
    "Schadensersatz wegen Benachteiligung im Arbeitsleben",
    "Kann die betroffene Person vom Arbeitgeber Ersatz ihres Vermögensschadens wegen einer Benachteiligung im arbeitsvertraglichen Bereich verlangen?",
    "Der Arbeitgeber schuldet Ersatz des durch die Benachteiligung verursachten Vermögensschadens.",
    [
      ...workViolation(),
      q(
        "Vermögensschaden",
        "Ist durch den Verstoß ein bezifferbarer Vermögensnachteil entstanden, etwa ein Verdienstverlust bei sonst sicherer Einstellung?",
        "AGG:15",
      ),
      q(
        "Vertretenmüssen",
        "Hat der Arbeitgeber die Pflichtverletzung zu vertreten, insbesondere durch eigenes oder zurechenbares Verschulden?",
        "AGG:15",
      ),
      laborDeadline(),
    ],
    laborSources,
    { relationsprofil: workProfile },
  );
  add(
    work,
    "15",
    "§ 15 Abs. 2 i. V. m. § 7 Abs. 1 AGG",
    "Entschädigung wegen Benachteiligung im Arbeitsleben",
    "Kann die betroffene Person vom Arbeitgeber eine angemessene Geldentschädigung für die Benachteiligung im arbeitsvertraglichen Bereich verlangen?",
    "Der Arbeitgeber schuldet eine angemessene Entschädigung in Geld.",
    [
      ...workViolation(),
      q(
        "Immaterieller Nachteil",
        "Hat die Person durch die Benachteiligung einen immateriellen Nachteil erlitten, etwa die diskriminierende Ausschließung von der Auswahl?",
        "AGG:15",
      ),
      collectiveAgreement(),
      laborDeadline(),
      actionDeadline(),
      choice(
        "Höchstbetrag bei Nichteinstellung",
        "Was hätte eine benachteiligungsfreie Auswahl ergeben?",
        "AGG:15",
        money(
          "Person wäre auch dann nicht eingestellt worden",
          "Der Arbeitgeber schuldet eine angemessene Entschädigung von höchstens drei Monatsgehältern.",
        ),
        money(
          "Person wäre eingestellt worden",
          "Der Arbeitgeber schuldet eine angemessene Entschädigung. Die Dreimonatsgrenze greift hier nicht.",
        ),
        money(
          "Es geht um einen anderen Nachteil als Nichteinstellung",
          "Der Arbeitgeber schuldet eine angemessene Entschädigung. § 15 Abs. 2 Satz 2 begrenzt diesen Fall nicht.",
        ),
        money(
          "Anspruchsgrund prüfen, Auswahlverlauf offen",
          "Der Entschädigungsanspruch besteht dem Grunde nach. Ob bei der Nichteinstellung eine Obergrenze von drei Monatsgehältern greift, ist offen.",
        ),
      ),
    ],
    [...laborSources, lawSource("61b", "ArbGG")],
    { relationsprofil: workProfile },
  );

  function massMarket() {
    return q(
      "Massengeschäft oder vergleichbares Geschäft",
      "Kommt diese Art Vertrag regelmäßig vielfach zu ähnlichen Bedingungen ohne oder mit nur nachrangigem Ansehen der Person zustande? Bei dauerhafter Wohnraumvermietung mit höchstens 50 Wohnungen ist das in der Regel zu verneinen.",
      "AGG:19",
    );
  }
  function marketScope() {
    return choice(
      "Grund und Anwendungsbereich",
      "Woran knüpft die Benachteiligung im Zivilrechtsverkehr an?",
      "AGG:19",
      way(
        "Rassistische Zuschreibung oder ethnische Herkunft",
        choice(
          "Geschäft nach § 19 Abs. 1 oder 2",
          "Um welchen Vertrag geht es?",
          "AGG:19",
          way(
            "Öffentlich angebotene Güter oder Dienstleistungen einschließlich Wohnraum",
            q(
              "Öffentliches Angebot",
              "War das Gut oder die Dienstleistung einschließlich Wohnraum der Öffentlichkeit zugänglich? § 19 Abs. 2 erfasst auch kleinere Vermieter.",
              "AGG:2",
              ["AGG:19"],
            ),
          ),
          way(
            "Sozialschutz, soziale Vergünstigungen oder Bildung",
            q(
              "Zivilrechtlicher Zugang",
              "Geht es um ein zivilrechtliches Schuldverhältnis in einem der Bereiche des § 2 Abs. 1 Nr. 5 bis 7?",
              "AGG:2",
            ),
          ),
          way("Sonstiges Massengeschäft", massMarket()),
          pass("Privatrechtliche Versicherung"),
          fail("Keines dieser Geschäfte"),
        ),
      ),
      way(
        "Geschlecht, Religion, Behinderung, Alter oder sexuelle Identität",
        choice(
          "Geschäft nach § 19 Abs. 1",
          "Welche Art Geschäft liegt vor?",
          "AGG:19",
          way(
            "Massengeschäft oder vergleichbares Geschäft",
            massMarket(),
            q(
              "Keine sachliche Rechtfertigung",
              "Fehlt ein tragfähiger sachlicher Grund nach § 20 Abs. 1, etwa Gefahrenabwehr, Schutz der Intimsphäre, zulässige besondere Vorteile oder Religionsausübung?",
              "AGG:20",
            ),
          ),
          way(
            "Privatrechtliche Versicherung",
            choice(
              "Versicherungsbedingungen",
              "Welcher Unterschied in den Versicherungsbedingungen ist betroffen?",
              "AGG:20",
              pass(
                "Kosten für Schwangerschaft oder Mutterschaft verändern Prämie oder Leistung",
              ),
              pass(
                "Seit dem 21. Dezember 2012 begründeter Vertrag mit individuell geschlechtsabhängiger Prämie oder Leistung",
              ),
              way(
                "Religion, Behinderung, Alter oder sexuelle Identität",
                q(
                  "Unzulässige Kalkulation",
                  "Fehlt der unterschiedlichen Behandlung eine anerkannte risikoadäquate Kalkulation, insbesondere auf versicherungsmathematischer Grundlage?",
                  "AGG:20",
                ),
              ),
              unresolved(
                "Altvertrag oder andere geschlechtsbezogene Bedingung",
                "Übergangsvorschriften und Art der geschlechtsbezogenen Unterscheidung gesondert prüfen.",
              ),
            ),
          ),
          fail("Sonstiges individuelles Geschäft"),
        ),
      ),
      fail("Nur Weltanschauung oder anderer von § 19 nicht erfasster Grund"),
    );
  }
  function civilExclusions() {
    return choice(
      "Ausnahme oder besondere Fördermaßnahme",
      "Welche Ausnahme wird im konkreten Fall geltend gemacht?",
      "AGG:19",
      pass("Keine Ausnahme ersichtlich"),
      fail("Familien- oder erbrechtliches Schuldverhältnis"),
      way(
        "Persönliches Nähe- oder Vertrauensverhältnis",
        q(
          "Keine besondere persönliche Nähe",
          "Fehlt ein besonderes Nähe- oder Vertrauensverhältnis zwischen den Parteien oder ihren Angehörigen? Gemeinsames Wohnen auf demselben Grundstück kann dafür sprechen.",
          "AGG:19",
        ),
      ),
      way(
        "Sozial ausgewogene Wohnraumvergabe",
        q(
          "Wohnungspolitische Rechtfertigung scheitert",
          "Trägt § 19 Abs. 3 die Vergabe bei unionsrechtskonformer Auslegung nicht? Eine pauschale Quote für bestimmte ethnische Gruppen genügt nicht.",
          "AGG:19",
          ["AGG:5"],
        ),
      ),
      way(
        "Maßnahme zum Nachteilsausgleich",
        q(
          "Keine zulässige Fördermaßnahme",
          "Fehlen ein auszugleichender bestehender Nachteil oder Eignung und Angemessenheit der Fördermaßnahme?",
          "AGG:5",
        ),
      ),
      way(
        "Mehrere Ausnahmen werden geltend gemacht",
        q(
          "Keine Ausnahme trägt",
          "Scheitern sämtliche einschlägigen Ausnahmen nach §§ 5, 19 und 20, auch bei der Prüfung mehrerer Merkmale nach § 4?",
          "AGG:19",
          ["AGG:4", "AGG:5", "AGG:20"],
        ),
      ),
    );
  }
  function civilViolation() {
    return [
      q(
        "Beteiligte und Vertrag",
        "Wendet sich die betroffene Person gegen die Gegenseite eines privaten Schuldverhältnisses, für das die §§ 19 bis 21 zeitlich gelten? Bei Altverträgen und ihrer späteren Änderung die Übergänge nach § 33 prüfen.",
        "AGG:19",
        ["AGG:33"],
      ),
      marketScope(),
      treatment(false),
      civilExclusions(),
    ];
  }
  function civilDeadline() {
    return choice(
      "Zweimonatsfrist",
      "Wann hat die betroffene Person den Anspruch gegenüber der Gegenseite geltend gemacht? § 21 Abs. 5 schreibt dafür keine besondere Form vor.",
      "AGG:21",
      pass("Innerhalb von zwei Monaten geltend gemacht"),
      pass("Die Zweimonatsfrist ist noch offen"),
      way(
        "Erst nach Fristablauf",
        q(
          "Unverschuldete Verhinderung",
          "War die betroffene Person ohne eigenes Verschulden daran gehindert, den Anspruch rechtzeitig geltend zu machen?",
          "AGG:21",
        ),
      ),
      fail("Frist schuldhaft versäumt"),
    );
  }
  function civilFault(compensation) {
    return choice(
      "Vertretenmüssen",
      "Wie ist die Verantwortlichkeit der Gegenseite zu beurteilen?",
      "AGG:21",
      pass("Verstoß selbst verschuldet oder rechtlich zuzurechnen"),
      ...(compensation
        ? [
            way(
              "Kein Vertretenmüssen · Entschädigung streitig",
              choice(
                "Rechtliche Beurteilung",
                "Wie beurteilen Sie den Einfluss von § 21 Abs. 2 Satz 2 auf den Anspruch aus Satz 3?",
                "AGG:21",
                pass("Entschädigung ist in diesem Fall verschuldensunabhängig"),
                fail("Entschädigung setzt hier Vertretenmüssen voraus"),
                unresolved(
                  "Streitfrage offenlassen",
                  "Die Rechtsfolge hängt hier von der Auslegung des § 21 Abs. 2 ab.",
                ),
              ),
            ),
          ]
        : [
            fail(
              "Gegenseite hat den Verstoß nach § 21 Abs. 2 Satz 2 nicht zu vertreten",
            ),
            unresolved(
              "Unionsrechtliche Reichweite im konkreten Fall offen",
              "Die Sanktionsanforderungen der anwendbaren Antidiskriminierungsrichtlinie gesondert prüfen.",
            ),
          ]),
    );
  }
  const civilSources = [
    lawSource("21"),
    lawSource("19"),
    lawSource("20"),
    lawSource("3"),
    lawSource("5"),
    lawSource("33"),
    civilHandbook,
  ];
  add(
    civil,
    "21",
    "§ 21 Abs. 1 Satz 1 i. V. m. § 19 AGG",
    "Beseitigung einer Benachteiligung im Zivilrechtsverkehr",
    "Kann die betroffene Person vom Benachteiligenden die Beseitigung einer fortdauernden Beeinträchtigung verlangen?",
    "Der Benachteiligende muss die fortdauernde Beeinträchtigung beseitigen.",
    [
      ...civilViolation(),
      q(
        "Fortdauernde Beeinträchtigung",
        "Besteht die beeinträchtigende Lage fort und kann der Anspruchsgegner sie beseitigen?",
        "AGG:21",
      ),
      civilDeadline(),
    ],
    civilSources,
    { relationsprofil: civilProfile },
  );
  add(
    civil,
    "21",
    "§ 21 Abs. 1 Satz 2 i. V. m. § 19 AGG",
    "Unterlassung einer Benachteiligung im Zivilrechtsverkehr",
    "Kann die betroffene Person verlangen, dass der Anspruchsgegner weitere Beeinträchtigungen unterlässt?",
    "Die betroffene Person kann die Unterlassung der konkret drohenden weiteren Beeinträchtigung verlangen.",
    [
      ...civilViolation(),
      q(
        "Weitere Beeinträchtigung zu besorgen",
        "Besteht nach dem Verstoß die konkrete Gefahr weiterer entsprechender Beeinträchtigungen?",
        "AGG:21",
      ),
      civilDeadline(),
    ],
    civilSources,
    { relationsprofil: civilProfile },
  );
  add(
    civil,
    "21",
    "§ 21 Abs. 2 Sätze 1 und 2 i. V. m. § 19 AGG",
    "Schadensersatz wegen Benachteiligung im Zivilrechtsverkehr",
    "Kann die betroffene Person ihren durch den Verstoß verursachten Vermögensschaden ersetzt verlangen?",
    "Der Benachteiligende schuldet Ersatz des durch den Verstoß verursachten Vermögensschadens.",
    [
      ...civilViolation(),
      q(
        "Vermögensschaden durch den Verstoß",
        "Ist ein Vermögensnachteil gerade durch die Benachteiligung entstanden, etwa höhere Kosten einer Ersatzunterkunft?",
        "AGG:21",
      ),
      civilFault(false),
      civilDeadline(),
    ],
    civilSources,
    { relationsprofil: civilProfile },
  );
  add(
    civil,
    "21",
    "§ 21 Abs. 2 Satz 3 i. V. m. § 19 AGG",
    "Entschädigung wegen Benachteiligung im Zivilrechtsverkehr",
    "Kann die benachteiligte Person wegen des immateriellen Nachteils eine angemessene Geldentschädigung verlangen?",
    "Die betroffene Person kann für den immateriellen Nachteil eine angemessene Entschädigung in Geld verlangen.",
    [
      ...civilViolation(),
      q(
        "Immaterieller Nachteil",
        "Hat der Verstoß die Person immateriell beeinträchtigt, etwa durch eine diskriminierende Zurückweisung oder Bloßstellung?",
        "AGG:21",
      ),
      civilFault(true),
      civilDeadline(),
    ],
    civilSources,
    { relationsprofil: civilProfile },
  );

  add(
    work,
    "7",
    "§ 7 Abs. 1 i. V. m. §§ 1, 3, 5 und 8 bis 10 AGG",
    "Benachteiligungsverbot im Arbeitsverhältnis",
    "Liegt eine dem Arbeitgeber zurechenbare, unzulässige Benachteiligung im arbeitsvertraglichen Bereich vor?",
    "Die Behandlung verstößt gegen das Benachteiligungsverbot im Arbeitsverhältnis.",
    workViolation(),
    [
      lawSource("7"),
      lawSource("3"),
      lawSource("5"),
      lawSource("8"),
      lawSource("9"),
      lawSource("10"),
      lawSource("12"),
      lawSource("24"),
    ],
    { claim: false, relationsprofil: "materiell" },
  );
  add(
    civil,
    "19",
    "§ 19 i. V. m. §§ 3, 5 und 20 AGG",
    "Benachteiligungsverbot im Zivilrechtsverkehr",
    "Ist das private Schuldverhältnis vom Verbot des § 19 AGG erfasst und wurde gegen das Verbot verstoßen?",
    "Der Geschäftsvorgang fällt unter § 19 AGG und verletzt das zivilrechtliche Benachteiligungsverbot.",
    civilViolation(),
    civilSources,
    { claim: false, relationsprofil: "materiell" },
  );

  add(
    procedure,
    "61b",
    "§ 61b Abs. 1 ArbGG i. V. m. § 15 Abs. 2 und 4 AGG",
    "Klagefrist für die arbeitsrechtliche Entschädigung",
    "Ist die besondere Klagefrist für eine arbeitsgerichtliche Entschädigungsklage gewahrt?",
    "Für die Entschädigungsklage ist die besondere Dreimonatsfrist gewahrt.",
    [
      q(
        "Entschädigung aus § 15 Abs. 2",
        "Wird vor dem Arbeitsgericht eine Entschädigung nach § 15 Abs. 2 AGG eingeklagt?",
        "AGG:15",
      ),
      q(
        "Schriftlich geltend gemacht",
        "Wurde der Entschädigungsanspruch unter Beachtung des § 15 Abs. 4 AGG schriftlich geltend gemacht? Eine Klage kann auch die Geltendmachung bewirken.",
        "AGG:15",
      ),
      q(
        "Rechtzeitige Klage",
        "Wurde die Klage innerhalb von drei Monaten nach schriftlicher Geltendmachung erhoben? Bei rechtzeitigem Eingang und demnächst erfolgender Zustellung § 167 ZPO berücksichtigen.",
        "ArbGG:61b",
        ["ZPO:167"],
      ),
    ],
    [
      lawSource("61b", "ArbGG"),
      lawSource("15"),
      lawSource("167", "ZPO"),
      laborDecision,
    ],
    { law: "ArbGG", claim: false, relationsprofil: "prozessfrage" },
  );
  add(
    procedure,
    "22",
    "§ 22 AGG",
    "Indizien und Beweislast bei Benachteiligung",
    "Greift im Streitfall die Beweiserleichterung für die betroffene Person?",
    "Die Gegenseite trägt die Beweislast dafür, dass kein Verstoß gegen die Bestimmungen zum Schutz vor Benachteiligung vorlag.",
    [
      q(
        "Indiztatsachen",
        "Sind konkrete Indiztatsachen unstreitig oder bewiesen?",
        "AGG:22",
      ),
      q(
        "Vermutungswirkung",
        "Lassen diese Tatsachen in der Gesamtschau eine Benachteiligung wegen eines geschützten Grundes vermuten?",
        "AGG:22",
        ["AGG:1"],
      ),
    ],
    [lawSource("22")],
    { claim: false, relationsprofil: "prozessfrage" },
  );

  window.GRUNDLAGEN_AGG = [work, civil, procedure];
})();
