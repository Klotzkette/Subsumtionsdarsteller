"use strict";
(() => {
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
  const books = [
    "Alle Bücher",
    "Allgemeiner Teil",
    "Recht der Schuldverhältnisse",
    "Sachenrecht",
    "Familienrecht",
    "Erbrecht",
  ];
  const norms = window.BGB_NORMS;
  const byId = new Map(norms.map((norm) => [norm.id, norm]));
  let cases = {};
  let stored = true;
  try {
    cases =
      JSON.parse(localStorage.getItem("subsumtion.fall.v1") || "{}") || {};
  } catch {
    stored = false;
  }
  let route = [],
    tab = "tree",
    matches = [],
    limit = 60;
  let expanded = new Set();
  const getNorm = () => byId.get(route.at(-1).id);
  const schemaCache = new Map();
  function variants(norm) {
    if (!schemaCache.has(norm.id)) {
      const curated = window.BGB_SCHEMAS[norm.id] || [];
      const parts = window.genericSchema(norm);
      const legacy = [
        ...curated,
        ...parts.filter(
          (v) => v.isWorksheet || !curated.some((c) => c.title === v.title),
        ),
      ];
      const extra = Object.values(window.BGB_BOOKS).flatMap(
        (book) => book[norm.id] || [],
      );
      const statutory = window.statutorySchemas(
        norm,
        parts.filter((v) => v.isWorksheet),
      );
      // Existing hash URLs and saved answers refer to the original numeric positions.
      const care = window.KLICK_PFADE?.BGB?.[norm.id] || [];
      schemaCache.set(norm.id, [...legacy, ...extra, ...statutory, ...care]);
    }
    return schemaCache.get(norm.id);
  }
  const getSchemas = () => variants(getNorm());
  const frame = () => route.at(-1);
  const schema = () => getSchemas()[frame().v] || getSchemas()[0];
  function usesClickTree() {
    const current = schema();
    const hasChoice = (node) => node.branches?.length || (node.all || node.any || []).some(hasChoice);
    return current.checks.some(hasChoice) || (
      current.ergaenzung && window.NORMALFAELLE_ZIVIL?.some((group) =>
        group.items.some((item) => item.id === frame().id && item.path === current.title))
    );
  }
  function clickTreeLink(label, extraQuery = "") {
    const href = "index.html#" + encodeURIComponent("BGB:" + frame().id) +
      "?fachpfad=" + encodeURIComponent(schema().title) + (extraQuery ? "&" + extraQuery : "");
    return '<a class="reference-link" aria-label="' + esc(label) + '" href="' + esc(href) + '">' + esc(label) + '</a>';
  }
  const caseKey = (path) =>
    path.map((r) => [r.id, r.v, r.from].join(":")).join("/");
  const emptyCase = () => ({ answers: {}, defenses: [], mode: "", custom: [] });
  const state = () => {
    const key = caseKey(route);
    return (cases[key] ||= emptyCase());
  };
  function save() {
    try {
      localStorage.setItem("subsumtion.fall.v1", JSON.stringify(cases));
      stored = true;
    } catch {
      stored = false;
    }
  }
  function href(path) {
    return (
      "#" +
      path.map((r) => r.id + "~" + r.v + (r.from ? "~" + r.from : "")).join("/")
    );
  }
  function navigate(path) {
    location.hash = href(path);
  }
  function defaultVariant(id) {
    const norm = byId.get(id);
    if (!norm) return 0;
    const entries = variants(norm);
    if (id === "307") {
      const overall = entries.findIndex((v) =>
        v.title.startsWith("Gesamtprüfung"),
      );
      if (overall >= 0) return overall;
    }
    return Math.max(
      0,
      entries.findIndex((v) => !v.isWorksheet),
    );
  }
  function topPath(id) {
    return [{ id, v: defaultVariant(id), from: "" }];
  }
  function readRoute() {
    if (window.Relationsdialog?.isOpen()) window.Relationsdialog.close();
    if (["#bibliothek", "#pruefung"].includes(location.hash)) {
      const target = location.hash.slice(1);
      if (!route.length) route = topPath("433");
      history.replaceState(null, "", href(route));
      render();
      $(target).scrollIntoView();
      (target === "bibliothek" ? $("search") : $("pruefung")).focus();
      return;
    }
    const previous = route;
    const [fragment, query] = location.hash.slice(1).split("?");
    const requestedPath = new URLSearchParams(query).get("fachpfad");
    const next = fragment
      .split("/")
      .map((piece) => {
        const [id, v, from] = piece.split("~");
        return {
          id,
          v: v == null ? defaultVariant(id) : Number(v) || 0,
          from: /^[a-zA-Z0-9.-]+$/.test(from || "") ? from : "",
        };
      });
    route = next.every((r) => byId.has(r.id)) ? next : topPath("433");
    if (requestedPath && next.every(r => byId.has(r.id))) {
      const index = getSchemas().findIndex(path => path.title === requestedPath);
      if (index !== -1) frame().v = index;
      history.replaceState(null, "", href(route));
    }
    if (!getSchemas()[frame().v]) frame().v = 0;
    expanded = new Set();
    if (
      previous.length > route.length &&
      href(previous.slice(0, route.length)) === href(route)
    ) {
      const parentKey = previous[route.length].from;
      let path = "";
      for (const segment of parentKey.split(".").filter(Boolean)) {
        path += (path ? "." : "") + segment;
        expanded.add(path);
      }
    }
    tab = "tree";
    render();
    if (window.matchMedia("(max-width: 900px)").matches && location.hash)
      $("pruefung").scrollIntoView();
  }
  const topics = {
    "schuld-at": [
      "Schuldrecht · Allgemeiner Teil",
      (n) => n.book === "2" && parseInt(n.id) < 433,
    ],
    "schuld-bt": [
      "Schuldrecht · Besonderer Teil",
      (n) => n.book === "2" && parseInt(n.id) >= 433,
    ],
    agb: [
      "AGB-Recht · §§ 305–310",
      (n) => parseInt(n.id) >= 305 && parseInt(n.id) <= 310,
    ],
    zahlung: [
      "Zahlungsdiensterecht · §§ 675c–676c",
      (n) => /^675[c-z]$|^676[a-c]?$/.test(n.id),
    ],
  };
  function englishHeading(norm) {
    return window.ENGLISH_WORKING_STATUTES?.BGB?.[norm.id]?.title || window.SPRACHE_EN?.[norm.title] || "";
  }
  function filterNorms() {
    const query = $("search")
      .value.trim()
      .toLocaleLowerCase("de")
      .replace(/^(?:§+|section\s+)\s*/i, "")
      .replace(/\s+bgb$/, "");
    const chosen = $("book").value;
    matches = norms.filter(
      (n) =>
        (!chosen || n.book === chosen || topics[chosen]?.[1](n)) &&
        (!query ||
          (/^\d+[a-z]*$/.test(query)
            ? n.id.startsWith(query)
            : [n.id, n.title, n.text, englishHeading(n), window.ENGLISH_WORKING_STATUTES?.BGB?.[n.id]?.text]
                .some(value => value && value.toLocaleLowerCase("de").includes(query)))),
    );
    if (query) matches.sort((a, b) => rank(b) - rank(a));
    function rank(n) {
      return (
        Number(n.id === query) * 3 +
        Number([n.title, englishHeading(n)].some(title => title.toLocaleLowerCase("de").includes(query)))
      );
    }
    limit = 60;
    showList();
  }
  function showList() {
    const selected = getNorm();
    const searching = $("search").value || $("book").value;
    const start = searching ? 0 : Math.max(0, matches.indexOf(selected) - 2);
    const list = matches.slice(start, start + limit);
    $("list-count").textContent = searching
      ? matches.length.toLocaleString("de") + " Treffer"
      : "Im Umfeld von § " + selected.id;
    $("norm-list").innerHTML =
      list
        .map(
          (n) =>
            '<a class="norm-row ' +
            (n.id === selected.id ? "active" : "") +
            '" ' +
            (n.id === selected.id ? 'aria-current="page"' : "") +
            ' href="' +
            href(topPath(n.id)) +
            '"><strong>§ ' +
            esc(n.id) +
            "</strong><span>" +
            esc(n.title) +
            "</span></a>",
        )
        .join("") +
      (!list.length
        ? '<p class="muted">Keine passende Norm gefunden.</p>'
        : "") +
      (start + limit < matches.length
        ? '<button class="secondary" data-action="more">Weitere Normen laden</button>'
        : "");
    if (!searching && start > 0)
      $("norm-list").insertAdjacentHTML(
        "afterbegin",
        '<button class="library-start" data-action="first">Zum Buchanfang</button>',
      );
  }
  function ans(key) {
    return state().answers[key] || {};
  }
  function status(check, key) {
    if (check.any)
      return combine(
        check.any.map((c, i) => status(c, key + "." + i)),
        true,
      );
    if (check.all)
      return combine(
        check.all.map((c, i) => status(c, key + "." + i)),
        false,
      );
    const a = ans(key);
    return a.fact?.trim() && ["yes", "no"].includes(a.vote) ? a.vote : "open";
  }
  function combine(vals, any = false) {
    if (!vals.length) return "open";
    if (vals.includes(any ? "yes" : "no")) return any ? "yes" : "no";
    return vals.includes("open") ? "open" : any ? "no" : "yes";
  }
  function checks(currentSchema = schema(), record = state()) {
    return [
      ...currentSchema.checks,
      ...record.custom.map((group) =>
        group.length === 1
          ? {
              label: group[0],
              question: "Welche Tatsachen tragen Ihre Bewertung?",
            }
          : {
              label: "Alternative Voraussetzungen",
              any: group.map((label) => ({
                label,
                question: "Welche Tatsachen tragen diese Alternative?",
              })),
            },
      ),
    ];
  }
  const groupStatus = (list, prefix) =>
    combine(list.map((c, i) => status(c, prefix + i)));
  const applicableDefs = (norm = getNorm(), record = state(), model = schema()) => [
    ...window.gegenrechteFuer("BGB", norm.id, model),
    ...(record.ownDefenses || []),
  ];
  const selectedDefs = () =>
    applicableDefs().filter((d) => state().defenses.includes(d.id));
  const withDefs = () => ["defenses", "both"].includes(state().mode);
  function effectiveDispute(check, key) {
    if (status(check, key) !== "yes") return false;
    const nested = check.any || check.all;
    if (!nested) return !!ans(key).opponent?.trim();
    const positives = nested
      .map((c, i) => [c, key + "." + i])
      .filter(([c, k]) => status(c, k) === "yes");
    return check.any
      ? positives.every(([c, k]) => effectiveDispute(c, k))
      : positives.some(([c, k]) => effectiveDispute(c, k));
  }
  const opt = (value, label, selected) =>
    '<option value="' +
    esc(value) +
    '" ' +
    (value === selected ? "selected" : "") +
    ">" +
    esc(label) +
    "</option>";
  function missingDetailCheck(list, prefix) {
    for (const [i, check] of list.entries()) {
      const key = prefix + i;
      if (status(check, key) !== "open") continue;
      const group = check.all || check.any;
      if (group?.length) return missingDetailCheck(group, key + ".");
      const field = ans(key).fact?.trim() ? "vote" : "fact";
      return { key, field, label: check.label };
    }
    return { selector: "#add-form input", label: "Prüfmerkmal ergänzen" };
  }
  function result() {
    const list = checks(),
      s = state(),
      primary = groupStatus(list, "p"),
      defs = selectedDefs();
    if (primary === "open")
      return [
        "offen",
        "Ergebnis liegt noch nicht vor.",
        "Für die Hauptprüfung fehlen entscheidungserhebliche Angaben.",
        missingDetailCheck(list, "p"),
      ];
    if (primary === "no")
      return [
        "verneint",
        "Voraussetzungen nicht schlüssig dargelegt.",
        "Mindestens ein notwendiges Merkmal ist nach Ihrer Bewertung des Vortrags verneint.",
      ];
    if (!s.mode || (withDefs() && !defs.length))
      return [
        "offen",
        "Ergebnis liegt noch nicht vor.",
        "Der Ausgangsvortrag trägt die geprüfte Rechtsfolge. Die Erheblichkeitsprüfung ist noch offen.",
        s.mode ? { selector: "#counter-panel [data-defense],#def-form [name=title]", label: "Gegenrecht auswählen" }
          : { selector: "#mode", label: "Antwort der Gegenseite" },
      ];
    const unmapped = withDefs() && s.defenses.find(id => !defs.some(d => d.id === id));
    if (unmapped)
      return [
        "offen",
        "Ergebnis liegt noch nicht vor.",
        "Die Zuordnung eines früher ausgewählten Gegenrechts zu diesem Anspruch ist offen.",
        { selector: "#counter-panel [data-defense=\"" + CSS.escape(unmapped) + "\"]", label: "Zuordnung des Gegenrechts prüfen" },
      ];
    const ds = withDefs()
      ? defs.map((d) => groupStatus(d.checks, "d" + d.id + "-"))
      : [];
    if (ds.includes("open"))
      return [
        "offen",
        "Ergebnis liegt noch nicht vor.",
        "Mindestens eine ausgewählte Gegenprüfung ist offen.",
        missingDetailCheck(defs[ds.indexOf("open")].checks, "d" + defs[ds.indexOf("open")].id + "-"),
      ];
    const established = defs.filter((_, i) => ds[i] === "yes");
    if (established.length)
      return [
        "erheblich",
        "Gegenvortrag ist erheblich.",
        established.map((d) => d.conclusion).join(" ") +
          " Maßgeblich ist hier der als wahr unterstellte Gegenvortrag.",
      ];
    if (["denial", "both"].includes(s.mode)) {
      if (!list.some((c, i) => hasOpponent(c, "p" + i)))
        return [
          "offen",
          "Ergebnis liegt noch nicht vor.",
          "Erfassen Sie das Bestreiten beim betroffenen Merkmal im Feld Gegenvortrag.",
          { selector: ".tree [data-toggle]", label: "Bestrittenes Merkmal auswählen" },
        ];
      if (list.some((c, i) => effectiveDispute(c, "p" + i)))
        return [
          "streitig",
          "Entscheidungserheblicher Vortrag ist streitig.",
          "Der Ausgangsvortrag ist schlüssig. Die bestrittenen Tatsachen bedürfen der Klärung.",
        ];
    }
    if (schema().isWorksheet && !s.legalEffect?.trim())
      return [
        "offen",
        "Ergebnis liegt noch nicht vor.",
        "Formulieren Sie die konkret geprüfte Rechtsfolge im Feld unter dem Obersatz.",
        { selector: "#legal-effect", label: "Rechtsfolge eintragen" },
      ];
    return [
      "bejaht",
      "Prüfung nach Vortrag bejaht.",
      schema().isWorksheet ? s.legalEffect.trim() : schema().conclusion,
    ];
  }
  function hasOpponent(c, k) {
    const sub = c.any || c.all;
    return sub
      ? sub.some((n, i) => hasOpponent(n, k + "." + i))
      : !!ans(k).opponent?.trim();
  }
  function renderContext() {
    window.Nebenweg?.detail();
    if (usesClickTree()) {
      $("context").innerHTML = '<h2>Prüfstand</h2><section class="panel"><p>Die Klickprüfung zeigt das Ergebnis des gewählten Fachpfads aus Ihren Angaben.</p>' +
        clickTreeLink("Zum Fachpfad") + "</section>";
      return;
    }
    const list = checks(),
      done = list.filter((c, i) => status(c, "p" + i) !== "open").length;
    const [tone, title, description] = result();
    const narrativeOpen = $("context").querySelector("details")?.open;
    $("context").innerHTML =
      '<div class="eyebrow">Fallprüfung</div><h2>Prüfstand</h2><div class="panel progress-panel"><div class="eyebrow">Hauptmerkmale</div><div class="progress-number">' +
      done +
      " <small>/ " +
      list.length +
      '</small></div><progress value="' +
      done +
      '" max="' +
      Math.max(list.length, 1) +
      '" aria-label="Bewertete Hauptmerkmale"></progress><p class="muted">Merkmale bewertet</p></div><section class="result ' +
      tone +
      '" aria-live="polite"><span class="chip">' +
      esc(tone) +
      "</span><h3>" +
      esc(title) +
      "</h3><p>" +
      esc(description) +
      "</p></section>" +
      narrative() +
      '<section class="reference"><div class="eyebrow">Prüfpfad</div>' +
      route
        .map(
          (r, i) =>
            '<a href="' +
            href(route.slice(0, i + 1)) +
            '">§ ' +
            esc(r.id) +
            " <span>" +
            esc(byId.get(r.id).title) +
            "</span></a>",
        )
        .join("") +
      '</section><p class="muted storage">' +
      (stored
        ? "Fallangaben werden in diesem Browser gespeichert."
        : "Browserspeicher nicht verfügbar. Angaben gelten für diese Sitzung.") +
      "</p>";
    if (frame().from && route.length > 1 && tone !== "offen")
      $("context")
        .querySelector(".result")
        .insertAdjacentHTML(
          "beforeend",
          '<button data-action="transfer" class="secondary">Ergebnis im Ausgangsmerkmal vermerken</button>',
        );
    const summary = $("context").querySelector("details");
    if (summary && narrativeOpen) summary.open = true;
  }
  function narrative() {
    const sections = [];
    function visit(c, k) {
      const sub = c.any || c.all;
      if (sub) {
        sub.forEach((child, i) => visit(child, k + "." + i));
        return;
      }
      const a = ans(k);
      if (!a.fact?.trim() && !a.opponent?.trim()) return;
      const assessment = {
        yes: "Das Merkmal wird bejaht.",
        no: "Das Merkmal wird verneint.",
        open: "Die Bewertung ist offen.",
      }[status(c, k)];
      sections.push(
        "<p><strong>" +
          esc(c.label) +
          "</strong></p><p>" +
          esc(a.fact || "Ausgangsvortrag offen.") +
          " " +
          assessment +
          "</p>" +
          (a.opponent?.trim()
            ? "<p>Gegenvortrag: " + esc(a.opponent) + "</p>"
            : ""),
      );
    }
    checks().forEach((c, i) => visit(c, "p" + i));
    if (withDefs())
      selectedDefs().forEach((d) =>
        d.checks.forEach((c, i) => visit(c, "d" + d.id + "-" + i)),
      );
    return sections.length
      ? '<details class="panel"><summary>Subsumtion lesen</summary>' +
          sections.join("") +
          "</details>"
      : "";
  }
  function node(c, k, i, nested = false) {
    const a = ans(k),
      st = status(c, k),
      group = c.any || c.all,
      opened = expanded.has(k);
    const ref = String(c.ref || c.refs?.[0] || "").replace(/^§\s*/, "");
    const link =
      byId.has(ref) &&
      (ref !== getNorm().id ||
        (c.refVariant != null && c.refVariant !== frame().v))
        ? '<a class="reference-link" href="' +
          href([
            ...route,
            { id: ref, v: c.refVariant ?? defaultVariant(ref), from: k },
          ]) +
          '">§ ' +
          esc(ref) +
          " vertiefen</a>"
        : "";
    return (
      '<section class="node ' +
      st +
      (opened ? " expanded" : "") +
      '"><button class="node-head" aria-expanded="' +
      opened +
      '" data-toggle="' +
      k +
      '"><span class="node-index">' +
      (nested ? "•" : String(i + 1).padStart(2, "0")) +
      '</span><span class="node-label">' +
      esc(c.label) +
      '</span><span class="node-state">' +
      { yes: "Bejaht", no: "Verneint", open: "Offen" }[st] +
      '</span><span class="chevron" aria-hidden="true">' +
      (opened ? "−" : "+") +
      "</span></button>" +
      (opened
        ? '<div class="node-body"><p>' +
          esc(
            c.question ||
              (c.any
                ? "Eine Alternative genügt."
                : "Alle Voraussetzungen müssen vorliegen."),
          ) +
          "</p>" +
          link +
          (c.refs || [])
            .filter((id) => id !== ref && byId.has(id))
            .map(
              (id) =>
                '<a class="reference-link" href="' +
                href([...route, { id, v: defaultVariant(id), from: k }]) +
                '">§ ' +
                esc(id) +
                " vertiefen</a>",
            )
            .join(" ") +
          (group
            ? '<div class="branches">' +
              group
                .map((item, j) => node(item, k + "." + j, j, true))
                .join("") +
              "</div>"
            : "<label>" +
              (k.startsWith("d")
                ? "Vortrag zum Gegenrecht"
                : "Sachverhalt / Ausgangsvortrag") +
              '<textarea rows="2" data-key="' +
              k +
              '" data-field="fact" placeholder="Welche konkreten Tatsachen liegen vor?">' +
              esc(a.fact) +
              "</textarea></label>" +
              (!k.startsWith("d")
                ? '<label>Gegenvortrag zum Merkmal<textarea rows="2" data-key="' +
                  k +
                  '" data-field="opponent" placeholder="Was wird konkret bestritten?">' +
                  esc(a.opponent) +
                  "</textarea></label>"
                : "") +
              "<label>Bewertung des " +
              (k.startsWith("d") ? "Gegenvortrags" : "Ausgangsvortrags") +
              '<select data-key="' +
              k +
              '" data-field="vote">' +
              opt("", "Offen", a.vote) +
              opt("yes", "Merkmal bejaht", a.vote) +
              opt("no", "Merkmal verneint", a.vote) +
              '</select></label><small class="muted">Für eine Bewertung sind Sachverhaltsangaben erforderlich.</small>') +
          "</div>"
        : "") +
      "</section>"
    );
  }
  function renderHead() {
    const n = getNorm();
    $("heading").innerHTML =
      '<div class="breadcrumbs">' +
      (route.length > 1
        ? '<a href="' +
          href(route.slice(0, -1)) +
          '">Zurück zur Ausgangsprüfung (§ ' +
          esc(route.at(-2).id) +
          ")</a>"
        : "BGB <span>/</span> Buch " +
          esc(n.book) +
          " <span>/</span> " +
          esc(books[n.book])) +
      '</div><header class="hero"><div class="eyebrow">§ ' +
      esc(n.id) +
      " BGB</div><h1>" +
      esc(n.title) +
      '</h1><div class="meta">' +
      esc(books[n.book]) +
      '</div><div class="hero-art" aria-hidden="true"></div></header><div class="toolbar segmented" aria-label="Ansicht"><button data-tab="tree" aria-pressed="' +
      (tab === "tree") +
      '">' + (usesClickTree() ? "Normnotizen" : "Prüfformular") + '</button><button data-tab="law" aria-pressed="' +
      (tab === "law") +
      '">Gesetzestext</button>' +
      (usesClickTree() ? clickTreeLink("Als Relation anzeigen", "relation=1") :
        '<button type="button" data-action="relation" aria-haspopup="dialog">Als Relation anzeigen</button>') +
      clickTreeLink("Andere Norm anknüpfen", "weitereNorm=1") + '</div>';
  }
  // The graph uses the same path keys as the editable BGB detail view.
  function openWorkflowField(key, field = "fact") {
    tab = "tree";
    let path = "";
    for (const part of key.split(".")) {
      path += (path ? "." : "") + part;
      expanded.add(path);
    }
    renderHead();
    renderBody();
    const target = document.querySelector('[data-key="' + CSS.escape(key) + '"][data-field="' + CSS.escape(field) + '"]')
      || document.querySelector('[data-toggle="' + CSS.escape(key) + '"]');
    target?.focus();
    target?.scrollIntoView({ block: "center" });
  }
  window.DetailWorkflow = {
    snapshot() {
      const current = frame();
      if (!current) return null;
      return {
        citation: "§ " + current.id + " BGB",
        schema: schema(), checks: checks(), status, result: usesClickTree() ? null : result(),
        delegated: usesClickTree(), defenses: withDefs() ? selectedDefs() : [],
        route: route.map((entry, i) => ({
          label: "§ " + entry.id + " BGB · " + variants(byId.get(entry.id))[entry.v].title,
          go: () => navigate(route.slice(0, i + 1)),
        })),
      };
    },
    openField: openWorkflowField,
    openCounter() {
      tab = "tree";
      renderHead();
      renderBody();
      $("mode")?.focus();
      $("counter-panel")?.scrollIntoView({ block: "center" });
    },
    openCase() {
      const anchor = document.createElement("a");
      anchor.href = "index.html#" + encodeURIComponent("BGB:" + frame().id) +
        "?fachpfad=" + encodeURIComponent(schema().title);
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
    },
  };
  function openRelation(trigger) {
    const frames = route.map((entry, index) => {
      const path = route.slice(0, index + 1);
      const record = cases[caseKey(path)] || emptyCase();
      const norm = byId.get(entry.id);
      const currentSchema = variants(norm)[entry.v] || variants(norm)[0];
      return {
        ...entry,
        href: href(path),
        record,
        schema: { ...currentSchema, checks: checks(currentSchema, record) },
        defenses: applicableDefs(norm, record, currentSchema),
      };
    });
    function normHref(law, id, from, variant) {
      if (law !== "BGB" || !byId.has(id))
        return "index.html#" + encodeURIComponent(law + ":" + id);
      const v = variant ?? defaultVariant(id);
      return href(id === frame().id && v === frame().v ? route : [...route, { id, v, from }]);
    }
    window.DetailRelation.open({
      trigger, frames, save, normHref,
      quickForm: $("quick-form"),
      refreshCounter() {
        const panel = $("counter-panel");
        if (panel) {
          const custom = $("def-form")?.parentElement;
          panel.innerHTML = counterPanel(state(), selectedDefs());
          if (custom && $("def-form"))
            $("def-form").parentElement.replaceWith(custom);
        }
        renderContext();
      },
      openNorm(law, id, from, variant) {
        // The target takes the place of the dialog's own history entry, if there is one.
        const own = window.Relationsdialog.takeEntry();
        window.Relationsdialog.close();
        const target = normHref(law, id, from, variant);
        if (target.startsWith("#")) {
          if (own) location.replace(target);
          else location.hash = target;
          return;
        }
        const link = document.createElement("a");
        link.href = target;
        document.body.append(link);
        link.click();
        link.remove();
      },
    });
  }
  function variantGroups() {
    const entries = getSchemas().map((v, i) => ({ v, i }));
    return [
      ["Fachliche Prüfpfade", (e) => !e.v.isWorksheet && !e.v.statutory],
      ["Prüfung einzelner Gesetzespassagen", (e) => e.v.statutory],
      ["Eigene Absatzprüfung", (e) => e.v.isWorksheet],
    ]
      .map(([name, include]) => {
        const items = entries.filter(include);
        return items.length
          ? '<optgroup label="' +
              name +
              '">' +
              items.map(({ v, i }) => opt(i, v.title, frame().v)).join("") +
              "</optgroup>"
          : "";
      })
      .join("");
  }
  function renderBody() {
    const n = getNorm(),
      s = state(),
      sc = schema(),
      list = checks(),
      defs = selectedDefs();
    if (tab === "law") {
      $("content").innerHTML =
        '<section class="panel law"><div class="eyebrow">Gesetzestext</div><h2>§ ' +
        esc(n.id) +
        ' BGB</h2><p class="muted">' +
        esc(n.path) +
        '</p>' + window.Gesetzessprache.render("BGB", n.id, n.text) +
        '<a class="reference-link" href="https://www.gesetze-im-internet.de/bgb/__' +
        esc(n.id) +
        '.html" target="_blank" rel="noreferrer">Amtliche Fassung öffnen</a></section>';
      return;
    }
    const variantPicker = '<div class="scope"><label for="variant">Prüfungsgegenstand</label><select id="variant">' +
      variantGroups() + '</select></div>';
    if (usesClickTree()) {
      $("content").innerHTML = variantPicker +
        '<section class="panel obersatz"><div class="eyebrow">Obersatz</div><p>' + esc(sc.obersatz) +
        "</p>" + clickTreeLink("Fachpfad in der Klickprüfung öffnen") + '</section>' +
        '<section class="panel"><label for="fachpfad-notiz">Eigene Normnotiz zu diesem Fachpfad</label>' +
        '<textarea id="fachpfad-notiz" rows="4">' + esc(s.pathNote) + '</textarea></section>';
      return;
    }
    $("content").innerHTML = variantPicker +
      '<section class="panel obersatz"><div class="eyebrow">Obersatz</div><p>' +
      esc(sc.obersatz) +
      "</p></section>" +
      window.normalfallForm(list, s.answers, esc, n.id, sc) +
      (sc.statutory
        ? '<details class="panel"><summary>Vollständiger Regelungszusammenhang · § ' +
          esc(n.id) +
          ' BGB</summary>' +
          window.Gesetzessprache.render("BGB", n.id, n.text) + "</details>"
        : "") +
      (sc.isWorksheet
        ? '<section class="panel"><label>Geprüfte Rechtsfolge im konkreten Fall<textarea id="legal-effect" rows="2" placeholder="Welche Rechtsfolge soll für wen eintreten?">' +
          esc(s.legalEffect) +
          "</textarea></label><details open><summary>Wortlaut für die eigene Prüfung · " +
          esc(sc.sourceLabel) +
          '</summary>' + window.Gesetzessprache.render("BGB", n.id, sc.sourceText, {
            quote: true, excerpt: sc.sourceText !== n.text,
          }) + '<button class="secondary" data-action="quote">Markierten Wortlaut als Merkmal übernehmen</button><small class="muted" id="quote-hint" role="status"></small></details></section>'
        : "") +
      '<div class="section-title"><div class="eyebrow">Schlüssigkeitsprüfung</div><h2>Subsumtionsbaum</h2></div><div class="tree">' +
      list.map((c, i) => node(c, "p" + i, i)).join("") +
      "</div>" +
      '<details class="add-check"><summary>Eigenes Tatbestandsmerkmal ergänzen</summary><form id="add-form"><label>Merkmal oder alternative Voraussetzungen <input name="labels" required placeholder="Alternativen mit | trennen"></label><button class="secondary">Hinzufügen</button></form></details>' +
      '<div id="counter-panel">' + counterPanel(s, defs) + '</div>';
  }
  function counterPanel(s, defs) {
    const offered = applicableDefs();
    const earlier = s.defenses.filter((id) => !offered.some((d) => d.id === id));
    return '<div class="section-title"><div class="eyebrow">Erheblichkeitsprüfung</div><h2>Gegenvortrag</h2></div><section class="panel"><label for="mode">Wie tritt die Gegenseite dem Vortrag entgegen?</label><select id="mode">' +
      [
        ["", "Prüfung offen"],
        ["none", "Kein erheblicher Gegenvortrag vorgebracht"],
        ["denial", "Bestreiten von Tatsachen"],
        ["defenses", "Einwendungen oder Einreden"],
        ["both", "Bestreiten und Gegenrechte"],
      ]
        .map(([v, l]) => opt(v, l, s.mode))
        .join("") +
      "</select>" +
      (["both", "denial"].includes(s.mode)
        ? "<p>Erfassen Sie konkret bestrittene Tatsachen am jeweiligen Merkmal des Subsumtionsbaums.</p>"
        : "") +
      (withDefs()
        ? "<fieldset><legend>Geltend gemachte Gegenrechte</legend>" +
          offered
            .map(
              (d) =>
                '<label class="defense-choice"><input type="checkbox" data-defense="' +
                esc(d.id) +
                '" ' +
                (s.defenses.includes(d.id) ? "checked" : "") +
                ">" +
                esc(d.title) +
                "</label>",
            )
            .join("") +
          earlier.map((id) => {
            const saved = window.BGB_DEFENSES.find((d) => d.id === id);
            return '<label class="defense-choice"><input type="checkbox" checked data-defense="' +
              esc(id) + '">Frühere Zuordnung · ' + esc(saved?.title || id) +
              ' · Zuordnung zum Anspruch offen</label>';
          }).join("") +
          '</fieldset><details><summary>Weiteres Gegenrecht ergänzen</summary><form id="def-form"><label>Bezeichnung mit Rechtsgrundlage<input name="title" required></label><label>Welche Voraussetzungen müssen vorliegen? <textarea name="conditions" required placeholder="Ein Merkmal pro Zeile"></textarea></label><label>Rechtsfolge für den geltend gemachten Anspruch<textarea name="effect" required></textarea></label><button class="secondary">Gegenprüfung anlegen</button></form></details>'
        : "") +
      "</section>" +
      (withDefs()
        ? defs
            .map(
              (d) =>
                '<section class="defense"><h3>' +
                esc(d.title) +
                "</h3><p>" +
                esc(d.obersatz) +
                '</p><div class="tree">' +
                d.checks
                  .map((c, i) => node(c, "d" + d.id + "-" + i, i))
                  .join("") +
                "</div></section>",
            )
            .join("")
        : "");
  }
  function render() {
    document.title = "§ " + getNorm().id + " BGB · Subsumtionsdarsteller";
    filterNorms();
    renderHead();
    renderBody();
    renderContext();
  }
  $("entry").addEventListener("change", (e) => {
    if (!e.target.value) return;
    $("search").value = "";
    $("book").value = "";
    navigate(topPath(e.target.value));
    e.target.value = "";
  });
  $("book").innerHTML =
    books
      .map((b, i) => opt(i || "", i ? "Buch " + i + " · " + b : b, ""))
      .join("") +
    '<optgroup label="Rechtsgebiete">' +
    Object.entries(topics)
      .map(([key, [label]]) => opt(key, label, ""))
      .join("") +
    "</optgroup>";
  $("search").addEventListener("input", filterNorms);
  $("book").addEventListener("change", filterNorms);
  document.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.dataset.action === "relation") {
      openRelation(button);
      return;
    }
    if (button.dataset.tab) {
      tab = button.dataset.tab;
      renderHead();
      renderBody();
    }
    if (button.dataset.toggle) {
      const k = button.dataset.toggle;
      expanded.has(k) ? expanded.delete(k) : expanded.add(k);
      renderBody();
      document
        .querySelector('[data-toggle="' + k + '"]')
        ?.focus({ preventScroll: true });
    }
    if (button.dataset.action === "transfer") {
      const parent = route.slice(0, -1),
        start = cases[caseKey(parent)],
        k = frame().from;
      if (!start || !k || result()[0] === "offen") return;
      const a = (start.answers[k] ||= {});
      const report =
        "Unterprüfung § " +
        getNorm().id +
        " BGB (" +
        schema().title +
        "): " +
        result()[1] +
        " " +
        result()[2];
      if (!a.fact?.includes(report))
        a.fact = [a.fact, report].filter(Boolean).join("\n");
      save();
      navigate(parent);
      return;
    }
    if (button.dataset.action === "quote") {
      const selection = window.getSelection(),
        passage = $("source-passage");
      if (
        !selection?.toString().trim() ||
        !passage.contains(selection.anchorNode) ||
        !passage.contains(selection.focusNode)
      ) {
        $("quote-hint").textContent =
          " Markieren Sie zuerst ein Tatbestandsmerkmal im Normtext.";
        return;
      }
      state().custom.push([selection.toString().trim()]);
      save();
      renderBody();
      renderContext();
    }
    if (button.dataset.action === "more") {
      limit += 60;
      showList();
    }
    if (button.dataset.action === "first") {
      $("book").value = getNorm().book;
      filterNorms();
      $("norm-list").scrollTop = 0;
    }
  });
  function updateAnswer(el) {
    const k = el.dataset.key;
    if (!k) return;
    const s = state();
    (s.answers[k] ||= {})[el.dataset.field] = el.value;
    save();
    renderContext();
    for (const btn of document.querySelectorAll("[data-toggle]")) {
      const key = btn.dataset.toggle;
      if (k !== key && !k.startsWith(key + ".")) continue;
      const base = key.startsWith("p")
        ? checks()
        : applicableDefs().find((d) => key.startsWith("d" + d.id + "-")).checks;
      const ids = key
        .replace(/^(p|d[^-]+-)/, "")
        .split(".")
        .map(Number);
      let check = base[ids.shift()];
      for (const idx of ids) check = (check.any || check.all)[idx];
      const st = status(check, key);
      btn.querySelector(".node-state").textContent = {
        yes: "Bejaht",
        no: "Verneint",
        open: "Offen",
      }[st];
      btn.parentElement.classList.remove("yes", "no", "open");
      btn.parentElement.classList.add(st);
    }
  }
  document.addEventListener("input", (e) => {
    if (e.target.id === "fachpfad-notiz") {
      state().pathNote = e.target.value;
      save();
      return;
    }
    if (e.target.matches("#content textarea[data-key][data-field]")) updateAnswer(e.target);
    if (e.target.id === "legal-effect") {
      state().legalEffect = e.target.value;
      save();
      renderContext();
    }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.name === "payment-response") {
      const disputed = el.value === "denial";
      const label = $("payment-objection");
      const field = label.querySelector("textarea");
      label.hidden = !disputed;
      field.disabled = !disputed;
      field.required = disputed;
      return;
    }
    if (el.id === "variant") {
      navigate([...route.slice(0, -1), { ...frame(), v: Number(el.value) }]);
      return;
    }
    if (el.matches("#content [data-key][data-field]")) {
      updateAnswer(el);
      return;
    }
    if (el.id === "mode") {
      state().mode = el.value;
      delete state().relationCounterOpen;
    } else if (el.dataset.defense) {
      const id = el.dataset.defense;
      state().defenses = el.checked
        ? [...state().defenses, id]
        : state().defenses.filter((d) => d !== id);
    } else return;
    save();
    renderBody();
    renderContext();
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "quick-form") {
      e.preventDefault();
      const values = new FormData(e.target),
        answer = state();
      if (values.get("sale-confirmed"))
        values.set(
          "q-p0",
          "Die Parteien haben den Kaufvertrag durch wirksames Angebot und wirksame Annahme geschlossen. Der erforderliche Zugang der Erklärungen ist unstreitig.",
        );
      if (values.get("remedy") === "repair")
        values.set(
          "q-p2.0",
          "Der Käufer verlangt vom Verkäufer die Beseitigung des Mangels.",
        );
      if (values.get("remedy") === "replace")
        values.set(
          "q-p2.1",
          "Der Käufer verlangt vom Verkäufer die Lieferung einer mangelfreien Sache.",
        );
      const paymentResponse = values.get("payment-response");
      if (paymentResponse === "none") values.set("undisputed", "on");
      const objection = values.get("payment-objection")?.trim();
      if (paymentResponse === "denial" && !objection) {
        const field = e.target.elements.namedItem("payment-objection");
        field.value = "";
        field.reportValidity();
        return;
      }
      const focus = values.get("focus");
      for (const [name, value] of values.entries()) {
        if (!/^q-p\d+(?:\.\d+)*$/.test(name) || !value.trim()) continue;
        const key = name.slice(2);
        if (
          key === focus ||
          Object.values(answer.answers[key] || {}).some(Boolean)
        )
          continue;
        answer.answers[key] = { fact: value.trim(), vote: "yes" };
      }
      if (paymentResponse === "denial") {
        (answer.answers.p2 ||= {}).opponent = objection;
        answer.mode = withDefs() ? "both" : "denial";
        delete answer.relationCounterOpen;
        expanded.add("p2");
      }
      if (focus) {
        const pending = values.get("q-" + focus)?.trim();
        if (pending && !answer.answers[focus]?.fact)
          answer.answers[focus] = { ...answer.answers[focus], fact: pending };
        const segments = focus.split(".");
        segments.forEach((_, i) =>
          expanded.add(segments.slice(0, i + 1).join(".")),
        );
      }
      if (
        values.get("undisputed") &&
        !["defenses", "denial", "both"].includes(answer.mode)
      ) {
        answer.mode = "none";
        delete answer.relationCounterOpen;
      }
      save();
      renderBody();
      renderContext();
      if (focus)
        document.querySelector('[data-toggle="' + focus + '"]')?.focus();
      return;
    }
    if (e.target.id === "def-form") {
      e.preventDefault();
      const values = new FormData(e.target),
        title = values.get("title").trim(),
        conclusion = values.get("effect").trim();
      const labels = values
        .get("conditions")
        .split(/\r?\n/)
        .map((v) => v.trim())
        .filter(Boolean);
      if (!labels.length || !title || !conclusion) return;
      const s = state();
      s.ownDefenses ||= [];
      const id = "e" + (s.ownDefenses.length + 1);
      s.ownDefenses.push({
        id,
        title,
        conclusion,
        obersatz:
          "Zu prüfen ist, ob das geltend gemachte Gegenrecht eingreift.",
        checks: labels.map((label) => ({
          label,
          question: "Welche Tatsachen trägt die Gegenseite hierzu vor?",
        })),
      });
      s.defenses.push(id);
      save();
      renderBody();
      renderContext();
      return;
    }
    if (e.target.id !== "add-form") return;
    e.preventDefault();
    const labels = e.target.elements.labels.value
      .split("|")
      .map((t) => t.trim())
      .filter(Boolean);
    if (labels.length) {
      state().custom.push(labels);
      save();
      renderBody();
      renderContext();
    }
  });
  window.addEventListener("hashchange", readRoute);
  readRoute();
})();
