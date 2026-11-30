// Normalfälle der Wohnraummiete: Kündigung, Miethöhe und Betriebskosten.
// Die Fragen folgen dem lokal eingebundenen Wortlaut der §§ 535 bis 577a BGB.
(() => {
  "use strict";
  const book = ((window.KLICK_PFADE ||= {}).BGB ||= {});
  const fact = (label, question, ref) => ({ label, question, ...(ref ? { ref } : {}) });
  const all = (label, ...children) => ({ label, all: children });
  const choose = (label, question, ...branches) => ({ label, question, branches });
  const way = (label, conclusion, ...checks) => ({
    label,
    checks,
    ...(conclusion ? { conclusion } : {}),
  });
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
  const notice = (reason) =>
    all(
      "Wirksame Kündigungserklärung",
      fact(
        "Schriftform",
        "Ist die Kündigung schriftlich erklärt, also eigenhändig unterschrieben (§ 568 Abs. 1 BGB)?",
        "568",
      ),
      reason,
      fact(
        "Zugang beim Mieter",
        "Ist das Kündigungsschreiben allen Mietern zugegangen?",
        "130",
      ),
    );

  add(
    "543",
    "Fristlose Kündigung der Wohnung wegen Zahlungsverzugs",
    "Der Vermieter könnte das Wohnraummietverhältnis nach § 543 Abs. 1, Abs. 2 Satz 1 Nr. 3 BGB in Verbindung mit § 569 Abs. 3 BGB fristlos gekündigt haben.",
    "Die fristlose Kündigung hat das Mietverhältnis beendet. Der Vermieter kann die Rückgabe der Wohnung verlangen (§ 546 Abs. 1 BGB).",
    [
      fact(
        "Mietverhältnis über Wohnraum",
        "Besteht zwischen den Beteiligten ein Mietverhältnis über Wohnraum?",
        "535",
      ),
      choose(
        "Höhe des Rückstands · § 543 Abs. 2 Satz 1 Nr. 3 BGB",
        "Welcher Mietrückstand bestand, als die Kündigung zuging? Ist der Mieter rechtskräftig zur Zahlung einer nach §§ 558 bis 560 BGB erhöhten Miete verurteilt worden, zählt in den ersten zwei Monaten danach nur der Rückstand aus der bisher geschuldeten Miete (§ 569 Abs. 3 Nr. 3 BGB).",
        way(
          "Zwei aufeinanderfolgende Termine · Buchst. a",
          "",
          fact(
            "Verzug an zwei aufeinanderfolgenden Terminen",
            "War der Mieter für zwei aufeinander folgende Termine mit der Miete oder einem Teil der Miete in Verzug?",
            "286",
          ),
          fact(
            "Rückstand übersteigt eine Monatsmiete",
            "Überstieg der Rückstand aus diesen beiden Terminen die Miete für einen Monat (§ 569 Abs. 3 Nr. 1 BGB)?",
            "569",
          ),
        ),
        way(
          "Längerer Zeitraum · Buchst. b",
          "",
          fact(
            "Rückstand in Höhe von zwei Monatsmieten",
            "War der Mieter in einem Zeitraum, der sich über mehr als zwei Termine erstreckt, mit einem Betrag in Verzug, der die Miete für zwei Monate erreicht?",
            "286",
          ),
        ),
        barred(
          "Geringerer Rückstand",
          "Der Rückstand erreicht die Schwellen des § 543 Abs. 2 Satz 1 Nr. 3 BGB nicht. Eine ordentliche Kündigung wegen schuldhafter Pflichtverletzung nach § 573 Abs. 2 Nr. 1 BGB ist gesondert zu prüfen.",
        ),
      ),
      fact(
        "Verzug zu vertreten",
        "Hatte der Mieter die Nichtzahlung zu vertreten (§ 286 Abs. 4 BGB)? Soweit die Miete wegen eines Mangels gemindert war, war sie nicht geschuldet und zählt nicht zum Rückstand (§ 536 Abs. 1 BGB). Am Verzug fehlt es auch, soweit der Mieter die Miete zu Recht zurückbehalten hat (§ 320 BGB).",
        "536",
      ),
      notice(
        fact(
          "Kündigungsgrund angegeben",
          "Nennt das Kündigungsschreiben den Zahlungsverzug als Kündigungsgrund (§ 569 Abs. 4 BGB)?",
          "569",
        ),
      ),
      fact(
        "Keine Befriedigung vor der Kündigung",
        "Hat der Mieter den Rückstand nicht vollständig ausgeglichen, bevor ihm die Kündigung zuging (§ 543 Abs. 2 Satz 2 BGB)?",
      ),
      fact(
        "Keine unverzügliche Aufrechnung",
        "Fehlt es an einer Aufrechnung, mit der sich der Mieter von der Schuld befreien konnte und die er unverzüglich nach der Kündigung erklärt hat (§ 543 Abs. 2 Satz 3 BGB)?",
        "387",
      ),
      choose(
        "Schonfristzahlung · § 569 Abs. 3 Nr. 2 BGB",
        "Wurde der Vermieter spätestens zwei Monate nach Rechtshängigkeit des Räumungsanspruchs wegen der fälligen Miete und der fälligen Nutzungsentschädigung befriedigt, oder hat sich eine öffentliche Stelle dazu verpflichtet?",
        settled(
          "Nein",
          "",
          "Solange seit Rechtshängigkeit des Räumungsanspruchs noch keine zwei Monate abgelaufen sind, kann die Kündigung durch Befriedigung des Vermieters oder die Verpflichtung einer öffentlichen Stelle noch unwirksam werden (§ 569 Abs. 3 Nr. 2 Satz 1 BGB).",
        ),
        barred(
          "Ja, und in den letzten zwei Jahren wurde keine Kündigung auf diese Weise unwirksam",
          "Die fristlose Kündigung ist durch die Schonfristzahlung unwirksam geworden (§ 569 Abs. 3 Nr. 2 Satz 1 BGB). Eine hilfsweise erklärte ordentliche Kündigung ist gesondert zu prüfen.",
        ),
        settled(
          "Ja, aber vor nicht mehr als zwei Jahren wurde schon eine Kündigung auf diese Weise unwirksam",
          "",
          "Die erneute Schonfristzahlung heilt die Kündigung nicht (§ 569 Abs. 3 Nr. 2 Satz 2 BGB).",
        ),
      ),
    ],
  );

  add(
    "573",
    "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs",
    "Der Vermieter könnte das Wohnraummietverhältnis nach § 573 Abs. 1 Satz 1, Abs. 2 Nr. 2 BGB wegen Eigenbedarfs ordentlich gekündigt haben.",
    "Die Eigenbedarfskündigung beendet das Mietverhältnis mit Ablauf der Kündigungsfrist. Der Vermieter kann dann die Rückgabe der Wohnung verlangen (§ 546 Abs. 1 BGB).",
    [
      choose(
        "Geschütztes Mietverhältnis über Wohnraum",
        "Welches Mietverhältnis über Wohnraum soll gekündigt werden?",
        settled("Unbefristetes Mietverhältnis mit Kündigungsschutz"),
        barred(
          "Wirksam befristetes Mietverhältnis · Zeitmietvertrag",
          "Ein auf bestimmte Zeit eingegangenes Mietverhältnis endet mit Ablauf der Mietzeit und kann vorher nur außerordentlich gekündigt werden (§ 542 Abs. 2 BGB). Eine ordentliche Kündigung wegen Eigenbedarfs scheidet aus.",
        ),
        {
          label: "Vom Kündigungsschutz ausgenommen · § 549 Abs. 2 oder 3 BGB",
          outcome: "unknown",
          note: "§ 573 BGB gilt für dieses Mietverhältnis nicht (§ 549 Abs. 2 und 3 BGB). Der Vermieter braucht für die ordentliche Kündigung kein berechtigtes Interesse; Eigenbedarf ist hier nicht zu prüfen. Zu prüfen bleiben Schriftform, Zugang und Kündigungsfrist (§ 568 Abs. 1, § 573c BGB). Im Studenten- oder Jugendwohnheim bleibt außerdem der Widerspruch des Mieters nach §§ 574 bis 574c BGB möglich, weil § 549 Abs. 3 BGB diese Vorschriften nicht ausnimmt.",
        },
      ),
      all(
        "Eigenbedarf · § 573 Abs. 2 Nr. 2 BGB",
        fact(
          "Begünstigte Person",
          "Benötigt der Vermieter die Räume als Wohnung für sich, einen Familienangehörigen oder einen Angehörigen seines Haushalts?",
        ),
        fact(
          "Ernsthafter, nachvollziehbarer Nutzungswunsch",
          "Beruht der Wunsch, die Wohnung selbst oder durch die begünstigte Person zu nutzen, auf vernünftigen und nachvollziehbaren Gründen, und ist er ernsthaft?",
        ),
      ),
      notice(
        fact(
          "Gründe im Kündigungsschreiben",
          "Nennt das Kündigungsschreiben die Person, für die die Wohnung benötigt wird, und deren Interesse an der Wohnung (§ 573 Abs. 3 BGB)?",
        ),
      ),
      fact(
        "Kündigungsfrist",
        "Ist die Frist des § 573c Abs. 1 BGB gewahrt: Zugang spätestens am dritten Werktag eines Kalendermonats zum Ablauf des übernächsten Monats, für den Vermieter verlängert um jeweils drei Monate nach fünf und nach acht Jahren seit der Überlassung?",
        "573c",
      ),
      choose(
        "Kündigungssperre nach Umwandlung · § 577a BGB",
        "Ist nach der Überlassung an den Mieter an der Wohnung Wohnungseigentum begründet und veräußert worden (§ 577a Abs. 1 BGB), oder ist der vermietete Wohnraum nach der Überlassung an eine Personengesellschaft oder an mehrere Erwerber veräußert oder zu deren Gunsten mit einem Recht belastet worden, dessen Ausübung dem Mieter den vertragsgemäßen Gebrauch entzieht (§ 577a Abs. 1a Satz 1 BGB)? Absatz 1a gilt nicht, wenn die Gesellschafter oder Erwerber derselben Familie oder demselben Haushalt angehören oder das Wohnungseigentum schon vor der Überlassung begründet war (§ 577a Abs. 1a Satz 2 BGB).",
        settled("Nein"),
        way(
          "Ja",
          "",
          fact(
            "Sperrfrist abgelaufen",
            "Waren bei der Kündigung seit der Veräußerung, im Fall des § 577a Abs. 1a BGB seit der Veräußerung oder Belastung, drei Jahre oder die durch Landesverordnung bestimmte längere Frist von bis zu zehn Jahren abgelaufen (§ 577a Abs. 1, 2 und 2a BGB)?",
            "577a",
          ),
        ),
      ),
      fact(
        "Kein Rechtsmissbrauch",
        "Ist die Kündigung nicht rechtsmissbräuchlich, etwa weil der Vermieter den Eigenbedarf schon bei Abschluss des Mietvertrags beabsichtigte und den Mieter darüber nicht aufklärte oder weil der geltend gemachte Wohnbedarf weit überhöht ist?",
        "242",
      ),
      choose(
        "Widerspruch des Mieters · §§ 574, 574b BGB",
        "Hat der Mieter der Kündigung in Textform und rechtzeitig widersprochen, weil die Beendigung für ihn, seine Familie oder einen Haushaltsangehörigen eine nicht zu rechtfertigende Härte bedeutet? Der Vermieter kann die Fortsetzung ablehnen, wenn der Widerspruch nicht spätestens zwei Monate vor der Beendigung des Mietverhältnisses erklärt wurde; hat er nicht rechtzeitig auf Möglichkeit, Form und Frist des Widerspruchs hingewiesen, genügt die Erklärung im ersten Termin des Räumungsrechtsstreits (§ 574b Abs. 2 BGB).",
        settled("Nein, nicht rechtzeitig, oder die Interessen des Vermieters überwiegen"),
        barred(
          "Ja, rechtzeitig, und die Härte überwiegt",
          "Der Mieter kann die Fortsetzung des Mietverhältnisses verlangen, solange dies unter Berücksichtigung aller Umstände angemessen ist (§§ 574, 574a BGB).",
        ),
      ),
    ],
  );

  add(
    "558",
    "Zustimmung zur Mieterhöhung bis zur ortsüblichen Vergleichsmiete",
    "Der Vermieter könnte vom Mieter nach § 558 Abs. 1 BGB die Zustimmung zur Erhöhung der Miete bis zur ortsüblichen Vergleichsmiete verlangen.",
    "Der Vermieter kann die Zustimmung zur verlangten Mieterhöhung beanspruchen. Die erhöhte Miete wird mit Beginn des dritten Kalendermonats nach Zugang des Erhöhungsverlangens geschuldet (§ 558b Abs. 1 BGB).",
    [
      fact(
        "Mieterhöhung nicht ausgeschlossen",
        "Besteht ein Mietverhältnis über Wohnraum, das nicht nach § 549 Abs. 2 oder 3 BGB von den §§ 557 bis 561 BGB ausgenommen ist und bei dem die Erhöhung weder durch Vereinbarung ausgeschlossen ist noch eine Staffel- oder Indexmiete gilt (§ 557 Abs. 3, §§ 557a, 557b BGB)?",
        "557",
      ),
      all(
        "Wartefristen · § 558 Abs. 1 BGB",
        fact(
          "Miete seit 15 Monaten unverändert",
          "Ist die Miete in dem Zeitpunkt, zu dem die Erhöhung eintreten soll, seit 15 Monaten unverändert? Erhöhungen nach §§ 559 bis 560 BGB bleiben außer Betracht.",
        ),
        fact(
          "Jahressperrfrist",
          "Ist das Erhöhungsverlangen frühestens ein Jahr nach der letzten Mieterhöhung geltend gemacht worden?",
        ),
      ),
      all(
        "Form und Begründung · § 558a BGB",
        fact("Textform", "Ist das Erhöhungsverlangen dem Mieter in Textform erklärt worden?"),
        fact(
          "Begründung",
          "Ist das Verlangen begründet, etwa mit einem Mietspiegel, einer Mietdatenbank, einem Sachverständigengutachten oder drei Vergleichswohnungen? Enthält ein qualifizierter Mietspiegel Angaben für die Wohnung, müssen diese mitgeteilt sein (§ 558a Abs. 3 BGB).",
          "558a",
        ),
      ),
      fact(
        "Ortsübliche Vergleichsmiete",
        "Übersteigt die verlangte Miete die ortsübliche Vergleichsmiete für vergleichbaren Wohnraum nicht (§ 558 Abs. 2 BGB)?",
      ),
      fact(
        "Kappungsgrenze",
        "Erhöht sich die Miete innerhalb von drei Jahren um nicht mehr als 20 Prozent, in den durch Landesverordnung bestimmten Gebieten um nicht mehr als 15 Prozent (§ 558 Abs. 3 BGB)?",
      ),
      choose(
        "Durchsetzung · § 558b BGB",
        "Hat der Mieter bis zum Ablauf des zweiten Kalendermonats nach Zugang des Verlangens zugestimmt?",
        settled("Ja", "Mit der Zustimmung des Mieters ist die Mieterhöhung vereinbart. Er schuldet die erhöhte Miete mit Beginn des dritten Kalendermonats nach dem Zugang des Erhöhungsverlangens (§ 558b Abs. 1 BGB)."),
        settled(
          "Die Zustimmungsfrist läuft noch",
          "",
          "Auf Zustimmung klagen kann der Vermieter erst nach Ablauf der Zustimmungsfrist (§ 558b Abs. 2 Satz 1 BGB).",
        ),
        way(
          "Nein",
          "",
          fact(
            "Klagefrist",
            "Wird die Klage auf Zustimmung innerhalb von drei weiteren Monaten nach Ablauf der Zustimmungsfrist erhoben (§ 558b Abs. 2 Satz 2 BGB)?",
            "558b",
          ),
        ),
      ),
    ],
  );

  add(
    "556",
    "Betriebskostennachzahlung aus der Jahresabrechnung verlangen",
    "Der Vermieter könnte vom Mieter die Nachzahlung aus der Betriebskostenabrechnung verlangen (§ 535 Abs. 2, § 556 BGB in Verbindung mit der Umlagevereinbarung).",
    "Der Vermieter kann die Nachzahlung aus der Betriebskostenabrechnung im geprüften Umfang verlangen.",
    [
      fact(
        "Umlagevereinbarung",
        "Haben die Parteien vereinbart, dass der Mieter Betriebskosten trägt und darauf Vorauszahlungen leistet (§ 556 Abs. 1 und 2 BGB)?",
      ),
      fact(
        "Umlagefähige Kosten",
        "Betrifft die Nachforderung nur vereinbarte, laufend entstehende Betriebskosten im Sinne des § 556 Abs. 1 Satz 2 BGB und der Betriebskostenverordnung, also keine Verwaltungs-, Instandhaltungs- oder Instandsetzungskosten?",
      ),
      fact(
        "Formell ordnungsgemäße Abrechnung",
        "Enthält die Abrechnung eine geordnete Zusammenstellung der Gesamtkosten, den Verteilerschlüssel, die Berechnung des Anteils des Mieters und den Abzug seiner Vorauszahlungen?",
      ),
      choose(
        "Abrechnungsfrist · § 556 Abs. 3 Satz 2 und 3 BGB",
        "Ist die Abrechnung dem Mieter bis zum Ablauf des zwölften Monats nach Ende des Abrechnungszeitraums zugegangen?",
        settled("Ja"),
        way(
          "Nein",
          "",
          fact(
            "Verspätung nicht zu vertreten",
            "Hat der Vermieter die verspätete Geltendmachung nicht zu vertreten, etwa weil ihm ein Versorger unverschuldet erst später abgerechnet hat?",
          ),
        ),
      ),
      choose(
        "Einwendungen des Mieters · § 556 Abs. 3 Satz 5 und 6 BGB",
        "Hat der Mieter innerhalb von zwölf Monaten nach Zugang der Abrechnung Einwendungen mitgeteilt?",
        way(
          "Ja, die Frist läuft noch oder der Mieter hat die Verspätung nicht zu vertreten",
          "",
          fact(
            "Inhaltlich richtige Abrechnung",
            "Sind die abgerechneten Kosten in der geforderten Höhe tatsächlich entstanden, nach dem vereinbarten oder gesetzlichen Schlüssel verteilt und mit dem Grundsatz der Wirtschaftlichkeit vereinbar?",
          ),
        ),
        settled(
          "Nein, und er hat die Verspätung zu vertreten",
          "",
          "Nach Ablauf der Frist kann der Mieter Einwendungen gegen die Abrechnung nicht mehr geltend machen (§ 556 Abs. 3 Satz 6 BGB).",
        ),
      ),
      fact(
        "Belegeinsicht nicht verweigert",
        "Hat der Vermieter eine verlangte Einsicht in die Abrechnungsbelege gewährt, oder hat der Mieter keine Einsicht verlangt (§ 556 Abs. 4 BGB)?",
      ),
    ],
  );

  add(
    "556g",
    "Zu viel gezahlte Miete zurückverlangen · Mietpreisbremse",
    "Der Mieter könnte vom Vermieter nach § 556g Abs. 1 Satz 3 BGB in Verbindung mit § 812 Abs. 1 Satz 1 Alt. 1 BGB die Miete zurückverlangen, soweit sie die nach §§ 556d, 556e BGB zulässige Miete übersteigt.",
    "Der Mieter kann die zu viel gezahlte Miete für den geprüften Zeitraum zurückverlangen. §§ 814 und 817 Satz 2 BGB stehen dem nicht entgegen (§ 556g Abs. 1 Satz 4 BGB).",
    [
      fact(
        "Wohnraum im Gebiet mit angespanntem Wohnungsmarkt",
        "Lag die Wohnung bei Abschluss des Mietvertrags in einem Gebiet, das durch eine wirksame Rechtsverordnung der Landesregierung als Gebiet mit angespanntem Wohnungsmarkt bestimmt war (§ 556d Abs. 1 und 2 BGB), und ist das Mietverhältnis nicht nach § 549 Abs. 2 oder 3 BGB von den §§ 556d bis 556g BGB ausgenommen?",
        "556d",
      ),
      fact(
        "Miete über der zulässigen Höhe",
        "Übersteigt die bei Mietbeginn vereinbarte Miete die ortsübliche Vergleichsmiete um mehr als 10 Prozent (§ 556d Abs. 1 BGB)?",
      ),
      choose(
        "Ausnahmen · §§ 556e, 556f BGB",
        "Beruft sich der Vermieter auf eine höhere Vormiete, eine Modernisierung, die erstmalige Nutzung und Vermietung nach dem 1. Oktober 2014 oder die erste Vermietung nach umfassender Modernisierung?",
        settled("Nein"),
        way(
          "Ja",
          "",
          fact(
            "Ausnahme trägt die verlangte Miete nicht",
            "Liegen die Voraussetzungen der Ausnahme nicht vor, übersteigt die Miete auch den danach zulässigen Betrag oder kann sich der Vermieter für den geltend gemachten Zeitraum nicht auf die Ausnahme berufen, weil er die Auskunft nach § 556g Abs. 1a Satz 1 BGB nicht vor der Vertragserklärung des Mieters in Textform erteilt hat? Ohne Auskunft ist die Berufung ausgeschlossen (Satz 2). Hat er eine unterbliebene Auskunft formgerecht nachgeholt, kann er sich erst zwei Jahre nach der Nachholung auf die Ausnahme berufen (Satz 3); war die Auskunft nur formwidrig erteilt, ab der formgerechten Nachholung (Satz 4).",
            "556e",
          ),
        ),
      ),
      fact(
        "Rüge in Textform",
        "Hat der Mieter den Verstoß in Textform gerügt und sich dabei, wenn der Vermieter eine Auskunft erteilt hat, auf diese Auskunft bezogen (§ 556g Abs. 2 Satz 1 und 2, Abs. 4 BGB)?",
      ),
      choose(
        "Zeitraum der Rückforderung · § 556g Abs. 2 Satz 3 BGB",
        "Wann wurde das Mietverhältnis begründet, und wann ist die Rüge dem Vermieter zugegangen?",
        settled(
          "Mietverhältnis ab dem 1. April 2020 begründet · Rüge innerhalb von 30 Monaten nach Mietbeginn und während des Mietverhältnisses",
          "Der Mieter kann die gesamte seit Mietbeginn zu viel gezahlte Miete zurückverlangen (§ 556g Abs. 1 Satz 3, Abs. 2 BGB). §§ 814 und 817 Satz 2 BGB stehen dem nicht entgegen (§ 556g Abs. 1 Satz 4 BGB).",
        ),
        settled(
          "Mietverhältnis ab dem 1. April 2020 begründet · Rüge später als 30 Monate nach Mietbeginn, aber während des Mietverhältnisses",
          "Der Mieter kann nur die nach Zugang der Rüge fällig gewordene zu viel gezahlte Miete zurückverlangen (§ 556g Abs. 1 Satz 3, Abs. 2 Satz 3 BGB). §§ 814 und 817 Satz 2 BGB stehen dem nicht entgegen (§ 556g Abs. 1 Satz 4 BGB).",
        ),
        settled(
          "Mietverhältnis vor dem 1. April 2020 begründet · Rüge während des Mietverhältnisses",
          "Der Mieter kann nur die nach Zugang der Rüge fällig gewordene zu viel gezahlte Miete zurückverlangen. Für vor dem 1. April 2020 begründete Mietverhältnisse gilt die frühere Fassung des § 556g Abs. 2 BGB; die 30-Monats-Regel des § 556g Abs. 2 Satz 3 BGB greift nicht.",
        ),
        barred(
          "Erst nach Beendigung des Mietverhältnisses",
          "War das Mietverhältnis bei Zugang der Rüge bereits beendet, kann nur nach Zugang der Rüge fällig gewordene Miete zurückverlangt werden (§ 556g Abs. 2 Satz 3 BGB). Solche Miete fällt nach Mietende nicht mehr an.",
        ),
      ),
      fact(
        "Überhöhte Miete gezahlt",
        "Hat der Mieter die überhöhte Miete für den geltend gemachten Zeitraum tatsächlich gezahlt?",
      ),
    ],
  );

  const item = (id, label, basis, path, claim) => ({ law: "BGB", id, label, basis, path, claim });
  (window.GRUNDLAGEN_BGB ||= []).push({
    label: "Wohnraummiete · Kündigung, Miethöhe und Betriebskosten",
    items: [
      item("536", "Miete wegen eines Mangels mindern", "§ 536 Abs. 1 BGB", "Mietminderung wegen eines Sachmangels", false),
      item("543", "Fristlose Kündigung wegen Zahlungsverzugs", "§ 543 Abs. 2 Satz 1 Nr. 3, § 569 Abs. 3 BGB", "Fristlose Kündigung der Wohnung wegen Zahlungsverzugs", false),
      item("573", "Kündigung wegen Eigenbedarfs", "§ 573 Abs. 2 Nr. 2, § 573c BGB", "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs", false),
      item("558", "Zustimmung zur Mieterhöhung verlangen", "§§ 558, 558a, 558b BGB", "Zustimmung zur Mieterhöhung", true),
      item("556", "Betriebskostennachzahlung verlangen", "§ 535 Abs. 2, § 556 BGB", "Betriebskostennachzahlung aus der Jahresabrechnung verlangen", true),
      item("556g", "Zu viel gezahlte Miete zurückverlangen (Mietpreisbremse)", "§ 556g Abs. 1 Satz 3, §§ 556d, 812 BGB", "Zu viel gezahlte Miete zurückverlangen", true),
      item("566", "Eintritt des Erwerbers in das Mietverhältnis", "§ 566 BGB", "Eintritt des Erwerbers in die Wohnraummiete", false),
    ],
  });
})();
