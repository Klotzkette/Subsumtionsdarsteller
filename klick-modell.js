(() => {
  "use strict";
  const laws = {
    BGB: {
      title: "Bürgerliches Gesetzbuch",
      norms: window.BGB_NORMS,
      stand: window.BGB_SOURCE.stand,
      source: "https://www.gesetze-im-internet.de/bgb/",
    },
    ...window.GESETZE,
  };
  const catalog = new Map(
    Object.entries(laws).map(([name, law]) => [
      name,
      new Map(law.norms.map((n) => [n.id, n])),
    ]),
  );
  const lookup = (law, id) => catalog.get(law)?.get(id);
  const normPrefix = (law, id) =>
    /^\d/.test(id)
      ? law === "GG" || laws[law]?.unit === "Art."
        ? "Art. "
        : "§ "
      : "";
  const citation = (law, id) => normPrefix(law, id) + id + " " + law;
  const areas = {
    civil: {
      heading: "Anspruch aufbauen",
      parties: ["Prüfung für", "Gegenseite"],
      roles: [
        "Anspruchsgrundlage",
        "Ergänzende Norm",
        "Gegenrecht",
        "Verfahren",
      ],
    },
    criminal: {
      heading: "Strafrecht prüfen",
      parties: ["Beschuldigte Person", "Weitere beteiligte Person"],
      roles: [
        "Tatbestand",
        "Ergänzende Norm",
        "Rechtfertigung / Schuld",
        "Verfahren",
      ],
    },
    public: {
      heading: "Öffentliches Recht prüfen",
      parties: [
        "Betroffene Person / Unternehmen",
        "Behörde, Leistungsträger oder weitere Beteiligte",
      ],
      roles: [
        "Ermächtigungsgrundlage",
        "Voraussetzung",
        "Verfahren",
        "Rechtsschutz",
      ],
    },
    aml: {
      heading: "Sorgfaltspflichten prüfen",
      parties: ["Verpflichtete Stelle", "Vertragspartner"],
      roles: ["Pflicht", "Anwendungsbereich", "Ergänzende Norm", "Aufsicht"],
    },
  };
  const migrationLaws = new Set([
    "AufenthG",
    "AufenthV",
    "FreizügG/EU",
    "StAG",
    "AZRG",
    "BeschV",
    "IntV",
    "AsylG",
    "AsylbLG",
  ]);
  const geasLaws = new Set([
    "AsylVfVO",
    "AnerkennungsVO",
    "AMMVO",
    "ScreeningVO",
    "ScreeningÄndVO",
    "EurodacVO",
    "RückkehrgrenzVO",
    "KrisenVO",
    "AufnahmeRL",
    "NeuansiedlungsVO",
  ]);
  const careLaws = new Set([
    "SGB I",
    "SGB V",
    "SGB IX",
    "SGB X",
    "SGB XI",
    "SGB XII",
    "PflBG",
    "WBVG",
    "PflegeZG",
    "FPfZG",
  ]);
  function domainOf(law) {
    if (["MarkenG", "DesignG"].includes(law)) return "markendesign";
    if (["MaBV", "HOAI", "AbschlagsV"].includes(law)) return "baurecht";
    if (["BetrKV", "HeizkostenV", "WoFlV", "WiStG", "EGBGB"].includes(law)) return "bgb";
    if (law === "KI-VO") return "ki";
    if (geasLaws.has(law)) return "geas";
    if (migrationLaws.has(law)) return "migration";
    if (careLaws.has(law)) return "pflege";
    if (law === "WEG") return "weg";
    if (law === "AGG") return "agg";
    return "";
  }
  function scope(law) {
    if (
      migrationLaws.has(law) ||
      geasLaws.has(law) ||
      law === "KI-VO" ||
      (careLaws.has(law) && !["WBVG", "PflegeZG", "FPfZG"].includes(law))
    )
      return "public";
    if (law === "GwG") return "aml";
    if (
      [
        "GG",
        "VwVfG",
        "VwGO",
        "KWG",
        "ZAG",
        "WpIG",
        "FGO",
        "SGG",
        "BVerfGG",
        "UVgO",
        "AO",
        "SGB VI",
      ].includes(law)
    )
      return "public";
    if (["StGB", "StPO", "OWiG", "StVollzG", "WiStG"].includes(law)) return "criminal";
    return "civil";
  }
  const cache = new Map();
  function statutoryFirst(law, id) {
    // Preserve the numeric targets already present in published case URLs.
    return (
      (law === "StGB" && id === "261") ||
      (law === "GWB" && ["106", "160", "171"].includes(id))
    );
  }
  function paths(law, id) {
    const key = law + ":" + id;
    if (cache.has(key)) return cache.get(key);
    const n = lookup(law, id);
    if (!n) return [];
    const registered = window.KLICK_PFADE?.[law]?.[id] || [];
    const additions = registered.filter((path) => path.ergaenzung);
    let authored = registered.filter((path) => !path.ergaenzung);
    if (law === "BGB") {
      const base = window.BGB_SCHEMAS[id] || [];
      authored = [
        ...base,
        ...window
          .genericSchema(n)
          .filter(
            (s) => !s.isWorksheet && !base.some((b) => b.title === s.title),
          ),
        ...Object.values(window.BGB_BOOKS).flatMap((b) => b[id] || []),
      ];
    }
    const passages = window.normParagraphs(n.text).map((p) => ({
      sourceLabel:
        normPrefix(law, id) +
        id +
        (p.number ? " Abs. " + p.number : "") +
        " " +
        law,
      sourceText: p.text,
    }));
    const statutory = window.statutorySchemas(n, passages, law);
    if (n.note)
      for (const path of statutory)
        path.checks.push({
          label: "Geltung der ausgewählten Regelung",
          question:
            "Ist die konkret geprüfte Regelung trotz der amtlichen Einschränkung auf diesen Fall anwendbar? " +
            n.note,
        });
    const existing = statutoryFirst(law, id)
      ? [...statutory, ...authored]
      : [...authored, ...statutory];
    const result = [
      ...existing,
      ...(window.STREITFRAGEN[law]?.[id] || []),
      ...additions,
    ];
    cache.set(key, result);
    return result;
  }
  function defaultIndex(law, id) {
    const registered = window.KLICK_PFADE?.[law]?.[id];
    const preferred = registered?.find((path) => path.standardpfad === true);
    if (preferred) {
      const index = paths(law, id).indexOf(preferred);
      if (index >= 0) return index;
    }
    if (statutoryFirst(law, id))
      return Math.max(
        0,
        paths(law, id).findIndex((v) => !v.statutory),
      );
    if (law === "BGB" && id === "307")
      return Math.max(
        0,
        paths(law, id).findIndex((v) => v.title.startsWith("Gesamtprüfung")),
      );
    // Keep numbered links stable while opening a hand-authored path by default.
    if (
      registered?.some((path) => path.ergaenzung) &&
      paths(law, id)[0].statutory
    ) {
      const authored = paths(law, id).findIndex((path) => !path.statutory);
      if (authored >= 0) return authored;
    }
    return 0;
  }
  // AND: a failed necessary condition settles the branch. OR: one established
  // alternative suffices. An undecided alternative can still change the outcome.
  function combine(values, any = false) {
    if (!values.length) return "unknown";
    const decisive = any ? "yes" : "no";
    if (values.includes(decisive)) return decisive;
    if (values.includes("unknown")) return "unknown";
    if (values.includes("disputed")) return "disputed";
    return any ? "no" : "yes";
  }
  function chosenBranch(node, key, answers) {
    const value = answers[key + "-choice"];
    const branch = typeof value === "string"
      ? node.branches.find((item) => item.id === value)
      : Number.isInteger(value) ? node.branches[value] : null;
    if (!branch) return null;
    return { branch, prefix: key + ".b" + (branch.id ?? value) + "." };
  }
  function nodeStatus(node, key, answers) {
    if (node.branches) {
      const selected = chosenBranch(node, key, answers);
      if (!selected) return "unknown";
      return (
        selected.branch.outcome ||
        groupStatus(selected.branch.checks, selected.prefix, answers)
      );
    }
    const group = node.any || node.all;
    if (group)
      return combine(
        group.map((child, i) => nodeStatus(child, key + "." + i, answers)),
        !!node.any,
      );
    const value = answers[key];
    return ["yes", "no", "disputed"].includes(value) ? value : "unknown";
  }
  function groupStatus(nodes, prefix, answers) {
    const values = nodes.map((n, i) => nodeStatus(n, prefix + i, answers));
    const premises = values.filter((_, i) => nodes[i].premise);
    if (premises.length) {
      const applicability = combine(premises);
      if (applicability !== "yes") return applicability;
    }
    return combine(values);
  }
  // Only decisive branches that are active in this assessment can supply its result.
  function conclusionFor(schema, answers = {}, status = "yes") {
    const property = status === "no" ? "negativeConclusion" : "conclusion";
    const fallback = status === "no" ? "" : schema?.conclusion || "";
    function specific(node, key) {
      if (nodeStatus(node, key, answers) !== status) return [];
      if (node.branches) {
        const { branch, prefix } = chosenBranch(node, key, answers);
        const nested = (branch.checks || []).flatMap((child, index) =>
          specific(child, prefix + index),
        );
        return nested.length
          ? nested
          : branch[property]
            ? [branch[property]]
            : [];
      }
      return (node.any || node.all || []).flatMap((child, index) =>
        specific(child, key + "." + index),
      );
    }
    if (!schema || groupStatus(schema.checks, "p", answers) !== status)
      return fallback;
    const statements = schema.checks.flatMap((node, index) =>
      specific(node, "p" + index),
    );
    return statements.length ? [...new Set(statements)].join(" ") : fallback;
  }
  // Each choice names a legal question and its actual basis. The rule chooses
  // a variant where one paragraph supports different legal consequences.
  const goals = {
    civil: [
      [
        "Zahlung verlangen",
        [
          ["Kaufpreis", "BGB", "433", "Kaufpreis"],
          ["Miete", "BGB", "535", "Mietzahlung"],
          ["Werklohn", "BGB", "631"],
          ["Nicht autorisierte Zahlung erstatten", "BGB", "675u", "Erstattung"],
          ["Provision des Handelsvertreters", "HGB", "87"],
          ["Gewinnanteil einer GmbH", "GmbHG", "29"],
        ],
      ],
      [
        "Lieferung, Nacherfüllung oder Herausgabe",
        [
          ["Kaufsache übergeben und übereignen", "BGB", "433", "Übergabe"],
          ["Mangelhafte Kaufsache", "BGB", "439"],
          ["Eigentümer verlangt Herausgabe", "BGB", "985"],
          ["Ohne Rechtsgrund geleistet", "BGB", "812"],
          ["Aussonderung in der Insolvenz", "InsO", "47"],
        ],
      ],
      [
        "Schadensersatz prüfen",
        [
          ["Pflichtverletzung im Schuldverhältnis", "BGB", "280"],
          ["Verletzung eines geschützten Rechts", "BGB", "823"],
          ["Haftung der GmbH-Geschäftsführung", "GmbHG", "43"],
          ["Haftung des AG-Vorstands", "AktG", "93"],
        ],
      ],
      [
        "Klausel oder Gegenrecht prüfen",
        [
          ["AGB im Vertrag", "BGB", "307", "Gesamtprüfung"],
          ["Klauselverbot mit Wertungsmöglichkeit", "BGB", "308"],
          ["Klauselverbot ohne Wertungsmöglichkeit", "BGB", "309"],
          ["Handelskauf und Mängelrüge", "HGB", "377"],
          ["Verjährungseinrede", "BGB", "214"],
          ["Aufrechnung", "BGB", "387"],
        ],
      ],
      [
        "Vertretung und Gesellschaft",
        [
          ["Vertretung beim Vertragsschluss", "BGB", "164"],
          ["Prokura", "HGB", "48"],
          ["Vertretung einer GmbH", "GmbHG", "35"],
          ["Vertretung einer AG", "AktG", "78"],
        ],
      ],
      [
        "Insolvenzverfahren",
        [
          ["Zahlungsunfähigkeit", "InsO", "17"],
          ["Überschuldung", "InsO", "19"],
          ["Antragspflicht", "InsO", "15a"],
          ["Forderung anmelden", "InsO", "174"],
        ],
      ],
      [
        "Restrukturierung",
        [
          ["Krisenfrüherkennung", "StaRUG", "1"],
          ["Gestaltbare Rechtsverhältnisse", "StaRUG", "2"],
          ["Planmehrheit", "StaRUG", "25"],
          ["Stabilisierungsanordnung", "StaRUG", "49"],
        ],
      ],
      [
        "Wettbewerb und Kartellrecht",
        [
          ["Irreführende Handlung", "UWG", "5"],
          ["Beseitigung und Unterlassung", "UWG", "8"],
          ["Kartellverbot", "GWB", "1"],
          ["Kartellschadensersatz", "GWB", "33a"],
        ],
      ],
      [
        "Streitfrage entscheiden",
        [["Angebot ohne Erklärungsbewusstsein", "BGB", "145", "Streitfrage"]],
      ],
      [
        "Zivilprozess und Vollstreckung",
        [
          ["Klage erheben", "ZPO", "253"],
          ["Feststellungsklage", "ZPO", "256"],
          ["Berufung", "ZPO", "511"],
          ["Zwangsvollstreckung", "ZPO", "750"],
        ],
      ],
      [
        "Gericht, Gebühren und Kosten",
        [
          ["Welches Zivilgericht ist zuständig?", "GVG", "23"],
          ["Anwaltsvergütung bestimmen", "RVG", "2"],
          ["Rahmengebühr bemessen", "RVG", "14"],
          [
            "Verfahrensgebühr im Vergütungsverzeichnis",
            "RVG",
            "Anlage 1",
            "Verfahrensgebühr",
          ],
          ["Wertgebühr berechnen", "GKG", "34"],
          [
            "Kostenverzeichnis im Zivilprozess",
            "GKG",
            "Anlage 1",
            "Zivilprozess erster Instanz",
          ],
          ["Verfahrenswert in Ehesachen", "FamGKG", "43"],
          [
            "Notargebühr beim Kaufvertrag",
            "GNotKG",
            "Anlage 1",
            "Notarielle Beurkundung",
          ],
          ["Gerichtsvollzieherkosten prüfen", "GvKostG", "9"],
          ["Zeugen- oder Sachverständigenvergütung", "JVEG", "1"],
        ],
      ],
      [
        "Familie und Erbfolge",
        [
          ["Verwandtenunterhalt", "BGB", "1601"],
          ["Kindeswohl", "BGB", "1666"],
          ["Gesetzliche Erbfolge", "BGB", "1924"],
          ["Pflichtteil", "BGB", "2303"],
        ],
      ],
    ],
    public: [
      [
        "Erlaubnis oder Aufsichtsmaßnahme",
        [
          ["Bankgeschäfte und Finanzdienstleistungen", "KWG", "32"],
          ["Einschreiten bei unerlaubten Geschäften", "KWG", "37"],
          ["Zahlungsdienste", "ZAG", "10"],
          ["Finanztransfergeschäft", "ZAG", "1", "Finanztransfergeschäft"],
          ["E-Geld-Geschäft", "ZAG", "11"],
          ["Wertpapierdienstleistungen", "WpIG", "15"],
        ],
      ],
      [
        "Verwaltungsverfahren und Grundrechte",
        [
          ["Verwaltungsakt", "VwVfG", "35"],
          ["Anhörung", "VwVfG", "28"],
          ["Berufsfreiheit", "GG", "12"],
          ["Gerichtlicher Rechtsschutz", "GG", "19"],
        ],
      ],
      [
        "Verwaltungsgerichtlicher Rechtsschutz",
        [
          ["Klageart und Klagebefugnis", "VwGO", "42"],
          ["Aufschiebende Wirkung", "VwGO", "80"],
          ["Einstweilige Anordnung", "VwGO", "123"],
        ],
      ],
    ],
    aml: [
      [
        "Anwendungsbereich bestimmen",
        [
          ["Verpflichtete", "GwG", "2"],
          ["Wirtschaftlich Berechtigte", "GwG", "3"],
        ],
      ],
      [
        "Präventionspflichten prüfen",
        [
          ["Allgemeine Sorgfaltspflichten", "GwG", "10"],
          ["Risikomanagement", "GwG", "4"],
          ["Dokumentation und Aufbewahrung", "GwG", "8"],
          ["Transparenzregister", "GwG", "20"],
        ],
      ],
      [
        "Meldung und Aufsicht",
        [
          ["Meldepflicht", "GwG", "43"],
          ["Transaktion nach Meldung", "GwG", "46"],
          ["Zuständige Aufsichtsbehörde", "GwG", "50"],
        ],
      ],
    ],
    criminal: [
      [
        "Straftat prüfen",
        [
          ["Betrug", "StGB", "263"],
          ["Diebstahl", "StGB", "242"],
          ["Körperverletzung", "StGB", "223"],
          ["Sachbeschädigung", "StGB", "303"],
          ["Untreue", "StGB", "266"],
          ["Geldwäsche", "StGB", "261"],
        ],
      ],
      [
        "Allgemeine Voraussetzungen",
        [
          ["Vorsatz und Fahrlässigkeit", "StGB", "15"],
          ["Bedingter Vorsatz · Streitfrage", "StGB", "15", "Streitfrage"],
          ["Tatbestandsirrtum", "StGB", "16"],
          ["Versuch", "StGB", "22"],
          ["Notwehr", "StGB", "32"],
          ["Entschuldigender Notstand", "StGB", "35"],
        ],
      ],
      [
        "Vom Verdacht zum Verfahren",
        [
          ["Anfangsverdacht", "StPO", "152"],
          ["Ermittlungen", "StPO", "160"],
          ["Anklage oder Einstellung", "StPO", "170"],
          ["Eröffnung des Hauptverfahrens", "StPO", "203"],
        ],
      ],
      [
        "Beweise und Rechtsmittel",
        [
          ["Zeugnisverweigerung", "StPO", "52"],
          ["Beweisaufnahme", "StPO", "244"],
          ["Beweiswürdigung", "StPO", "261"],
          ["Berufung", "StPO", "312"],
          ["Revision", "StPO", "333"],
        ],
      ],
    ],
  };
  goals.civil.push([
    "Arbeits- und Familiensachen",
    [
      ["Rechtsweg zum Arbeitsgericht", "ArbGG", "2"],
      ["Arbeitsgerichtliches Urteilsverfahren", "ArbGG", "46"],
      ["Soziale Rechtfertigung einer Kündigung", "KSchG", "1"],
      ["Verfahrenseinleitender Antrag", "FamFG", "23"],
      ["Erbscheinsantrag", "FamFG", "352"],
    ],
  ]);
  goals.public.push(
    [
      "Steuer-, Sozial- und Verfassungsrecht",
      [
        ["Steuererstattung", "AO", "37"],
        ["Klage vor dem Finanzgericht", "FGO", "40"],
        ["Aussetzung der Vollziehung", "FGO", "69"],
        ["Erwerbsminderungsrente", "SGB VI", "43"],
        ["Klage vor dem Sozialgericht", "SGG", "54"],
        ["Sozialgerichtlicher Eilrechtsschutz", "SGG", "86b"],
        ["Verfassungsbeschwerde", "BVerfGG", "90"],
        ["Gebühren des Bundesverfassungsgerichts", "BVerfGG", "34"],
      ],
    ],
    [
      "Unterschwellenvergabe",
      [
        ["Anwendungsbereich", "UVgO", "1"],
        ["Verfahrensart", "UVgO", "8"],
      ],
    ],
  );
  goals.criminal.push([
    "Bußgeld und Strafvollzug",
    [
      ["Einspruch gegen den Bußgeldbescheid", "OWiG", "67"],
      ["Hauptverhandlung", "OWiG", "71"],
      ["Gerichtliche Entscheidung im Vollzug", "StVollzG", "109"],
    ],
  ]);
  goals.public.push(
    [
      "Aufenthalt, Freizügigkeit und Staatsangehörigkeit",
      [
        ["Familiennachzug zu Deutschen", "AufenthG", "28"],
        ["Ehegattennachzug", "AufenthG", "30"],
        ["Kindernachzug", "AufenthG", "32"],
        ["Weitere Angehörige und Härtefälle", "AufenthG", "36"],
        ["Visum", "AufenthG", "6"],
        ["Berufsausbildung", "AufenthG", "16a"],
        ["Arbeit als Fachkraft", "AufenthG", "18a"],
        ["Blaue Karte EU", "AufenthG", "18g"],
        ["Aufenthalt verlängern", "AufenthG", "8"],
        ["Dauerhafter Aufenthalt", "AufenthG", "9"],
        ["Unionsfreizügigkeit", "FreizügG/EU", "2"],
        ["Freizügigkeit für Angehörige", "FreizügG/EU", "3"],
        ["Einbürgerung", "StAG", "10"],
        ["Ausweisung", "AufenthG", "53"],
        ["Abschiebung", "AufenthG", "58"],
        ["Duldung", "AufenthG", "60a"],
      ],
    ],
    [
      "Asyl, Schutz und Existenzsicherung",
      [
        ["Zeitlich anwendbares Asylrecht", "AsylG", "87e"],
        ["Asylantrag", "AsylG", "14"],
        ["Internationaler Schutz", "AsylG", "3"],
        ["Eilrechtsschutz", "AsylG", "36"],
        ["Klage und Frist", "AsylG", "74"],
        ["Leistungsberechtigung", "AsylbLG", "1"],
        ["Behandlung bei Krankheit", "AsylbLG", "4"],
      ],
    ],
    [
      "Pflegeleistungen und Rechtsschutz",
      [
        ["Pflegebedürftigkeit", "SGB XI", "14"],
        ["Pflegegrad", "SGB XI", "15"],
        ["Begutachtung", "SGB XI", "18"],
        ["Pflegegeld", "SGB XI", "37"],
        ["Pflegesachleistungen", "SGB XI", "36"],
        ["Kombinationsleistung", "SGB XI", "38"],
        ["Verhinderungspflege", "SGB XI", "39"],
        ["Kurzzeitpflege", "SGB XI", "42"],
        ["Gemeinsamer Jahresbetrag", "SGB XI", "42a"],
        ["Vollstationäre Pflege", "SGB XI", "43"],
        ["Entlastungsbetrag", "SGB XI", "45b"],
        ["Pflegehilfsmittel", "SGB XI", "40"],
        ["Hilfe zur Pflege", "SGB XII", "61"],
        ["Häusliche Krankenpflege", "SGB V", "37"],
        ["Private Pflegepflichtversicherung", "SGB XI", "23"],
        [
          "Widerspruch gegen den Pflegebescheid",
          "SGG",
          "84",
          "Widerspruch gegen den Pflegekassenbescheid",
        ],
      ],
    ],
    [
      "Pflegeberuf und Anerkennung",
      [
        ["Erlaubnis für die Berufsbezeichnung", "PflBG", "2"],
        ["Abschluss aus einem Drittstaat", "PflBG", "40"],
        ["Abschluss aus EU, EWR oder Schweiz", "PflBG", "41"],
      ],
    ],
  );
  goals.civil.push([
    "Pflege, Angehörige und Heimvertrag",
    [
      ["Pflegezeit im Arbeitsverhältnis", "PflegeZG", "3"],
      ["Familienpflegezeit", "FPfZG", "2"],
      ["Wohn- und Betreuungsvertrag", "WBVG", "1"],
      [
        "Betreuung bei Pflegebedarf",
        "BGB",
        "1814",
        "Betreuung bei Pflegebedarf prüfen",
      ],
    ],
  ]);
  for (const catalog of [
    window.GRUNDLAGEN_WEG,
    window.GRUNDLAGEN_AGG,
    window.GRUNDLAGEN_KI,
    window.GRUNDLAGEN_GEAS,
  ]) {
    for (const group of catalog || []) {
      const choices = group.items.map(({ label, law, id, path }) => [
        label,
        law,
        id,
        path,
      ]);
      if (choices.length)
        goals[scope(choices[0][1])].push([group.label, choices]);
    }
  }
  window.KlickModell = {
    laws,
    lookup,
    citation,
    domainOf,
    scope,
    paths,
    areas,
    chosenBranch,
    conclusionFor,
    defaultIndex,
    goals,
    nodeStatus,
    groupStatus,
    combine,
  };
})();
