"use strict";
(() => {
  if (typeof document === "undefined") return;
  const $ = (id) => document.getElementById(id);
  const caption = (node) => (window.Sprache?.original(node) || node?.textContent || "").trim();
  const ariaLabel = (el) => window.Sprache?.originalAttribute(el, "aria-label") || el.getAttribute("aria-label");
  const action = (label, run, close = false) => ({ label, run, close });

  function focusSource(el) {
    if (!el) return;
    if (window.Relationsdialog?.isOpen() && !el.closest("#relations-dialog"))
      window.Relationsdialog.dismiss();
    for (let group = el.parentElement; group; group = group.parentElement) {
      if (group.tagName === "DETAILS") group.open = true;
    }
    if (!el.matches("input,select,button,summary,a,textarea,[tabindex]")) el.tabIndex = -1;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center" });
  }
  function changeValue(el, value) {
    if (el.type === "checkbox") {
      if (el.checked !== value) el.click();
      return;
    }
    el.value = value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function fieldLabel(el) {
    const label = el.labels?.[0];
    if (!label) return ariaLabel(el) || el.name;
    return Array.from(label.childNodes)
      .filter(n => n !== el)
      .map(caption).filter(Boolean).join(" ");
  }
  function field(el) {
    const label = fieldLabel(el);
    if (el.tagName === "SELECT") {
      return {
        label, note: caption(el.selectedOptions[0]),
        children: () => Array.from(el.options).filter(opt => !opt.disabled).map(opt => ({
          label: caption(opt), direct: true, kind: el.value === opt.value ? "Ausgewählt" : undefined,
          actions: [{ label: "Auswählen", active: el.value === opt.value, run: () => changeValue(el, opt.value) }],
        })),
      };
    }
    if (el.type === "checkbox") {
      return { label, note: el.checked ? "Ja" : "Nein", actions: [true, false].map(value => ({
        label: value ? "Ja" : "Nein", active: value === el.checked, run: () => changeValue(el, value),
      })) };
    }
    const presets = el.closest(".gc-question")?.querySelectorAll("[data-quick-value]")
      || (el.id === "amount" ? document.querySelectorAll("[data-amount]") : []);
    return {
      label, note: el.value || "Offen",
      actions: [...Array.from(presets, btn => action(caption(btn), () => btn.click())),
        action("Im Formular bearbeiten", () => focusSource(el), true)],
    };
  }
  // Keep the hierarchy and conditional fields of the actual form. A change runs
  // its normal handlers, which clear dependent answers and recalculate results.
  function formTree(parent) {
    if (!parent || parent.hidden || parent.disabled) return [];
    if (parent.matches('select,input[type="checkbox"],input[type="number"]')) return [field(parent)];
    if (parent.matches("script,summary,option,button,legend")) return [];
    const nested = [...parent.children].flatMap(formTree);
    if (!nested.length) return [];
    const group = parent.querySelector(":scope > summary,:scope > legend,:scope > h2,:scope > .rel-row-title > strong");
    if (group) return [{ label: caption(group), children: nested }];
    return nested;
  }
  function court(widget) {
    if (!widget) return null;
    const fields = formTree(widget.querySelector(".gc-inputs"));
    const result = widget.querySelector(".gc-result");
    if (result) fields.push({ label: "Gerichtsgebühr", note: caption(result.querySelector(".gc-value")),
      children: [...result.querySelectorAll("p:not(.gc-kicker)")].map(p => ({ label: caption(p) })) });
    return { label: "Gerichtskostenrechner", children: fields, expanded: true };
  }
  function care(widget) {
    if (!widget) return null;
    return {
      label: ariaLabel(widget), children: [
        ...formTree(widget.querySelector(".pg-fields")),
        { label: "Ergebnis", note: caption(widget.querySelector(".pg-result strong")) },
      ],
    };
  }
  function process() {
    // Comparison inputs belong to the same live calculation, including its selected instances.
    const amounts = formTree($("parameters"));
    const comparison = $("cost-economics");
    const result = $("result-error").hidden ? caption($("net-result")) : caption($("result-error"));
    return { title: "Prozesskostenrechner", nodes: [
      ...amounts,
      { label: "Teilerfolg und Vergleich", children: [...formTree(comparison),
        { label: "Ergebnis", note: caption(comparison.querySelector('[aria-live="polite"]')) || result }] },
      { label: "Ihr Kostenanteil", note: result, actions: [action("Kostenübersicht öffnen", () => focusSource($("cost-results")), true)] },
    ] };
  }
  function detail() {
    const view = window.DetailWorkflow, snapshot = view?.snapshot();
    if (!snapshot) return null;
    const { schema, delegated } = snapshot;
    const edit = () => {
      if (window.Relationsdialog?.isOpen()) window.Relationsdialog.dismiss();
    };
    const openCase = action("Fachpfad in der Klickprüfung öffnen", () => { edit(); view.openCase(); }, true);
    function check(node, key) {
      const group = node.all || node.any;
      const item = {
        label: node.label,
        note: node.question,
        kind: node.branches ? "Fallvariante" : node.any ? "ODER" : node.all ? "UND" : undefined,
        actions: delegated ? undefined : [action("Im Formular bearbeiten", () => { edit(); view.openField(key); }, true)],
      };
      if (!delegated) {
        const value = snapshot.status(node, key);
        item.state = value === "open" ? "unknown" : value;
      }
      if (group) item.children = () => group.map((child, i) => check(child, key + "." + i));
      if (node.branches) item.children = () => node.branches.map((branch, i) => ({
        label: branch.label,
        note: branch.conclusion || branch.negativeConclusion,
        children: branch.checks?.map((child, j) => check(child, key + ".b" + i + "." + j)),
      }));
      return item;
    }
    const nodes = [{ label: schema.title, note: schema.obersatz, expanded: true,
      actions: delegated ? [openCase] : [],
      children: snapshot.checks.map((c, i) => check(c, "p" + i)) }];
    if (!delegated) {
      nodes.push({ label: "Gegenvortrag", children: [
        ...formTree($("counter-panel")?.querySelector(".panel")),
        ...snapshot.defenses.map(d => ({ label: d.title, children: d.checks.map((c, i) => check(c, "d" + d.id + "-" + i)) })),
      ], actions: [action("Im Formular bearbeiten", () => { edit(); view.openCounter(); }, true)] });
      nodes.push({ label: snapshot.result[1], note: snapshot.result[2] });
    }
    if (snapshot.route.length > 1) nodes.unshift({
      label: "Prüfpfad", children: snapshot.route.map((entry, i) => ({
        label: entry.label, actions: i === snapshot.route.length - 1 ? [] :
          [action("Zur Ausgangsprüfung", () => { edit(); entry.go(); }, true)],
      })),
    });
    return { title: snapshot.citation, nodes };
  }
  function relation() {
    const dialog = document.querySelector("#relations-dialog[open]");
    const section = dialog?.querySelector(".rel-screen");
    if (!section) return null;
    const groups = formTree(section);
    for (const group of section.querySelectorAll("details")) {
      // Read-only stations (e.g. the final recommendation) also have a real destination.
      if (group.querySelector("select,input,details")) continue;
      const summary = group.querySelector(":scope > summary");
      if (summary) groups.push({ label: caption(summary), actions: [action("Station öffnen", () => {
        group.open = true; focusSource(summary);
      }, true)] });
    }
    const result = dialog.querySelector(".rel-status");
    if (result) groups.push({ label: "Ergebnis", note: caption(result) });
    return {
      label: "Relation", children: [
        ...Array.from(dialog.querySelectorAll(".rd-context select"), field),
        ...groups,
      ], expanded: true,
    };
  }
  function extras() {
    const roots = [];
    const caseCourt = $("case-court");
    if (caseCourt && !caseCourt.closest("[hidden]")) roots.push(court(caseCourt.querySelector(".gc-widget")));
    const careWidget = document.querySelector("#relations-dialog[open] .pflegegrad-rechner") ||
      document.querySelector("#case-workspace .pflegegrad-rechner");
    if (careWidget && !careWidget.closest("[hidden]")) roots.push(care(careWidget));
    roots.push(relation());
    return roots.filter(Boolean);
  }
  function graph() {
    if ($("process-panel")) {
      if (!$("process-panel").hidden) return process();
      const fees = court($("court-widget").querySelector(".gc-widget"));
      return { title: fees.label, nodes: fees.children };
    }
    if (window.DetailWorkflow) {
      const page = detail();
      if (page) page.nodes.push(...extras());
      return page;
    }
    const workspace = $("case-workspace");
    if (workspace && !workspace.hidden && workspace.classList.contains("only-court")) {
      const fees = court($("case-court")?.querySelector(".gc-widget"));
      if (fees) return { title: fees.label, nodes: fees.children };
    }
    return null;
  }
  window.WorkflowNeben = { graph, extras };
  Object.assign(globalThis.SPRACHE_EN ||= {}, {
    "Im Formular bearbeiten": "Edit in form", "Station öffnen": "Open stage",
    "Kostenübersicht öffnen": "Open cost breakdown", "Zur Ausgangsprüfung": "Back to the initial assessment",
    "Teilerfolg und Vergleich": "Partial success and settlement", "Ausgewählt": "Selected",
  });
})();
