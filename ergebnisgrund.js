/* A reading of the decisive inputs. The existing model determines every status. */
(() => {
  "use strict";
  const M = window.KlickModell;
  Object.assign(window.SPRACHE_EN ||= {}, {
    "Wie ergibt sich das Ergebnis?": "What explains this result?",
    "Diese Angaben erfüllen die Voraussetzungen.": "These facts meet the requirements.",
    "Hier fehlt eine notwendige Voraussetzung.": "A required element is missing here.",
    "Diese Punkte sind noch zu klären.": "These points still need to be resolved.",
    "Die Entscheidung hängt von diesen streitigen Angaben ab.": "The result turns on these disputed facts.",
    "Passt diese Fallvariante?": "Does this case variant apply?",
    "Für diese Fallvariante vorausgesetzt": "Assumption for this case variant",
    "Alle zusammen erforderlich": "All of these are required",
    "Eine davon genügt": "Any one is sufficient",
    "Alle Alternativen verneint": "All alternatives ruled out",
    "Keine Variante gewählt": "No variant selected",
    "Auswahl offengelassen": "Selection left open",
    "Offener Ausgang dieser Variante": "This variant leaves the issue unresolved",
    "Ergebnis dieser Variante": "Outcome of this variant",
    "Noch unbeantwortet": "Not answered yet",
    "Einwand noch zu klären": "Defense still to be resolved",
    "Einwand nicht erfüllt": "Defense requirements not met",
    "Welche Einwände werden erhoben?": "Which defenses have been raised?",
    "Einwand der Gegenseite": "Defense raised by the other side",
    "Einwand greift": "Defense applies",
    "Ein Einwand ist angegeben. Welcher?": "A defense was raised. Which one?",
    "Die Wirkung dieses Einwands ist offen.": "The effect of this defense is unresolved.",
    "Frühere Auswahl überprüfen": "Review a previously selected defense",
    "Zuordnung offen": "Applicability unresolved",
  });

  // Preserve the model's premise gate and visit only the selected variant.
  // A decisive YES in an OR group or NO in an AND group makes the remaining
  // alternatives immaterial, even if they contain saved answers.
  function explain(schema, state, tone, offered) {
    const answers = state.answers;
    function group(nodes, prefix, any = false, premiseGate = true) {
      let members = nodes.map((node, i) => {
        const key = prefix + i;
        return {node, key, value: M.nodeStatus(node, key, answers)};
      });
      const premises = members.filter(item => item.node.premise);
      if (premiseGate && premises.some(item => item.value !== "yes")) members = premises;
      const value = M.combine(members.map(item => item.value), any);
      const relevant = members.filter(item => item.value === value || (value === "unknown" && item.value === "disputed"));
      return relevant.map(({node, key, value}) => reason(node, key, value));
    }
    function reason(node, key, value) {
      const row = {label: node.label, value};
      if (node.premise) row.premise = true;
      if (node.branches) {
        const chosen = M.chosenBranch(node, key, answers);
        row.key = key;
        if (!chosen) {
          row.note = answers[key + "-choice"] === -1 ? "Auswahl offengelassen" : "Keine Variante gewählt";
        } else {
          const {branch, prefix} = chosen;
          row.branch = branch.label;
          row.note = branch.outcome === "unknown" ? "Offener Ausgang dieser Variante" :
            branch.outcome ? "Ergebnis dieser Variante" : "";
          if (branch.checks && !branch.outcome) row.children = group(branch.checks, prefix);
        }
      } else if (node.any || node.all) {
        row.note = node.any ? (value === "no" ? "Alle Alternativen verneint" : "Eine davon genügt") : "Alle zusammen erforderlich";
        row.children = group(node.any || node.all, key + ".", Boolean(node.any), false);
      } else {
        row.key = key;
        if (value === "unknown" && answers[key] !== "unknown") row.value = "open";
        const plain = window.Alltagsfragen?.get(node.question);
        if (plain && plain !== node.label) row.question = plain;
      }
      return row;
    }
    const base = M.groupStatus(schema.checks, "p", answers);
    const baseLabels = {
      yes: "Diese Angaben erfüllen die Voraussetzungen.", no: "Hier fehlt eine notwendige Voraussetzung.",
      unknown: "Diese Punkte sind noch zu klären.", disputed: "Die Entscheidung hängt von diesen streitigen Angaben ab.",
    };
    const premisesOpen = schema.checks.some((node, i) => node.premise && M.nodeStatus(node, "p" + i, answers) !== "yes");
    const facts = {label: premisesOpen ? "Passt diese Fallvariante?" : baseLabels[base], children: group(schema.checks, "p")};
    const sections = [];
    if (base === "yes" && offered) {
      const selected = offered.filter(d => state.defenses.includes(d.id));
      if (!state.counter || state.counter === "none") {
        sections.push({label: state.counter ? "Einwand der Gegenseite" : "Welche Einwände werden erhoben?",
          key: "counter-mode", value: state.counter ? "no" : "unknown"});
      } else if (!state.defenses.length) {
        sections.push({label: offered.length ? "Ein Einwand ist angegeben. Welcher?" : "Die Wirkung dieses Einwands ist offen.",
          key: offered.length ? "counter-choices" : "counter-mode", value: "unknown"});
      } else {
        const previous = state.defenses.filter(id => !selected.some(d => d.id === id));
        if (previous.length) {
          sections.push(...previous.map(id => ({label: "Frühere Auswahl überprüfen", branch: window.BGB_DEFENSES?.find(d => d.id === id)?.title || id,
            key: "counter-choice/" + id, value: "unknown", note: "Zuordnung offen"})));
        } else {
          const wanted = {yes: "no", defense: "yes", disputed: "disputed", unknown: "unknown"}[tone];
          for (const defense of selected) {
            const prefix = "d" + defense.id + "-";
            const value = M.groupStatus(defense.checks, prefix, answers);
            if (value === wanted) sections.push({label: defense.title, note: {
              yes: "Einwand greift", no: "Einwand nicht erfüllt", unknown: "Einwand noch zu klären", disputed: "Streitig",
            }[value], children: group(defense.checks, prefix)});
          }
        }
      }
    }
    sections.push(facts);
    return sections;
  }

  const statuses = {yes: ["✓", "Ja"], no: ["×", "Nein"], unknown: ["?", "Unbekannt"], disputed: ["≈", "Streitig"], open: ["…", "Noch unbeantwortet"]};
  function render(list, reasons) {
    for (const row of reasons) {
      const item = document.createElement("li");
      const heading = document.createElement(row.key ? "button" : "div");
      if (row.key) {
        heading.type = "button";
        heading.dataset.grundFrage = row.key;
        heading.dataset.pfadFrage = row.key;
      }
      if (row.value) item.dataset.grundStand = row.value;
      const add = (text, cls) => {
        const span = document.createElement("span");
        span.className = cls;
        span.textContent = text;
        heading.append(span);
        return span;
      };
      if (row.premise) add("Für diese Fallvariante vorausgesetzt", "grund-regel");
      add(row.label, "grund-name");
      if (row.branch) add(row.branch, "grund-variante");
      if (row.note) add(row.note, "grund-regel");
      if (row.key && row.value && (!row.note || (row.branch && row.value !== "unknown"))) {
        const [mark, word] = statuses[row.value];
        add(mark, "grund-zeichen").setAttribute("aria-hidden", "true");
        add(word, "grund-status");
      }
      if (row.question) add(row.question, "grund-frage");
      item.append(heading);
      if (row.children?.length) {
        const children = document.createElement("ul");
        render(children, row.children);
        item.append(children);
      }
      list.append(item);
    }
  }
  window.Ergebnisgrund = {explain, render};
})();
