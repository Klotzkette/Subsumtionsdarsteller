// Gewichtete Punkte aus einem abgeschlossenen, altersgerechten Gutachten (§ 15 SGB XI).
(() => {
  "use strict";

  const modules = [
    ["m1", "1 · Mobilität", [0, 2.5, 5, 7.5, 10]],
    [
      "m2",
      "2 · Kognitive und kommunikative Fähigkeiten",
      [0, 3.75, 7.5, 11.25, 15],
    ],
    [
      "m3",
      "3 · Verhaltensweisen und psychische Problemlagen",
      [0, 3.75, 7.5, 11.25, 15],
    ],
    ["m4", "4 · Selbstversorgung", [0, 10, 20, 30, 40]],
    [
      "m5",
      "5 · Krankheits- oder therapiebedingte Anforderungen",
      [0, 5, 10, 15, 20],
    ],
    [
      "m6",
      "6 · Alltagsgestaltung und soziale Kontakte",
      [0, 3.75, 7.5, 11.25, 15],
    ],
  ];

  // BRi 2026: Bei Kindern bis zu 18 Monaten zählen die altersunabhängigen Module
  // 3 und 5. Das einzelne Ernährungskriterium 4.K mit 0 / 20 Einzelpunkten
  // ergibt nach der Umrechnungstabelle 0 / 30 gewichtete Punkte im Modul 4.
  const infantTotals = new Set();
  for (const behavior of modules[2][2]) {
    for (const therapy of modules[4][2]) {
      for (const nutrition of [0, 30])
        infantTotals.add(behavior + therapy + nutrition);
    }
  }
  const infantValues = [...infantTotals].sort((a, b) => a - b);
  const format = (value) => value.toLocaleString("de-DE");
  const stateFields = [
    "age",
    "special",
    "infantTotal",
    ...modules.map(([key]) => key),
  ];
  function readState(value = {}) {
    return Object.fromEntries(
      stateFields
        .filter(
          (key) =>
            typeof value?.[key] === "string" ||
            (typeof value?.[key] === "number" && Number.isFinite(value[key])),
        )
        .map((key) => [key, String(value[key])]),
    );
  }
  function readValue(value, options) {
    return options.find((number) => String(number) === String(value));
  }
  function gradeFromTotal(total, age) {
    const thresholds =
      age === "infant"
        ? [
            [70, 5],
            [47.5, 4],
            [27, 3],
            [12.5, 2],
          ]
        : [
            [90, 5],
            [70, 4],
            [47.5, 3],
            [27, 2],
            [12.5, 1],
          ];
    return thresholds.find(([lower]) => total >= lower)?.[1] ?? 0;
  }
  function evaluate(input) {
    const state = readState(input);
    const result = {
      total: null,
      combined: null,
      regularGrade: null,
      grade: null,
      reason: "age",
    };
    if (!["older", "infant"].includes(state.age)) return result;
    if (state.age === "infant") {
      result.total = readValue(state.infantTotal, infantValues) ?? null;
    } else {
      const [m1, m2, m3, m4, m5, m6] = modules.map(([key, , values]) =>
        readValue(state[key], values),
      );
      if (m2 === 15 || m3 === 15) result.combined = 15;
      else if (m2 !== undefined && m3 !== undefined)
        result.combined = Math.max(m2, m3);
      if (
        result.combined !== null &&
        [m1, m4, m5, m6].every((n) => n !== undefined)
      ) {
        result.total = m1 + result.combined + m4 + m5 + m6;
      }
    }
    if (result.total !== null)
      result.regularGrade = gradeFromTotal(result.total, state.age);
    if (state.special === "assigned") {
      result.grade = 5;
      result.reason = "special";
    } else if (result.total === null) {
      result.reason =
        state.age === "infant" && state.infantTotal === "other"
          ? "review"
          : "points";
    } else if (state.special === "none" || result.regularGrade === 5) {
      result.grade = result.regularGrade;
      result.reason = "regular";
    } else {
      result.reason = "special-open";
    }
    return result;
  }

  const mounts = new WeakMap();
  function mount(container, { state: initialState = {}, onChange } = {}) {
    mounts.get(container)?.destroy();
    const doc = container.ownerDocument;
    let state = readState(initialState);
    function element(tag, text) {
      const node = doc.createElement(tag);
      if (text !== undefined) node.textContent = text;
      return node;
    }
    function field(key, title, options) {
      const label = element("label", title);
      const select = element("select");
      select.dataset.pg = key;
      for (const [value, text] of [["", "Offen"], ...options]) {
        const option = element("option", text);
        option.value = value;
        select.append(option);
      }
      select.value = options.some(([value]) => value === state[key])
        ? state[key]
        : "";
      label.append(select);
      return label;
    }
    function summary() {
      const result = evaluate(state),
        section = element("div");
      section.className = "pg-result";
      section.dataset.pgResult = "";
      section.setAttribute("role", "status");
      if (result.total !== null) {
        const formula =
          state.age === "infant"
            ? format(result.total) +
              " gewichtete Gesamtpunkte laut Kindergutachten."
            : [state.m1, result.combined, state.m4, state.m5, state.m6]
                .map((n) => format(Number(n)))
                .join(" + ") +
              " = " +
              format(result.total) +
              " gewichtete Gesamtpunkte.";
        section.append(element("p", formula));
      }
      if (result.combined !== null)
        section.append(
          element(
            "p",
            "Aus den Modulen 2 und 3 zählen einmal " +
              format(result.combined) +
              " Punkte.",
          ),
        );
      if (result.grade !== null) {
        const title =
          result.grade === 0
            ? "Punkteschwelle für einen Pflegegrad nicht erreicht."
            : "Pflegegrad " + result.grade;
        section.append(element("strong", title));
        section.append(
          element(
            "p",
            result.reason === "special"
              ? "Übernommen aus der ausdrücklich bestätigten besonderen Zuordnung im Gutachten."
              : "Rechnerische Einstufung für den gewählten Altersbereich.",
          ),
        );
      } else {
        section.append(element("strong", "Ergebnis liegt noch nicht vor."));
        let detail =
          "Wählen Sie den Altersbereich zum Zeitpunkt der Begutachtung.";
        if (result.reason === "points")
          detail =
            state.age === "infant"
              ? "Der altersgerecht gewichtete Gesamtwert aus dem Kindergutachten fehlt."
              : "Zur Summe fehlen gewichtete Modulwerte aus dem Gutachten.";
        if (result.reason === "review")
          detail =
            "Der angegebene Wert lässt sich aus den für dieses Alter vorgesehenen Kriterien nicht abbilden. Die Bewertungsgrundlage ist zu klären.";
        if (result.reason === "special-open")
          detail =
            (result.regularGrade
              ? "Nach Punkten läge Pflegegrad " + result.regularGrade + " vor."
              : "Nach Punkten ist die Mindestschwelle nicht erreicht.") +
            " Die besondere Zuordnung zu Pflegegrad 5 ist noch offen.";
        section.append(element("p", detail));
      }
      return section;
    }
    function render(focusKey) {
      const view = element("section");
      view.className = "pflegegrad-rechner";
      view.setAttribute(
        "aria-label",
        "Rechenzuordnung aus dem Pflegegutachten",
      );
      const fields = element("div");
      fields.className = "pg-fields";
      fields.append(
        field("age", "Altersbereich bei der Begutachtung", [
          ["older", "Erwachsene oder Kinder über 18 Monate"],
          ["infant", "Kind bis einschließlich 18 Monate"],
        ]),
      );
      if (state.age === "older") {
        view.append(
          element(
            "p",
            "Übernehmen Sie die gewichteten Modulpunkte aus dem Gutachten. Bei Kindern müssen die Werte bereits altersgerecht bewertet sein.",
          ),
        );
        for (const [key, title, values] of modules) {
          fields.append(
            field(
              key,
              title,
              values.map((v) => [String(v), format(v) + " Punkte"]),
            ),
          );
        }
      }
      if (state.age === "infant") {
        view.append(
          element(
            "p",
            "Übernehmen Sie die gewichtete Gesamtsumme aus dem Kindergutachten. Sie berücksichtigt die Module 3 und 5 und das besondere Ernährungskriterium 4.K.",
          ),
        );
        fields.append(
          field("infantTotal", "Gewichtete Gesamtpunkte im Kindergutachten", [
            ...infantValues.map((value) => [
              String(value),
              format(value) + " Punkte",
            ]),
            ["other", "Anderer ausgewiesener Wert · Gutachten prüfen"],
          ]),
        );
      }
      if (["older", "infant"].includes(state.age))
        fields.append(
          field("special", "Besondere Bedarfskonstellation im Gutachten", [
            ["none", "Regelbewertung ohne besondere Zuordnung"],
            [
              "assigned",
              "Pflegegrad 5 aus besonderem Bedarf ausdrücklich zugeordnet",
            ],
          ]),
        );
      view.append(fields, summary());
      const sources = element("p");
      sources.className = "pg-sources";
      for (const [label, url] of [
        ["§ 15 SGB XI", "https://www.gesetze-im-internet.de/sgb_11/__15.html"],
        ["Anlage 2", "https://www.gesetze-im-internet.de/sgb_11/anlage_2.html"],
        [
          "Begutachtungs-Richtlinien 2026",
          "https://md-bund.de/fileadmin/dokumente/Publikationen/SPV/Begutachtungsgrundlagen/261016_MDB_48_002_RICHTLINIE_PFLEGE_2026_16.pdf",
        ],
      ]) {
        if (sources.childNodes.length) sources.append(" · ");
        const link = element("a", label);
        link.href = url;
        link.target = "_blank";
        link.rel = "noreferrer";
        sources.append(link);
      }
      view.append(sources);
      container.replaceChildren(view);
      if (focusKey)
        view
          .querySelector('[data-pg="' + focusKey + '"]')
          ?.focus({ preventScroll: true });
    }
    function change(event) {
      const key = event.target.dataset.pg;
      if (!stateFields.includes(key)) return;
      const value = event.target.value;
      if (key === "age" && value !== state.age) delete state.special;
      state[key] = value;
      render(key);
      onChange?.({ ...state });
    }
    function setState(value) {
      const next = readState(value);
      if (stateFields.every((key) => next[key] === state[key])) return;
      const focusKey = container.contains(doc.activeElement)
        ? doc.activeElement?.dataset?.pg
        : "";
      state = next;
      render(focusKey);
    }
    function destroy() {
      if (mounts.get(container) !== api) return;
      container.removeEventListener("change", change);
      container.replaceChildren();
      mounts.delete(container);
    }
    const api = { setState, destroy };
    mounts.set(container, api);
    container.addEventListener("change", change);
    render();
    return api;
  }
  window.PflegegradHilfe = { evaluate, mount };
})();
