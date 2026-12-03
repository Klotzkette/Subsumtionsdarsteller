// Interactive projection of the case model. Opening nodes is view state; only
// an answer or an explicit branch selection writes to the case record.
(() => {
  "use strict";
  if (typeof document === "undefined" || !document.createElement) return;
  Object.assign(globalThis.SPRACHE_EN ||= {}, {
    "Meinen Fall anhand einer Alltagssituation prüfen": "Check my case by choosing a real-life situation",
    "Entscheidungsbaum": "Decision tree", "Prüfergebnis": "Assessment result",
    "Alle erforderlich": "All required", "Eine Alternative genügt": "Any one is sufficient",
    "Voraussetzung der Fallvariante": "Case assumption", "Fallweiche": "Branch point",
    "Zweig auswählen": "Select branch", "Ausgewählter Zweig": "Selected branch",
    "Festes Zweigergebnis": "Branch outcome", "Zweig offenlassen": "Leave branch open",
    "Anderen Prüfpunkt öffnen": "Open related assessment", "Prüfmerkmal": "Element",
    "Weg zur Prüfung": "Find an assessment", "Antwortweg": "Your route",
    "Diesen Weg wählen": "Follow this branch", "Prüfung öffnen": "Open assessment",
    "Rechtsbereich": "Area of law", "Ausgewählte Prüfung": "Selected assessment",
    "Prüfpfad": "Assessment path", "Normkette": "Related provisions",
    "Prüfungsgegenstand": "Issue to assess", "Im Formular bearbeiten": "Edit in form",
    "Gegenrecht auswählen": "Select defense", "Gegenrecht entfernen": "Remove defense",
    "Frühere Zuordnung": "Previous selection", "Auswahl im Wegweiser öffnen": "Open in the guide",
    "Schließen": "Close", "Unbekannt": "Unknown", "Streitig": "Disputed",
    "Erfüllt": "Met", "Verneint": "Not met", "Gegenrecht greift": "Defense applies",
    "Ja": "Yes", "Nein": "No", "Prüfung": "Assessment", "Frage": "Question",
    "Auswahl": "Selection", "Vorschrift": "Provision", "Ergebnis": "Result",
    "Gegenrecht geltend gemacht?": "Has a defense been raised?",
    "Einwendungen und Einreden": "Defenses and objections", "Fallvariante": "Case variant",
    "Welche Frage soll geprüft werden?": "Which issue would you like to assess?",
    "Welches Themenfeld trifft zu?": "Which topic applies?",
    "In welchem Gesetz steht die Vorschrift?": "Which statute contains the provision?",
    "Vorschrift auswählen": "Select a provision", "Diesen Schritt öffnen": "Open this step",
    "Nichts davon passt": "None of these apply", "Weiter": "Continue",
    "Anschließend prüfen": "Assess next", "Andere Norm anknüpfen": "Link another provision",
    "Fallvariante wählen": "Choose the case variant", "Passende Folgefrage": "Related follow-up",
    "Noch unbeantwortet": "Not answered yet",
    "Normalfälle mit Lösung": "Worked examples",
    "Zur nächsten offenen Stelle": "Go to the next open question",
    "Hier fehlt eine Angabe": "Answer needed here",
    "Noch zu klären": "Needs clarification",
  });
  const M = window.KlickModell;
  const labels = { yes: "Erfüllt", no: "Verneint", unknown: "Unbekannt", disputed: "Streitig", defense: "Gegenrecht greift" };
  const answers = { yes: "Ja", no: "Nein", unknown: "Unbekannt", disputed: "Streitig" };
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label != null) node.textContent = label;
    return node;
  };
  function answerActions(values, selected, update) {
    return Object.entries(values).map(([v, label]) => ({ label, active: selected === v, run: () => update(v) }));
  }

  // Very large catalogs (e.g. the statutory protection inquiry) are materialized
  // a range at a time. Stable model keys, not display text, identify each answer.
  function ranges(items, make, caption = item => item.label, selected) {
    if (items.length <= 60) return items.map(make);
    const groups = [];
    for (let i = 0; i < items.length; i += 40) {
      const first = i;
      const slice = items.slice(i, i + 40);
      groups.push({
        label: caption(slice[0]) + " … " + caption(slice.at(-1)), expanded: selected && slice.includes(selected),
        selectedRange: Boolean(selected && slice.includes(selected)),
        children: () => slice.map((item, j) => make(item, first + j)),
      });
    }
    return groups;
  }
  function caseGraph(c) {
    const a = c.state.answers;
    function sourceControl(item) {
      const html = c.sourceHtml?.(item);
      if (!html) return undefined;
      return () => {
        const host = el("div", "wf-source");
        host.innerHTML = html;
        return host;
      };
    }
    function attachFollowups(node) {
      const links = (c.followups || []).filter(link => link.key === node.key);
      if (!links.length) return node;
      const original = node.children;
      node.expanded = true;
      node.hasFollowup = true;
      node.children = () => [
        ...(typeof original === "function" ? original() : original || []),
        ...links.map(link => ({
          key: "folge-" + link.id, label: link.label, kind: "Anschließend prüfen",
          qualifier: link.citation, note: link.note, followup: link,
        })),
      ];
      return node;
    }
    function check(node, key, origin, active = true) {
      const state = active ? M.nodeStatus(node, key, a) : undefined;
      const children = node.all || node.any;
      const refs = c.references(node, key, origin);
      const plain = window.Alltagsfragen?.get(node.question);
      const n = {
        label: node.label, key, state,
        note: plain || (node.question !== node.label ? node.question : ""),
        legalQuestion: plain ? node.question : "",
        controls: sourceControl(node),
        kind: node.premise ? "Voraussetzung der Fallvariante" : "Prüfmerkmal",
      };
      if (node.branches) {
        const chosen = M.chosenBranch(node, key, a);
        n.kind = "Fallvariante wählen";
        n.expanded = active;
        if (active && chosen)
          n.actions = [{ label: "Zweig offenlassen", run: () => c.choose(key, -1) }];
        n.children = () => ranges(node.branches, (b, i) => {
          const value = b.id ?? i;
          const selected = chosen?.branch === b;
          const prefix = key + ".b" + value + ".";
          const branch = {
            key: prefix, label: b.label, kind: selected ? "Ausgewählter Zweig" : "Fallvariante",
            note: b.note, expanded: selected, selected: active && selected, controls: sourceControl(b),
            actions: active ? [{ label: "Zweig auswählen", active: selected, run: () => c.choose(key, value) }] : [],
            children: () => b.outcome
              ? [{ kind: "Festes Zweigergebnis", label: (b.outcome === "no" ? b.negativeConclusion : b.conclusion) || labels[b.outcome], state: b.outcome }]
              : (b.checks || []).map((ch, j) => check(ch, prefix + j, origin, active && selected)),
          };
          return active && selected ? attachFollowups(branch) : branch;
        }, b => b.label, chosen?.branch);
      } else if (children) {
        n.kind = node.any ? "Eine Alternative genügt" : "Alle erforderlich";
        n.expanded = active;
        n.children = () => children.map((ch, i) => check(ch, key + "." + i, origin, active));
      } else if (active) {
        n.unanswered = !Object.hasOwn(answers, a[key]);
        n.actions = answerActions(answers, a[key], v => c.answer(key, v));
      }
      if (node.premise && (children || node.branches)) n.qualifier = "Voraussetzung der Fallvariante";
      if (active && !children && !node.branches)
        n.actions.push({ label: "Im Formular bearbeiten", secondary: true, close: true, run: () => {
          if (window.Relationsdialog?.isOpen()) window.Relationsdialog.dismiss();
          c.reveal(key);
        } });
      if (refs.length && active) {
        n.actions = [...(n.actions || []), ...refs.map(ref => ({ label: ref.label, secondary: true, run: ref.go }))];
      }
      return active ? attachFollowups(n) : n;
    }
    const nodes = [{
      label: c.schema.title, kind: "Prüfung", note: c.schema.obersatz, expanded: true, key: "assessment",
      children: () => c.schema.checks.map((n, i) => check(n, "p" + i, c.law)),
    }];
    if (c.defenses) {
      const selected = c.state.counter === "yes";
      const available = c.defenses.map(d => d.id);
      nodes.push({
        key: "defenses", label: "Was spricht gegen den Anspruch?", note: "Beruft sich die Gegenseite auf einen Einwand?",
        expanded: selected,
        actions: answerActions({ "": "Unbekannt", none: "Nein", yes: "Ja" }, c.state.counter, c.counter),
        children: selected ? () => [
          ...c.defenses.map(d => {
            const on = c.state.defenses.includes(d.id);
            return {
              key: "d" + d.id, label: d.title, expanded: on,
              state: on ? M.groupStatus(d.checks, "d" + d.id + "-", a) : undefined,
              actions: [{ label: on ? "Gegenrecht entfernen" : "Gegenrecht auswählen", active: on, run: () => c.defense(d.id) }],
              children: () => d.checks.map((n, i) => check(n, "d" + d.id + "-" + i, "BGB", on)),
            };
          }),
          ...c.state.defenses.filter(id => !available.includes(id)).map(id => ({
            label: (window.BGB_DEFENSES || []).find(d => d.id === id)?.title || id,
            kind: "Frühere Zuordnung",
            actions: [{ label: "Gegenrecht entfernen", run: () => c.defense(id) }],
          })),
        ] : undefined,
      });
    }
    nodes.push(attachFollowups({
      key: "outcome", label: c.result[1], kind: "Prüfergebnis", note: c.result[2],
      state: c.result[0], expanded: true,
      actions: c.addNorm ? [{ label: "Andere Norm anknüpfen", close: true, run: c.addNorm }] : [],
    }));
    if (c.trail.length) nodes.unshift({
      label: "Prüfpfad", expanded: true, children: c.trail.map(link => ({
        label: link.label, direct: true, actions: [{ label: "Zur Ausgangsprüfung", run: link.go }],
      })),
    });
    if (c.chain.length) nodes.push({
      label: "Normkette", children: () => c.chain.map(link => ({
        label: link.citation, note: link.role, direct: !!link.href,
        actions: link.href ? [{ label: "Prüfung öffnen", run: () => { location.hash = link.href; } }] : [],
      })),
    });
    if (c.variants.length > 1) nodes.push({
      label: "Prüfungsgegenstand", children: () => c.variants.map(item => ({
        label: item.label, kind: item.current ? "Ausgewählte Prüfung" : "Fallvariante",
        direct: !item.current, actions: item.current ? [] : [{ label: "Prüfung öffnen", run: item.go }],
      })),
    });
    nodes.push(...(window.WorkflowNeben?.extras?.() || []));
    const key = c.nextMissingKey;
    // Choosing an objection is still open; none of the offered objections is compulsory.
    const missing = key === "counter-mode" || key?.startsWith("counter-choice/") ? "defenses" : key;
    return { title: c.lawName, nodes, routeKey: c.routeKey, missing, needsClarification: c.nextMissingState === "unknown" };
  }

  function guideGraph(home) {
    const W = window.Wegweiser, G = window.GrundlagenWahl;
    const { node, trail, tokens } = W.walk(home.tokens);
    const nav = path => { location.hash = W.address(path); };
    const branch = (label, i, kind, note) => ({
      label, kind, note, direct: true,
      actions: [{ label: "Diesen Weg wählen", run: () => nav([...tokens, String(i)]) }],
    });
    let question, choices;
    if (node.type === "frage") {
      const q = window.WEGWEISER.knoten[node.id];
      question = q.frage;
      choices = () => q.antworten.map(([label, target,,id], i) => branch(label, id ?? i,
        typeof target === "string" ? "Frage" : target.ziel ? "Prüfung" : "Auswahl",
        typeof target === "string" ? window.WEGWEISER.knoten[target].frage : target.ziel ? M.citation(target.ziel[0], target.ziel[1]) : ""));
    } else if (node.type === "katalog") {
      const groups = G.list(node.domain);
      if (node.group == null) {
        question = "Welches Themenfeld trifft zu?";
        choices = () => [...groups.map((g, i) => branch(g.label, i)), branch("Nichts davon passt", groups.length)];
      } else {
        question = groups[node.group].label;
        choices = () => ranges(groups[node.group].items, (rule, i) => branch(rule.label, i, rule.basis));
      }
    } else if (node.type === "gesetz" && !node.law) {
      question = "In welchem Gesetz steht die Vorschrift?";
      choices = () => ranges(node.laws, (law, i) => branch(law, i, "Vorschrift", M.laws[law].title), x => x);
    } else if (node.type === "gesetz") {
      question = node.law;
      choices = () => ranges(M.laws[node.law].norms, norm => ({
        label: M.citation(node.law, norm.id), note: norm.title, direct: true,
        actions: [{ label: "Prüfung öffnen", run: () => home.selectRule({ law: node.law, id: norm.id }) }],
      }), norm => M.citation(node.law, norm.id));
    } else if (node.type === "ziel") {
      const found = W.zielFor(node);
      question = found?.schema.title || "Prüfung";
      choices = () => found ? [{
        label: "Prüfung öffnen", kind: M.citation(found.law, found.id), note: found.schema.obersatz, direct: true,
        // The ordinary entry carries its linked checks, chosen deadline and saved date.
        actions: [{ label: "Prüfung öffnen", run: () => document.getElementById("wegweiser-oeffnen").click() }],
      }] : [];
    } else {
      question = node.spec.satz || "Auswahl";
      choices = () => [{ label: "Weiter", direct: true, actions: [{ label: "Weiter", run: () => {
        const link = document.querySelector(".wegweiser-options a.wegweiser-open");
        link?.click();
      } }] }];
    }
    const nodes = [];
    if (node.type === "frage" && node.id === window.WEGWEISER.start) nodes.push({
      label: "Meinen Fall anhand einer Alltagssituation prüfen", direct: true,
      actions: [{label: "Diesen Weg wählen", run: () => { location.hash = "#intake"; }}],
    });
    if (trail.length) nodes.push({
      label: "Antwortweg", children: () => trail.map(step => ({
        label: step.label, direct: true, actions: [{ label: "Diesen Schritt öffnen", run: () => nav(step.tokens) }],
      })),
    });
    nodes.push({ label: question, key: "guide", expanded: true, children: choices });
    return { title: "Weg zur Prüfung", nodes };
  }

  function startGraph(home) {
    if (window.AlltagsIntake?.parse(location.hash)) return window.AlltagsIntake.graph();
    const start = document.getElementById("start-auswahl");
    const source = el => (el.dataset.de ?? window.Sprache?.original(el) ?? el.textContent).trim();
    const gallery = document.getElementById("beispiel-katalog");
    if (gallery) return {
      title: source(gallery.querySelector("h1")),
      nodes: [...gallery.querySelectorAll("li:not([hidden]) .beispielkarte")].map(link => ({
        label: source(link.querySelector("strong")), kind: source(link.querySelector(".beispielnorm")),
        note: source(link.querySelector(".beispielfrage")), direct: true,
        actions: [{ label: "Beispielfall", close: true, run: () => link.click() }],
      })),
    };
    if (start && !start.hidden) return {
      title: source(document.getElementById("grundlagen-title")),
      nodes: [...start.querySelectorAll("a[href]")].map(link => ({
        label: source(link.querySelector("strong")), note: source(link.querySelector(".einstieg-beschreibung")),
        direct: true, actions: [{ label: "Diesen Weg wählen", run: () => link.click() }],
      })).concat({
        label: "Meinen Fall anhand einer Alltagssituation prüfen", direct: true,
        actions: [{ label: "Diesen Weg wählen", run: () => { location.hash = "#intake"; } }],
      }, {
        label: "Normalfälle mit Lösung", direct: true,
        actions: [{ label: "Diesen Weg wählen", run: () => { location.hash = "#beispiele"; } }],
      }),
    };
    const G = window.GrundlagenWahl;
    if (!G?.domains[home.domain]) return guideGraph(home);
    const select = document.getElementById("grundlagen-area");
    const nodes = [{
      label: "Rechtsbereich", note: G.domains[home.domain][0],
      children: () => [...select.options].map(opt => ({
        label: source(opt), kind: opt.selected ? "Ausgewählt" : undefined, direct: true,
        actions: [{ label: "Diesen Weg wählen", run: () => {
          select.value = opt.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        } }],
      })),
    }, {
      label: G.domains[home.domain][0], kind: "Thema oder Frage", expanded: true,
      children: () => G.list(home.domain).map(group => ({
        label: group.label, children: () => ranges(group.items, rule => ({
          label: rule.label, kind: rule.basis, direct: true, actions: [{ label: "Prüfung öffnen", run: () => home.selectRule(rule) }],
        })),
      })),
    }];
    if (home.selected) nodes.unshift({
      label: home.selected.label, kind: "Ausgewählte Prüfung", direct: true,
      actions: [{ label: "Prüfung öffnen", run: () => home.selectRule(home.selected) }],
    });
    return { title: source(document.getElementById("grundlagen-title")), nodes };
  }

  // The semantic and area-specific entry screens have their own navigation
  // stacks. Forward their real choices so a diagram follows the same route.
  function entryScreen(host) {
    const source = (n, omit) => n ? (window.Sprache?.original(n, omit) ?? n.textContent).trim() : "";
    const question = source(host.querySelector(".semantik-title, .starthelfer-question, .starthelfer-title"));
    const action = b => ({
      label: source(b), direct: true, actions: [{ label: "Diesen Weg wählen", run: () => b.click() }],
    });
    const children = [];
    for (const field of host.querySelectorAll("select:not(:disabled)")) {
      const options = [...field.options].filter(o => o.value);
      children.push({
        label: source(field.labels?.[0], "select"), note: source(field.selectedOptions[0]),
        children: () => ranges(options, o => ({
          label: source(o), direct: true, actions: [{ label: "Diesen Weg wählen", run: () => {
            field.value = o.value;
            field.dispatchEvent(new Event("change", { bubbles: true }));
          } }],
        }), o => source(o)),
      });
    }
    for (const input of host.querySelectorAll("input[type=checkbox]"))
      children.push({ label: source(input.labels[0]), actions: answerActions(
        { yes: "Ja", no: "Nein" }, input.checked ? "yes" : "no",
        value => { if (input.checked !== (value === "yes")) input.click(); },
      ) });
    for (const button of host.querySelectorAll("button:not(:disabled),a[href]")) {
      const group = button.closest(".semantik-targets");
      if (group && group.querySelector("button") === button) children.push({
        label: source(group.querySelector("h2")), expanded: true,
        children: () => [...group.querySelectorAll("button")].map(action),
      });
      else if (!group) children.push(action(button));
    }
    return {
      title: "Weg zur Prüfung",
      nodes: [{ label: question || "Auswahl", note: source(host.querySelector(".semantik-context")), children, expanded: true }],
    };
  }
  const outerRoute = (() => {
    try {
      return ["offline-costs", "offline-detail"].includes(window.frameElement?.id) ? window.parent : window;
    } catch { return window; }
  })();
  const address = () => outerRoute.location.href;
  let dlg, title, tree, locate, trigger, route, graphRouteKey, positions = new Map();
  // Keep the user's place when returning from a linked assessment within this dialog.
  const followupReturns = new Map();
  function graph() {
    const other = window.WorkflowNeben?.graph?.(trigger);
    if (other) return other;
    const embeddedEntry = document.querySelector("#relations-dialog[open] .semantikstart, #relations-dialog[open] .starthelfer");
    if (embeddedEntry) return entryScreen(embeddedEntry);
    const home = window.KlickWorkflow?.home();
    if (home) {
      const semantic = document.querySelector("#semantic-home .semantikstart");
      return semantic ? entryScreen(semantic) : startGraph(home);
    }
    const start = document.querySelector("#case-workspace.guiding #fact-start .starthelfer");
    if (start) return entryScreen(start);
    const c = window.KlickWorkflow?.assessment();
    return c ? caseGraph(c) : null;
  }
  function init() {
    if (dlg) return;
    dlg = el("dialog", "workflow-dialog");
    dlg.id = "workflow-dialog";
    dlg.setAttribute("aria-labelledby", "workflow-heading");
    const header = el("header", "wf-bar");
    const heading = el("h2", "", "Entscheidungsbaum");
    heading.id = "workflow-heading";
    heading.tabIndex = -1;
    const actions = el("div", "wf-actions");
    const close = el("button", "", "Schließen");
    close.type = "button";
    close.onclick = () => dlg.close();
    actions.append(close);
    header.append(heading, actions);
    title = el("h3", "wf-title");
    locate = el("button", "wf-locate", "Zur nächsten offenen Stelle");
    locate.type = "button";
    locate.onclick = () => refresh(undefined, true);
    tree = el("div", "wf-content");
    dlg.append(header, title, locate, tree);
    document.body.append(dlg);
    dlg.addEventListener("close", () => { if (trigger?.isConnected) trigger.focus({ preventScroll: true }); });
  }
  function caption(node) {
    const row = el("span", "wf-caption");
    row.append(el("strong", "wf-name", node.label));
    if (node.kind && node.kind !== "Prüfmerkmal") row.append(el("small", "wf-kind", node.kind));
    if (node.qualifier) row.append(el("small", "wf-kind", node.qualifier));
    if (node.hasFollowup) row.append(el("span", "wf-available", "Passende Folgefrage"));
    if (labels[node.state]) {
      const badge = el("span", "wf-status", node.unanswered ? "Noch unbeantwortet" : labels[node.state]);
      badge.dataset.state = node.state;
      row.append(badge);
    }
    return row;
  }
  function run(action, key) {
    if (action.close) {
      dlg.close();
      trigger = null;
    }
    const before = address();
    action.run?.();
    if (!dlg.open) return;
    if (before === address()) refresh(key);
    // A real navigation runs the case router first. Calculators change the
    // displayed court with replaceState, which emits no hashchange event.
    else setTimeout(() => { if (dlg.open && route !== address()) refresh(); }, 0);
  }
  function onMissingPath(node, prefix, key, missing) {
    if (!missing) return false;
    if (key === "assessment") return missing.startsWith("p");
    if (key === "defenses") return missing.startsWith("d");
    if (node.selectedRange) return missing.startsWith(prefix + ".b");
    if (key.endsWith(".")) return missing.startsWith(key);
    return key === missing || missing.startsWith(key + ".") || missing.startsWith(key + "-");
  }
  function list(nodes, prefix, data, reveal) {
    const ul = el("ul", "wf-branches");
    nodes.forEach((node, i) => {
      const key = node.key || prefix + "/" + i;
      const item = el("li", "wf-item");
      const actions = node.actions || [];
      ul.append(item);
      if (node.followup || (node.direct && actions.length === 1)) {
        const jump = el(node.followup ? "a" : "button", "wf-node wf-jump");
        jump.dataset.wfFocus = key;
        jump.append(caption(node));
        if (node.note) jump.append(el("span", "wf-preview", node.note));
        if (node.followup) {
          jump.classList.add("wf-followup");
          jump.href = node.followup.href;
          jump.dataset.folge = node.followup.id;
          jump.onclick = () => {
            const openGroups = new Map(Array.from(tree.querySelectorAll("details[data-wf-key]"),
              group => [group.dataset.wfKey, group.open]));
            followupReturns.set(graphRouteKey, { key, openGroups });
          };
        } else {
          jump.type = "button";
          jump.onclick = () => run(actions[0], key);
        }
        item.append(jump);
        return;
      }
      if (!node.children && !actions.length && !node.note && !node.controls) {
        const leaf = el("div", "wf-node wf-end");
        leaf.append(caption(node));
        item.append(leaf);
        return;
      }
      const details = el("details", "wf-node");
      details.dataset.wfKey = key;
      if (node.selected) details.classList.add("wf-selected-branch");
      const summary = el("summary");
      summary.dataset.wfFocus = key;
      summary.append(caption(node));
      if (key === data.missing) {
        details.classList.add("wf-missing");
        if (node.unanswered) summary.querySelector(".wf-status")?.remove();
        const pointer = el("span", "wf-pointer");
        const arrow = el("span", "", "→");
        arrow.setAttribute("aria-hidden", "true");
        pointer.append(arrow, el("span", "", data.needsClarification ? "Noch zu klären" : "Hier fehlt eine Angabe"));
        summary.querySelector(".wf-caption").append(pointer);
      }
      details.append(summary);
      let built = false;
      function build() {
        if (built) return;
        built = true;
        const body = el("div", "wf-body");
        if (node.note) body.append(el("p", "wf-note", node.note));
        if (node.legalQuestion) {
          const explanation = el("details", "help");
          explanation.append(el("summary", "", "Rechtliche Erläuterung"), el("p", "wf-note", node.legalQuestion));
          body.append(explanation);
        }
        if (actions.length) {
          const row = el("div", "wf-decisions");
          actions.forEach((a, j) => {
            const btn = el("button", "", a.label);
            btn.type = "button";
            if (a.secondary) btn.className = "wf-secondary";
            btn.dataset.wfFocus = key + "/action" + j;
            if (a.active != null) btn.setAttribute("aria-pressed", String(a.active));
            btn.onclick = () => run(a, btn.dataset.wfFocus);
            row.append(btn);
          });
          body.append(row);
        }
        if (node.controls) body.append(node.controls());
        const children = typeof node.children === "function" ? node.children() : node.children;
        if (children?.length) body.append(list(children, key, data, reveal));
        details.append(body);
      }
      details.open = (reveal && onMissingPath(node, prefix, key, data.missing)) || (positions.get(key) ?? Boolean(node.expanded));
      if (details.open) build();
      details.addEventListener("toggle", () => {
        if (!details.isConnected) return;
        positions.set(key, details.open);
        if (details.open) build();
      });
      item.append(details);
    });
    return ul;
  }
  function refresh(focusKey, reveal = false) {
    const data = graph();
    if (!data) { if (dlg?.open) dlg.close(); return false; }
    graphRouteKey = data.routeKey || outerRoute.location.hash;
    if (route !== address()) {
      route = address();
      positions = new Map(followupReturns.get(graphRouteKey)?.openGroups);
      dlg.scrollTop = 0;
    } else {
      for (const d of tree.querySelectorAll("details[data-wf-key]")) positions.set(d.dataset.wfKey, d.open);
    }
    title.textContent = data.title;
    locate.hidden = !data.missing;
    tree.replaceChildren(list(data.nodes, "root", data, reveal));
    if (reveal && data.missing) {
      const step = tree.querySelector(".wf-missing > summary");
      step?.focus({ preventScroll: true });
      step?.scrollIntoView({ block: "center" });
    }
    if (focusKey) {
      const target = Array.from(tree.querySelectorAll("[data-wf-focus]")).find(n => n.dataset.wfFocus === focusKey);
      target?.focus({ preventScroll: true });
    }
    return true;
  }
  function open(source = document.activeElement) {
    init();
    trigger = source;
    followupReturns.clear();
    route = null;
    if (!refresh()) return;
    if (!dlg.open) dlg.showModal();
    dlg.querySelector("h2").focus({ preventScroll: true });
  }
  document.addEventListener("click", e => {
    const link = e.target.closest?.("#show-workflow, [data-workflow-open]");
    if (link) open(link);
  });
  outerRoute.addEventListener("hashchange", () => {
    if (!dlg?.open) return;
    const frame = window.frameElement;
    if (frame?.hidden || (!frame && document.documentElement.dataset.offline && /^#(?:detail(?:\/|$)|kosten(?:\/|$))/.test(location.hash)))
      dlg.close();
    else {
      refresh();
      if (dlg.open) {
        const previous = followupReturns.get(graphRouteKey);
        const link = previous && [...tree.querySelectorAll(".wf-followup")].find(el => el.dataset.wfFocus === previous.key);
        if (link) {
          link.focus({ preventScroll: true });
          link.scrollIntoView({ block: "center" });
        } else dlg.querySelector("h2").focus({ preventScroll: true });
      }
    }
  });
  window.Workflow = { open, refresh: () => { if (dlg?.open) refresh(); }, isOpen: () => Boolean(dlg?.open) };
})();
