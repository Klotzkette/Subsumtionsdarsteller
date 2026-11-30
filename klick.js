"use strict";
(() => {
  const M = window.KlickModell;
  const $ = (id) => document.getElementById(id);
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  const option = (v, text) =>
    '<option value="' + esc(v) + '">' + esc(text) + "</option>";
  const statusLabels = {
    yes: "Erfüllt",
    no: "Verneint",
    unknown: "Unbekannt",
    disputed: "Streitig",
  };
  const storageKey = "subsumtion.klick.v1";
  let data = { vault: {}, parties: {}, saved: {} },
    persisted = true;
  try {
    const old = JSON.parse(localStorage.getItem(storageKey));
    if (old?.vault && old.parties && old.saved) data = old;
  } catch {
    persisted = false;
  }
  let route = [],
    scope = "",
    goal = -1,
    activeBasis = -1;
  let current, norm, schema, state, lawName;
  const hints = [...window.MERKMALSHILFEN].sort(
    (a, b) => b.match.length - a.match.length,
  );
  const bgbDefenses = window.BGB_DEFENSES;
  function store() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      persisted = true;
    } catch {
      persisted = false;
    }
  }
  const frame = (law, id, v, from = "") => ({
    law,
    id,
    v: v ?? M.defaultIndex(law, id),
    from,
  });
  const segment = (r) =>
    encodeURIComponent(r.law + ":" + r.id) +
    "~" +
    r.v +
    (r.from ? "~" + r.from : "");
  const address = (path) => "#" + path.map(segment).join("/");
  const go = (path) => {
    const next = address(path);
    if (location.hash === next) load();
    else location.hash = next;
  };
  function fileIndex() {
    return (data.activeCases ||= {})[scope] || 1;
  }
  const slot = () => scope + "-" + fileIndex();
  const names = () => (data.parties[slot()] ||= ["", ""]);
  const bookmarks = () => (data.saved[slot()] ||= []);
  const availableLaws = () =>
    Object.keys(M.laws).filter((law) => M.scope(law) === scope);
  const models = (law, id) => M.paths(law, id);
  function parse() {
    const raw = location.hash.slice(1);
    if (/^\d+[a-z]*~/.test(raw) && !document.documentElement.dataset.offline) {
      location.replace("detail.html#" + raw);
      return null;
    }
    if (!raw || raw === "zivilrecht") return [frame("BGB", "433")];
    if (raw === "strafrecht") return [frame("StGB", "263")];
    const parts = raw.split("/"),
      result = [];
    for (const part of parts) {
      let plain;
      try {
        plain = decodeURIComponent(part);
      } catch {
        return [];
      }
      const [name, index, from = ""] = plain.split("~");
      const [law, id] = name.includes(":") ? name.split(":") : ["BGB", name];
      if (!M.lookup(law, id) || (from && !/^[pd][a-z\d.-]+$/i.test(from)))
        return [];
      const i = index === undefined ? M.defaultIndex(law, id) : Number(index);
      if (!Number.isInteger(i) || !models(law, id)[i]) return [];
      result.push(frame(law, id, i, from));
    }
    return result;
  }
  const shortTitle = (n) =>
    n.title && n.title !== "Ohne amtliche Überschrift"
      ? n.title
      : n.text.slice(0, 78).replace(/\s+\S*$/, "") + "…";
  const group = (n) =>
    (n.path || "Vorschriften").split(" / ").slice(0, 2).join(" / ");
  function groupFor(law, id) {
    const groups = M.goals[scope];
    // Retain the selected goal when several routes cover the same paragraph.
    const selected = groups[goal]?.[1].findIndex(
      (b) => b[1] === law && b[2] === id,
    );
    if (selected >= 0) return [goal, selected];
    for (let i = 0; i < groups.length; i++) {
      const j = groups[i][1].findIndex((b) => b[1] === law && b[2] === id);
      if (j >= 0) return [i, j];
    }
    return [-1, -1];
  }
  function goalOptions() {
    $("goal").innerHTML =
      option(-1, "Vorschrift direkt auswählen") +
      M.goals[scope].map(([label], i) => option(i, label)).join("");
    $("goal").value = goal;
    const choices = M.goals[scope][goal]?.[1] || [];
    $("basis-field").hidden = !choices.length;
    $("basis").innerHTML =
      option(-1, "Fall auswählen") +
      choices
        .map(([label, law, id], i) =>
          option(i, label + " · " + M.citation(law, id)),
        )
        .join("");
    $("basis").value = activeBasis;
  }
  function selectCatalog(law, section, id) {
    const all = M.laws[law].norms;
    const groups = [...new Set(all.map(group))];
    $("section").innerHTML = groups.map((s) => option(s, s)).join("");
    const selected = groups.includes(section) ? section : groups[0];
    $("section").value = selected;
    const list = all.filter((n) => group(n) === selected);
    $("norm").innerHTML = list
      .map((n) => option(n.id, M.citation(law, n.id) + " · " + shortTitle(n)))
      .join("");
    $("norm").value = list.some((n) => n.id === id) ? id : list[0].id;
  }
  function picker() {
    $("civil").setAttribute(
      "aria-current",
      scope === "civil" ? "page" : "false",
    );
    $("criminal").setAttribute(
      "aria-current",
      scope === "criminal" ? "page" : "false",
    );
    $("picker-heading").textContent =
      scope === "civil" ? "Anspruch aufbauen" : "Strafrecht prüfen";
    $("party-a-label").textContent =
      scope === "civil" ? "Prüfung für" : "Beschuldigte Person";
    $("party-b-label").textContent =
      scope === "civil" ? "Gegenseite" : "Weitere beteiligte Person";
    [$("party-a").value, $("party-b").value] = names();
    [goal, activeBasis] = groupFor(current.law, current.id);
    goalOptions();
    $("law").innerHTML = availableLaws()
      .map((l) => option(l, l))
      .join("");
    $("law").value = current.law;
    selectCatalog(current.law, group(norm), norm.id);
    if (goal < 0) $("library-picker").open = true;
  }
  function load() {
    const previous = route;
    const next = parse();
    if (next === null) return;
    route = next.length ? next : [frame("BGB", "433")];
    current = route.at(-1);
    const newScope = M.scope(current.law);
    if (scope !== newScope) {
      scope = newScope;
      goal = -1;
      activeBasis = -1;
    }
    norm = M.lookup(current.law, current.id);
    schema = models(current.law, current.id)[current.v];
    lawName = M.citation(current.law, current.id);
    const key = JSON.stringify(
      route.map((r) => [r.law, r.id, models(r.law, r.id)[r.v].title, r.from]),
    );
    state = data.vault[slot() + key] ||= {
      answers: {},
      counter: "",
      defenses: [],
    };
    document.title = lawName + " · Subsumtionsdarsteller";
    picker();
    body();
    outcome();
    sources();
    caseList();
    if (
      previous.length > route.length &&
      address(previous.slice(0, route.length)) === address(route)
    ) {
      const anchor = $("merkmal-" + previous[route.length].from);
      if (anchor) {
        anchor.scrollIntoView({ block: "center" });
        anchor.querySelector("input:checked")?.focus({ preventScroll: true });
      }
    }
  }
  function controls(node, key) {
    const value = M.nodeStatus(node, key, state.answers);
    return (
      '<fieldset class="choices"><legend class="sr-only">' +
      esc(node.label) +
      "</legend>" +
      Object.entries(statusLabels)
        .map(
          ([v, label]) =>
            '<label><input type="radio" name="' +
            key +
            '" data-answer="' +
            key +
            '" value="' +
            v +
            '" ' +
            (value === v ? "checked" : "") +
            "><span>" +
            label +
            "</span></label>",
        )
        .join("") +
      "</fieldset>"
    );
  }
  function refFor(raw, node, origin) {
    const val = String(raw);
    const [law, id] = val.includes(":") ? val.split(":") : [origin, val];
    if (!M.lookup(law, id)) return null;
    const v = node.refVariant ?? M.defaultIndex(law, id);
    if (
      !models(law, id)[v] ||
      (law === current.law && id === current.id && v === current.v)
    )
      return null;
    return frame(law, id, v);
  }
  function row(node, key, origin = current.law) {
    const list = node.any || node.all;
    const refList = [
      ...new Set([node.ref, ...(node.refs || [])].filter(Boolean)),
    ]
      .map((r) => refFor(r, node, origin))
      .filter(Boolean);
    const links = refList
      .map(
        (r) =>
          '<a href="' +
          address([...route, { ...r, from: key }]) +
          '">' +
          esc(M.citation(r.law, r.id)) +
          " prüfen</a>",
      )
      .join(" ");
    const label = node.label.toLocaleLowerCase("de");
    const hint =
      hints.find((h) => label === h.match.toLocaleLowerCase("de")) ||
      hints.find(
        (h) =>
          h.match.length >= 5 &&
          label.includes(h.match.toLocaleLowerCase("de")),
      );
    const help =
      '<details class="help"><summary>Merkmal erklären</summary>' +
      (hint ? "<p>" + esc(hint.text) + "</p>" : "") +
      "<p>" +
      esc(node.question || node.label) +
      "</p>" +
      ("speechSynthesis" in window
        ? '<button type="button" data-speak>Erklärung vorlesen</button>'
        : "") +
      "</details>";
    if (list)
      return (
        '<fieldset class="click-group" id="merkmal-' +
        key +
        '"><legend>' +
        esc(node.label) +
        '</legend><div class="click-legend">' +
        (node.any
          ? "Eine Alternative genügt"
          : "Alle Voraussetzungen erforderlich") +
        "</div>" +
        help +
        '<div class="step-links">' +
        links +
        "</div>" +
        list.map((c, i) => row(c, key + "." + i, origin)).join("") +
        "</fieldset>"
      );
    return (
      '<section class="click-row" id="merkmal-' +
      key +
      '"><div class="click-label"><strong>' +
      esc(node.label) +
      "</strong></div>" +
      controls(node, key) +
      help +
      (links ? '<div class="step-links">' + links + "</div>" : "") +
      "</section>"
    );
  }
  function variantOptions() {
    const variants = models(current.law, current.id);
    return [
      ["Fachliche Prüfpfade", false],
      ["Prüfung am Gesetzeswortlaut", true],
    ]
      .map(([name, statutory]) => {
        const opts = variants
          .map((s, i) =>
            !!s.statutory === statutory ? option(i, s.title) : "",
          )
          .join("");
        return opts
          ? '<optgroup label="' + name + '">' + opts + "</optgroup>"
          : "";
      })
      .join("");
  }
  function shortcut() {
    if (current.law !== "BGB") return null;
    const first = schema.checks[0]?.label;
    if (current.id === "433" && first === "Angebot")
      return {
        label:
          "Angebot und Annahme durch Käufer und Verkäufer persönlich sind unstreitig",
        keys: ["p0", "p1", "p2.0", "p3.0"],
      };
    if (current.id === "307" && schema.title.startsWith("Gesamtprüfung"))
      return {
        label: "Verbraucherkauf mit gestellten und wirksam einbezogenen AGB",
        keys: ["p0", "p1", "p2"],
      };
    if (
      current.id === "675u" &&
      schema.title === "Erstattung einer nicht autorisierten Zahlung"
    )
      return {
        label:
          "Anwendbares Zahlungsdiensterecht und Belastung durch die in Anspruch genommene Bank sind unstreitig",
        keys: ["p0", "p1"],
      };
    return null;
  }
  function shortcutHtml() {
    const choice = shortcut();
    if (!choice) return "";
    const branches = choice.keys.map((k) => k.split(".")[0]);
    const used = Object.entries(state.answers).some(
      ([k, v]) => branches.includes(k.split(".")[0]) && v !== "unknown",
    );
    return used
      ? ""
      : '<button type="button" class="secondary" id="shortcut">Normalfall bestätigen · ' +
          esc(choice.label) +
          "</button>";
  }
  function companion() {
    if (scope !== "criminal") return "";
    const procedural = current.law === "StGB";
    const choices = procedural
      ? [
          ["152", "Anfangsverdacht"],
          ["170", "Entscheidung über die Anklage"],
          ["203", "Eröffnungsentscheidung"],
          ["261", "Beweiswürdigung"],
        ]
      : [
          ["263", "Betrug"],
          ["242", "Diebstahl"],
          ["223", "Körperverletzung"],
          ["303", "Sachbeschädigung"],
        ];
    return (
      '<label for="companion">' +
      (procedural
        ? "Verfahrensfrage im selben Fall"
        : "Möglicher Tatbestand im selben Fall") +
      '</label><select id="companion">' +
      option("", "Weiteren Prüfpfad wählen") +
      choices
        .map(([id, label]) =>
          option(
            id,
            label + " · " + M.citation(procedural ? "StPO" : "StGB", id),
          ),
        )
        .join("") +
      "</select>"
    );
  }
  function body() {
    const path =
      route.length > 1
        ? '<nav class="step-links" aria-label="Prüfpfad">' +
          route
            .slice(0, -1)
            .map(
              (r, i) =>
                '<a href="' +
                address(route.slice(0, i + 1)) +
                '">Zurück zu ' +
                esc(M.citation(r.law, r.id)) +
                "</a>",
            )
            .join(" · ") +
          "</nav>"
        : "";
    $("subject").innerHTML =
      path +
      '<header class="hero"><div class="eyebrow">' +
      esc(lawName) +
      "</div><h1>" +
      esc(shortTitle(norm)) +
      '</h1></header><label for="variant">Prüfungsgegenstand</label><select id="variant">' +
      variantOptions() +
      '</select><details class="click-card"><summary>Obersatz' +
      (schema.statutory ? " und Wortlaut" : "") +
      "</summary><p>" +
      esc(schema.obersatz) +
      "</p></details>";
    $("variant").value = current.v;
    $("checks").innerHTML =
      "<h2>Voraussetzungen</h2>" +
      shortcutHtml() +
      schema.checks.map((n, i) => row(n, "p" + i)).join("");
    $("checks").insertAdjacentHTML("beforeend", companion());
    renderCounter();
  }
  function canCounter() {
    if (scope !== "civil" || ["ZPO", "ArbGG"].includes(current.law))
      return false;
    return /anspruch|verlangen|fordern|ersatz|erstatt|herausgabe|forderung|zahlung|nacherfüllung|nachlieferung/i.test(
      schema.obersatz + " " + schema.title,
    );
  }
  function defenses() {
    return bgbDefenses.filter(
      (d) =>
        !d.scope ||
        (d.scope === "zahlung" &&
          current.law === "BGB" &&
          /^67[56]/.test(current.id)),
    );
  }
  function renderCounter() {
    if (!canCounter()) {
      $("counter").innerHTML = "";
      return;
    }
    const list = defenses();
    const selected = list.filter((d) => state.defenses.includes(d.id));
    $("counter").innerHTML =
      '<section class="click-card"><h2>Einwendungen und Einreden</h2><label for="counter-mode">Gegenrecht geltend gemacht?</label><select id="counter-mode">' +
      option("", "Unbekannt") +
      option("none", "Nein") +
      option("yes", "Ja") +
      "</select>" +
      (state.counter === "yes"
        ? '<fieldset class="click-legend"><legend>Gegenrechte auswählen</legend>' +
          list
            .map(
              (d) =>
                '<label><input type="checkbox" data-defense="' +
                esc(d.id) +
                '" ' +
                (state.defenses.includes(d.id) ? "checked" : "") +
                ">" +
                esc(d.title) +
                "</label>",
            )
            .join("") +
          "</fieldset>" +
          selected
            .map(
              (d) =>
                "<h3>" +
                esc(d.title) +
                "</h3>" +
                d.checks
                  .map((c, i) => row(c, "d" + d.id + "-" + i, "BGB"))
                  .join(""),
            )
            .join("")
        : "") +
      "</section>";
    $("counter-mode").value = state.counter;
  }
  function result() {
    const value = M.groupStatus(schema.checks, "p", state.answers);
    if (value === "no")
      return [
        "no",
        "Voraussetzung verneint",
        "Mindestens ein notwendiger Prüfpunkt ist nach Ihrer Auswahl nicht erfüllt.",
      ];
    if (value === "unknown")
      return [
        "unknown",
        "Ergebnis liegt noch nicht vor.",
        "Entscheidungserhebliche Merkmale sind offen.",
      ];
    if (value === "disputed")
      return [
        "disputed",
        "Entscheidungserheblicher Punkt streitig",
        "Ob die geprüfte Rechtsfolge greift, hängt von der Klärung des streitigen Merkmals ab.",
      ];
    if (
      canCounter() &&
      (!state.counter || (state.counter === "yes" && !state.defenses.length))
    )
      return [
        "unknown",
        "Ergebnis liegt noch nicht vor.",
        "Die Voraussetzungen sind bejaht. Die Gegenrechte sind noch offen.",
      ];
    if (canCounter() && state.counter === "yes") {
      const clauses = defenses()
        .filter((d) => state.defenses.includes(d.id))
        .map((d) => ({
          value: M.groupStatus(d.checks, "d" + d.id + "-", state.answers),
          d,
        }));
      if (clauses.some((c) => c.value === "unknown"))
        return [
          "unknown",
          "Ergebnis liegt noch nicht vor.",
          "Mindestens ein Gegenrecht ist offen.",
        ];
      if (clauses.some((c) => c.value === "disputed"))
        return [
          "disputed",
          "Gegenrecht streitig",
          "Die tatsächlichen Voraussetzungen des Gegenrechts sind zu klären.",
        ];
      const established = clauses.filter((c) => c.value === "yes");
      if (established.length)
        return [
          "defense",
          "Gegenrecht greift nach Auswahl",
          established.map((c) => c.d.conclusion).join(" "),
        ];
    }
    return [
      "yes",
      "Prüfpfad nach Auswahl bejaht",
      schema.statutory
        ? "Die ausgewählte Gesetzespassage ist nach Ihrer Einordnung einschlägig."
        : schema.conclusion,
    ];
  }
  function outcome() {
    const [tone, title, detail] = result();
    const counts = schema.checks.map((c, i) =>
      M.nodeStatus(c, "p" + i, state.answers),
    );
    const people = names().filter(Boolean).map(esc).join(" · ");
    $("outcome").innerHTML =
      '<div class="eyebrow">Prüfstand</div><h2>' +
      esc(lawName) +
      "</h2>" +
      (people ? "<p>" + people + "</p>" : "") +
      '<div class="click-result ' +
      tone +
      '"><strong>' +
      esc(title) +
      "</strong><p>" +
      esc(detail) +
      '</p></div><p class="muted">' +
      counts.filter((s) => s !== "unknown").length +
      " von " +
      counts.length +
      " Hauptmerkmalen bewertet</p>";
    if (!persisted)
      $("outcome").insertAdjacentHTML(
        "beforeend",
        "<p>Browser-Speicherung nicht verfügbar.</p>",
      );
  }
  function sources() {
    const url =
      norm.url ||
      "https://www.gesetze-im-internet.de/bgb/__" +
        encodeURIComponent(norm.id) +
        ".html";
    const stand = M.laws[current.law].stand;
    $("source").innerHTML =
      (norm.note
        ? '<details class="click-card" open><summary>Geltungshinweis</summary><p>' +
          esc(norm.note) +
          "</p></details>"
        : "") +
      '<details class="click-card"><summary>Gesetzestext und Quelle</summary><p class="law-text">' +
      esc(norm.text) +
      '</p><p class="muted">' +
      esc(Array.isArray(stand) ? stand.join(" ") : stand) +
      '</p><a href="' +
      esc(url) +
      '" rel="noreferrer" target="_blank">Amtliche Quelle öffnen</a></details>' +
      (current.law === "BGB" && !document.documentElement.dataset.offline
        ? '<a href="detail.html#' +
          encodeURIComponent(current.id) +
          '">BGB-Detailansicht mit Fallnotizen</a>'
        : "");
  }
  function caseList() {
    const list = bookmarks(),
      currentUrl = address(route);
    const roles =
      scope === "civil"
        ? ["Anspruchsgrundlage", "Ergänzende Norm", "Gegenrecht", "Verfahren"]
        : [
            "Tatbestand",
            "Ergänzende Norm",
            "Rechtfertigung / Schuld",
            "Verfahren",
          ];
    const count = (data.caseCounts ||= {})[scope] || 1;
    const caseOptions = Array.from({ length: count }, (_, i) =>
      option(i + 1, "Fall " + (i + 1)),
    ).join("");
    $("case-list").innerHTML =
      "<h3>Prüfkette im Fall</h3>" +
      list
        .map(
          (item) =>
            '<div class="step-links"><a href="' +
            esc(item.url) +
            '">' +
            esc(item.role) +
            " · " +
            esc(item.label) +
            '</a><button type="button" aria-label="Aus der Prüfkette entfernen" data-remove="' +
            esc(item.url) +
            '">×</button></div>',
        )
        .join("") +
      (list.some((item) => item.url === currentUrl)
        ? ""
        : '<label for="chain-role">Funktion dieser Norm</label><select id="chain-role">' +
          roles.map((r) => option(r, r)).join("") +
          '</select><button type="button" class="secondary" id="pin">Zur Prüfkette hinzufügen</button>') +
      '<details><summary>Fall wechseln</summary><label for="case-number">Gespeicherter Fall</label><select id="case-number">' +
      caseOptions +
      '</select><button type="button" class="secondary" id="new-case">Neuen Fall beginnen</button></details>';
    $("case-number").value = fileIndex();
    if ($("chain-role") && (current.law === "StPO" || current.law === "ZPO"))
      $("chain-role").value = "Verfahren";
  }
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.id === "case-number") {
      data.activeCases[scope] = Number(el.value);
      store();
      load();
    } else if (el.id === "goal") {
      goal = Number(el.value);
      activeBasis = -1;
      goalOptions();
      if (goal < 0) {
        $("library-picker").open = true;
        $("law").focus();
      } else $("basis").focus();
    } else if (el.id === "basis" && el.value !== "-1") {
      const [, law, id, title] = M.goals[scope][goal][1][Number(el.value)];
      const i = title
        ? models(law, id).findIndex((v) => v.title.startsWith(title))
        : -1;
      go([frame(law, id, i >= 0 ? i : undefined)]);
    } else if (el.id === "law") {
      selectCatalog(el.value);
      go([frame(el.value, $("norm").value)]);
    } else if (el.id === "section") {
      selectCatalog(current.law, el.value);
      go([frame(current.law, $("norm").value)]);
    } else if (el.id === "norm") {
      go([frame(current.law, el.value)]);
    } else if (el.id === "companion" && el.value) {
      go([...route, frame(current.law === "StGB" ? "StPO" : "StGB", el.value)]);
    } else if (el.id === "variant") {
      go([...route.slice(0, -1), { ...current, v: Number(el.value) }]);
    } else if (el.dataset.answer) {
      state.answers[el.dataset.answer] = el.value;
      store();
      outcome();
      if ($("shortcut") && !shortcutHtml()) $("shortcut").remove();
    } else if (el.id === "counter-mode") {
      state.counter = el.value;
      store();
      renderCounter();
      outcome();
    } else if (el.dataset.defense) {
      state.defenses = state.defenses.filter((id) => id !== el.dataset.defense);
      if (el.checked) state.defenses.push(el.dataset.defense);
      store();
      renderCounter();
      outcome();
    }
  });
  document.addEventListener("input", (e) => {
    if (["party-a", "party-b"].includes(e.target.id)) {
      names()[e.target.id === "party-a" ? 0 : 1] = e.target.value;
      store();
      outcome();
    }
  });
  document.addEventListener("click", (e) => {
    if (e.target.matches('input[data-answer][value="unknown"]')) {
      const details = e.target.closest(".click-row")?.querySelector(".help");
      if (details) details.open = true;
    }
    const el = e.target.closest("button");
    if (!el) return;
    if (el.id === "new-case") {
      const number = (data.caseCounts[scope] || 1) + 1;
      data.caseCounts[scope] = number;
      data.activeCases[scope] = number;
      store();
      load();
    } else if (el.id === "shortcut") {
      const choice = shortcut();
      if (choice && shortcutHtml()) {
        choice.keys.forEach((k) => (state.answers[k] = "yes"));
        store();
        body();
        outcome();
      }
    } else if (el.id === "pin") {
      bookmarks().push({
        url: address(route),
        role: $("chain-role").value,
        label: lawName + " · " + schema.title,
      });
      store();
      caseList();
    } else if (el.dataset.remove) {
      data.saved[slot()] = bookmarks().filter(
        (item) => item.url !== el.dataset.remove,
      );
      store();
      caseList();
    } else if (el.hasAttribute("data-speak") && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const spoken = new SpeechSynthesisUtterance(
        [...el.parentElement.querySelectorAll("p")]
          .map((p) => p.textContent)
          .join(" "),
      );
      spoken.lang = "de-DE";
      window.speechSynthesis.speak(spoken);
    }
  });
  window.addEventListener("hashchange", load);
  load();
})();
