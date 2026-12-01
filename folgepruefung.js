// Evaluate authored links against the active case. Answers always belong to their own assessment.
(() => {
  "use strict";
  const M = window.KlickModell;
  const rules = window.FOLGEPRUEFUNGEN;
  const english = window.SPRACHE_EN ||= {};
  for (const rule of rules) {
    english[rule.label[0]] = rule.label[1];
    english[rule.note[0]] = rule.note[1];
  }
  Object.assign(english, {
    "Was folgt aus Ihren Angaben?": "What can you check next?",
    "Diese Fragen prüfen Sie gesondert.": "Each question has its own assessment.",
    "Warum diese Frage?": "Why this question?",
    "Die Prüfung ist nach Ihren Angaben erfüllt.": "Based on your answers, the requirements are met.",
    "Eine notwendige Voraussetzung fehlt.": "A required element is missing.",
    "Ein Einwand greift nach Ihren Angaben ein.": "Based on your answers, a defense applies.",
    "Folgefragen": "Follow-ups",
    "Folgeprüfungen ansehen": "View follow-up assessments",
  });

  function activeNodes(schema, answers) {
    const active = new Map();
    function visit(nodes, prefix) {
      nodes.forEach((node, i) => {
        const key = prefix + i;
        active.set(key, node);
        if (node.branches) {
          const selected = M.chosenBranch(node, key, answers);
          if (selected?.branch.checks) visit(selected.branch.checks, selected.prefix);
        } else if (node.all || node.any) visit(node.all || node.any, key + ".");
      });
    }
    visit(schema.checks, "p");
    return active;
  }

  function matches(test, nodes, answers, tone) {
    if (test.all) return test.all.length > 0 && test.all.every(part => matches(part, nodes, answers, tone));
    if (test.result) return test.result === tone;
    const node = nodes.get(test.key);
    if (!node || node.label !== test.label) return false;
    if (test.branch)
      return !!node.branches && M.chosenBranch(node, test.key, answers)?.branch.label === test.branch;
    return M.nodeStatus(node, test.key, answers) === test.status;
  }

  function triggerKey(test, nodes, answers) {
    if (test.all) return triggerKey(test.all[test.all.length - 1], nodes, answers);
    if (test.branch) return M.chosenBranch(nodes.get(test.key), test.key, answers).prefix;
    return test.key || "outcome";
  }

  // Describe only the findings used by the rule. For an OR, show the actual
  // selected facts that established the alternative.
  function reasonsFor(test, nodes, answers) {
    if (test.all) return test.all.flatMap(part => reasonsFor(part, nodes, answers));
    if (test.result) {
      const findings = {yes: "Die Prüfung ist nach Ihren Angaben erfüllt.", no: "Eine notwendige Voraussetzung fehlt.",
        defense: "Ein Einwand greift nach Ihren Angaben ein."};
      return [{label: findings[test.result]}];
    }
    const node = nodes.get(test.key);
    if (test.branch) return [{label: node.label, value: test.branch}];
    if (test.status === "yes" && node.any)
      return node.any.filter((child, i) => M.nodeStatus(child, test.key + "." + i, answers) === "yes")
        .map(child => ({label: child.label, value: "Ja"}));
    return [{label: node.label, value: test.status === "yes" ? "Ja" : "Nein"}];
  }

  function passend(law, id, schema, answers, tone) {
    const candidates = rules.filter(rule => rule.source.law === law && rule.source.id === id && rule.source.title === schema.title);
    if (!candidates.length) return [];
    const nodes = activeNodes(schema, answers);
    return candidates.flatMap(rule => {
      if (!matches(rule.when, nodes, answers, tone)) return [];
      const target = rule.target;
      const paths = M.paths(target.law, target.id);
      const variant = target.title ? paths.findIndex(path => path.title === target.title) : M.defaultIndex(target.law, target.id);
      if (!paths[variant]) return [];
      return [{
        id: rule.id, key: triggerKey(rule.when, nodes, answers), label: rule.label[0], note: rule.note[0],
        reasons: reasonsFor(rule.when, nodes, answers),
        citation: M.citation(target.law, target.id), law: target.law, norm: target.id, variant,
      }];
    });
  }
  window.Folgepruefung = { passend };
})();
