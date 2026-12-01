(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const model = window.KostenModell;
  const currency = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  });
  const decimal = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
  const stageNames = {
    pre: "Außergerichtlich",
    first: "Erste Instanz",
    appeal: "Berufung",
    revision: "Revision",
  };
  const sideNames = { own: "Eigene Seite", other: "Gegenseite" };
  const maxValue = 30000000;
  const tariffs = [
    ["2025", "Ab 1. Juni 2025"],
    ["2021", "1. Januar 2021 bis 31. Mai 2025"],
    ["2013", "1. August 2013 bis 31. Dezember 2020"],
    ["2004", "1. Juli 2004 bis 31. Juli 2013"],
  ];
  let relationSnapshot;
  const sources = [
    [
      "RVG § 13 · Wertgebühren",
      "https://www.gesetze-im-internet.de/rvg/__13.html",
    ],
    [
      "Anlage 1 RVG · Vergütungsverzeichnis",
      "https://www.gesetze-im-internet.de/rvg/anlage_1.html",
    ],
    [
      "Anlage 2 RVG · Tabelle der Wertgebühren",
      "https://www.gesetze-im-internet.de/rvg/anlage_2.html",
    ],
    [
      "GKG § 34 · Wertgebühren",
      "https://www.gesetze-im-internet.de/gkg_2004/__34.html",
    ],
    [
      "Anlage 1 GKG · Kostenverzeichnis",
      "https://www.gesetze-im-internet.de/gkg_2004/anlage_1.html",
    ],
    [
      "§ 49 RVG · Vergütung aus der Staatskasse",
      "https://www.gesetze-im-internet.de/rvg/__49.html",
    ],
    [
      "§ 60 RVG · Überleitungsvorschrift",
      "https://www.gesetze-im-internet.de/rvg/__60.html",
    ],
    [
      "§ 71 GKG · Übergangsvorschrift",
      "https://www.gesetze-im-internet.de/gkg_2004/__71.html",
    ],
    [
      "Kostenrechtsmodernisierungsgesetz 2004 · BGBl. I S. 718 (PDF)",
      "https://www.bundesgerichtshof.de/SharedDocs/Downloads/DE/Bibliothek/Gesetzesmaterialien/17_wp/KostRMoG/bgbl104718.pdf?__blob=publicationFile",
    ],
    [
      "Zweites Kostenrechtsmodernisierungsgesetz 2013 · BGBl. I S. 2586",
      "https://www.bgbl.de/xaver/bgbl/start.xav?start=//*%5B@attr_id=%27bgbl113s2586.pdf%27%5D",
    ],
    [
      "Vergleichsrechner des Deutschen Anwaltvereins bei juris",
      "https://www.juris.de/jportal/nav/services/prozesskostenrechner/index.jsp",
    ],
    [
      "FORIS-Prozesskostenrechner",
      "https://www.foris.com/prozesskostenrechner/",
    ],
    [
      "Kostenrechtsänderungsgesetz 2021 · BGBl. 2020 I S. 3229",
      "https://www.bgbl.de/xaver/bgbl/start.xav?start=//*%5B@attr_id=%27bgbl120s3229.pdf%27%5D",
    ],
  ];

  // All labels here come from our fee model or the fixed input definitions below.
  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function disclosure(title, className = "cost-settings") {
    const details = el("details", undefined, className);
    details.append(el("summary", title));
    return details;
  }
  function field(container, path, title, cfg = {}) {
    const id = "cost-" + path.replaceAll(".", "-");
    const box = el("div"),
      input = el(cfg.options ? "select" : "input");
    input.id = id;
    input.dataset.path = path;
    const label = el("label", title);
    label.htmlFor = id;
    if (cfg.options) {
      for (const [value, name] of cfg.options)
        input.add(new Option(name, value));
      input.value = cfg.value ?? "";
    } else if (cfg.type === "checkbox") {
      input.type = "checkbox";
      input.checked = cfg.value;
      label.className = "choice";
      label.prepend(input);
      box.append(label);
      container.append(box);
      return input;
    } else {
      input.type = "number";
      input.inputMode = cfg.step === 1 ? "numeric" : "decimal";
      input.step = String(cfg.step ?? 0.01);
      if (cfg.min !== undefined) input.min = String(cfg.min);
      if (cfg.max !== undefined) input.max = String(cfg.max);
      input.required = !cfg.optional;
      input.value = cfg.value ?? "";
      if (cfg.placeholder) input.placeholder = cfg.placeholder;
    }
    box.append(label, input);
    if (cfg.hint) {
      const hint = el("p", cfg.hint, "hint");
      hint.id = id + "-hint";
      input.setAttribute("aria-describedby", hint.id);
      box.append(hint);
    }
    container.append(box);
    return input;
  }
  function publishRelation(input, result, error = "") {
    relationSnapshot = {input, result, error, sources, partyName: $("client-name").value.trim()};
    window.dispatchEvent(new Event("prozesskosten-aktualisiert"));
    window.dispatchEvent(new Event("vergleichskosten-aktualisiert"));
  }
  window.Kostenrelation.bind($("process-relation"), "Relation zur Prozesskostenberechnung",
    container => window.Kostenrelation.renderProcess(container, relationSnapshot), "prozesskosten-aktualisiert");

  window.Kostenrelation.bind($("comparison-relation"), "Relation zu Teilerfolg und Vergleich",
    container => window.Kostenrelation.renderComparison(container, relationSnapshot, $("cost-economics")), "vergleichskosten-aktualisiert");
  $("cost-economics").addEventListener("input", () => queueMicrotask(() =>
    window.dispatchEvent(new Event("vergleichskosten-aktualisiert"))));

  function initialize() {
    const initial = model.defaults();
    $("amount").value = initial.value;
    $("share").value = initial.ownShare;
    field($("tariff-fields"), "tariff", "Gebührenstand", {
      options: tariffs,
      value: initial.tariff,
      hint: "Diese Fassung gilt zunächst für alle ausgewählten Abschnitte. Abweichende Gebührenstände lassen sich je Instanz und Seite wählen.",
    });
    buildStages(initial.stages);
    buildParties(initial);
    const startingFields = [
      ...$("parameters").querySelectorAll("input,select"),
    ].map((node) => ({
      node,
      value: node.value,
      checked: node.checked,
    }));
    $("new-calculation").addEventListener("click", () => {
      for (const { node, value, checked } of startingFields) {
        node.value = value;
        if (node.type === "checkbox") node.checked = checked;
      }
      document
        .querySelectorAll(
          "#parameters details,.economics-panel,#breakdown details",
        )
        .forEach((d) => {
          d.open = false;
        });
      $("breakdown").replaceChildren();
      resetGroups();
      window.Kostenerfolg?.reset();
      update();
      $("amount").focus();
    });
    $("print").addEventListener("click", () => window.print());
    let openBeforePrint = new Set();
    window.addEventListener("beforeprint", () => {
      openBeforePrint = new Set([
        ...$("breakdown").querySelectorAll("details[open]"),
      ]);
      $("breakdown")
        .querySelectorAll("details")
        .forEach((node) => {
          node.open = true;
        });
    });
    window.addEventListener("afterprint", () => {
      $("breakdown")
        .querySelectorAll("details")
        .forEach((node) => {
          node.open = openBeforePrint.has(node);
        });
    });

    const notes = [
      "Die Berechnung erfasst gesetzliche Wertgebühren im gewöhnlichen Zivilverfahren. Jede aktivierte Instanz wird separat berechnet. Streitwert und Kostenquote setzen Sie für den zu prüfenden Verlauf selbst an.",
      "Die Gebührenfassung richtet sich nach dem Übergangsrecht. Für die Anwaltsvergütung sind insbesondere der unbedingte Auftrag beziehungsweise die Bestellung oder Beiordnung maßgeblich (§ 60 RVG). Für das Gericht sind insbesondere Anhängigkeit und die Einlegung eines Rechtsmittels maßgeblich (§ 71 GKG). Die Zeiträume im Menü bezeichnen den jeweiligen Gebührenstand. Wählen Sie die Umsatzsteuer getrennt nach dem jeweiligen Leistungszeitpunkt, etwa 16 % in den dafür geltenden Zeiträumen. Beim Tarif 2004 sind die Fassungsänderungen der Anrechnung und der VV-Nummern im Einzelfall zu prüfen.",
      "Die Verteilung ist eine Modellrechnung für die eingegebene Quote. Welche Kosten das Gericht tatsächlich festsetzt, hängt unter anderem von ihrer Notwendigkeit und der Kostenentscheidung ab. Vorgerichtliche Kosten bleiben bei der jeweiligen Seite. Bei Stundenhonoraren werden die eingegebenen Stunden je Abschnitt angesetzt und die Erstattung auf die berücksichtigungsfähige gesetzliche Vergütung begrenzt. Zeugen- und Sachverständigenkosten tragen Sie als erwartete Gerichtsauslagen ein. Die individuelle Entschädigung nach dem JVEG wird nicht errechnet.",
      "Die Einigungsgebühr bezieht sich auf die Beilegung des Streits. Reine Zahlungsvereinbarungen und Mehrvergleiche erfordern eine eigene Berechnung. Bei mehreren separat vertretenen Gegenparteien werden derselbe volle Wert und dieselben Angaben je Vertreter verwendet. Die Kostenerstattung setzt die Notwendigkeit der getrennten Vertretung voraus.",
      "Eine aktivierte PKH-Vergleichsrechnung weist anwaltliche Staatskassenvergütung vor Verrechnung von Zahlungen oder Vorschüssen nach § 58 RVG gesondert aus. Bewilligung, Raten, Erstattungsansprüche und spätere Nachzahlungen müssen für den Einzelfall geprüft werden.",
    ];
    $("model-notes").replaceChildren(...notes.map((note) => el("p", note)));
    $("source-links").replaceChildren(
      ...sources.map(([name, url]) => {
        const li = el("li"),
          link = el("a", name);
        link.href = url;
        li.append(link);
        return li;
      }),
    );
    $("parameters").addEventListener("submit", (event) =>
      event.preventDefault(),
    );
    $("parameters").addEventListener("input", update);
    document.querySelectorAll("[data-amount]").forEach((button) =>
      button.addEventListener("click", () => {
        $("amount").value = button.dataset.amount;
        update();
      }),
    );
    update();
  }
  function buildParties(initial) {
    for (const [side, name] of Object.entries(sideNames)) {
      const data = initial[side];
      const opt = disclosure(name);
      $("party-fields").append(opt);
      field(opt, side + ".represented", "Anwaltlich vertreten", {
        type: "checkbox",
        value: data.represented,
      });
      field(opt, side + ".clients", "Gemeinsam vertretene Auftraggeber", {
        min: 1,
        step: 1,
        value: data.clients,
        hint: "Erhöhung nur für Auftraggeber mit demselben Gegenstand im Sinne von Nr. 1008 VV RVG.",
      });
      if (side === "other")
        field(
          opt,
          "other.independentLawyers",
          "Gesondert anwaltlich vertretene Gegenparteien",
          {
            min: 1,
            max: 100,
            step: 1,
            value: data.independentLawyers ?? 1,
            hint: "Das Modell verwendet für jede dieser Gegenparteien dieselben Werte und Gebührenannahmen. Bei mehreren Gegenanwälten muss die Zahl gemeinsam vertretener Auftraggeber auf 1 stehen.",
          },
        );
      field(opt, side + ".vat", "Umsatzsteuersatz in %", {
        min: 0,
        max: 100,
        value: data.vat,
      });
      field(opt, side + ".deductible", "Zum vollen Vorsteuerabzug berechtigt", {
        type: "checkbox",
        value: data.deductible,
      });
      if (side === "other") buildGroups(opt);
    }
  }
  function buildGroups(parent) {
    const label = el(
      "label",
      "Gegneranwälte einzeln nach Mandanten und Werten erfassen",
      "choice",
    );
    const toggle = el("input");
    toggle.type = "checkbox";
    toggle.id = "use-groups";
    toggle.setAttribute("aria-controls", "group-editor");
    label.prepend(toggle);
    const editor = el("fieldset");
    editor.id = "group-editor";
    editor.append(el("legend", "Vertretungsgruppen der Gegenseite"));
    editor.append(
      el(
        "p",
        "Jeder Eintrag steht für einen Anwalt. Die Liste ersetzt die pauschalen Anzahlen der Gegenseite. Ein leerer Gegenstandswert übernimmt den jeweiligen Stufenwert.",
        "hint",
      ),
    );
    const rows = el("div");
    rows.id = "group-rows";
    const add = el("button", "Weiteren Gegneranwalt hinzufügen", "secondary");
    add.type = "button";
    add.id = "add-group";
    add.addEventListener("click", () => {
      addGroup();
      update();
    });
    editor.append(rows, add);
    parent.append(label, editor);
    resetGroups();
  }
  function addGroup() {
    const group = el("fieldset", undefined, "group-entry");
    group.append(el("legend", "Gegneranwalt"));
    function number(key, title, required) {
      const label = el("label", title),
        input = el("input");
      input.type = "number";
      input.step = key === "clients" ? "1" : "0.01";
      input.min = key === "clients" ? "1" : "0.01";
      if (key !== "clients") input.max = String(maxValue);
      input.inputMode = key === "clients" ? "numeric" : "decimal";
      input.required = required;
      input.value = required ? "1" : "";
      input.dataset.groupField = key;
      if (!required)
        input.placeholder =
          key === "value"
            ? "Voller Stufenwert"
            : "Aus Verfahrensabschnitt übernehmen";
      label.append(input);
      group.append(label);
    }
    number("clients", "Gemeinsam vertretene Mandanten", true);
    number("value", "Beteiligter Gegenstandswert in Euro (optional)", false);
    number(
      "creditValue",
      "Gemeinsamer Wert für die Anrechnung in Euro (optional)",
      false,
    );
    const remove = el("button", "Gegneranwalt entfernen", "secondary");
    remove.type = "button";
    remove.className += " remove-group";
    remove.addEventListener("click", () => {
      group.remove();
      update();
    });
    group.append(remove);
    $("group-rows").append(group);
  }
  function resetGroups() {
    $("use-groups").checked = false;
    $("group-rows").replaceChildren();
    addGroup();
  }
  function syncGroups() {
    const active = $("use-groups").checked;
    $("group-editor").disabled = !active;
    $("group-editor").hidden = !active;
    $("cost-other-clients").disabled = active;
    $("cost-other-independentLawyers").disabled = active;
    const groups = [...$("group-rows").children];
    groups.forEach((group, i) => {
      group.querySelector("legend").textContent = "Gegneranwalt " + (i + 1);
      group.querySelector(".remove-group").disabled = groups.length === 1;
    });
    $("add-group").disabled = groups.length >= 100;
  }
  function buildStages(stages) {
    stages.forEach((stage, index) => {
      const section = el("div", undefined, "cost-stage");
      const base = "stages." + index + ".";
      const add = (parent, key, title, opts = {}) =>
        field(parent, base + key, title, { value: stage[key], ...opts });
      const toggle = add(section, "enabled", stageNames[stage.id], {
        type: "checkbox",
      });
      toggle.classList.add("stage-toggle");
      const content = el("fieldset", undefined, "stage-content");
      content.id = "options-" + stage.id;
      toggle.setAttribute("aria-controls", content.id);
      content.append(
        el("legend", stageNames[stage.id] + " berechnen", "visually-hidden"),
      );
      if (stage.id !== "pre") {
        add(content, "hearing", "Terminsgebühr ansetzen", { type: "checkbox" });
      }
      add(content, "settlement", "Einigungsgebühr ansetzen", {
        type: "checkbox",
      });
      if (stage.id !== "pre") {
        const regular = { first: 3, appeal: 4, revision: 5 }[stage.id];
        const reduced = { first: 1, appeal: 2, revision: 3 }[stage.id];
        add(content, "reducedCourt", "Gerichtsgebühr", {
          options: [
            ["none", regular + ",0 · Regelverfahren"],
            ["early", "1,0 · Rechtzeitige vollständige Rücknahme"],
            [
              "settled",
              reduced + ",0 · Begünstigter Abschluss des gesamten Verfahrens",
            ],
          ],
          hint:
            stage.id === "first"
              ? "Bei Rücknahme oder anderem begünstigten Abschluss nur wählen, wenn die Voraussetzungen des KV erfüllt sind."
              : "Der Satz 1,0 für die Rücknahme setzt in der Rechtsmittelinstanz die Rücknahme vor Eingang der Begründung voraus.",
        });
      }
      const advanced = disclosure("Werte, Beteiligung und besondere Kosten");
      content.append(advanced);
      add(advanced, "value", "Abweichender Streitwert in Euro", {
        optional: true,
        min: 0.01,
        max: maxValue,
        placeholder: "Wie Hauptstreitwert",
      });
      if (stage.id === "first") {
        add(advanced, "credit", "Vorgerichtliche Geschäftsgebühr anrechnen", {
          type: "checkbox",
        });
        add(
          advanced,
          "creditValue",
          "Wert des gemeinsamen Gegenstands in Euro",
          { min: 0.01, optional: true, placeholder: "Modellwert verwenden" },
        );
      }
      add(advanced, "post", "Post- und Telekommunikationspauschale", {
        type: "checkbox",
      });
      for (const [side, name] of Object.entries(sideNames)) {
        const group = el("fieldset");
        group.append(el("legend", name));
        advanced.append(group);
        add(group, side + "Active", "Anwalt in diesem Abschnitt tätig", {
          type: "checkbox",
        });
        add(group, side + "Tariff", "Anwaltlicher Gebührenstand", {
          options: [["", "Wie Berechnungsgrundlage"], ...tariffs],
        });
        if (stage.id === "pre")
          add(group, side + "Business", "Satz der Geschäftsgebühr", {
            min: 0.5,
            max: 2.5,
            step: 0.01,
          });
        if (stage.id === "first")
          add(
            group,
            side + "CreditAgainstOpponent",
            "Anrechnung auch im Verhältnis zum erstattungspflichtigen Gegner (§ 15a Abs. 3 RVG)",
            { type: "checkbox" },
          );
        add(
          group,
          side + "HourlyRate",
          "Vereinbartes Netto-Stundenhonorar in Euro",
          {
            min: 0,
            max: 999999,
            optional: true,
            placeholder: "Gesetzliche Vergütung",
            hint: "Bei einem eingetragenen Honorar werden die Stunden dieses Abschnitts angesetzt. Gerichtlich gilt mindestens die gesetzliche Vergütung.",
          },
        );
        add(group, side + "Hours", "Stunden in diesem Abschnitt", {
          min: 0,
          max: 100000,
          value: stage[side + "Hours"] ?? 0,
        });
        add(
          group,
          side + "Extra",
          "Weitere anwaltliche Nettoauslagen in Euro",
          { min: 0 },
        );
        if (stage.id !== "pre")
          add(
            group,
            side === "own" ? "pkhOwn" : "pkhOther",
            "PKH-Vergütung zum Vergleich ausweisen",
            { type: "checkbox" },
          );
      }
      const individual = disclosure("Individuelle Gebührensätze und Auslagen");
      advanced.append(individual);
      for (const [side, name] of Object.entries(sideNames)) {
        const group = el("fieldset");
        group.append(el("legend", name));
        individual.append(group);
        if (stage.id !== "pre") {
          add(
            group,
            side + "EvidenceFee",
            "Zusatzgebühr für besonders umfangreiche Beweisaufnahme (Nr. 1010 VV RVG)",
            { type: "checkbox" },
          );
          group.append(
            el(
              "p",
              "Ab Gebührenstand 2013. Voraussetzung sind mindestens drei gerichtliche Termine mit Vernehmung von Sachverständigen oder Zeugen in einer besonders umfangreichen Beweisaufnahme.",
              "hint",
            ),
          );
          add(
            group,
            side + "ProcedureRate",
            "Individueller Satz der Verfahrensgebühr",
            {
              min: 0,
              max: 10,
              optional: true,
              placeholder: "Gesetzlicher Regelsatz",
            },
          );
          add(
            group,
            side + "HearingRate",
            "Individueller Satz der Terminsgebühr",
            {
              min: 0,
              max: 10,
              optional: true,
              placeholder: "Gesetzlicher Regelsatz",
            },
          );
        }
        add(group, side + "Vat", "Abweichende Umsatzsteuer in %", {
          min: 0,
          max: 100,
          optional: true,
          placeholder: "Wie Parteieinstellung",
        });
        add(
          group,
          side + "PostAmount",
          "Tatsächliche Post- und Telekommunikationsauslagen netto in Euro",
          {
            min: 0,
            optional: true,
            placeholder: "Pauschale bzw. Einstellung übernehmen",
            hint: "Ein Betrag ersetzt die Berechnung der Pauschale nach Nr. 7002 VV RVG durch die tatsächlichen Auslagen.",
          },
        );
        add(group, side + "Settlement", "Einigungsgebühr für diese Seite", {
          options: [
            ["", "Wie Verfahrensabschnitt"],
            ["yes", "Ja"],
            ["no", "Nein"],
          ],
          value:
            stage[side + "Settlement"] === true
              ? "yes"
              : stage[side + "Settlement"] === false
                ? "no"
                : "",
        });
      }
      if (stage.id !== "pre") {
        add(individual, "courtRate", "Individueller Gerichtskostensatz", {
          min: 0,
          max: 10,
          optional: true,
          placeholder: "Gewählte Gerichtsgebühr verwenden",
        });
        add(advanced, "courtTariff", "Gerichtlicher Gebührenstand", {
          options: [["", "Wie Berechnungsgrundlage"], ...tariffs],
        });
        add(advanced, "witnessCost", "Gerichtsauslagen für Zeugen in Euro", {
          min: 0,
          max: 99999999.99,
          value: stage.witnessCost ?? 0,
        });
        add(
          advanced,
          "expertCost",
          "Gerichtsauslagen für Sachverständige in Euro",
          { min: 0, max: 99999999.99, value: stage.expertCost ?? 0 },
        );
        add(advanced, "courtExtra", "Weitere Gerichtsauslagen in Euro", {
          min: 0,
          max: 99999999.99,
          hint: "Bereits oben erfasste Kosten für Zeugen und Sachverständige hier aussparen.",
        });
      }
      section.append(content);
      $("instance-fields").append(section);
    });
  }
  function collect() {
    const data = model.defaults();
    data.value = $("amount").valueAsNumber;
    data.ownShare = $("share").valueAsNumber;
    for (const input of document.querySelectorAll("[data-path]")) {
      const keys = input.dataset.path.split(".");
      let target = data;
      for (const key of keys.slice(0, -1)) target = target[key];
      if (keys.at(-1).endsWith("Settlement")) {
        target[keys.at(-1)] = input.value === "" ? null : input.value === "yes";
        continue;
      }
      target[keys.at(-1)] =
        input.type === "checkbox"
          ? input.checked
          : input.type === "number"
            ? input.value === ""
              ? null
              : input.valueAsNumber
            : input.value || null;
    }
    if ($("use-groups").checked) {
      data.other.groups = [...$("group-rows").children].map((row) =>
        Object.fromEntries(
          [...row.querySelectorAll("[data-group-field]")].map((control) => [
            control.dataset.groupField,
            control.value === "" ? null : control.valueAsNumber,
          ]),
        ),
      );
    }
    return data;
  }
  function update() {
    syncGroups();
    const name = $("client-name").value.trim();
    $("print-client").hidden = !name;
    const printName = $("print-client");
    printName.replaceChildren();
    if (name) {
      const client = el("span", name);
      client.setAttribute("data-sprache-skip", "");
      printName.append("Partei / Mandant", " · ", client);
    }
    for (const toggle of document.querySelectorAll(".stage-toggle")) {
      const group = $(toggle.getAttribute("aria-controls"));
      group.hidden = !toggle.checked;
      group.disabled = !toggle.checked;
    }
    const amount = $("amount");
    for (const b of document.querySelectorAll("[data-amount]"))
      b.setAttribute(
        "aria-pressed",
        String(Number(b.dataset.amount) === amount.valueAsNumber),
      );
    const invalid = [...$("parameters").elements].find(
      (node) => node.willValidate && !node.validity.valid,
    );
    for (const node of $("parameters").querySelectorAll(
      '[aria-invalid="true"]',
    ))
      node.removeAttribute("aria-invalid");
    document.getElementById("field-validation")?.remove();
    if (invalid) {
      invalid.setAttribute("aria-invalid", "true");
      if (invalid.id !== "amount") {
        const warning = el("p", invalid.validationMessage, "cost-error");
        warning.id = "field-validation";
        invalid.closest(".percent-field,.amount-field")?.after(warning);
        if (!warning.isConnected) invalid.after(warning);
      }
      const label = invalid.labels?.[0];
      const title = (window.Sprache?.original(label, "input,select,textarea") ?? label?.textContent)?.trim() || "Eingabe";
      showError(
        "Bitte prüfen Sie „" + title + "“. " + invalid.validationMessage,
      );
      return;
    }
    try {
      const input = collect();
      if (!input.stages.some((s) => s.enabled))
        throw new RangeError(
          "Wählen Sie mindestens einen Verfahrensabschnitt.",
        );
      const result = model.calculate(input);
      $("print").disabled = false;
      $("result-error").hidden = true;
      $("amount-error").hidden = true;
      render(result, input);
      publishRelation(input, result);
    } catch (error) {
      showError(error.message || "Die Eingaben lassen sich nicht berechnen.");
    }
  }
  function showError(message) {
    publishRelation(model ? collect() : null, null, message);
    window.Kostenerfolg?.clear();
    $("print").disabled = true;
    $("net-result").textContent = "–";
    $("summary-note").textContent =
      "Für diese Eingaben liegt noch kein Ergebnis vor.";
    $("summary-totals").replaceChildren();
    $("breakdown").replaceChildren();
    const p = $("result-error");
    p.textContent = message;
    p.hidden = false;
    $("amount-error").hidden = $("amount").validity.valid;
    if (!$("amount-error").hidden)
      $("amount-error").textContent =
        "Bitte einen Streitwert zwischen 0,01 € und 30.000.000 € mit höchstens zwei Nachkommastellen eingeben.";
  }
  function money(v) {
    return currency.format(v);
  }
  function resultRow(label, value) {
    const div = el("div");
    div.append(el("dt", label), el("dd", money(value)));
    return div;
  }
  function item(label, value, hint) {
    const row = el("div", undefined, "money-row"),
      desc = el("span", label);
    if (hint) desc.append(el("small", hint));
    row.append(desc, el("span", money(value), "number"));
    return row;
  }
  function render(result, input) {
    window.Kostenerfolg?.show(result, input);
    const t = result.totals;
    $("net-result").textContent = money(t.ownBurden);
    $("summary-note").textContent =
      "Modellierte Belastung bei " +
      decimal.format(input.ownShare) +
      " % eigener Kostenquote.";
    $("print-meta").textContent =
      "Streitwert " + money(input.value) + " · Gebührenstand " + input.tariff;
    $("summary-totals").replaceChildren(
      resultRow("Eigene Anwaltskosten brutto", t.own),
      resultRow("Gegnerische Anwaltskosten brutto", t.other),
      resultRow("Gerichtskosten", t.court),
      resultRow("Gesamtkosten brutto", t.total),
    );
    const quote = disclosure("Verteilung nach Kostenquote", "money-group");
    quote.open = true;
    quote.append(
      item("Verteilbare Kosten", t.eligible),
      item("Eigene Belastung", t.ownBurden),
      item("Belastung der Gegenseite", t.otherBurden),
    );
    if (t.ownRefund > 0)
      quote.append(
        item(
          "Erstattung zugunsten der eigenen Seite",
          t.ownRefund,
          "Unter Annahme eines vollständigen Gerichtskostenvorschusses der eigenen Seite.",
        ),
      );
    if (t.ownOwes > 0)
      quote.append(
        item(
          "Weiterer Ausgleich an die Gegenseite",
          t.ownOwes,
          "Unter Annahme eines vollständigen Gerichtskostenvorschusses der eigenen Seite.",
        ),
      );
    const oldGroups = new Map(
      [...$("breakdown").querySelectorAll("details")].map((d) => [
        d.dataset.key,
        d.open,
      ]),
    );
    quote.dataset.key = "quote";
    const groups = [quote];
    for (const stage of result.stages) {
      const group = disclosure(
        (stage.label || stageNames[stage.id]) +
          " · " +
          money(stage.value) +
          " Streitwert",
        "money-group",
      );
      group.dataset.key = stage.id;
      const setting = input.stages.find((s) => s.id === stage.id);
      for (const side of ["own", "other", "court"]) {
        const data = stage[side];
        if (!data || (side === "court" && stage.id === "pre")) continue;
        const ownOrOther = side !== "court";
        const title = ownOrOther ? sideNames[side] : "Gericht";
        const sub = disclosure(
          title + " · " + money(data.gross),
          "money-party",
        );
        sub.dataset.key = stage.id + "-" + side;
        if (side === "other" && data.groups?.length) {
          for (const [index, groupData] of data.groups.entries()) {
            sub.append(
              el(
                "p",
                "Gegneranwalt " +
                  (index + 1) +
                  " · " +
                  groupData.clients +
                  " Mandant(en) · Wert " +
                  money(groupData.value) +
                  " · Brutto " +
                  money(groupData.gross),
                "hint",
              ),
            );
          }
        }
        const tariff = setting?.[side + "Tariff"] ?? input.tariff;
        if (data.rows.length && !(side === "other" && data.groups?.length)) {
          const baseValue = model.baseFee(
            ownOrOther ? "rvg" : "gkg",
            stage.value,
            tariff,
          );
          sub.append(
            el(
              "p",
              "Tabellenstand " +
                tariff +
                " · einfache " +
                (ownOrOther ? "RVG" : "GKG") +
                "-Gebühr " +
                money(baseValue),
              "hint",
            ),
          );
        }
        const tax =
          ownOrOther &&
          data.rows.find((row) => row.label.startsWith("Umsatzsteuer"));
        for (const row of data.rows)
          if (row !== tax) sub.append(item(row.label, row.amount, row.hint));
        if (ownOrOther) {
          sub.append(
            item("Netto", data.net),
            item(tax?.label ?? "Umsatzsteuer", data.vat, tax?.hint),
            item("Brutto", data.gross),
          );
          if (data.pkhGross != null && data.pkhGross > 0)
            sub.append(
              item("Staatskassenvergütung zum Vergleich", data.pkhGross),
            );
        }
        group.append(sub);
      }
      groups.push(group);
    }
    $("breakdown").replaceChildren(...groups);
    $("breakdown")
      .querySelectorAll("details")
      .forEach((d) => {
        if (oldGroups.has(d.dataset.key)) d.open = oldGroups.get(d.dataset.key);
      });
  }
  if (model) initialize();
  else
    showError(
      "Das Gebührenmodell konnte nicht geladen werden. Öffnen Sie die Seite mit den zugehörigen Projektdateien.",
    );
})();
