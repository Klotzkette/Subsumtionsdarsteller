// Beschwerden zum Bundespatentgericht. Beträge je Antragsteller gemäß Teil B
// des Gebührenverzeichnisses zu § 2 Absatz 1 PatKostG (XML vom 2.11.2026).
(() => {
  "use strict";

  const source = "https://www.gesetze-im-internet.de/patkostg/anlage.html";
  const courts = [{ value: "patent", label: "Bundespatentgericht" }];
  const cases = [
    {
      value: "opposition",
      label:
        "Beschwerde gegen die Einspruchsentscheidung der Patentabteilung (§ 73 Abs. 1 PatG)",
      number: "401 100",
      amount: 500,
    },
    {
      value: "costOrder",
      label: "Beschwerde gegen einen Kostenfestsetzungsbeschluss",
      number: "401 200",
      amount: 50,
    },
    {
      value: "application",
      label:
        "Beschwerde gegen die Zurückweisung einer Patentanmeldung (§ 73 Abs. 1 PatG)",
      number: "401 300",
      amount: 200,
    },
  ];
  const regular = [
    {
      value: "current",
      label: "Aktueller Gebührensatz, reguläre Beschwerdegebühr bei Einlegung",
    },
    {
      value: "previous",
      label: "Früherer Gebührensatz oder maßgeblicher Zeitpunkt unklar",
    },
    {
      value: "exception",
      label: "Gebührenbefreiung, Rückzahlung oder weiterer Sonderfall",
    },
  ];
  const directory = "Anlage zu § 2 Abs. 1 PatKostG, Teil B";

  function evaluate(state = {}) {
    const form = [];
    const base = {
      amount: null,
      fee: null,
      rate: null,
      value: null,
      base: null,
      kv: "",
      source,
      sourceUrl: source,
      sourceLabel: directory,
      note: "",
      missing: [],
    };
    function result(status, extra = {}) {
      return { form, result: { ...base, status, ...extra } };
    }
    function select(key, label, options, hint = "") {
      form.push({ key, label, options, hint, type: "select" });
      return options.find((option) => option.value === state[key]);
    }
    function pending() {
      return result("open", {
        missing: [form.at(-1).key],
        note: "Für die Berechnung fehlt die letzte angezeigte Angabe.",
      });
    }

    if (!select("court", "Gerichtsbarkeit", courts)) return pending();
    const procedure = select("procedure", "Welches Verfahren ist anhängig?", [
      ...cases,
      {
        value: "other",
        label:
          "Anderes Verfahren, etwa Nichtigkeitsklage oder gesonderter Antrag",
      },
    ]);
    if (!procedure) return pending();
    if (procedure.value === "other") {
      return result("manual", {
        note: "Teil B des Verzeichnisses enthält weitere Beschwerden, Klagen und Gehörsrügen. Für Patentnichtigkeitsklagen bestimmt insbesondere Nr. 402 100 eine wertabhängige Gebühr.",
      });
    }

    const treatment = select(
      "treatment",
      "Gebührenansatz für diese Beschwerde",
      regular,
      "Bei der Berechnung zählt die bei Einlegung fällige Gerichtsgebühr. § 13 PatKostG regelt den Übergang bei geänderten Gebührensätzen.",
    );
    if (!treatment) return pending();
    if (treatment.value === "previous") {
      const url = "https://www.gesetze-im-internet.de/patkostg/__13.html";
      return result("manual", {
        source: url,
        sourceUrl: url,
        sourceLabel: "§ 13 PatKostG",
        note: "Den maßgeblichen Gebührensatz nach der Fälligkeit, dem Beginn der Zahlungsfrist oder einer Vorauszahlung ermitteln.",
      });
    }
    if (treatment.value === "exception") {
      return result("manual", {
        note: "Teil B Abschnitt I nennt gebührenfreie Beschwerden, etwa in Verfahrenskostenhilfesachen. Für eine angeordnete Rückzahlung sind Entscheidung und tatsächlich gezahlte Gebühr maßgeblich.",
      });
    }
    form.push({
      key: "applicants",
      type: "number",
      label: "Zahl der gebührenrechtlichen Antragsteller",
      min: 1,
      step: 1,
      hint: "Die Festgebühr fällt für jeden Antragsteller gesondert an. Gemeinschaftliche Inhaber oder Anmelder eines betroffenen Schutzrechts zählen bei gemeinsam eingelegter Beschwerde zusammen als ein Antragsteller.",
    });
    const raw = String(state.applicants ?? "").trim();
    const applicants = Number(raw);
    const amount = applicants * procedure.amount;
    if (!/^\d+$/.test(raw) || applicants < 1 || !Number.isSafeInteger(amount))
      return pending();
    const kv = "PatKostG, Gebührenverzeichnis Nr. " + procedure.number;
    return result("calculated", {
      amount,
      fee: amount,
      kv,
      sourceLabel: kv,
      note:
        applicants +
        " × " +
        procedure.amount +
        " € Festgebühr. Der Betrag umfasst die Beschwerdegebühr. Auslagen, Vertretungskosten und Gebühren anderer Verfahrensabschnitte sind gesondert zu bestimmen.",
    });
  }

  window.GerichtskostenPatent = Object.freeze({
    courts,
    fields: (state) => evaluate(state).form,
    calculate: (state) => evaluate(state).result,
  });
})();
