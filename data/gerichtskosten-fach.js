// GKG-Kostenverzeichnis, Teile 5 bis 8 und Vergaberechtsschutz. Beträge in Euro.
// Jede Entscheidung betrifft einen einzigen Rechtszug und dessen Verfahrensgebühr.
(() => {
  "use strict";
  const source = "https://www.gesetze-im-internet.de/gkg_2004/anlage_1.html";
  const opt = (value, label) => ({ value, label });
  const courts = [
    opt("arb", "Arbeitsgerichtsbarkeit"),
    opt("sg", "Sozialgerichtsbarkeit"),
    opt("fg", "Finanzgerichtsbarkeit"),
    opt("vg", "Verwaltungsgerichtsbarkeit"),
    opt("vergabe", "Vergaberechtsschutz"),
  ];
  const choice = (id, title, kv, rate) => ({ id, title, kv: String(kv), rate });
  const ordinary = (kv, rate) =>
    choice("regular", "Reguläre Verfahrensgebühr", kv, rate);
  const reduced = (kv, rate, label) => choice("reduced", label, kv, rate);
  const early = (kv, rate) =>
    choice(
      "early",
      "Gesamtrücknahme vor Eingang der Rechtsmittelbegründung oder gesetzlich gleichgestellte Erledigung",
      kv,
      rate,
    );
  const admission = (kv, fail, withdraw) => [
    choice(
      "denied",
      "Zulassung vollständig abgelehnt oder Beschwerde vollständig erfolglos",
      kv,
      fail,
    ),
    choice(
      "withdrawn",
      "Vollständig zurückgenommen oder anderweitig erledigt",
      kv + 1,
      withdraw,
    ),
    choice("admitted", "Rechtsmittel vollständig zugelassen", kv + 1, 0),
  ];
  const finalSettlement = () =>
    choice(
      "settlement",
      "Gesamter Rechtszug durch gerichtlichen Vergleich beendet",
      "Vorbemerkung 8",
      0,
    );
  const caseType = (id, title, endings) => ({ id, title, endings });
  const finish = "Begünstigte Gesamterledigung nach dem Kostenverzeichnis";
  const withdrawal = "Vollständige Rücknahme der Beschwerde";
  const procedures = {
    arb: [
      caseType("first", "Urteilsverfahren · Arbeitsgericht", [
        ordinary(8210, 2),
        finalSettlement(),
        choice(
          "beforeHearing",
          "Gesamterledigung ohne streitige Verhandlung nach Anm. 2 zu KV 8210",
          8210,
          0,
        ),
        reduced(
          8211,
          0.4,
          "Begünstigte Gesamterledigung nach streitiger Verhandlung",
        ),
      ]),
      caseType("appeal", "Berufung · Landesarbeitsgericht", [
        ordinary(8220, 3.2),
        finalSettlement(),
        early(8221, 0.8),
        reduced(8222, 1.6, finish),
        choice(
          "unreasoned",
          "Urteil ohne schriftliche Begründung unter den Voraussetzungen der KV 8223",
          8223,
          2.4,
        ),
      ]),
      caseType("revision", "Revision · Bundesarbeitsgericht", [
        ordinary(8230, 4),
        finalSettlement(),
        early(8231, 0.8),
        reduced(8232, 2.4, finish),
      ]),
      caseType(
        "admission",
        "Nichtzulassungsbeschwerde zur Revision",
        admission(8612, 1.6, 0.8),
      ),
      caseType(
        "urgent",
        "Arrest oder einstweilige Verfügung · erster Rechtszug",
        [
          ordinary(8310, 0.4),
          choice("decision", "Erhöhende Entscheidung nach KV 8311", 8311, 2),
          finalSettlement(),
        ],
      ),
      caseType(
        "urgentAppeal",
        "Arrest oder einstweilige Verfügung · Berufung",
        [
          ordinary(8320, 3.2),
          finalSettlement(),
          early(8321, 0.8),
          reduced(8322, 1.6, finish),
          choice(
            "unreasoned",
            "Urteil ohne schriftliche Begründung unter den Voraussetzungen der KV 8323",
            8323,
            2.4,
          ),
        ],
      ),
      caseType(
        "urgentComplaint",
        "Beschwerde gegen Zurückweisung des Eilantrags (KV 8330)",
        [
          ordinary(8330, 1.2),
          reduced(8331, 0.8, withdrawal),
          finalSettlement(),
        ],
      ),
    ],
    vg: [
      caseType("first", "Klage · Verwaltungsgericht", [
        ordinary(5110, 3),
        reduced(5111, 1, finish),
      ]),
      caseType("firstOvg", "Erstinstanzliches Hauptverfahren · OVG/VGH", [
        ordinary(5112, 4),
        reduced(5113, 2, finish),
      ]),
      caseType(
        "firstBvg",
        "Erstinstanzliches Hauptverfahren · Bundesverwaltungsgericht",
        [ordinary(5114, 5), reduced(5115, 3, finish)],
      ),
      caseType(
        "admitAppeal",
        "Zulassung der Berufung",
        admission(5120, 1, 0.5),
      ),
      caseType("appeal", "Berufung · OVG/VGH", [
        ordinary(5122, 4),
        early(5123, 1),
        reduced(5124, 2, finish),
      ]),
      caseType("revision", "Revision · Bundesverwaltungsgericht", [
        ordinary(5130, 5),
        early(5131, 1),
        reduced(5132, 3, finish),
      ]),
      caseType(
        "admitRevision",
        "Nichtzulassungsbeschwerde zur Revision",
        admission(5500, 2, 1),
      ),
      caseType(
        "urgent",
        "Vorläufiger Rechtsschutz · VG oder Hauptsache-Rechtsmittelgericht",
        [ordinary(5210, 1.5), reduced(5211, 0.5, finish)],
      ),
      caseType(
        "urgentOvg",
        "Eilantrag · OVG/VGH erstinstanzlich in der Hauptsache",
        [ordinary(5220, 2), reduced(5221, 0.75, finish)],
      ),
      caseType(
        "urgentBvg",
        "Eilantrag · BVerwG erstinstanzlich in der Hauptsache",
        [ordinary(5230, 2.5), reduced(5231, 1, finish)],
      ),
      caseType("urgentComplaint", "Beschwerde gegen VG-Eilbeschluss", [
        ordinary(5240, 2),
        reduced(5241, 1, withdrawal),
      ]),
    ],
    fg: [
      caseType("first", "Klage · Finanzgericht", [
        ordinary(6110, 4),
        reduced(6111, 2, "Begünstigte Rücknahme oder Beschluss nach § 138 FGO"),
        choice(
          "remitted",
          "Sprungklage durch Abgabe nach § 45 Abs. 3 FGO erledigt",
          6110,
          0,
        ),
      ]),
      caseType("firstBfh", "Erstinstanzliches Verfahren · Bundesfinanzhof", [
        ordinary(6112, 5),
        reduced(6113, 3, "Begünstigte Rücknahme oder Beschluss nach § 138 FGO"),
      ]),
      caseType("revision", "Revision · Bundesfinanzhof", [
        ordinary(6120, 5),
        early(6121, 1),
        reduced(6122, 3, "Sonstige begünstigte Gesamterledigung nach KV 6122"),
      ]),
      caseType(
        "admission",
        "Nichtzulassungsbeschwerde zur Revision",
        admission(6500, 2, 1),
      ),
      caseType(
        "urgent",
        "Aussetzung der Vollziehung oder einstweilige Anordnung",
        [
          ordinary(6210, 2),
          reduced(
            6211,
            0.75,
            "Begünstigte Rücknahme oder Beschluss nach § 138 FGO",
          ),
        ],
      ),
      caseType("urgentComplaint", "Beschwerde im vorläufigen Rechtsschutz", [
        ordinary(6220, 2),
        reduced(6221, 1, withdrawal),
      ]),
    ],
    sg: [
      caseType("first", "Klage · Sozialgericht", [
        ordinary(7110, 3),
        reduced(7111, 1, finish),
      ]),
      caseType(
        "firstLsg",
        "Erstinstanzliches Verfahren · Landessozialgericht",
        [ordinary(7112, 4), reduced(7113, 2, finish)],
      ),
      caseType(
        "firstBsg",
        "Erstinstanzliches Verfahren · Bundessozialgericht",
        [ordinary(7114, 5), reduced(7115, 3, finish)],
      ),
      caseType("appeal", "Berufung · Landessozialgericht", [
        ordinary(7120, 4),
        choice(
          "early",
          "Frühe Gesamtrücknahme vor Begründung, Terminsverfügung und Ablauf der einschlägigen Anhörungsfrist",
          7121,
          1,
        ),
        reduced(7122, 2, finish),
      ]),
      caseType("revision", "Revision · Bundessozialgericht", [
        ordinary(7130, 5),
        early(7131, 1),
        reduced(7132, 3, finish),
      ]),
      caseType(
        "admitAppeal",
        "Nichtzulassungsbeschwerde zur Berufung",
        admission(7500, 1.5, 0.75),
      ),
      caseType(
        "admitRevision",
        "Nichtzulassungsbeschwerde zur Revision",
        admission(7502, 2, 1),
      ),
      caseType("urgent", "Eilverfahren nach § 86b SGG", [
        ordinary(7210, 1.5),
        reduced(7211, 0.5, finish),
      ]),
      caseType("urgentComplaint", "Beschwerde gegen Eilentscheidung", [
        ordinary(7220, 2),
        reduced(7221, 1, withdrawal),
      ]),
    ],
    vergabe: [
      caseType(
        "complaint",
        "Sofortige Beschwerde gegen eine Vergabekammerentscheidung (§ 171 GWB)",
        [ordinary(1220, 4), early(1221, 1), reduced(1222, 2, finish)],
      ),
      caseType("application", "Gesonderter Antrag nach KV 1630", [
        ordinary(1630, 3),
        reduced(1631, 1, "Vollständige Zurücknahme des Antrags"),
      ]),
    ],
  };

  const dateRule =
    "Maßgeblich sind regelmäßig die Anhängigkeit des Rechtsstreits und bei einem Rechtsmittel dessen Einlegung (§ 71 GKG).";
  const manualCase =
    "Für diesen Fall sind der konkrete Rechtsweg, die gerichtliche Kostenentscheidung und der einschlägige Gebührentatbestand einzeln zu prüfen.";
  const gkg = (id) =>
    "https://www.gesetze-im-internet.de/gkg_2004/__" + id + ".html";
  const sgg = (id) =>
    "https://www.gesetze-im-internet.de/sgg/__" + id + ".html";
  const requirements = {
    8210: "Bei Ende ohne streitige Verhandlung müssen die Voraussetzungen der Anmerkung 2 vorliegen, insbesondere weder Versäumnisurteil noch Urteil nach § 46a Abs. 6 Satz 2 ArbGG. Für Erledigungserklärungen ist die Kostenregelung gesondert zu prüfen.",
    8211: "Nach streitiger Verhandlung begünstigt sind die rechtzeitige Rücknahme, bestimmte Anerkenntnis-, Verzichts- oder verkürzte Urteile und Erledigungserklärungen mit der in KV 8211 genannten Kostenregelung. Eine frühere andere Entscheidung kann die Ermäßigung ausschließen.",
    7121: "Erforderlich sind Rücknahme vor Eingang der Berufungsbegründung, vor Ablauf des Tages der Übermittlung der Terminsverfügung und vor Ablauf der einschlägigen Anhörungsfrist nach § 153 Abs. 4 Satz 2 SGG. Für eine gleichgestellte Erledigung muss die Kostenregelung der Anmerkung erfüllt sein.",
    8311: "Begünstigte Anerkenntnis-, Verzichts- und verkürzte Urteile erhöhen die Gebühr nicht. Bei einem Kostenbeschluss nach § 91a oder § 269 Abs. 3 Satz 3 ZPO kommt es auf dessen Inhalt an.",
    1630: "Erfasst sind nur die in KV 1630 genannten Anträge nach §§ 169, 173 und 176 GWB.",
  };
  // Der vollständige Tatbestand des gewählten KV-Eintrags einschließlich vorangegangener
  // Entscheidungen und Fristen wird aus dem mitgelieferten amtlichen Normtext ergänzt.
  const verifiedTerms = {
    1221: "Beendigung des gesamten Verfahrens durch Zurücknahme des Rechtsmittels, der Klage oder des Antrags, bevor die Schrift zur Begründung des Rechtsmittels bei Gericht eingegangen ist: Die Gebühr 1220 ermäßigt sich auf Erledigungserklärungen nach § 91a ZPO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt.",
    1222: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 1221 anzuwenden ist, durch 1. Zurücknahme des Rechtsmittels, der Klage oder des Antrags a) vor dem Schluss der mündlichen Verhandlung, b) in den Fällen des § 128 Abs. 2 ZPO vor dem Zeitpunkt, der dem Schluss der mündlichen Verhandlung entspricht, 2. Anerkenntnisurteil, Verzichtsurteil oder Urteil, das nach § 313a Abs. 2 ZPO keinen Tatbestand und keine Entscheidungsgründe enthält, 3. gerichtlichen Vergleich oder 4. Erledigungserklärungen nach § 91a ZPO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile, eine Entscheidung über einen Antrag auf Erlass einer Sicherungsanordnung oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 1220 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    1631: "Beendigung des gesamten Verfahrens durch Zurücknahme des Antrags: Die Gebühr 1630 ermäßigt sich auf",
    5111: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, oder c) im Fall des § 93a Abs. 2 VwGO vor Ablauf der Erklärungsfrist nach § 93a Abs. 2 Satz 1 VwGO, 2. Anerkenntnis- oder Verzichtsurteil, 3. gerichtlichen Vergleich oder 4. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, wenn nicht bereits ein anderes als eines der in Nummer 2 genannten Urteile oder ein Gerichtsbescheid vorausgegangen ist: Die Gebühr 5110 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5113: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil, der Gerichtsbescheid oder der Beschluss in der Hauptsache der Geschäftsstelle übermittelt wird, c) im Fall des § 93a Abs. 2 VwGO vor Ablauf der Erklärungsfrist nach § 93a Abs. 2 Satz 1 VwGO, 2. Anerkenntnis- oder Verzichtsurteil, 3. gerichtlichen Vergleich oder 4. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile, ein Gerichtsbescheid oder Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 5112 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5115: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, c) im Fall des § 93a Abs. 2 VwGO vor Ablauf der Erklärungsfrist nach § 93a Abs. 2 Satz 1 VwGO, 2. Anerkenntnis- oder Verzichtsurteil, 3. gerichtlichen Vergleich oder 4. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile, ein Gerichtsbescheid oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 5114 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5123: "Beendigung des gesamten Verfahrens durch Zurücknahme der Berufung oder der Klage, bevor die Schrift zur Begründung der Berufung bei Gericht eingegangen ist: Die Gebühr 5122 ermäßigt sich auf Erledigungserklärungen nach § 161 Abs. 2 VwGO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt.",
    5124: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 5123 erfüllt ist, durch 1. Zurücknahme der Berufung oder der Klage a) vor dem Schluss der mündlichen Verhandlung, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Beschluss in der Hauptsache der Geschäftsstelle übermittelt wird, oder c) im Fall des § 93a Abs. 2 VwGO vor Ablauf der Erklärungsfrist nach § 93a Abs. 2 Satz 1 VwGO, 2. Anerkenntnis- oder Verzichtsurteil, 3. gerichtlichen Vergleich oder 4. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 5122 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5131: "Beendigung des gesamten Verfahrens durch Zurücknahme der Revision oder der Klage, bevor die Schrift zur Begründung der Revision bei Gericht eingegangen ist: Die Gebühr 5130 ermäßigt sich auf Erledigungserklärungen nach § 161 Abs. 2 VwGO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt.",
    5132: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 5131 erfüllt ist, durch 1. Zurücknahme der Revision oder der Klage a) vor dem Schluss der mündlichen Verhandlung, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Beschluss in der Hauptsache der Geschäftsstelle übermittelt wird, oder c) im Fall des § 93a Abs. 2 VwGO vor Ablauf der Erklärungsfrist nach § 93a Abs. 2 Satz 1 VwGO, 2. Anerkenntnis- oder Verzichtsurteil, 3. gerichtlichen Vergleich oder 4. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 5130 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5211: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme des Antrags a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem der Beschluss der Geschäftsstelle übermittelt wird, 2. gerichtlichen Vergleich oder 3. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Beschluss über den Antrag vorausgegangen ist: Die Gebühr 5210 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5221: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme des Antrags a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem der Beschluss der Geschäftsstelle übermittelt wird, 2. gerichtlichen Vergleich oder 3. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Beschluss über den Antrag vorausgegangen ist: Die Gebühr 5220 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5231: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme des Antrags a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem der Beschluss der Geschäftsstelle übermittelt wird, 2. gerichtlichen Vergleich oder 3. Erledigungserklärungen nach § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Beschluss über den Antrag vorausgegangen ist: Die Gebühr 5230 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    5241: "Beendigung des gesamten Verfahrens durch Zurücknahme der Beschwerde: Die Gebühr 5240 ermäßigt sich auf",
    6110: "Verfahren im Allgemeinen, soweit es sich nicht nach § 45 Abs. 3 FGO erledigt",
    6111: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, oder 2. Beschluss in den Fällen des § 138 FGO, es sei denn, dass bereits ein Urteil oder ein Gerichtsbescheid vorausgegangen ist: Die Gebühr 6110 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    6113: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, oder 2. Beschluss in den Fällen des § 138 FGO, es sei denn, dass bereits ein Urteil oder ein Gerichtsbescheid vorausgegangen ist: Die Gebühr 6112 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    6121: "Beendigung des gesamten Verfahrens durch Zurücknahme der Revision oder der Klage, bevor die Schrift zur Begründung der Revision bei Gericht eingegangen ist: Die Gebühr 6120 ermäßigt sich auf",
    6122: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 6121 erfüllt ist, durch 1. Zurücknahme der Revision oder der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil, der Gerichtsbescheid oder der Beschluss in der Hauptsache der Geschäftsstelle übermittelt wird, oder 2. Beschluss in den Fällen des § 138 FGO, es sei denn, dass bereits ein Urteil, ein Gerichtsbescheid oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 6120 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    6211: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme des Antrags a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem der Beschluss (§ 114 Abs. 4 FGO) der Geschäftsstelle übermittelt wird, oder 2. Beschluss in den Fällen des § 138 FGO, es sei denn, dass bereits ein Beschluss nach § 114 Abs. 4 FGO vorausgegangen ist: Die Gebühr 6210 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    6221: "Beendigung des gesamten Verfahrens durch Zurücknahme der Beschwerde: Die Gebühr 6220 ermäßigt sich auf",
    7111: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, 2. Anerkenntnisurteil, 3. gerichtlichen Vergleich oder angenommenes Anerkenntnis oder 4. Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Urteil oder ein Gerichtsbescheid vorausgegangen ist: Die Gebühr 7110 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    7113: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, 2. Anerkenntnisurteil, 3. gerichtlichen Vergleich oder angenommenes Anerkenntnis oder 4. Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Urteil oder ein Gerichtsbescheid vorausgegangen ist: Die Gebühr 7112 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    7115: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Gerichtsbescheid der Geschäftsstelle übermittelt wird, 2. Anerkenntnisurteil, 3. gerichtlichen Vergleich oder angenommenes Anerkenntnis oder 4. Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Urteil oder ein Gerichtsbescheid vorausgegangen ist: Die Gebühr 7114 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    7121: "Beendigung des gesamten Verfahrens durch Zurücknahme der Berufung oder der Klage, bevor die Schrift zur Begründung der Berufung bei Gericht eingegangen ist und vor Ablauf des Tages, an dem die Verfügung mit der Bestimmung des Termins zur mündlichen Verhandlung der Geschäftsstelle übermittelt wird und vor Ablauf des Tages, an dem die den Beteiligten gesetzte Frist zur Äußerung abgelaufen ist (§ 153 Abs. 4 Satz 2 SGG): Die Gebühr 7120 ermäßigt sich auf Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt.",
    7122: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 7121 erfüllt ist, durch 1. Zurücknahme der Berufung oder der Klage a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Beschluss in der Hauptsache der Geschäftsstelle übermittelt wird, 2. Anerkenntnisurteil, 3. gerichtlichen Vergleich oder angenommenes Anerkenntnis oder 4. Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Urteil oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 7120 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    7131: "Beendigung des gesamten Verfahrens durch Zurücknahme der Revision oder der Klage, bevor die Schrift zur Begründung der Revision bei Gericht eingegangen ist: Die Gebühr 7130 ermäßigt sich auf Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt.",
    7132: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 7131 erfüllt ist, durch 1. Zurücknahme der Revision oder der Klage, a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem das Urteil oder der Beschluss in der Hauptsache der Geschäftsstelle übermittelt wird, 2. Anerkenntnisurteil, 3. gerichtlichen Vergleich oder angenommenes Anerkenntnis oder 4. Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, wenn nicht bereits ein Urteil oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 7130 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    7211: "Beendigung des gesamten Verfahrens durch 1. Zurücknahme des Antrags a) vor dem Schluss der mündlichen Verhandlung oder, b) wenn eine solche nicht stattfindet, vor Ablauf des Tages, an dem der Beschluss (§ 86b Abs. 4 SGG) der Geschäftsstelle übermittelt wird, 2. gerichtlichen Vergleich oder angenommenes Anerkenntnis oder 3. Erledigungserklärungen nach § 197a Abs. 1 Satz 1 SGG i. V. m. § 161 Abs. 2 VwGO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Beteiligten über die Kostentragung oder der Kostenübernahmeerklärung eines Beteiligten folgt, es sei denn, dass bereits ein Beschluss (§ 86b Abs. 4 SGG) vorausgegangen ist: Die Gebühr 7210 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind.",
    7221: "Beendigung des gesamten Verfahrens durch Zurücknahme der Beschwerde: Die Gebühr 7220 ermäßigt sich auf",
    8210: "Verfahren im Allgemeinen (1) Soweit wegen desselben Anspruchs ein Mahnverfahren vorausgegangen ist, entsteht die Gebühr nach Erhebung des Widerspruchs, wenn ein Antrag auf Durchführung der mündlichen Verhandlung gestellt wird, oder mit der Einlegung des Einspruchs; in diesem Fall wird eine Gebühr 8100 nach dem Wert des Streitgegenstands angerechnet, der in das Prozessverfahren übergegangen ist, sofern im Mahnverfahren der Antrag auf Erlass des Vollstreckungsbescheids gestellt wurde. Satz 1 gilt entsprechend, wenn wegen desselben Streitgegenstands ein Europäisches Mahnverfahren vorausgegangen ist. (2) Die Gebühr entfällt bei Beendigung des gesamten Verfahrens ohne streitige Verhandlung, wenn kein Versäumnisurteil oder Urteil nach § 46a Abs. 6 Satz 2 des Arbeitsgerichtsgesetzes ergeht. Bei Erledigungserklärungen nach § 91a ZPO entfällt die Gebühr, wenn keine Entscheidung über die Kosten ergeht oder die Kostenentscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt.",
    8211: "Beendigung des gesamten Verfahrens nach streitiger Verhandlung durch 1. Zurücknahme der Klage vor dem Schluss der mündlichen Verhandlung, wenn keine Entscheidung nach § 269 Abs. 3 Satz 3 ZPO über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt, 2. Anerkenntnisurteil, Verzichtsurteil oder Urteil, das nach § 313a Abs. 2 ZPO keinen Tatbestand und keine Entscheidungsgründe enthält, oder 3. Erledigungserklärungen nach § 91a ZPO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile vorausgegangen ist: Die Gebühr 8210 ermäßigt sich auf Die Zurücknahme des Widerspruchs gegen den Mahnbescheid oder des Einspruchs gegen den Vollstreckungsbescheid stehen der Zurücknahme der Klage gleich. Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind oder Ermäßigungstatbestände mit einem Teilvergleich zusammentreffen.",
    8221: "Beendigung des gesamten Verfahrens durch Zurücknahme der Berufung oder der Klage, bevor die Schrift zur Begründung der Berufung bei Gericht eingegangen ist: Die Gebühr 8220 ermäßigt sich auf Erledigungserklärungen nach § 91a ZPO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt.",
    8222: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 8221 erfüllt ist, durch 1. Zurücknahme der Berufung oder der Klage vor dem Schluss der mündlichen Verhandlung, 2. Anerkenntnisurteil, Verzichtsurteil oder Urteil, das nach § 313a Abs. 2 ZPO keinen Tatbestand und keine Entscheidungsgründe enthält, oder 3. Erledigungserklärungen nach § 91a ZPO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile vorausgegangen ist: Die Gebühr 8220 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind oder Ermäßigungstatbestände mit einem Teilvergleich zusammentreffen.",
    8223: "Beendigung des gesamten Verfahrens durch ein Urteil, das wegen eines Verzichts der Parteien nach § 313a Abs. 1 Satz 2 ZPO keine schriftliche Begründung enthält, wenn nicht bereits ein anderes als eines der in Nummer 8222 Nr. 2 genannten Urteile oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 8220 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn daneben Ermäßigungstatbestände nach Nummer 8222 erfüllt sind oder Ermäßigungstatbestände mit einem Teilvergleich zusammentreffen.",
    8231: "Beendigung des gesamten Verfahrens durch Zurücknahme der Revision oder der Klage, bevor die Schrift zur Begründung der Revision bei Gericht eingegangen ist: Die Gebühr 8230 ermäßigt sich auf Erledigungserklärungen nach § 91a ZPO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt.",
    8232: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 8231 erfüllt ist, durch 1. Zurücknahme der Revision oder der Klage vor dem Schluss der mündlichen Verhandlung, 2. Anerkenntnis- oder Verzichtsurteil oder 3. Erledigungserklärungen nach § 91a ZPO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile vorausgegangen ist: Die Gebühr 8230 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind oder Ermäßigungstatbestände mit einem Teilvergleich zusammentreffen.",
    8311: "Es wird durch Urteil entschieden oder es ergeht ein Beschluss nach § 91a oder § 269 Abs. 3 Satz 3 ZPO, es sei denn, der Beschluss folgt einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei: Die Gebühr 8310 erhöht sich auf Die Gebühr wird nicht erhöht, wenn durch Anerkenntnisurteil, Verzichtsurteil oder Urteil, das nach § 313a Abs. 2 ZPO keinen Tatbestand und keine Entscheidungsgründe enthält, entschieden wird. Dies gilt auch, wenn eine solche Entscheidung mit einem Teilvergleich zusammentrifft.",
    8321: "Beendigung des gesamten Verfahrens durch Zurücknahme der Berufung, des Antrags oder des Widerspruchs, bevor die Schrift zur Begründung der Berufung bei Gericht eingegangen ist: Die Gebühr 8320 ermäßigt sich auf Erledigungserklärungen nach § 91a ZPO stehen der Zurücknahme gleich, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt.",
    8322: "Beendigung des gesamten Verfahrens, wenn nicht Nummer 8321 erfüllt ist, durch 1. Zurücknahme der Berufung oder des Antrags vor dem Schluss der mündlichen Verhandlung, 2. Anerkenntnisurteil, Verzichtsurteil oder Urteil, das nach § 313a Abs. 2 ZPO keinen Tatbestand und keine Entscheidungsgründe enthält, oder 3. Erledigungserklärungen nach § 91a ZPO, wenn keine Entscheidung über die Kosten ergeht oder die Entscheidung einer zuvor mitgeteilten Einigung der Parteien über die Kostentragung oder der Kostenübernahmeerklärung einer Partei folgt, es sei denn, dass bereits ein anderes als eines der in Nummer 2 genannten Urteile vorausgegangen ist: Die Gebühr 8320 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn mehrere Ermäßigungstatbestände erfüllt sind oder Ermäßigungstatbestände mit einem Teilvergleich zusammentreffen.",
    8323: "Beendigung des gesamten Verfahrens durch ein Urteil, das wegen eines Verzichts der Parteien nach § 313a Abs. 1 Satz 2 ZPO keine schriftliche Begründung enthält, wenn nicht bereits ein anderes als eines der in Nummer 8322 Nr. 2 genannten Urteile oder ein Beschluss in der Hauptsache vorausgegangen ist: Die Gebühr 8320 ermäßigt sich auf Die Gebühr ermäßigt sich auch, wenn daneben Ermäßigungstatbestände nach Nummer 8322 erfüllt sind oder solche Ermäßigungstatbestände mit einem Teilvergleich zusammentreffen.",
    8331: "Beendigung des gesamten Verfahrens durch Zurücknahme der Beschwerde: Die Gebühr 8330 ermäßigt sich auf",
  };

  function route(state = {}) {
    const form = [];
    const blank = {
      status: "open",
      amount: null,
      fee: null,
      rate: null,
      base: null,
      value: null,
      kv: "",
      source,
      sourceUrl: source,
      sourceLabel: "Anlage 1 GKG",
      note: "",
      missing: [],
    };
    function answer(key, label, options, hint) {
      form.push({ key, label, type: "select", options, hint: hint || "" });
      return options.some((x) => x.value === state[key]) ? state[key] : null;
    }
    function money(key, label, hint) {
      form.push({ key, label, type: "money", hint: hint || "" });
      const value = String(state[key] ?? "")
        .trim()
        .replace(",", ".");
      if (!/^\d+(?:\.\d{1,2})?$/.test(value)) return null;
      const cents = Math.round(Number(value) * 100);
      return Number.isSafeInteger(cents) && cents > 0 ? cents / 100 : null;
    }
    function result(status, extras = {}) {
      return { form, result: { ...blank, status, ...extras } };
    }
    const pending = () =>
      result("open", {
        missing: [form.at(-1).key],
        note: "Für die Berechnung ist die letzte angezeigte Angabe noch offen.",
      });
    const manual = (note, url = source, title = "Gesetzliche Grundlage") =>
      result("manual", {
        note,
        source: url,
        sourceUrl: url,
        sourceLabel: title,
      });
    const fixed = (fee, kv, note, url = source) =>
      result("calculated", {
        amount: fee,
        fee,
        kv,
        note,
        source: url,
        sourceUrl: url,
        sourceLabel: kv,
      });
    const court = answer("court", "Gerichtsbarkeit", courts);
    if (!court) return pending();
    if (court === "vergabe") {
      const scope = answer("route", "Rechtsweg im Vergabefall", [
        opt("gwb", "Oberlandesgericht nach Teil 4 GWB"),
        opt("chamber", "Nachprüfung vor der Vergabekammer"),
        opt("civil", "Zivilgerichtlicher Rechtsschutz unterhalb der Schwelle"),
        opt("other", "UVgO, Landesrecht oder Rechtsweg noch unklar"),
      ]);
      if (!scope) return pending();
      if (scope !== "gwb") {
        if (scope === "chamber")
          return manual(
            "Die Vergabekammer erhebt Gebühren und Auslagen nach § 182 GWB. Die Kammergebühr ist keine Gerichtsgebühr.",
            "https://www.gesetze-im-internet.de/gwb/__182.html",
            "§ 182 GWB",
          );
        return manual(
          "Die UVgO bestimmt keine einheitliche Gerichtsgebühr. Für eine zivilgerichtliche Klage oder einstweilige Verfügung den Zivilrechtsweg und das tatsächliche Verfahren auswählen. Landesrechtliche Nachprüfungswege haben eigene Kostenregeln.",
          gkg(1),
          "§ 1 GKG",
        );
      }
    }
    const tariff = answer(
      "tariff",
      "Anwendbarer Gebührenstand",
      [opt("2025", "GKG seit 1. Juni 2025"), opt("earlier", "Frühere Fassung")],
      dateRule,
    );
    if (!tariff) return pending();
    if (tariff !== "2025")
      return manual(
        "Die zum maßgeblichen Zeitpunkt geltenden Tatbestände und Gebührentabellen müssen für diesen Altfall bestimmt werden.",
        gkg(71),
        "§ 71 GKG",
      );
    let socialRegime;
    if (court === "sg") {
      socialRegime = answer(
        "regime",
        "Gebührenregime in diesem Rechtszug",
        [
          opt(
            "privileged",
            "Die betrachtete Hauptpartei ist nach § 183 SGG persönlich kostenprivilegiert",
          ),
          opt(
            "flat",
            "Nur die andere Hauptpartei ist nach § 183 SGG privilegiert",
          ),
          opt(
            "value",
            "Weder Kläger noch Beklagter ist in dieser Rolle nach § 183 SGG privilegiert",
          ),
          opt("duration", "Entschädigung wegen überlanger Verfahrensdauer"),
          opt(
            "socialProvider",
            "Erstattungsstreit eines in § 197a Abs. 3 SGG erfassten Trägers",
          ),
          opt("other", "Beiladung oder sonstige Sonderkonstellation"),
        ],
        "§ 183 knüpft an die Beteiligung als Kläger oder Beklagter in der geschützten Eigenschaft an. Bei Überlänge und dem besonderen Erstattungsstreit gilt § 197a SGG.",
      );
      if (!socialRegime) return pending();
      if (socialRegime === "privileged")
        return fixed(
          0,
          "§ 183 SGG",
          "Die betrachtete Hauptpartei zahlt in ihrer geschützten Eigenschaft keine regulären Gerichtsgebühren. Die gesetzlich vorbehaltenen Sonderkosten bleiben gesondert zu prüfen.",
          sgg(183),
        );
      if (socialRegime === "other")
        return manual(
          "Bei Beiladung insbesondere § 197a Abs. 2 SGG und § 192 SGG prüfen.",
          sgg("197a"),
          "§ 197a SGG",
        );
    }
    const exempt = answer(
      "exemption",
      "Greift eine Kostenbefreiung?",
      [
        opt("none", "Keine einschlägige Befreiung"),
        ...(court === "arb"
          ? [
              opt(
                "arbFree",
                "Beschlussverfahren nach § 2a Abs. 1 ArbGG oder anderer Fall des § 2 Abs. 2 GKG",
              ),
            ]
          : []),
        ...(court === "vg"
          ? [
              opt(
                "asylFree",
                "Asylrechtliche Gerichtskostenfreiheit nach § 83b AsylG festgestellt",
              ),
            ]
          : []),
        opt(
          "yes",
          "Andere einschlägige gesetzliche Kostenbefreiung festgestellt",
        ),
        opt("partial", "Nur teilweise befreit oder Sonderentscheidung"),
      ],
      court === "arb"
        ? "Insbesondere sind Verfahren nach § 2a Abs. 1 ArbGG gemäß § 2 Abs. 2 GKG kostenfrei. Persönliche Kostenfreiheit nach § 2 Abs. 4 GKG beachten."
        : court === "vg"
          ? "Sachliche Gebührenfreiheit etwa in Asylsachen nach § 83b AsylG oder für die in § 188 VwGO erfassten Angelegenheiten prüfen. § 188 VwGO enthält eine Ausnahme für bestimmte Erstattungsstreitigkeiten."
          : "Persönliche und sachliche Befreiungen prüfen, insbesondere § 2 GKG. Bei der SGG-Pauschgebühr gilt § 2 GKG über § 184 Abs. 3 SGG entsprechend.",
    );
    if (!exempt) return pending();
    if (exempt === "asylFree")
      return fixed(
        0,
        "§ 83b AsylG",
        "Für die bezeichnete Streitigkeit nach dem AsylG werden weder Gerichtsgebühren noch gerichtliche Auslagen erhoben. Bei Rechtsbehelfen gegen bestimmte Einreise- und Aufenthaltsverbote des Bundesamts auch § 83c AsylG prüfen. Anwaltsvergütung und Kostenerstattung sind gesondert zu prüfen. Für den anwaltlichen Gegenstandswert im gerichtlichen Asylverfahren gilt § 30 RVG.",
        "https://www.gesetze-im-internet.de/asylvfg_1992/__83b.html",
      );
    if (exempt === "arbFree")
      return fixed(
        0,
        "§ 2 Abs. 2 GKG",
        "Für das bezeichnete arbeitsgerichtliche Verfahren werden keine Gerichtskosten erhoben.",
        gkg(2),
      );
    if (exempt === "yes")
      return fixed(
        0,
        "Gesetzliche Kostenbefreiung",
        "Für den geprüften Kostenschuldner bzw. das insgesamt befreite Verfahren entsteht keine Zahlpflicht im geprüften Umfang.",
        gkg(2),
      );
    if (exempt === "partial") return manual(manualCase, gkg(2), "§ 2 GKG");
    if (socialRegime === "flat") {
      const level = answer("flatLevel", "Gericht des Rechtszugs", [
        opt("sg", "Sozialgericht"),
        opt("lsg", "Landessozialgericht"),
        opt("bsg", "Bundessozialgericht"),
      ]);
      if (!level) return pending();
      const end = answer(
        "flatEnd",
        "Abschluss der Streitsache",
        [
          opt(
            "full",
            "Urteil, Gerichtsbescheid oder urteilsvertretende Entscheidung",
          ),
          opt(
            "half",
            "Vergleich, Anerkenntnis, Rücknahme oder sonstige Erledigung nach § 186 Satz 1",
          ),
          opt("lawChange", "Erledigung beruht auf Rechtsänderung"),
          opt(
            "other",
            "Vorausgegangenes Mahnverfahren oder besonderer Abschluss",
          ),
        ],
        "Bei mehreren Gebührenpflichtigen wird die Gebühr nach § 187 SGG zu gleichen Teilen getragen. Hier wird die Pauschgebühr des Rechtszugs insgesamt berechnet. Vorangegangene Mahngebühren bedürfen gesonderter Anrechnung.",
      );
      if (!end) return pending();
      if (end === "other")
        return manual(
          "Anrechnung nach § 184 Abs. 1 Satz 3 SGG oder Einordnung der Erledigungsart gesondert prüfen.",
          sgg(184),
          "§ 184 SGG",
        );
      const amount =
        { sg: 150, lsg: 225, bsg: 300 }[level] *
        { full: 1, half: 0.5, lawChange: 0 }[end];
      return fixed(
        amount,
        "§§ 184–187 SGG",
        "Pauschgebühr des Rechtszugs für die nicht privilegierte Seite. Fälligkeit mit Erledigung nach § 185 SGG. Mehrere Gebührenpflichtige tragen den Gesamtbetrag zu gleichen Teilen.",
        sgg(184),
      );
    }
    const choices = procedures[court].filter((p) => {
      if (socialRegime !== "duration") return true;
      return ["firstLsg", "firstBsg", "revision", "admitRevision"].includes(
        p.id,
      );
    });
    const procKey = answer(
      "procedure",
      "Verfahren oder Rechtszug",
      [
        ...choices.map((p) => opt(p.id, p.title)),
        opt("special", "Anderes Verfahren oder Verfahrensverbindung"),
      ],
      court === "arb"
        ? "§ 12a ArbGG betrifft im ersten Rechtszug des Urteilsverfahrens grundsätzlich die Erstattung der Anwaltskosten und des Zeitverlusts. Die Gerichtsgebühr richtet sich nach dem GKG."
        : "Für mehrere Rechtszüge jeden Abschnitt getrennt prüfen.",
    );
    if (!procKey) return pending();
    if (procKey === "special") return manual(manualCase);
    const proc = choices.find((p) => p.id === procKey);
    const end = answer(
      "outcome",
      "Ausgang dieses Verfahrens",
      [
        ...proc.endings.map((o) => opt(o.id, o.title)),
        opt(
          "partial",
          "Nur teilweise erledigt, Anrechnung oder anderer Sonderfall",
        ),
      ],
      "Eine Ermäßigung setzt die vollständigen Bedingungen des zugehörigen KV-Tatbestands voraus.",
    );
    if (!end) return pending();
    if (end === "partial")
      return manual(
        "Teilwerte, Mehrvergleich, vorausgegangene Mahngebühr oder weitere Kostenansätze können zusätzliche oder anzurechnende Gebühren ergeben.",
      );
    const ending = proc.endings.find((e) => e.id === end);
    const kv = /^\d+$/.test(ending.kv)
      ? "GKG KV " + ending.kv
      : ending.kv + " GKG KV";
    if (end !== "regular") {
      const detail =
        end === "admitted"
          ? "Die Zulassung muss den gesamten Gegenstand erfassen. Das anschließende Rechtsmittelverfahren wird separat bewertet."
          : end === "settlement"
            ? "Erforderlich ist ein gerichtlicher Vergleich, der das gesamte Verfahren im Rechtszug beendet. Ein Teilvergleich genügt nicht."
            : end === "remitted"
              ? "Die Sprungklage ist mangels Zustimmung zur Klageerhebung ohne Vorverfahren nach § 45 Abs. 3 FGO an die Behörde abgegeben worden."
              : verifiedTerms[ending.kv] ||
                requirements[ending.kv] ||
                "Die gesetzlichen Voraussetzungen dieses Gebührentatbestands sind im konkreten Verfahren vollständig zu prüfen.";
      const confirmed = answer(
        "confirmed",
        "Sind die Voraussetzungen dieses Ausgangs erfüllt?",
        [
          opt("yes", "Alle Voraussetzungen sind erfüllt"),
          opt("no", "Abweichender Sachverhalt"),
        ],
        detail,
      );
      if (!confirmed) return pending();
      if (confirmed !== "yes")
        return manual(
          "Bitte den zutreffenden Abschluss wählen oder die Gebühren anhand des Kostenverzeichnisses gesondert bestimmen.",
        );
    }
    if (ending.rate === 0)
      return fixed(
        0,
        kv,
        "Für den gewählten Verfahrensabschnitt entfällt die reguläre Verfahrensgebühr. Gerichtliche Auslagen und andere eigenständige Kostentatbestände sind separat zu prüfen.",
      );
    const interim = procKey.startsWith("urgent");
    let floor = 0,
      cap = valueCap(court, interim),
      value;
    if (court === "fg" && !interim) {
      const fiscal = answer(
        "fiscal",
        "Mindeststreitwert in der Finanzgerichtsbarkeit",
        [
          opt("standard", "Regelfall mit 1.500 € Mindeststreitwert"),
          opt("exception", "Kindergeld oder § 155 Satz 2 FGO"),
        ],
        "§ 52 Abs. 4 Nr. 1 GKG. Bei Kindergeld den gesondert bestimmten Gegenstandswert nach § 52 Abs. 3 GKG eingeben.",
      );
      if (!fiscal) return pending();
      if (fiscal === "standard") floor = 1500;
    }
    if (court === "vg" && !interim) {
      const category = answer("vgLimit", "Gesetzlicher Höchstwert", [
        opt("none", "Keiner der besonderen Höchstwerte aus § 52 Abs. 4 GKG"),
        opt("assets", "Ansprüche nach Vermögensgesetz"),
        opt("hospital", "Streit nach Krankenhausfinanzierungsgesetz"),
        opt("care", "§ 36 Abs. 6 Satz 1 Pflegeberufegesetz"),
      ]);
      if (!category) return pending();
      cap = {
        none: 30000000,
        assets: 500000,
        hospital: 2500000,
        care: 1500000,
      }[category];
    }
    if (court === "vergabe") {
      const gross = money(
        "grossContract",
        "Maßgebliche Bruttoauftragssumme in Euro",
        "§ 50 Abs. 2 GKG sieht für diesen Rechtsweg fünf Prozent der Bruttoauftragssumme vor.",
      );
      if (gross == null) return pending();
      value = Math.round(gross * 100) / 2000;
    } else {
      value = money(
        "value",
        interim
          ? "Streitwert des Eilverfahrens in Euro"
          : "Maßgeblicher Streitwert dieses Rechtszugs in Euro",
        interim
          ? "Den gerichtlich festgesetzten oder gesondert ermittelten Eilwert eingeben. § 53 GKG enthält eigene Verweise. Der Hauptsachestreitwert wird hier nicht pauschal halbiert."
          : court === "arb"
            ? "Bei Bestand oder Kündigung des Arbeitsverhältnisses § 42 Abs. 2 GKG beachten: höchstens ein Vierteljahresentgelt, ohne Abfindung. Bei Rechtsmitteln gilt der Wert des angegriffenen Teils."
            : "Den ermittelten oder festgesetzten Wert dieses Verfahrens eingeben. Der Auffangwert nach § 52 Abs. 2 GKG von 5.000 € setzt fehlende genügende Anhaltspunkte voraus.",
      );
      if (value == null) return pending();
    }
    value = Math.min(cap, Math.max(floor, value));
    // Bei einer prozentualen Wertberechnung kann der Wert Bruchteile eines Cent
    // enthalten. Für die Stufen des § 34 zählt auch ein angefangener Mehrbetrag.
    const tableValue = Math.max(0.01, Math.ceil(value * 100 - 0.000001) / 100);
    if (!window.KostenModell?.baseFee)
      return manual(
        "Die Tabelle nach § 34 GKG ist nicht geladen.",
        gkg(34),
        "§ 34 GKG",
      );
    const base = window.KostenModell.baseFee("gkg", tableValue, "2025");
    const amount = Math.max(
      15,
      Math.floor(
        (Math.round(base * 100) * Math.round(ending.rate * 100)) / 100 + 0.5,
      ) / 100,
    );
    return result("calculated", {
      value: tableValue,
      rate: ending.rate,
      base,
      amount,
      fee: amount,
      kv,
      sourceLabel: kv,
      note: "Verfahrensgebühr für diesen Rechtszug. Auslagen und Anwaltsvergütung werden gesondert bestimmt.",
    });
  }
  function valueCap(court, interim) {
    return court === "sg" && !interim ? 2500000 : 30000000;
  }
  window.GerichtskostenFach = Object.freeze({
    courts,
    fields: (state) => route(state).form,
    calculate: (state) => route(state).result,
  });
})();
