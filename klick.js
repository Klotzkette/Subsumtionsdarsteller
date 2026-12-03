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
  const hintPatterns = new Map();
  function hintPattern(h) {
    if (!hintPatterns.has(h)) {
      const letter = "[\\p{L}\\p{N}]";
      const word =
        h.match.toLocaleLowerCase("de").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
        "(?:e|en|n|s|es)?(?!" + letter + ")";
      hintPatterns.set(
        h,
        new RegExp(
          "(?<!" + letter + ")" + word + (h.wort ? "" : "|" + letter + word),
          "u",
        ),
      );
    }
    return hintPatterns.get(h);
  }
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
  const validOrigin = key => /^(?:[pd][a-z\d.-]+|folge-[a-z\d][a-z\d_.-]*)$/i.test(key);
  const segment = (r) =>
    encodeURIComponent(r.law + ":" + r.id) +
    "~" +
    r.v +
    (r.from ? "~" + r.from : "");
  const address = (path) => "#" + path.map(segment).join("/");
  // Follow an existing check back to its original position, including its
  // answers and entry point. Other variants of that provision are separate checks.
  function linkedPath(path, target) {
    const ancestor = path.findIndex(r => r.law === target.law && r.id === target.id && r.v === target.v);
    return ancestor < 0 ? [...path, target] : path.slice(0, ancestor + 1);
  }
  function relatedPath(target) {
    if (route.some(part => part.from.startsWith("folge-"))) return linkedPath(route, target);
    // Keep the original file addresses of companion questions saved by the guided entry.
    return M.scope(target.law) === caseScope() ? [target] : linkedPath([route[0]], target);
  }
  const go = (path) => {
    const next = address(path);
    if (location.hash === next) load();
    else location.hash = next;
  };
  // The open provision determines the legal checks. The first provision keeps
  // the case file, so a change of legal area cannot swap in another person's case.
  const caseScope = () => route.length ? M.scope(route[0].law) : scope;
  function fileIndex(area = caseScope()) {
    return (data.activeCases ||= {})[area] || 1;
  }
  const slot = (area = caseScope()) => area + "-" + fileIndex(area);
  const names = () => (data.parties[slot()] ||= ["", ""]);
  const bookmarks = () => (data.saved[slot()] ||= []);
  const availableLaws = () =>
    Object.keys(M.laws).filter(
      (law) => M.scope(law) === scope || law === current.law,
    );
  const models = (law, id) => M.paths(law, id);
  const startingCases = {
    civil: ["BGB", "433"],
    criminal: ["StGB", "263"],
    public: ["KWG", "32"],
    aml: ["GwG", "10"],
  };
  let semanticHome,
    courtWidget,
    careGradeWidget,
    pendingRelation = false;
  const directHomes = new Map([
    ["", "bgb"],
    ["#start", "bgb"],
    ["#anspruch", "bgb"],
    ["#grundlagen", "bgb"],
    ["#strafnorm", "straf"],
    ["#normalfaelle", "normalfaelle"],
    ["#wirtschaft", "wirtschaft"],
    ["#markendesign", "markendesign"],
    ["#baurecht", "baurecht"],
    ["#weg", "weg"],
    ["#agg", "agg"],
    ["#ai-act", "ki"],
    ["#ki-vo", "ki"],
    ["#geas", "geas"],
    ["#normfrage", "oeffentlich"],
    ["#geldwaesche-normen", "gwg"],
  ]);
  const guideScreens = {
    "#sachverhalt": "examples",
    "#alle-normen": "norm",
    "#verfahren": "proceedings",
  };
  const areaHomes = {
    civil: "#anspruch",
    criminal: "#strafnorm",
    public: "#normfrage",
    aml: "#geldwaesche-normen",
  };
  let homeRules,
    caseRules,
    activeRule,
    focusRule = false,
    loadedOnce = false;
  // The guided question-and-answer entry keeps its path in the fragment.
  const wizardRoute = () => window.Wegweiser?.parse(location.hash) ?? null;
  const intakeRoute = () => window.AlltagsIntake?.parse(location.hash) ?? null;
  function neutralStart() {
    return (
      directHomes.has(location.hash) ||
      Object.hasOwn(guideScreens, location.hash) ||
      ["#fallauswahl", "#relation", "#migration", "#pflege", "#beispiele"].includes(
        location.hash,
      ) ||
      wizardRoute() !== null || intakeRoute() !== null
    );
  }
  function selectRule(item) {
    focusRule = true;
    const next = frame(item.law, item.id, item.variant);
    const same =
      route.length &&
      current.law === next.law &&
      current.id === next.id &&
      current.v === next.v;
    go(same ? route : [next]);
  }
  function feeRecord(key = slot()) {
    return ((data.caseModules ||= {})[key] ||= {
      court: null,
      answers: {},
      links: [],
    });
  }
  function belongsToSelection(settings, path) {
    return path.some((f) =>
      settings.links?.some((link) => link.law === f.law && link.id === f.id),
    );
  }
  function feeStateFor(settings, path = route) {
    const currentTopic =
      /^(migration|pflege|asylg|asylblg|weg|agg|ai-act|geas)-/.test(
        settings.topic || "",
      );
    const matched = belongsToSelection(settings, path);
    const head = path[0];
    if (!head || (!currentTopic && !M.domainOf(head.law))) return settings;
    const key =
      matched && currentTopic
        ? "thema:" + settings.topic
        : "norm:" + head.law + ":" + head.id;
    return ((settings.topicFees ||= {})[key] ||= {
      answers: {},
      court: null,
      open: false,
    });
  }
  const modeOptions = [
    ["law", "Rechtsprüfung"],
    ["costs", "Gerichtskosten"],
    ["both", "Beides"],
  ];
  function viewOptions(hash = location.hash) {
    const query = hash.split("?")[1];
    return query ? Object.fromEntries(new URLSearchParams(query)) : {};
  }
  function viewSuffix(mode, court) {
    return mode === "law"
      ? ""
      : "?sicht=" +
          mode +
          (court != null ? "&gericht=" + encodeURIComponent(court) : "");
  }
  const defaultCourt = {
    ArbGG: "arb",
    KSchG: "arb",
    FGO: "fg",
    AO: "fg",
    SGG: "sg",
    "SGB VI": "sg",
    BVerfGG: "bverfg",
    VwGO: "vg",
    VwVfG: "vg",
    KWG: "vg",
    ZAG: "vg",
    WpIG: "vg",
    FamFG: "familie",
    FamGKG: "familie",
    OWiG: "owi",
    StGB: "straf",
    StPO: "straf",
    UVgO: "vergabe",
    StVollzG: "vollzug",
    PatKostG: "patent",
    PatG: "patent",
    ZPO: "zivil",
  };
  function specialCaseCosts(settings = feeRecord()) {
    const linked = belongsToSelection(settings, route);
    return window.RelationsProfile?.caseCosts?.({
      law: current.law,
      id: current.id,
      profile: schema?.relationsprofil,
      procedure: linked ? settings.relationProcedure : null,
      topic: linked ? settings.topic : null,
    });
  }
  function suggestedCourt() {
    const guidance = specialCaseCosts();
    if (guidance) return guidance.court;
    if (current.law === "GWB")
      return Number.parseInt(current.id, 10) >= 97 &&
        Number.parseInt(current.id, 10) <= 184
        ? "vergabe"
        : "";
    if (current.law === "BGB") {
      if (["611a", "623"].includes(current.id)) return "arb";
      return Number.parseInt(current.id, 10) < 1297 ? "zivil" : "";
    }
    return defaultCourt[current.law] || "";
  }
  function openSelection({
    law,
    id,
    variant,
    procedure,
    mode,
    companions = [],
    topic,
    topicLabel,
    feeNote,
    relation,
    deadline,
  }) {
    const target = frame(law, id, variant);
    const area = M.scope(law);
    const record = feeRecord(area + "-" + (data.activeCases?.[area] || 1));
    record.links = [
      { law, id, variant: target.v, label: models(law, id)[target.v].title },
      ...companions,
    ];
    record.relationProcedure = procedure || null;
    record.topic = topic;
    record.topicLabel = topicLabel || "";
    record.feeNote = feeNote || "";
    record.deadline = deadline || null;
    const fees = feeStateFor(record, [target]);
    fees.court = procedure || null;
    fees.open = mode === "both";
    store();
    focusRule = true;
    let dest = address([target]) + viewSuffix(mode, fees.court);
    if (relation) dest += (dest.includes("?") ? "&" : "?") + "relation=1";
    if (location.hash === dest) load();
    else location.hash = dest;
  }
  function renderHome(firstLoad) {
    if (!window.SemantikStart) return false;
    const active = neutralStart();
    $("case-workspace").hidden = active;
    $("semantic-home").hidden = !active;
    document.body.classList.toggle("at-home", active);
    if (!active) {
      document.body.classList.remove("im-wegweiser");
      return false;
    }
    route = [];
    scope = "";
    document.title = "Fall beginnen · Subsumtionsdarsteller";
    for (const area of Object.keys(M.areas)) {
      $(area).setAttribute("aria-current", "false");
      $(area).href = areaHomes[area];
    }
    const wizard = wizardRoute();
    document.body.classList.toggle("im-wegweiser", !!wizard);
    const intake = intakeRoute();
    if (intake) {
      homeRules = null;
      document.title = "Alltagssituation auswählen · Subsumtionsdarsteller";
      window.AlltagsIntake.mount($("semantic-home"), intake);
      return true;
    }
    if (location.hash === "#beispiele") {
      homeRules = null;
      document.title = "Normalfälle mit Lösung · Subsumtionsdarsteller";
      window.BeispielEinstieg.catalog($("semantic-home"), item => {
        const variant = models(item.law, item.id).findIndex(path => path.title === item.title);
        return variant < 0 ? null : address([frame(item.law, item.id, variant)]) + "?beispiel=1";
      });
      return true;
    }
    if (wizard) {
      // Every answer is a link; the fragment carries the whole path.
      homeRules = null;
      document.title = "In Fragen zum Einstieg · Subsumtionsdarsteller";
      const host = document.createElement("div");
      host.className = "grundlagen-start wegweiser-seite";
      $("semantic-home").replaceChildren(host);
      const view = window.Wegweiser.mount(host, {
        tokens: wizard,
        onOpen: openSelection,
      });
      window.scrollTo(0, 0);
      view.heading.focus({ preventScroll: true });
      return true;
    }
    if (window.GrundlagenWahl && directHomes.has(location.hash)) {
      document.title = "Rechtsgrundlage prüfen · Subsumtionsdarsteller";
      const landing = !location.hash || location.hash === "#start";
      // Keep the first view and keyboard focus if the early page is still displayed.
      if (!landing || !firstLoad || !$("start-auswahl")) {
        $("semantic-home").replaceChildren($("grundlagen-vorlage").content.cloneNode(true));
      }
      const heading = $("grundlagen-title");
      if (landing) {
        homeRules = null;
        document.title = "Subsumtionsdarsteller · Einstieg";
      } else {
        heading.textContent = "Thema auswählen";
        $("start-auswahl").hidden = true;
        $("grundlagen-form").hidden = false;
        $("more-wegweiser").hidden = false;
        $("start-zurueck").hidden = false;
        if (location.hash === "#normalfaelle") {
          heading.textContent = "Normalfall aufblättern";
          document.title = "Normalfälle · Subsumtionsdarsteller";
        }
        homeRules = window.GrundlagenWahl.mount($("grundlagen-form"), {
          prefix: "grundlagen",
          domain: directHomes.get(location.hash),
          plainLabels: location.hash === "#grundlagen",
          onOpen: selectRule,
        });
      }
      if (!firstLoad) {
        window.scrollTo(0, 0);
        heading.focus({preventScroll: true});
      }
      return true;
    }
    homeRules = null;
    const manual = (area) => {
      const [law, id] = startingCases[area];
      go([frame(law, id)]);
      requestAnimationFrame(() => {
        $("library-picker").open = true;
        $("law").focus();
      });
    };
    semanticHome = window.SemantikStart.mount($("semantic-home"), {
      onOpen: openSelection,
      onGuide: (area) => {
        location.hash = "#start-" + area;
      },
      onManual: manual,
      onHome() {
        if (["#fallauswahl", "#relation"].includes(location.hash)) return false;
        location.hash = "#start";
        return true;
      },
    });
    if (["#migration", "#pflege"].includes(location.hash)) {
      const topic = location.hash.slice(1);
      document.title =
        (topic === "migration" ? "Migrationsrecht" : "Pflegerecht") +
        " · Subsumtionsdarsteller";
      semanticHome.openTopic(topic);
    } else if (Object.hasOwn(guideScreens, location.hash))
      semanticHome.openScreen(guideScreens[location.hash]);
    else semanticHome?.reset?.();
    return true;
  }
  function updateCaseModules() {
    if (!window.GerichtskostenUI) return;
    const settings = feeRecord();
    const options = viewOptions();
    const fees = feeStateFor(settings);
    const showContext = belongsToSelection(settings, route);
    $("case-topic").textContent = showContext ? settings.topicLabel || "" : "";
    $("case-topic").hidden = !showContext || !settings.topicLabel;
    const feeNote =
      (showContext && settings.feeNote) ||
      specialCaseCosts(settings)?.note ||
      "";
    $("case-court-note").textContent = feeNote;
    $("case-court-note").hidden = !feeNote;
    const mode = modeOptions.some(([m]) => m === options.sicht)
      ? options.sicht
      : fees.open
        ? "both"
        : "law";
    const visible = mode !== "law";
    $("case-workspace").classList.toggle("only-court", mode === "costs");
    $("case-court").hidden = !visible;
    for (const button of document.querySelectorAll("[data-case-view]")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.caseView === mode),
      );
    }
    const related = (settings.links || []).filter(
      (item) =>
        M.lookup(item.law, item.id) &&
        models(item.law, item.id)[item.variant] &&
        !(
          item.law === current.law &&
          item.id === current.id &&
          item.variant === current.v
        ),
    );
    const menu = $("case-related");
    menu.innerHTML = related.length
      ? '<label for="related-rule">Weitere Rechtsfrage im selben Fall</label><select id="related-rule">' +
        option("", "Prüfung auswählen") +
        related
          .map((r, i) => option(i, r.label + " · " + M.citation(r.law, r.id)))
          .join("") +
        "</select>"
      : "";
    if (related.length)
      $("related-rule").onchange = (event) => {
        if (event.target.value === "") return;
        const item = related[Number(event.target.value)];
        const next = frame(item.law, item.id, item.variant);
        const path = relatedPath(next);
        location.hash =
          address(path) + viewSuffix(visible ? "both" : "law", fees.court);
      };
    if (!visible) {
      courtWidget?.destroy();
      courtWidget = null;
      return;
    }
    const court = options.gericht ?? fees.court ?? suggestedCourt();
    courtWidget = window.GerichtskostenUI.mount($("case-court-fields"), {
      court,
      answers: fees.answers[court] || {},
      onCourtChange(newCourt) {
        fees.court = newCourt;
        fees.open = mode === "both";
        history.replaceState(
          null,
          "",
          address(route) + viewSuffix(mode, newCourt),
        );
        courtWidget.set({
          court: newCourt,
          answers: fees.answers[newCourt] || {},
        });
        store();
      },
      onChange(answers) {
        fees.court = answers.court;
        fees.answers[answers.court] = answers;
        store();
      },
    });
  }
  function hasCareGrade(law, id) {
    return law === "SGB XI" && (id === "15" || id === "Anlage 2");
  }
  function mountCareGrade(container, caseKey) {
    return window.PflegegradHilfe.mount(container, {
      state: data.pflegegutachten?.[caseKey] || {},
      onChange(next) {
        (data.pflegegutachten ||= {})[caseKey] = next;
        store();
        if (container !== $("care-grade-fields") && caseKey === slot())
          careGradeWidget?.setState(next);
      },
    });
  }
  function showCareGrade() {
    if (!window.PflegegradHilfe) return;
    careGradeWidget?.destroy();
    careGradeWidget = null;
    const available = hasCareGrade(current.law, current.id);
    $("care-grade-tool").hidden = !available;
    if (available)
      careGradeWidget = mountCareGrade($("care-grade-fields"), slot());
    else $("care-grade-tool").open = false;
  }
  function guideEntry() {
    const hash = location.hash.slice(1);
    const area = hash.startsWith("start-") && hash.slice(6);
    return Object.hasOwn(startingCases, area) ? area : null;
  }
  function parse(hash = location.hash) {
    const opening = hash === location.hash && guideEntry();
    if (opening) return [frame(...startingCases[opening])];
    const raw = hash.slice(1).split("?")[0];
    if (
      hash === location.hash &&
      /^\d+[a-z]*~/.test(raw) &&
      !document.documentElement.dataset.offline
    ) {
      location.replace("detail.html#" + raw);
      return null;
    }
    const targeted = window.GrundlagenWahl?.alias(raw);
    if (targeted) return [frame(targeted.law, targeted.id, targeted.variant)];
    if (!raw || raw === "zivilrecht") return [frame("BGB", "433")];
    if (raw === "strafrecht") return [frame("StGB", "263")];
    if (raw === "aufsicht") return [frame("KWG", "32")];
    if (raw === "geldwaesche") return [frame("GwG", "10")];
    // Also accept a manually typed FreizügG/EU citation alongside canonical %2F links.
    const normalized = raw.replace(
      /Freiz(?:ü|%C3%BC)gG\/EU(?=:|%3A)/gi,
      (value) => value.replace("/", "%2F"),
    );
    const requestedPath = viewOptions(hash).fachpfad;
    const parts = normalized.split("/"),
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
      if (!M.lookup(law, id) || (from && !validOrigin(from)))
        return [];
      const exact = requestedPath && parts.length === 1
        ? models(law, id).findIndex((path) => path.title === requestedPath) : -1;
      const i = exact >= 0 ? exact : index === undefined ? M.defaultIndex(law, id) : Number(index);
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
    const order = groups.map((_, index) => index);
    if (goal >= 0) order.unshift(...order.splice(order.indexOf(goal), 1));
    const matches = (basis) => basis[1] === law && basis[2] === id;
    for (const exact of [true, false]) {
      for (const index of order) {
        const which = groups[index][1].findIndex((basis) => {
          if (!matches(basis)) return false;
          if (basis[3]) return schema.title.startsWith(basis[3]);
          return !exact || current.v === M.defaultIndex(law, id);
        });
        if (which >= 0) return [index, which];
      }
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
    for (const area of Object.keys(M.areas))
      $(area).setAttribute("aria-current", area === scope ? "page" : "false");
    $("picker-heading").textContent = "Rechtsgrundlage wählen";
    const catalog = window.GrundlagenWahl;
    if (catalog) {
      activeRule = catalog.match(current.law, current.id, current.v);
      const domain = activeRule?.domain || catalog.domainFor(current.law);
      if (caseRules) caseRules.set(domain, activeRule);
      else
        caseRules = catalog.mount($("fallgrundlagen"), {
          prefix: "fallgrundlagen",
          domain,
          active: activeRule,
          onOpen: selectRule,
        });
    }
    [$("party-a-label").textContent, $("party-b-label").textContent] =
      M.areas[caseScope()].parties;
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
  function record(path, create = true) {
    const key = JSON.stringify(
      path.map((r) => [r.law, r.id, models(r.law, r.id)[r.v].title, r.from]),
    );
    const id = slot(M.scope(path[0].law)) + key;
    if (!create) return data.vault[id];
    return (data.vault[id] ||= {
      answers: {},
      counter: "",
      defenses: [],
    });
  }
  function showGuide(active) {
    $("case-workspace").classList.toggle("guiding", active);
    $("start-panel").open = active;
    $("fallwerkzeuge").open = active;
    for (const area of Object.keys(startingCases)) {
      $(area).href = active ? "#start-" + area : areaHomes[area];
    }
  }
  function initGuide() {
    if (!window.Starthelfer) return;
    const entry = guideEntry();
    showGuide(Boolean(entry));
    $("cost-entry").hidden = scope !== "civil";
    window.Starthelfer.mount($("fact-start"), {
      scope,
      caseKey: slot(),
      onMode(mode) {
        showGuide(mode === "facts");
      },
      onManual() {
        if (window.Relationsdialog?.isOpen()) window.Relationsdialog.dismiss();
        showGuide(false);
        $("fallgrundlagen-rule").focus();
      },
      onOpen({ law, id, variant, answers }) {
        if (window.Relationsdialog?.isOpen()) pendingRelation = true;
        const next = [frame(law, id, variant)];
        const target = record(next);
        for (const [key, value] of Object.entries(answers)) {
          if (
            M.scope(law) === scope &&
            (!target.answers[key] || target.answers[key] === "unknown")
          ) {
            target.answers[key] = value;
          }
        }
        const checks = models(law, id)[variant].checks;
        const firstOpen = checks.findIndex(
          (node, i) =>
            M.nodeStatus(node, "p" + i, target.answers) === "unknown",
        );
        target.step = firstOpen < 0 ? checks.length : firstOpen;
        data.view = "steps";
        store();
        showGuide(false);
        go(next);
        requestAnimationFrame(() => $("tree").focus());
      },
    });
  }
  function load() {
    const firstLoad = !loadedOnce;
    loadedOnce = true;
    if (window.BeispielEinstieg?.leave()) focusRule = true;
    if (window.Relationsdialog?.isOpen()) window.Relationsdialog.close();
    if (
      document.documentElement.dataset.offline &&
      /^#(?:kosten(?:\/gericht(?:-[a-z]+)?)?|detail(?:\/.*)?)$/.test(location.hash)
    )
      return;
    if (renderHome(firstLoad)) {
      if (location.hash === "#relation") openRelation($("show-relation"));
      return;
    }
    const previous = route;
    const next = parse();
    if (next === null) return;
    // An unknown or mistyped address leads to the start page, not to an arbitrary provision.
    if (!next.length) {
      location.replace("#start");
      return;
    }
    route = next;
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
    state = record(route);
    const options = viewOptions();
    const entry = schema.schutzzweck && options.gesetz && options.norm
      ? window.Schutzzweck.auswahl(options.gesetz, options.norm) : null;
    const cited = options.fall && schema.checks[0]?.branches?.find((b) =>
      b.schutzstatus && b.id === options.fall);
    if (entry || cited) {
      Object.assign(state.answers, entry || { "p0-choice": cited.id });
      store();
      const remaining = new URLSearchParams(options);
      for (const key of ["gesetz", "norm", "fall"]) remaining.delete(key);
      history.replaceState(null, "", address(route) + (remaining.size ? "?" + remaining : ""));
    }
    if (
      previous.length > route.length &&
      address(previous.slice(0, route.length)) === address(route)
    ) {
      const from = previous[route.length].from;
      const matched = /^p(\d+)/.exec(from);
      if (matched || from.startsWith("d")) {
        state.step = matched ? Number(matched[1]) : schema.checks.length;
        state.stepKey = from;
      }
    }
    document.title = lawName + " · Subsumtionsdarsteller";
    picker();
    body();
    window.Folgeauswahl.mount($("weitere-norm"), {
      current,
      href: (law, id, v) => address(linkedPath(route, frame(law, id, v, "folge-auswahl"))),
    });
    outcome();
    sources();
    caseList();
    initGuide();
    updateCaseModules();
    showCareGrade();
    const exampleOpen = window.BeispielEinstieg?.show(current, schema, exampleHref(), options.beispiel === "1");
    // A newly opened check or sub-check starts at its title; on a phone the check
    // comes before the selection column, so the title has to be scrolled into view.
    // The first load of a page keeps the browser's own focus and scroll position.
    if (
      !exampleOpen && (focusRule ||
      (!firstLoad && (!previous.length || route.length > previous.length)))
    ) {
      focusRule = false;
      $("subject").querySelector("h1")?.focus({ preventScroll: true });
      const heading = $("subject").querySelector("h1");
      if (phoneLayout()) {
        // After localization, measure the actual question between the two phone toolbars.
        requestAnimationFrame(() => {
          if (!heading?.isConnected || document.querySelector("dialog[open]")) return;
          $("subject").scrollIntoView({block: "start"});
          const first = $("checks").querySelector(".choices, select[data-answer], select[data-branch], .branch-picks button");
          const strip = $("result-strip").getBoundingClientRect();
          if (!first || !strip.height) return;
          const overlap = first.getBoundingClientRect().bottom + 6 - strip.top;
          const room = heading.getBoundingClientRect().top - phoneHeaderBottom() - 4;
          if (overlap > 0 && room > 0) window.scrollBy(0, Math.min(overlap, room));
        });
      } else $("subject").scrollIntoView({block: "nearest"});
    }
    if (
      (pendingRelation || viewOptions().relation === "1") &&
      window.Fallrelation
    ) {
      pendingRelation = false;
      // "relation=1" asks for the relation once and does not stay in the address;
      // otherwise the dialog would come back on reload and on browser back.
      if (viewOptions().relation === "1") {
        const [base, query] = location.hash.split("?");
        const rest = new URLSearchParams(query);
        rest.delete("relation");
        const kept = rest.toString();
        history.replaceState(history.state, "", base + (kept ? "?" + kept : ""));
      }
      openRelation($("show-relation"));
    }
    window.Gebuehrentabellen?.show($("fee-register"), current.law, norm);
    if (options.weitereNorm === "1" && !window.Relationsdialog.isOpen()) {
      const remaining = new URLSearchParams(location.hash.split("?")[1]);
      remaining.delete("weitereNorm");
      history.replaceState(history.state, "", address(route) + (remaining.size ? "?" + remaining : ""));
      requestAnimationFrame(() => window.Folgeauswahl.focus());
    }
    if (
      previous.length > route.length &&
      address(previous.slice(0, route.length)) === address(route)
    ) {
      const from = previous[route.length].from;
      const anchor = $(from.startsWith("folge-") ? from : "merkmal-" + from);
      if (anchor) {
        for (let group = anchor.closest("details"); group; group = group.parentElement?.closest("details"))
          group.open = true;
        anchor.scrollIntoView({ block: "center" });
        (anchor.matches("a, button, select, summary")
          ? anchor
          : anchor.querySelector("input:checked, select[data-answer], [data-branch]")
        )?.focus({ preventScroll: true });
      }
    }
  }
  const answerLabels = { ...statusLabels, yes: "Ja", no: "Nein" };
  function controls(node, key) {
    const value = Object.hasOwn(state.answers, key) ? M.nodeStatus(node, key, state.answers) : "";
    const groupLabel = ' aria-describedby="frage-' + key + ' regel-' + key + '"';
    if (data.view === "menus") {
      return (
        '<select aria-label="' +
        esc(node.label) +
        '"' +
        groupLabel +
        ' data-answer="' +
        key +
        '">' +
        Object.entries({"": "Noch unbeantwortet", ...answerLabels})
          .map(
            ([answer, label]) =>
              '<option value="' +
              answer +
              '"' +
              (answer === value ? " selected" : "") +
              ">" +
              label +
              "</option>",
          )
          .join("") +
        "</select>"
      );
    }
    const options = Object.entries(answerLabels).filter(
      ([answer]) =>
        answer !== "disputed" || data.showDisputed || value === "disputed",
    );
    return (
      '<fieldset class="choices"' +
      groupLabel +
      '><legend class="sr-only">' +
      esc(node.label) +
      "</legend>" +
      options
        .map(
          ([answer, label]) =>
            '<label><input type="radio" name="' +
            key +
            '" data-answer="' +
            key +
            '" value="' +
            answer +
            '"' +
            (answer === value ? " checked" : "") +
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
  // Fold positions are presentation state. Keep them separate for each exam
  // and view, including temporarily inactive branches.
  const foldPositions = new WeakMap();
  const renderedGroups = new Map();
  let captureTreePositions = () => {};
  function selectedLabels(node, key) {
    if (node.branches) {
      const selected = M.chosenBranch(node, key, state.answers);
      if (!selected) return [];
      const nested = (selected.branch.checks || []).flatMap((child, i) =>
        selectedLabels(child, selected.prefix + i),
      );
      return [selected.branch.label, ...nested];
    }
    return (node.any || node.all || []).flatMap((child, i) =>
      selectedLabels(child, key + "." + i),
    );
  }
  function groupContext(node, key) {
    const choices = selectedLabels(node, key);
    if (node.branches) return choices.join(" · ") || "Noch kein Zweig gewählt";
    const children = node.any || node.all;
    const values = children.map((child, i) =>
      M.nodeStatus(child, key + "." + i, state.answers),
    );
    const answered = values.filter((value) => value !== "unknown").length;
    const decisive = node.any ? "yes" : "no";
    const matches = children
      .filter((_, i) => values[i] === decisive)
      .map((child) => child.label);
    const progress = matches.length
      ? (node.any ? "Erfüllt durch " : "Verneint bei ") + matches.join(" · ")
      : answered + " von " + children.length + " bewertet";
    return [progress, ...choices].join(" · ");
  }
  function groupStart(node, key, caption, css) {
    renderedGroups.set(key, node);
    const isOpen =
      foldPositions.get(state)?.get((data.view || "steps") + ":" + key) !==
      false;
    const status = M.nodeStatus(node, key, state.answers);
    return (
      '<details class="tree-fold ' +
      css +
      '" id="merkmal-' +
      key +
      '" data-tree-group="' +
      key +
      '"' +
      (isOpen ? " open" : "") +
      ">" +
      '<summary><span class="tree-summary"><span class="tree-caption">' +
      esc(caption) +
      "</span>" +
      "<strong>" +
      esc(node.label) +
      '</strong><span class="tree-status" data-state="' +
      status +
      '">' +
      esc(statusLabels[status]) +
      "</span>" +
      '<span class="tree-context">' +
      esc(groupContext(node, key)) +
      "</span></span></summary>"
    );
  }
  const schutzFilter = new WeakMap();
  function fristHinweis(node, key) {
    const saved = state.deadlines?.[key];
    const settings = feeRecord();
    if (!saved && !settings.deadline) return "";
    const root = route[0];
    const inSelection = settings.links?.some((e) =>
      e.law === root.law && e.id === root.id && e.variant === root.v);
    const candidate = inSelection ? settings.deadline : null;
    const W = window.Wegweiser;
    const get = (input) => W?.fristAmMerkmal?.(input, current.law, current.id, node.label);
    const line = get(candidate), stored = get(saved);
    if (!line && !stored) return "";
    const show = (s) => '<p>' + esc(s.text) + ' ' + esc(s.norm) + '</p><p>' + esc(s.vorbehalt) + '</p>';
    const differs = line && (!stored || saved.date !== candidate.date || saved.aid !== candidate.aid);
    return '<details class="frist-am-merkmal"' + (stored ? ' open' : '') + '><summary>' +
      (stored ? 'Übernommene Frist' : 'Frist aus dem Einstieg') + '</summary>' +
      (stored ? show(stored) : '') +
      (differs ? show(line) + '<button type="button" data-frist-merken="' + key +
        '">Frist für dieses Merkmal übernehmen</button>' : '') +
      (stored ? '<button type="button" data-frist-loesen="' + key + '">Zuordnung lösen</button>' : '') +
      '</details>';
  }
  const schutzStatus = {
    anerkannt: "Im bezeichneten Umfang anerkannt",
    verneint: "Für die Fallgruppe verneint",
    offen: "Schutzgesetzfrage offen",
    eigenstaendig: "Eigenständige Rechtsgrundlage",
  };
  function decision(node, key, origin, single = false) {
    const selected = M.chosenBranch(node, key, state.answers);
    const value = state.answers[key + "-choice"] ?? -1;
    const choice = (v, text) =>
      '<option value="' + esc(v) + '"' + (value === v ? " selected" : "") +
      ">" + esc(text) + "</option>";
    const menu = data.view === "menus" || node.menue || node.branches.some((b) => b.group);
    let picker;
    const isCatalog = node.branches.some((b) => b.schutzstatus);
    const filter = isCatalog ? schutzFilter.get(state) || "" : "";
    if (menu) {
      const groups = new Map();
      node.branches.forEach((b, i) => {
        const active = (b.id ?? i) === value;
        if (filter && b.schutzstatus !== filter && !active) return;
        const name = filter && b.schutzstatus !== filter ? "Aktuelle Auswahl" : b.group || "";
        if (!groups.has(name)) groups.set(name, []);
        const title = b.normVerweis ? M.lookup(...b.normVerweis.split(":"))?.title : "";
        const label = title && !b.label.includes(title) ? b.label + " · " + title : b.label;
        groups.get(name).push(choice(b.id ?? i, label));
      });
      const options = [...groups].map(([name, entries]) =>
        name ? '<optgroup label="' + esc(name) + '">' + entries.join("") + "</optgroup>" : entries.join(""));
      picker = '<select data-branch="' + key + '" aria-label="' + esc(node.label) + '">' +
        choice(-1, "Offenlassen") + options.join("") + "</select>";
    } else {
      const options = [...node.branches.map((b, i) => [b.id ?? i, b.label]), [-1, "Offenlassen"]];
      picker = '<div class="branch-picks">' + options.map(([v, label]) =>
        '<button type="button" data-branch="' + key + '" value="' + esc(v) +
        '" aria-pressed="' + (value === v) + '">' + esc(label) + "</button>").join("") + "</div>";
    }
    if (isCatalog) {
      const filterOptions = Object.entries(schutzStatus).map(([v, name]) =>
        '<option value="' + v + '"' + (filter === v ? " selected" : "") + ">" + esc(name) + "</option>");
      picker = '<label class="schutz-filter">Einordnung eingrenzen<select data-schutz-filter="' + key +
        '"><option value="">Alle Einordnungen</option>' + filterOptions.join("") + "</select></label>" + picker +
        '<details class="katalog-umfang"><summary>Was deckt der Katalog ab?</summary><p>' + esc(node.katalogInfo) + '</p></details>';
    }
    const branch = selected?.branch;
    const einordnung = branch?.schutzstatus
      ? '<p class="norm-einordnung">' + esc(schutzStatus[branch.schutzstatus]) + '</p>' : "";
    const note = branch?.note
      ? '<p class="decision-note">' + esc(branch.note) + "</p>"
      : "";
    const source = branchSource(branch?.source, branch?.sourceNote);
    renderedGroups.set(key, node);
    return (
      (single
        ? '<section class="click-row decision-fold fall-weiche" id="merkmal-' + key + '"><span class="fall-fachbegriff">' + esc(node.label) + '</span>'
        : groupStart(node, key, node.kind || "Fallweiche", "decision-fold")) +
      '<p class="tree-question" id="frage-' + key + '">' +
      esc(node.question) +
      "</p>" +
      caseCitation(node) +
      picker +
      '<p class="merkmal-regel" data-regel="variante"><span>Die gewählte Variante bestimmt die weiteren Fragen oder das Ergebnis dieses Zweigs.</span></p>' +
      fristHinweis(node, key) +
      linksFor(node, key, origin) +
      einordnung +
      note +
      source +
      (single ? "" : (branch?.checks || [])
        .map((child, i) => row(child, selected.prefix + i, origin, false, {variant: true}))
        .join("")) +
      (single ? "</section>" : "</details>")
    );
  }
  function localVoice() {
    return window.speechSynthesis
      ?.getVoices()
      .find((voice) => voice.localService && /^de(?:-|_|$)/i.test(voice.lang));
  }
  function linksFor(node, key, origin) {
    const refList = [
      ...new Set([node.ref, ...(node.refs || [])].filter(Boolean)),
    ]
      .map((r) => refFor(r, node, origin))
      .filter(Boolean);
    const links = refList
      .flatMap((target) => {
        const link = (v, label) =>
          '<a href="' +
          address(linkedPath(route, { ...target, v, from: key })) +
          '">' +
          esc(label) +
          "</a>";
        const result = [
          link(target.v, M.citation(target.law, target.id) + " prüfen"),
        ];
        const disputes = window.STREITFRAGEN[target.law]?.[target.id] || [];
        for (const dispute of disputes) {
          const v = models(target.law, target.id).indexOf(dispute);
          if (v >= 0 && v !== target.v) result.push(link(v, dispute.title));
        }
        return result;
      })
      .join(" ");
    return links ? '<div class="step-links">' + links + "</div>" : "";
  }
  // These explanations describe the immediate step. In particular, completing
  // one alternative or defeating one objection never decides the entire case here.
  const merkmalRules = {
    erforderlich: [
      "Dieser Punkt muss für den gewählten Prüfweg vorliegen.",
      "Dieser Punkt ist erfüllt. Weitere Voraussetzungen werden gesondert geprüft.",
      "Dem gewählten Prüfweg fehlt eine Voraussetzung.",
    ],
    gruppe: [
      "Alle Teile dieser Gruppe müssen vorliegen.",
      "Dieser Teil der Gruppe ist erfüllt.",
      "Der Gruppe fehlt ein notwendiger Teil.",
    ],
    alternative: [
      "Für diese Gruppe reicht eine der Alternativen.",
      "Diese Alternative genügt für den gemeinsamen Prüfpunkt.",
      "Eine andere Alternative kann den gemeinsamen Prüfpunkt noch erfüllen.",
    ],
    praemisse: [
      "Hier entscheiden Sie, ob diese Fallvariante zu Ihrem Fall passt.",
      "Prüfen Sie die weiteren Fragen dieser Variante.",
      "Diese Fallvariante passt nicht. Wählen Sie gegebenenfalls eine andere.",
    ],
    zweig: [
      "Dieser Punkt gehört zur ausgewählten Variante.",
      "Dieser Punkt der ausgewählten Variante ist erfüllt.",
      "Der ausgewählten Variante fehlt eine Voraussetzung.",
    ],
    einwand: [
      "Hier prüfen Sie eine Voraussetzung des Einwands.",
      "Dieser Punkt spricht für den geprüften Einwand.",
      "Dem geprüften Einwand fehlt diese Voraussetzung.",
    ],
  };
  function merkmalRole(node, key, parent) {
    if (parent?.node?.any) return "alternative";
    if (parent?.node?.all) return "gruppe";
    if (node.premise) return "praemisse";
    if (parent?.variant) return "zweig";
    return key.startsWith("d") ? "einwand" : "erforderlich";
  }
  function row(node, key, origin = current.law, single = false, parent) {
    if (node.branches) return decision(node, key, origin, single);
    const list = node.any || node.all;
    const links = linksFor(node, key, origin);
    const label = node.label.toLocaleLowerCase("de");
    // An explanation belongs to the whole word or to the head of a compound
    // ("Tötungsvorsatz"), never to a syllable inside another word ("Verschulden").
    const fits = (h) => !h.scope || h.scope === scope;
    const hint =
      hints.find((h) => fits(h) && label === h.match.toLocaleLowerCase("de")) ||
      hints.find(
        (h) => fits(h) && h.match.length >= 5 && hintPattern(h).test(label),
      );
    const original = (node.question || "").trim();
    // An open prompt such as "Wer hat wem angeboten?" belongs in the help.
    // The actual radio group always answers a proposition about this element.
    const openPrompt =
      /^(?:wer|wem|wen|wessen|was|wann|wo(?:durch|mit|von|für|rauf)?|warum|weshalb|wie(?:so)?|inwiefern|inwieweit|welch(?:e|er|es|em|en)|(?:auf|aus|bei|für|in|mit|nach|unter|von|zu) welch(?:e|er|es|em|en))\b/i.test(
        original,
      );
    const askAboutLabel =
      !list && (!original || original === node.label || openPrompt);
    const plainQuestion = !list && window.Alltagsfragen?.get(original);
    const prompt = plainQuestion || (askAboutLabel ? "Trifft das auf Ihren Fall zu?" : original);
    const question = prompt && prompt !== node.label
      ? '<p class="tree-question" id="frage-' + key + '">' + esc(prompt) + "</p>"
      : "";
    const voice = localVoice();
    const explanation = [
      ...((askAboutLabel || plainQuestion) && original && original !== node.label
        ? [original]
        : []),
      ...(hint ? [hint.text] : []),
    ];
    if (voice && !explanation.length && original) explanation.push(original);
    const role = merkmalRole(node, key, parent);
    const [rule, yes, no] = merkmalRules[role];
    const effects = [["Ja", yes], ["Nein", no], ["Unbekannt", "Dieser Punkt bleibt offen."]];
    if (data.showDisputed || data.view === "menus" || state.answers[key] === "disputed")
      effects.push(["Streitig", "Die Beteiligten schildern diesen Punkt unterschiedlich."]);
    const meaning = list ? "" : '<dl class="merkmal-wirkung">' +
      effects.map(([vote, effect]) => '<div><dt>' + vote + '</dt><dd>' + esc(effect) + '</dd></div>').join("") + '</dl>';
    const example = window.MerkmalBeispiele?.get(original);
    const help = explanation.length || meaning
      ? '<details class="help merkmal-hilfe"><summary>Was bedeutet das genau?</summary>' +
        (example ? '<p class="merkmal-beispiel"><b>Beispiel</b> <span>' + esc(example) + '</span></p>' : '') +
        explanation.map((text) => "<p>" + esc(text) + "</p>").join("") + meaning +
        (voice && explanation.length
          ? '<button type="button" data-speak>Erklärung vorlesen</button>'
          : "") +
        "</details>"
      : "";
    if (list)
      return (
        groupStart(
          node,
          key,
          node.any
            ? "Eine Alternative genügt"
            : "Alle Voraussetzungen erforderlich",
          "click-group",
        ) +
        question +
        caseCitation(node) +
        help +
        links +
        list.map((c, i) => row(c, key + "." + i, origin, false, {node})).join("") +
        "</details>"
      );
    return (
      '<section class="click-row' + (askAboutLabel && !plainQuestion ? " frage-zum-begriff" : "") + '" id="merkmal-' +
      key +
      '"><div class="click-label">' +
      '<div class="merkmal-name"><span class="merkmal-art">' + (role === "praemisse" ? "Fallannahme" : schema.statutory ? "Prüfpunkt" : "Merkmal") +
      "</span><strong>" + esc(node.label) + "</strong></div>" + question +
      "</div>" +
      controls(node, key) +
      '<p class="merkmal-regel" data-regel="' + role + '" id="regel-' + key + '"><span>' + esc(rule) + '</span></p>' +
      fristHinweis(node, key) +
      caseCitation(node) +
      help +
      links +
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
  // Each fact bundle is bound to the named elements of a particular normal case.
  // Choosing one confirms only its stated facts; every other input remains independent.
  const factBundles = {
    "BGB:433": {
      label: "Beide Seiten bestätigen, dass Käufer und Verkäufer selbst einen wirksamen Kaufvertrag geschlossen haben.",
      fields: {p0: "Angebot", p1: "Annahme", "p2.0": "Eigene Erklärung", "p3.0": "Eigene Erklärung"},
    },
    "BGB:307": {
      title: "Gesamtprüfung · Unwirksamkeit einer einbezogenen Klausel",
      label: "Verbraucherkauf mit gestellten und wirksam einbezogenen AGB",
      fields: {p0: "Vertragstyp und Vertragsparteien", p1: "Gestellte Vertragsbedingung", p2: "Einbeziehung"},
    },
    "BGB:675u": {
      title: "Erstattung einer nicht autorisierten Zahlung",
      label: "Anwendbares Zahlungsdiensterecht und Belastung durch die in Anspruch genommene Bank sind unstreitig",
      fields: {p0: "Anwendbares Zahlungsdiensterecht", p1: "Zahlungsvorgang und Anspruchsgegner"},
    },
    "BGB:985": {
      title: "Herausgabe des Besitzes",
      label: "Die Sache gehört heute der Person, die sie zurückverlangt. Die andere Person besitzt diese Sache.",
      en: "The person asking for the item owns it now. The other person has possession of that same item.",
      fields: {p0: "Gegenwärtiges Eigentum", p1: "Gegenwärtiger Besitz"},
    },
    "BGB:812": {
      title: "Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1",
      label: "Die zahlende Person hat selbst Geld überwiesen, um eine bestimmte Rechnung zu begleichen. Der Betrag wurde der anderen Person gutgeschrieben.",
      en: "The payer transferred money to pay a specific bill. The recipient’s account was credited with the amount.",
      fields: {p0: "Etwas erlangt", p1: "Durch Leistung"},
    },
    "StGB:303": {
      title: "Sachbeschädigung · Abs. 1",
      label: "Die Sache gehört einer anderen Person. Ihre Substanz wurde mehr als nur unerheblich beschädigt.",
      en: "The item belongs to someone else. It sustained physical damage that was more than trivial.",
      fields: {p0: "Fremde Sache", "p1.0": "Beschädigung"},
    },
  };
  function shortcut() {
    const bundle = factBundles[current.law + ":" + current.id];
    if (!bundle || schema.statutory || (bundle.title && bundle.title !== schema.title)) return null;
    const pages = new Map(guidedQuestions().map(page => [page.key, page.node]));
    const keys = Object.keys(bundle.fields);
    if (!keys.every(key => pages.get(key)?.label === bundle.fields[key])) return null;
    const facts = state.relation?.facts || {};
    const groups = new Set(keys.map(key => key.split(".")[0]));
    const recorded = new Set([...Object.keys(state.answers), ...Object.keys(facts)]);
    const conflict = [...recorded].some(key => {
      if (!groups.has(key.split(".")[0])) return false;
      const vote = state.answers[key];
      const row = facts[key] || {};
      if (!Object.hasOwn(bundle.fields, key))
        return vote === "yes" || vote === "disputed" || row.allegation === "yes" || row.proof === "yes";
      return vote === "no" || vote === "disputed" || row.allegation === "no" || row.allegation === "insufficient" ||
        row.reply === "deny" || row.reply === "counter" || row.proof === "no" || row.proof === "unresolved";
    });
    const pending = keys.filter(key => state.answers[key] !== "yes" || facts[key]?.allegation === "unknown");
    return {...bundle, pending, available: !conflict && pending.length > 0};
  }
  function shortcutHtml() {
    const choice = shortcut();
    if (!choice) return "";
    const caption = choice.en ? pathWords(choice.label, choice.en) : "<span>" + esc(choice.label) + "</span>";
    return '<button type="button" class="secondary" id="shortcut"' + (choice.available ? "" : " hidden") +
      '><span>Diese Angaben stehen fest</span> · ' + caption + '</button>';
  }
  function companion() {
    if (scope !== "criminal" || !["StGB", "StPO"].includes(current.law))
      return "";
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
  function chainEntries() {
    return (activeRule?.kette || []).map(({ law, id, rolle }, index) => {
      const citation = M.citation(law, id);
      const from = "pr" + index;
      if (law === current.law && id === current.id) return { citation, role: rolle };
      const ancestor = route.findIndex(part => part.law === law && part.id === id);
      const target = ancestor < 0
        ? [...route, frame(law, id, undefined, from)]
        : route.slice(0, ancestor + 1);
      return { citation, role: rolle, from, href: address(target) };
    });
  }
  function normChain() {
    const chain = chainEntries();
    if (!chain.length) return "";
    const entries = chain.map(({ citation, role, from, href }) => {
      const label = esc(citation);
      const reference = href ? '<a id="merkmal-' + from + '" href="' + href + '">' + label + "</a>" : label;
      return "<li>" + reference + " · " + esc(role) + "</li>";
    });
    return (
      '<details class="click-card normenkette"><summary>Normkette ansehen</summary><ol>' +
      entries.join("") +
      "</ol></details>"
    );
  }
  function sourceHref(url) {
    return typeof url === "string" && /^https:\/\/[^/?#@\s]+(?:[/?#][^\s]*)?$/u.test(url);
  }
  function branchSource(source, sourceNote) {
    if (!source || typeof source[0] !== "string" || !source[0].trim() || !sourceHref(source[1])) return "";
    return '<details class="fallquelle norm-beleg"><summary>Quelle und Einordnung</summary>' +
      (sourceNote ? "<p>" + esc(sourceNote) + "</p>" : "") +
      '<p class="decision-note"><a href="' + esc(source[1]) + '" target="_blank" rel="noreferrer">' +
      esc(source[0]) + "</a></p></details>";
  }
  function caseCitation(node) {
    const r = node.rechtsprechung;
    if (!r || ![r.gericht, r.datum, r.az, r.fundstelle].every(value => typeof value === "string" && value.trim()) ||
        !sourceHref(r.url)) return "";
    const iso = /^\d{4}-\d{2}-\d{2}$/.test(r.datum) ? r.datum : r.datum.split(".").reverse().join("-");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
    const court = {BGH: "Bundesgerichtshof (BGH)", BAG: "Bundesarbeitsgericht (BAG)", BVerwG: "Bundesverwaltungsgericht (BVerwG)"}[r.gericht] || r.gericht;
    const label = r.herkunft === "richterrecht" ? "Herleitung des Merkmals" : "Quelle zum Merkmal";
    return '<details class="norm-beleg"><summary>' + label + '</summary>' +
      (r.aussage ? '<p class="norm-massstab">' + esc(r.aussage) + '</p>' : '') +
      '<a href="' + esc(r.url) + '" target="_blank" rel="noreferrer"><span>' + esc(court) +
      '</span> · <time datetime="' + iso + '">' + iso.split("-").reverse().join(".") + '</time> · <span data-sprache-skip>' +
      esc(r.az) + '</span></a><p class="norm-fundstelle"><span>Stelle in der Entscheidung</span> · <span>' + esc(r.fundstelle) + '</span></p></details>';
  }
  function overviewStatus(node, key, optional) {
    const status = M.nodeStatus(node, key, state.answers);
    const answered = state.answers[key] === "unknown" || state.answers[key + "-choice"] === -1;
    const label = {
      yes: ["Erfüllt", "Met"], no: node.premise ? ["Variante passt nicht", "Case assumption not met"] : ["Verneint", "Not met"],
      disputed: ["Streitig", "Disputed"],
      unknown: answered ? ["Unbekannt", "Unknown"] : optional ? ["Hier entbehrlich", "Not needed here"] : ["Offen", "Open"],
    }[status];
    const display = status === "unknown" && optional && !answered ? "optional" : status;
    return '<span class="nf-status" data-status="' + display + '">' + pathWords(...label) + '</span>';
  }
  function overviewBranches(node, key, active, view) {
    const branches = node.branches;
    const chosen = active ? M.chosenBranch(node, key, state.answers)?.branch : null;
    const chosenIndex = branches.indexOf(chosen);
    function branchBody(branch, index) {
      const currentBranch = active && branch === chosen;
      const value = branch.id ?? index;
      const prefix = key + ".b" + value + ".";
      const outcomeText = branch.outcome === "no" ? branch.negativeConclusion : branch.conclusion;
      const fixedOutcome = {
        yes: ["Für diese Variante ist der Prüfpunkt erfüllt.", "This option satisfies the element."],
        no: ["Für diese Variante ist der Prüfpunkt verneint.", "This option does not satisfy the element."],
        unknown: ["Das Ergebnis dieser Variante ist offen.", "The outcome of this option is unresolved."],
        disputed: ["Das Ergebnis dieser Variante ist streitig.", "The outcome of this option is disputed."],
      }[branch.outcome];
      const body = branch.checks?.length
        ? '<ul>' + branch.checks.map((n, i) => overviewNode(n, prefix + i, currentBranch, view)).join("") + '</ul>'
        : '<p class="nf-zweigergebnis">' + (outcomeText ? esc(outcomeText) :
          (fixedOutcome ? pathWords(...fixedOutcome) : "")) + '</p>';
      const note = branch.note && branch.note !== outcomeText
        ? '<details class="nf-zweghilfe"><summary>' + pathWords("Zur Einordnung dieser Variante", "About this option") +
          '</summary><p>' + esc(branch.note) + '</p></details>' : "";
      return (currentBranch ? "" : '<p class="nf-vorschau">' + pathWords("Vorschau", "Preview") + '</p>') +
        body + note + branchSource(branch.source, branch.sourceNote) +
        (active && !currentBranch ? '<button type="button" class="nf-anwenden" data-pfad-frage="' + esc(key) +
          '" data-pfad-variante="' + esc(value) + '">' + pathWords("Diese Variante im Fall prüfen", "Use this option in my case") + '</button>' : "");
    }
    if (branches.length <= 4) return '<div class="nf-zweige">' + branches.map((branch, index) => {
      const id = key + ".b" + (branch.id ?? index);
      const selected = index === chosenIndex;
      const previous = view.folds.get(id);
      const open = previous?.selected === selected ? previous.open : selected;
      return '<details data-nf-zweig="' + esc(id) + '" data-selected="' + selected + '"' + (open ? " open" : "") +
        '><summary><span>' + esc(branch.label) + '</span>' +
        (selected ? '<small>' + pathWords("Im Fall gewählt", "Selected in this case") + '</small>' : "") +
        '</summary>' + branchBody(branch, index) + '</details>';
    }).join("") + '</div>';
    // Large legal catalogs keep a single preview open. Exploring one never changes a case answer.
    const previous = view.previews.get(key);
    const preview = previous?.chosen === chosenIndex ? previous.index : chosenIndex;
    return '<div class="nf-katalog">' +
      (chosen && preview !== chosenIndex ? '<p>' + pathWords("Im Fall gewählt", "Selected in this case") + ' · <strong>' +
        esc(chosen.label) + '</strong></p>' : "") +
      '<label><span>' + pathWords("Variante ansehen", "Explore an option") +
      '</span><select data-nf-vorschau="' + esc(key) + '" data-nf-auswahl="' + chosenIndex + '">' +
      '<option value="-1">Bitte auswählen</option>' +
      branches.map((b, i) => '<option value="' + i + '"' + (i === preview ? ' selected' : '') + '>' +
        esc(b.label) + '</option>').join("") + '</select></label>' +
      (branches[preview] ? branchBody(branches[preview], preview) : "") + '</div>';
  }
  function overviewNode(node, key, active, view, step, optional = false) {
    const children = node.all || node.any;
    const rule = node.branches ? "branch" : node.any ? "any" : node.all ? "all" : "leaf";
    const lawQuestion = (node.question || "").trim();
    const question = window.Alltagsfragen?.get(lawQuestion) || lawQuestion;
    const buttonKey = children ? view.pages.find(page => page.key.startsWith(key + "."))?.key : key;
    const jump = active && buttonKey;
    const aria = step === undefined ? "" : ' aria-label="Prüfpunkt ' + (step + 1) + ' öffnen · ' + esc(node.label) + '"';
    let body = "";
    if (children) {
      const groupStatus = M.nodeStatus(node, key, state.answers);
      const decided = node.any ? groupStatus === "yes" : groupStatus === "no";
      body = '<p class="nf-regel">' + (node.any ? pathWords("Eine der Alternativen genügt", "Any one alternative is sufficient") :
        pathWords("Alle Voraussetzungen müssen vorliegen", "All requirements must be met")) +
        '</p><ul>' + children.map((n, i) => overviewNode(n, key + "." + i, active, view, undefined, optional || decided)).join("") + '</ul>';
    } else if (node.branches) {
      body = '<p class="nf-regel">' + pathWords("Welche Variante passt zum Fall?", "Which option fits this case?") +
        '</p>' + overviewBranches(node, key, active, view);
    } else if (question && question !== node.label) {
      body = '<p class="nf-frage">' + esc(question) + '</p>';
    }
    return '<li data-nf-key="' + esc(key) + '" data-nf-regel="' + rule + '">' +
      (node.premise ? '<p class="nf-praemisse">' + pathWords("Annahme für diesen Normalfall", "Assumption for this typical case") + '</p>' : "") +
      '<div class="nf-kopf">' + (jump ? '<button type="button" data-pfad-frage="' + esc(buttonKey) + '"' + aria + '>' +
        esc(node.label) + '</button>' : '<strong>' + esc(node.label) + '</strong>') +
      (active ? overviewStatus(node, key, optional) : "") + '</div>' + body + caseCitation(node) + '</li>';
  }
  function overviewDefenses(view) {
    if (!canCounter()) return "";
    const description = {none: ["Kein Einwand erhoben", "No defense raised"], yes: ["Einwand erhoben", "Defense raised"]}[state.counter] || ["Offen", "Open"];
    const list = state.counter === "yes" ? defenses().filter(d => state.defenses.includes(d.id)) : [];
    return '<section class="nf-einwaende"><div class="nf-kopf"><button type="button" data-pfad-frage="counter-mode">' +
      pathWords("Was spricht gegen den Anspruch?", "What could defeat the claim?") +
      '</button><span class="nf-status">' + pathWords(...description) + '</span></div>' +
      (list.length ? '<ul class="normalfall-liste">' + list.map(d => '<li><strong>' + esc(d.title) + '</strong><ul>' +
        d.checks.map((n, i) => overviewNode(n, "d" + d.id + "-" + i, true, view)).join("") + '</ul></li>').join("") + '</ul>' : "") + '</section>';
  }
  function schutzLinks() {
    if (schema.schutzzweck) return "";
    const law = current.law, id = current.id;
    const link = "#schutzzweck?gesetz=" + encodeURIComponent(law) + "&amp;norm=" + encodeURIComponent(id);
    if (law === "BGB" && id === "823")
      return schema.schutzkatalog ? "" : '<p><a href="#schutzgesetze">Schutzgesetz mit Fundstelle aus dem Katalog auswählen</a> · <a href="#schutzzweck">Individualschutz einer weiteren Vorschrift selbst prüfen</a></p>';
    // A chain such as "§§ 10 ff., 43 GwG" belongs to every provision it names.
    const entries = (window.SCHUTZNORMEN || []).filter((e) =>
      e.law === law &&
      (e.normIds || [e.normId || e.norm.match(/^(?:§+|Art\.)\s*(\d+[a-z]*)/)?.[1]]).includes(id));
    const hits = entries.map((e) => '<li><a href="#schutzgesetze?fall=' + encodeURIComponent(e.id) +
      '">' + esc(e.norm) + '</a> · ' + esc(schutzStatus[e.status]) + '</li>');
    return '<details class="normalfall-schutz"><summary>Individualschutz nach § 823 Abs. 2 BGB</summary>' +
      (hits.length ? '<ul>' + hits.join("") + '</ul>' : "") +
      '<p><a href="' + link + '">Schutzzweck von ' + esc(lawName) + ' selbst prüfen</a></p></details>';
  }
  function fillOverview() {
    const fold = $("normalfall-uebersicht");
    if (!fold?.open) return;
    const target = fold.querySelector(".normalfall-inhalt");
    const previous = target.querySelector(".normalfall-wortlaut")?.open;
    const view = {
      pages: guidedQuestions(),
      folds: new Map([...target.querySelectorAll("details[data-nf-zweig]")].map(el =>
        [el.dataset.nfZweig, {open: el.open, selected: el.dataset.selected === "true"}])),
      previews: new Map([...target.querySelectorAll("select[data-nf-vorschau]")].map(el =>
        [el.dataset.nfVorschau, {index: Number(el.value), chosen: Number(el.dataset.nfAuswahl)}])),
    };
    const checks = schema.checks.map((node, i) => overviewNode(node, "p" + i, true, view, i));
    const [status, message, detail] = result();
    const example = exampleHref();
    // A settled branch can leave the law itself open. In that case there is no
    // hypothetical affirmative result to show for the case as selected.
    const expected = status === "unknown" && nextQuestion() && schema.conclusion;
    const allRequired = checks.length > 1
      ? '<p class="nf-regel">' + pathWords("Diese Hauptpunkte werden zusammen geprüft.", "These main requirements are assessed together.") + '</p>' : "";
    target.innerHTML = '<div class="normalfall-obersatz"><h3>' + pathWords("Prüffrage", "Question to resolve") + '</h3><p>' + esc(schema.obersatz) +
      '</p>' + (example ? '<a class="nf-beispiel" href="' + esc(example) + '">' +
        pathWords("Gelöstes Beispiel ansehen", "View a worked example") + '</a>' : "") +
      '</div><details class="normalfall-wortlaut"' + (previous ? ' open' : '') +
      '><summary>Gesetzeswortlaut · ' + esc(schema.sourceLabel || lawName) + '</summary>' +
      window.Gesetzessprache.render(current.law, current.id, schema.sourceText || norm.text, {
        excerpt: Boolean(schema.sourceText && schema.sourceText !== norm.text),
      }) + '</details><h3>' + (schema.statutory ? 'Prüffragen zum Wortlaut' : 'Merkmale und Fallvarianten') +
      '</h3>' + allRequired + '<ol class="normalfall-liste">' + checks.join("") + '</ol>' + overviewDefenses(view) +
      '<section class="normalfall-ergebnis" data-status="' + status + '"><h3>' + pathWords("Ergebnis für Ihren Fall", "Result for your case") +
      '</h3><strong>' + esc(message) + '</strong><p>' + esc(detail) + '</p>' +
      (expected ? '<details class="nf-rechtsfolge"><summary>' +
        (canCounter() ? pathWords("Was folgt bei erfüllten Voraussetzungen ohne durchgreifenden Einwand?", "What follows if the requirements are met and no defense succeeds?") :
          pathWords("Was folgt, wenn die Voraussetzungen erfüllt sind?", "What follows if the requirements are met?")) +
        '</summary><p>' + esc(expected) + '</p></details>' : "") + '</section>' + schutzLinks();
    target.onchange = event => {
      const key = event.target.dataset.nfVorschau;
      if (!key) return;
      fillOverview();
      [...target.querySelectorAll("select[data-nf-vorschau]")].find(el => el.dataset.nfVorschau === key)?.focus({preventScroll:true});
    };
  }
  const phoneLayout = () => matchMedia("(max-width: 710px), (pointer: coarse) and (max-width: 1024px) and (max-height: 520px)").matches;
  const phoneHeaderBottom = () => phoneLayout() ? document.querySelector(".masthead").getBoundingClientRect().bottom : 0;
  function exampleHref() {
    if (!window.Fallbeispiele?.list().some(item => item.law === current.law &&
      item.id === current.id && item.title === schema.title)) return "";
    const query = new URLSearchParams(location.hash.split("?")[1]);
    query.set("beispiel", "1");
    return address(route) + "?" + query;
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
      esc(activeRule?.basis || lawName) +
      '</div><h1 tabindex="-1">' +
      esc(activeRule?.label || shortTitle(norm)) +
      '</h1></header>' +
      '<div class="fall-details"><details class="telefon-fallfrage"><summary data-de="Frage und Gesetz ansehen" data-en="View the question and its legal basis">Frage und Gesetz ansehen</summary>' +
      '<label for="variant">Welche Frage möchten Sie klären?</label><select id="variant">' +
      variantOptions() +
      "</select>" +
      (activeRule
        ? '<p class="pruefgrundlage">' +
          esc(schema.obersatz) +
          "</p>" +
          normChain()
        : '<details class="click-card"><summary>' +
          (schema.statutory ? "Was wird hier geprüft? (Obersatz und Gesetzestext)" : "Was wird hier geprüft? (Obersatz)") +
          "</summary><p>" +
          esc(schema.obersatz) +
          "</p></details>") +
      '</details><details id="normalfall-uebersicht" class="click-card"><summary>Normalfall auf einen Blick</summary><div class="normalfall-inhalt"></div></details></div>';
    if (schema.schutzkatalog || schema.schutzzweck) {
      const other = schema.schutzkatalog ? '<a href="#schutzzweck">Weitere Vorschrift selbst prüfen</a>' :
        '<a href="#schutzgesetze">Fallgruppe mit Fundstelle auswählen</a>';
      $("subject").insertAdjacentHTML("beforeend", '<p class="step-links">' + other + '</p>');
    }
    $("normalfall-uebersicht").ontoggle = fillOverview;
    $("variant").value = current.v;
    renderChecks();
  }
  function stepCount() {
    return schema.checks.length + Number(canCounter());
  }
  function stepIndex() {
    return Math.max(0, Math.min(state.step || 0, stepCount() - 1));
  }
  // The guided view walks the selected branch one question at a time. Full trees
  // and saved answer keys stay the same for the diagram, menus and relation.
  function guidedQuestions() {
    const pages = [];
    function add(node, key, major, trail, origin) {
      const group = node.all || node.any;
      if (group) {
        const parent = {node, key, label: node.label, rule: node.any ? "Eine Alternative genügt" : "Alle Voraussetzungen erforderlich"};
        group.forEach((child, i) => add(child, key + "." + i, major, [...trail, parent], origin));
        return;
      }
      pages.push({key, major, node, trail, origin, label: node.label});
      if (!node.branches) return;
      const chosen = M.chosenBranch(node, key, state.answers);
      if (chosen?.branch.checks) {
        const parent = {label: chosen.branch.label, variant: true};
        chosen.branch.checks.forEach((child, i) => add(child, chosen.prefix + i, major, [...trail, parent], origin));
      }
    }
    schema.checks.forEach((node, i) => add(node, "p" + i, i, [], current.law));
    if (canCounter()) {
      const major = schema.checks.length;
      pages.push({key: "counter-mode", major, label: "Was spricht gegen den Anspruch?"});
      if (state.counter === "yes") {
        const offered = defenses();
        if (offered.length || state.defenses.length)
          pages.push({key: "counter-choices", major, label: "Einwand auswählen"});
        for (const d of offered.filter(d => state.defenses.includes(d.id)))
          d.checks.forEach((node, i) => add(node, "d" + d.id + "-" + i, major, [{label: d.title}], "BGB"));
      }
    }
    return pages;
  }
  function pageIndex(pages) {
    const major = stepIndex();
    const at = pages.findIndex(p => p.major === major && p.key === state.stepKey);
    return at >= 0 ? at : Math.max(0, pages.findIndex(p => p.major === major));
  }
  function selectStep(step, focus = false, key = "", previous = "") {
    state.step = Math.max(0, Math.min(step, stepCount() - 1));
    state.stepKey = key;
    state.previousQuestion = previous;
    store();
    renderChecks();
    if (focus) {
      const title = $("step-title");
      title?.focus({ preventScroll: true });
      // Keep the new question in view when the previous answer was near the footer.
      if (title && (title.getBoundingClientRect().top < phoneHeaderBottom() ||
          title.getBoundingClientRect().bottom > window.innerHeight * .65))
        title.scrollIntoView({block: "start"});
    }
  }
  function moveQuestion(offset, skipSettled = false) {
    const pages = guidedQuestions(), start = pageIndex(pages);
    let next = start + offset;
    if (offset < 0 && state.previousQuestion) {
      const previous = pages.findIndex(page => page.key === state.previousQuestion);
      if (previous >= 0 && previous < start) next = previous;
    }
    if (skipSettled) {
      // A settled AND/OR group needs no more sibling answers. Its questions
      // remain available through Back, the question menu and the complete tree.
      while (next < pages.length && pages[next].trail?.some(parent => {
        if (!parent.key) return false;
        const value = M.nodeStatus(parent.node, parent.key, state.answers);
        return (parent.node.any && value === "yes") || (parent.node.all && value === "no");
      })) next++;
    }
    if (pages[next]) {
      selectStep(pages[next].major, true, pages[next].key, next > start ? pages[start].key : "");
    }
  }
  function stepHeading(pages, index) {
    const progress = "Prüfpunkt " + (index + 1) + " von " + pages.length;
    return '<div class="fall-fortschritt"><p class="step-count" id="step-title" tabindex="-1">' + progress +
      '</p><label class="fall-sprung"><span class="pfad-wahl">Frage wählen</span><span class="pfad-zaehler" aria-hidden="true">' +
      (index + 1) + ' / ' + pages.length + '</span><select id="fall-schritt" aria-label="Frage wählen">' +
      pages.map((p, i) => '<option value="' + i + '"' + (i === index ? ' selected' : '') + '>' +
        (i + 1) + ' · ' + esc(p.label) + '</option>').join("") +
      '</select></label><progress aria-labelledby="step-title" max="' + pages.length + '" value="' +
      (index + 1) + '"></progress></div>';
  }
  // The compact map uses the same keys as the full tree, so a jump opens the
  // actual question even when it lives in an alternative or a selected defense.
  const pathWords = (de, en) => '<span data-de="' + esc(de) + '" data-en="' + esc(en) + '">' + esc(de) + '</span>';
  function missingState(key) {
    if (!key) return undefined;
    return state.answers[key] === "unknown" || state.answers[key + "-choice"] === -1 ? "unknown" : "open";
  }
  function compactPath(pages, currentKey) {
    const host = $("fall-pruefweg");
    if (!host) return;
    const [tone, title] = result();
    const missing = tone === "unknown" ? nextQuestion() : undefined;
    const missingPage = missing?.startsWith("counter-choice/") ? "counter-choices" : missing;
    const needed = pages.find(page => page.key === missingPage);
    const statusText = {
      yes: ["Ja", "Yes"], no: ["Nein", "No"], disputed: ["Streitig", "Disputed"],
      unknown: ["Unbekannt", "Unknown"], open: ["Unbeantwortet", "Unanswered"],
      chosen: ["Ausgewählt", "Selected"], skipped: ["Nicht erforderlich", "Not required"],
    };
    const marks = {yes: "✓", no: "×", disputed: "±", unknown: "?", chosen: "✓", skipped: "–"};
    function station(key, label, value, number) {
      const current = key === currentKey;
      const isNeeded = key === missingPage;
      return '<button type="button" class="pfad-station" data-pfad-frage="' + esc(key) +
        '" data-stand="' + value + '"' + (isNeeded ? ' data-pfad-ziel' : '') + (current ? ' aria-current="step"' : '') + '>' +
        '<span class="pfad-marke" aria-hidden="true">' + (marks[value] || (isNeeded ? '→' : number)) + '</span>' +
        '<span class="pfad-name">' + esc(label) + '</span><span class="pfad-sr">' +
        pathWords(...statusText[value]) + '</span></button>';
    }
    function pageStation(page, index) {
      const {key, node} = page;
      let value;
      if (key === "counter-mode") value = {none: "no", yes: "yes"}[state.counter];
      else if (key === "counter-choices") value = state.defenses.length ? "chosen" : "";
      else if (node.branches) value = M.chosenBranch(node, key, state.answers) ? "chosen" : "";
      else if (Object.hasOwn(state.answers, key)) value = M.nodeStatus(node, key, state.answers);
      const settled = !value && page.trail?.some(parent => {
        if (!parent.key) return false;
        const status = M.nodeStatus(parent.node, parent.key, state.answers);
        return (parent.node.any && status === "yes") || (parent.node.all && status === "no");
      });
      return station(key, page.label, value || (settled ? "skipped" : missingState(key)), index + 1);
    }
    function branchChoices(page) {
      const chosen = M.chosenBranch(page.node, page.key, state.answers)?.branch;
      const branches = page.node.branches;
      const shown = branches.slice(0, 3);
      if (chosen && !shown.includes(chosen)) shown[shown.length - 1] = chosen;
      const choices = shown.map(branch => {
        const id = branch.id ?? branches.indexOf(branch);
        return '<button type="button" class="pfad-zweig" data-pfad-variante="' + esc(id) +
          '" data-pfad-weiche="' + esc(page.key) + '" aria-pressed="' + (branch === chosen) + '">' +
          '<span class="pfad-name">' + esc(branch.label) + '</span></button>';
      });
      if (shown.length < branches.length) choices.push('<button type="button" class="pfad-zweig" data-pfad-frage="' +
        esc(page.key) + '">' + pathWords("Alle Varianten", "All options") + '</button>');
      return fork(choices, pathWords("Variante", "Option"));
    }
    function fork(children, label) {
      return '<div class="pfad-gabel"><span class="pfad-art">' + label + '</span>' + children.join("") + '</div>';
    }
    // Alternatives share a branching connector. Ordinary requirements lie on
    // the same line. Unchosen case variants remain selectable at their fork.
    function graph(from, until, depth) {
      const parts = [];
      for (let i = from; i < until;) {
        const page = pages[i];
        const alternatives = page.trail?.filter(parent => parent.node?.any) || [];
        const group = alternatives[depth];
        if (group) {
          let end = i + 1;
          while (end < until && pages[end].trail?.some(parent => parent.key === group.key)) end++;
          const lanes = [];
          for (let start = i; start < end;) {
            const branchPrefix = group.key + "." + pages[start].key.slice(group.key.length + 1).split(".")[0];
            let after = start + 1;
            while (after < end && pages[after].key.startsWith(branchPrefix + ".")) after++;
            lanes.push('<span class="pfad-arm">' + graph(start, after, depth + 1) + '</span>');
            start = after;
          }
          parts.push(fork(lanes, pathWords("ODER", "OR")));
          i = end;
        } else {
          parts.push(pageStation(page, i));
          if (page.node?.branches) parts.push(branchChoices(page));
          i++;
        }
      }
      return parts.join("");
    }
    const missingLabel = needed?.label || "Einwand auswählen";
    host.dataset.ergebnis = tone;
    host.innerHTML = '<div class="pfad-kopf"><b id="pfad-titel">' + pathWords("Prüfweg", "Case path") + '</b>' +
      (missing ? '<button type="button" class="pfad-hinweis" data-pfad-fehlt="' + esc(missing) + '">' +
        '<span class="pfad-pfeil" aria-hidden="true">→</span>' +
        '<span>' + (missingState(missing) === "unknown" ? pathWords("Noch unklar", "Still unclear") : pathWords("Hier fehlt noch", "Still needed")) +
        ' · <strong>' + esc(missingLabel) + '</strong></span></button>' :
        '<button type="button" class="pfad-hinweis" data-result>' +
        '<span class="pfad-pfeil" aria-hidden="true">' + (tone === "yes" ? '✓' : tone === "no" ? '×' : 'ⓘ') +
        '</span><span>' + esc(title) + '</span></button>') + '</div>' +
      '<div class="pfad-fenster"><div class="pfad-spur">' + graph(0, pages.length, 0) + '</div></div>';
    // Pan only inside the diagram. In particular, refreshing the result must
    // never scroll the surrounding form or move focus away from an answer.
    const active = host.querySelector('[aria-current="step"]') ||
      [...host.querySelectorAll(".pfad-station")].find(el => el.dataset.pfadFrage === missingPage);
    if (active) {
      const viewport = host.querySelector(".pfad-fenster");
      viewport.scrollLeft = active.getBoundingClientRect().left - viewport.getBoundingClientRect().left -
        Math.max(0, (viewport.clientWidth - active.offsetWidth) / 2);
    }
  }
  function questionTrail(page) {
    if (!page.trail?.length) return "";
    return '<div class="fall-gruppe">' + page.trail.map(parent =>
      '<span>' + esc(parent.label) + (parent.rule ? ' · <span>' + esc(parent.rule) + '</span>' : '') + '</span>'
    ).join(' / ') + '</div>';
  }
  function bindTreeGroups(menus) {
    const groups = [
      ...document.querySelectorAll(
        "#checks [data-tree-group], #counter [data-tree-group]",
      ),
    ];
    const toggle = menus ? $("tree-fold-all") : null;
    const view = data.view || "steps";
    if (!foldPositions.has(state)) foldPositions.set(state, new Map());
    const positions = foldPositions.get(state);
    captureTreePositions = () => {
      // Native toggle events may still be queued when a branch choice
      // immediately rebuilds the panel. Read its current open attributes.
      for (const el of groups)
        positions.set(view + ":" + el.dataset.treeGroup, el.open);
    };
    const updateToggle = () => {
      if (!toggle) return;
      toggle.hidden = !groups.length;
      toggle.textContent = groups.every((el) => el.open)
        ? "Alle einklappen"
        : "Alle öffnen";
    };
    for (const el of groups) {
      el.ontoggle = () => {
        if (!el.isConnected) return;
        positions.set(view + ":" + el.dataset.treeGroup, el.open);
        updateToggle();
      };
    }
    if (toggle) {
      updateToggle();
      toggle.onclick = () => {
        const open = groups.some((el) => !el.open);
        for (const el of groups) {
          el.open = open;
          positions.set(view + ":" + el.dataset.treeGroup, open);
        }
        updateToggle();
      };
    }
    // The shared change handler writes the answer after the panel event.
    // Update the ancestors still on screen if the step did not advance.
    const updateAncestors = (event) => {
      if (!event.target.dataset.answer) return;
      const parent = event.target.closest("[data-tree-group]");
      // A microtask would run between the two handlers of a trusted event,
      // before the document handler has stored the answer.
      setTimeout(() => {
        for (
          let el = parent;
          el?.isConnected;
          el = el.parentElement.closest("[data-tree-group]")
        ) {
          const key = el.dataset.treeGroup,
            node = renderedGroups.get(key);
          const summary = el.firstElementChild;
          const status = M.nodeStatus(node, key, state.answers);
          const badge = summary.querySelector(".tree-status");
          badge.dataset.state = status;
          badge.textContent = statusLabels[status];
          summary.querySelector(".tree-context").textContent = groupContext(
            node,
            key,
          );
        }
      });
    };
    $("checks").onchange = updateAncestors;
    $("counter").onchange = updateAncestors;
  }
  function renderChecks() {
    captureTreePositions();
    renderedGroups.clear();
    const menus = data.view === "menus";
    const toggle =
      '<div class="view-switch" aria-label="Ansicht">' +
      [
        ["steps", "Schritt für Schritt"],
        ["menus", "Alle Fragen"],
      ]
        .map(
          ([v, title]) =>
            '<button type="button" data-view="' +
            v +
            '" aria-pressed="' +
            ((v === "menus") === menus) +
            '">' +
            title +
            "</button>",
        )
        .join("") +
      "</div>";
    const pages = guidedQuestions();
    const index = menus ? -1 : pageIndex(pages);
    const page = pages[index];
    const last = index === pages.length - 1;
    const back = '<button type="button" data-step="back"' + (index === 0 ? " disabled" : "") + '>Zurück</button>';
    const next = last ? '<button type="button" data-result>Zum Ergebnis</button>' :
      '<button type="button" data-step="next">Weiter</button>';
    const navigation = '<nav class="stepper" aria-label="Prüfpunkte">' + back + next + '</nav>';
    const disputeOption = '<label class="answer-options"><input type="checkbox" id="show-disputed"' +
      (data.showDisputed ? " checked" : "") + '>„Streitig“ als Antwort anbieten</label>';
    $("counter").innerHTML = "";
    if (menus) {
      $("checks").innerHTML = '<nav id="fall-pruefweg" aria-labelledby="pfad-titel"></nav><div class="answer-view">' + toggle + '</div>' +
        '<div class="tree-heading"><h2>Voraussetzungen</h2><button type="button" id="tree-fold-all" title="Alle Merkmalsgruppen öffnen oder einklappen" hidden></button></div>' +
        shortcutHtml() + schema.checks.map((n, i) => row(n, "p" + i)).join("");
      renderCounter();
    } else if (page) {
      const header = stepHeading(pages, index);
      const question = page.node ? questionTrail(page) + row(page.node, page.key, page.origin, true, page.trail?.at(-1)) : "";
      const main = page.key.startsWith("p");
      const settings = '<div class="answer-view">' + toggle + disputeOption + '</div>';
      const extra = index === 0 ? shortcutHtml() : "";
      $("checks").innerHTML = '<div class="fall-fragekarte">' + header + '<nav id="fall-pruefweg" aria-labelledby="pfad-titel"></nav>' +
        (main ? question + navigation : "") + '</div>' + (main ? settings + extra : "");
      if (!main) {
        if (page.node) $("counter").innerHTML = '<div class="fall-einwandfrage">' + question + '</div>';
        else renderCounter(page.key);
        $("counter").insertAdjacentHTML("beforeend", navigation + settings);
      }
    }
    if (menus || last) $("counter").insertAdjacentHTML("beforeend", companion());
    bindTreeGroups(menus);
    compactPath(pages, page?.key);
  }
  function canCounter(
    model = schema,
    law = current.law,
    area = scope,
    id = current.id,
  ) {
    if (model.schutzzweck) return false;
    // A path registered as a defence, classification or procedural question
    // (claim: false) never gets counter-rights from the wording of its title.
    const registered = window.GrundlagenWahl?.match(
      law,
      id,
      models(law, id).indexOf(model),
    );
    // Einwendungen, Einreden und Wirksamkeitsfragen sind selbst Gegenrechte, keine Ansprüche.
    if (registered?.claim === false || registered?.domain === "zivilfragen")
      return false;
    if (law === "WEG" || law === "AGG")
      return !!window.Fallrelation?.isClaim(model, law, id);
    if (
      area !== "civil" ||
      [
        "ZPO",
        "GVG",
        "RVG",
        "GKG",
        "FamGKG",
        "GNotKG",
        "JVEG",
        "GvKostG",
        "ArbGG",
        "FamFG",
        "PatKostG",
      ].includes(law)
    )
      return false;
    return (
      window.Fallrelation?.isClaim(model, law, id) ||
      /anspruch|verlangen|fordern|ersatz|erstatt|herausgabe|forderung|zahlung|nacherfüllung|nachlieferung/i.test(
        model.obersatz + " " + model.title,
      )
    );
  }
  function defenses(law = current.law, id = current.id, model = schema) {
    return window.gegenrechteFuer(law, id, model);
  }
  function renderCounter(single = "") {
    if (!canCounter()) {
      $("counter").innerHTML = "";
      return;
    }
    const list = defenses();
    const selected = list.filter((d) => state.defenses.includes(d.id));
    const earlier = state.defenses.filter(
      (id) => !list.some((d) => d.id === id),
    );
    $("counter").innerHTML =
      '<section class="click-card"><h2>Was spricht gegen den Anspruch?</h2>' +
      (single === "counter-choices" ? "" : '<label for="counter-mode">Beruft sich die Gegenseite auf einen Einwand?</label><select id="counter-mode">' +
      option("", "Unbekannt") +
      option("none", "Nein") +
      option("yes", "Ja") +
      "</select>") +
      (state.counter === "yes" && !list.length
        ? "<p>Für diesen Einwand sind keine Fragen hinterlegt. Seine Wirkung auf den Anspruch bleibt offen.</p>"
        : "") +
      (single !== "counter-mode" && state.counter === "yes" && (list.length || earlier.length)
        ? '<fieldset class="click-legend"><legend>Welche Einwendungen oder Einreden bringt sie vor?</legend>' +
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
          earlier
            .map((id) => {
              const saved = bgbDefenses.find((d) => d.id === id);
              return (
                '<label><input type="checkbox" checked data-defense="' +
                esc(id) +
                '">Frühere Zuordnung · ' +
                esc(saved?.title || id) +
                " · Zuordnung zum Anspruch offen</label>"
              );
            })
            .join("") +
          "</fieldset>" +
          (single ? [] : selected)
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
    if (single !== "counter-choices") $("counter-mode").value = state.counter;
  }
  function result() {
    return assessmentResult(schema, state, current.law, current.id);
  }
  function assessmentResult(schema, state, law, id) {
    const value = M.groupStatus(schema.checks, "p", state.answers);
    if (
      value === "no" &&
      schema.checks.some(
        (node, i) =>
          node.premise && M.nodeStatus(node, "p" + i, state.answers) === "no",
      )
    ) {
      return [
        "no",
        "Diese Fallvariante trifft nicht zu",
        "Nach Ihren Angaben passt die gewählte Fallvariante hier nicht.",
      ];
    }
    if (value === "no")
      return [
        "no",
        "Voraussetzung verneint",
        M.conclusionFor(schema, state.answers, "no") ||
          "Nach Ihren Antworten fehlt mindestens eine notwendige Voraussetzung.",
      ];
    const base = schema.grundergebnis;
    const initialFinding =
      base &&
      schema.checks[base.index] &&
      M.nodeStatus(
        schema.checks[base.index],
        "p" + base.index,
        state.answers,
      ) === "yes"
        ? base.text + " "
        : "";
    if (value === "unknown") {
      // A selected branch that ends without a decision explains why nothing is left to answer.
      const openBranches = (node, key) => {
        if (node.branches) {
          const selected = M.chosenBranch(node, key, state.answers);
          if (!selected) return [];
          const { branch, prefix } = selected;
          if (branch.outcome === "unknown" && branch.note) return [branch.note];
          return (branch.checks || []).flatMap((n, i) => openBranches(n, prefix + i));
        }
        return (node.any || node.all || []).flatMap((n, i) => openBranches(n, key + "." + i));
      };
      const reasons = schema.checks.flatMap((node, i) => openBranches(node, "p" + i));
      return [
        "unknown",
        "Ergebnis liegt noch nicht vor.",
        initialFinding +
          (reasons.length ? reasons.join(" ") : "Für das Ergebnis ist noch mindestens eine Frage offen."),
      ];
    }
    if (value === "disputed")
      return [
        "disputed",
        "Ein entscheidender Punkt ist streitig",
        initialFinding +
          "Das Ergebnis hängt davon ab, wie der streitige Punkt geklärt wird.",
      ];
    if (
      canCounter(schema, law, M.scope(law), id) &&
      (!state.counter || (state.counter === "yes" && !state.defenses.length))
    )
      return [
        "unknown",
        "Ergebnis liegt noch nicht vor.",
        "Die Voraussetzungen sind erfüllt. Prüfen Sie noch, ob die Gegenseite einen Einwand erhebt und ob er greift.",
      ];
    if (canCounter(schema, law, M.scope(law), id) && state.counter === "yes") {
      const clauses = defenses(law, id, schema)
        .filter((d) => state.defenses.includes(d.id))
        .map((d) => ({
          value: M.groupStatus(d.checks, "d" + d.id + "-", state.answers),
          d,
        }));
      if (clauses.length !== new Set(state.defenses).size)
        return [
          "unknown",
          "Ergebnis liegt noch nicht vor.",
          "Die Zuordnung eines früher erfassten Gegenrechts zur aktuellen Anspruchsgrundlage ist offen.",
        ];
      if (clauses.some((c) => c.value === "unknown"))
        return [
          "unknown",
          "Ergebnis liegt noch nicht vor.",
          "Mindestens ein Einwand ist noch zu prüfen.",
        ];
      if (clauses.some((c) => c.value === "disputed"))
        return [
          "disputed",
          "Ein Einwand ist streitig",
          "Es ist noch zu klären, was in Bezug auf den Einwand tatsächlich passiert ist.",
        ];
      const established = clauses.filter((c) => c.value === "yes");
      if (established.length)
        return [
          "defense",
          "Ein Einwand greift nach Ihren Angaben",
          established.map((c) => c.d.conclusion).join(" "),
        ];
    }
    return [
      "yes",
      "Die geprüften Voraussetzungen sind erfüllt",
      schema.statutory
        ? "Nach Ihren Angaben ist diese Vorschrift auf den Fall anwendbar."
        : M.conclusionFor(schema, state.answers),
    ];
  }
  function activeChoices(node, key) {
    if (node.branches) {
      const selected = M.chosenBranch(node, key, state.answers);
      if (!selected) return [];
      const { branch, prefix } = selected;
      const description = [node.label, branch.label].map(esc).join(" · ");
      const note =
        branch.outcome && branch.note ? " — " + esc(branch.note) : "";
      return [
        description + note,
        ...(branch.checks || []).flatMap((n, i) =>
          activeChoices(n, prefix + i),
        ),
      ];
    }
    return (node.any || node.all || []).flatMap((n, i) =>
      activeChoices(n, key + "." + i),
    );
  }
  function focusQuestion(key) {
    const main = /^p(\d+)/.exec(key);
    if (data.view !== "menus") selectStep(main ? Number(main[1]) : schema.checks.length, false,
      key.startsWith("counter-choice/") ? "counter-choices" : key);
    let target;
    if (key === "counter-mode") target = $("counter-mode");
    else if (key === "counter-choices") target = $("counter").querySelector("[data-defense]");
    else if (key.startsWith("counter-choice/")) {
      const id = key.slice("counter-choice/".length);
      target = Array.from($("counter").querySelectorAll("[data-defense]")).find(el => el.dataset.defense === id);
    } else target = $("merkmal-" + key);
    if (!target) return;
    for (let group = target.closest("details"); group; group = group.parentElement?.closest("details"))
      group.open = true;
    const branch = target.matches(".decision-fold") ? target.querySelector("[data-branch]") : null;
    const control = branch || (target.matches("input,select") && target) || target.querySelector("input:checked") ||
      target.querySelector("select, input[type=radio], summary, button") || target;
    if (control === target && !control.matches("input,select")) control.tabIndex = -1;
    control.focus({ preventScroll: true });
    (branch || target).scrollIntoView({ block: "center" });
  }
  // Follow only unresolved model groups and the selected case variant. A fixed
  // open outcome (e.g. unsettled law) has no question the user could answer.
  function openIn(nodes, prefix, respectPremises, answers = state.answers) {
    const status = (node, i) => M.nodeStatus(node, prefix + i, answers);
    const premiseFirst = respectPremises && nodes.some((node, i) => node.premise && status(node, i) !== "yes");
    for (const [i, node] of nodes.entries()) {
      if ((premiseFirst && !node.premise) || status(node, i) !== "unknown") continue;
      const key = prefix + i;
      let next;
      if (node.branches) {
        const selected = M.chosenBranch(node, key, answers);
        if (!selected) return key;
        if (selected.branch.checks) next = openIn(selected.branch.checks, selected.prefix, true, answers);
      } else if (node.all || node.any) next = openIn(node.all || node.any, key + ".", false, answers);
      else return key;
      if (next) return next;
    }
  }
  function nextQuestion() {
    const status = M.groupStatus(schema.checks, "p", state.answers);
    if (status === "unknown") return openIn(schema.checks, "p", true);
    if (status !== "yes" || !canCounter()) return;
    if (!state.counter) return "counter-mode";
    if (state.counter !== "yes") return;
    const offered = defenses();
    const earlier = state.defenses.find(id => !offered.some(d => d.id === id));
    if (earlier !== undefined) return "counter-choice/" + earlier;
    if (!state.defenses.length) return offered.length ? "counter-choice/" + offered[0].id : undefined;
    for (const d of offered) {
      if (state.defenses.includes(d.id) && M.groupStatus(d.checks, "d" + d.id + "-", state.answers) === "unknown") {
        const key = openIn(d.checks, "d" + d.id + "-", true);
        if (key) return key;
      }
    }
  }
  function followupsFor(path, model, caseState, tone) {
    const last = path.at(-1);
    return window.Folgepruefung.passend(last.law, last.id, model, caseState.answers, tone).map(item => ({
      ...item, href: address(linkedPath(path, frame(item.law, item.norm, item.variant, "folge-" + item.id))),
    }));
  }
  function renderFollowups(items) {
    $("folgepruefungen").hidden = !items.length;
    const previous = new Set(Array.from($("folge-ziele").querySelectorAll?.("details[open]") || [], el => el.dataset.grund));
    $("folge-ziele").innerHTML = items.map(item => {
      const reasons = item.reasons.map(reason => "<li><span>" + esc(reason.label) +
        "</span>" + (reason.value ? " · <b>" + esc(reason.value) + "</b>" : "") + "</li>").join("");
      return '<li class="folgekarte"><a id="folge-' + esc(item.id) + '" href="' + esc(item.href) +
        '"><span class="folge-zitat">' + esc(item.citation) + '</span><strong>' + esc(item.label) +
        '</strong></a><details data-grund="' + esc(item.id) + '"' + (previous.has(item.id) ? " open" : "") +
        '><summary>Warum diese Frage?</summary><ul>' + reasons + '</ul><p>' + esc(item.note) + '</p></details></li>';
    }).join("");
  }
  function outcome() {
    fillOverview();
    const [tone, title, detail] = result();
    const previousReason = $("outcome").querySelector("#ergebnisgrund");
    const keepReasonOpen = previousReason?.open && previousReason.dataset.case === address(route);
    // Phones show the status column at the end of the page; the strip keeps the result in view.
    const strip = $("result-strip");
    if (strip) {
      strip.hidden = false;
      strip.className = "result-strip " + tone;
      $("strip-result").textContent = tone === "unknown" ? "Ergebnis offen" : title;
    }
    const pending = tone === "unknown" && nextQuestion();
    const choices = schema.checks.flatMap((node, i) =>
      activeChoices(node, "p" + i),
    );
    const people = names().filter(Boolean).map(esc).join(" · ");
    $("outcome").innerHTML =
      '<div class="ergebnis-kopf"><span>Ergebnis</span><h2>' +
      esc(lawName) +
      "</h2></div>" +
      (people ? '<p class="ergebnis-parteien">' + people + "</p>" : "") +
      '<div class="click-result ' +
      tone +
      '"><strong>' +
      esc(title) +
      "</strong>" +
      (pending && detail === "Für das Ergebnis ist noch mindestens eine Frage offen."
        ? "" : "<p>" + esc(detail) + "</p>") +
      "</div>" +
      (window.Ergebnisgrund ? '<details id="ergebnisgrund"><summary>Wie ergibt sich das Ergebnis?</summary></details>' : "") +
      (choices.length
        ? '<details class="click-card"><summary>Gewählte Prüfzweige</summary><ul>' +
          choices.map((choice) => "<li>" + choice + "</li>").join("") +
          "</ul></details>"
        : "");
    const reason = $("outcome").querySelector("#ergebnisgrund");
    if (reason) {
      reason.dataset.case = address(route);
      function showReason() {
        if (!reason.open || reason.querySelector("ul")) return;
        const list = document.createElement("ul");
        const proof = window.Ergebnisgrund.explain(schema, state, tone, canCounter() ? defenses() : null);
        window.Ergebnisgrund.render(list, proof);
        reason.append(list);
      }
      reason.addEventListener("toggle", showReason);
      if (keepReasonOpen) {
        reason.open = true;
        showReason();
      }
    }
    const followups = followupsFor(route, schema, state, tone);
    renderFollowups(followups);
    $("strip-folgen").hidden = !followups.length;
    if (followups.length)
      $("outcome").insertAdjacentHTML("beforeend", '<button type="button" class="secondary" data-zu-folgen>Folgeprüfungen ansehen</button>');
    if (pending)
      $("outcome").insertAdjacentHTML("beforeend", '<button type="button" class="secondary" data-offene-frage="' +
        esc(pending) + '">Zur offenen Frage</button>');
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
    const references = (schema.sources || []).filter(
      (ref) => ref?.label && sourceHref(ref.url),
    );
    const extra = references.length
      ? '<details class="click-card"><summary>Weitere Quellen zu dieser Prüfung</summary><ul>' +
        references
          .map(
            (ref) =>
              '<li><a href="' +
              esc(ref.url) +
              '" target="_blank" rel="noreferrer">' +
              esc(ref.label) +
              "</a></li>",
          )
          .join("") +
        "</ul></details>"
      : "";
    $("source").innerHTML =
      (norm.note
        ? '<details class="click-card" open><summary>Geltungshinweis</summary><p>' +
          esc(norm.note) +
          "</p></details>"
        : "") +
      '<details class="click-card"><summary>Gesetzestext und Quelle</summary>' +
      window.Gesetzessprache.render(current.law, current.id, norm.text) +
      '<p class="muted">' +
      esc(Array.isArray(stand) ? stand.join(" ") : stand) +
      '</p><a href="' +
      esc(url) +
      '" rel="noreferrer" target="_blank">Amtliche Quelle öffnen</a></details>' + extra +
      (current.law === "BGB"
        ? '<a href="' +
          (document.documentElement.dataset.offline
            ? "#detail/"
            : "detail.html#") +
          encodeURIComponent(current.id) +
          (schema.ergaenzung && !schema.schutzzweck
            ? "?fachpfad=" + encodeURIComponent(schema.title)
            : "") +
          '">BGB-Detailansicht mit Fallnotizen</a>'
        : "");
  }
  function caseList() {
    const list = bookmarks(),
      currentUrl = address(route);
    const roles = M.areas[scope].roles;
    const count = (data.caseCounts ||= {})[caseScope()] || 1;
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
    const chainRole = $("chain-role");
    if (!chainRole) return;
    if (["StPO", "ZPO", "VwVfG"].includes(current.law))
      chainRole.value = "Verfahren";
    if (
      scope === "civil" &&
      ["weg", "agg"].includes(activeRule?.domain) &&
      !activeRule.claim
    ) {
      const procedural =
        (current.law === "WEG" && ["43", "44", "45"].includes(current.id)) ||
        schema.relationsprofil === "prozessfrage";
      chainRole.value = procedural ? "Verfahren" : "Ergänzende Norm";
    }
  }
  // Arrow keys explore a native radio group. A pointer selection or Space can
  // still advance immediately once a primary step has been decided.
  let navigatingAnswers = false;
  document.addEventListener("keydown", (event) => {
    navigatingAnswers =
      event.key.startsWith("Arrow") &&
      event.target.matches('input[type="radio"][data-answer]');
  });
  document.addEventListener("keyup", () => {
    navigatingAnswers = false;
  });
  document.addEventListener("pointerdown", () => {
    navigatingAnswers = false;
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.id === "case-number") {
      data.activeCases[caseScope()] = Number(el.value);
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
      go(linkedPath(route, frame(current.law === "StGB" ? "StPO" : "StGB", el.value)));
    } else if (el.id === "variant") {
      go(linkedPath(route.slice(0, -1), { ...current, v: Number(el.value) }));
    } else if (el.id === "fall-schritt") {
      const page = guidedQuestions()[Number(el.value)];
      if (page) selectStep(page.major, true, page.key);
    } else if (el.id === "show-disputed") {
      data.showDisputed = el.checked;
      store();
      renderChecks();
      $("show-disputed")?.focus({ preventScroll: true });
    } else if (el.dataset.schutzFilter) {
      schutzFilter.set(state, el.value);
      renderChecks();
      $("checks").querySelector("[data-schutz-filter]")?.focus({ preventScroll: true });
    } else if (el.dataset.branch) {
      setBranch(el);
    } else if (el.dataset.answer) {
      writeAnswer(el.dataset.answer, el.value);
      if (el.value === "unknown") {
        const help = el.closest(".click-row")?.querySelector(".help");
        if (help) help.open = true;
      }
      store();
      outcome();
      const pages = guidedQuestions();
      compactPath(pages, data.view === "menus" ? el.dataset.answer : pages[pageIndex(pages)]?.key);
      if ($("shortcut")) $("shortcut").hidden = !shortcut()?.available;
      if (
        data.view !== "menus" &&
        el.value !== "unknown" &&
        !navigatingAnswers
      ) {
        moveQuestion(1, true);
      }
    } else if (el.id === "counter-mode") {
      state.counter = el.value;
      store();
      renderChecks();
      outcome();
    } else if (el.dataset.defense) {
      state.defenses = state.defenses.filter((id) => id !== el.dataset.defense);
      if (el.checked) state.defenses.push(el.dataset.defense);
      store();
      renderChecks();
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
  function setBranch(el) {
    const node = renderedGroups.get(el.dataset.branch);
    const selected = node?.branches.find((branch) => branch.id === el.value);
    state.answers[el.dataset.branch + "-choice"] = selected?.id ?? Number(el.value);
    store();
    renderChecks();
    outcome();
    const choices = [...document.querySelectorAll("[data-branch]")];
    choices
      .find(
        (n) =>
          n.dataset.branch === el.dataset.branch &&
          (n.tagName === "SELECT" || n.value === el.value),
      )
      ?.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    if (e.target.matches('input[data-answer][value="unknown"]')) {
      const details = e.target.closest(".click-row")?.querySelector(".help");
      if (details) details.open = true;
    }
    const el = e.target.closest("button");
    if (!el) return;
    if (el.dataset.fristMerken || el.dataset.fristLoesen) {
      const key = el.dataset.fristMerken || el.dataset.fristLoesen;
      if (el.dataset.fristMerken) (state.deadlines ||= {})[key] = feeRecord().deadline;
      else if (state.deadlines) delete state.deadlines[key];
      store();
      renderChecks();
      const replacement = document.querySelector('[data-frist-loesen="' + key + '"], [data-frist-merken="' + key + '"]');
      if (replacement) {
        replacement.closest("details").open = true;
        replacement.focus();
      }
      return;
    }
    if (el.dataset.pfadFehlt || el.dataset.pfadFrage || el.dataset.pfadWeiche) {
      const key = el.dataset.pfadFehlt || el.dataset.pfadFrage || el.dataset.pfadWeiche;
      focusQuestion(key);
      if (el.hasAttribute("data-pfad-variante"))
        setBranch({dataset: {branch: key}, value: el.dataset.pfadVariante});
    } else if (el.hasAttribute("data-zu-folgen")) {
      $("folge-titel").focus({preventScroll: true});
      $("folgepruefungen").scrollIntoView({block: "start"});
    } else if (el.dataset.offeneFrage) {
      focusQuestion(el.dataset.offeneFrage);
    } else if (el.dataset.caseView) {
      const settings = feeStateFor(feeRecord());
      const mode = el.dataset.caseView;
      settings.open = mode === "both";
      const court = settings.court ?? suggestedCourt();
      store();
      history.replaceState(null, "", address(route) + viewSuffix(mode, court));
      updateCaseModules();
      if (mode !== "law") $("case-court").scrollIntoView({ block: "nearest" });
    } else if (el.dataset.view) {
      data.view = el.dataset.view;
      store();
      renderChecks();
      document
        .querySelector('[data-view="' + data.view + '"]')
        .focus({ preventScroll: true });
    } else if (el.dataset.branch) {
      setBranch(el);
    } else if (el.dataset.step) {
      moveQuestion(el.dataset.step === "next" ? 1 : -1);
    } else if (el.hasAttribute("data-result")) {
      $("outcome").tabIndex = -1;
      $("outcome").focus();
      $("outcome").scrollIntoView({ block: "center" });
    } else if (el.id === "new-case") {
      const area = caseScope();
      const number = (data.caseCounts[area] || 1) + 1;
      data.caseCounts[area] = number;
      data.activeCases[area] = number;
      store();
      load();
    } else if (el.id === "shortcut") {
      const choice = shortcut();
      if (choice?.available) {
        choice.pending.forEach(key => writeAnswer(key, "yes"));
        if (data.view !== "menus") {
          const missing = schema.checks.findIndex(
            (n, i) => M.nodeStatus(n, "p" + i, state.answers) === "unknown",
          );
          state.step = missing >= 0 ? missing : stepCount() - 1;
          state.stepKey = "";
        }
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
      const voice = localVoice();
      if (!voice) return;
      spoken.voice = voice;
      spoken.lang = voice.lang;
      window.speechSynthesis.speak(spoken);
    }
  });
  function openRelation(trigger) {
    if (neutralStart()) {
      if (intakeRoute()?.example && document.querySelector("[data-intake-relation]")) {
        document.querySelector("[data-intake-relation]").click();
        return;
      }
      // On the wizard's result page the relation of the selected check is meant.
      if (wizardRoute() !== null && $("wegweiser-relation")) {
        $("wegweiser-relation").click();
        return;
      }
      if (directHomes.has(location.hash) || location.hash === "#beispiele" || intakeRoute()) {
        const chosen = homeRules?.selection();
        if (chosen) {
          pendingRelation = true;
          selectRule(chosen);
        } else
          window.Relationsdialog.open({
            title: "Rechtsgrundlage für die Relation",
            trigger,
            render(host) {
              window.GrundlagenWahl.mount(host, {
                prefix: "relationsgrundlagen",
                domain: $("grundlagen-area")?.value || "bgb",
                onOpen(item) {
                  pendingRelation = true;
                  selectRule(item);
                },
              });
            },
          });
        return;
      }
      window.Relationsdialog.open({
        title: "Fall für die Relation auswählen",
        trigger,
        render(host) {
          const chooser = window.SemantikStart.mount(host, {
            onOpen(selection) {
              pendingRelation = true;
              openSelection(selection);
            },
            onGuide(area) {
              pendingRelation = true;
              location.hash = "#start-" + area;
            },
          });
          window.SemantikStart.reset(host);
          if (wizardRoute() === null) chooser.resumeFrom($("semantic-home"));
          return () => {
            if (neutralStart() && wizardRoute() === null)
              semanticHome?.resumeFrom(host);
          };
        },
      });
      return;
    }
    if ($("case-workspace").classList.contains("guiding")) {
      const guide = $("fact-start"),
        parent = guide.parentNode,
        next = guide.nextSibling;
      window.Relationsdialog.open({
        title: "Sachverhalt für die Relation auswählen",
        trigger,
        render(host) {
          host.append(guide);
          return () => parent.insertBefore(guide, next);
        },
      });
      return;
    }
    const settings = feeRecord(),
      paths = new Map();
    function include(path, role) {
      if (!path?.length || M.scope(path[0].law) !== caseScope()) return;
      const value = address(path);
      if (paths.has(value)) return;
      const last = path.at(-1),
        title = models(last.law, last.id)[last.v].title;
      paths.set(value, {
        path,
        value,
        label: role + " · " + M.citation(last.law, last.id) + " · " + title,
      });
    }
    include(route, "Aktuelle Prüfung");
    for (let i = route.length - 1; i > 0; i--)
      include(route.slice(0, i), "Übergeordnete Prüfung");
    for (const item of bookmarks())
      include(parse(item.url), item.role || "Prüfkette");
    for (const item of settings.links || []) {
      if (
        !M.lookup(item.law, item.id) ||
        !models(item.law, item.id)[item.variant]
      )
        continue;
      const f = frame(item.law, item.id, item.variant);
      include(relatedPath(f), "Weitere Rechtsfrage");
    }
    function relationHref(value, law, id, key, refVariant) {
      if (!M.lookup(law, id)) return;
      const path = paths.get(value).path;
      const variant =
        Number.isInteger(refVariant) && models(law, id)[refVariant]
          ? refVariant
          : M.defaultIndex(law, id);
      const from = key && validOrigin(key) ? key : "";
      const next = linkedPath(path, frame(law, id, variant, from));
      const suffix = courtWidget
        ? viewSuffix("both", courtWidget.getState().court)
        : "";
      return address(next) + suffix;
    }

    function openFollowup(dest) {
      if (!dest) return;
      pendingRelation = true;
      if (location.hash === dest) load();
      // The target takes the place of the dialog's own history entry.
      else if (window.Relationsdialog.takeEntry()) location.replace(dest);
      else location.hash = dest;
    }
    window.Fallrelation.open({
      trigger,
      entries: [...paths.values()],
      parties: names(),
      caseLabel: "Fall " + fileIndex(),
      mode: $("case-workspace").classList.contains("only-court")
        ? "costs"
        : $("case-court").hidden
          ? "law"
          : "both",
      courtAnswers: courtWidget?.getState() || {},
      get(value) {
        const path = paths.get(value).path,
          last = path.at(-1);
        const model = models(last.law, last.id)[last.v];
        const matches = settings.links?.some(
          (item) =>
            item.law === last.law &&
            item.id === last.id &&
            item.variant === last.v,
        );
        const topic = matches ? settings.topic : null;
        // Earlier cases stored the semantic topic but had no separate procedure field.
        const oldContext =
          topic &&
          window.SemantikStart.examples
            .flatMap((group) => group.cases)
            .find((item) => item.id === topic);
        const procedure =
          topic &&
          (settings.relationProcedure ??
            oldContext?.procedure ??
            (topic.startsWith("verfahren-") ? topic.slice(10) : null));
        const caseState = record(path);
        return {
          state: caseState,
          followups: followupsFor(path, model, caseState, assessmentResult(model, caseState, last.law, last.id)[0]),
          schema: model,
          law: last.law,
          id: last.id,
          scope: M.scope(last.law),
          procedure,
          topic,
          mountCareGrade:
            hasCareGrade(last.law, last.id) && window.PflegegradHilfe
              ? (host) => mountCareGrade(host, slot())
              : null,
          defenses: defenses(last.law, last.id, model),
          counterAvailable: canCounter(
            model,
            last.law,
            M.scope(last.law),
            last.id,
          ),
          save: store,
          refresh() {
            store();
            if (value === address(route)) {
              renderChecks();
              outcome();
            }
          },
        };
      },
      normHref(...args) {
        const address = relationHref(...args);
        return (
          address &&
          address + (address.includes("?") ? "&" : "?") + "relation=1"
        );
      },
      onNorm(...args) { openFollowup(relationHref(...args)); },
      onFollowup: openFollowup,
    });
  }
  // The diagram edits the same case record as the stepper, menus and relation.
  function writeAnswer(key, value, target = state) {
    if (value === "") delete target.answers[key];
    else target.answers[key] = value;
    if (target.relation?.facts?.[key]) delete target.relation.facts[key].allegation;
  }
  function intakeTarget(example) {
    if (!window.NORMALFALL_BEISPIELE?.includes(example) || !example.intake) return null;
    const variants = models(example.law, example.id);
    const v = variants.findIndex(path => path.title === example.title);
    if (v < 0) return null;
    const model = variants[v];
    // Submitting a fact may never select a branch or establish an entire group.
    for (const {key} of example.intake.questions) {
      if (!/^p\d+(?:\.\d+)*$/.test(key)) return null;
      const [top, ...rest] = key.slice(1).split(".");
      let node = model.checks[top];
      for (const index of rest) node = (node?.any || node?.all)?.[index];
      if (!node || node.branches || node.any || node.all ||
          !example.facts.some(f => f.key === key && f.label === node.label)) return null;
    }
    return {path: [frame(example.law, example.id, v)], model};
  }
  window.KlickWorkflow = {
    intakeExisting(example) {
      const target = intakeTarget(example);
      if (!target) return {};
      const saved = record(target.path, false)?.answers || {};
      return Object.fromEntries(example.intake.questions.filter(q => Object.hasOwn(saved, q.key))
        .map(q => [q.key, saved[q.key]]));
    },
    startIntake(example, answers, {relation = false} = {}) {
      const target = intakeTarget(example);
      if (!target || !answers || typeof answers !== "object") return false;
      const fields = Object.entries(answers);
      if (fields.some(([key, value]) => !example.intake.questions.some(q => q.key === key) ||
        !["yes", "no", "unknown"].includes(value))) return false;
      const saved = record(target.path);
      for (const [key, value] of fields) writeAnswer(key, value, saved);
      const {checks} = target.model;
      const verdict = M.groupStatus(checks, "p", saved.answers);
      const next = verdict === "unknown" ? openIn(checks, "p", true, saved.answers) : undefined;
      const decided = checks.findIndex((node, i) => M.nodeStatus(node, "p" + i, saved.answers) === "no");
      saved.step = next ? Number(/^p(\d+)/.exec(next)[1]) : decided >= 0 ? decided : checks.length;
      saved.stepKey = next || "";
      saved.previousQuestion = "";
      data.view = "steps";
      store();
      focusRule = true;
      pendingRelation = relation;
      go(target.path);
      return true;
    },
    home() {
      if (!neutralStart()) return null;
      return {
        tokens: wizardRoute() || [],
        domain: $("grundlagen-area")?.value,
        selected: homeRules?.selection(),
        selectRule,
        openSelection,
      };
    },
    assessment() {
      if (!route.length || neutralStart()) return null;
      const refresh = () => {
        store();
        renderChecks();
        outcome();
        window.dispatchEvent(new CustomEvent("workflow:casechange", { detail: state }));
      };
      const finding = result();
      const nextMissingKey = finding[0] === "unknown" ? nextQuestion() : undefined;
      return {
        nextMissingKey, nextMissingState: missingState(nextMissingKey),
        schema, state, lawName, law: current.law, routeKey: address(route), result: finding, chain: chainEntries(),
        followups: followupsFor(route, schema, state, finding[0]),
        addNorm() {
          if (window.Relationsdialog.isOpen()) window.Relationsdialog.dismiss();
          window.Folgeauswahl.focus();
        },
        trail: route.slice(0, -1).map((part, i) => ({
          label: M.citation(part.law, part.id) + " · " + models(part.law, part.id)[part.v].title,
          go: () => go(route.slice(0, i + 1)),
        })),
        variants: models(current.law, current.id).map((path, v) => ({
          label: path.title, current: v === current.v, go: () => go(linkedPath(route.slice(0, -1), { ...current, v })),
        })),
        defenses: canCounter() ? defenses() : null,
        sourceHtml(item) { return caseCitation(item) + branchSource(item.source, item.sourceNote); },
        references(node, key, origin) {
          const refs = [...new Set([node.ref, ...(node.refs || [])].filter(Boolean))];
          return refs.flatMap((raw) => {
            const dest = refFor(raw, node, origin);
            return dest ? [{ label: M.citation(dest.law, dest.id), go: () => go(linkedPath(route, { ...dest, from: key })) }] : [];
          });
        },
        reveal: focusQuestion,
        answer(key, value) { writeAnswer(key, value); refresh(); },
        choose(key, value) { state.answers[key + "-choice"] = value; refresh(); },
        counter(value) { state.counter = value; refresh(); },
        defense(id) {
          state.defenses = state.defenses.includes(id)
            ? state.defenses.filter((item) => item !== id) : [...state.defenses, id];
          refresh();
        },
      };
    },
  };
  if (window.Fallrelation) {
    for (const id of ["show-relation", "result-relation", "strip-relation"])
      $(id).onclick = () => openRelation($(id));
  }
  window.Einstiegsstart?.fertig();
  window.addEventListener("hashchange", load);
  load();
})();
