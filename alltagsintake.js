// A situation selects a legal issue. Only answers the person actually gives
// are submitted to the assessment. The facts in the worked example stay separate.
(() => {
  "use strict";
  const areas = {
    zivil: ["Kaufen, Verträge und Eigentum", "Purchases, contracts, and property"],
    zahlung: ["Konto und Zahlungen", "Bank accounts and payments"],
    wohnen: ["Wohnen, Miete und Bauen", "Housing, renting, and construction"],
    familie: ["Familie und Erbschaft", "Family and inheritance"],
    arbeit: ["Arbeit und Gleichbehandlung", "Employment and equal treatment"],
    pflege: ["Pflege und Sozialleistungen", "Care and social benefits"],
    migration: ["Einreise, Aufenthalt und Asyl", "Immigration, residence, and asylum"],
    strafrecht: ["Straftaten, Polizei und Ermittlungen", "Crimes, police, and investigations"],
    gericht: ["Gericht, Verfahren und Kosten", "Courts, proceedings, and costs"],
    verwaltung: ["Behörden und öffentliche Aufträge", "Public authorities and government contracts"],
    wirtschaft: ["Unternehmen, Marken und Insolvenz", "Business, brands, and insolvency"],
    aufsicht: ["Finanzaufsicht und KI-Regeln", "Financial supervision and AI rules"],
    geldwaesche: ["Geldwäsche und Verdachtsmeldungen", "Money laundering and suspicious activity reports"],
  };
  const answers = {yes: ["Ja", "Yes"], no: ["Nein", "No"], unknown: ["Unbekannt", "Unknown"]};
  const statusText = {...answers, disputed: ["Streitig", "Disputed"]};
  const labels = {
    start: ["Zur Startfrage", "Back to the start"],
    home: ["Worum geht es in Ihrem Fall?", "What is your case about?"],
    situation: ["Welche Situation passt?", "Which situation fits?"],
    begin: ["Prüfung öffnen", "Open assessment"],
    relation: ["Als Relation anzeigen", "View case analysis"],
    guide: ["Nichts Passendes dabei? Mit Fragen weitersuchen", "None of these fit? Try the guided questions"],
    costs: ["Gerichtskosten berechnen", "Calculate court costs"],
    examples: ["Gelöste Beispiele ansehen", "Explore worked examples"],
    current: ["Bisher im Fall", "Already in your case"],
    changed: ["Diese Angabe im Fall hat sich inzwischen geändert. Prüfen Sie die neue Antwort.", "This answer has changed in your case. Review the updated answer."],
    problem: ["Die Prüfung lässt sich mit diesen Angaben nicht öffnen. Wählen Sie die Situation erneut.", "This assessment could not open with these answers. Please choose the situation again."],
  };
  // These links reuse existing cases. A second menu entry or a suggested issue
  // never asserts a fact in the destination assessment.
  const relatedAreas = {
    "PflegeZG:2": {title: "Kurzzeitige Arbeitsverhinderung im akuten Pflegefall", areas: ["pflege"]},
  };
  const alternativeIssues = [{
    from: "BGB:675u", title: "Erstattung einer nicht autorisierten Zahlung",
    key: "p2", element: "Fehlende Autorisierung", value: "no",
    to: "BGB:675x", targetTitle: "Erstattung einer autorisierten SEPA-Lastschrift",
    label: ["War es eine SEPA-Lastschrift? Erstattung trotz Zustimmung prüfen", "Was it a SEPA direct debit? Check whether you can get a refund even though you authorized it"],
  }];
  let catalogue, active;
  const german = pair => {
    (globalThis.SPRACHE_EN ||= {})[pair[0]] = pair[1];
    return pair[0];
  };
  function entries() {
    if (!catalogue) {
      catalogue = [];
      for (const example of window.NORMALFALL_BEISPIELE || []) {
        const intake = example.intake;
        if (!intake || !Object.hasOwn(areas, intake.area)) continue;
        const variant = window.KlickModell.paths(example.law, example.id).findIndex(path => path.title === example.title);
        if (variant < 0) continue;
        const token = encodeURIComponent(example.law) + ":" + encodeURIComponent(example.id) + "~" + variant;
        const norm = example.law + ":" + example.id;
        const related = relatedAreas[norm];
        const alsoIn = related?.title === example.title ? related.areas : [];
        catalogue.push({area: intake.area, alsoIn, norm, example, variant, href: "#intake/" + intake.area + "/" + token});
      }
    }
    return catalogue;
  }
  function parse(hash) {
    if (hash === "#intake") return {href: hash};
    if (!hash?.startsWith("#intake/")) return null;
    const [, area, token, ...extra] = hash.split("/");
    if (!Object.hasOwn(areas, area) || token === "" || extra.length) return null;
    if (token) return entries().find(entry => entry.href === hash) || null;
    return itemsFor(area).length ? {area, href: hash} : null;
  }
  function element(tag, cls, pair) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (pair) {
      node.dataset.de = german(pair);
      node.dataset.en = pair[1];
      node.textContent = window.Sprache?.get() === "en-US" ? pair[1] : pair[0];
    }
    return node;
  }
  function link(href, pair, cls) {
    const a = element("a", cls, pair);
    a.href = href;
    return a;
  }
  function knownAreas() {
    return Object.keys(areas).filter(area => itemsFor(area).length);
  }
  function itemsFor(area) {
    return entries().filter(entry => entry.area === area || entry.alsoIn.includes(area));
  }
  function choices(route) {
    return route.area
      ? itemsFor(route.area).map(entry => [entry.href, entry.example.intake.situation])
      : knownAreas().map(area => ["#intake/" + area, areas[area]]);
  }
  function alternatives(view) {
    const result = [];
    for (const rule of alternativeIssues) {
      const {example, norm} = view.route;
      if (norm !== rule.from || example.title !== rule.title || (view.draft[rule.key] ?? view.existing[rule.key]) !== rule.value) continue;
      if (!example.intake.questions.some(q => q.key === rule.key) || !example.facts.some(f => f.key === rule.key && f.label === rule.element)) continue;
      const target = entries().find(entry => entry.norm === rule.to && entry.example.title === rule.targetTitle);
      if (target) result.push([target.href, rule.label]);
    }
    return result;
  }
  function showAlternatives(view) {
    view.suggestions.replaceChildren(...alternatives(view).map(([href, pair]) => link(href, pair, "intake-anderer-weg")));
  }
  function save(view) {
    const state = {...history.state};
    if (Object.keys(view.draft).length) {
      state.intakeDraft = {href: view.route.href, answers: {...view.draft}, before: {...view.existing}};
    } else delete state.intakeDraft;
    // Some local-file browsers disable the History API. The current form still works.
    try { history.replaceState(state, ""); } catch {}
  }
  function existing(view) {
    return window.KlickWorkflow?.intakeExisting(view.route.example) || {};
  }
  function restore(view) {
    view.existing = existing(view);
    const saved = history.state?.intakeDraft;
    if (saved?.href !== view.route.href) return;
    for (const {key} of view.route.example.intake.questions) {
      if (!Object.hasOwn(answers, saved.answers?.[key])) continue;
      if (saved.before?.[key] === view.existing[key]) view.draft[key] = saved.answers[key];
      else if (saved.answers[key] !== view.existing[key]) view.conflicts.add(key);
    }
    save(view);
  }
  function submit(view, relation = false) {
    const latest = existing(view);
    const changed = Object.keys(view.draft).filter(key => latest[key] !== view.existing[key] && latest[key] !== view.draft[key]);
    if (changed.length) {
      view.existing = latest;
      for (const key of changed) {
        delete view.draft[key];
        view.conflicts.add(key);
      }
      save(view);
      drawQuestions(view);
      view.form.querySelector("[data-intake-conflict] input")?.focus();
      return;
    }
    const submitted = view.draft;
    view.draft = {};
    save(view);
    if (!window.KlickWorkflow.startIntake(view.route.example, submitted, {relation})) {
      view.draft = submitted;
      save(view);
      view.error.replaceChildren(element("span", "", labels.problem));
    }
  }
  function choose(view, key, value) {
    view.draft[key] = value;
    view.conflicts.delete(key);
    const field = view.fields.get(key);
    field.querySelector("input[value='" + value + "']").checked = true;
    field.removeAttribute("data-intake-conflict");
    field.querySelector(".intake-konflikt")?.remove();
    showAlternatives(view);
    save(view);
  }
  function drawQuestions(view) {
    view.fields.clear();
    view.form.replaceChildren();
    for (const {key, text} of view.route.example.intake.questions) {
      const field = element("fieldset", "intake-frage");
      field.dataset.intakeKey = key;
      view.fields.set(key, field);
      field.append(element("legend", "", text));
      const value = view.existing[key];
      if (Object.hasOwn(statusText, value)) {
        const previous = element("p", "intake-bisher");
        previous.append(element("span", "", labels.current), " · ", element("strong", "", statusText[value]));
        field.append(previous);
      }
      if (view.conflicts.has(key)) {
        field.dataset.intakeConflict = "";
        const note = element("p", "intake-konflikt", labels.changed);
        note.setAttribute("role", "alert");
        field.append(note);
      }
      const group = element("div", "intake-antworten");
      for (const [option, pair] of Object.entries(answers)) {
        const label = element("label");
        const input = element("input");
        input.type = "radio";
        input.name = "intake-" + key;
        input.value = option;
        input.checked = (view.draft[key] ?? value) === option;
        input.onchange = () => choose(view, key, option);
        label.append(input, element("span", "", pair));
        group.append(label);
      }
      field.append(group);
      view.form.append(field);
    }
    showAlternatives(view);
  }
  function mount(host, route) {
    if (typeof route === "string") route = parse(route);
    if (!route) return false;
    const view = {route, fields: new Map(), existing: {}, draft: {}, conflicts: new Set()};
    active = view;
    const page = element("section", "grundlagen-start intake-seite");
    page.id = "alltagsintake";
    page.setAttribute("aria-labelledby", "intake-title");
    const back = route.example ? ["#intake/" + route.area, areas[route.area]] :
      route.area ? ["#intake", ["Alle Lebensbereiche", "All areas of life"]] : ["#start", labels.start];
    const backLinks = element("div", "intake-rueckwege");
    backLinks.append(link(...back, "intake-zurueck"));
    for (const area of route.alsoIn || []) backLinks.append(link("#intake/" + area, areas[area], "intake-zurueck"));
    page.append(backLinks);
    const headingPair = route.example?.intake.situation || (route.area ? areas[route.area] : labels.home);
    const heading = element("h1", "", headingPair);
    heading.id = "intake-title";
    heading.tabIndex = -1;
    page.append(heading);
    if (route.example) {
      restore(view);
      page.append(element("p", "intake-hinweis", ["Klicken Sie an, was Sie über Ihren Fall wissen. Die Prüfung zeigt anschließend, welche Angaben noch fehlen.", "Select what you know about your case. The assessment then shows which facts are still missing."]));
      view.form = element("div", "intake-fragen");
      view.suggestions = element("div", "intake-vorschlag");
      view.suggestions.setAttribute("aria-live", "polite");
      drawQuestions(view);
      const actions = element("div", "intake-aktionen");
      const begin = element("button", "intake-weiter", labels.begin);
      begin.type = "button";
      begin.dataset.intakeOpen = "";
      begin.onclick = () => submit(view);
      const relation = element("button", "intake-relation", labels.relation);
      relation.type = "button";
      relation.dataset.intakeRelation = "";
      relation.onclick = () => submit(view, true);
      actions.append(begin, relation);
      view.error = element("p", "intake-fehler");
      view.error.setAttribute("role", "alert");
      const basis = element("p", "intake-grundlage");
      basis.append(element("span", "", ["Grundlage dieser Prüfung", "Legal basis for this assessment"]), " · ", route.example.basis);
      const examplePath = "#" + encodeURIComponent(route.example.law + ":" + route.example.id) + "~" + route.variant + "?beispiel=1";
      page.append(view.form, view.suggestions, actions, view.error, basis, link(examplePath, ["Ein gelöstes Beispiel dazu ansehen", "See a worked example of this situation"], "intake-beispiel"));
    } else {
      page.append(element("p", "intake-hinweis", route.area ? labels.situation : ["Wählen Sie den Bereich, der zu Ihrem Alltag passt. Im nächsten Schritt wählen Sie, was passiert ist.", "Choose the area that fits your situation. Next, pick what happened."]));
      const list = element("ul", "intake-auswahl");
      for (const [href, pair] of choices(route)) {
        const li = element("li");
        li.append(link(href, pair, "intake-weg"));
        list.append(li);
      }
      const more = element("div", "intake-alternativen");
      more.append(link("#wegweiser", labels.guide));
      if (!route.area || route.area === "gericht") more.append(link("kosten.html#gericht", labels.costs));
      if (!route.area) more.append(link("#beispiele", labels.examples));
      page.append(list, more);
    }
    host.replaceChildren(page);
    const title = headingPair.map(label => label + " · Subsumtionsdarsteller");
    german(title);
    document.title = title[0];
    heading.focus({preventScroll: true});
    window.scrollTo(0, 0);
    return true;
  }
  function graph() {
    const view = active;
    if (!view || view.route.href !== location.hash) return null;
    const {route} = view;
    function jump(href, pair) {
      return {label: german(pair), direct: true, actions: [{label: "Diesen Weg wählen", run: () => { location.hash = href; }}]};
    }
    if (!route.example) {
      const nodes = choices(route).map(([href, pair]) => {
        if (route.area) return jump(href, pair);
        const area = parse(href).area;
        return {label: german(pair), actions: jump(href, pair).actions,
          children: () => itemsFor(area).map(entry => jump(entry.href, entry.example.intake.situation))};
      });
      return {title: german(route.area ? areas[route.area] : labels.home), nodes};
    }
    let missing, unresolved;
    const nodes = route.example.intake.questions.map(({key, text}) => {
      const state = view.draft[key] ?? view.existing[key];
      if (!state && !missing) missing = key;
      if (state === "unknown" && !unresolved) unresolved = key;
      return {key, label: german(text), state: state || "unknown", unanswered: !state,
        actions: Object.entries(answers).map(([value, pair]) => ({label: german(pair), active: state === value,
          run: () => choose(view, key, value)}))};
    });
    for (const [href, pair] of alternatives(view)) nodes.push(jump(href, pair));
    nodes.push({label: german(labels.begin), note: route.example.basis, direct: true,
      actions: [{label: "Prüfung öffnen", close: true, run: () => submit(view)}]});
    return {title: german(route.example.intake.situation), missing: missing || unresolved,
      needsClarification: !missing && Boolean(unresolved), nodes};
  }
  window.AlltagsIntake = {areas, parse, mount, graph};
})();
