// Asylverfahren, Schutzformen, gerichtlicher Rechtsschutz und Existenzsicherung.
(() => {
  "use strict";
  const paths = (window.KLICK_PFADE ||= {});
  const q = (label, question, ref) => ({
    label,
    question,
    ...(ref ? { ref } : {}),
  });
  const branch = (label, ...checks) => ({ label, checks });
  const choose = (label, question, ...branches) => ({
    label,
    question,
    branches,
  });
  const any = (label, question, ...options) => ({
    label,
    question,
    any: options,
  });
  function add(law, id, title, obersatz, conclusion, checks, relationsprofil) {
    const book = (paths[law] ||= {});
    const path = { title, obersatz, conclusion, checks };
    if (relationsprofil) path.relationsprofil = relationsprofil;
    (book[id] ||= []).push(path);
    return path;
  }
  const fresh = () =>
    q(
      "Neues Zuerkennungsverfahren",
      "Ist der Antrag auf internationalen Schutz ab dem 12. Juni 2026 eingereicht worden?",
      "AsylG:87e",
    );
  const scope = () =>
    q(
      "Anwendungsbereich",
      "Geht es um internationalen Schutz für einen Drittstaatsangehörigen oder Staatenlosen in einem vom Unionsrecht erfassten Verfahren?",
      "AnerkennungsVO:2",
    );
  const country = () =>
    q(
      "Herkunftsland und persönliche Lage",
      "Sind Staatsangehörigkeit oder Staatenlosigkeit, maßgebliches Herkunftsland und persönliche Umstände einschließlich Alter und Schutzbedarf geklärt?",
      "AnerkennungsVO:4",
    );
  const actor = () =>
    q(
      "Verfolgungs- oder Schadensakteur",
      "Lässt sich die Gefahr einem Akteur nach Art. 6 zuordnen, bei nichtstaatlichen Tätern einschließlich des fehlenden Schutzes durch die zuständigen Schutzakteure?",
      "AnerkennungsVO:6",
    );
  const protection = () =>
    q(
      "Erreichbarer Schutz",
      "Fehlt wirksamer, zugänglicher und nicht nur vorübergehender Schutz vor der konkret festgestellten Gefahr?",
      "AnerkennungsVO:7",
    );
  const internal = () =>
    q(
      "Interne Schutzalternative",
      "Ist nach dem differenzierten Maßstab des Art. 8 geklärt, dass im konkreten Fall keine sichere und zumutbare interne Schutzalternative entgegensteht?",
      "AnerkennungsVO:8",
    );
  const refugee = () => [
    q(
      "Außerhalb des Herkunftslands",
      "Befindet sich die Person außerhalb des maßgeblichen Herkunftslands und kann sie dessen Schutz nicht in Anspruch nehmen oder will sie dies aus begründeter Furcht nicht?",
      "AnerkennungsVO:3",
    ),
    q(
      "Verfolgungshandlung",
      "Ist die drohende Handlung nach Art oder Wiederholung ausreichend schwerwiegend oder erreichen mehrere Maßnahmen in ihrer Gesamtheit diese Schwelle?",
      "AnerkennungsVO:9",
    ),
    q(
      "Begründete Furcht",
      "Tragen individuelle Umstände und aktuelle Herkunftsinformationen die Furcht vor künftiger Verfolgung? Sind frühere Verfolgung und mögliche Nachfluchtgründe berücksichtigt?",
      "AnerkennungsVO:4",
    ),
    q(
      "Konventionsgrund und Anknüpfung",
      "Hängen Verfolgung oder fehlender Schutz mit Rasse, Religion, Nationalität, politischer Überzeugung oder Zugehörigkeit zu einer bestimmten sozialen Gruppe zusammen? Ein zugeschriebenes Merkmal kann genügen.",
      "AnerkennungsVO:10",
    ),
    actor(),
    protection(),
    internal(),
    q(
      "Ausschlüsse und Versagung",
      "Sind die einschlägigen Regeln zu Ausschluss, Erlöschen und einer möglichen Versagung geprüft und steht keine davon der Zuerkennung entgegen?",
      "AnerkennungsVO:12",
    ),
  ];
  const harm = () =>
    any(
      "Ernsthafter Schaden",
      "Welche Form des ernsthaften Schadens ist nach den individuellen Umständen tatsächlich zu befürchten?",
      q(
        "Todesstrafe oder Hinrichtung",
        "Drohen der Person die Todesstrafe oder die Hinrichtung?",
        "AnerkennungsVO:15",
      ),
      q(
        "Folter oder unmenschliche Behandlung",
        "Drohen Folter oder eine unmenschliche oder erniedrigende Behandlung oder Bestrafung im Herkunftsland?",
        "AnerkennungsVO:15",
      ),
      q(
        "Willkürliche Gewalt im bewaffneten Konflikt",
        "Droht der Person als Zivilperson eine ernsthafte und individuelle Bedrohung des Lebens oder der Unversehrtheit infolge willkürlicher Gewalt im Rahmen eines internationalen oder innerstaatlichen bewaffneten Konflikts?",
        "AnerkennungsVO:15",
      ),
    );
  const subsidiary = () => [
    q(
      "Kein Flüchtlingsstatus",
      "Sind die Voraussetzungen für die Flüchtlingseigenschaft vorrangig geprüft und verneint?",
      "AnerkennungsVO:13",
    ),
    harm(),
    actor(),
    protection(),
    internal(),
    q(
      "Rückkehrrisiko",
      "Liegen stichhaltige Gründe für das tatsächliche Risiko bei Rückkehr vor und kann oder will die Person deshalb den Schutz des Herkunftslands nicht in Anspruch nehmen?",
      "AnerkennungsVO:3",
    ),
    q(
      "Keine entgegenstehenden Gründe",
      "Stehen insbesondere der Ausschluss nach Art. 17 oder das Erlöschen nach Art. 16 der Anerkennung nicht entgegen?",
      "AnerkennungsVO:17",
    ),
  ];
  const transition = add(
    "AsylG",
    "87e",
    "Welches Asylverfahrensrecht gilt?",
    "Der Verfahrensgegenstand bestimmt, welches Ereignis für den Rechtswechsel maßgeblich ist.",
    "Der gewählte Zweig bezeichnet das zeitlich maßgebliche Verfahrensrecht für den eingegrenzten Gegenstand.",
    [
      choose(
        "Gegenstand und Stichtag",
        "Welcher Übergangsfall soll geprüft werden?",
        branch(
          "Zuerkennung · Einreichung vor dem 12. Juni 2026",
          q(
            "Einreichung im Altzeitraum",
            "Ist der Antrag vor dem 12. Juni 2026 eingereicht worden? Der Zeitpunkt des bloßen Schutzgesuchs oder des späteren Bescheids genügt dafür nicht.",
          ),
          q(
            "Altes Verfahren",
            "Ist die betroffene Frage nach der Richtlinie 2013/32/EU und nach dem fortgeltenden deutschen Verfahrensrecht eingeordnet, einschließlich etwa einschlägiger Sonderregeln?",
            "AsylVfVO:79",
          ),
        ),
        branch(
          "Zuerkennung · Einreichung ab dem 12. Juni 2026",
          fresh(),
          q(
            "Neues Verfahren",
            "Ist das Verfahren für die Zuerkennung nach Art. 79 Abs. 3 AsylVfVO und dem angepassten AsylG einzuordnen?",
            "AsylVfVO:79",
          ),
        ),
        branch(
          "Entzug · Prüfung vor dem 12. Juni 2026 begonnen",
          q(
            "Beginn der Überprüfung",
            "Ist die Überprüfung zum Entzug des Schutzes vor dem 12. Juni 2026 begonnen worden und deshalb das frühere Verfahrensrecht heranzuziehen?",
            "AsylVfVO:79",
          ),
        ),
        branch(
          "Entzug · Prüfung ab dem 12. Juni 2026 begonnen",
          q(
            "Beginn der Überprüfung",
            "Ist die Überprüfung zum Entzug des Schutzes ab dem 12. Juni 2026 begonnen worden, sodass das neue Verfahrensrecht anzuwenden ist?",
            "AsylVfVO:79",
          ),
        ),
        branch(
          "Bestimmung des zuständigen Mitgliedstaats",
          q(
            "Datum der Registrierung",
            "Steht der Zeitpunkt der Registrierung des Schutzantrags fest?",
            "AsylG:13a",
          ),
          choose(
            "Zuständigkeitskriterien",
            "Welcher Zeitraum ist belegt?",
            branch(
              "Registrierung vor dem 12. Juni 2026",
              q(
                "Dublin-III-Kriterien",
                "Wurden für die Bestimmung des zuständigen Staates die früheren Kriterien der Verordnung (EU) Nr. 604/2013 zugrunde gelegt?",
                "AMMVO:84",
              ),
            ),
            branch(
              "Registrierung ab dem 12. Juni 2026",
              q(
                "Neue Zuständigkeitskriterien",
                "Sind die neuen Kriterien zeitlich anwendbar? Art. 84 Abs. 1 zur Berücksichtigung früherer Tatsachen nennt ausdrücklich Anträge, die nach dem 12. Juni 2026 registriert wurden.",
                "AMMVO:84",
              ),
            ),
          ),
        ),
      ),
    ],
    "asyl-behoerde",
  );
  transition.sources = [
    {
      label: "BVerwG, Beschluss vom 22. September 2026, 1 N 1.26",
      url: "https://www.bverwg.de/de/220926B1N1.26.0",
    },
  ];
  add(
    "AsylG",
    "3",
    "Flüchtlingseigenschaft oder subsidiärer Schutz",
    "Ein zulässiger Schutzantrag könnte im neuen Verfahren nach § 3 AsylG begründet sein.",
    "Die Angaben tragen die im gewählten Zweig geprüfte Schutzform.",
    [
      fresh(),
      scope(),
      country(),
      choose(
        "Schutzform",
        "Welche Schutzform wird als Sachentscheidung geprüft?",
        branch("Flüchtlingseigenschaft", ...refugee()),
        branch("Subsidiärer Schutz", ...subsidiary()),
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "AnerkennungsVO",
    "13",
    "Flüchtlingseigenschaft zuerkennen",
    "Die Behörde könnte die Person nach Art. 13 als Flüchtling anerkennen.",
    "Die im Schema geprüften Voraussetzungen der Flüchtlingsanerkennung liegen nach der Auswahl vor.",
    [
      q(
        "Anwendbare Fassung",
        "Ist die AnerkennungsVO für die materielle Entscheidung anwendbar, unter Beachtung des zeitlichen und räumlichen Anwendungsbereichs?",
        "AnerkennungsVO:42",
      ),
      scope(),
      country(),
      ...refugee(),
    ],
    "asyl-behoerde",
  );
  add(
    "AnerkennungsVO",
    "18",
    "Subsidiären Schutz zuerkennen",
    "Die Behörde könnte der Person wegen eines ernsthaften Schadens subsidiären Schutz gewähren.",
    "Die ausgewählten Angaben tragen die geprüften Voraussetzungen des subsidiären Schutzes.",
    [
      q(
        "Anwendbare Fassung",
        "Ist die AnerkennungsVO für die materielle Entscheidung anwendbar?",
        "AnerkennungsVO:42",
      ),
      scope(),
      country(),
      ...subsidiary(),
    ],
    "asyl-behoerde",
  );
  add(
    "AsylG",
    "14",
    "Asylantrag einreichen",
    "Zu prüfen ist, ob ein im neuen Verfahren geäußerter Schutzwunsch als eingereichter Antrag behandelt werden kann.",
    "Die Voraussetzungen der geprüften Form der Antragseinreichung sind bejaht.",
    [
      q(
        "Schutzwunsch",
        "Hat die Person erkennbar um internationalen Schutz ersucht?",
        "AsylVfVO:26",
      ),
      choose(
        "Form der Einreichung",
        "Wie soll der Asylantrag im konkreten Fall eingereicht werden?",
        branch(
          "Regelfall bei der Außenstelle",
          q(
            "Zuständige Außenstelle",
            "Ist die zugewiesene oder wirksam abweichend bestimmte Außenstelle des BAMF bekannt?",
          ),
          q(
            "Persönliche Einreichung",
            "Hat die Person den Antrag dort persönlich eingereicht?",
            "AsylVfVO:28",
          ),
        ),
        branch(
          "Besondere Form nach § 14 Abs. 2",
          q(
            "Sonderfall",
            "Liegen die Voraussetzungen von § 14 Abs. 2 vor, etwa ein Aufenthalt in einem Krankenhaus oder einer Pflegeanstalt?",
          ),
          q(
            "Anzeige und Entscheidung des BAMF",
            "Ist die Einreichung angezeigt worden und hat das BAMF die Form oder den Ort für die Einreichung im Einzelfall bestimmt?",
          ),
          q(
            "Bestimmte Form erfüllt",
            "Wurde der Antrag in der vom BAMF bestimmten Weise tatsächlich eingereicht?",
            "AsylVfVO:28",
          ),
        ),
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "AsylG",
    "23",
    "Nationales Abschiebungsverbot im Asylverfahren",
    "Das BAMF könnte ein zielstaatsbezogenes Abschiebungsverbot nach § 60 Abs. 5 oder Abs. 7 AufenthG feststellen müssen.",
    "Der ausgewählte zielstaatsbezogene Grund trägt die geprüfte Feststellung.",
    [
      q(
        "Zuständigkeit und Prüfpflicht",
        "Liegt ein Asylantrag vor oder wurde ein Asylverfahren rechtskräftig abgeschlossen? Besteht für die konkrete Entscheidung eine Feststellungspflicht und greift keine Ausnahme nach § 31 Abs. 3?",
        "AsylG:31",
      ),
      q(
        "Bestimmter Zielstaat",
        "Stehen der konkrete Abschiebungszielstaat und die individuellen Verhältnisse dort fest?",
      ),
      choose(
        "Verbotstatbestand",
        "Welche Gefahr ist anhand der konkreten Rückkehrsituation zu prüfen?",
        branch(
          "Unvereinbarkeit mit der EMRK",
          q(
            "Konventionsverletzung",
            "Ergibt die Prüfung insbesondere nach Art. 3 EMRK, dass die Abschiebung in diesen Staat nach der EMRK unzulässig ist?",
            "AufenthG:60",
          ),
        ),
        branch(
          "Erhebliche konkrete Individualgefahr",
          q(
            "Gefahr für Leib, Leben oder Freiheit",
            "Besteht gerade für die betroffene Person im Zielstaat eine erhebliche konkrete Gefahr für Leib, Leben oder Freiheit?",
            "AufenthG:60",
          ),
          q(
            "Besondere Schranken",
            "Sind bei Gesundheitsgefahren die strengeren Anforderungen und bei allgemeinen Gefahren die besondere gesetzliche Regelung beachtet?",
            "AufenthG:60",
          ),
        ),
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "AsylG",
    "74",
    "Klage gegen den Asylbescheid",
    "Die Klage gegen die konkret angegriffene BAMF-Entscheidung könnte fristgerecht erhoben worden sein.",
    "Die geprüfte Klagefrist ist nach den angegebenen Umständen gewahrt. Weitere Zulässigkeitsfragen und die Begründetheit bleiben gesondert zu prüfen.",
    [
      q(
        "Anwendbares Rechtsbehelfsrecht",
        "Ist nach Verfahrensgegenstand und Übergangsrecht die hier geprüfte Fassung des § 74 anwendbar?",
        "AsylG:87e",
      ),
      q(
        "Angegriffene Regelung",
        "Steht fest, welche Regelung angegriffen wird und ob es um eine Ablehnung, eine Unzulässigkeitsentscheidung oder eine Überstellung geht?",
        "AsylVfVO:67",
      ),
      q(
        "Wirksame Zustellung",
        "Sind Zustellung, Empfänger, Vertretung und Zustellungsdatum überprüft?",
        "AsylG:10",
      ),
      choose(
        "Klagefrist",
        "Welche Ausgestaltung des § 74 Abs. 1 ist einschlägig?",
        branch(
          "Regelfrist · zwei Wochen",
          q(
            "Kein Fall der verkürzten Klagefrist",
            "Ist geprüft, dass weder § 34a Abs. 3 Satz 1 AsylG noch Art. 67 Abs. 7 Buchst. a AsylVfVO die Einwochenfrist auslöst?",
            "AsylVfVO:67",
          ),
        ),
        branch(
          "Besondere Klagefrist · eine Woche",
          q(
            "Ausnahme belegt",
            "Fällt dieser Rechtsbehelf unter einen der in § 74 Abs. 1 Satz 2 oder 3 bezeichneten Fälle?",
            "AsylG:34a",
          ),
        ),
      ),
      q(
        "Belehrung und Fristlauf",
        "Sind Belehrung, Fristbeginn und Fristende anhand der konkreten Zustellung geprüft? Bei fehlender oder fehlerhafter Belehrung die Sonderfrist des § 74 Abs. 1 Satz 4 und die Ausnahmen des § 58 VwGO einbeziehen.",
        "VwGO:58",
      ),
      any(
        "Fristwahrung",
        "Wie wird die Frist eingehalten?",
        q(
          "Rechtzeitiger Eingang",
          "Ist die Klage formgerecht beim zuständigen Gericht eingegangen oder der Eingang fristwahrend zuzurechnen?",
          "VwGO:81",
        ),
        q(
          "Wiedereinsetzung",
          "Stehen die Voraussetzungen einer Wiedereinsetzung einschließlich der nachgeholten Prozesshandlung fest?",
          "VwGO:60",
        ),
      ),
    ],
    "asyl-gericht",
  );
  add(
    "AsylG",
    "36",
    "Eilrechtsschutz bei Ablehnung des Asylantrags",
    "Das Verwaltungsgericht könnte im Fall des Art. 68 Abs. 3 AsylVfVO vorläufigen Rechtsschutz gegen die Abschiebungsandrohung gewähren.",
    "Die Voraussetzungen für die geprüfte Aussetzung sind nach den Eingaben erfüllt.",
    [
      fresh(),
      q(
        "Erfasster Bescheid",
        "Ergeht die Abschiebungsandrohung in einer Konstellation des Art. 68 Abs. 3 AsylVfVO und bedarf es gerichtlicher Gestattung des Verbleibs?",
        "AsylVfVO:68",
      ),
      q(
        "Statthafter Eilantrag",
        "Richtet sich der Antrag nach § 80 Abs. 5 VwGO gegen die Abschiebungsandrohung und liegen die weiteren Zulässigkeitsvoraussetzungen vor?",
        "VwGO:80",
      ),
      q(
        "Konkreter Fristlauf",
        "Ist der Antrag innerhalb einer Woche nach Bekanntgabe gestellt oder greift nach überprüfter Belehrung und Bekanntgabe eine gesetzliche Ausnahme? Eine etwaige Wiedereinsetzung gesondert prüfen.",
        "AsylG:36",
      ),
      q(
        "Ernstliche Zweifel",
        "Tragen die für den gerichtlichen Prüfungsmaßstab berücksichtigungsfähigen Tatsachen und Beweise ernstliche Zweifel an der Rechtmäßigkeit des angegriffenen Verwaltungsakts?",
        "AsylG:36",
      ),
    ],
    "asyl-eil",
  );
  add(
    "AsylG",
    "34a",
    "Überstellung und Eilrechtsschutz",
    "Gegen eine Abschiebungsanordnung zur Überstellung könnte vorläufiger Rechtsschutz zu gewähren sein.",
    "Die ausgewählten Angaben tragen die geprüfte vorläufige Aussetzung der Überstellung.",
    [
      q(
        "Anwendbares Überstellungsrecht",
        "Sind Registrierung und Verfahrensstand nach der Übergangsvorschrift geklärt und ist für diesen Rechtsbehelf das neue Überstellungsrecht anzuwenden?",
        "AMMVO:84",
      ),
      q(
        "Abschiebungsanordnung",
        "Hat das BAMF aufgrund einer Überstellungsentscheidung die Abschiebung in den für zuständig gehaltenen Staat angeordnet?",
        "AMMVO:42",
      ),
      q(
        "Rechtzeitiger Eilantrag",
        "Sind Bekanntgabe, Belehrung und die Wochenfrist des § 34a Abs. 3 Satz 1 berücksichtigt und ist der zulässige Antrag rechtzeitig oder nach Wiedereinsetzung gestellt?",
        "VwGO:80",
      ),
      q(
        "Tragender Einwand",
        "Ist der konkrete Einwand im eröffneten gerichtlichen Prüfungsumfang beachtlich, etwa ein tatsächliches Risiko einer gegen Art. 4 GRCh verstoßenden Behandlung oder ein entscheidender neuer Umstand?",
        "AMMVO:43",
      ),
      q(
        "Gerichtliche Abwägung",
        "Überwiegt nach Prüfung des Einwands und der konkreten Folgen das Aussetzungsinteresse? Der Schutz vor Vollzug bis zur Entscheidung über einen rechtzeitigen ersten Eilantrag ist gesondert zu erfassen.",
        "AMMVO:43",
      ),
    ],
    "asyl-eil",
  );
  add(
    "AMMVO",
    "84",
    "Zuständigkeit · Übergang von Dublin III",
    "Für den Zuständigkeitsmaßstab kommt es auf die Registrierung des Antrags an.",
    "Für diesen Antrag ist der im gewählten Zweig bestätigte Regelungsrahmen der Zuständigkeitsprüfung zugeordnet.",
    [
      q(
        "Registrierter Schutzantrag",
        "Ist geklärt, wann der konkrete Antrag auf internationalen Schutz registriert wurde?",
        "AsylG:13a",
      ),
      choose(
        "Registrierungszeitpunkt",
        "Welcher Zeitraum ist belegt?",
        branch(
          "Vor dem 12. Juni 2026",
          q(
            "Frühere Zuständigkeitskriterien",
            "Wird die Zuständigkeit nach den Kriterien der Verordnung (EU) Nr. 604/2013 geprüft?",
          ),
        ),
        branch(
          "Ab dem 12. Juni 2026",
          q(
            "Neue Zuständigkeitskriterien",
            "Sind die neuen Kriterien angewandt und frühere Tatsachen bei einer Registrierung nach dem 12. Juni berücksichtigt? Die besondere Anordnung des Art. 84 Abs. 1 nennt nur Registrierungen nach dem Stichtag.",
            "AMMVO:85",
          ),
        ),
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "AsylVfVO",
    "68",
    "Verbleib während des Rechtsbehelfsverfahrens",
    "Zu prüfen ist, ob und auf welcher Grundlage die Person vorläufig im Mitgliedstaat verbleiben darf.",
    "Für den ausgewählten Verfahrensabschnitt ist der bestätigte Grund für einen vorläufigen Verbleib festgestellt.",
    [
      fresh(),
      q(
        "Verfahrensstand",
        "Ist der konkrete Bescheid identifiziert und ist der Verbleib während der Rechtsbehelfsfrist oder eines fristgerecht eingeleiteten Verfahrens Gegenstand der Prüfung?",
        "AsylVfVO:67",
      ),
      choose(
        "Grund für den Verbleib",
        "Auf welchem Weg besteht das vorläufige Recht?",
        branch(
          "Unmittelbares Verbleiberecht",
          q(
            "Grundregel greift",
            "Fällt der Fall unter das Verbleiberecht nach Abs. 2 und steht keine einschlägige Ausnahme entgegen?",
            "AsylG:75",
          ),
        ),
        branch(
          "Verbleib bis zur Eilentscheidung",
          q(
            "Erfasste Eilkonstellation",
            "Sind die Antragstellung oder Prüfung von Amts wegen und alle Voraussetzungen für den vorläufigen Verbleib bis zur Entscheidung nach Art. 68 im Einzelfall erfüllt?",
          ),
        ),
        branch(
          "Gericht gestattet Verbleib",
          q(
            "Entscheidung ergangen",
            "Hat das Gericht den Verbleib für den aktuellen Verfahrensabschnitt gestattet?",
            "AsylG:36",
          ),
        ),
      ),
    ],
    "asyl-eil",
  );
  const eligible = () =>
    q(
      "Leistungsberechtigter Personenkreis",
      "Besteht für den fraglichen Zeitraum grundsätzlich Leistungsberechtigung nach § 1 AsylbLG?",
      "AsylbLG:1",
    );
  const period = () =>
    q(
      "Maßgeblicher Zeitraum",
      "Sind Aufenthalt und Status gerade für den Zeitraum der begehrten Leistung festgestellt?",
    );
  add(
    "AsylbLG",
    "1",
    "Leistungsberechtigung nach dem AsylbLG",
    "Die Person könnte im untersuchten Zeitraum zum leistungsberechtigten Personenkreis gehören und reguläre Leistungen beanspruchen können.",
    "Die Voraussetzungen des persönlichen Zugangs zu regulären Leistungen sind nach den Angaben erfüllt. Art und Umfang der konkreten Leistung werden gesondert geprüft.",
    [
      period(),
      q(
        "Tatsächlicher Aufenthalt",
        "Hält sich die ausländische Person tatsächlich im Bundesgebiet auf?",
      ),
      any(
        "Persönlicher Zugang",
        "Welches Merkmal des § 1 Abs. 1 ist erfüllt?",
        q(
          "Gestattung oder Asylantrag",
          "Besitzt die Person eine Aufenthaltsgestattung, hat sie einen Asylantrag im Sinne der Nr. 1a gestellt oder stellt sie einen Folgeantrag nach Nr. 7?",
          "AsylG:13",
        ),
        q(
          "Duldung oder vollziehbare Ausreisepflicht",
          "Besitzt die Person eine Duldung nach § 60a AufenthG oder ist sie vollziehbar ausreisepflichtig?",
          "AufenthG:60a",
        ),
        q(
          "Familienangehörige",
          "Ist sie Ehegatte, Lebenspartner oder minderjähriges Kind im Sinne der Nr. 6, ohne selbst die dort in Bezug genommenen Voraussetzungen zu erfüllen?",
        ),
        q(
          "Weiterer gesetzlicher Zugang",
          "Ist ein weiterer konkret geprüfter Status nach § 1 Abs. 1 belegt, etwa im Flughafenverfahren oder mit einem dort genannten humanitären Aufenthaltstitel?",
        ),
      ),
      q(
        "Fortbestehende Berechtigung",
        "Stehen ein anderer Titel, die Beendigung der Leistungsberechtigung oder ein Ausschluss nach Abs. 2 bis 3a nicht entgegen?",
      ),
      q(
        "Regulärer Leistungszugang",
        "Ist für diese Person geprüft, dass der Ausschluss von regulären Leistungen nach Abs. 4 nicht eingreift? Überbrückungs- und Härtefallleistungen haben eigene Voraussetzungen.",
      ),
    ],
  );
  add(
    "AsylbLG",
    "2",
    "Analogleistungen nach längerem Aufenthalt",
    "Der Bedarf könnte gemäß § 2 AsylbLG nach dem entsprechend anwendbaren Sozialhilferecht oder Teil 2 SGB IX zu beurteilen sein.",
    "Die im ausgewählten Zweig geprüfte Zugangsvoraussetzung für Analogleistungen liegt vor. Der konkrete Bedarf und die Maßgaben des § 2 bleiben für die einzelne Leistung zu prüfen.",
    [
      eligible(),
      choose(
        "Zugang zu Analogleistungen",
        "Welche Grundlage ist im Einzelfall einschlägig?",
        branch(
          "Eigener Aufenthalt",
          q(
            "36 Monate",
            "Hält sich die Person seit 36 Monaten ohne wesentliche Unterbrechung im Bundesgebiet auf?",
          ),
          q(
            "Kein Rechtsmissbrauch",
            "Hat sie die Dauer des Aufenthalts nicht rechtsmissbräuchlich selbst beeinflusst?",
          ),
        ),
        branch(
          "Minderjähriges Kind im Haushalt",
          q(
            "Haushaltsgemeinschaft",
            "Lebt das minderjährige Kind mit einem Elternteil in einer Haushaltsgemeinschaft?",
          ),
          q(
            "Elternteil erhält Analogleistungen",
            "Erhält mindestens ein Elternteil in dieser Haushaltsgemeinschaft bereits Leistungen nach § 2 Abs. 1?",
          ),
        ),
        branch(
          "Übergangsregel",
          any(
            "Fortgeltender Anspruch",
            "Welche Bestandsschutzregel ist vollständig erfüllt?",
            q(
              "Frühere Fassung nach § 15",
              "Ist für diesen Altfall die Anwendbarkeit der früheren Fassung nach § 15 samt deren Voraussetzungen festgestellt?",
              "AsylbLG:15",
            ),
            q(
              "Frühere Fassung nach § 20",
              "Hat die Person bis zum 26. Februar 2024 Leistungen nach § 2 Abs. 1 erhalten und sind die Voraussetzungen der nach § 20 weiter geltenden Fassung geprüft?",
              "AsylbLG:20",
            ),
          ),
        ),
      ),
    ],
  );
  add(
    "AsylbLG",
    "3",
    "Grundleistungen für den Lebensunterhalt",
    "Der notwendige oder notwendige persönliche Bedarf könnte nach § 3 AsylbLG zu decken sein.",
    "Der geprüfte ungedeckte Bedarf ist nach der für die Unterbringung geltenden Leistungsform zu decken.",
    [
      eligible(),
      q(
        "Grundleistungsregime",
        "Richtet sich die konkrete Leistung nach § 3 und nicht bereits nach den entsprechend anwendbaren Leistungsgesetzen des § 2?",
        "AsylbLG:2",
      ),
      q(
        "Bedarf",
        "Ist der konkrete Bedarf für Ernährung, Unterkunft, persönliche Bedürfnisse oder einen anderen in Absatz 1 erfassten Gegenstand ungedeckt?",
      ),
      q(
        "Vorrang, Mittel und Einschränkungen",
        "Sind verfügbare Mittel, tatsächlich erbrachte Drittleistungen und die Voraussetzungen etwaiger Einschränkungen für diesen Bedarf geprüft?",
        "AsylbLG:7",
      ),
      choose(
        "Unterbringung",
        "Welche Leistungsform ist zu prüfen?",
        branch(
          "In der Aufnahmeeinrichtung",
          q(
            "Absatz 2",
            "Ist die Leistungsform nach § 3 Abs. 2 für diesen konkreten Bedarf bestimmt?",
          ),
        ),
        branch(
          "Außerhalb der Aufnahmeeinrichtung",
          q(
            "Absatz 3",
            "Ist die Leistungsform nach § 3 Abs. 3 einschließlich der Regeln für gesonderte Bedarfe und tatsächlich nutzbare Zahlungsmittel bestimmt?",
          ),
        ),
      ),
    ],
  );
  add(
    "AsylbLG",
    "4",
    "Behandlung bei Krankheit, Schwangerschaft und Geburt",
    "Die konkret benötigte Leistung könnte nach § 4 AsylbLG zu gewähren sein.",
    "Die ausgewählten Umstände tragen die geprüfte gesundheitliche Leistung im bezeichneten Umfang.",
    [
      eligible(),
      q(
        "Leistungsregime",
        "Ist § 4 für die konkrete Versorgung einschlägig und steht ihr nach Prüfung etwaiger Sonderregelungen keine einschlägige Einschränkung entgegen?",
        "AsylbLG:2",
      ),
      choose(
        "Behandlungsbedarf",
        "Welcher gesetzliche Leistungsfall liegt vor?",
        branch(
          "Akute Erkrankung oder Schmerzen bei Erwachsenen",
          q(
            "Behandlungsanlass",
            "Liegt eine akute Erkrankung oder ein Schmerzzustand vor?",
          ),
          q(
            "Erforderliche Versorgung",
            "Ist die konkret begehrte ärztliche, zahnärztliche oder weitere Behandlung erforderlich und, bei Zahnersatz, aus medizinischen Gründen unaufschiebbar?",
          ),
        ),
        branch(
          "Schutzimpfung oder Vorsorge bei Erwachsenen",
          q(
            "Impfung oder Vorsorge",
            "Handelt es sich um eine erfasste Schutzimpfung oder eine medizinisch gebotene Vorsorgeuntersuchung?",
          ),
        ),
        branch(
          "Schwangerschaft oder Wochenbett bei Erwachsenen",
          q(
            "Erfasste Hilfe",
            "Benötigt eine volljährige werdende Mutter oder Wöchnerin die in Abs. 2 erfasste Hilfe, etwa pflegerische Betreuung oder Hebammenhilfe?",
          ),
        ),
        branch(
          "Minderjährige",
          q(
            "Erweiterte Versorgung",
            "Ist die Person minderjährig und wird eine nach §§ 47 bis 52 SGB XII entsprechend erfasste Leistung benötigt? Zuzahlungen und Eigenbeteiligungen sind zu übernehmen.",
            "SGB XII:48",
          ),
        ),
        branch(
          "Nach Eintritt der Volljährigkeit",
          q(
            "Begonnene Behandlung",
            "Wurde die konkrete Behandlung schon nach Abs. 4 oder im Fall seines Satzes 4 nach § 40 SGB VIII begonnen und ist ihre Fortführung jetzt erforderlich?",
          ),
        ),
      ),
    ],
  );
  add(
    "AsylbLG",
    "6",
    "Sonstige Leistungen im Einzelfall",
    "Für einen besonderen ungedeckten Bedarf könnte eine sonstige Leistung nach § 6 AsylbLG in Betracht kommen.",
    "Der gewählte Zweig der sonstigen Leistungen ist eröffnet. Bei Absatz 1 ist über die beantragte Leistung pflichtgemäß nach Ermessen zu entscheiden.",
    [
      eligible(),
      q(
        "Einzelfallbedarf und Leistungsregime",
        "Sind der besondere tatsächliche Bedarf und die Anwendbarkeit des § 6 nach Abgrenzung zu §§ 2 bis 4 festgestellt?",
        "AsylbLG:4",
      ),
      choose(
        "Rechtsgrund",
        "Welche Regelung trägt die beantragte Hilfe?",
        branch(
          "Ermessensleistung nach Abs. 1",
          any(
            "Besondere Notwendigkeit",
            "Wofür wird die Leistung gebraucht?",
            q(
              "Lebensunterhalt oder Gesundheit",
              "Ist sie im Einzelfall zur Sicherung des Lebensunterhalts oder der Gesundheit unerlässlich, etwa zur Abwendung eines konkret festgestellten pflegebedingten Risikos?",
            ),
            q(
              "Besondere Bedürfnisse eines Kindes",
              "Ist sie zur Deckung besonderer Bedürfnisse eines Kindes geboten?",
            ),
            q(
              "Mitwirkungspflicht",
              "Ist die Leistung erforderlich, damit eine verwaltungsrechtliche Mitwirkungspflicht erfüllt werden kann?",
            ),
            q(
              "Vergleichbarer Sonderbedarf",
              "Ist ein anderer individueller Sonderbedarf belegt und nach rechtlicher Prüfung vom offenen Tatbestand des § 6 Abs. 1 erfasst?",
            ),
          ),
        ),
        branch(
          "Besondere Hilfe nach Abs. 2",
          q(
            "Titel und besonderer Bedarf",
            "Besitzt die leistungsberechtigte Person eine Aufenthaltserlaubnis nach § 24 Abs. 1 AufenthG und hat sie besondere Bedürfnisse im Sinne des § 6 Abs. 2?",
            "AufenthG:24",
          ),
          q(
            "Erforderliche Hilfe",
            "Ist diese medizinische oder sonstige Hilfe zur Deckung des festgestellten besonderen Bedarfs erforderlich?",
          ),
        ),
      ),
    ],
  );
  add(
    "AsylG",
    "26",
    "Schutzantrag eines Familienangehörigen",
    "Bei Familienangehörigen müssen im neuen Verfahren der eigene Schutzbedarf und die Wahrung der Familieneinheit geprüft werden.",
    "Die ausgewählte Entscheidung über den individuellen Schutzbedarf und gegebenenfalls die Feststellung zur Familieneinheit ist im geprüften Umfang getragen.",
    [
      fresh(),
      q(
        "Erfasste Angehörige",
        "Gehört die Person zum Familienkreis des Art. 3 Nr. 9 AnerkennungsVO oder zu den gesetzlich einbezogenen Sonderfällen nach § 26 Abs. 3?",
        "AnerkennungsVO:3",
      ),
      choose(
        "Ergebnis der Einzelprüfung",
        "Welche Rechtsfolge wird geprüft?",
        branch(
          "Eigener Schutzanspruch",
          q(
            "Eigene Schutzgründe",
            "Tragen die individuellen Gründe der Person die Zuerkennung eines Schutzstatus nach eigener Prüfung?",
            "AsylG:3",
          ),
        ),
        branch(
          "Familieneinheit bei abgelehntem Antrag",
          q(
            "Eigener Antrag abgelehnt",
            "Hat die Prüfung der eigenen Schutzgründe des Angehörigen zur Ablehnung seines Asylantrags geführt?",
          ),
          q(
            "Familieneinheit",
            "Sind im konkreten Fall die Voraussetzungen des Art. 23 Abs. 1 AnerkennungsVO einschließlich der dortigen Vorbehalte für diesen Angehörigen erfüllt?",
            "AnerkennungsVO:23",
          ),
          q(
            "Zeitgleiche Feststellung",
            "Hat das BAMF die nach § 26 Abs. 2 erforderliche Feststellung gleichzeitig mit seiner Entscheidung getroffen und die Rechtsfolge für die Abschiebungsandrohung berücksichtigt?",
          ),
        ),
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "AsylG",
    "71",
    "Erneuter Antrag nach abgeschlossenem Asylverfahren",
    "Ein Folgeantrag könnte nach seiner ersten Prüfung im neuen Verfahren weiter auf seine Begründetheit zu prüfen sein.",
    "Die Voraussetzungen für die weitere inhaltliche Prüfung sind bejaht. Der Schutzstatus ist gesondert zu entscheiden.",
    [
      q(
        "Neues Verfahren",
        "Ist das auf diesen weiteren Antrag anwendbare Verfahrensrecht anhand seiner Einreichung geprüft?",
        "AsylG:87e",
      ),
      q(
        "Endgültige Erstentscheidung",
        "War der frühere Antrag derselben Person endgültig beschieden, als sie den weiteren Antrag stellte?",
        "AsylVfVO:55",
      ),
      q(
        "Neue Umstände",
        "Sind neue Umstände zutage getreten oder vorgetragen, die die Anerkennung erheblich wahrscheinlicher machen oder den früheren Unzulässigkeitsgrund betreffen?",
        "AsylVfVO:55",
      ),
      q(
        "Früheres Vorbringen und Ausnahmen",
        "Sind bei bereits früher vorbringbaren Umständen die Regeln zu Verschulden und Ausnahmen in Art. 55 Abs. 5 geprüft?",
        "AsylVfVO:55",
      ),
      q(
        "Kein anderer Unzulässigkeitsgrund",
        "Steht kein anderer Grund gemäß Art. 38 Abs. 1 AsylVfVO der weiteren Prüfung entgegen?",
        "AsylVfVO:38",
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "AsylG",
    "29",
    "Bereits Schutz in einem anderen Mitgliedstaat",
    "Der Schutzantrag könnte wegen bereits gewährten internationalen Schutzes in einem anderen EU-Mitgliedstaat als unzulässig abzulehnen sein.",
    "Die geprüften Voraussetzungen einer Unzulässigkeitsentscheidung wegen anderweitiger Schutzgewährung sind bejaht.",
    [
      fresh(),
      q(
        "Identität und anderer Mitgliedstaat",
        "Ist belegt, dass genau diese Person von einem anderen EU-Mitgliedstaat internationalen Schutz erhalten hat?",
        "AsylVfVO:38",
      ),
      q(
        "Status fortbestehend",
        "Ist der ausländische Schutzstatus weiterhin wirksam und ist die Rückkehr in den betreffenden Staat im konkreten Fall rechtlich geprüft?",
      ),
      q(
        "Grundrechtliche Schranke",
        "Schließen die erreichbaren Erkenntnisse eine ernsthafte Gefahr einer unmenschlichen oder erniedrigenden Behandlung im Sinne des Art. 4 der Grundrechtecharta bei Rückkehr aus? Individuelle Verletzlichkeit einbeziehen.",
      ),
      q(
        "Verfahrensgarantien",
        "Sind insbesondere die einschlägigen Anhörungs- und Prüfungspflichten vor einer Unzulässigkeitsentscheidung erfüllt?",
        "AsylVfVO:11",
      ),
    ],
    "asyl-behoerde",
  );
  add(
    "GG",
    "16a",
    "Asylberechtigung bei politischer Verfolgung",
    "Die betroffene Person könnte als politisch Verfolgte nach Art. 16a Abs. 1 GG asylberechtigt sein.",
    "Die Angaben tragen die im Pfad geprüfte nationale Asylberechtigung.",
    [
      q(
        "Gegenstand des Antrags",
        "Ist die Asylberechtigung Gegenstand des Antrags und wurde dieser nicht auf internationalen Schutz beschränkt?",
        "AsylG:13",
      ),
      q(
        "Politische Verfolgung",
        "Droht der Person in ihrem Herkunftsstaat aufgrund eines asylerheblichen Merkmals eine gezielte, dem Staat zurechenbare Rechtsverletzung von asylerheblicher Intensität?",
      ),
      q(
        "Flucht und Gefährdungsprognose",
        "Ist die Verfolgungsgefahr nach den aktuellen individuellen Umständen und dem maßgeblichen asylrechtlichen Maßstab begründet, einschließlich etwa relevanter Nachfluchtgründe?",
        "AsylG:28",
      ),
      q(
        "Schutz im Herkunftsland",
        "Fehlt für die Person eine hinreichend sichere und zumutbare inländische Fluchtalternative?",
      ),
      q(
        "Einreiseweg",
        "Ist der Einreiseweg geklärt und greift der Ausschluss wegen Einreise aus einem sicheren Drittstaat nach Prüfung seiner Ausnahmen nicht?",
        "AsylG:26a",
      ),
      q(
        "Weitere Schranken",
        "Sind weitere einschlägige Ausschlussgründe und bei einem sicheren Herkunftsstaat die Voraussetzungen der Widerlegung im konkreten Fall geprüft?",
        "AsylG:29a",
      ),
    ],
    "asyl-behoerde",
  ).ergaenzung = true;
})();
