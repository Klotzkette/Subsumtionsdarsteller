"use strict";
(() => {
  if (typeof document === "undefined" || typeof window.addEventListener !== "function") return;
  const $ = id => document.getElementById(id);
  const t = text => window.Sprache?.text(text) ?? text;
  const source = el => (window.Sprache?.original(el) ?? el?.textContent ?? "").trim();
  const stage = (label, run) => ({label, run});
  function focus(el) {
    if (!el) return;
    for (let at = el; at; at = at.parentElement) {
      if (at.tagName === "DETAILS") at.open = true;
    }
    if (!el.matches("input,textarea,select,button,a[href],summary,[tabindex]")) el.tabIndex = -1;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:"center"});
  }

  // This is a view of the existing assessment and calculators. Their own
  // outputs identify missing inputs, including fields exposed by a choice.
  function draw(nav, stages, current, message, value, run, skipped = []) {
    if (!nav) return;
    const signature = JSON.stringify([window.Sprache?.get(), stages.map(item => item.label), current, message, value, skipped]);
    // Blurring a text field fires change before the clicked link receives click.
    // Keep an unchanged destination mounted and refresh its captured actions.
    if (nav._wegSignature === signature) {
      nav.firstElementChild.onclick = run;
      nav.querySelectorAll("li button").forEach((button, i) => { button.onclick = stages[i].run; });
      return;
    }
    nav._wegSignature = signature;
    const steps = document.createElement("ol");
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    const jump = document.createElement("button");
    jump.type = "button";
    jump.className = "nw-jump";
    const pending = current >= 0;
    icon.textContent = pending ? "→" : "✓";
    jump.append(icon, document.createTextNode(t(message) + (value ? " · " + t(value) : "")));
    jump.onclick = run;
    for (const [i, item] of stages.entries()) {
      const row = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      const passed = !pending || i < current;
      const state = skipped.includes(i) ? "skipped" : i === current ? "current" : passed ? "done" : "later";
      row.dataset.step = state;
      if (i === current) button.setAttribute("aria-current", "step");
      const status = {skipped:"Entfällt", current:"Hier fehlt noch eine Angabe", done:"Bearbeitet", later:"Späterer Schritt"}[state];
      button.setAttribute("aria-label", t(item.label) + " · " + t(status));
      const mark = icon.cloneNode(false);
      mark.className = "nw-mark";
      mark.textContent = state === "done" ? "✓" : state === "skipped" ? "–" : String(i + 1);
      const label = document.createElement("span");
      label.textContent = t(item.label);
      button.append(mark, label);
      button.onclick = item.run;
      if (state === "skipped") button.disabled = true;
      row.append(button);
      steps.append(row);
    }
    // Preserve keyboard focus while inputs update and the view is translated.
    const focused = nav.contains(document.activeElement)
      ? [...nav.querySelectorAll("button")].indexOf(document.activeElement) : -1;
    nav.replaceChildren(jump, steps);
    nav.hidden = false;
    if (focused >= 0) nav.querySelectorAll("button")[focused]?.focus({preventScroll:true});
  }
  function detail() {
    const nav = $("detail-weg");
    const view = window.DetailWorkflow;
    if (!nav || !view) return;
    const snapshot = view.snapshot();
    if (!snapshot) { nav.hidden = true; return; }
    const show = selector => {
      if (!$("variant")) document.querySelector('[data-tab="tree"]')?.click();
      focus(document.querySelector(selector));
    };
    if (snapshot.delegated) {
      draw(nav, [stage("Vorschrift", () => focus($("heading"))), stage("Klickprüfung", view.openCase)],
        1, "Prüfung öffnen", snapshot.citation, view.openCase);
      return;
    }
    const [status, title, , next] = snapshot.result;
    const outcome = () => focus($("context").querySelector(".result"));
    const steps = [
      stage("Vortrag", () => show(".tree [data-toggle],#add-form input")),
      stage("Gegenvortrag", view.openCounter),
      stage("Ergebnis", outcome)
    ];
    if (!next) {
      draw(nav, steps, -1, "Ergebnis ansehen", title, outcome, status === "verneint" ? [1] : []);
      return;
    }
    const isClaim = next.key?.startsWith("p") || next.selector === "#add-form input";
    const current = isClaim ? 0 : next.selector === "#legal-effect" ? 2 : 1;
    const target = () => next.key ? view.openField(next.key, next.field) : show(next.selector);
    const message = next.field === "fact" ? "Hier fehlt der Sachverhalt" :
      next.field === "vote" ? "Hier fehlt die Bewertung" : "Hier fehlt noch";
    steps[current].run = target;
    draw(nav, steps, current, message, next.label, target);
  }
  function prozess() {
    const nav = $("prozess-weg");
    if (!nav) return;
    const form = $("parameters");
    const invalid = form.querySelector('[aria-invalid="true"]');
    const stages = $("instance-fields");
    const noStage = !stages.querySelector(".stage-toggle:checked");
    const error = $("result-error");
    const openResult = () => focus($("net-result"));
    const steps = [
      stage("Streitwert", () => focus($("amount"))),
      stage("Verfahren", () => focus(stages.querySelector(".stage-toggle"))),
      stage("Kostenanteil", openResult)
    ];
    if (error.hidden) {
      draw(nav, steps, -1, "Mit den eingestellten Werten berechnet", source($("net-result")), openResult);
      return;
    }
    const target = invalid || (noStage && stages.querySelector(".stage-toggle")) || error;
    const run = () => focus(target);
    const label = invalid ? source(invalid.labels?.[0]) : noStage ? "Verfahrensabschnitt auswählen" : source(error);
    const index = invalid?.id === "amount" ? 0 : invalid?.closest("#instance-fields") || noStage ? 1 : 2;
    steps[index].run = run;
    draw(nav, steps, index, "Eingabe prüfen", label, run);
  }
  function gericht(widget) {
    let nav = widget.previousElementSibling;
    if (!nav?.classList.contains("nebenweg")) {
      nav = document.createElement("nav");
      nav.className = "nebenweg";
      nav.setAttribute("aria-label", t("Rechenweg"));
      widget.before(nav);
    }
    const fields = [...widget.querySelectorAll(".gc-inputs :is(select,input)")];
    const missing = fields.find(el => el.value === "" || el.getAttribute("aria-invalid") === "true");
    const result = widget.querySelector(".gc-result");
    const openResult = () => focus(result);
    const steps = [stage("Gericht", () => focus(fields[0])),
      stage("Verfahren", () => focus(fields[1] || fields[0])), stage("Gebühr", openResult)];
    if (result.dataset.status === "open" && missing) {
      const run = () => focus(missing);
      const index = fields[0] === missing ? 0 : 1;
      steps[index].run = run;
      draw(nav, steps, index, "Hier fehlt noch", source(missing.labels[0]), run);
    } else {
      const manual = result.dataset.status === "manual";
      const fee = result.querySelector(".gc-value");
      const message = manual ? "Einzelfallprüfung erforderlich." : "Gerichtsgebühr";
      draw(nav, steps, result.dataset.status === "open" ? 2 : -1,
        message, manual ? "" : source(fee), openResult, fields.length < 2 ? [1] : []);
    }
  }
  function refresh() {
    detail();
    prozess();
    document.querySelectorAll(".gc-widget").forEach(gericht);
  }
  Object.assign(globalThis.SPRACHE_EN ||= {}, {
    "Prüfweg":"Assessment steps", "Vortrag":"Allegations", "Ergebnis ansehen":"View result",
    "Kostenanteil":"Your share", "Entfällt":"Not needed", "Rechenweg":"Calculation steps", "Hier fehlt noch":"Still needed", "Hier fehlt der Sachverhalt":"Add the facts",
    "Hier fehlt die Bewertung":"Choose your assessment", "Hier fehlt noch eine Angabe":"Input needed",
    "Bearbeitet":"Complete", "Späterer Schritt":"Later step", "Prüfmerkmal ergänzen":"Add an element to assess",
    "Antwort der Gegenseite":"Response from the other side", "Zuordnung des Gegenrechts prüfen":"Review the selected defense",
    "Gegenrecht auswählen":"Select a defense", "Bestrittenes Merkmal auswählen":"Choose the disputed element",
    "Rechtsfolge eintragen":"Enter the legal consequence", "Mit den eingestellten Werten berechnet":"Calculated using the current inputs",
    "Verfahrensabschnitt auswählen":"Select a stage of the proceedings", "Eingabe prüfen":"Check this input",
  });
  window.Nebenweg = {detail, gericht};
  window.addEventListener("prozesskosten-aktualisiert", () => queueMicrotask(prozess));
  window.addEventListener("sprache:wechsel", refresh);
  refresh();
})();
