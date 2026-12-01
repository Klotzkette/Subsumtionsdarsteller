// Interactive presentation for the current legal assessment. The host owns the case.
(() => {
  "use strict";
  const root = typeof window === "undefined" ? globalThis : window;
  const instances = new WeakMap();
  let nextId = 0;

  const fieldNames = {
    allegation: "Was wird zu diesem Punkt vorgetragen?",
    reply: "Was sagt die andere Seite dazu?",
    proof: "Was steht dazu fest?",
    kind: "Geht es um Tatsachen oder um Recht?",
    burden: "Wer trägt die Beweislast, wenn die Tatsache ungeklärt bleibt?",
  };

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function translated(tag, de, en, className) {
    const node = el(tag, document.documentElement.lang === "en-US" ? en : de, className);
    node.dataset.de = de;
    node.dataset.en = en;
    return node;
  }
  function button(text, action, className) {
    const btn = el("button", text, className);
    btn.type = "button";
    btn.addEventListener("click", action);
    return btn;
  }
  function snapshot(value = {}) {
    return {
      ...value,
      answers: { ...value.answers },
      defenses: [...(value.defenses || [])],
      relation: { ...value.relation, facts: { ...value.relation?.facts } },
    };
  }
  function safeUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function mount(container, initial = {}) {
    instances.get(container)?.destroy();
    const id = "relation-" + ++nextId;
    const section = el("section", undefined, "rel-workspace");
    section.setAttribute(
      "aria-label",
      "Relationsansicht zur aktuellen Prüfung",
    );
    container.replaceChildren(section);
    let options = { ...initial };
    let state = snapshot(initial.state);
    let display = "stations";
    let flags = new Map();
    let active = true;
    let civil = false;

    function contextProfile() {
      if (options.profile && typeof options.profile === "object")
        return options.profile;
      const profiles = root.RelationsProfile;
      return (
        (options.profile && profiles?.get?.(options.profile)) ||
        profiles?.resolve?.(options) ||
        {}
      );
    }
    function capture() {
      for (const item of section.querySelectorAll("details[data-rel-keep]")) {
        flags.set(item.dataset.relKeep, item.open);
      }
    }
    function fold(key, title, opened = false, className = "rel-fold") {
      const node = el("details", undefined, className);
      node.dataset.relKeep = key;
      node.open = flags.get(key) ?? opened;
      const summary = el("summary", title);
      node.append(summary);
      return node;
    }

    function setFact(key, name, value) {
      const facts = { ...state.relation.facts };
      const record = { ...facts[key], [name]: value };
      facts[key] = record;
      state = { ...state, relation: { ...state.relation, facts } };
      render();
      options.onChange?.(state.relation);
    }
    function setBranch(choice, value) {
      const key = choice.key + "-choice";
      const answers = { ...state.answers };
      const selected = choice.options.find((option) => String(option.value) === value);
      if (!selected || value === "-1") delete answers[key];
      else answers[key] = selected.value;
      state = { ...state, answers };
      render();
      options.onChoice?.(choice.key, answers[key] ?? -1);
    }
    function setCounter(mode, ids) {
      state = { ...state, counter: mode, defenses: [...ids] };
      render();
      options.onCounter?.(mode, [...ids]);
    }

    function selectField(labelText, choices, selected, onChange, token) {
      const box = el("div", undefined, "rel-field");
      const label = el("label", labelText);
      const input = el("select");
      input.id = id + "-" + token;
      input.dataset.relFocus = token;
      label.htmlFor = input.id;
      for (const opt of choices) input.add(new Option(opt.label, opt.value));
      input.value = String(selected ?? "");
      if (input.selectedIndex < 0) input.selectedIndex = 0;
      input.addEventListener("change", () => onChange(input.value));
      box.append(label, input);
      return box;
    }
    function field(row, name, group) {
      const choices = fieldOptions(name, row);
      const value = row[name] ?? "unknown";
      const source =
        name === "allegation" && row.side === "defense"
          ? "Vortrag zum Gegenrecht"
          : name === "proof" && row.kind === "law"
            ? "Rechtliche Würdigung"
            : !civil && name === "allegation"
              ? "Was wird für diesen Fall angenommen?"
              : !civil && name === "reply"
                ? "Abweichende Darstellung"
                : fieldNames[name];
      return selectField(
        source,
        choices,
        value,
        (v) => setFact(row.key, name, v),
        group + "-" + row.key + "-" + name,
      );
    }
    function fieldOptions(name, row = {}) {
      if (name === "proof" && row.kind === "law")
        return [
          { value: "unknown", label: "Rechtliche Würdigung offen" },
          { value: "yes", label: "Rechtliche Voraussetzung bejaht" },
          { value: "no", label: "Rechtliche Voraussetzung verneint" },
        ];
      if (!civil && name === "reply")
        return [
          { value: "unknown", label: "Abweichende Darstellung offen" },
          { value: "admit", label: "Übereinstimmende Angaben" },
          { value: "deny", label: "Widersprechende Angaben" },
          { value: "counter", label: "Andere konkrete Umstände angeführt" },
        ];
      if (!civil && name === "allegation")
        return [
          { value: "unknown", label: "Ausgangsannahme offen" },
          { value: "yes", label: "Merkmal unter der Annahme erfüllt" },
          { value: "no", label: "Merkmal unter der Annahme verneint" },
          {
            value: "insufficient",
            label: "Angaben zum Merkmal sind zu unbestimmt",
          },
        ];
      return root.RelationModell.options[name];
    }
    function optionLabel(name, value, row) {
      return (
        fieldOptions(name, row)?.find((item) => item.value === value)?.label ??
        "Offen"
      );
    }
    function normLink(raw, row) {
      if (raw === undefined || raw === null || raw === "") return null;
      const val = String(raw).replace(/^§\s*/, "").trim();
      const colon = val.indexOf(":");
      const origin = row.side === "defense" ? "BGB" : options.law || "BGB";
      const law = colon < 0 ? origin : val.slice(0, colon);
      const norm = colon < 0 ? val : val.slice(colon + 1);
      if (!norm || !law) return null;
      const catalog = root.KlickModell;
      if (catalog?.lookup && !catalog.lookup(law, norm)) return null;
      const title =
        catalog?.citation?.(law, norm) ||
        (/^\d/.test(norm) ? (law === "GG" ? "Art. " : "§ ") : "") +
          norm +
          " " +
          law;
      const variant =
        String(raw) === String(row.ref) ? row.refVariant : undefined;
      const index = variant ?? catalog?.defaultIndex?.(law, norm);
      if (index !== undefined && catalog?.paths) {
        const target = catalog.paths(law, norm)[index];
        if (
          !target ||
          (law === options.law &&
            String(options.id) === norm &&
            target === options.schema)
        )
          return null;
      }
      const link = el("a", title, "rel-norm");
      const address =
        index === undefined
          ? (law === "BGB" ? "" : encodeURIComponent(law) + ":") +
            encodeURIComponent(norm)
          : encodeURIComponent(law + ":" + norm) + "~" + index;
      link.href =
        options.normHref?.(law, norm, row.key, variant) ||
        "index.html#" + address;
      if (options.onOpenNorm)
        link.addEventListener("click", (e) => {
          if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
          e.preventDefault();
          options.onOpenNorm(law, norm, row.key, variant);
        });
      return link;
    }
    function normLinks(row) {
      const refs = [...new Set([row.ref, ...(row.refs || [])].filter(Boolean))];
      const links = refs.map((raw) => normLink(raw, row)).filter(Boolean);
      if (!links.length) return null;
      const group = el("span", undefined, "rel-ref-list");
      group.append(...links);
      return group;
    }
    function branchControls(result) {
      if (!result.choices?.length) return null;
      const group = el("div", undefined, "rel-branches");
      group.append(el("h4", "Fallvarianten"));
      for (const choice of result.choices) {
        const listed = [
          { value: "", label: "Offen" },
          ...choice.options.filter(
            (o) => o.value !== "" && Number(o.value) !== -1,
          ),
        ];
        group.append(
          selectField(
            choice.label,
            listed,
            choice.selected ?? "",
            (v) => setBranch(choice, v),
            "branch-" + choice.key,
          ),
        );
      }
      return group;
    }
    function counterControls() {
      if (!civil || (!options.counterAvailable && !state.defenses.length))
        return null;
      const available = options.counterAvailable ? options.defenses || [] : [];
      const offered = new Set(available.map((d) => String(d.id)));
      const oldIds = state.defenses.filter((id) => !offered.has(String(id)));
      const block = el("div", undefined, "rel-counter");
      const current =
        state.counter === "yes" || state.counter === "none"
          ? state.counter
          : "";
      block.append(
        selectField(
          "Gegenrechte geltend gemacht?",
          [
            { value: "", label: "Offen" },
            { value: "none", label: "Nein" },
            { value: "yes", label: "Ja" },
          ],
          current,
          (v) => setCounter(v, state.defenses),
          "counter",
        ),
      );
      if (current !== "yes" && !oldIds.length) return block;
      if (current === "yes" && !available.length) {
        block.append(
          el(
            "p",
            "Der Einwand ist im Fall vermerkt. Für dieses Begehren ist kein Gegenrecht als eigener Prüfpfad hinterlegt. Seine Wirkung bleibt offen.",
            "rel-help",
          ),
        );
        if (!oldIds.length) return block;
      }
      const choices = el("fieldset", undefined, "rel-picks");
      choices.append(
        el(
          "legend",
          current === "yes"
            ? "Geltend gemachte Einwendungen und Einreden"
            : "Gespeicherte frühere Zuordnungen",
        ),
      );
      const ids = new Set(state.defenses);
      for (const def of current === "yes" ? available : []) {
        const label = el("label", def.title);
        const input = el("input");
        input.type = "checkbox";
        input.checked = ids.has(def.id);
        input.dataset.relFocus = "def-" + def.id;
        input.addEventListener("change", () => {
          const next = new Set(state.defenses);
          if (input.checked) next.add(def.id);
          else next.delete(def.id);
          setCounter("yes", [...next]);
        });
        label.prepend(input);
        choices.append(label);
        if (ids.has(def.id)) {
          choices.append(
            selectField(
              "Umfang von " + def.title,
              [
                { value: "unknown", label: "Umfang offen" },
                {
                  value: "full",
                  label: "Erfasst die gesamte geprüfte Forderung",
                },
                {
                  value: "partial",
                  label: "Erfasst nur einen Teil der geprüften Forderung",
                },
              ],
              state.relation.extents?.[def.id] || "unknown",
              (value) => {
                const extents = { ...state.relation.extents, [def.id]: value };
                state = { ...state, relation: { ...state.relation, extents } };
                render();
                options.onChange?.(state.relation);
              },
              "extent-" + def.id,
            ),
          );
          const disclosure = el(
            "label",
            "Anspruchsteller trägt die Tatsachen für dieses Gegenrecht selbst vor",
            "rel-disclosed",
          );
          const check = el("input");
          check.type = "checkbox";
          check.dataset.relFocus = "disclosed-" + def.id;
          check.checked = (state.relation.disclosedDefenses || []).includes(
            String(def.id),
          );
          check.addEventListener("change", () => {
            const list = new Set(state.relation.disclosedDefenses || []);
            if (check.checked) list.add(String(def.id));
            else list.delete(String(def.id));
            state = {
              ...state,
              relation: { ...state.relation, disclosedDefenses: [...list] },
            };
            render();
            options.onChange?.(state.relation);
          });
          disclosure.prepend(check);
          choices.append(disclosure);
        }
      }
      for (const oldId of oldIds) {
        const saved = (root.BGB_DEFENSES || []).find(
          (d) => String(d.id) === String(oldId),
        );
        const name =
          saved?.title ||
          (/^\d+[a-z]*$/.test(String(oldId))
            ? "§ " + oldId + " BGB"
            : String(oldId));
        const label = el(
          "label",
          "Frühere Zuordnung · " + name + " · Zuordnung zum Anspruch offen",
        );
        const check = el("input");
        check.type = "checkbox";
        check.checked = true;
        check.dataset.relFocus = "previous-def-" + oldId;
        check.addEventListener("change", () =>
          setCounter(
            current,
            state.defenses.filter((id) => String(id) !== String(oldId)),
          ),
        );
        label.prepend(check);
        choices.append(label);
      }
      block.append(choices);
      return block;
    }

    function summaryStatus(station) {
      if (!station) return null;
      const aside = el("div", undefined, "rel-status");
      aside.dataset.status = station.status;
      if (station.label) aside.append(el("strong", station.label));
      if (station.detail) aside.append(el("p", station.detail));
      return aside;
    }
    function helping(row) {
      if (!row.question) return null;
      return el("p", row.question, "rel-question");
    }
    function rowBlock(row, names, key) {
      const item = el("div", undefined, "rel-row");
      item.dataset.rowKey = row.key;
      if (row.trail?.length)
        item.append(el("p", row.trail.join(" › "), "rel-trail"));
      if (row.side === "defense") {
        const defense = options.defenses?.find(
          (d) => String(d.id) === String(row.defenseId),
        );
        if (defense) item.append(el("p", defense.title, "rel-trail"));
      }
      const top = el("div", undefined, "rel-row-title");
      top.append(el("strong", row.label));
      const refs = normLinks(row);
      if (refs) top.append(refs);
      item.append(top);
      if (row.legacy === "disputed" && row.allegation === "unknown")
        item.append(
          el(
            "p",
            "Im Prüfbaum als streitig erfasst. Die Richtung des Vortrags ist offen.",
            "rel-help",
          ),
        );
      const hint = helping(row);
      if (hint) item.append(hint);
      const grid = el("div", undefined, "rel-fields");
      for (const name of names)
        if (name !== "burden" || row.kind !== "law")
          grid.append(field(row, name, key));
      item.append(grid);
      return item;
    }
    function sourceList(items, title) {
      const sources = (items || []).filter((s) => safeUrl(s.url));
      if (!sources.length) return null;
      const group = el("div", undefined, "rel-sources");
      group.append(el("h4", title));
      for (const item of sources) {
        const anchor = el("a", item.label);
        anchor.href = safeUrl(item.url);
        anchor.target = "_blank";
        anchor.rel = "noreferrer";
        group.append(anchor);
      }
      return group;
    }
    function guidance(profile) {
      if (
        !profile.stations?.length &&
        !profile.sources?.length &&
        !options.schema?.sources?.length &&
        !profile.summary
      )
        return null;
      const group = fold(
        "profile",
        profile.label
          ? "Verfahrensmaßstab · " + profile.label
          : "Verfahrensmaßstab",
      );
      if (profile.summary) group.append(el("p", profile.summary));
      if (profile.example) {
        group.append(
          el("h4", "Beispiel zum Verfahrensmaßstab"),
          el("p", profile.example, "rel-help"),
        );
      }
      for (const stage of profile.stations || []) {
        const point = el("div", undefined, "rel-guidance-item");
        point.append(el("h4", stage.label));
        if (stage.question) point.append(el("p", stage.question));
        if (stage.hint) point.append(el("p", stage.hint, "rel-help"));
        group.append(point);
      }
      const links = sourceList(
        profile.sources,
        "Rechtsgrundlagen des Verfahrens",
      );
      if (links) group.append(links);
      const ruleSources = sourceList(
        options.schema?.sources,
        "Quellen zum gewählten Prüfpfad",
      );
      if (ruleSources) group.append(ruleSources);
      return group;
    }
    function proofRows(result) {
      const relevant = new Set(
        [
          ...(result.proofQuestions || []),
          ...(result.clarifications || []),
        ].map((row) => row.key),
      );
      return result.rows.filter(
        (row) =>
          relevant.has(row.key) ||
          row.proof !== "unknown" ||
          (row.decisionRelevant && row.reply === "deny"),
      );
    }
    function shortcuts(title, rows) {
      if (!rows?.length) return null;
      const group = el("div", undefined, "rel-shortcuts");
      group.append(el("h4", title));
      for (const row of rows) {
        const node = button(
          row.label,
          () => {
            capture();
            display = "tree";
            flags.set("leaf-" + row.key, true);
            render(false);
            const leaf = [...section.querySelectorAll("[data-rel-keep]")].find(
              (el) => el.dataset.relKeep === "leaf-" + row.key,
            );
            if (leaf) {
              leaf.open = true;
              leaf.querySelector("summary").focus();
              leaf.scrollIntoView({ block: "nearest" });
            }
          },
          "rel-jump",
        );
        group.append(node);
      }
      return group;
    }
    function appendRows(parent, rows, fields, key) {
      for (const row of rows) parent.append(rowBlock(row, fields, key));
    }

    function neutralStations(result, profile) {
      const content = el("div", undefined, "rel-stations");
      const items =
        profile.kernel !== "civil" && profile.stations?.length >= 3
          ? profile.stations
          : [
              { id: "matter", label: "Prüfungsgegenstand" },
              { id: "record", label: "Sachverhaltsvarianten" },
              { id: "proof", label: "Tatsachen und rechtliche Würdigung" },
              { id: "finding", label: "Arbeitsergebnis" },
            ];
      const end = items.length - 1;
      const proofIndex = items.findIndex(
        (s, i) => i > 0 && i < end && s.id === "proof",
      );
      const investigation = items.findIndex(
        (s, i) => i > 0 && i < end && s.id === "investigation",
      );
      const evidenceIndex =
        proofIndex >= 0
          ? proofIndex
          : investigation >= 0
            ? investigation
            : Math.max(1, end - 1);
      const recordIndex = items.findIndex((s) => s.id === "record");
      const replyIndex = recordIndex >= 0 ? recordIndex : 1;
      items.forEach((s, i) => {
        const box = fold("profile-stage-" + s.id, s.label, i === 0);
        if (s.question) box.append(el("p", s.question));
        if (s.hint) box.append(el("p", s.hint, "rel-help"));
        box.dataset.stages = [
          i === 0 && "pleading", i === replyIndex && "response",
          i === evidenceIndex && "proof", i === end && "finding",
        ].filter(Boolean).join(" ");
        if (i === 0) {
          box.append(summaryStatus(result.stations.pleading));
          const variants = branchControls(result);
          if (variants) box.append(variants);
          box.append(el("h4", "Angaben zum gewählten Prüfpfad"));
          appendRows(box, result.rows, ["allegation"], "neutral-start");
        }
        if (i === replyIndex) {
          box.append(summaryStatus(result.stations.response));
          appendRows(box, result.rows, ["reply"], "neutral-response");
        }
        if (i === investigation && investigation !== evidenceIndex) {
          appendRows(box, proofRows(result), ["kind"], "neutral-investigate");
        }
        if (i === evidenceIndex) {
          const openRows = proofRows(result);
          if (openRows.length)
            appendRows(box, openRows, ["kind", "proof"], "neutral-evidence");
          else
            box.append(
              el(
                "p",
                "Aktuell ist kein offener, entscheidungserheblicher Prüfpunkt ausgewiesen.",
                "rel-help",
              ),
            );
        }
        if (i === end) {
          box.append(summaryStatus(result.stations.finding));
          const open = shortcuts("Noch zu klären", result.clarifications);
          if (open) box.append(open);
        }
        content.append(box);
      });
      return content;
    }
    const procedureChoices = [
      { value: "unknown", label: "Zulässigkeit noch offen" },
      {
        value: "admissible",
        label: "Verfahrensvoraussetzungen geprüft und bejaht",
      },
      {
        value: "remediable",
        label: "Behebbarer Mangel, Hinweis oder Verweisung zu prüfen",
      },
      { value: "barred", label: "Endgültiges Prozesshindernis festgestellt" },
    ];
    const requestChoices = [
      { value: "unknown", label: "Antrag oder Umfang noch offen" },
      { value: "full", label: "Antrag deckt sich mit dem gesamten Prüfziel" },
      { value: "part", label: "Nur ein Teil des Prüfziels wird beantragt" },
      { value: "different", label: "Antrag weicht vom Prüfziel ab" },
    ];
    const opposingRequests = [
      { value: "unknown", label: "Gegenantrag noch offen" },
      { value: "dismiss", label: "Vollständige Klageabweisung beantragt" },
      { value: "part", label: "Teilweise Klageabweisung beantragt" },
      { value: "absent", label: "Bisher kein Gegenantrag gestellt" },
    ];
    function selectedLabel(choices, key) {
      return (
        choices.find((item) => item.value === state.relation[key]) || choices[0]
      ).label;
    }
    function setProcess(key, value) {
      state = { ...state, relation: { ...state.relation, [key]: value } };
      render();
      options.onChange?.(state.relation);
    }
    function isFamilyDispute() {
      return contextProfile().id === "familie-streit";
    }
    function opposingChoices() {
      if (!isFamilyDispute()) return opposingRequests;
      return opposingRequests.map((choice) => ({
        ...choice,
        label:
          choice.value === "dismiss"
            ? "Vollständige Zurückweisung beantragt"
            : choice.value === "part"
              ? "Teilweise Zurückweisung beantragt"
              : choice.label,
      }));
    }
    function proceduralSources() {
      const group = el("div", undefined, "rel-sources");
      group.append(el("h4", "Rechtsgrundlagen der Prozessstation"));
      for (const [text, url] of [
        [
          "§ 253 ZPO · Klageschrift und Antrag",
          "https://www.gesetze-im-internet.de/zpo/__253.html",
        ],
        [
          "§ 261 ZPO · Rechtshängigkeit",
          "https://www.gesetze-im-internet.de/zpo/__261.html",
        ],
        [
          "§ 139 ZPO · Hinweispflicht",
          "https://www.gesetze-im-internet.de/zpo/__139.html",
        ],
        [
          "§ 281 ZPO · Verweisung bei Unzuständigkeit",
          "https://www.gesetze-im-internet.de/zpo/__281.html",
        ],
        [
          "§ 17a GVG · Rechtsweg",
          "https://www.gesetze-im-internet.de/gvg/__17a.html",
        ],
        ...(isFamilyDispute()
          ? [
              [
                "§ 113 FamFG · Anwendung der ZPO",
                "https://www.gesetze-im-internet.de/famfg/__113.html",
              ],
              [
                "§ 116 FamFG · Entscheidung durch Beschluss",
                "https://www.gesetze-im-internet.de/famfg/__116.html",
              ],
            ]
          : []),
      ]) {
        const a = el("a", text);
        a.href = url;
        a.target = "_blank";
        a.rel = "noreferrer";
        group.append(a);
      }
      return group;
    }
    function processStation() {
      const box = fold("civil-process", "Prozessstation");
      box.append(
        el(
          "p",
          "Den Prozessstand nach Prüfung von Antrag, Prozessvoraussetzungen und möglichen Hindernissen auswählen.",
          "rel-help",
        ),
      );
      for (const [key, label, list] of [
        ["procedureStatus", "Stand der Zulässigkeitsprüfung", procedureChoices],
        ["requestScope", "Antrag bezogen auf diesen Prüfpfad", requestChoices],
        ["opposingRequest", "Antrag der Gegenseite", opposingChoices()],
      ])
        box.append(
          selectField(
            label,
            list,
            state.relation[key] || "unknown",
            (v) => setProcess(key, v),
            "process-" + key,
          ),
        );
      const sources = fold(
        "process-sources",
        "Geltende Vorschriften",
        false,
        "rel-leaf",
      );
      sources.append(proceduralSources());
      box.append(sources);
      return box;
    }
    function reportItems(result) {
      const groups = { admitted: [], disputed: [], ineffective: [], open: [] };
      for (const row of result.rows) {
        if (row.kind === "law") continue;
        const defense = result.defenses.find(
          (d) => String(d.id) === String(row.defenseId),
        );
        const origin = defense
          ? "Gegenvortrag zu " + defense.title
          : "Ausgangsvortrag";
        const position =
          row.allegation === "yes"
            ? "Merkmal bejaht"
            : row.allegation === "no"
              ? "Merkmal verneint"
              : "Vortrag offen oder unzureichend";
        const value = row.label + " (" + origin + " · " + position + ")";
        if (row.kind !== "fact" || !["yes", "no"].includes(row.allegation)) {
          groups.open.push(value);
        } else if (row.reply === "admit") {
          groups.admitted.push(value);
        } else if (["deny", "counter"].includes(row.reply)) {
          groups.disputed.push(value);
        } else if (row.reply === "ineffective") {
          groups.ineffective.push(value);
        } else groups.open.push(value);
      }
      return groups;
    }
    function detailsList(pairs) {
      const list = el("dl", undefined, "rel-report-values");
      for (const [heading, body] of pairs) {
        const row = el("div");
        row.append(el("dt", heading), el("dd", body));
        list.append(row);
      }
      return list;
    }
    function report(result, print = false) {
      const box = print
        ? el("section")
        : fold("civil-report", "Sachbericht und Anträge");
      if (print) box.append(el("h4", "Sachbericht und Anträge"));
      const scope = state.relation.requestScope;
      const petition =
        scope === "full"
          ? "Das gesamte Prüfziel ist als Antrag angegeben."
          : scope === "part"
            ? "Nur ein Teil des Prüfziels wird verlangt. Der konkrete Teil ist im Antrag abzugrenzen."
            : scope === "different"
              ? "Der angegebene Antrag weicht vom Prüfziel ab."
              : "Ein bestimmter Antragsumfang ist noch nicht erfasst.";
      const goal = options.schema.title || "Gewählter Prüfpfad";
      const pairs = [
        ["Gegenstand", goal],
        ["Antrag der anspruchstellenden Seite", petition],
        [
          "Antrag der Gegenseite",
          selectedLabel(opposingChoices(), "opposingRequest"),
        ],
      ];
      const groups = reportItems(result);
      const classifications = [
        ["admitted", "Ausdrücklich zugestandene Tatsachen"],
        ["disputed", "Streitige Tatsachen"],
        ["ineffective", "Prozessual unbeachtlich bestrittene Tatsachen"],
        ["open", "Offene Tatsacheneinordnung"],
      ];
      for (const [key, title] of classifications) {
        const values = groups[key];
        if (!values.length && key === "ineffective") continue;
        const selected = print ? values : values.slice(0, 3);
        const count = values.length - selected.length;
        const text = selected.length
          ? selected.join(" · ") +
            (count ? " · " + count + " weitere im Merkmalsbaum" : "")
          : "Keine als solche erfasst.";
        pairs.push([title, text]);
      }
      if (result.defenses.length)
        pairs.push([
          "Geltend gemachte Gegenrechte",
          result.defenses.map((d) => d.title).join(" · "),
        ]);
      box.append(detailsList(pairs));
      return box;
    }
    function vote(result, print = false) {
      const status = state.relation.procedureStatus || "unknown";
      const scope = state.relation.requestScope || "unknown";
      const finding = result.stations.finding;
      const completeCounter =
        state.counter === "none" ||
        (state.counter === "yes" &&
          result.defenses.length > 0 &&
          state.defenses.every((id) =>
            result.defenses.some((d) => String(d.id) === String(id)),
          ) &&
          result.defenses.every(
            (d) =>
              d.finding === "no" ||
              (d.finding === "yes" &&
                ["full", "partial"].includes(state.relation.extents?.[d.id])),
          ));
      let title, detail;
      if (status === "barred") {
        title = isFamilyDispute()
          ? "Prozessuale Entscheidung durch Beschluss kommt in Betracht."
          : "Prozessurteil kommt in Betracht.";
        detail =
          "Unter der Annahme eines endgültigen, weder behebbaren noch durch Verweisung zu überwindenden Hindernisses " +
          (isFamilyDispute()
            ? "wäre der betroffene Antrag durch Beschluss als unzulässig zurückzuweisen."
            : "wäre die Klage im betroffenen Umfang durch Prozessurteil als unzulässig abzuweisen.") +
          " Über den materiellen Anspruch würde dabei nicht entschieden.";
      } else if (status === "remediable") {
        title = "Weiteres Verfahren klären.";
        detail =
          "Zunächst sind die Behebung des Mangels, ein gerichtlicher Hinweis oder eine Verweisung zu prüfen. Bei unzulässigem Rechtsweg ist § 17a GVG, bei fehlender sachlicher oder örtlicher Zuständigkeit eine Verweisung auf Antrag nach § 281 ZPO zu prüfen.";
      } else if (status !== "admissible") {
        title = "Zulässigkeit noch offen.";
        detail =
          "Ein Votum zur Entscheidung über den Antrag setzt die Prüfung der Prozessvoraussetzungen voraus.";
      } else if (scope !== "full") {
        title =
          scope === "part"
            ? "Beantragten Teil abgrenzen."
            : "Antrag und Prüfziel abgleichen.";
        detail =
          "Die Zulässigkeit ist als geprüft und bejaht erfasst. " +
          (scope === "part"
            ? "Für ein Votum ist zu klären, welchen Teil der festgestellten Rechtsfolge der Antrag umfasst."
            : "Für den Antrag stehen Ziel oder Umfang im Verhältnis zu dieser Prüfung noch nicht fest.");
      } else if (
        finding.status === "unknown" ||
        !completeCounter ||
        result.stations.proof?.status === "unknown" ||
        result.proofQuestions.length ||
        result.clarifications.length
      ) {
        title = "Votum in der Sache offen.";
        detail =
          "Die Zulässigkeit ist als bejaht und der Antrag als deckungsgleich erfasst. Offene Angaben, Reichweite von Gegenrechten oder entscheidungserhebliche Feststellungen sind für das Votum noch zu klären.";
      } else {
        title =
          finding.status === "yes"
            ? "Antrag auf der geprüften Grundlage getragen."
            : finding.status === "qualified"
              ? "Antrag unter Berücksichtigung des Gegenrechts einordnen."
              : "Geprüfte Anspruchsgrundlage trägt den Antrag nicht.";
        detail =
          "Das bedingte Votum bezieht sich auf die gewählte Anspruchsgrundlage und den als deckungsgleich eingeordneten Antrag. " +
          (finding.status === "no"
            ? "Weitere in Betracht kommende Anspruchsgrundlagen für denselben Streitgegenstand sind vor einer abschließenden Abweisung zu prüfen."
            : "Der konkrete Tenor hängt vom Wortlaut des Antrags und der ermittelten Rechtsfolge ab.");
      }
      const box = print
        ? el("section")
        : fold("civil-vote", "Votum zum Antrag");
      if (print) box.append(el("h4", "Votum zum Antrag"));
      box.append(
        el("strong", title, "rel-vote-title"),
        el("p", detail),
        detailsList([
          ["Prozessstand", selectedLabel(procedureChoices, "procedureStatus")],
          [
            "Materieller Prüfstand",
            finding.label + (finding.detail ? " · " + finding.detail : ""),
          ],
        ]),
      );
      return box;
    }

    function stations(result, profile) {
      if (!result.civil) return neutralStations(result, profile);
      const content = el("div", undefined, "rel-stations");
      const main = result.rows.filter((row) => row.side !== "defense");
      const counter = result.rows.filter((row) => row.side === "defense");
      const stage = (key, label, initial = false) => {
        const description = profile.stations?.find((s) => s.id === key);
        const box = fold(
          "station-" + key,
          description?.label || label,
          initial,
        );
        box.dataset.stages = key;
        if (description?.question)
          box.append(el("p", description.question, "rel-help"));
        const info = summaryStatus(result.stations[key]);
        if (info) box.append(info);
        content.append(box);
        return box;
      };
      const first = stage(
        "pleading",
        result.civil
          ? "Ausgangsvortrag und Schlüssigkeit"
          : "Prüfungsgrundlage und Ausgangsvortrag",
        true,
      );
      const branches = branchControls(result);
      if (branches) first.append(branches);
      appendRows(first, main, ["allegation"], "allegation");
      const response = stage(
        "response",
        result.civil
          ? "Gegenvortrag und Erheblichkeit"
          : "Gegenposition und Einwände",
      );
      const controls = counterControls();
      if (controls) response.append(controls);
      if (main.length) {
        response.append(el("h4", "Erklärung zum Ausgangsvortrag"));
        appendRows(response, main, ["reply"], "response");
      }
      if (counter.length) {
        response.append(
          el("h4", "Vortrag zu den geltend gemachten Gegenrechten"),
        );
        appendRows(response, counter, ["allegation"], "counter");
        const reply = stage("reply", "Erwiderung auf die Gegenrechte");
        appendRows(reply, counter, ["reply"], "reply");
      }
      const evidence = stage(
        "proof",
        result.civil ? "Beweisstation" : "Tatsachen und Aufklärungsbedarf",
      );
      const evidenceRows = proofRows(result);
      if (evidenceRows.length)
        appendRows(
          evidence,
          evidenceRows,
          ["kind", "proof", "burden"],
          "proof",
        );
      else
        evidence.append(
          el(
            "p",
            "Derzeit ist keine entscheidungserhebliche Beweisfrage bezeichnet. Im Merkmalsbaum können Sie einzelne Tatsachen- und Rechtsfragen einordnen.",
            "rel-help",
          ),
        );
      const end = stage("finding", "Arbeitsergebnis");
      for (const [title, list] of [
        ["Offene Beweisfragen", result.proofQuestions],
        ["Noch zu klären", result.clarifications],
      ]) {
        const links = shortcuts(title, list);
        if (links) end.append(links);
      }
      if (result.defenses?.length) {
        end.append(el("h4", "Geprüfte Gegenrechte"));
        for (const d of result.defenses) {
          const row = el("p", d.title);
          if (d.finding === "yes" && d.conclusion)
            row.append(" · " + d.conclusion);
          end.append(row);
        }
      }
      return content;
    }
    // The model identifies the rows that can still affect the assessment.
    // The route takes the reader to an existing control; it never records an answer.
    function nextEntry(result) {
      if (result.stations.finding.status !== "unknown") return null;
      const rows = result.rows.filter(row => row.pleadingRelevant || row.decisionRelevant);
      const choice = result.choices.find(item => item.selected === -1 && (item.pleadingRelevant || item.decisionRelevant));
      if (choice) return {stage: "pleading", field: "branch-" + choice.key, label: choice.label};
      const missing = rows.find(row => row.pleadingRelevant && ["unknown", "insufficient"].includes(row.allegation));
      if (missing) {
        const defense = missing.side === "defense";
        return {stage: defense ? "response" : "pleading", row: missing.key, field: "allegation", label: missing.label};
      }
      const unresolved = rows.filter(row => row.decisionRelevant);
      const stated = unresolved.filter(row => ["yes", "no"].includes(row.allegation));
      if (civil && result.stations.pleading.status !== "unknown") {
        const reply = stated.find(row => row.reply === "unknown" && row.kind !== "law");
        if (reply) return {stage: reply.side === "defense" ? "reply" : "response", row: reply.key, field: "reply", label: reply.label};
      }
      const evidence = stated[0] || unresolved[0];
      if (evidence) {
        const field = evidence.kind === "unknown" ? "kind"
          : evidence.proof === "unresolved" && civil ? "burden" : "proof";
        return {stage: "proof", row: evidence.key, field, label: evidence.label};
      }
      if (civil && options.counterAvailable) {
        if (!state.counter || state.counter === "yes" && !result.defenses.length)
          return {stage: "response", field: "counter", de: "Einwände", en: "Defenses"};
        const extent = result.defenses.find(item => item.finding === "yes" && !["full", "partial"].includes(state.relation.extents?.[item.id]));
        if (extent) return {stage: "response", field: "extent-" + extent.id, label: extent.title};
      }
      return null;
    }

    function caseRoute(result) {
      const flow = el("div", undefined, "rel-route");
      const list = el("ol", undefined, "rel-route-stops");
      const missing = nextEntry(result);
      const stages = [
        ["pleading", civil ? "Vortrag" : "Annahmen", civil ? "Claim" : "Facts"],
        ["response", civil ? "Einwände" : "Varianten", civil ? "Response" : "Alternatives"],
        ...(result.defenses.length && result.rows.some(row => row.side === "defense") ? [["reply", "Replik", "Reply"]] : []),
        ["proof", "Klärung", "Findings"],
        ["finding", "Ergebnis", "Result"],
      ];
      function go(stage) {
        if (display !== "stations") { display = "stations"; render(); }
        const panel = section.querySelector('.rel-stations [data-stages~="' + stage + '"]');
        if (!panel) return;
        panel.open = true;
        let target;
        if (missing?.stage === stage) {
          if (missing.row) {
            const row = [...panel.querySelectorAll("[data-row-key]")].find(node => node.dataset.rowKey === missing.row);
            target = row?.querySelector('[data-rel-focus$="-' + missing.field + '"]');
          } else {
            target = [...panel.querySelectorAll("[data-rel-focus]")].find(node => node.dataset.relFocus === missing.field);
            if (missing.field === "counter" && state.counter === "yes")
              target = panel.querySelector(".rel-picks input") || target;
          }
        }
        target ||= panel.querySelector("summary");
        target.focus({preventScroll: true});
        target.scrollIntoView({block: "center"});
      }
      for (const [key, de, en] of stages) {
        const item = el("li");
        const stop = button("", () => go(key));
        stop.dataset.relStage = key;
        const status = result.stations[key]?.status || "unknown";
        if (status !== "unknown" && (key !== "proof" || status === "no"))
          stop.dataset.resolved = "";
        if (key === missing?.stage) stop.setAttribute("aria-current", "step");
        stop.append(translated("span", de, en));
        item.append(stop);
        list.append(item);
      }
      flow.append(list);
      if (missing) {
        const jump = button("", () => go(missing.stage), "rel-route-gap");
        const arrow = el("span", "➜", "rel-route-arrow");
        arrow.setAttribute("aria-hidden", "true");
        jump.append(arrow, translated("strong", "Hier fehlt noch etwas", "More information needed"),
          missing.label ? el("span", missing.label) : translated("span", missing.de, missing.en));
        flow.append(jump);
      }
      const help = el("details", undefined, "rel-example");
      help.open = (options.routeHost || section).querySelector(".rel-example")?.open || false;
      help.append(translated("summary", "Wie liest man die Relation?", "How does case analysis work?"));
      if (civil) {
        help.append(translated("p",
          "Zuerst wird gefragt, ob der geschilderte Fall den Anspruch tragen würde (Schlüssigkeit). Dann wird geprüft, ob die Antwort der Gegenseite das Ergebnis ändern würde (Erheblichkeit). Über streitige Tatsachen, auf die es ankommt, kann Beweis nötig sein.",
          "First, assume the claimant’s account is true. Would it support the claim? Next, would the other side’s account change the result? A disputed fact may need to be proven if the outcome depends on it."));
        help.append(translated("p",
          "Eine Verkäuferin verlangt den Kaufpreis. Der Käufer sagt, er habe schon bezahlt. Bestreitet sie den Zahlungseingang und kommt es darauf an, wird die Zahlung zur Beweisfrage.",
          "For example, a seller asks for the purchase price. The buyer says he already paid. If the seller disputes receiving payment and the outcome turns on that fact, the payment may need to be proven."));
      } else {
        help.append(translated("p",
          "Zuerst werden die Ausgangsannahmen geprüft. Dann lässt sich vergleichen, welche abweichenden Angaben das Ergebnis ändern. Wie offene Tatsachen geklärt werden und welche rechtlichen Maßstäbe gelten, hängt vom gewählten Verfahren ab.",
          "Start with the facts as stated. Then check whether a different account would change the result. The selected procedure determines how unresolved facts are investigated and which legal standards apply."));
      }
      if (options.sharesClickAnswers) help.append(translated("p",
        "Die Klickprüfung beginnt mit den Angaben zum Fall. Auch wenn sie unter diesen Annahmen zu einem Ergebnis kommt, kann die Relation noch offen sein, weil die Gegendarstellung oder eine Feststellung fehlt.",
        "The step-by-step assessment can reach a result based on the facts you enter. Case analysis may still be open if a competing account or a finding is missing."));
      flow.append(help);
      return flow;
    }
    function tree(result) {
      const block = el("div", undefined, "rel-tree");
      const branch = branchControls(result);
      if (branch) block.append(branch);
      const controls = counterControls();
      if (controls) block.append(controls);
      for (const [scope, title] of [
        ["main", "Merkmale der Hauptprüfung"],
        ["defense", "Merkmale der Gegenrechte"],
      ]) {
        const rows = result.rows.filter(
          (row) => (row.side === "defense" ? "defense" : "main") === scope,
        );
        if (!rows.length) continue;
        block.append(el("h4", title));
        const tree = el("div", undefined, "rel-tree-line");
        const groups = new Map();
        for (const row of rows) {
          let parent = tree;
          const path = [...(row.trail || [])];
          if (scope === "defense") {
            const d = options.defenses?.find(
              (def) => String(def.id) === String(row.defenseId),
            );
            if (d) path.unshift(d.title);
          }
          path.forEach((title, index) => {
            const key = JSON.stringify(path.slice(0, index + 1));
            if (!groups.has(key)) {
              const group = el("div", undefined, "rel-tree-group");
              group.append(el("h5", title));
              const children = el("div", undefined, "rel-tree-line");
              group.append(children);
              parent.append(group);
              groups.set(key, children);
            }
            parent = groups.get(key);
          });
          const leaf = fold("leaf-" + row.key, row.label, false, "rel-leaf");
          if (row.decisionRelevant)
            leaf.append(
              el("p", "Für das offene Arbeitsergebnis erheblich", "rel-help"),
            );
          const refs = normLinks(row);
          if (refs) leaf.append(refs);
          const help = helping(row);
          if (help) leaf.append(help);
          const group = el("div", undefined, "rel-fields");
          for (const name of civil && row.kind !== "law"
            ? ["allegation", "reply", "kind", "proof", "burden"]
            : ["allegation", "reply", "kind", "proof"])
            group.append(field(row, name, "tree"));
          leaf.append(group);
          parent.append(leaf);
        }
        block.append(tree);
      }
      return block;
    }
    function printCopy(result, profile) {
      const paper = el("div", undefined, "rel-print");
      const guide = guidance(profile);
      if (guide) {
        const title =
          guide.querySelector("summary")?.textContent || "Verfahrensmaßstab";
        guide.querySelector("summary")?.remove();
        const intro = el("div");
        intro.append(el("h4", title), ...guide.childNodes);
        paper.append(intro);
      }
      for (const [key, label] of [
        ["pleading", "Ausgangsvortrag"],
        ["response", "Gegenvortrag"],
        ["reply", "Erwiderung"],
        ["proof", "Tatsachen und Beweisstand"],
        ["finding", "Arbeitsergebnis"],
      ]) {
        const status = result.stations[key];
        if (!status || (!civil && key === "reply")) continue;
        paper.append(el("h4", label), summaryStatus(status));
      }
      for (const choice of result.choices || []) {
        const v = choice.options.find(
          (o) => String(o.value) === String(choice.selected),
        );
        paper.append(el("p", choice.label + " · " + (v?.label || "Offen")));
      }
      if (result.civil && options.counterAvailable) {
        paper.append(
          el("h4", "Gegenrechte"),
          el(
            "p",
            state.counter === "none"
              ? "Kein Gegenrecht geltend gemacht"
              : state.counter === "yes"
                ? "Gegenrecht geltend gemacht"
                : "Geltendmachung offen",
          ),
        );
        for (const d of result.defenses || []) {
          const extent = state.relation.extents?.[d.id];
          const text =
            extent === "full"
              ? "gesamte Forderung"
              : extent === "partial"
                ? "Teil der Forderung"
                : "Umfang offen";
          paper.append(el("p", d.title + " · " + text));
          if (state.relation.disclosedDefenses?.includes(String(d.id)))
            paper.append(
              el("p", "Tatsachen auch vom Anspruchsteller vorgetragen."),
            );
        }
      }
      paper.append(el("h4", "Merkmale und Beweisstand"));
      for (const row of result.rows) {
        const item = el("section", undefined, "rel-print-row");
        item.append(el("h5", row.label));
        if (row.side === "defense") {
          const defense = result.defenses.find(
            (d) => String(d.id) === String(row.defenseId),
          );
          if (defense)
            item.append(el("p", "Vortrag zum Gegenrecht · " + defense.title));
        }
        if (row.trail?.length) item.append(el("p", row.trail.join(" › ")));
        for (const key of civil && row.kind !== "law"
          ? ["allegation", "reply", "kind", "proof", "burden"]
          : ["allegation", "reply", "kind", "proof"]) {
          item.append(
            el(
              "p",
              (key === "proof" && row.kind === "law"
                ? "Rechtliche Würdigung"
                : fieldNames[key]) +
                " · " +
                optionLabel(key, row[key], row),
            ),
          );
        }
        const refs = normLinks(row);
        if (refs) item.append(refs);
        paper.append(item);
      }
      for (const [title, rows] of [
        ["Offene Beweisfragen", result.proofQuestions],
        ["Noch zu klären", result.clarifications],
      ]) {
        if (rows?.length)
          paper.append(
            el("h4", title),
            el("p", rows.map((r) => r.label).join(" · ")),
          );
      }
      if (civil) {
        paper.prepend(
          el("h4", "Prozessstation"),
          detailsList([
            [
              "Zulässigkeit",
              selectedLabel(procedureChoices, "procedureStatus"),
            ],
          ]),
          report(result, true),
        );
        paper.append(vote(result, true), proceduralSources());
      }
      return paper;
    }

    function render(captureFirst = true) {
      if (!active) return;
      if (captureFirst) capture();
      const focus = section.contains(document.activeElement)
        ? document.activeElement?.dataset.relFocus
        : "";
      const profile = contextProfile();
      const shell = el("div");
      if (!root.RelationModell || !options.schema) {
        shell.append(
          el(
            "p",
            "Wählen Sie einen Prüfpfad, um seine Relationsansicht zu öffnen.",
          ),
        );
        section.replaceChildren(shell);
        return;
      }
      const result = root.RelationModell.evaluate({
        schema: options.schema,
        state,
        defenses: options.defenses || [],
        profile,
        civilClaim: options.civilClaim === true,
      });
      civil = result.civil;
      const route = caseRoute(result);
      if (options.routeHost) {
        root.Relationsdialog.describe(civil ? "civil" : "case");
        options.routeHost.replaceChildren(route);
      } else shell.append(route);
      const top = el("header", undefined, "rel-top");
      if (options.schema.title) top.append(el("h3", options.schema.title));
      if (options.schema.obersatz) top.append(el("p", options.schema.obersatz));
      if (options.parties?.length && Array.isArray(options.parties)) {
        const named = options.parties.filter(Boolean);
        if (named.length) top.append(el("p", named.join(" · "), "rel-trail"));
      }
      shell.append(top);
      const outcome = summaryStatus(result.stations.finding);
      if (outcome) {
        outcome.setAttribute("aria-live", "polite");
        shell.append(outcome);
        if (options.sharesClickAnswers && result.stations.pleading.status === "yes" && result.stations.finding.status === "unknown") {
          shell.append(translated("p",
            civil
              ? "Nach der ersten Schilderung wäre der Anspruch begründet. Für das Ergebnis der Relation fehlen noch Angaben zur Gegenseite oder dazu, was tatsächlich feststeht."
              : "Die Ausgangsannahmen tragen das Ergebnis der Klickprüfung. Für das Ergebnis der Relation muss noch geklärt werden, was sich tatsächlich feststellen lässt.",
            civil
              ? "The first side’s account would support the claim. The case analysis still needs information about the other side’s account or what has actually been established."
              : "The initial assumptions support the result of the step-by-step assessment. The case analysis still needs to establish the facts that support a final finding.",
            "rel-trail"));
        }
      }
      const screen = el("div", undefined, "rel-screen");
      const nav = el("div", undefined, "rel-switch");
      nav.setAttribute("role", "group");
      nav.setAttribute("aria-label", "Darstellung wählen");
      for (const [key, label] of [
        ["stations", "Stationsansicht"],
        ["tree", "Merkmalsbaum"],
      ]) {
        const action = button(label, () => {
          display = key;
          render();
        });
        action.dataset.relFocus = "tab-" + key;
        action.setAttribute("aria-pressed", String(display === key));
        nav.append(action);
      }
      screen.append(nav);
      if (civil) screen.append(processStation(), report(result));
      screen.append(
        display === "stations" ? stations(result, profile) : tree(result),
      );
      if (civil) screen.append(vote(result));
      const law = guidance(profile);
      if (law) screen.append(law);
      shell.append(screen, printCopy(result, profile));
      section.replaceChildren(shell);
      if (focus)
        [...section.querySelectorAll("[data-rel-focus]")]
          .find((n) => n.dataset.relFocus === focus)
          ?.focus({ preventScroll: true });
    }
    function update(next = {}) {
      if (!active) return;
      const changed = next.schema && next.schema !== options.schema;
      if (changed) flags.clear();
      options = { ...options, ...next };
      if (next.state) state = snapshot(next.state);
      render(!changed);
    }
    function destroy() {
      active = false;
      section.remove();
      instances.delete(container);
    }
    const api = { update, destroy };
    instances.set(container, api);
    render();
    return api;
  }
  root.Relationsansicht = Object.freeze({ mount });
})();
