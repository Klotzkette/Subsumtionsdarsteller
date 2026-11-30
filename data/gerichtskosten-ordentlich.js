(() => {
  "use strict";

  // Aktuelle Fassungen von GKG, FamGKG, GNotKG, OWiG und BVerfGG, geprüft am 30.11.2026.
  const official = "https://www.gesetze-im-internet.de/";
  const sources = {
    GKG: "gkg_2004/anlage_1.html",
    FamGKG: "famgkg/anlage_1.html",
    GNotKG: "gnotkg/anlage_1.html",
    OWiG: "owig_1968/__107.html",
    BVerfGG: "bverfgg/__34.html",
    StPO: "stpo/__467.html",
  };
  const courts = [
    ["zivil", "Zivilgericht"],
    ["straf", "Strafgericht"],
    ["owi", "Bußgeldverfahren"],
    ["familie", "Familiengericht"],
    ["nachlass", "Nachlassgericht"],
    ["vollzug", "Strafvollstreckungskammer · Strafvollzug"],
    ["bverfg", "Bundesverfassungsgericht"],
  ].map(([value, label]) => ({ value, label }));

  // Die Nummer dient zugleich als Auswahlschlüssel und als Fundstelle.
  const civil = [
    ["1210", "Erste Instanz · reguläres Verfahren", 3],
    ["1211", "Erste Instanz · vollständige Beendigung nach KV 1211", 1],
    ["1220", "Berufung · reguläres Verfahren", 4],
    [
      "1221",
      "Berufung · vollständige Rücknahme vor Eingang der Begründungsschrift",
      1,
    ],
    ["1222", "Berufung · sonstige vollständige Beendigung nach KV 1222", 2],
    ["1230", "Revision · reguläres Verfahren", 5],
    [
      "1231",
      "Revision · vollständige Rücknahme vor Eingang der Begründungsschrift",
      1,
    ],
    ["1232", "Revision · sonstige vollständige Beendigung nach KV 1232", 3],
    ["1100", "Mahnverfahren · Antrag auf Mahnbescheid", 0.5],
    [
      "1410",
      "Arrest oder einstweilige Verfügung · erste Instanz, regulär",
      1.5,
    ],
    [
      "1411",
      "Arrest oder einstweilige Verfügung · vollständige begünstigte Beendigung",
      1,
    ],
    [
      "1412",
      "Arrest oder einstweilige Verfügung · erhöhende Entscheidung nach KV 1412",
      3,
    ],
  ];

  const enforcement = [
    ["3810", "Antrag auf gerichtliche Entscheidung zurückgewiesen", 1],
    ["3811", "Antrag auf gerichtliche Entscheidung zurückgenommen", 0.5],
    ["3820", "Beschwerde oder Rechtsbeschwerde verworfen", 2],
    ["3821", "Beschwerde oder Rechtsbeschwerde zurückgenommen", 1],
    [
      "3830",
      "Antrag auf Aussetzung oder einstweilige Anordnung zurückgewiesen",
      0.5,
    ],
    ["einzelfall", "Anderer Ausgang oder besondere Kostenentscheidung"],
  ];
  const familyKinds = [
    ["ehe", "Ehesache mit etwaigen Folgesachen"],
    ["streit", "Selbständige Familienstreitsache im regulären Verfahren"],
    ["kind", "Selbständige Sorge- oder Umgangssache im regulären Verfahren"],
    [
      "vereinfacht",
      "Vereinfachtes Verfahren über den Unterhalt Minderjähriger",
    ],
    ["andere", "Andere Familiensache oder einstweilige Anordnung"],
  ];
  const family = {
    ehe: [
      ["1110", "Familiengericht · reguläres Verfahren", 2],
      ["1111", "Familiengericht · Ermäßigung nach KV 1111", 0.5],
      ["1120", "Beschwerde · reguläres Verfahren", 3],
      [
        "1121",
        "Beschwerde · vollständige Rücknahme vor Eingang der Begründung",
        0.5,
      ],
      ["1122", "Beschwerde · Ermäßigung nach KV 1122", 1],
      ["1130", "Rechtsbeschwerde · reguläres Verfahren", 4],
      [
        "1131",
        "Rechtsbeschwerde · vollständige Rücknahme vor Eingang der Begründung",
        1,
      ],
      [
        "1132",
        "Rechtsbeschwerde · spätere rechtzeitige Rücknahme nach KV 1132",
        2,
      ],
    ],
    streit: [
      ["1220", "Familiengericht · reguläres Verfahren", 3],
      ["1221", "Familiengericht · vollständige Beendigung nach KV 1221", 1],
      ["1222", "Beschwerde · reguläres Verfahren", 4],
      [
        "1223",
        "Beschwerde · vollständige Rücknahme vor Eingang der Begründung",
        1,
      ],
      ["1224", "Beschwerde · sonstige vollständige Beendigung nach KV 1224", 2],
      ["1225", "Rechtsbeschwerde · reguläres Verfahren", 5],
      [
        "1226",
        "Rechtsbeschwerde · vollständige Rücknahme vor Eingang der Begründung",
        1,
      ],
      [
        "1227",
        "Rechtsbeschwerde · spätere rechtzeitige Rücknahme nach KV 1227",
        3,
      ],
    ],
    vereinfacht: [
      [
        "1210",
        "Festsetzung nach § 249 Abs. 1 FamFG, außerhalb § 253 Abs. 1 Satz 2 FamFG",
        0.5,
      ],
      ["1211", "Beschwerde gegen die Festsetzung nach § 256 FamFG", 1],
      [
        "1212",
        "Beschwerde · Beendigung ohne Endentscheidung nach KV 1212",
        0.5,
      ],
      ["1213", "Rechtsbeschwerde · reguläres Verfahren", 1.5],
      [
        "1214",
        "Rechtsbeschwerde · vollständige Rücknahme vor Eingang der Begründung",
        0.5,
      ],
      [
        "1215",
        "Rechtsbeschwerde · spätere rechtzeitige Rücknahme nach KV 1215",
        1,
      ],
    ],
    kind: [
      [
        "1310",
        "Familiengericht · gebührenpflichtige Sorge- oder Umgangssache",
        0.5,
      ],
      ["1314", "Beschwerde gegen die Endentscheidung · reguläres Verfahren", 1],
      ["1315", "Beschwerde · Beendigung nach KV 1315", 0.5],
      ["1316", "Rechtsbeschwerde · reguläres Verfahren", 1.5],
      [
        "1317",
        "Rechtsbeschwerde · vollständige Rücknahme vor Eingang der Begründung",
        0.5,
      ],
      [
        "1318",
        "Rechtsbeschwerde · spätere rechtzeitige Rücknahme nach KV 1318",
        1,
      ],
    ],
  };

  const penaltyBands = [
    [
      "3110",
      "Geldstrafe bis 180 Tagessätze oder Freiheitsstrafe bis 6 Monate",
      169,
    ],
    [
      "3111",
      "Geldstrafe über 180 Tagessätze oder Freiheitsstrafe über 6 Monate bis 1 Jahr",
      338,
    ],
    ["3112", "Freiheitsstrafe über 1 bis 2 Jahre", 507],
    ["3113", "Freiheitsstrafe über 2 bis 4 Jahre", 676],
    ["3114", "Freiheitsstrafe über 4 bis 10 Jahre", 845],
    ["3115", "Freiheitsstrafe über 10 Jahre oder lebenslang", 1200],
  ];
  const criminal = [
    [
      "urteil",
      "Verurteilung im ersten Rechtszug ohne vorausgegangenen Strafbefehl",
      1,
    ],
    ["3118", "Rechtskräftiger Strafbefehl ohne nachfolgendes Urteil", 0.5],
    ["3118+3119", "Strafbefehl und Urteil nach unbeschränktem Einspruch", 1],
    ["3120", "Berufung mit Urteil", 1.5],
    [
      "3121",
      "Berufung ohne Urteil, keine Rücknahme vor Ablauf der Begründungsfrist",
      0.5,
    ],
    ["3121-frei", "Berufung vor Ablauf der Begründungsfrist zurückgenommen"],
    [
      "3130",
      "Revision mit Urteil oder Beschluss nach § 349 Abs. 2 oder 4 StPO",
      2,
    ],
    [
      "3131",
      "Revision anderweitig beendet, keine Rücknahme vor Ablauf der Begründungsfrist",
      1,
    ],
    ["3131-frei", "Revision vor Ablauf der Begründungsfrist zurückgenommen"],
    [
      "3116",
      "Gesonderte Gebühr für eine oder mehrere Maßregeln im ersten Rechtszug",
    ],
    [
      "freispruch",
      "Vollständiger Freispruch mit Kostenübernahme durch die Staatskasse",
    ],
    [
      "einzelfall",
      "Teilfreispruch, beschränktes Rechtsmittel oder besondere Kostenentscheidung",
    ],
  ];
  const owi = [
    ["behoerde", "Verwaltungsbehörde · Bußgeldbescheid"],
    [
      "halter",
      "Verwaltungsbehörde · abschließende Halterkostenentscheidung nach § 25a StVG",
    ],
    ["4110", "Gericht · Urteil oder Beschluss nach § 72 OWiG"],
    [
      "4111",
      "Einspruch nach Akteneingang bei Gericht vor Beginn der Hauptverhandlung zurückgenommen",
    ],
    [
      "4111-frei",
      "Rücknahme nach KV 4111 nach Zurückverweisung an die Verwaltungsbehörde",
    ],
    ["4112", "Einspruch nach Beginn der Hauptverhandlung zurückgenommen"],
    [
      "4120",
      "Rechtsbeschwerde mit Urteil oder Beschluss nach § 79 Abs. 5 OWiG",
    ],
    [
      "4121",
      "Rechtsbeschwerde anderweitig beendet, keine Rücknahme vor Ablauf der Begründungsfrist",
    ],
    [
      "4121-frei",
      "Rechtsbeschwerde vor Ablauf der Begründungsfrist zurückgenommen",
    ],
    ["einzelfall", "Abweichende Kostenentscheidung oder weiterer Sonderfall"],
  ];
  const estate = [
    ["12100", "Testament · besondere amtliche Verwahrung", 82],
    ["12101", "Verfügung von Todes wegen · Eröffnung", 109],
    ["12210", "Erbschein · erstmalige Erteilung", 1],
    [
      "23300",
      "Erbschein · gesonderte Abnahme der eidesstattlichen Versicherung durch das Gericht",
      1,
    ],
    [
      "12211",
      "Erbscheinsantrag · ohne Endentscheidung oder rechtzeitig zurückgenommen",
      0.3,
      218,
    ],
    ["12212", "Erbschein · sonstige Beendigung ohne Erteilung", 0.5, 436],
    [
      "12220",
      "Beschwerde gegen die Endentscheidung wegen des Hauptgegenstands · regulär",
      1,
      872,
    ],
    [
      "12230",
      "Rechtsbeschwerde gegen die Endentscheidung wegen des Hauptgegenstands · regulär",
      1.5,
      1308,
    ],
  ];
  const constitutional = [
    ["frei", "Keine Missbrauchsgebühr auferlegt"],
    ["festgesetzt", "Missbrauchsgebühr im Beschluss ausdrücklich auferlegt"],
  ];

  const tableA = [
    [2000, 500, 21],
    [10000, 1000, 22.5],
    [25000, 3000, 30.5],
    [50000, 5000, 40.5],
    [200000, 15000, 140],
    [500000, 30000, 210],
    [30000000, 50000, 210],
  ];
  const tableB = [
    [2000, 500, 4],
    [10000, 1000, 6],
    [25000, 3000, 8],
    [50000, 5000, 10],
    [200000, 15000, 27],
    [500000, 30000, 50],
    [5000000, 50000, 80],
    [10000000, 200000, 130],
    [20000000, 250000, 150],
    [30000000, 500000, 280],
    [60000000, 1000000, 120],
  ];
  function valueFee(value, table, initial) {
    let lower = 500;
    let result = initial;
    for (const [upper, step, increment] of table) {
      if (value <= lower) break;
      result += Math.ceil((Math.min(value, upper) - lower) / step) * increment;
      lower = upper;
    }
    return result;
  }
  function select(key, label, rows, hint) {
    return {
      key,
      label,
      type: "select",
      options: rows.map(([value, name]) => ({ value, label: name })),
      hint,
    };
  }
  function money(key, label, hint) {
    return { key, label, type: "money", hint, min: 0.01, step: 0.01 };
  }
  const stageLabel = "Welcher Verfahrensschritt soll berechnet werden?";
  const reductionHint =
    "Für eine Ermäßigung müssen Art, Zeitpunkt und Umfang der Beendigung sowie die weiteren Voraussetzungen der genannten KV-Nummer erfüllt sein.";
  const stageTables = {
    zivil: civil,
    straf: criminal,
    owi,
    nachlass: estate,
    vollzug: enforcement,
    bverfg: constitutional,
  };
  const sourceLaw = {
    zivil: "GKG",
    straf: "GKG",
    owi: "GKG",
    familie: "FamGKG",
    nachlass: "GNotKG",
    vollzug: "GKG",
    bverfg: "BVerfGG",
  };
  const find = (rows, code) => rows?.find(([key]) => key === code);
  function fields(s = {}) {
    if (!Object.hasOwn(sourceLaw, s.court)) return [];
    const result = [];
    let rows = stageTables[s.court];
    if (s.court === "familie") {
      result.push(
        select("familyType", "Welche Familiensache liegt vor?", familyKinds),
      );
      if (!Object.hasOwn(family, s.familyType)) return result;
      rows = family[s.familyType];
    }
    const periodHint =
      "Tarifstand 30. November 2026. Bei älteren Verfahren kann das Übergangsrecht einen früheren Tarif vorsehen.";
    result.push(
      select(
        "stage",
        s.court === "bverfg"
          ? "Was hat das Bundesverfassungsgericht festgesetzt?"
          : stageLabel,
        rows,
        ["familie", "zivil"].includes(s.court)
          ? periodHint + " " + reductionHint
          : periodHint,
      ),
    );
    if (!find(rows, s.stage)) return result;
    switch (s.court) {
      case "zivil":
      case "familie":
        result.push(
          money(
            "value",
            s.court === "zivil"
              ? "Streitwert dieses Rechtszugs (€)"
              : "Verfahrenswert für diese Gebühr (€)",
            s.court === "familie"
              ? "Festgesetzten oder vorläufig angenommenen Wert angeben. Im Verbund können für verschiedene Gegenstände unterschiedliche Gebührensätze gelten."
              : "Maßgeblich ist der Streitwert des ausgewählten Rechtszugs.",
          ),
        );
        break;
      case "vollzug":
        if (s.stage !== "einzelfall")
          result.push(
            money(
              "value",
              "Streitwert des gewählten Vollzugsverfahrens (€)",
              "Der Wert richtet sich nach der Bedeutung der Sache für den Antragsteller. Der Auffangwert von 5.000 € greift erst bei fehlenden Anhaltspunkten (§§ 60, 52 GKG).",
            ),
          );
        break;
      case "straf":
        if (find(criminal, s.stage)[2])
          result.push(
            select(
              "penalty",
              "Welche rechtskräftige Strafe ist für die Gebühr maßgeblich?",
              s.stage === "3118" ? penaltyBands.slice(0, 2) : penaltyBands,
              "Bei Freiheits- und Geldstrafe 30 Tagessätze als einen Monat hinzurechnen. Bei Verwarnung gilt die vorbehaltene Geldstrafe. Bei nachträglicher Gesamtstrafenbildung nach § 55 StGB zählt der Zuwachs.",
            ),
          );
        break;
      case "owi":
        if (
          !["halter", "4111-frei", "4121-frei", "einzelfall"].includes(s.stage)
        )
          result.push(
            money(
              "fine",
              "Festgesetzte Geldbuße (€)",
              s.stage === "behoerde"
                ? "Betrag im Bußgeldbescheid eingeben."
                : "Rechtskräftige Geldbuße angeben. Mehrere im selben Verfahren gegen dieselbe Person festgesetzte Bußen grundsätzlich addieren.",
            ),
          );
        break;
      case "nachlass":
        if (!["12100", "12101"].includes(s.stage))
          result.push({
            ...money(
              "value",
              "Maßgeblicher Geschäftswert (€)",
              "Für den Erbschein ist regelmäßig der Nachlasswert beim Erbfall abzüglich der vom Erblasser herrührenden Verbindlichkeiten maßgeblich (§ 40 GNotKG). Beschränkungen auf Erbteile gesondert berücksichtigen.",
            ),
            min: 0,
          });
        break;
      case "bverfg":
        if (s.stage === "festgesetzt")
          result.push({
            ...money(
              "misuseFee",
              "Im Beschluss festgesetzte Gebühr (€)",
              "Betrag aus dem gerichtlichen Beschluss übernehmen. Die gesetzliche Obergrenze beträgt 2.600 €.",
            ),
            min: 0.01,
            max: 2600,
          });
        break;
    }
    return result;
  }

  function parseMoney(value) {
    if (typeof value === "number")
      return Number.isFinite(value) && Number(value.toFixed(2)) === value
        ? value
        : NaN;
    const raw = String(value ?? "").trim();
    // Ohne Komma ist ein einzelner Punkt mit 1–2 Nachkommastellen das Dezimalzeichen.
    if (/^\d+(?:[.,]\d{1,2})?$/.test(raw)) return Number(raw.replace(",", "."));
    if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(raw))
      return Number(raw.replaceAll(".", "").replace(",", "."));
    return NaN;
  }
  const cents = (value) => Math.round((value + Number.EPSILON) * 100) / 100;
  function result(
    status,
    law,
    kv,
    note,
    amount = null,
    rate = null,
    base = null,
    missing = [],
  ) {
    const source = law ? official + sources[law] : "";
    return {
      status,
      amount,
      fee: amount,
      rate,
      base,
      kv,
      source,
      sourceUrl: source,
      sourceLabel: law ? "Amtlicher Gesetzestext · " + law : "",
      note,
      missing,
    };
  }
  function valueResult(s, row, law) {
    const isEstate = law === "GNotKG";
    const value = parseMoney(s.value);
    const base = isEstate
      ? valueFee(value, tableB, 15)
      : valueFee(value, tableA, 40);
    const rate = row[2];
    const cap = row[3] ?? Infinity;
    const fee = Math.min(
      cap,
      Math.max(
        s.court === "zivil" && s.stage === "1100" ? 38 : 15,
        cents(base * rate),
      ),
    );
    let note;
    if (law === "GKG")
      note =
        "Eine Verfahrensgebühr des ausgewählten Rechtszugs. Die Verteilung auf die Parteien richtet sich nach der Kostenentscheidung (§§ 91 ff. ZPO).";
    if (s.court === "zivil" && s.stage === "1100")
      note =
        "Mindestgebühr 38 €. Bei anschließendem Prozess ist die Gebühr nach KV 1210 für denselben Streitgegenstand um die bereits entstandene Mahngebühr zu mindern.";
    if (s.court === "vollzug")
      note =
        "Wertgebühr für die gerichtliche Entscheidung im Strafvollzug (§ 60 i. V. m. § 52 GKG). Die Kostenentscheidung folgt § 121 StVollzG.";
    if (law === "FamGKG")
      note =
        "Eine Gerichtsgebühr für den angegebenen Verfahrenswert. Die Kostenverteilung folgt der gerichtlichen Entscheidung. Bei unterschiedlich beendeten Verbundteilen ist eine gesonderte Berechnung erforderlich.";
    if (law === "GNotKG")
      note =
        "Geschäftswert nach § 40 GNotKG, bei Beschwerden zusätzlich § 61 GNotKG. Eine vom Gericht abgenommene eidesstattliche Versicherung wird neben der Erbscheinserteilung gesondert nach KV 23300 berechnet.";
    if (Number.isFinite(cap))
      note +=
        " Der gesetzliche Höchstbetrag dieser Gebühr beträgt " + cap + " €.";
    if (value > (isEstate ? 60000000 : 30000000))
      note += " Der allgemeine gesetzliche Werthöchstbetrag wurde angewandt.";
    const section = { GKG: "§ 34", FamGKG: "§ 28", GNotKG: "§ 34 Tabelle B" }[
      law
    ];
    return result(
      "calculated",
      law,
      law + " " + section + ", KV " + s.stage,
      note,
      fee,
      rate,
      base,
    );
  }
  function criminalResult(s) {
    if (s.stage === "einzelfall")
      return result(
        "manual",
        "GKG",
        "GKG Vorbem. 3.1, §§ 465–473 StPO",
        "Kostenentscheidung und Umfang des Rechtsmittels prüfen. Bei teilweisem Erfolg kann das Gericht die Gebühr ermäßigen.",
      );
    if (s.stage === "freispruch")
      return result(
        "calculated",
        "StPO",
        "§ 467 Abs. 1 StPO",
        "Die Staatskasse trägt bei dem hier gewählten vollständigen Freispruch die Verfahrensauslagen und die notwendigen Auslagen des Angeklagten. Für den Freigesprochenen fällt hier keine Gerichtsgebühr an.",
        0,
      );
    if (s.stage.endsWith("-frei"))
      return result(
        "calculated",
        "GKG",
        "GKG KV " + s.stage.slice(0, 4),
        "Die Gebühr des zurückgenommenen Rechtsmittels entfällt. Gebühren früherer Rechtszüge sind gesondert zu prüfen.",
        0,
      );
    if (s.stage === "3116")
      return result(
        "calculated",
        "GKG",
        "GKG KV 3116",
        "Diese Festgebühr entsteht im ersten Rechtszug gesondert für eine oder mehrere rechtskräftig angeordnete Maßregeln.",
        84,
      );
    const base = find(penaltyBands, s.penalty)[2];
    const rate = find(criminal, s.stage)[2];
    const combined = s.stage === "3118+3119";
    const kv =
      s.stage === "urteil"
        ? s.penalty
        : (combined ? "3118 und 3119" : s.stage) + " i. V. m. " + s.penalty;
    let note =
      "Verfahrensgebühr für die Strafe einer Person im ausgewählten Rechtszug. Bei Verurteilung trägt der Angeklagte grundsätzlich die Kosten (§ 465 StPO). Gesonderte Gebühren für Maßregeln, Geldbußen und Auslagen können hinzukommen.";
    if (combined)
      note +=
        " Strafbefehl und Urteil ergeben hier jeweils eine halbe Gebühr bei gleicher Bemessungsgrundlage.";
    return result(
      "calculated",
      "GKG",
      "GKG KV " + kv,
      note,
      cents(base * rate),
      rate,
      base,
    );
  }
  function owiResult(s) {
    if (s.stage === "einzelfall")
      return result(
        "manual",
        "GKG",
        "GKG Vorbem. 4.1, § 46 OWiG",
        "Bei abweichender Kostenentscheidung, mehreren Betroffenen oder beschränktem Rechtsmittel die Kostengrundentscheidung und die maßgebliche Geldbuße prüfen.",
      );
    if (s.stage.endsWith("-frei"))
      return result(
        "calculated",
        "GKG",
        "GKG KV " + s.stage.slice(0, 4),
        "Für den gewählten Tatbestand fällt keine Gerichtsgebühr an.",
        0,
      );
    if (s.stage === "halter")
      return result(
        "calculated",
        "OWiG",
        "§ 107 Abs. 2 OWiG",
        "Behördliche Gebühr für die abschließende Entscheidung nach § 25a StVG. Auslagen werden gesondert erhoben.",
        20,
      );
    const fine = parseMoney(s.fine);
    if (s.stage === "behoerde")
      return result(
        "calculated",
        "OWiG",
        "§ 107 Abs. 1 OWiG",
        "Gebühr der Verwaltungsbehörde von 5 % der festgesetzten Geldbuße, mindestens 25 €, höchstens 7.500 €. Zustellauslagen können hinzukommen.",
        Math.max(25, Math.min(7500, cents(fine * 0.05))),
      );
    const base = Math.max(60, Math.min(18000, cents(fine * 0.1)));
    const rate = { 4110: 1, 4111: 0.25, 4112: 0.5, 4120: 2, 4121: 1 }[s.stage];
    const amount = Math.max(s.stage === "4111" ? 19 : 0, cents(base * rate));
    return result(
      "calculated",
      "GKG",
      "GKG KV " + s.stage,
      "Die Ausgangsgebühr nach KV 4110 beträgt 10 % der rechtskräftigen Geldbuße, mindestens 60 € und höchstens 18.000 €. Bei KV 4111 beträgt die ermäßigte Gebühr mindestens 19 €. Die Geldbuße selbst ist gesondert zu zahlen.",
      amount,
      rate,
      base,
    );
  }
  function calculate(s = {}) {
    const law = sourceLaw[s.court];
    if (!Object.hasOwn(sourceLaw, s.court))
      return result(
        "open",
        null,
        "",
        "Rechtsweg auswählen.",
        null,
        null,
        null,
        ["Rechtsweg"],
      );
    const missing = fields(s)
      .filter((f) => {
        if (f.type === "select")
          return !f.options.some((option) => option.value === s[f.key]);
        const amount = parseMoney(s[f.key]);
        return (
          !Number.isFinite(amount) ||
          amount < f.min ||
          (f.max !== undefined && amount > f.max)
        );
      })
      .map((f) => f.label);
    if (missing.length)
      return result(
        "open",
        law,
        "",
        "Die Berechnung benötigt eine gültige Angabe in jedem angezeigten Feld.",
        null,
        null,
        null,
        missing,
      );
    switch (s.court) {
      case "vollzug":
        if (s.stage === "einzelfall")
          return result(
            "manual",
            law,
            "GKG KV 3810–3830, § 121 StVollzG",
            "Die Grundentscheidung und etwaige Aufteilung von Kosten und notwendigen Auslagen ergeben sich aus der gerichtlichen Entscheidung.",
          );
        return valueResult(s, find(enforcement, s.stage), law);
      case "zivil":
        return valueResult(s, find(civil, s.stage), law);
      case "familie":
        if (s.familyType === "andere")
          return result(
            "manual",
            law,
            "FamGKG Anlage 1",
            "Für diesen Verfahrenstyp den einschlägigen Hauptabschnitt des Kostenverzeichnisses und den gerichtlich festgesetzten Verfahrenswert prüfen.",
          );
        return valueResult(s, find(family[s.familyType], s.stage), law);
      case "straf":
        return criminalResult(s);
      case "owi":
        return owiResult(s);
      case "nachlass": {
        const row = find(estate, s.stage);
        if (["12100", "12101"].includes(s.stage))
          return result(
            "calculated",
            law,
            "GNotKG KV " + s.stage,
            s.stage === "12101"
              ? "Bei gleichzeitiger Eröffnung mehrerer Verfügungen desselben Erblassers durch dasselbe Gericht fällt diese Gebühr einmal an."
              : "Die Gebühr umfasst die besondere amtliche Verwahrung, die Mitteilung und die Herausgabe.",
            row[2],
          );
        return valueResult(s, row, law);
      }
      case "bverfg":
        if (s.stage === "frei")
          return result(
            "calculated",
            law,
            "§ 34 Abs. 1 BVerfGG",
            "Das Verfahren ist grundsätzlich kostenfrei. Eine Zurückweisung oder Nichtannahme löst für sich keine Missbrauchsgebühr aus.",
            0,
          );
        return result(
          "calculated",
          law,
          "§ 34 Abs. 2 BVerfGG",
          "Übernommen wird die ausdrücklich im Einzelfall auferlegte Missbrauchsgebühr. Sie betrifft die im Gesetz genannten Beschwerden oder den Antrag auf einstweilige Anordnung.",
          cents(parseMoney(s.misuseFee)),
        );
    }
  }
  window.GerichtskostenOrdentlich = { courts, fields, calculate };
})();
