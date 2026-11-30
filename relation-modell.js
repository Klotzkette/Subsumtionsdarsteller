// A conditional assessment of the selected legal issue. No source of default facts.
(() => {
  "use strict";
  const unknown = "unknown";
  const options = {};
  function choices(name, pairs) {
    options[name] = pairs.map(([value, label]) => ({ value, label }));
  }
  choices("allegation", [
    [unknown, "Vortrag offen"],
    ["yes", "Konkreter Vortrag trägt das Merkmal"],
    ["no", "Merkmal fehlt nach dem Vortrag"],
    ["insufficient", "Vortrag zum Merkmal ist nicht ausreichend konkret"],
  ]);
  choices("reply", [
    [unknown, "Erwiderung offen"],
    ["admit", "Tatsache ausdrücklich zugestanden"],
    ["deny", "Im erforderlichen Umfang bestritten"],
    ["counter", "Konkrete entgegenstehende Tatsachen vorgetragen"],
    ["ineffective", "Als zugestanden zu behandeln (§ 138 Abs. 3 ZPO geprüft)"],
  ]);
  choices("proof", [
    [unknown, "Keine abschließende Feststellung"],
    ["yes", "Merkmal nach Prüfung festgestellt"],
    ["no", "Gegenteil nach Prüfung festgestellt"],
    ["unresolved", "Auch nach ausgeschöpfter Aufklärung nicht feststellbar"],
  ]);
  choices("kind", [
    [unknown, "Art des Prüfpunkts offen"],
    ["fact", "Konkrete Tatsachenfrage"],
    ["law", "Rechtsfrage oder rechtliche Wertung"],
  ]);
  choices("burden", [
    [unknown, "Feststellungslast offen"],
    [
      "positive",
      "Risiko der Unaufklärbarkeit trägt die Seite, die das Merkmal benötigt",
    ],
    [
      "negative",
      "Risiko der Unaufklärbarkeit trägt die Seite, die das Gegenteil benötigt",
    ],
  ]);
  const effects = {
    362: "Erfüllung",
    387: "Aufrechnung",
    zahl387: "Aufrechnung",
    397: "Erlass",
    142: "Anfechtung",
    275: "Ausschluss der primären Leistungspflicht",
    323: "Rücktritt",
    214: "Leistungsverweigerung wegen Verjährung",
    320: "Leistung Zug um Zug",
    273: "Zurückbehaltung und Leistung Zug um Zug",
    986: "Recht zum Besitz",
    1004: "Duldungspflicht",
    "676b": "Ausschluss nach unterbliebener Anzeige",
    818: "Wegfall der Bereicherung",
  };
  function pick(field, value) {
    return options[field].some((item) => item.value === value)
      ? value
      : unknown;
  }
  const contested = (reply) => reply === "deny" || reply === "counter";
  const accepted = (reply) => reply === "admit" || reply === "ineffective";
  const inverse = (value) =>
    value === "yes" ? "no" : value === "no" ? "yes" : unknown;
  function combine(values, any = false) {
    if (values.length === 0) return unknown;
    const decisive = any ? "yes" : "no";
    if (values.includes(decisive)) return decisive;
    return values.includes(unknown) ? unknown : inverse(decisive);
  }
  function readRow(node, key, group, trail, state) {
    const saved = state.relation?.facts?.[key] || {};
    const prior = state.answers?.[key];
    const legacy =
      prior === "yes" || prior === "no" || prior === "disputed" ? prior : null;
    const allegation = pick("allegation", saved.allegation ?? legacy);
    // "streitig" records a disagreement. Neither the direction of a party's
    // allegations nor whether it concerns a fact can be inferred from that flag.
    return {
      key,
      label: node.label || key,
      question: node.question || "",
      ref: node.ref,
      refVariant: node.refVariant,
      refs: node.refs,
      trail,
      side: group.side,
      defenseId: group.defenseId,
      allegation,
      legacy,
      reply: pick("reply", saved.reply),
      proof: pick("proof", saved.proof),
      kind: pick("kind", saved.kind),
      burden: pick("burden", saved.burden),
      decisionRelevant: false,
    };
  }
  function leafValue(row, perspective, civil) {
    const allegation =
      row.allegation === "insufficient"
        ? civil && perspective !== "clarifyPleading"
          ? "no"
          : unknown
        : row.allegation;
    if (perspective === "pleading" || perspective === "clarifyPleading")
      return allegation;
    if (perspective === "response" || perspective === "knownResponse") {
      // A party's concession or denial of a legal conclusion is not a factual
      // admission or contradiction. The alternative legal view is selected in
      // the appropriate branch, and the court makes its own assessment.
      if (row.kind === "law") return allegation;
      if (contested(row.reply)) return inverse(allegation);
      if (perspective === "response" && row.reply === unknown) return unknown;
      return allegation;
    }
    const proceduralAdmission =
      civil &&
      row.kind === "fact" &&
      accepted(row.reply) &&
      row.allegation !== "insufficient";
    if (row.proof === "yes" || row.proof === "no") {
      // Binding admission versus a contrary finding calls for clarification,
      // e.g. whether the admission was effectively revoked (§ 290 ZPO).
      return proceduralAdmission && allegation === inverse(row.proof)
        ? unknown
        : row.proof;
    }
    if (proceduralAdmission) return allegation;
    if (row.proof === "unresolved" && civil && row.kind === "fact") {
      if (row.burden === "positive") return "no";
      if (row.burden === "negative") return "yes";
    }
    return unknown;
  }
  function build(schema, prefix, group, state, rows, selections) {
    function list(nodes, keyPrefix, trail) {
      const children = (Array.isArray(nodes) ? nodes : []).map((node, i) =>
        item(node, keyPrefix + i, trail),
      );
      return { type: "all", children };
    }
    function item(node, key, trail) {
      const nested = [...trail, node.label || key];
      if (Array.isArray(node.branches)) {
        const value = state.answers?.[key + "-choice"];
        const index = typeof value === "string"
          ? node.branches.findIndex((branch) => branch.id === value)
          : Number.isInteger(value) ? value : -1;
        const branch = node.branches[index];
        const selected = branch ? branch.id ?? index : -1;
        const choice = {
          key,
          label: node.label,
          question: node.question,
          kind: node.kind || "Alternative",
          selected,
          options: node.branches.map((b, i) => ({ value: b.id ?? i, label: b.label })),
          trail,
          ...group,
        };
        selections.push(choice);
        if (!branch)
          return { type: "choice", choice, premise: !!node.premise };
        const child = branch.outcome
          ? {
              type: "constant",
              value: ["yes", "no"].includes(branch.outcome)
                ? branch.outcome
                : unknown,
            }
          : list(branch.checks, key + ".b" + selected + ".", [
              ...nested,
              branch.label,
            ]);
        return { ...child, premise: !!node.premise };
      }
      if (node.any || node.all) {
        const children = list(node.any || node.all, key + ".", nested).children;
        return {
          type: node.any ? "any" : "all",
          children,
          premise: !!node.premise,
        };
      }
      const row = readRow(node, key, group, trail, state);
      rows.push(row);
      return { type: "leaf", row, premise: !!node.premise };
    }
    return list(schema?.checks, prefix, []);
  }
  function evaluator(perspective, civil) {
    const cache = new Map();
    function value(tree) {
      if (cache.has(tree)) return cache.get(tree);
      let result;
      if (tree.type === "constant") result = tree.value;
      else if (tree.type === "choice") result = unknown;
      else if (tree.type === "leaf")
        result = leafValue(tree.row, perspective, civil);
      else {
        const conditions =
          tree.type === "all" ? tree.children.filter((n) => n.premise) : [];
        const applicability = conditions.length
          ? combine(conditions.map(value))
          : "yes";
        result =
          applicability !== "yes"
            ? applicability
            : combine(tree.children.map(value), tree.type === "any");
      }
      cache.set(tree, result);
      return result;
    }
    return value;
  }
  function identifyOpen(tree, assessment, marker = "decisionRelevant") {
    if (assessment(tree) !== unknown) return;
    if (tree.type === "leaf") {
      tree.row[marker] = true;
      return;
    }
    if (tree.type === "choice") {
      tree.choice[marker] = true;
      return;
    }
    if (!tree.children) return;
    const prerequisites =
      tree.type === "all" ? tree.children.filter((n) => n.premise) : [];
    const active =
      prerequisites.length && combine(prerequisites.map(assessment)) !== "yes"
        ? prerequisites
        : tree.children;
    for (const child of active) identifyOpen(child, assessment, marker);
  }
  const extinguishing = new Set([
    "362",
    "387",
    "zahl387",
    "397",
    "142",
    "275",
    "323",
    "986",
    "1004",
    "676b",
    "818",
  ]);
  function coversGoal(defense) {
    return (
      defense.extent === "full" &&
      (extinguishing.has(defense.id) || defense.id === "214")
    );
  }
  function disposition(defense, source) {
    return defense.id === "214"
      ? station(
          "qualified",
          source + " insgesamt nicht durchsetzbar",
          defense.conclusion +
            " Geprüft wird das Leistungsbegehren im bestätigten Gesamtumfang.",
        )
      : station(
          "no",
          source + " kein durchgreifender Anspruch",
          defense.conclusion +
            " Die bestätigte Wirkung erfasst den gesamten geprüften Gegenstand.",
        );
  }
  function defenseUnresolved(d) {
    if (d.finding === "no") return false;
    if (d.pleading === unknown) return true;
    if (d.pleading === "no") return d.finding === "yes";
    return d.finding === unknown;
  }
  const station = (status, label, detail) => ({ status, label, detail });
  const open = (detail) =>
    station(unknown, "Ergebnis liegt noch nicht vor.", detail);
  function evaluate({
    schema,
    state = {},
    defenses = [],
    profile = "neutral",
    civilClaim = false,
  } = {}) {
    const profileId =
      typeof profile === "string" ? profile : profile?.id || "neutral";
    const method =
      typeof profile === "string"
        ? ["zivil", "arb", "familie-streit"].includes(profile)
          ? "civil"
          : profile
        : profile?.kernel || profile?.method;
    const civil = profile === "civil" || (civilClaim && method === "civil");
    const rows = [],
      selections = [];
    const main = build(schema, "p", { side: "main" }, state, rows, selections);
    const pleading = evaluator("pleading", civil),
      response = evaluator("response", civil);
    const known = evaluator("knownResponse", civil),
      finding = evaluator("finding", civil);
    const clarifyPleading = evaluator("clarifyPleading", civil);
    const selectedIds = new Set(
      civil && state.counter === "yes" && Array.isArray(state.defenses)
        ? state.defenses.map(String)
        : [],
    );
    const selected = (Array.isArray(defenses) ? defenses : [])
      .filter((d) => selectedIds.has(String(d.id)))
      .map((d) => {
        const id = String(d.id);
        const tree = build(
          d,
          "d" + id + "-",
          { side: "defense", defenseId: id },
          state,
          rows,
          selections,
        );
        return {
          id,
          title: d.title,
          disclosed:
            Array.isArray(state.relation?.disclosedDefenses) &&
            state.relation.disclosedDefenses.includes(id),
          extent: state.relation?.extents?.[id] || unknown,
          effect: effects[id] || d.effect || "Gegenrecht",
          conclusion: d.conclusion || "",
          pleading: pleading(tree),
          response: response(tree),
          knownResponse: known(tree),
          finding: finding(tree),
          tree,
        };
      });
    const unspecific =
      civil &&
      state.counter !== "none" &&
      (state.counter !== "yes" ||
        !selected.length ||
        [...selectedIds].some((id) => !selected.some((d) => d.id === id)));
    const mainP = pleading(main),
      mainF = finding(main),
      mainR = response(main);
    const qualified = selected.filter(
      (d) => d.finding === "yes" && d.pleading === "yes",
    );
    // Only expressly confirmed coverage of the entire object can make proving
    // the principal claim superfluous. Zug-um-Zug is a distinct disposition.
    const completeObstacle = qualified.find(coversGoal);
    const raised = selected.filter((d) => d.pleading === "yes");
    const disclosed = raised.filter((d) => d.disclosed);
    const selfDefeating = disclosed.find(coversGoal);
    const additionalDefenses = raised.filter((d) => !d.disclosed);
    const stages = {};
    const findingAnswers = { ...state.answers };
    for (const row of rows)
      findingAnswers[row.key] = leafValue(row, "finding", civil);
    const subject =
      window.KlickModell?.conclusionFor?.(schema, findingAnswers) ||
      schema?.conclusion ||
      "Die Voraussetzungen der gewählten Rechtsfolge sind im geprüften Umfang erfüllt.";
    if (civil) {
      stages.pleading =
        mainP === "yes"
          ? station(
              "yes",
              "Vortrag im geprüften Umfang schlüssig",
              "Unterstellt man die konkret vorgetragenen Tatsachen als wahr, tragen sie die geprüften Anspruchsvoraussetzungen.",
            )
          : mainP === "no"
            ? station(
                "no",
                "Vortrag trägt die Anspruchsgrundlage nicht",
                "Mindestens eine notwendige Voraussetzung fehlt oder ist nach der eigenen Darstellung nicht ausreichend konkret vorgetragen.",
              )
            : open(
                "Für die Schlüssigkeitsprüfung fehlen Vortrag oder eine rechtliche Auswahl.",
              );
      if (mainP === "yes" && selfDefeating) {
        stages.pleading = disposition(selfDefeating, "Nach eigenem Vortrag");
      } else if (mainP === "yes" && disclosed.length) {
        stages.pleading = station(
          "qualified",
          "Eigener Vortrag trägt bereits ein Gegenrecht",
          disclosed.map((d) => d.title + ". " + d.conclusion).join(" "),
        );
      }
      if (mainP !== "yes")
        stages.response = open(
          "Die isolierte Erheblichkeit für den Anspruch setzt einen schlüssigen Ausgangsvortrag voraus.",
        );
      else if (selfDefeating)
        stages.response = station(
          "no",
          "Weiterer Gegenvortrag für das Leistungsbegehren entbehrlich",
          "Schon die eigene Darstellung enthält sämtliche Voraussetzungen des Gegenrechts für den gesamten angegebenen Umfang.",
        );
      else if (known(main) === "no" || additionalDefenses.length) {
        const details = [];
        if (known(main) === "no")
          details.push(
            "Unter der Gegendarstellung fehlt mindestens eine notwendige Voraussetzung des Anspruchs.",
          );
        for (const d of additionalDefenses)
          details.push(
            d.title +
              " ist unter Wahrunterstellung des Gegenvortrags erheblich. " +
              d.conclusion,
          );
        stages.response = station(
          "yes",
          "Gegenvortrag erheblich",
          details.join(" "),
        );
      } else if (
        mainR === "yes" &&
        !unspecific &&
        !selected.some((d) => d.pleading === unknown)
      ) {
        stages.response = station(
          "no",
          "Kein erheblicher Gegenvortrag im geprüften Umfang",
          "Die eingeordnete Erwiderung lässt eine tragende Anspruchsvariante bestehen. Ein zusätzliches erhebliches Gegenrecht ergibt sich aus dem Gegenvortrag nicht.",
        );
      } else
        stages.response = open(
          "Die vorliegende Erwiderung, der Vortrag zu Gegenrechten oder deren Auswahl lässt die Erheblichkeit noch offen.",
        );
      const challenged = raised.filter((d) => d.knownResponse === "no");
      stages.reply = selfDefeating
        ? station(
            "no",
            "Gegenrecht bereits im eigenen Vortrag enthalten",
            "Die deckungsgleiche Darstellung erfordert keine Tatsachenreplik. Abweichenden oder hilfsweisen Vortrag gesondert einordnen.",
          )
        : mainP !== "yes" || !raised.length
          ? open(
              "Für die Replik ist zunächst ein fallentscheidendes Gegenrecht unter Wahrunterstellung zu bestimmen.",
            )
          : challenged.length
            ? station(
                "yes",
                "Erwiderung auf Gegenrecht erheblich",
                challenged
                  .map(
                    (d) =>
                      "Unter der Erwiderung fehlt eine Voraussetzung von " +
                      d.title +
                      ".",
                  )
                  .join(" "),
              )
            : raised.every((d) => d.response === "yes")
              ? station(
                  "no",
                  "Gegenrecht bleibt unter der Erwiderung bestehen",
                  "Die geprüften Gegenrechtsmerkmale werden durch die eingeordnete Erwiderung nicht entkräftet.",
                )
              : open(
                  "Die Reaktion auf entscheidende Gegenrechtsmerkmale ist noch offen.",
                );
      if (mainP === "no")
        stages.finding = station(
          "no",
          "Ausgangsvortrag trägt den geprüften Anspruch nicht",
          "Ein beweisbedürftiger Streit entscheidet diese Prüfung nach dem eigenen Vortrag nicht.",
        );
      else if (mainP === unknown)
        stages.finding = open(
          "Der Anspruchsvortrag oder die rechtliche Prüfvariante ist unvollständig.",
        );
      else if (mainF === "no")
        stages.finding = station(
          "no",
          "Anspruchsvoraussetzung nicht zugrunde zu legen",
          "Nach den eingegebenen Feststellungen und gegebenenfalls der ausdrücklich geprüften Feststellungslast trägt die Anspruchsgrundlage nicht.",
        );
      else if (selfDefeating)
        stages.finding = disposition(selfDefeating, "Nach eigenem Vortrag");
      else if (completeObstacle)
        stages.finding = disposition(
          completeObstacle,
          mainF === unknown
            ? "Selbst bei erfülltem Grundtatbestand"
            : "Nach dem Prüfstand",
        );
      else if (mainF === unknown)
        stages.finding = open(
          "Eine entscheidende Anspruchsvoraussetzung, ihre rechtliche Würdigung oder die Feststellungslast ist offen.",
        );
      else if (qualified.length)
        stages.finding = station(
          "qualified",
          "Gegenrecht greift im geprüften Umfang",
          qualified.map((d) => d.conclusion || d.title).join(" ") +
            (unspecific || selected.some((d) => d.finding === unknown)
              ? " Weitere mögliche Gegenrechte sind offen."
              : ""),
        );
      else if (unspecific || selected.some(defenseUnresolved))
        stages.finding = open(
          "Anspruchsvoraussetzungen sind geklärt. Auswahl, Vortrag oder Feststellung zu möglichen Gegenrechten ist offen.",
        );
      else
        stages.finding = station(
          "yes",
          "Rechtsfolge im geprüften Umfang getragen",
          subject,
        );
    } else {
      stages.pleading =
        mainP === unknown
          ? open(
              "Die eingegebenen Umstände oder die Auswahl der Rechtsvariante sind unvollständig.",
            )
          : station(
              mainP,
              mainP === "yes"
                ? "Ausgangshypothese trägt die geprüften Voraussetzungen"
                : "Ausgangshypothese trägt die Voraussetzungen nicht",
              "Diese Einordnung beruht auf den Angaben unter Wahrunterstellung. Der Maßstab des Fachverfahrens gilt gesondert.",
            );
      stages.response =
        mainP === unknown
          ? open("Eine vollständige Ausgangshypothese fehlt.")
          : known(main) !== mainP && known(main) !== unknown
            ? station(
                "yes",
                "Abweichende Darstellung ändert die Einordnung",
                "Unter den gegenteiligen tatsächlichen Annahmen ändert sich das Ergebnis des ausgewählten Prüfziels.",
              )
            : mainR === unknown
              ? open("Die Auswirkung abweichender Annahmen ist noch offen.")
              : station(
                  "no",
                  "Keine Änderung durch die geprüfte Variante",
                  "Die eingeordnete Gegendarstellung ändert das Ergebnis zur gewählten Frage nicht.",
                );
      stages.reply = open(
        "Für diesen Fachpfad richtet sich die weitere Prüfung nach dem Verfahrensprofil.",
      );
      stages.finding =
        mainF === unknown
          ? open(
              "Feststellungen oder rechtliche Würdigung nach dem einschlägigen Fachmaßstab fehlen.",
            )
          : station(
              mainF,
              mainF === "yes"
                ? "Voraussetzungen im gewählten Fachpfad bejaht"
                : "Voraussetzungen im gewählten Fachpfad verneint",
              mainF === "yes"
                ? subject
                : window.KlickModell?.conclusionFor?.(
                    schema,
                    findingAnswers,
                    "no",
                  ) ||
                    "Mindestens eine notwendige Voraussetzung des gewählten Prüfziels fehlt.",
            );
    }
    if (profileId === "straf-haupt") {
      stages.finding.detail +=
        " Ein Schuldspruch setzt die vollständige richterliche Überzeugungsbildung aus dem Inbegriff der Hauptverhandlung (§ 261 StPO) voraus. Verbleibende vernünftige Zweifel an einer belastenden Tatsache stehen ihrer Verwertung zulasten des Angeklagten entgegen.";
    }
    if (stages.finding.status === "yes" && schema?.pendingConclusion === true) {
      stages.finding = open(
        "Die konkret geprüfte Rechtsfolge muss in der Fallprüfung bezeichnet werden.",
      );
    }
    identifyOpen(main, clarifyPleading, "pleadingRelevant");
    if (!civil || (mainP === "yes" && !completeObstacle && !selfDefeating))
      identifyOpen(main, finding);
    if (civil && mainP === "yes" && mainF !== "no") {
      for (const d of selected) {
        if (!completeObstacle && !selfDefeating)
          identifyOpen(d.tree, clarifyPleading, "pleadingRelevant");
        if (d.pleading === "yes" && !completeObstacle && !selfDefeating)
          identifyOpen(d.tree, finding);
      }
    }
    function proofNeeded(row) {
      if (!row.decisionRelevant || row.kind !== "fact" || row.proof !== unknown)
        return false;
      if (!civil) return true;
      return contested(row.reply) && row.allegation !== unknown;
    }
    const proofQuestions = rows.filter(proofNeeded);
    const clarifications = rows.filter(
      (row) =>
        row.pleadingRelevant || (row.decisionRelevant && !proofNeeded(row)),
    );
    if (proofQuestions.length) {
      stages.proof = station(
        "yes",
        civil
          ? "Entscheidungserhebliche Tatsachen streitig"
          : "Entscheidungserhebliche Tatsachen aufzuklären",
        civil
          ? "Die Beweisfragen betreffen konkrete, bestrittene und für den gewählten Prüfpfad erhebliche Tatsachen. Beweisantritt, Beweismaß und Verwertbarkeit sind im Einzelfall zu prüfen."
          : "Die als Tatsachen eingeordneten offenen Punkte können die ausgewählte Fachprüfung beeinflussen. Aufklärung und Beweismaß richten sich nach dem Verfahrensprofil.",
      );
    } else if (
      clarifications.length ||
      selections.some((c) => c.decisionRelevant || c.pleadingRelevant)
    ) {
      stages.proof = open(
        "Zunächst sind die offenen Angaben, Tatsachen- und Rechtsfragen oder die Feststellungslast einzuordnen.",
      );
    } else {
      stages.proof = station(
        "no",
        "Keine offene Beweisfrage aus den Eingaben",
        "Für die derzeit geprüfte Konstellation ist keine weitere entscheidungserhebliche Beweisfrage bezeichnet.",
      );
    }
    return {
      civil,
      profile: profileId,
      rows,
      choices: selections,
      stations: stages,
      proofQuestions,
      clarifications,
      defenses: selected.map(({ tree, knownResponse, ...item }) => item),
    };
  }
  window.RelationModell = { evaluate, options };
})();
