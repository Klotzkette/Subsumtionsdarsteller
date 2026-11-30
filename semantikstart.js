// Entry points select a legal question. They do not decide facts or answer checks.
(() => {
  "use strict";
  const right = (label, law, id, title) => ({
    label,
    law,
    id,
    title,
    kind: "Sachfrage",
  });
  const process = (label, law, id, title) => ({
    label,
    law,
    id,
    title,
    kind: "Verfahrensfrage",
  });
  const targets = {
    price: right(
      "Anspruch auf den Kaufpreis",
      "BGB",
      "433",
      "Kaufpreiszahlung · Abs. 2",
    ),
    deliver: right(
      "Übergabe und Eigentum an der Kaufsache",
      "BGB",
      "433",
      "Übergabe und Übereignung · Abs. 1",
    ),
    repair: right(
      "Reparatur oder Ersatzlieferung",
      "BGB",
      "439",
      "Nacherfüllung beim Kauf · Abs. 1",
    ),
    refund: right(
      "Rückzahlung einer rechtsgrundlosen Leistung",
      "BGB",
      "812",
      "Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1",
    ),
    civilClaim: process(
      "Zulässigkeit der Leistungsklage",
      "ZPO",
      "253",
      "Zulässigkeit der Leistungsklage",
    ),
    civilCourt: process("Ist das Amtsgericht zuständig?", "GVG", "23"),
    termination: right(
      "Soziale Rechtfertigung der Kündigung",
      "KSchG",
      "1",
      "Soziale Rechtfertigung einer Kündigung",
    ),
    dismissalTime: process("Frist für die Kündigungsschutzklage", "KSchG", "4"),
    employer: right(
      "Betrieblicher Geltungsbereich des Kündigungsschutzes",
      "KSchG",
      "23",
    ),
    salary: {
      ...right("Pflicht zur Zahlung der vereinbarten Vergütung", "BGB", "611a"),
      paragraph: "2",
    },
    worker: right(
      "Einordnung als Arbeitnehmer",
      "BGB",
      "611a",
      "Arbeitnehmereigenschaft",
    ),
    laborCourt: process("Zuständigkeit des Arbeitsgerichts", "ArbGG", "2"),
    laborTrial: process("Urteilsverfahren beim Arbeitsgericht", "ArbGG", "46"),
    taxRefund: right(
      "Erstattung einer rechtsgrundlosen Steuerzahlung",
      "AO",
      "37",
      "Erstattung einer rechtsgrundlosen Steuerzahlung",
    ),
    taxAction: process("Passende Klage vor dem Finanzgericht", "FGO", "40"),
    taxObjection: process("Vorverfahren vor der Finanzklage", "FGO", "44"),
    taxStay: process(
      "Aussetzung der Vollziehung in der Steuersache",
      "FGO",
      "69",
    ),
    pensionPartial: right(
      "Rente wegen teilweiser Erwerbsminderung",
      "SGB VI",
      "43",
      "Rente wegen teilweiser Erwerbsminderung",
    ),
    pensionFull: right(
      "Rente wegen voller Erwerbsminderung",
      "SGB VI",
      "43",
      "Rente wegen voller Erwerbsminderung",
    ),
    socialClaim: process("Passende Klage vor dem Sozialgericht", "SGG", "54"),
    socialPrior: process("Widerspruchsverfahren im Sozialrecht", "SGG", "78"),
    socialInterim: process("Eilrechtsschutz beim Sozialgericht", "SGG", "86b"),
    officialAct: right(
      "Ist das Schreiben ein verbindlicher Verwaltungsakt?",
      "VwVfG",
      "35",
    ),
    hearing: process("Anhörung durch die Behörde", "VwVfG", "28"),
    challenge: process(
      "Belastenden Bescheid anfechten",
      "VwGO",
      "42",
      "Zulässigkeit der Anfechtungsklage",
    ),
    requireAct: process(
      "Erlass eines beantragten Bescheids verlangen",
      "VwGO",
      "42",
      "Zulässigkeit der Verpflichtungsklage",
    ),
    stayAct: process(
      "Eilrechtsschutz gegen die Vollziehung",
      "VwGO",
      "80",
      "Eilrechtsschutz gegen die Vollziehung",
    ),
    interimAct: process(
      "Einstweilige Anordnung des Verwaltungsgerichts",
      "VwGO",
      "123",
    ),
    belowThreshold: right(
      "Geltung der Unterschwellenvergabeordnung",
      "UVgO",
      "1",
      "Anwendungsbereich der Unterschwellenvergabeordnung",
    ),
    tenderMethod: right(
      "Verfahrensart bei einer Unterschwellenvergabe",
      "UVgO",
      "8",
    ),
    threshold: right("Auftragswert und EU-Schwellenwert", "GWB", "106"),
    tenderReview: process("Antrag bei der Vergabekammer", "GWB", "160"),
    tenderAppeal: process(
      "Sofortige Beschwerde zum Oberlandesgericht",
      "GWB",
      "171",
    ),
    constitutional: process(
      "Zulässigkeit der Verfassungsbeschwerde",
      "BVerfGG",
      "90",
    ),
    constitutionalTime: process(
      "Frist für die Verfassungsbeschwerde",
      "BVerfGG",
      "93",
    ),
    judicialHearing: right(
      "Verletzung rechtlichen Gehörs durch das Gericht",
      "GG",
      "103",
      "Verletzung rechtlichen Gehörs vor Gericht",
    ),
    courtAccess: right(
      "Zugang zu effektivem gerichtlichem Rechtsschutz",
      "GG",
      "19",
      "Gerichtlicher Rechtsschutz gegen öffentliche Gewalt",
    ),
    familySupport: right(
      "Unterhalt zwischen Verwandten",
      "BGB",
      "1601",
      "Verwandtenunterhalt",
    ),
    divorce: right(
      "Voraussetzungen der Scheidung",
      "BGB",
      "1565",
      "Scheidung bei gescheiterter Ehe",
    ),
    familyMatter: process("Einordnung als Familiensache", "FamFG", "111"),
    familyStart: process("Antrag beim Familiengericht", "FamFG", "23"),
    inheritance: right(
      "Übergang des Nachlasses auf den Erben",
      "BGB",
      "1922",
      "Übergang des Nachlasses",
    ),
    childHeir: right(
      "Kind als gesetzlicher Erbe",
      "BGB",
      "1924",
      "Kind des Erblassers als gesetzlicher Erbe",
    ),
    probate: process(
      "Erbschein beantragen und Erbrecht nachweisen",
      "FamFG",
      "352",
    ),
    theft: right(
      "Wegnahme einer fremden beweglichen Sache",
      "StGB",
      "242",
      "Diebstahl · Tatbestand",
    ),
    fraud: right(
      "Vermögensschaden durch Täuschung",
      "StGB",
      "263",
      "Betrug · Tatbestand",
    ),
    investigation: process(
      "Anfangsverdacht und Beginn der Ermittlungen",
      "StPO",
      "152",
      "Anfangsverdacht und Verfolgungspflicht",
    ),
    indictment: process(
      "Anklage nach den Ermittlungen",
      "StPO",
      "170",
      "Anklagereife nach Abschluss der Ermittlungen",
    ),
    trial: process("Eröffnung des Hauptverfahrens", "StPO", "203"),
    prisonReview: process(
      "Gerichtlicher Antrag gegen eine Vollzugsmaßnahme",
      "StVollzG",
      "109",
    ),
    prisonInterim: process(
      "Aussetzung oder einstweiliger Schutz im Vollzug",
      "StVollzG",
      "114",
    ),
    patentAppeal: process(
      "Beschwerde gegen einen Beschluss des Patentamts",
      "PatG",
      "73",
    ),
    patentFees: process(
      "Zahlungsfrist und Folgen im Patentkostenrecht",
      "PatKostG",
      "6",
    ),
    fine: right("Bemessung der Geldbuße", "OWiG", "17"),
    fineObjection: process("Einspruch gegen den Bußgeldbescheid", "OWiG", "67"),
    fineTrial: process(
      "Gerichtliche Hauptverhandlung in der Bußgeldsache",
      "OWiG",
      "71",
    ),
    bankPermit: right(
      "Erlaubnis für Bank- und Finanzdienstleistungen",
      "KWG",
      "32",
    ),
    payments: right("Erlaubnis für Zahlungsdienste", "ZAG", "10"),
    securities: right("Erlaubnis für Wertpapierdienstleistungen", "WpIG", "15"),
    ceaseBank: right("Einstellung unerlaubter Bankgeschäfte", "KWG", "37"),
    amlCheck: right(
      "Kundenprüfung im konkreten Geschäft",
      "GwG",
      "10",
      "Kundenprüfung bei einem Geschäft auslösen",
    ),
    beneficialOwner: right("Wirtschaftlich Berechtigte ermitteln", "GwG", "3"),
    report: right(
      "Anlass einer Verdachtsmeldung prüfen",
      "GwG",
      "43",
      "Verdachtsmeldung an die FIU prüfen",
    ),
    reported: right(
      "Transaktion nach abgegangener Meldung",
      "GwG",
      "46",
      "Transaktion nach erfolgter Meldung",
    ),
    amlFine: right("Bußgeldtatbestand nach dem Geldwäschegesetz", "GwG", "56"),
  };

  const proceedings = {
    zivil: { label: "Zivilprozess", targets: ["civilClaim", "civilCourt"] },
    arb: {
      label: "Arbeitsgerichtliches Verfahren",
      targets: ["laborCourt", "laborTrial"],
    },
    fg: {
      label: "Finanzgerichtliches Verfahren",
      targets: ["taxAction", "taxObjection", "taxStay"],
    },
    sg: {
      label: "Sozialgerichtliches Verfahren",
      targets: ["socialClaim", "socialPrior", "socialInterim"],
    },
    vg: {
      label: "Verwaltungsgerichtliches Verfahren",
      targets: ["challenge", "requireAct", "stayAct", "interimAct"],
    },
    vergabe: {
      label: "Vergabenachprüfung oder Vergabebeschwerde",
      targets: ["tenderReview", "tenderAppeal", "threshold"],
    },
    bverfg: {
      label: "Verfassungsbeschwerde",
      targets: ["constitutional", "constitutionalTime"],
    },
    familie: {
      label: "Familiengerichtliches Verfahren",
      targets: ["familyMatter", "familyStart"],
    },
    nachlass: {
      label: "Nachlassverfahren beim Amtsgericht",
      targets: ["probate"],
    },
    straf: {
      label: "Strafverfahren",
      targets: ["investigation", "indictment", "trial"],
    },
    vollzug: {
      label: "Gerichtliche Entscheidung im Strafvollzug",
      targets: ["prisonReview", "prisonInterim"],
    },
    patent: {
      label: "Beschwerde in Patentsachen vor dem Bundespatentgericht",
      targets: ["patentAppeal", "patentFees"],
    },
    owi: {
      label: "Gerichtliches Bußgeldverfahren",
      targets: ["fineObjection", "fineTrial"],
    },
  };

  // A supplied fact narrows only the list of relevant legal questions. Cases
  // before an administrative body are distinct from subsequent court cases.
  const record = (id, label, procedure, targetKeys, options = {}) => ({
    id,
    label,
    procedure,
    targets: targetKeys,
    ...options,
  });
  const examples = [
    {
      label: "Kauf, Zahlung oder Rückzahlung",
      cases: [
        record("kaufpreis", "Der Verkäufer wartet auf das Geld.", "zivil", [
          "price",
          "civilClaim",
          "civilCourt",
        ]),
        record(
          "kaufgegenstand",
          "Die gekaufte Sache fehlt oder hat einen Mangel.",
          "zivil",
          ["deliver", "repair", "civilClaim"],
        ),
        record(
          "zahlung",
          "Eine Zahlung soll vom Empfänger zurückgefordert werden.",
          "zivil",
          ["refund", "civilClaim"],
        ),
      ],
    },
    {
      label: "Arbeitsplatz, Kündigung oder Lohn",
      cases: [
        record(
          "kuendigung",
          "Eine Kündigung des Arbeitsverhältnisses liegt vor.",
          "arb",
          [
            "termination",
            "employer",
            "dismissalTime",
            "laborCourt",
            "laborTrial",
          ],
        ),
        record(
          "lohn",
          "Der Arbeitgeber zahlt die vereinbarte Vergütung nicht.",
          "arb",
          ["salary", "worker", "laborCourt", "laborTrial"],
        ),
      ],
    },
    {
      label: "Steuerbescheid oder Steuererstattung",
      cases: [
        record(
          "steuererstattung",
          "Eine Steuerzahlung soll mangels Rechtsgrund zurückerstattet werden.",
          "fg",
          ["taxRefund", "taxAction", "taxObjection"],
        ),
        record(
          "steuerbescheid",
          "Ich möchte eine Entscheidung des Finanzamts angreifen.",
          "fg",
          ["taxAction", "taxObjection", "taxStay"],
        ),
      ],
    },
    {
      label: "Sozialleistungen oder Rente",
      cases: [
        record(
          "rentenantrag",
          "Es geht um eine Rente wegen Erwerbsminderung.",
          "sg",
          ["pensionPartial", "pensionFull", "socialClaim", "socialInterim"],
        ),
        record(
          "sozialbescheid",
          "Ein anderer Sozialbescheid soll überprüft werden.",
          "sg",
          ["socialClaim", "socialPrior", "socialInterim"],
        ),
      ],
    },
    {
      label: "Bescheid oder Untätigkeit einer Behörde",
      cases: [
        record(
          "behoerdenanordnung",
          "Die Behörde hat eine belastende Anordnung erlassen.",
          "vg",
          ["officialAct", "hearing", "challenge", "stayAct"],
        ),
        record(
          "erlaubnisantrag",
          "Eine beantragte Entscheidung wird abgelehnt oder bleibt aus.",
          "vg",
          ["requireAct", "interimAct"],
        ),
      ],
    },
    {
      label: "Öffentliche Auftragsvergabe",
      cases: [
        record(
          "unterschwelle",
          "Ein Liefer- oder Dienstleistungsauftrag unterhalb der EU-Schwelle steht zur Vergabe.",
          "vergabe",
          ["belowThreshold", "tenderMethod", "threshold"],
          {
            feeNote:
              "Bei Unterschwellenvergaben hängen Rechtsschutz und mögliche Kosten vom konkreten Verfahren und Landesrecht ab.",
          },
        ),
        record(
          "vergabekammer",
          "Ein Bieter erwägt einen Antrag bei der Vergabekammer.",
          "vergabe",
          ["threshold", "tenderReview", "tenderAppeal"],
          {
            feeNote:
              "Die Vergabekammer erhebt Verwaltungsgebühren. Gerichtskosten können bei der Beschwerde vor dem Oberlandesgericht entstehen.",
          },
        ),
        record(
          "vergabebeschwerde",
          "Eine Entscheidung der Vergabekammer soll vor das Oberlandesgericht.",
          "vergabe",
          ["tenderAppeal", "tenderReview"],
        ),
      ],
    },
    {
      label: "Grundrechte und Verfassungsbeschwerde",
      cases: [
        record(
          "grundrechtsschutz",
          "Gegen staatliches Handeln wird verfassungsgerichtlicher Rechtsschutz erwogen.",
          "bverfg",
          ["constitutional", "constitutionalTime", "courtAccess"],
        ),
        record(
          "rechtlichesgehoer",
          "Das Gericht soll entscheidendes Vorbringen übergangen haben.",
          "bverfg",
          ["judicialHearing", "constitutional", "constitutionalTime"],
        ),
      ],
    },
    {
      label: "Unterhalt, Scheidung oder Erbschaft",
      cases: [
        record("unterhalt", "Ein Verwandter verlangt Unterhalt.", "familie", [
          "familySupport",
          "familyMatter",
          "familyStart",
        ]),
        record(
          "scheidung",
          "Ein Ehegatte möchte die Scheidung beantragen.",
          "familie",
          ["divorce", "familyMatter", "familyStart"],
        ),
        record(
          "erbschein",
          "Nach einem Todesfall sind die Erbfolge oder der Erbschein zu klären.",
          "nachlass",
          ["inheritance", "childHeir", "probate"],
        ),
      ],
    },
    {
      label: "Straftat, Anzeige oder Anklage",
      cases: [
        record(
          "diebstahl",
          "Eine Person soll eine fremde Sache weggenommen haben.",
          "straf",
          ["theft", "investigation", "indictment"],
        ),
        record(
          "betrug",
          "Eine Person soll durch falsche Angaben Geld erlangt haben.",
          "straf",
          ["fraud", "investigation", "indictment"],
        ),
        record(
          "vollzugsmassnahme",
          "Eine Maßnahme im Strafvollzug soll gerichtlich überprüft werden.",
          "vollzug",
          ["prisonReview", "prisonInterim"],
        ),
        record(
          "anklage",
          "Nach Ermittlungen steht eine Anklage oder Hauptverhandlung im Raum.",
          "straf",
          ["indictment", "trial"],
        ),
      ],
    },
    {
      label: "Bußgeld oder Ordnungswidrigkeit",
      cases: [
        record(
          "bussgeldbescheid",
          "Ein Bußgeldbescheid ist zugegangen.",
          "owi",
          ["fineObjection", "fine", "fineTrial"],
        ),
        record(
          "bussgeldgericht",
          "Nach einem Einspruch liegt die Sache beim Gericht.",
          "owi",
          ["fineTrial", "fine"],
        ),
      ],
    },
    {
      label: "Bankgeschäfte, Zahlungsdienste oder Finanzaufsicht",
      cases: [
        record(
          "finanzerlaubnis",
          "Ein Unternehmen möchte eine Finanzdienstleistung anbieten.",
          "vg",
          ["bankPermit", "payments", "securities", "requireAct"],
          {
            feeNote:
              "Der Kostenbereich betrifft ein mögliches gerichtliches Verfahren über die Erlaubnis.",
          },
        ),
        record(
          "finanzaufsicht",
          "Die Aufsicht will laufende Bankgeschäfte untersagen.",
          "vg",
          ["ceaseBank", "officialAct", "challenge", "stayAct"],
        ),
      ],
    },
    {
      label: "Kundenprüfung, Geldwäscheverdacht oder Aufsicht nach dem GwG",
      cases: [
        record(
          "kundenpruefung",
          "Es geht um die Kundenprüfung oder die Person hinter einer Gesellschaft.",
          "vg",
          ["amlCheck", "beneficialOwner"],
          {
            feeNote:
              "Gerichtskosten lassen sich für einen konkreten Rechtsstreit einordnen. Bei einer reinen Kundenprüfung ist noch kein Gerichtsverfahren benannt.",
            clarifyCourt: true,
          },
        ),
        record(
          "verdachtsmeldung",
          "Bei einer Transaktion stellt sich die Frage nach einer Meldung an die FIU.",
          "vg",
          ["report", "reported"],
          {
            feeNote:
              "Eine Meldung an die FIU ist kein Gerichtsverfahren. Wählen Sie für eine Kostenprüfung das tatsächlich betroffene Verfahren.",
            clarifyCourt: true,
          },
        ),
        record(
          "gwgbussgeld",
          "Wegen einer Pflichtverletzung nach dem GwG wurde ein Bußgeld verhängt.",
          "owi",
          ["amlFine", "fineObjection", "fineTrial"],
        ),
      ],
    },
  ];

  const scopes = {
    civil: "Zivil- und Wirtschaftsrecht",
    public: "Öffentliches Recht und Aufsicht",
    criminal: "Strafrecht und Strafverfahren",
    aml: "Geldwäscheprävention",
  };
  const modes = {
    law: "Rechtsfrage prüfen",
    costs: "Nur Gerichtskosten",
    both: "Rechtsfrage und Gerichtskosten",
  };
  const model = () => window.KlickModell;

  function resolve(key) {
    const t = targets[key];
    const paths = model().paths(t.law, t.id);
    let index;
    if (t.title) index = paths.findIndex((p) => p.title === t.title);
    else if (t.paragraph) {
      const loc = "§ " + t.id + " Abs. " + t.paragraph + " " + t.law;
      index = paths.findIndex((p) => p.sourceLabel === loc);
    } else index = model().defaultIndex(t.law, t.id);
    if (!paths[index])
      throw new Error(
        "Prüfziel fehlt: " + t.law + " " + t.id + " · " + t.label,
      );
    return {
      label: t.label,
      law: t.law,
      id: t.id,
      variant: index,
      scope: model().scope(t.law),
    };
  }

  function result(context, mode, key, court) {
    if (!Object.hasOwn(modes, mode) || !context.targets.includes(key))
      throw new Error("Ungültiges Startziel");
    const procedure = court || context.procedure;
    if (!Object.hasOwn(proceedings, procedure))
      throw new Error("Unbekanntes Verfahren");
    return {
      ...resolve(key),
      mode,
      procedure,
      topic: context.id,
      topicLabel: context.label,
      feeNote: context.feeNote || "",
      companions: context.targets.filter((k) => k !== key).map(resolve),
    };
  }

  const mounts = new WeakMap();
  function mount(container, options) {
    let session = mounts.get(container);
    if (session) {
      session.options = options;
      return session.api;
    }
    session = { options, stack: [{ screen: "home" }] };
    mounts.set(container, session);
    const doc = container.ownerDocument;
    const el = (tag, cls, text) => {
      const item = doc.createElement(tag);
      if (cls) item.className = cls;
      if (text) item.textContent = text;
      return item;
    };
    const button = (text, action, className = "semantik-choice") => {
      const b = el("button", className, text);
      b.type = "button";
      b.addEventListener("click", action);
      return b;
    };

    function show(page) {
      session.stack.push(page);
      render(true);
    }
    function reset(focus = false) {
      session.stack = [{ screen: "home" }];
      render(focus);
    }
    function finish(payload) {
      reset();
      session.options.onOpen(payload);
    }
    function chooseMode(context, mode, court) {
      if (mode !== "law" && context.clarifyCourt && !court) {
        show({ screen: "clarifyCourt", context, mode });
      } else if (mode === "costs" || context.targets.length === 1) {
        finish(result(context, mode, context.targets[0], court));
      } else show({ screen: "target", context, mode, court });
    }

    function render(focus = false) {
      const page = session.stack.at(-1);
      const box = el("section", "semantikstart");
      const title = el("h1", "semantik-title");
      title.tabIndex = -1;
      const list = el("div", "semantik-options");
      let subtitle;
      if (page.screen === "home") {
        title.textContent = "Womit möchten Sie beginnen?";
        list.append(
          button("Ich kenne den Sachverhalt", () =>
            show({ screen: "examples" }),
          ),
          button("Ich kenne das Verfahren", () =>
            show({ screen: "proceedings" }),
          ),
          button("Ich kenne das Gesetz oder die Norm", () =>
            show({ screen: "norm" }),
          ),
          button("Ich möchte nur Gerichtskosten berechnen", () =>
            show({ screen: "proceedings", mode: "costs" }),
          ),
        );
        const further = el("details", "semantik-areas");
        further.append(
          el("summary", "", "Geführter Einstieg nach Rechtsbereich"),
        );
        for (const [scope, name] of Object.entries(scopes)) {
          const a = el("a", "semantik-link", name);
          a.href = "#start-" + scope;
          if (session.options.onGuide)
            a.addEventListener("click", (event) => {
              if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                event.button > 0
              )
                return;
              event.preventDefault();
              session.options.onGuide(scope);
            });
          further.append(a);
        }
        box.append(title, list, further);
      } else if (page.screen === "examples") {
        title.textContent = "Worum geht es in Ihrem Fall?";
        for (const group of examples)
          list.append(
            button(group.label, () => show({ screen: "facts", group })),
          );
      } else if (page.screen === "facts") {
        title.textContent = "Was ist konkret passiert?";
        subtitle = page.group.label;
        for (const context of page.group.cases)
          list.append(
            button(context.label, () => show({ screen: "mode", context })),
          );
      } else if (page.screen === "proceedings") {
        title.textContent =
          page.mode === "costs"
            ? "Für welches Verfahren möchten Sie Gerichtskosten prüfen?"
            : "Welches Verfahren ist gemeint?";
        for (const [procedure, entry] of Object.entries(proceedings)) {
          const context = { ...entry, procedure, id: "verfahren-" + procedure };
          list.append(
            button(entry.label, () =>
              page.mode === "costs"
                ? chooseMode(context, "costs")
                : show({ screen: "mode", context }),
            ),
          );
        }
      } else if (page.screen === "mode") {
        title.textContent = "Was möchten Sie für diesen Fall klären?";
        subtitle = page.context.label;
        if (page.context.feeNote)
          box.append(el("p", "semantik-note", page.context.feeNote));
        for (const [mode, name] of Object.entries(modes))
          list.append(button(name, () => chooseMode(page.context, mode)));
      } else if (page.screen === "clarifyCourt") {
        title.textContent =
          "Für welches Verfahren möchten Sie Gerichtskosten prüfen?";
        subtitle = page.context.label;
        for (const [court, label] of [
          [
            "vg",
            "Verwaltungsgerichtliches Verfahren gegen eine Aufsichtsmaßnahme",
          ],
          ["owi", "Gerichtliches Bußgeldverfahren"],
        ]) {
          list.append(
            button(label, () => chooseMode(page.context, page.mode, court)),
          );
        }
        list.append(
          button("Kein Gerichtsverfahren angegeben · Rechtsfrage prüfen", () =>
            chooseMode(page.context, "law"),
          ),
        );
      } else if (page.screen === "target") {
        title.textContent = "Welche Rechtsfrage steht im Vordergrund?";
        subtitle = page.context.label + " · " + modes[page.mode];
        for (const kind of ["Sachfrage", "Verfahrensfrage"]) {
          const filtered = page.context.targets.filter(
            (k) => targets[k].kind === kind,
          );
          if (!filtered.length) continue;
          const section = el("div", "semantik-targets");
          section.append(
            el(
              "h2",
              "semantik-subhead",
              kind === "Sachfrage"
                ? "Materielles Recht"
                : "Verfahren und Rechtsschutz",
            ),
          );
          for (const key of filtered) {
            const t = targets[key];
            section.append(
              button(t.label + " · " + model().citation(t.law, t.id), () =>
                finish(result(page.context, page.mode, key, page.court)),
              ),
            );
          }
          list.append(section);
        }
      } else if (page.screen === "norm") {
        title.textContent = "Welche Vorschrift möchten Sie öffnen?";
        const lawLabel = el("label", "semantik-field", "Gesetz");
        const lawSelect = el("select");
        const normLabel = el("label", "semantik-field", "Vorschrift");
        const normSelect = el("select");
        const option = (value, label) => {
          const o = el("option", "", label);
          o.value = value;
          return o;
        };
        lawSelect.append(option("", "Gesetz auswählen"));
        for (const [law, entry] of Object.entries(model().laws))
          lawSelect.append(option(law, law + " · " + entry.title));
        normSelect.append(option("", "Vorschrift auswählen"));
        normSelect.disabled = true;
        lawLabel.append(lawSelect);
        normLabel.append(normSelect);
        const open = button(
          "Vorschrift öffnen",
          () => {
            const law = lawSelect.value,
              id = normSelect.value;
            if (!model().lookup(law, id)) return;
            finish({
              law,
              id,
              variant: model().defaultIndex(law, id),
              scope: model().scope(law),
              mode: "law",
              procedure: null,
              topic: null,
              companions: [],
            });
          },
          "semantik-open",
        );
        open.disabled = true;
        function showNorms() {
          const entry = model().laws[lawSelect.value];
          normSelect.replaceChildren(option("", "Vorschrift auswählen"));
          normSelect.disabled = !entry;
          open.disabled = true;
          if (entry)
            for (const n of entry.norms) {
              const name =
                n.title && n.title !== "Ohne amtliche Überschrift"
                  ? " · " + n.title
                  : "";
              normSelect.append(
                option(n.id, model().citation(lawSelect.value, n.id) + name),
              );
            }
        }
        lawSelect.addEventListener("change", () => {
          page.lawSelection = lawSelect.value;
          page.normSelection = "";
          showNorms();
        });
        normSelect.addEventListener("change", () => {
          page.normSelection = normSelect.value;
          open.disabled = !normSelect.value;
        });
        if (page.lawSelection) {
          lawSelect.value = page.lawSelection;
          showNorms();
          normSelect.value = page.normSelection || "";
          open.disabled = !normSelect.value;
        }
        list.append(lawLabel, normLabel, open);
      }
      if (page.screen !== "home") {
        box.prepend(title);
        if (subtitle) box.prepend(el("p", "semantik-context", subtitle));
        box.append(
          list,
          button(
            "Zurück",
            () => {
              session.stack.pop();
              render(true);
            },
            "semantik-back",
          ),
        );
      }
      container.replaceChildren(box);
      if (focus) title.focus({ preventScroll: true });
    }
    session.api = {
      reset,
      resumeFrom(element) {
        const other = mounts.get(element);
        if (other) {
          session.stack = other.stack.map((page) => ({ ...page }));
          render();
        }
      },
    };
    reset();
    return session.api;
  }
  window.SemantikStart = {
    mount,
    reset: (element) => mounts.get(element)?.api.reset(true),
    proceedings,
    examples,
    targets,
    resolve,
    result,
  };
})();
