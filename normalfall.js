(() => {
  "use strict";
  function leaves(nodes, prefix, group = "") {
    return nodes.flatMap((node, i) => {
      const key = prefix + i,
        children = node.any || node.all;
      if (children)
        return leaves(children, key + ".", group + node.label + " › ");
      return [{ key, label: group + node.label, question: node.question }];
    });
  }
  window.normalfallForm = (nodes, answers, esc, id, schema) => {
    const rows = leaves(nodes, "p");
    const available = rows.filter(
      ({ key }) => !Object.values(answers[key] || {}).some(Boolean),
    );
    if (!available.length) return "";
    if (
      id === "439" &&
      schema.title === "Nacherfüllung beim Kauf · Abs. 1" &&
      !Object.keys(answers).length &&
      nodes.length === 3
    ) {
      return (
        '<details class="panel quick-entry" id="quick-entry" open><summary>Normalfall · mangelhafte Kaufsache</summary><form id="quick-form">' +
        '<label class="defense-choice"><input type="checkbox" name="sale-confirmed">Kaufvertrag und erforderlicher Zugang von Angebot und Annahme sind unstreitig.</label>' +
        '<label>Welcher Sachmangel lag bei Gefahrübergang vor?<input name="q-p1.0" placeholder="Etwa: Bei Übergabe war die zugesagte Sitzheizung defekt."></label>' +
        '<label>Was verlangt der Käufer?<select name="remedy"><option value="">Noch offen</option><option value="repair">Nachbesserung</option><option value="replace">Ersatzlieferung</option></select></label>' +
        '<label class="defense-choice"><input name="undisputed" type="checkbox">Es liegt kein erheblicher Gegenvortrag vor.</label><button class="primary">Angaben in den Prüfbaum übernehmen</button></form></details>'
      );
    }
    return (
      '<details class="panel quick-entry" id="quick-entry"><summary>Normalfall · unstreitige Merkmale kurz erfassen</summary><form id="quick-form"><p>Tragen Sie zu den von Ihnen bejahten Merkmalen kurz die Tatsachen ein. Bei Alternativen genügt der einschlägige Zweig. Leere Felder bleiben offen.</p>' +
      available
        .map(
          (row) =>
            "<label>" +
            esc(row.label) +
            '<input name="q-' +
            row.key +
            '" placeholder="Tatsache zum Merkmal" title="' +
            esc(row.question) +
            '"></label>',
        )
        .join("") +
      '<label>Welches Merkmal möchten Sie vertiefen?<select name="focus"><option value="">In der Übersicht bleiben</option>' +
      rows
        .map(
          (row) =>
            '<option value="' + row.key + '">' + esc(row.label) + "</option>",
        )
        .join("") +
      '</select></label><label class="defense-choice"><input name="undisputed" type="checkbox">Es liegt kein erheblicher Gegenvortrag vor.</label><button class="primary">Angaben in den Prüfbaum übernehmen</button></form></details>'
    );
  };
})();
