// Eigenständige Rechtsfrage zu einer frei gewählten Vorschrift des lokalen Normenkatalogs.
(() => {
  "use strict";
  const M = window.KlickModell;
  const titel = "Individualschutz einer weiteren Vorschrift selbst prüfen";
  const rechtsprechung = {
    gericht: "BAG", datum: "2023-03-30", az: "8 AZR 120/22", fundstelle: "Rn. 19–20",
    url: "https://www.bundesarbeitsgericht.de/entscheidung/8-azr-120-22/",
    aussage: "Für den Individualschutz kommt es auf Inhalt, Zweck und Entstehungsgeschichte der Vorschrift an. Auch die deliktische Haftung muss sich in das gesetzliche Haftungssystem einfügen.",
  };
  const checks = [
    { label: "Zeitlich und sachlich geltende Rechtsnorm", question: "Enthält die für den Fall geltende Fassung ein hinreichend bestimmtes Gebot oder Verbot für den in Anspruch genommenen Adressaten?" },
    { label: "Individualschutz bezweckt", question: "Soll die Norm nach Wortlaut, Regelungszusammenhang und Entstehungsgeschichte wenigstens auch einzelne Personen vor einer bestimmten Rechtsguts- oder Interessenverletzung schützen?", rechtsprechung },
    { label: "Deliktische Haftung entspricht dem Regelungssystem", question: "Ist ein individueller Ersatzanspruch für den geprüften Verstoß vom Normzweck getragen und mit dem übrigen Haftungs- und Durchsetzungssystem vereinbar?", rechtsprechung },
    { label: "Persönlicher Schutzbereich", question: "Gehört die konkret betroffene Person gerade in ihrer Rolle zu dem durch diese Regelung geschützten Personenkreis?" },
    { label: "Sachlicher Schutzbereich", question: "Soll die Vorschrift genau das betroffene Interesse gegen die Art der eingetretenen Beeinträchtigung schützen?" },
  ];
  // These ASCII identifiers also work inside persisted relation and deep-link keys.
  function token(s) {
    return Array.from(s, (c) => c.codePointAt(0).toString(16)).join("-");
  }
  function branchFor(law) {
    const id = "g-" + token(law);
    const group = M.laws[law];
    const choice = {
      label: "Vorschrift in " + law, question: "Welche Regelung soll den Betroffenen schützen?", menue: true,
      get branches() {
        const values = group.norms.map((norm) => {
          const cite = M.citation(law, norm.id);
          const url = norm.url || (law === "BGB" ? "https://www.gesetze-im-internet.de/bgb/__" + norm.id + ".html" : group.source);
          return {
            id: "n-" + token(norm.id), label: cite + (norm.title ? " · " + norm.title : ""),
            source: ["Gesetzestext · " + cite, url], checks,
            conclusion: "Nach der gewählten rechtlichen Bewertung erfasst " + cite + " die Person und die konkrete Beeinträchtigung. Ein Ersatzanspruch setzt außerdem einen rechtswidrigen und schuldhaften Verstoß sowie einen zurechenbaren Schaden voraus.",
          };
        });
        Object.defineProperty(this, "branches", { value: values });
        return values;
      },
    };
    return { id, label: law, checks: [choice] };
  }
  const lawBranches = Object.keys(M.laws).sort((a, b) => a.localeCompare(b, "de")).map(branchFor);
  const schema = {
    title: titel, ergaenzung: true, schutzzweck: true, relationsprofil: "materiell",
    obersatz: "Zu prüfen ist, ob die gewählte Vorschrift den Betroffenen und sein konkretes Interesse im Sinne des § 823 Abs. 2 BGB schützt. Sie treffen die rechtliche Einordnung selbst.",
    conclusion: "Die gewählte Vorschrift erfasst nach der eingegebenen Bewertung den Betroffenen und sein Interesse.",
    negativeConclusion: "Nach der eingegebenen Bewertung greift der Individualschutz dieser Vorschrift im konkreten Fall nicht.",
    checks: [{ label: "Gesetz und Vorschrift", question: "Aus welchem Gesetz ergibt sich das geprüfte Gebot oder Verbot?", menue: true, branches: lawBranches }],
  };
  (window.KLICK_PFADE.BGB["823"] ||= []).push(schema);
  window.Schutzzweck = {
    titel,
    auswahl(law, id) {
      if (!M.lookup(law, id)) return null;
      const code = "g-" + token(law);
      return { "p0-choice": code, ["p0.b" + code + ".0-choice"]: "n-" + token(id) };
    },
  };
})();
