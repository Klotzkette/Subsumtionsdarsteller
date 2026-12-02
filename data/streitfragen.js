// Separate Prüfziele, damit eine neue Streitfrage bestehende Fallbewertungen nicht verändert.
(() => {
  "use strict";
  const c = (label, question) => ({ label, question });
  window.STREITFRAGEN = {
    BGB: {
      145: [
        {
          title: "Streitfrage · Fehlendes Erklärungsbewusstsein beim Angebot",
          obersatz:
            "Kann dem Erklärenden sein Verhalten als Willenserklärung für ein Angebot zugerechnet werden, obwohl ihm das Erklärungsbewusstsein fehlte?",
          conclusion:
            "Die Zurechnung als Willenserklärung ist nach der gewählten Auffassung bejaht. Bestimmtheit, Zugang und eine mögliche Anfechtung sind gesondert zu prüfen.",
          checks: [
            {
              label: "Willentliches Verhalten",
              question:
                "Hat die Person die äußerlich wahrnehmbare Handlung willentlich vorgenommen?",
              premise: true,
            },
            {
              label: "Fehlendes Erklärungsbewusstsein",
              question:
                "War der Person nicht bewusst, dass ihr Verhalten als rechtsgeschäftliche Erklärung aufgefasst werden konnte?",
              premise: true,
            },
            {
              label: "Bedeutung des fehlenden Erklärungsbewusstseins",
              kind: "Streitfrage",
              question:
                "Ist ein tatsächliches Erklärungsbewusstsein erforderlich, oder kann der zurechenbare Erklärungsschein genügen?",
              branches: [
                {
                  label: "Erklärung bei erkennbarer und vermeidbarer Außenwirkung",
                  note: "Nach diesem Maßstab zählt, ob die Person den Eindruck einer Erklärung erkennen und vermeiden konnte und der Empfänger ihr Verhalten tatsächlich als Erklärung verstand.",
                  source: [
                    "BGH, 7. Juni 1984 · IX ZR 66/83",
                    "https://ruessmann.jura.uni-saarland.de/bvr2006/Entscheidungen/IX_ZR_66_83.htm",
                  ],
                  checks: [
                    c(
                      "Erklärungsschein erkennbar und vermeidbar",
                      "Hätte der Handelnde bei der gebotenen Sorgfalt erkennen und vermeiden können, dass sein Verhalten als rechtsgeschäftliche Erklärung verstanden werden durfte?",
                    ),
                    c(
                      "Empfänger versteht das Verhalten als Erklärung",
                      "Hat der Empfänger das Verhalten tatsächlich in diesem Sinne verstanden?",
                    ),
                  ],
                },
                {
                  label: "Tatsächliches Erklärungsbewusstsein · Willenstheorie",
                  note: "Nach dieser Auffassung schließt das vorausgesetzte Fehlen des Erklärungsbewusstseins eine Willenserklärung aus.",
                  source: [
                    "Universität des Saarlandes · Willenserklärung",
                    "https://moodle.uni-saarland.de/mod/page/view.php?id=18257",
                  ],
                  outcome: "no",
                },
              ],
            },
          ],
        },
      ],
    },
    StGB: {
      15: [
        {
          title: "Streitfrage · Bedingter Vorsatz",
          obersatz:
            "Ist hinsichtlich des untersuchten Erfolgs bedingter Vorsatz anzunehmen?",
          conclusion:
            "Die ausgewählten Umstände tragen bedingten Vorsatz hinsichtlich des geprüften Erfolgs nach der gewählten Auffassung.",
          checks: [
            {
              label: "Abgrenzung zur bewussten Fahrlässigkeit",
              kind: "Streitfrage",
              question:
                "Nach welchem Maßstab beurteilen Sie die innere Haltung zur Tatzeit?",
              branches: [
                {
                  label: "Möglichen Erfolg erkannt und in Kauf genommen",
                  note: "Maßgeblich ist eine Gesamtwürdigung der Umstände zur Tatzeit.",
                  source: [
                    "BGH, 1. März 2018 · 4 StR 399/17",
                    "https://de.openlegaldata.io/case/bgh-2018-03-01-4-str-39917",
                  ],
                  checks: [
                    c(
                      "Möglichen Erfolg erkannt",
                      "Erkannte die Person den Eintritt als mögliche, nicht ganz fernliegende Folge?",
                    ),
                    c(
                      "Mit dem Erfolg abgefunden",
                      "Nahm sie den Erfolg hin, auch wenn er unerwünscht war? Ernsthaftes Vertrauen auf sein Ausbleiben spricht gegen dieses Merkmal.",
                    ),
                  ],
                },
                {
                  label: "Wahrscheinlichkeitstheorie · Literaturansicht",
                  note: "Dieser kognitive Ansatz stellt auf die subjektive Einschätzung der Wahrscheinlichkeit ab.",
                  source: [
                    "Universität Bonn · Strafrecht AT, Vorsatz",
                    "https://www.jura.uni-bonn.de/fileadmin/Fachbereich_Rechtswissenschaft/Einrichtungen/Lehrstuehle/Kindhaeuser/Strafrecht_AT/s-at-14.pdf",
                  ],
                  checks: [
                    c(
                      "Erfolg subjektiv für wahrscheinlich gehalten",
                      "Hielt die Person den Eintritt zur Tatzeit für mehr als bloß möglich? Eine überwiegende Wahrscheinlichkeit ist nach diesem Ansatz nicht erforderlich.",
                    ),
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  };
})();
