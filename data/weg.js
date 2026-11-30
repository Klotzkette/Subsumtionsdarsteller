// Materielle Ansprüche und Beschlussverfahren nach dem Wohnungseigentumsgesetz.
(() => {
  "use strict";
  const registry = (window.KLICK_PFADE ||= {});
  const schemas = (registry.WEG ||= {});
  const catalogue = [];
  function group(label) {
    const items = [];
    catalogue.push({ label, items });
    return items;
  }
  const q = (label, question, ref) => ({
    label,
    question,
    ...(ref ? { ref } : {}),
  });
  const any = (label, ...children) => ({ label, any: children });
  const all = (label, ...children) => ({ label, all: children });
  const ref = (id) => "WEG:" + id;
  const source = (id) => ({
    label: "§ " + id + " WEG",
    url: "https://www.gesetze-im-internet.de/woeigg/__" + id + ".html",
  });
  const bgh = (label, nr) => ({
    label,
    url:
      "https://juris.bundesgerichtshof.de/cgi-bin/rechtsprechung/document.py?Gericht=bgh&Art=en&nr=" +
      nr,
  });
  const replacementRuling = bgh(
    "BGH, Urteil vom 14. Februar 2025 – V ZR 86/24",
    "141021",
  );
  const accountingRuling = bgh(
    "BGH, Urteil vom 16. Juni 2023 – V ZR 251/21",
    "134773",
  );
  function add(
    items,
    id,
    title,
    basis,
    obersatz,
    conclusion,
    checks,
    sourceIds,
    extra = {},
  ) {
    const { claim = true, sources = [], kette, relationsprofil } = extra;
    (schemas[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      sources: [...sourceIds.map(source), ...sources],
      ...(relationsprofil ? { relationsprofil } : {}),
    });
    items.push({
      law: "WEG",
      id,
      label: title,
      path: title,
      basis,
      claim,
      ...(kette ? { kette } : {}),
    });
  }
  const link = (id, rolle) => ({ law: "WEG", id, rolle });
  const claimant = () =>
    q(
      "Eigentümer verlangt Leistung von der Gemeinschaft",
      "Gehört der Anspruchsteller zu den Wohnungseigentümern und richtet er sein Verlangen an die Gemeinschaft der Wohnungseigentümer?",
      ref("9a"),
    );
  const governingRules = () =>
    q(
      "Gesetz, Vereinbarungen und Beschlüsse",
      "Entspricht das verlangte Vorgehen den anwendbaren gesetzlichen Vorschriften sowie den geltenden Vereinbarungen und wirksamen Beschlüssen?",
      ref("18"),
    );
  const administration = group("Verwaltung, Nutzung und Einsicht");
  add(
    administration,
    "18",
    "Ordnungsmäßige Verwaltung verlangen",
    "§ 18 Abs. 2 Nr. 1 i. V. m. § 19 WEG",
    "Der Wohnungseigentümer könnte von der Gemeinschaft ordnungsmäßige Verwaltung des gemeinschaftlichen Eigentums verlangen.",
    "Die Gemeinschaft schuldet die nach den Angaben erforderliche Verwaltung. Ist ein neuer Beschluss nötig, kann dessen Ersetzung nach § 44 Abs. 1 Satz 2 WEG geprüft werden.",
    [
      claimant(),
      q(
        "Verwaltung des gemeinschaftlichen Eigentums",
        "Geht es um die Verwaltung des gemeinschaftlichen Eigentums, etwa die Erhaltung eines gemeinsamen Gebäudeteils?",
        ref("18"),
      ),
      governingRules(),
      q(
        "Interesse der Gesamtheit",
        "Entspricht das Verlangen bei Abwägung der Belange der Wohnungseigentümer billigem Ermessen, etwa wegen eines festgestellten Erhaltungsbedarfs?",
        ref("19"),
      ),
      any(
        "Umfang des verlangten Handelns",
        q(
          "Entscheidung über erforderliche Abhilfe",
          "Wird eine gebotene Entscheidung verlangt, bei der die Eigentümer zwischen mehreren geeigneten Arten der Abhilfe wählen dürfen?",
          ref("19"),
        ),
        q(
          "Konkrete Maßnahme geschuldet",
          "Ist die konkret verlangte Maßnahme bereits verbindlich festgelegt oder die einzige ordnungsmäßige Möglichkeit?",
          ref("19"),
        ),
      ),
    ],
    ["18", "19", "44"],
  );
  add(
    administration,
    "18",
    "Ordnungsmäßige Benutzung verlangen",
    "§ 18 Abs. 2 Nr. 2 i. V. m. § 19 Abs. 1 WEG",
    "Der Wohnungseigentümer könnte von der Gemeinschaft eine ordnungsmäßige Benutzung des gemeinschaftlichen Eigentums oder des Sondereigentums verlangen.",
    "Der Wohnungseigentümer kann von der Gemeinschaft die geprüfte ordnungsmäßige Benutzung verlangen.",
    [
      claimant(),
      q(
        "Benutzung des Eigentums",
        "Betrifft das Verlangen die Art der Nutzung von Gemeinschafts- oder Sondereigentum?",
        ref("18"),
      ),
      governingRules(),
      q(
        "Nutzung nach billigem Ermessen",
        "Wahrt das Begehren das Interesse der Gesamtheit und einen verbleibenden Gestaltungsspielraum bei der Ausgestaltung?",
        ref("19"),
      ),
    ],
    ["18", "19"],
  );
  add(
    administration,
    "18",
    "Einsicht in die Verwaltungsunterlagen verlangen",
    "§ 18 Abs. 4 WEG",
    "Der Wohnungseigentümer könnte von der Gemeinschaft Einsicht in ihre Verwaltungsunterlagen verlangen.",
    "Die Gemeinschaft hat dem Wohnungseigentümer Einsicht in die bezeichneten Verwaltungsunterlagen zu gewähren.",
    [
      claimant(),
      q(
        "Vorhandene Verwaltungsunterlagen",
        "Gehören die bezeichneten vorhandenen Unterlagen zur Verwaltung der Gemeinschaft, etwa Rechnungen, Verträge oder Kontoauszüge?",
        ref("18"),
      ),
      q(
        "Einsicht begehrt",
        "Verlangt der Eigentümer Gelegenheit zur Einsicht in diese Unterlagen? Ein besonderes Kontrollinteresse muss er dafür grundsätzlich nicht darlegen.",
        ref("18"),
      ),
      q(
        "Einsicht noch ausstehend",
        "Steht die verlangte Einsicht noch aus und besteht das Begehren auch nach einem etwaigen zumutbaren Einsichtsangebot fort?",
      ),
    ],
    ["18", "9a"],
  );
  const meetings = group("Versammlung und Verwalter");
  add(
    meetings,
    "24",
    "Einberufung der Eigentümerversammlung als Minderheit verlangen",
    "§ 18 Abs. 2 Nr. 1 i. V. m. § 24 Abs. 2 WEG",
    "Die Wohnungseigentümer könnten auf Grundlage eines Minderheitenverlangens von der Gemeinschaft die Einberufung einer Eigentümerversammlung durch den Verwalter verlangen.",
    "Die Gemeinschaft muss die Einberufung veranlassen. Fehlt der Verwalter oder verweigert er pflichtwidrig die Einladung, regelt § 24 Abs. 3 WEG die Befugnis zur Ersatzeinberufung.",
    [
      q(
        "Quorum nach Köpfen",
        "Verlangen mehr als ein Viertel der Wohnungseigentümer die Einberufung? Bei zwölf einzeln berechtigten Eigentümern müssen es mindestens vier sein.",
        ref("24"),
      ),
      q(
        "Textform und Erklärende",
        "Liegt für die das Quorum tragenden Eigentümer jeweils eine lesbare, ihnen zuordenbare Erklärung in Textform vor?",
        "BGB:126b",
      ),
      q(
        "Zweck und Gründe",
        "Sind der Beratungs- oder Beschlussgegenstand und die Gründe für die gewünschte Versammlung angegeben?",
        ref("24"),
      ),
      q(
        "Verlangen zugegangen",
        "Ist das Einberufungsverlangen dem Verwalter als zuständigem Organ der Gemeinschaft zugegangen?",
        ref("24"),
      ),
      q(
        "Einberufung noch ausstehend",
        "Steht die geschuldete Einladung zu einer Versammlung über das bezeichnete Thema noch aus?",
        ref("24"),
      ),
    ],
    ["24", "18", "9a"],
  );
  const removalRuling = bgh(
    "BGH, Urteil vom 25. Februar 2022 – V ZR 65/21",
    "128264",
  );
  const inOffice = () =>
    q(
      "Bestellter Verwalter",
      "Besteht die Organstellung des abzuberufenden Verwalters?",
      ref("26"),
    );
  add(
    meetings,
    "26",
    "Abberufung des Verwalters durch Beschluss prüfen",
    "§ 26 Abs. 1, Abs. 3 und 5 WEG",
    "Die Wohnungseigentümer könnten die Organstellung des bestellten Verwalters durch Abberufungsbeschluss beenden.",
    "Die Abberufung beendet die Organstellung zum beschlossenen Zeitpunkt. Der Verwaltervertrag endet spätestens sechs Monate nach der Abberufung, ein früheres Vertragsende bleibt möglich.",
    [
      inOffice(),
      q(
        "Abberufung beschlossen",
        "Liegt eine Entscheidung der Eigentümer über die Abberufung als Organ vor? Die Eigentümer können sie jederzeit auch ohne wichtigen Grund beschließen.",
        ref("26"),
      ),
      q(
        "Wirksamer Beschluss",
        "Ist der Abberufungsbeschluss wirksam zustande gekommen und weder nichtig noch rechtskräftig für ungültig erklärt?",
        ref("23"),
      ),
    ],
    ["26", "23", "25"],
    { claim: false, sources: [removalRuling] },
  );
  add(
    meetings,
    "18",
    "Abberufung des Verwalters als Eigentümer verlangen",
    "§ 18 Abs. 2 Nr. 1 i. V. m. § 26 Abs. 1 und 3 WEG",
    "Der einzelne Wohnungseigentümer könnte von der Gemeinschaft verlangen, dass die Wohnungseigentümer die Abberufung des Verwalters beschließen.",
    "Der Eigentümer kann die Abberufung verlangen. Bleibt der notwendige Beschluss aus, kommt die Beschlussersetzung nach § 44 Abs. 1 Satz 2 WEG in Betracht.",
    [
      claimant(),
      inOffice(),
      q(
        "Festgestellte Umstände",
        "Liegen konkrete Umstände vor, die gegen das Verbleiben des Verwalters im Amt sprechen, etwa wiederholte gravierende Pflichtverletzungen?",
        ref("18"),
      ),
      q(
        "Weitere Amtsführung objektiv unvertretbar",
        "Führt die Gesamtabwägung aller Umstände dazu, dass allein die Abberufung dem Interesse der Eigentümer nach billigem Ermessen entspricht?",
        ref("19"),
      ),
    ],
    ["18", "26", "19", "44"],
    { sources: [removalRuling] },
  );
  const construction = group("Bauliche Veränderungen und Folgekosten");
  const buildingWork = () =>
    q(
      "Veränderung des gemeinschaftlichen Eigentums",
      "Geht das beabsichtigte Vorhaben über die ordnungsmäßige Erhaltung des gemeinschaftlichen Eigentums hinaus?",
      ref("20"),
    );
  const limits = () =>
    all(
      "Grenzen des § 20 Abs. 4 WEG",
      q(
        "Charakter der Anlage gewahrt",
        "Bleibt der grundlegende Charakter der Wohnanlage auch nach der Maßnahme erhalten?",
        ref("20"),
      ),
      q(
        "Keine unbillige Sonderbelastung ohne Zustimmung",
        "Bleibt eine unbillige Benachteiligung einzelner Eigentümer gegenüber anderen aus oder sind alle so Betroffenen einverstanden?",
        ref("20"),
      ),
    );
  add(
    construction,
    "20",
    "Privilegierte bauliche Veränderung verlangen",
    "§ 20 Abs. 2 und 4 WEG",
    "Der Wohnungseigentümer könnte einen Beschluss über eine angemessene privilegierte bauliche Veränderung verlangen.",
    "Ein Beschluss über die privilegierte bauliche Veränderung kann verlangt werden. Über die Art der Durchführung entscheiden die Wohnungseigentümer nach den Grundsätzen ordnungsmäßiger Verwaltung.",
    [
      claimant(),
      buildingWork(),
      any(
        "Welchem Zweck dient die Veränderung?",
        q(
          "Gebrauch durch Menschen mit Behinderungen",
          "Erleichtert die Maßnahme die Nutzung durch Menschen mit Behinderungen?",
          ref("20"),
        ),
        q(
          "Laden von Elektrofahrzeugen",
          "Ermöglicht die Maßnahme das Laden elektrisch betriebener Fahrzeuge?",
          ref("20"),
        ),
        q(
          "Einbruchsschutz",
          "Dient die Maßnahme dem Schutz vor Einbrüchen?",
          ref("20"),
        ),
        q(
          "Telekommunikationsnetz mit sehr hoher Kapazität",
          "Dient das Vorhaben dem Anschluss an ein Telekommunikationsnetz mit sehr hoher Kapazität?",
          ref("20"),
        ),
        q(
          "Steckersolargeräte",
          "Dient das Vorhaben der Stromerzeugung durch Steckersolargeräte?",
          ref("20"),
        ),
      ),
      q(
        "Angemessene Maßnahme",
        "Ist die Maßnahme unter Berücksichtigung von Nutzen, Aufwand und Auswirkungen auf die Anlage angemessen?",
        ref("20"),
      ),
      limits(),
    ],
    ["20", "21", "44"],
  );
  add(
    construction,
    "20",
    "Gestattung einer baulichen Veränderung verlangen",
    "§ 20 Abs. 3 und 4 WEG",
    "Der Wohnungseigentümer könnte die Gestattung seiner baulichen Veränderung durch Beschluss verlangen.",
    "Der Wohnungseigentümer kann einen Gestattungsbeschluss verlangen. Vor der Durchführung ist der Beschluss oder seine gerichtliche Ersetzung einzuholen.",
    [
      claimant(),
      buildingWork(),
      any(
        "Einverständnis der betroffenen Eigentümer",
        q(
          "Keine qualifizierte Beeinträchtigung",
          "Bleiben die Nachteile für sämtliche anderen Wohnungseigentümer innerhalb des bei geordnetem Zusammenleben unvermeidlichen Maßes?",
          ref("20"),
        ),
        q(
          "Alle besonders Beeinträchtigten einverstanden",
          "Haben alle, deren Rechte über dieses Maß hinaus beeinträchtigt werden, ihr Einverständnis erklärt?",
          ref("20"),
        ),
      ),
      limits(),
    ],
    ["20", "21", "44"],
    { sources: [replacementRuling] },
  );
  add(
    construction,
    "21",
    "Mitnutzung gegen angemessenen Ausgleich verlangen",
    "§ 21 Abs. 4 WEG",
    "Der bislang nicht nutzungsberechtigte Wohnungseigentümer könnte die Beteiligung an den Nutzungen einer baulichen Veränderung gegen Ausgleich verlangen.",
    "Die Mitnutzung ist nach billigem Ermessen gegen den angemessenen Ausgleich zu gestatten. Die weitere Kosten- und Nutzungsbeteiligung richtet sich nach § 21 Abs. 4 Satz 2 WEG.",
    [
      claimant(),
      q(
        "Bauliche Veränderung bereits vorhanden",
        "Geht es um die Nutzungen einer bereits durchgeführten baulichen Veränderung?",
        ref("20"),
      ),
      q(
        "Noch keine Nutzungsberechtigung",
        "Fehlt dem Eigentümer nach der für die Veränderung geltenden Nutzungsverteilung bisher das Nutzungsrecht?",
        ref("21"),
      ),
      q(
        "Angemessener Ausgleich",
        "Wird die nach billigem Ermessen mögliche Mitnutzung gegen angemessenen Ausgleich verlangt?",
        ref("21"),
      ),
    ],
    ["21", "20"],
  );
  const finance = group("Hausgeld, Umlagen und Abrechnung");
  add(
    finance,
    "16",
    "Verteilung der Gemeinschaftskosten prüfen",
    "§ 16 Abs. 2 und 3, § 21 WEG",
    "Der angesetzte Kostenanteil könnte dem für die betreffende Ausgabe maßgeblichen Verteilungsschlüssel entsprechen.",
    "Der geprüfte Schlüssel trägt die Kostenverteilung. Für einen bezifferten Zahlungsanspruch ist anschließend der einschlägige Beitragsbeschluss zu prüfen.",
    [
      q(
        "Kosten der Gemeinschaft",
        "Betrifft die Position eine Ausgabe der Gemeinschaft der Wohnungseigentümer?",
        ref("16"),
      ),
      {
        label: "Kostenart wählen",
        question: "Welche Kosten werden auf die Wohnungseigentümer verteilt?",
        branches: [
          {
            label: "Laufende oder sonstige Gemeinschaftskosten",
            checks: [
              any(
                "Maßgeblicher Schlüssel",
                q(
                  "Miteigentumsanteile",
                  "Gelten die im Grundbuch eingetragenen Miteigentumsanteile, weil für diese Kostenart kein anderer wirksamer Schlüssel gilt?",
                  ref("16"),
                ),
                q(
                  "Abweichender Schlüssel",
                  "Stützt sich die Verteilung auf die einschlägige Vereinbarung oder einen wirksamen Beschluss für einzelne Kosten oder Kostenarten?",
                  ref("16"),
                ),
              ),
            ],
          },
          {
            label: "Bauliche Veränderung",
            checks: [
              any(
                "Kostenpflicht nach § 21 WEG",
                q(
                  "Gestattung oder privilegiertes Verlangen",
                  "Trägt der Eigentümer die Kosten der ihm gestatteten oder auf sein Verlangen nach § 20 Abs. 2 durchgeführten Maßnahme?",
                  ref("21"),
                ),
                q(
                  "Alle Eigentümer nach § 21 Abs. 2",
                  "Greift außerhalb von Absatz 1 entweder das erforderliche Mehrheitsquorum bei verhältnismäßigen Kosten oder die Amortisation innerhalb angemessener Zeit? Das Quorum verlangt mehr als zwei Drittel der abgegebenen Stimmen und die Hälfte aller Miteigentumsanteile.",
                  ref("21"),
                ),
                q(
                  "Kosten der zustimmenden Eigentümer",
                  "Sind außerhalb von § 21 Abs. 1 und 2 nur die zustimmenden Eigentümer entsprechend ihren Anteilen belastet?",
                  ref("21"),
                ),
                q(
                  "Nachträgliche oder beschlossene Verteilung",
                  "Ist die Beteiligung durch nachträgliche Mitnutzung nach Absatz 4 oder einen wirksamen Verteilungsbeschluss nach Absatz 5 gedeckt? Absatz 5 schützt bisher kostenbefreite Eigentümer vor erstmaliger Belastung.",
                  ref("21"),
                ),
              ),
            ],
          },
        ],
      },
      q(
        "Anteil richtig angesetzt",
        "Entspricht der konkret berechnete Betrag dem gewählten Schlüssel und dem einschlägigen Kostenbetrag?",
      ),
    ],
    ["16", "21", "28"],
    { claim: false },
  );
  const creditor = () =>
    q(
      "Gemeinschaft als Gläubigerin",
      "Verlangt die Gemeinschaft der Wohnungseigentümer den Beitrag für ihr Gemeinschaftsvermögen?",
      ref("9a"),
    );
  const resolved = () =>
    q(
      "Beitragsbeschluss trägt den Betrag",
      "Ist der individuelle Betrag im Beschluss beziffert oder bestimmbar und ist der Beschluss weder nichtig noch rechtskräftig für ungültig erklärt? Eine laufende Anfechtung allein hebt seine Wirkung nicht auf.",
      ref("23"),
    );
  const due = () =>
    q(
      "Richtiger Beitragsschuldner und Fälligkeit",
      "Ist der Anspruch nach der geltenden Fälligkeitsregel gegen diesen Eigentümer fällig? Bei einem Eigentümerwechsel die Zuordnung für diese konkrete Fälligkeit prüfen.",
      ref("28"),
    );
  const unpaid = () =>
    q(
      "Zahlungsbetrag noch offen",
      "Ist der verlangte Betrag nach Anrechnung der für diese Schuld geleisteten Zahlungen noch offen?",
      "BGB:362",
    );
  function monetary(
    id,
    title,
    basis,
    obersatz,
    conclusion,
    decision,
    extra = [],
  ) {
    add(
      finance,
      id,
      title,
      basis,
      obersatz,
      conclusion,
      [creditor(), decision, resolved(), due(), unpaid(), ...extra],
      ["28", "16", "23", "9a"],
    );
  }
  monetary(
    "28",
    "Hausgeldvorschuss verlangen",
    "§ 28 Abs. 1 Satz 1 i. V. m. § 16 Abs. 2 WEG",
    "Die Gemeinschaft könnte von einem Wohnungseigentümer Zahlung des beschlossenen Hausgeldvorschusses verlangen.",
    "Die Gemeinschaft kann den fälligen, noch offenen Vorschuss in der geprüften Höhe verlangen.",
    q(
      "Vorschüsse beschlossen",
      "Haben die Eigentümer über die zu entrichtenden Vorschüsse zu den Kosten oder Rücklagen beschlossen? Der vom Verwalter aufgestellte Wirtschaftsplan dient als Grundlage.",
      ref("28"),
    ),
  );
  monetary(
    "28",
    "Sonderumlage verlangen",
    "§ 28 Abs. 1 Satz 1 i. V. m. § 16 WEG",
    "Die Gemeinschaft könnte die beschlossene Sonderumlage als zusätzlichen Vorschuss verlangen.",
    "Die Gemeinschaft kann den fälligen und offenen Umlagebetrag des in Anspruch genommenen Eigentümers verlangen.",
    q(
      "Zusätzlicher Finanzbedarf durch Umlage gedeckt",
      "Haben die Eigentümer zur Deckung des Finanzbedarfs zusätzliche Beiträge als Sonderumlage beschlossen, deren Gesamtumfang und Verteilung bestimmbar sind?",
      ref("28"),
    ),
  );
  monetary(
    "28",
    "Nachschuss aus der Jahresabrechnung verlangen",
    "§ 28 Abs. 2 Satz 1 i. V. m. § 16 WEG",
    "Die Gemeinschaft könnte vom Wohnungseigentümer einen beschlossenen Nachschuss für das abgelaufene Abrechnungsjahr verlangen.",
    "Die Gemeinschaft kann die fällige, offene Abrechnungsspitze nach dem geprüften Beschluss verlangen.",
    q(
      "Nachschuss beschlossen",
      "Haben die Eigentümer nach Ablauf des Kalenderjahres auf Grundlage der Jahresabrechnung einen Nachschuss beschlossen?",
      ref("28"),
    ),
    [
      q(
        "Gegenstand ist die Abrechnungsspitze",
        "Betrifft der Nachschuss die Differenz zwischen dem Kostenanteil und den für das Jahr beschlossenen Sollvorschüssen? Bloße Rückstände auf frühere Vorschüsse gehören zum ursprünglichen Vorschussanspruch.",
        ref("28"),
      ),
      q(
        "Durchsetzung des Nachschusses zulässig",
        "Darf die Gemeinschaft den Nachschuss weiterhin durchsetzen? Wurde der zugrunde liegende Verteilungsbeschluss rechtskräftig aufgehoben, sind Korrektur, Neubeschluss und Treu und Glauben zu prüfen.",
        "BGB:242",
      ),
    ],
  );
  add(
    finance,
    "18",
    "Berichtigung der Jahresabrechnung verlangen",
    "§ 18 Abs. 2 Nr. 1 i. V. m. § 28 Abs. 2 WEG",
    "Der Wohnungseigentümer könnte nach erfolgreicher Anfechtung des Verteilungsschlüssels von der Gemeinschaft eine korrigierte Jahresabrechnung verlangen.",
    "Die Gemeinschaft muss die Jahresabrechnung korrigieren. Auf dieser Grundlage ist erneut über Nachschüsse oder die Anpassung der Vorschüsse zu beschließen.",
    [
      claimant(),
      q(
        "Abrechnung nach abweichendem Schlüssel",
        "Beruht die Jahresabrechnung auf einem Beschluss über eine vom Gesetz oder der Vereinbarung abweichende Kostenverteilung?",
        ref("16"),
      ),
      q(
        "Verteilungsbeschluss aufgehoben",
        "Wurde dieser Verteilungsbeschluss rechtskräftig für ungültig erklärt?",
        ref("44"),
      ),
      q(
        "Korrektur noch erforderlich",
        "Wirkt sich die Aufhebung auf die abgerechneten Kostenanteile aus und steht eine korrigierte Abrechnung noch aus?",
        ref("28"),
      ),
    ],
    ["18", "28", "16", "44"],
    { sources: [accountingRuling] },
  );

  const litigation = group("Beschlussklagen, Fristen und Gericht");
  const parties = () =>
    q(
      "Eigentümer klagt gegen die Gemeinschaft",
      "Klagt ein Wohnungseigentümer gegen die Gemeinschaft der Wohnungseigentümer, deren Beschluss oder Beschlussfassung betroffen ist?",
      ref("44"),
    );
  const decision = () =>
    q(
      "Bestimmter Eigentümerbeschluss",
      "Liegt ein identifizierbarer Beschluss vor, etwa bestimmt durch Datum, Tagesordnungspunkt und Inhalt?",
      ref("23"),
    );
  function deadline(isFiling) {
    const label = isFiling
      ? "Klage innerhalb eines Monats erhoben"
      : "Anfechtung innerhalb zweier Monate begründet";
    const ordinary = isFiling
      ? q(
          "Rechtzeitige Klageerhebung",
          "Wurde die Klage binnen eines Monats ab Beschlussfassung zugestellt oder ging sie innerhalb der Frist ein und erfolgte die Zustellung demnächst (§ 167 ZPO)? Der Zugang des Protokolls ist für den Fristbeginn unerheblich.",
          "ZPO:167",
        )
      : q(
          "Anfechtungsgrund rechtzeitig eingeführt",
          "Erreichte die Begründung das Gericht binnen zweier Monate ab Beschlussfassung mit einem im tatsächlichen Kern erkennbaren Anfechtungsgrund? Ob dieser Grund durchgreift, ist gesondert zu prüfen.",
          ref("45"),
        );
    return {
      ...any(
        label,
        ordinary,
        all(
          "Wiedereinsetzung in diese Frist",
          q(
            "Unverschuldete Verhinderung",
            "War die Partei ohne eigenes oder zurechenbares anwaltliches Verschulden an der Wahrung genau dieser Frist gehindert?",
            "ZPO:233",
          ),
          q(
            "Wiedereinsetzungsvoraussetzungen gewahrt",
            "Sind die Frist und Voraussetzungen der §§ 234 bis 236 ZPO entsprechend gewahrt, insbesondere die versäumte Prozesshandlung nachgeholt und die Hinderungsgründe glaubhaft gemacht?",
            "ZPO:236",
          ),
        ),
      ),
      ref: ref("45"),
    };
  }
  const justification = () =>
    any(
      "Durchgreifender fristgerecht geltend gemachter Fehler",
      q(
        "Verfahren oder Abstimmung fehlerhaft",
        "Trägt ein rechtzeitig geltend gemachter Einberufungs-, Teilnahme-, Stimmrechts- oder Abstimmungsfehler die Ungültigerklärung, einschließlich seiner erforderlichen Auswirkung auf die Willensbildung?",
        ref("23"),
      ),
      q(
        "Inhalt des Beschlusses fehlerhaft",
        "Verletzt der Beschluss aus dem rechtzeitig geltend gemachten Grund Gesetz, eine bindende Vereinbarung oder die Grundsätze ordnungsmäßiger Verwaltung? Bei einer Abrechnung muss sich der Fehler auf die beschlossenen Zahlungspflichten auswirken.",
        ref("19"),
      ),
    );
  const procedure = { claim: false, relationsprofil: "weg-beschluss" };
  const proceduralInterest = () =>
    q(
      "Rechtsschutzinteresse besteht fort",
      "Kann die begehrte Entscheidung noch rechtliche Wirkungen für den klagenden Eigentümer oder die Gemeinschaft entfalten, auch wenn der Beschluss bereits vollzogen wurde?",
    );
  add(
    litigation,
    "44",
    "Wohnungseigentümerbeschluss anfechten",
    "§ 44 Abs. 1 Satz 1 Alt. 1, Abs. 2 i. V. m. §§ 23 Abs. 4 Satz 2, 45 WEG",
    "Auf die Anfechtungsklage eines Wohnungseigentümers könnte das Gericht den Beschluss für ungültig erklären.",
    "Die geprüften Voraussetzungen für die Ungültigerklärung liegen vor. Mit Rechtskraft entfällt die Bindungswirkung des Beschlusses. Das Urteil wirkt für und gegen alle Wohnungseigentümer.",
    [
      parties(),
      decision(),
      deadline(true),
      deadline(false),
      justification(),
      proceduralInterest(),
    ],
    ["44", "45", "23", "19", "43"],
    {
      ...procedure,
      kette: [
        link("44", "Anfechtungsklage gegen die Gemeinschaft"),
        link("45", "Frist für Klage und Begründung"),
        link("23", "Wirkung bis zur rechtskräftigen Ungültigerklärung"),
      ],
    },
  );
  add(
    litigation,
    "44",
    "Nichtigkeit eines Wohnungseigentümerbeschlusses feststellen",
    "§ 44 Abs. 1 Satz 1 Alt. 2, Abs. 2 i. V. m. § 23 Abs. 4 Satz 1 WEG",
    "Das Gericht könnte auf die Klage eines Wohnungseigentümers die Nichtigkeit des Beschlusses feststellen.",
    "Die geprüften Voraussetzungen der Nichtigkeitsfeststellung sind erfüllt. Der Beschluss ist von Anfang an unwirksam. Das Feststellungsurteil wirkt für und gegen alle Wohnungseigentümer.",
    [
      parties(),
      decision(),
      any(
        "Nichtigkeitsgrund",
        q(
          "Beschlusskompetenz fehlt",
          "Fehlt für den Regelungsgegenstand jede Beschlusskompetenz aus Gesetz oder Vereinbarung? Die bloß fehlerhafte Ausübung einer vorhandenen Kompetenz ist gesondert zu beurteilen.",
          ref("23"),
        ),
        q(
          "Verstoß gegen unverzichtbares Recht",
          "Verletzt der Beschluss eine Vorschrift, auf deren Einhaltung wirksam nicht verzichtet werden kann?",
          ref("23"),
        ),
      ),
      proceduralInterest(),
    ],
    ["44", "23", "43"],
    {
      ...procedure,
      kette: [
        link("44", "Nichtigkeitsfeststellung gegen die Gemeinschaft"),
        link("23", "Nichtigkeit des Beschlusses"),
      ],
    },
  );
  add(
    litigation,
    "44",
    "Notwendigen Wohnungseigentümerbeschluss gerichtlich ersetzen",
    "§ 44 Abs. 1 Satz 2, Abs. 2 WEG i. V. m. der materiellen Beschlussgrundlage",
    "Auf die Klage eines Wohnungseigentümers könnte das Gericht eine unterbliebene notwendige Beschlussfassung ersetzen.",
    "Die Voraussetzungen für die gerichtliche Beschlussersetzung liegen vor. Gegenstand und Reichweite des Ersatzbeschlusses richten sich nach dem materiellen Anspruch und dem verbleibenden Entscheidungsspielraum.",
    [
      parties(),
      q(
        "Notwendiger Beschluss steht aus",
        "Fehlt der zur Regelung erforderliche positive Beschluss, etwa nach Ablehnung des Antrags in der Versammlung?",
        ref("44"),
      ),
      any(
        "Vorbefassung der Eigentümer",
        q(
          "Sachlich gleiches Begehren unterbreitet",
          "Hatten die Eigentümer Gelegenheit, über das jetzt verfolgte Anliegen zu entscheiden? Für die Vorbefassung nach § 20 Abs. 3 WEG muss ein Privatgutachten grundsätzlich nicht vorab vorliegen.",
          ref("19"),
        ),
        q(
          "Vorbefassung ausnahmsweise entbehrlich",
          "Wäre die Befassung bloße Förmelei, weil das Begehren mit an Sicherheit grenzender Wahrscheinlichkeit keine Mehrheit finden würde?",
          ref("44"),
        ),
      ),
      q(
        "Materieller Anspruch auf Beschlussfassung",
        "Besteht im Zeitpunkt der letzten mündlichen Tatsachenverhandlung ein Anspruch auf den Beschluss, etwa aus § 18 Abs. 2 oder § 20 Abs. 2 oder 3 WEG?",
        ref("18"),
      ),
      q(
        "Klageziel und Entscheidungsspielraum",
        "Ist das Regelungsziel bestimmbar? Wo mehrere ordnungsmäßige Ausführungen möglich bleiben, lässt das Begehren dem Gericht den notwendigen Gestaltungsspielraum.",
        ref("44"),
      ),
    ],
    ["44", "18", "19", "20", "43"],
    {
      ...procedure,
      sources: [replacementRuling],
      kette: [
        link("44", "Gerichtliche Beschlussersetzung"),
        link("18", "Anspruch auf ordnungsmäßige Verwaltung"),
        link("20", "Gestattung bei baulichen Veränderungen"),
      ],
    },
  );
  add(
    litigation,
    "45",
    "Fristen der Beschlussanfechtung prüfen",
    "§ 45 WEG i. V. m. §§ 167, 222, 233–238 ZPO",
    "Die Anfechtungsklage und ihre Begründung könnten die beiden Fristen des § 45 WEG wahren.",
    "Die Frist zur Klageerhebung und die Frist zur Klagebegründung sind jeweils gewahrt oder die Voraussetzungen der Wiedereinsetzung sind erfüllt.",
    [
      q(
        "Anfechtungsklage",
        "Wird ein bestehender Beschluss mit dem Ziel der Ungültigerklärung angegriffen? Die Fristen des § 45 WEG gelten für die Anfechtungsklage.",
        ref("44"),
      ),
      deadline(true),
      deadline(false),
    ],
    ["45", "44"],
    {
      ...procedure,
      sources: [
        {
          label: "§ 222 ZPO – Fristberechnung",
          url: "https://www.gesetze-im-internet.de/zpo/__222.html",
        },
        {
          label: "§ 167 ZPO – Rückwirkung der Zustellung",
          url: "https://www.gesetze-im-internet.de/zpo/__167.html",
        },
      ],
    },
  );
  add(
    litigation,
    "43",
    "Zuständiges Gericht für die Beschlussklage bestimmen",
    "§ 43 Abs. 2 Nr. 4 WEG i. V. m. § 23 Nr. 2 Buchst. c GVG",
    "Für die erstinstanzliche Beschlussklage könnte das Amtsgericht am Ort des gemeinschaftlichen Grundstücks ausschließlich zuständig sein.",
    "Für die Beschlussklage ist in erster Instanz unabhängig vom Streitwert das Amtsgericht am Ort des Grundstücks ausschließlich zuständig.",
    [
      q(
        "Erstinstanzliche Beschlussklage",
        "Soll in erster Instanz die Ungültigkeit, Nichtigkeit oder gerichtliche Ersetzung eines Eigentümerbeschlusses nach § 44 WEG verfolgt werden?",
        ref("44"),
      ),
      q(
        "Amtsgericht",
        "Wird die Sache beim sachlich ausschließlich zuständigen Amtsgericht anhängig gemacht?",
        "GVG:23",
      ),
      q(
        "Grundstück im Gerichtsbezirk",
        "Liegt das gemeinschaftliche Grundstück im Bezirk dieses Amtsgerichts?",
        ref("43"),
      ),
    ],
    ["43", "44"],
    {
      ...procedure,
      sources: [
        {
          label: "§ 23 Nr. 2 Buchst. c GVG",
          url: "https://www.gesetze-im-internet.de/gvg/__23.html",
        },
      ],
    },
  );
  window.GRUNDLAGEN_WEG = catalogue;
})();
