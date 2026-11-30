// Direkt wählbare Wirtschaftsrechtsansprüche und ihre ergänzenden Prüfpfade.
(() => {
  "use strict";
  const registry = (window.KLICK_PFADE ||= {});
  const insolvency = (registry.InsO ||= {});
  const check = (label, question, ref, refs) => ({
    label,
    question,
    ...(ref ? { ref } : {}),
    ...(refs ? { refs } : {}),
  });
  const any = (label, ...children) => ({ label, any: children });
  const all = (label, ...children) => ({ label, all: children });
  const choice = (label, question, branches, ref) => ({
    label,
    question,
    branches,
    ...(ref ? { ref } : {}),
  });
  const way = (label, ...checks) => ({ label, checks });

  function add(id, title, obersatz, conclusion, checks, sources = []) {
    (insolvency[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      sources,
      ergaenzung: true,
    });
  }
  const source = (id) => ({
    label: "§ " + id + " InsO",
    url: "https://www.gesetze-im-internet.de/inso/__" + id + ".html",
  });
  function standing() {
    return check(
      "Verfahren und Zuständigkeit",
      "Ist das Verfahren eröffnet und macht der Insolvenzverwalter den Anspruch für die Masse geltend, bei Eigenverwaltung der Sachwalter?",
      "InsO:129",
      ["InsO:27", "InsO:280"],
    );
  }
  function debtorAct() {
    return check(
      "Rechtshandlung des Schuldners vor Eröffnung",
      "Hat der Schuldner vor Verfahrenseröffnung durch eigenes Handeln oder bewusstes Unterlassen die angegriffene Vermögenswirkung herbeigeführt? Bei einer Vollstreckung die eigene Mitwirkung prüfen.",
      "InsO:129",
      ["InsO:140", "InsO:141"],
    );
  }
  function disadvantage() {
    return check(
      "Gläubigerbenachteiligung",
      "Stünden den Insolvenzgläubigern ohne die Handlung bei wirtschaftlicher Betrachtung bessere Befriedigungsmöglichkeiten zur Verfügung?",
      "InsO:129",
    );
  }
  function timing(years) {
    return check(
      "Zeitfenster · " + years + " Jahre",
      "Fiel die nach § 140 InsO maßgebliche rechtliche Wirkung in die letzten " +
        years +
        " Jahre vor dem nach § 139 InsO maßgeblichen Eröffnungsantrag oder in die Zeit danach bis zur Verfahrenseröffnung?",
      "InsO:140",
      ["InsO:139"],
    );
  }
  function debtorIntent() {
    return check(
      "Benachteiligungsvorsatz des Schuldners",
      "Wusste der Schuldner bei der Handlung, dass die Gläubiger dadurch schlechter stehen würden, und wollte er dies oder nahm er es billigend in Kauf?",
      "InsO:133",
    );
  }
  function knowledge(congruent) {
    const insolvencyKnowledge = congruent
      ? all(
          "Kenntnis der eingetretenen Zahlungsunfähigkeit",
          check(
            "Bereits zahlungsunfähig",
            "War der Schuldner zur Zeit der Handlung bereits zahlungsunfähig?",
            "InsO:17",
          ),
          check(
            "Kenntnis des Empfängers",
            "Kannte der Empfänger diesen Zustand bei der Handlung?",
          ),
          any(
            "Zahlungserleichterung nach § 133 Abs. 3 Satz 2",
            check(
              "Keine Zahlungserleichterung",
              "Fehlte eine Zahlungsvereinbarung oder sonstige vom Empfänger gewährte Zahlungserleichterung?",
            ),
            check(
              "Gegenvermutung entkräftet",
              "Ist trotz gewährter Zahlungserleichterung die Vermutung fehlender Kenntnis der Zahlungsunfähigkeit durch konkrete Umstände entkräftet?",
            ),
          ),
        )
      : check(
          "Drohende oder eingetretene Zahlungsunfähigkeit bekannt",
          "Wusste der Empfänger bei der Handlung, dass dem Schuldner die Zahlungsunfähigkeit zumindest drohte?",
          "InsO:18",
          ["InsO:17"],
        );
    return any(
      "Kenntnis des Anfechtungsgegners",
      check(
        "Kenntnis im Einzelfall",
        "Ergeben die konkreten Umstände unabhängig von der gesetzlichen Vermutung, dass der andere Teil bei der Handlung den Benachteiligungsvorsatz des Schuldners kannte?",
        "InsO:133",
      ),
      all(
        "Kenntnis kraft gesetzlicher Vermutung",
        insolvencyKnowledge,
        check(
          "Benachteiligung bekannt",
          "Wusste der andere Teil, dass die Handlung die Gläubiger benachteiligte?",
        ),
        check(
          "Vermutung trägt",
          "Bleibt die Kenntnisvermutung des § 133 Abs. 1 Satz 2 nach Berücksichtigung der gegenläufigen Umstände bestehen?",
          "InsO:133",
        ),
      ),
    );
  }
  function cashExchange() {
    return any(
      "Bargeschäft nach § 142 InsO",
      check(
        "Kein unmittelbarer gleichwertiger Austausch",
        "Fehlt eine gleichwertige Gegenleistung, die in engem zeitlichen Zusammenhang in das Vermögen des Schuldners gelangte? Für Arbeitsentgelt die Sonderregel des Absatzes 2 beachten.",
        "InsO:142",
      ),
      all(
        "Bargeschäft bei erkannter Unlauterkeit",
        check(
          "Unlauteres Handeln",
          "Handelte der Schuldner bei dem Austausch unlauter, etwa indem er die Gegenleistung gezielt dem Gläubigerzugriff entziehen wollte?",
          "InsO:142",
        ),
        check(
          "Unlauterkeit erkannt",
          "Hat der andere Teil das unlautere Handeln des Schuldners tatsächlich erkannt?",
        ),
      ),
    );
  }
  function intentRoute() {
    return choice(
      "Art der Rechtshandlung",
      "Welche Handlung wird angefochten? Bei einem Vertrag mit einer nahestehenden Person kann neben Absatz 4 auch der passende Weg nach Absatz 1 bis 3 geprüft werden.",
      [
        way(
          "Andere Vermögensverschiebung · zehn Jahre",
          timing("zehn"),
          debtorIntent(),
          knowledge(false),
          cashExchange(),
        ),
        way(
          "Sicherung oder Befriedigung wie geschuldet · vier Jahre",
          timing("vier"),
          debtorIntent(),
          knowledge(true),
          cashExchange(),
        ),
        way(
          "Sicherung oder Befriedigung nicht wie beanspruchbar · vier Jahre",
          timing("vier"),
          debtorIntent(),
          knowledge(false),
          cashExchange(),
        ),
        way(
          "Entgeltlicher Vertrag mit nahestehender Person · zwei Jahre",
          check(
            "Entgeltlicher Vertrag",
            "Hat der Schuldner selbst mit dem anderen Teil einen entgeltlichen Vertrag geschlossen?",
          ),
          check(
            "Näheverhältnis",
            "War der Vertragspartner dem Schuldner im Sinne von § 138 InsO zur Zeit des Vertragsabschlusses nahestehend?",
            "InsO:138",
          ),
          check(
            "Unmittelbare Benachteiligung",
            "Verschlechterte bereits der Vertrag selbst mit Eintritt seiner rechtlichen Wirkung die Befriedigungsmöglichkeiten der Insolvenzgläubiger?",
            "InsO:129",
          ),
          check(
            "Vertragsschluss innerhalb des Zeitfensters",
            "Wurde der Vertrag höchstens zwei Jahre vor dem maßgeblichen Eröffnungsantrag oder nach dem Antrag vor der Eröffnung geschlossen?",
            "InsO:139",
            ["InsO:140"],
          ),
          check(
            "Ausschluss wegen Unkenntnis",
            "Bleibt die Anfechtung nach den zugrunde gelegten Tatsachen möglich, weil der Ausschluss wegen fehlender Kenntnis des Benachteiligungsvorsatzes bei Vertragsschluss nicht eingreift?",
            "InsO:133",
          ),
          check(
            "Kein geschütztes Bargeschäft",
            "Liegt die angefochtene Leistung außerhalb des Bargeschäftsschutzes? Bei einem unmittelbaren, gleichwertigen Austausch den passenden Weg nach § 133 Abs. 1 bis 3 mit § 142 Abs. 1 prüfen.",
            "InsO:142",
          ),
        ),
      ],
      "InsO:133",
    );
  }
  function opponent() {
    return any(
      "Richtiger Anfechtungsgegner",
      check(
        "Unmittelbarer Empfänger",
        "Hat gerade die in Anspruch genommene Person den Vorteil aus der angefochtenen Handlung erlangt?",
        "InsO:143",
      ),
      check(
        "Rechtsnachfolger",
        "Ist die Person Gesamtrechtsnachfolger des Empfängers oder greift für einen sonstigen Rechtsnachfolger eine der Alternativen des § 145 Abs. 2 ein?",
        "InsO:145",
      ),
    );
  }
  function returnScope() {
    return choice(
      "Umfang der Rückgewähr",
      "Was hat der Empfänger aus dem Vermögen des Schuldners erlangt?",
      [
        way(
          "Entgeltliche Leistung",
          check(
            "Gegenstand oder Wertersatz",
            "Entspricht das noch offene Verlangen dem zurückzugewährenden Gegenstand oder, soweit Rückgewähr in Natur ausscheidet, dem geschuldeten Wertersatz?",
            "InsO:143",
            ["BGB:818", "BGB:819"],
          ),
        ),
        way(
          "Unentgeltliche Leistung",
          any(
            "Rückgewähr nach § 143 Abs. 2 InsO",
            check(
              "Noch bereichert",
              "Besteht die Bereicherung des Empfängers im geltend gemachten Umfang noch?",
              "InsO:143",
            ),
            check(
              "Verschärfte Haftung",
              "Wusste der Empfänger bereits vor dem maßgeblichen Wegfall der Bereicherung oder musste er nach den Umständen wissen, dass die Leistung die Gläubiger benachteiligt? Entspricht die Forderung der danach geschuldeten Rückgewähr?",
              "InsO:143",
            ),
          ),
        ),
      ],
      "InsO:143",
    );
  }
  const modernLaw = {
    premise: true,
    ...check(
      "Anwendbare Fassung",
      "Unterliegt das Verfahren den seit dem 5. April 2017 geltenden Anfechtungsregeln? Für früher eröffnete Verfahren ist die Überleitung nach Art. 103j EGInsO zu prüfen.",
    ),
  };
  const transition = {
    label: "Art. 103j EGInsO · Überleitung",
    url: "https://www.gesetze-im-internet.de/eginso/art_103j.html",
  };
  const avoidanceTitle = "Rückgewähr nach Vorsatzanfechtung";
  add(
    "143",
    avoidanceTitle,
    "Der Insolvenzverwalter oder bei Eigenverwaltung der Sachwalter könnte vom Anfechtungsgegner Rückgewähr zur Masse aus § 143 Abs. 1 in Verbindung mit §§ 133, 129 InsO verlangen.",
    "Der Anspruch auf Rückgewähr zur Insolvenzmasse besteht nach dem ausgewählten Tatbestand im geprüften Umfang. Bei einer unentgeltlichen Leistung richtet sich der Umfang auch nach § 143 Abs. 2 InsO.",
    [
      standing(),
      modernLaw,
      debtorAct(),
      disadvantage(),
      intentRoute(),
      opponent(),
      returnScope(),
    ],
    [
      source("143"),
      source("133"),
      source("129"),
      source("139"),
      source("140"),
      source("142"),
      source("145"),
      source("146"),
      transition,
    ],
  );
  add(
    "133",
    "Vorsätzliche Benachteiligung als Anfechtungsgrund",
    "Die Rechtshandlung könnte nach § 133 in Verbindung mit § 129 InsO anfechtbar sein.",
    "Der ausgewählte Anfechtungstatbestand ist nach den bestätigten Angaben erfüllt. Für das Leistungsbegehren sind anschließend Empfänger und Umfang der Rückgewähr nach § 143 InsO zu prüfen.",
    [modernLaw, debtorAct(), disadvantage(), intentRoute()],
    [source("133"), source("129"), source("142"), source("143"), transition],
  );

  // Die Einzelprüfung des Anfechtungsgrundes bleibt dieselbe wie im Normkatalog.
  // Auf § 143 erhalten die spezialgesetzlichen Voraussetzungen eine eigene Anspruchsprüfung.
  function addRelatedGround(id, title, name, scope) {
    const ground = insolvency[id].find((path) => path.title === name);
    add(
      "143",
      title,
      "Der Insolvenzverwalter oder bei Eigenverwaltung der Sachwalter könnte Rückgewähr zur Masse aus § 143 InsO in Verbindung mit §§ " +
        id +
        ", 129 InsO verlangen.",
      "Die Voraussetzungen für die Rückgewähr sind nach dem geprüften Anfechtungsgrund im festgehaltenen Umfang erfüllt.",
      [
        standing(),
        { label: name, ref: "InsO:" + id, all: ground.checks },
        opponent(),
        scope,
      ],
      [source("143"), source(id), source("129"), source("139"), source("140")],
    );
  }
  addRelatedGround(
    "130",
    "Rückgewähr nach kongruenter Deckung",
    "Kongruente Deckung",
    all(
      "Rückgewähr und gesetzliche Ausnahmen",
      check(
        "Margensicherheit",
        "Liegt die Rechtshandlung außerhalb des Ausnahmetatbestands für die Bestellung von Finanzsicherheiten nach § 130 Abs. 1 Satz 2?",
        "InsO:130",
      ),
      returnScope(),
    ),
  );
  addRelatedGround(
    "131",
    "Rückgewähr nach inkongruenter Deckung",
    "Inkongruente Deckung",
    returnScope(),
  );
  addRelatedGround(
    "134",
    "Rückgewähr einer unentgeltlichen Leistung",
    "Unentgeltliche Leistung",
    any(
      "Umfang nach § 143 Abs. 2 InsO",
      check(
        "Fortbestehende Bereicherung",
        "Ist der Empfänger im verlangten Umfang noch bereichert?",
        "InsO:143",
      ),
      check(
        "Kenntnis vor Entreicherung",
        "Wusste der Empfänger vor dem maßgeblichen Wegfall der Bereicherung oder musste er nach den Umständen wissen, dass die Leistung die Gläubiger benachteiligt? Ist die verlangte Rückgewähr in diesem Umfang noch offen?",
        "InsO:143",
      ),
    ),
  );

  const commercial = (registry.HGB ||= {});
  const commissionTitle = "Zahlung einer fälligen Handelsvertreterprovision";
  (commercial["87a"] ||= []).push({
    ergaenzung: true,
    title: commissionTitle,
    obersatz:
      "Der Handelsvertreter könnte vom Unternehmer nach §§ 87, 87a HGB die Zahlung einer Provision für ein während des Vertragsverhältnisses abgeschlossenes Geschäft verlangen.",
    conclusion:
      "Die noch offene Provision für das zugeordnete Geschäft ist im geprüften Umfang fällig.",
    checks: [
      {
        label: "Provisionspflichtiges Geschäft nach § 87 HGB",
        ref: "HGB:87",
        all: commercial["87"].find(
          (path) =>
            path.title === "Provision für Geschäfte während der Vertragszeit",
        ).checks,
      },
      any(
        "Entstehung nach § 87a",
        check(
          "Ausführung durch den Unternehmer",
          "Hat der Unternehmer das Geschäft in diesem Umfang ausgeführt, ohne dass eine wirksame abweichende Vereinbarung die volle Provision hinausschiebt?",
          "HGB:87a",
        ),
        check(
          "Ausführung durch den Dritten",
          "Hat der Dritte das Geschäft im beanspruchten Umfang ausgeführt?",
          "HGB:87a",
        ),
        check(
          "Nichtausführung durch den Unternehmer",
          "Steht fest, dass der Unternehmer das Geschäft ganz oder teilweise nicht vertragsgemäß ausführt und dass er die maßgeblichen Umstände zu vertreten hat?",
          "HGB:87a",
        ),
      ),
      check(
        "Kein Wegfall nach § 87a Abs. 2",
        "Besteht die Provision nach Prüfung eines feststehenden Leistungsausfalls des Dritten und der Verantwortlichkeit des Unternehmers fort?",
        "HGB:87a",
      ),
      check(
        "Höhe der offenen Provision",
        "Ergibt sich die noch offene Höhe aus dem vereinbarten oder üblichen Provisionssatz und der zutreffenden Bemessungsgrundlage?",
        "HGB:87b",
      ),
      check(
        "Fälligkeit",
        "Ist der letzte Tag des Monats erreicht, in dem über die Provision nach § 87c Abs. 1 abzurechnen ist?",
        "HGB:87c",
      ),
    ],
    sources: ["87", "87a", "87b", "87c"].map((id) => ({
      label: "§ " + id + " HGB",
      url: "https://www.gesetze-im-internet.de/hgb/__" + id + ".html",
    })),
  });
  const item = (law, id, label, path, basis) => ({
    label,
    law,
    id,
    path,
    basis,
  });
  const hgb = (...fields) => item("HGB", ...fields);
  const gmbh = (...fields) => item("GmbHG", ...fields);
  const ag = (...fields) => item("AktG", ...fields);
  const inso = (...fields) => item("InsO", ...fields);
  function rueckgewaehr(label, path, basis, grundId, grundRolle) {
    return {
      ...inso("143", label, path, basis),
      kette: [
        {
          law: "InsO",
          id: "143",
          rolle: "Rechtsfolge · Rückgewähr zur Insolvenzmasse",
        },
        { law: "InsO", id: grundId, rolle: grundRolle },
        {
          law: "InsO",
          id: "129",
          rolle: "Allgemeine Voraussetzungen der Anfechtung",
        },
      ],
    };
  }
  const uwg = (...fields) => item("UWG", ...fields);
  const gwb = (...fields) => item("GWB", ...fields);
  window.GRUNDLAGEN_WIRTSCHAFT = [
    {
      label: "Insolvenzrecht · Rückgewähr und Erstattung",
      items: [
        rueckgewaehr(
          "Vorsatzanfechtung · Rückgewähr wegen Gläubigerbenachteiligung",
          avoidanceTitle,
          "§ 143 Abs. 1 i. V. m. §§ 133, 129 InsO",
          "133",
          "Anfechtungsgrund · Vorsätzliche Benachteiligung",
        ),
        rueckgewaehr(
          "Rückgewähr einer kongruenten Deckung",
          "Rückgewähr nach kongruenter Deckung",
          "§ 143 Abs. 1 i. V. m. §§ 130, 129 InsO",
          "130",
          "Anfechtungsgrund · Kongruente Deckung",
        ),
        rueckgewaehr(
          "Rückgewähr einer inkongruenten Deckung",
          "Rückgewähr nach inkongruenter Deckung",
          "§ 143 Abs. 1 i. V. m. §§ 131, 129 InsO",
          "131",
          "Anfechtungsgrund · Inkongruente Deckung",
        ),
        rueckgewaehr(
          "Rückgewähr einer unentgeltlichen Leistung",
          "Rückgewähr einer unentgeltlichen Leistung",
          "§ 143 Abs. 1 und 2 i. V. m. §§ 134, 129 InsO",
          "134",
          "Anfechtungsgrund · Unentgeltliche Leistung",
        ),
        inso(
          "15b",
          "Erstattung von Zahlungen nach Insolvenzreife",
          "Erstattung verbotswidriger Zahlungen",
          "§ 15b Abs. 4 i. V. m. Abs. 1 InsO",
        ),
      ],
    },
    {
      label: "Handelsrecht · Geschäfte und Haftung",
      items: [
        hgb(
          "87a",
          "Provision für ein Geschäft während der Vertragszeit verlangen",
          commissionTitle,
          "§§ 87, 87a HGB",
        ),
        hgb(
          "87c",
          "Buchauszug für den Handelsvertreter",
          "Buchauszug",
          "§ 87c Abs. 2 HGB",
        ),
        hgb(
          "89b",
          "Ausgleich nach Ende des Handelsvertretervertrags",
          "Ausgleich nach Vertragsende",
          "§ 89b HGB",
        ),
        hgb(
          "37",
          "Unterlassung eines unbefugten Firmengebrauchs",
          "Unterlassung des Firmengebrauchs",
          "§ 37 Abs. 2 HGB",
        ),
        hgb(
          "353",
          "Zinsen ab Fälligkeit im beiderseitigen Handelsgeschäft",
          "Fälligkeitszinsen",
          "§§ 353, 352 HGB",
        ),
        hgb(
          "407",
          "Zahlung der Fracht",
          "Frachtzahlung",
          "§ 407 Abs. 2 i. V. m. § 420 HGB",
        ),
        hgb(
          "425",
          "Ersatz für Verlust oder Beschädigung des Transportguts",
          "Obhutshaftung für Güterschäden",
          "§ 425 Abs. 1 HGB",
        ),
        hgb(
          "25",
          "Altschuld bei Fortführung der Firma",
          "Haftung bei Firmenfortführung",
          "Ursprungsforderung i. V. m. § 25 Abs. 1 HGB",
        ),
        hgb(
          "28",
          "Altschuld bei Eintritt in ein Einzelgeschäft",
          "Haftung bei Eintritt in ein Einzelgeschäft",
          "Ursprungsforderung i. V. m. § 28 Abs. 1 HGB",
        ),
        hgb(
          "126",
          "Gesellschaftsschuld gegenüber OHG-Gesellschafter",
          "Persönliche Haftung des OHG-Gesellschafters",
          "Gesellschaftsverbindlichkeit i. V. m. § 126 HGB",
        ),
        hgb(
          "127",
          "Altschuld gegenüber neuem OHG-Gesellschafter",
          "Haftung für Altschulden bei Eintritt",
          "Gesellschaftsverbindlichkeit i. V. m. §§ 127, 126 HGB",
        ),
        hgb(
          "171",
          "Außenhaftung des Kommanditisten",
          "Außenhaftung des Kommanditisten",
          "Gesellschaftsverbindlichkeit i. V. m. §§ 171, 172 HGB",
        ),
      ],
    },
    {
      label: "GmbH · Einlage, Ausschüttung und Organhaftung",
      items: [
        gmbh(
          "19",
          "Einlage an die GmbH zahlen",
          "Einlageforderung der GmbH",
          "§§ 14, 19 GmbHG",
        ),
        gmbh(
          "9",
          "Fehlbetrag einer Sacheinlage ausgleichen",
          "Differenzhaftung bei Sacheinlage",
          "§ 9 Abs. 1 GmbHG",
        ),
        gmbh(
          "11",
          "Erfüllung durch Handelnden der Vor-GmbH",
          "Persönliche Handelndenhaftung",
          "Verbindlichkeit der Vor-GmbH i. V. m. § 11 Abs. 2 GmbHG",
        ),
        gmbh(
          "29",
          "Beschlossenen Gewinnanteil auszahlen",
          "Auszahlung des Gewinnanteils",
          "§ 29 GmbHG i. V. m. dem Gewinnverwendungsbeschluss",
        ),
        gmbh(
          "31",
          "Verbotene Zahlung an die GmbH erstatten",
          "Erstattung verbotener Zahlung",
          "§ 31 i. V. m. § 30 GmbHG",
        ),
        gmbh(
          "43",
          "Schadensersatz des Geschäftsführers an die GmbH",
          "Schadensersatz gegen Geschäftsführer",
          "§ 43 Abs. 2 GmbHG",
        ),
        gmbh(
          "43a",
          "Verbotenen Kredit an die GmbH zurückgewähren",
          "Sofortige Kreditrückgewähr",
          "§ 43a Satz 2 GmbHG",
        ),
        gmbh(
          "51a",
          "Auskunft oder Einsicht für Gesellschafter",
          "Auskunft oder Einsicht",
          "§ 51a GmbHG",
        ),
        gmbh(
          "50",
          "Einberufung der Gesellschafterversammlung verlangen",
          "Einberufungsverlangen der Minderheit",
          "§ 50 Abs. 1 GmbHG",
        ),
      ],
    },
    {
      label: "Aktiengesellschaft · Aktionärsrechte und Organhaftung",
      items: [
        ag(
          "54",
          "Eingeforderte Bareinlage einzahlen",
          "Offene Bareinlage",
          "§§ 54, 63 Abs. 1 AktG",
        ),
        ag(
          "63",
          "Zinsen auf rückständige Einlagen",
          "Zinsen auf ausstehende Einlagen",
          "§ 63 Abs. 2 AktG",
        ),
        ag(
          "58",
          "Beschlossene Dividende auszahlen",
          "Auszahlung der Dividende",
          "§ 58 Abs. 4 i. V. m. § 60 AktG",
        ),
        ag(
          "62",
          "Verbotene Leistung an die AG zurückgewähren",
          "Rückgewähr einer verbotenen Leistung",
          "§ 62 Abs. 1 AktG",
        ),
        ag(
          "93",
          "Schadensersatz des Vorstands an die AG",
          "Innenhaftung des Vorstands",
          "§ 93 Abs. 2 AktG",
        ),
        ag(
          "88",
          "Schaden aus verbotener Konkurrenztätigkeit",
          "Schadensersatz wegen Wettbewerbs",
          "§ 88 Abs. 2 AktG",
        ),
        ag(
          "116",
          "Schadensersatz des Aufsichtsrats an die AG",
          "Innenhaftung des Aufsichtsrats",
          "§ 116 i. V. m. § 93 Abs. 2 AktG",
        ),
        ag(
          "122",
          "Einberufung der Hauptversammlung verlangen",
          "Minderheit verlangt Einberufung",
          "§ 122 Abs. 1 AktG",
        ),
        ag(
          "131",
          "Auskunft in der Hauptversammlung verlangen",
          "Auskunft in der Präsenzversammlung",
          "§ 131 Abs. 1 AktG",
        ),
        ag(
          "186",
          "Neue Aktien entsprechend der Beteiligung beziehen",
          "Bezug neuer Aktien",
          "§ 186 Abs. 1 AktG",
        ),
      ],
    },
    {
      label: "Lauterkeits- und Kartellrecht",
      items: [
        uwg(
          "8",
          "Unlauteres Verhalten unterlassen",
          "Unterlassung einer unlauteren Geschäftspraxis",
          "§ 8 Abs. 1 UWG i. V. m. § 3 oder § 7 UWG",
        ),
        uwg(
          "8",
          "Fortwirkende Wettbewerbsstörung beseitigen",
          "Beseitigung fortwirkender Folgen",
          "§ 8 Abs. 1 Satz 1 UWG i. V. m. § 3 oder § 7 UWG",
        ),
        uwg(
          "9",
          "Schaden wegen einer unlauteren Handlung ersetzen",
          "Schadensersatz wegen unlauteren Verhaltens",
          "§ 9 UWG",
        ),
        uwg(
          "13",
          "Erforderliche Aufwendungen für eine Abmahnung ersetzen",
          "Ersatz von Abmahnkosten",
          "§ 13 Abs. 3 UWG",
        ),
        uwg(
          "10",
          "Unlauteren Gewinn an den Bundeshaushalt herausgeben",
          "Gewinnabschöpfung",
          "§ 10 Abs. 1 UWG",
        ),
        gwb(
          "33",
          "Kartellrechtsverstoß unterlassen",
          "Kartellrechtlicher Unterlassungsanspruch",
          "§ 33 Abs. 1 und 2 GWB",
        ),
        gwb(
          "33",
          "Fortdauernde kartellrechtliche Beeinträchtigung beseitigen",
          "Beseitigung einer kartellrechtlichen Beeinträchtigung",
          "§ 33 Abs. 1 GWB",
        ),
        gwb(
          "33a",
          "Kartellschaden ersetzen",
          "Schadensersatz wegen eines Kartellrechtsverstoßes",
          "§ 33a Abs. 1 i. V. m. § 33 Abs. 1 GWB",
        ),
        gwb(
          "33g",
          "Beweismittel für Kartellschadensersatz herausgeben",
          "Herausgabe von Beweismitteln für den Schadensersatzanspruch",
          "§ 33g Abs. 1 GWB",
        ),
        gwb(
          "34a",
          "Wirtschaftlichen Vorteil an den Bundeshaushalt herausgeben",
          "Vorteilsabschöpfung durch Verbände",
          "§ 34a Abs. 1 GWB",
        ),
      ],
    },
  ];
})();
