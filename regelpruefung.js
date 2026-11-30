// Build a separate test for each statutory statement while preserving its context.
// Numbered lists remain together: their connectors determine their legal effect.
(() => {
  "use strict";
  const types = [
    [
      /wird vermutet|ist zu vermuten|im Zweifel (?:ist|hat|gilt|erstreckt)/i,
      "Vermutung oder Auslegungsregel",
      "Welche feststehenden Tatsachen lösen die Vermutung oder Auslegungsregel aus? Was spricht im Fall für oder gegen ihr Ergebnis?",
    ],
    [
      /verjähr|innerhalb|Frist|Ablauf des|binnen/i,
      "Frist oder Zeitvoraussetzung",
      "Welches Ereignis ist maßgeblich? Berechnen Sie anhand der Daten, ob die zeitliche Voraussetzung erfüllt ist.",
    ],
    [
      /notariell|beglaubig|Beurkundung|Schriftform|Textform|schriftlich/i,
      "Formprüfung",
      "Wer hat welche Erklärung in welcher Form abgegeben? Ordnen Sie die Ausführung den Formanforderungen dieser Regelung zu.",
    ],
    [
      /entsprechend(?:e Anwendung| anzuwenden)|finde[nt]+ .*Anwendung/i,
      "Anwendung einer Verweisung",
      "Auf welche Fallgestaltung erstreckt sich die Verweisung? Wie wirkt die in Bezug genommene Vorschrift hier?",
    ],
    [
      /nichtig|unwirksam|ausgeschlossen|unzulässig|nicht verlangen/i,
      "Ausschluss oder Unwirksamkeit",
      "Welche Tatsachen sprechen für den gesetzlichen Ausschluss? Wie weit reicht er im konkreten Fall?",
    ],
    [
      /kann .*verlangen|verlangen kann|Anspruch auf|steht .* zu|berechtigt, .* zu verlangen/i,
      "Anspruchsprüfung",
      "Wer verlangt welche Leistung von wem? Welche Tatsachen tragen den Anspruch nach dieser Regelung?",
    ],
    [
      /ist verpflichtet|sind verpflichtet|ist .* zu ersetzen|hat .* zu (?:leisten|zahlen|erstatten|tragen)/i,
      "Prüfung einer Pflicht",
      "Wer schuldet wem welches Verhalten? Welche Tatsachen begründen die Pflicht und bestimmen ihren Umfang?",
    ],
    [
      /genehmig|bedarf .*Zustimmung|willigt .* ein/i,
      "Zustimmung oder Genehmigung",
      "Wer durfte über das Geschäft entscheiden? Welche Zustimmung lag zu welchem Zeitpunkt vor?",
    ],
    [
      /im Sinne|im Sinn|bezeichnet man|liegt .* vor|sind (?:alle|solche|diejenigen)|ist (?:jede|jeder|jedes)/i,
      "Begriffsprüfung",
      "Welche Eigenschaften der Person, Sache oder Handlung erfüllen die gesetzlichen Begriffsmerkmale?",
    ],
    [
      /kann|berechtigt|befugt/i,
      "Befugnis",
      "Wer kann unter welchen Umständen die genannte Befugnis ausüben? Welche Tatsachen tragen diese Einordnung?",
    ],
  ];
  function ruleType(source) {
    const item = types.find(([pattern]) => pattern.test(source));
    return item
      ? item.slice(1)
      : [
          "Gesetzliche Regelung",
          "Welche konkreten Tatsachen lassen sich den Aussagen dieser Regelung zuordnen? Erläutern Sie, wie sie im Fall wirkt.",
        ];
  }
  function propositions(passage) {
    if (/^\s*(?:\d+[a-z]?\.|[a-z]{1,2}\))\s*/m.test(passage)) return [passage];
    // Split only on a full stop followed by an unambiguous sentence opening.
    // Numeric dates, numbered references, abbreviations and embedded quotes stay intact.
    return passage
      .split(
        /(?<=[a-zäöüß)])\.\s+(?=(?:Der|Die|Das|Dies|Gleiches|Gleichwohl|Eine?|Einer|Er|Sie|Es|Im|In|Für|Ist|Sind|Wird|Werden|Hat|Haben|Soweit|Satz|Auf|Bei|Von|Den|Dem|Über|Nach|Vor|Wurde|Absatz|Abs\.)\s)/u,
      )
      .map((s, i, a) => (i < a.length - 1 ? s + "." : s))
      .filter(Boolean);
  }
  function condition(source) {
    // Do not partition coordinated or nested subordinate clauses.
    const simple = source.match(/^([^,;:]{5,}), so ([^;]+)\.$/u);
    if (simple) return { premise: simple[1], effect: simple[2] };
    const end = source.match(
      /^([^,;:]+), (wenn|soweit|sofern|solange|sobald) ([^,;:]+)\.$/u,
    );
    if (end) return { premise: end[2] + " " + end[3], effect: end[1] };
    const start = source.match(
      /^((?:Wer|Wenn|Ist|Hat|Sind|Haben|Wird|Werden|Unterbleibt)\s+[^,;:]+), ((?:ist|hat|kann|muss|darf|wird|sind|können|dürfen|braucht|genügt)\s+[^;:]+)\.$/u,
    );
    return start ? { premise: start[1], effect: start[2] } : null;
  }
  const shorten = (text, n) =>
    text.length <= n ? text : text.slice(0, n).replace(/\s+\S*$/u, "") + "…";
  const knownIds = new Set(window.BGB_NORMS.map((n) => n.id));
  function references(text, id) {
    const body = text.replace(/Bürgerlichen Gesetzbuchs?/gi, "");
    if (
      /(?:gesetz|ordnung|richtlinie|übereinkommen)[\p{L}-]*\b/iu.test(body) ||
      /\b[A-ZÄÖÜ]{2,}(?:G|O|VO)\b/u.test(body)
    )
      return [];
    return [
      ...new Set([...text.matchAll(/§{1,2}\s*(\d+[a-z]*)/g)].map((m) => m[1])),
    ].filter((n) => n !== id && knownIds.has(n));
  }
  window.statutorySchemas = (norm, worksheets, law = "BGB") => {
    const output = [];
    for (const sheet of worksheets) {
      const sentences = propositions(sheet.sourceText);
      sentences.forEach((source, index) => {
        const loc = sheet.sourceLabel;
        const [kind, prompt] = ruleType(source),
          parts = condition(source);
        const hasContext = source !== norm.text;
        const checks = [];
        if (parts) {
          checks.push({
            label: shorten(parts.premise, 120),
            question:
              "Ist folgende gesetzliche Voraussetzung nach dem konkreten Vortrag erfüllt? „" +
              parts.premise +
              "“",
          });
          checks.push({
            label: "Reichweite der Rechtsfolge",
            question:
              "Trägt die gesetzliche Folge die im Fall geprüfte Beurteilung? Rechtsfolgenpassage: „" +
              parts.effect +
              "“",
          });
        } else {
          checks.push({
            label: shorten(source.replace(/\s+/g, " "), 118),
            question: prompt + " Maßgeblicher Wortlaut: „" + source + "“",
          });
        }
        if (hasContext)
          checks.push({
            label: "Zusammenhang mit der übrigen Vorschrift",
            question:
              "Trägt die gewählte Regelung die Beurteilung auch unter Berücksichtigung der einschlägigen weiteren Aussagen, Verweisungen und Ausnahmen der Vorschrift " +
              (/^\d/.test(norm.id) ? (law === "GG" || window.GESETZE?.[law]?.unit === "Art." ? "Art. " : "§ ") : "") +
              norm.id +
              " " +
              law +
              "? Welche Bedeutung haben sie für den Fall?",
          });
        const links = law === "BGB" ? references(source, norm.id) : [];
        checks[0].refs = links;
        const label =
          loc.replace(" " + law, "") +
          (sentences.length > 1 ? " · Passage " + (index + 1) : "");
        output.push({
          title:
            label +
            " · " +
            kind +
            (sentences.length > 1 ? " · " + shorten(source, 58) : ""),
          obersatz:
            "Zu prüfen ist, ob die folgende Regelung aus " +
            loc +
            " auf den Sachverhalt Anwendung findet: „" +
            source +
            "“",
          conclusion:
            "Der erfasste Vortrag trägt die Anwendung der geprüften Regelung aus " +
            loc +
            " auf den Fall. „" +
            source +
            "“",
          checks,
          sourceLabel: loc,
          sourceText: source,
          statutory: true,
        });
      });
    }
    return output;
  };
})();
