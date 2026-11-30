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
  function standardFact(key, text) {
    return '<label class="defense-choice"><input type="checkbox" name="q-' + key +
      '" value="' + text + '">' + text + '</label>';
  }

  function consumerClause() {
    return [
      '<details class="panel quick-entry" id="quick-entry" open><summary>Normalfall · AGB beim Verbraucherkauf</summary><form id="quick-form">',
      standardFact("p0", "Eine Privatperson kauft für private Zwecke bei einem Unternehmer. Für diesen Kauf gelten die §§ 305 ff. BGB."),
      '<label>Welche für mehrere Verträge vorformulierte Klausel hat der Verkäufer gestellt? Tragen Sie den Wortlaut ein, wenn die Klausel nicht im Einzelnen ausgehandelt wurde.<textarea name="q-p1" rows="2"></textarea></label>',
      standardFact("p2", "Der Verkäufer hat bei Vertragsschluss auf die AGB hingewiesen. Der Käufer konnte sie zumutbar einsehen und war mit ihrer Geltung einverstanden."),
      standardFact("p3", "Für den Streitpunkt besteht keine vorrangige Individualabrede."),
      standardFact("p4", "Die Klausel ist nach Inhalt und Platzierung nicht überraschend. Ihr Inhalt steht nach der Auslegung fest."),
      '<input type="hidden" name="focus" value="p5">',
      '<button class="primary">Angaben übernehmen und Inhaltskontrolle öffnen</button></form></details>'
    ].join("");
  }

  function disputedPayment() {
    return [
      '<details class="panel quick-entry" id="quick-entry" open><summary>Normalfall · Erstattung einer Kontobelastung</summary><form id="quick-form">',
      standardFact("p0", "Die Zahlung erfolgte in Euro über ein privates Girokonto. Die beteiligten Zahlungsdienstleister sitzen in Deutschland."),
      '<label>Welche Bank belastete das Konto wann, in welcher Höhe und zugunsten welchen Empfängers?<input name="q-p1"></label>',
      '<label>Woraus ergibt sich nach dem Vortrag des Zahlers, dass er dieser Zahlung weder zugestimmt noch sie nachträglich genehmigt hat?<textarea name="q-p2" rows="2"></textarea></label>',
      '<label>Wie reagiert die Bank?<select name="payment-response"><option value="">Noch offen</option><option value="none">Kein erheblicher Gegenvortrag</option><option value="denial">Die Bank behauptet eine Autorisierung</option></select></label>',
      '<label id="payment-objection" hidden>Welche konkrete Freigabe behauptet die Bank und welche Nachweise benennt sie?<textarea name="payment-objection" rows="2" disabled></textarea></label>',
      '<button class="primary">Angaben in den Prüfbaum übernehmen</button></form></details>'
    ].join("");
  }
  window.normalfallForm = (nodes, answers, esc, id, schema) => {
    const rows = leaves(nodes, "p");
    const available = rows.filter(
      ({ key }) => !Object.values(answers[key] || {}).some(Boolean),
    );
    if (!available.length) return "";
    if (!Object.keys(answers).length) {
      if (id === "307" && schema.title === "Gesamtprüfung · Unwirksamkeit einer einbezogenen Klausel")
        return consumerClause();
      if (id === "675u" && schema.title === "Erstattung einer nicht autorisierten Zahlung")
        return disputedPayment();
    }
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
