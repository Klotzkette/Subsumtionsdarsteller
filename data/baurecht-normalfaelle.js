// Normalfälle des privaten Baurechts nach §§ 632a, 650a ff. BGB.
// Die Makler- und Bauträgerverordnung und die HOAI sind noch nicht eingebunden;
// ihre Regeln werden deshalb hier nicht wiedergegeben.
(() => {
  "use strict";
  const book = ((window.KLICK_PFADE ||= {}).BGB ||= {});
  const fact = (label, question, ref) => ({ label, question, ...(ref ? { ref } : {}) });
  const choose = (label, question, ...branches) => ({ label, question, branches });
  const way = (label, conclusion, ...checks) => ({ label, checks, ...(conclusion ? { conclusion } : {}) });
  const settled = (label, conclusion, note) => ({
    label,
    outcome: "yes",
    ...(conclusion ? { conclusion } : {}),
    ...(note ? { note } : {}),
  });
  const barred = (label, negativeConclusion) => ({ label, outcome: "no", negativeConclusion });
  function add(id, title, obersatz, conclusion, checks) {
    (book[id] ||= []).push({ title, obersatz, conclusion, checks, ergaenzung: true });
  }

  add(
    "632a",
    "Abschlagszahlung für erbrachte Bauleistungen verlangen",
    "Der Unternehmer könnte vom Besteller nach § 632a Abs. 1 Satz 1 BGB eine Abschlagszahlung in Höhe des Wertes der erbrachten Leistungen verlangen.",
    "Der Unternehmer kann die Abschlagszahlung im geprüften Umfang verlangen.",
    [
      fact(
        "Werkvertrag",
        "Besteht zwischen den Beteiligten ein wirksamer Werkvertrag, insbesondere ein Bauvertrag?",
        "631",
      ),
      choose(
        "Art des Vertrags",
        "Um welchen Vertrag handelt es sich?",
        settled("Bauvertrag oder sonstiger Werkvertrag ohne Verbraucherschutzregeln"),
        way(
          "Verbraucherbauvertrag (§ 650i BGB)",
          "",
          fact(
            "Höchstens 90 Prozent der Gesamtvergütung",
            "Übersteigt der Gesamtbetrag aller Abschlagszahlungen einschließlich der jetzt verlangten 90 Prozent der vereinbarten Gesamtvergütung nicht (§ 650m Abs. 1 BGB)?",
            "650m",
          ),
          fact(
            "Sicherheit für den Verbraucher",
            "Hat der Unternehmer dem Verbraucher bei der ersten Abschlagszahlung eine Sicherheit von 5 Prozent der vereinbarten Gesamtvergütung geleistet oder wird sie durch Einbehalt erbracht (§ 650m Abs. 2 BGB)?",
            "650m",
          ),
        ),
        barred(
          "Bauträgervertrag (§ 650u BGB)",
          "Beim Bauträgervertrag kann der Unternehmer Abschlagszahlungen nur verlangen, soweit sie gemäß einer Verordnung auf Grund von Artikel 244 EGBGB vereinbart sind (§ 650v BGB). Maßgeblich sind danach die Vorgaben der Makler- und Bauträgerverordnung; sie sind in dieser Anwendung noch nicht eingebunden und gesondert zu prüfen.",
        ),
      ),
      fact(
        "Erbrachte und geschuldete Leistung",
        "Hat der Unternehmer die abgerechneten Leistungen tatsächlich erbracht und waren sie nach dem Vertrag geschuldet? Angelieferte oder eigens angefertigte Stoffe und Bauteile zählen nur, wenn dem Besteller Eigentum daran übertragen oder Sicherheit geleistet wird (§ 632a Abs. 1 Satz 6 BGB).",
      ),
      fact(
        "Höhe nach dem Wert der Leistung",
        "Entspricht der verlangte Betrag dem Wert der erbrachten Leistungen abzüglich bereits geleisteter Abschläge?",
      ),
      fact(
        "Prüfbare Aufstellung",
        "Sind die Leistungen durch eine Aufstellung nachgewiesen, die eine rasche und sichere Beurteilung ermöglicht (§ 632a Abs. 1 Satz 5 BGB)?",
      ),
      choose(
        "Vertragsgemäße Leistung",
        "Sind die erbrachten Leistungen vertragsgemäß? Die Beweislast dafür trägt bis zur Abnahme der Unternehmer (§ 632a Abs. 1 Satz 3 BGB).",
        settled("Ja"),
        settled(
          "Nein, es bestehen Mängel",
          "Wegen der Mängel kann der Besteller die Zahlung eines angemessenen Teils des Abschlags verweigern; angemessen ist in der Regel das Doppelte der voraussichtlichen Mängelbeseitigungskosten (§ 632a Abs. 1 Satz 2 und 4, § 641 Abs. 3 BGB).",
        ),
      ),
    ],
  );

  add(
    "650f",
    "Bauhandwerkersicherung verlangen",
    "Der Unternehmer könnte vom Besteller nach § 650f Abs. 1 Satz 1 BGB Sicherheit für die vereinbarte und noch nicht gezahlte Vergütung verlangen.",
    "Der Unternehmer kann Sicherheit in der geprüften Höhe verlangen. Leistet der Besteller sie nicht innerhalb einer angemessenen Frist, kann der Unternehmer die Leistung verweigern oder den Vertrag kündigen (§ 650f Abs. 5 BGB). Die üblichen Kosten der Sicherheit hat er dem Besteller bis zu 2 Prozent für das Jahr zu erstatten (§ 650f Abs. 3 BGB).",
    [
      fact(
        "Bauvertrag",
        "Besteht ein Vertrag über die Herstellung, die Wiederherstellung, die Beseitigung oder den Umbau eines Bauwerks, einer Außenanlage oder eines Teils davon (§ 650a Abs. 1 BGB)?",
        "650a",
      ),
      choose(
        "Besteller · § 650f Abs. 6 BGB",
        "Wer ist der Besteller?",
        settled("Unternehmer oder anderer Besteller ohne gesetzliche Ausnahme"),
        barred(
          "Juristische Person des öffentlichen Rechts, über deren Vermögen ein Insolvenzverfahren unzulässig ist",
          "Gegen diesen Besteller besteht kein Anspruch auf Bauhandwerkersicherung (§ 650f Abs. 6 Satz 1 Nr. 1 BGB).",
        ),
        barred(
          "Verbraucher bei einem Verbraucherbauvertrag oder Bauträgervertrag",
          "Gegen einen Verbraucher besteht bei einem Verbraucherbauvertrag oder Bauträgervertrag kein Anspruch auf Bauhandwerkersicherung (§ 650f Abs. 6 Satz 1 Nr. 2 BGB). Anders ist es nur, wenn ein Baubetreuer das Vorhaben betreut, der über die Finanzierungsmittel des Bestellers verfügen darf (§ 650f Abs. 6 Satz 2 BGB).",
        ),
      ),
      fact(
        "Offene Vergütung",
        "Steht aus dem Vertrag einschließlich der Zusatzaufträge noch Vergütung aus, oder besteht ein Anspruch, der an ihre Stelle getreten ist? Abnahme oder Erfüllungsverlangen des Bestellers schließen die Sicherheit nicht aus (§ 650f Abs. 1 Satz 3 BGB).",
      ),
      fact(
        "Höhe der Sicherheit",
        "Hält sich das Verlangen im Rahmen der noch nicht gezahlten Vergütung zuzüglich 10 Prozent für Nebenforderungen? Gegenforderungen des Bestellers mindern den Betrag nur, wenn sie unstreitig oder rechtskräftig festgestellt sind (§ 650f Abs. 1 Satz 1 und 4 BGB).",
      ),
    ],
  );

  (window.GRUNDLAGEN_BGB ||= []).push({
    label: "Bauvertrag · Abschlag und Sicherheit",
    items: [
      { law: "BGB", id: "632a", label: "Abschlagszahlung für Bauleistungen verlangen", basis: "§ 632a Abs. 1 BGB", path: "Abschlagszahlung für erbrachte Bauleistungen verlangen", claim: true },
      { law: "BGB", id: "650f", label: "Bauhandwerkersicherung verlangen", basis: "§ 650f Abs. 1 BGB", path: "Bauhandwerkersicherung verlangen", claim: true },
    ],
  });
})();
