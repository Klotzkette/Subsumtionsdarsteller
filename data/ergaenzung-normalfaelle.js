// Weitere Normalfälle: schwerer Raub, Körperverletzung mit Todesfolge, Eigenverwaltung,
// Stabilisierungsanordnung, Planbestätigung, Konformitätsbewertung und Mietkaution.
// Jede Frage folgt dem lokal eingebundenen Gesetzeswortlaut. Rechtsprechung steht nur
// dort, wo sie ein ungeschriebenes Merkmal trägt.
(() => {
  "use strict";
  const catalog = (window.KLICK_PFADE ||= {});
  const fact = (label, question, ref, rechtsprechung) => ({
    label,
    question,
    ...(ref ? { ref } : {}),
    ...(rechtsprechung ? { rechtsprechung } : {}),
  });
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
  const barred = (label, negativeConclusion) => ({
    label,
    outcome: "no",
    negativeConclusion,
  });
  function add(law, id, title, obersatz, conclusion, checks, sources) {
    ((catalog[law] ||= {})[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      ...(sources ? { sources } : {}),
      ergaenzung: true,
    });
  }
  // dejure.org löst Gericht, Datum und Aktenzeichen ohne erfundene Dokumentnummer auf.
  function decision(gericht, datum, az, fundstelle, aussage, herkunft) {
    const [y, m, d] = datum.split("-");
    return {
      gericht,
      datum,
      az,
      fundstelle,
      url:
        "https://dejure.org/dienste/vernetzung/rechtsprechung?Gericht=" +
        encodeURIComponent(gericht) +
        "&Datum=" +
        d + "." + m + "." + y +
        "&Aktenzeichen=" +
        encodeURIComponent(az),
      ...(aussage ? { aussage } : {}),
      ...(herkunft ? { herkunft } : {}),
    };
  }

  // ---------------------------------------------------------------- Strafrecht
  const band = decision(
    "BGH",
    "2001-03-22",
    "GSSt 1/00",
    "BGHSt 46, 321",
    "Eine Bande setzt den Zusammenschluss von mindestens drei Personen voraus, die sich für eine gewisse Dauer zur Begehung mehrerer selbständiger Taten verbunden haben.",
    "richterrecht",
  );
  const deathLink = decision(
    "BGH",
    "2002-10-09",
    "5 StR 42/02",
    "BGHSt 48, 34",
    "§ 227 StGB erfasst die der Körperverletzung eigentümliche Gefahr des tödlichen Ausgangs. Diese Gefahr kann schon von der Körperverletzungshandlung ausgehen.",
    "richterrecht",
  );
  const robbery = () =>
    all(
      "Raub · Grundtatbestand (§ 249 Abs. 1 StGB)",
      fact(
        "Fremde bewegliche Sache",
        "Stand die bewegliche Sache im Zeitpunkt der Tat mindestens im Miteigentum einer anderen Person?",
        "StGB:242",
      ),
      fact(
        "Wegnahme",
        "Hat die Person fremden Gewahrsam gebrochen und neuen, nicht notwendig eigenen Gewahrsam begründet?",
      ),
      fact(
        "Gewalt gegen eine Person oder qualifizierte Drohung",
        "Hat die Person Gewalt gegen eine Person angewandt oder mit gegenwärtiger Gefahr für Leib oder Leben gedroht?",
        "StGB:249",
      ),
      fact(
        "Nötigung als Mittel zum Gewahrsamswechsel",
        "Diente das Nötigungsmittel nach der Vorstellung der Person dazu, die Wegnahme zu ermöglichen, und bestand zwischen beiden ein enger zeitlicher und örtlicher Zusammenhang?",
      ),
      fact(
        "Vorsatz",
        "Handelte die Person hinsichtlich Wegnahme und Nötigungsmittel vorsätzlich?",
        "StGB:15",
      ),
      fact(
        "Zueignungsabsicht",
        "Wollte die Person die Sache oder den in ihr verkörperten Wert sich oder einem Dritten wenigstens vorübergehend aneignen und nahm sie dabei zumindest in Kauf, den Eigentümer dauerhaft aus seiner Position zu verdrängen?",
      ),
      fact(
        "Rechtswidrige Zueignung",
        "War die erstrebte Zueignung rechtswidrig, insbesondere mangels fälligen, einredefreien Anspruchs auf Übereignung gerade dieser Sache, und war dies vom Vorsatz umfasst?",
      ),
    );
  const guilt = () =>
    fact(
      "Rechtswidrigkeit und Schuld",
      "Handelte die Person rechtswidrig und schuldhaft, greift also weder ein Rechtfertigungsgrund noch ein Schuldausschließungs- oder Entschuldigungsgrund ein?",
    );
  // § 250 Abs. 2 StGB wird als besonders schwerer Raub bezeichnet.
  const heavy = (variant) =>
    "Die Angaben tragen einen " +
    (variant.startsWith("Abs. 2") ? "besonders schweren" : "schweren") +
    " Raub nach § 249 Abs. 1, § 250 " +
    variant +
    " StGB. Ob ein minder schwerer Fall nach § 250 Abs. 3 StGB vorliegt, ist eine Frage der Strafzumessung.";
  const otherVariant =
    "Der geprüfte Umstand des § 250 StGB liegt nach den Angaben nicht vor. Kommt ein anderer Umstand des § 250 StGB in Betracht, ist er über die Auswahl „Erschwerender Umstand“ gesondert zu prüfen.";
  const variant = (label, cite, ...checks) => ({
    ...way(label, heavy(cite), ...checks),
    negativeConclusion: otherVariant,
  });
  add(
    "StGB",
    "250",
    "Schwerer Raub · Waffe, gefährliches Werkzeug, Gefährdung oder Bande",
    "Die Person könnte sich wegen schweren Raubes nach § 249 Abs. 1, § 250 StGB strafbar gemacht haben, wenn zum Raub ein erschwerender Umstand des § 250 Abs. 1 oder Abs. 2 StGB hinzutritt.",
    "Die Angaben tragen einen schweren Raub nach § 249 Abs. 1, § 250 StGB.",
    [
      robbery(),
      choose(
        "Erschwerender Umstand",
        "Welcher Umstand des § 250 StGB kommt nach dem Sachverhalt in Betracht? Die Umstände des Absatzes 2 (Freiheitsstrafe nicht unter fünf Jahren) wiegen schwerer als die des Absatzes 1 (nicht unter drei Jahren). Bei mehreren Umständen zuerst einen Umstand des Absatzes 2 prüfen.",
        variant(
          "Waffe oder gefährliches Werkzeug verwendet · Abs. 2 Nr. 1",
          "Abs. 2 Nr. 1",
          fact(
            "Waffe oder anderes gefährliches Werkzeug",
            "Handelte es sich um eine Waffe – eine bei der Tat ungeladene Schusswaffe zählt nicht dazu – oder um einen Gegenstand, der nach seiner Beschaffenheit und der Art seines Einsatzes erhebliche Verletzungen herbeiführen kann? Eine bloße Scheinwaffe genügt hier nicht; für sie kommt nur Abs. 1 Nr. 1 Buchst. b in Betracht.",
          ),
          fact(
            "Bei der Tat verwendet",
            "Hat der Täter oder ein anderer Beteiligter den Gegenstand bei der Tat als Mittel der Gewalt oder der Drohung tatsächlich eingesetzt? Bei einer Drohung muss das Opfer den Gegenstand und die Androhung seines Einsatzes wahrgenommen haben.",
          ),
          fact(
            "Vorsatz zum Verwenden",
            "Umfasste der Vorsatz die Gefährlichkeit des Gegenstands und seinen Einsatz als Nötigungsmittel?",
            "StGB:15",
          ),
        ),
        variant(
          "Waffe oder gefährliches Werkzeug bei sich geführt · Abs. 1 Nr. 1 Buchst. a",
          "Abs. 1 Nr. 1 Buchst. a",
          fact(
            "Waffe oder anderes gefährliches Werkzeug",
            "Handelte es sich um eine Waffe oder um einen Gegenstand, der nach seiner objektiven Beschaffenheit geeignet ist, erhebliche Verletzungen herbeizuführen? Scheinwaffen und ungeladene Schusswaffen, zu denen auch keine Munition mitgeführt wird, fallen nur unter Buchst. b.",
          ),
          fact(
            "Bei sich geführt",
            "Hatte der Täter oder ein anderer Beteiligter den Gegenstand während der Tat griffbereit zur Verfügung, sodass er sich seiner jederzeit bedienen konnte?",
          ),
          fact(
            "Vorsatz zum Beisichführen",
            "War der Person bewusst, dass sie oder ein anderer Beteiligter den Gegenstand griffbereit bei sich hatte?",
            "StGB:15",
          ),
        ),
        variant(
          "Sonstiges Werkzeug oder Mittel in Verwendungsabsicht · Abs. 1 Nr. 1 Buchst. b",
          "Abs. 1 Nr. 1 Buchst. b",
          fact(
            "Werkzeug oder Mittel bei sich geführt",
            "Führte der Täter oder ein anderer Beteiligter ein sonstiges Werkzeug oder Mittel bei sich, etwa ein Fesselungsmittel oder eine ungeladene Schusswaffe? Gegenstände, die schon nach ihrem äußeren Erscheinungsbild offensichtlich ungefährlich sind, scheiden aus.",
          ),
          fact(
            "Verwendungsabsicht",
            "Sollte der Gegenstand dazu dienen, den Widerstand einer anderen Person durch Gewalt oder Drohung mit Gewalt zu verhindern oder zu überwinden?",
          ),
          fact(
            "Vorsatz zum Beisichführen und zum Zweck",
            "War der Person bewusst, dass sie oder ein anderer Beteiligter den Gegenstand bei sich führte und dass er diesem Zweck dienen sollte?",
            "StGB:15",
          ),
        ),
        variant(
          "Gefahr einer schweren Gesundheitsschädigung · Abs. 1 Nr. 1 Buchst. c",
          "Abs. 1 Nr. 1 Buchst. c",
          fact(
            "Konkrete Gefahr durch die Tat",
            "Hat der Täter oder ein anderer Beteiligter eine andere Person durch die Tat in die konkrete Gefahr einer schweren Gesundheitsschädigung gebracht?",
          ),
          fact(
            "Gefährdungsvorsatz",
            "Umfasste der Vorsatz die Umstände, aus denen sich die konkrete Gefahr ergab?",
            "StGB:15",
          ),
        ),
        variant(
          "Bandenraub · Abs. 1 Nr. 2",
          "Abs. 1 Nr. 2",
          fact(
            "Bande",
            "Haben sich mindestens drei Personen für eine gewisse Dauer zur fortgesetzten Begehung von Raub oder Diebstahl verbunden?",
            null,
            band,
          ),
          fact(
            "Mitglied und Mitwirkung",
            "Hat die Person den Raub als Mitglied dieser Bande und unter Mitwirkung eines anderen Bandenmitglieds begangen?",
          ),
          fact(
            "Vorsatz zur bandenmäßigen Begehung",
            "Umfasste der Vorsatz die Bandenabrede und die Mitwirkung des anderen Mitglieds?",
            "StGB:15",
          ),
        ),
        variant(
          "Bandenraub mit Waffe · Abs. 2 Nr. 2",
          "Abs. 2 Nr. 2",
          fact(
            "Bandenraub nach Abs. 1 Nr. 2",
            "Hat die Person den Raub als Mitglied einer Bande, in der sich mindestens drei Personen für eine gewisse Dauer zur fortgesetzten Begehung von Raub oder Diebstahl verbunden haben, unter Mitwirkung eines anderen Bandenmitglieds begangen?",
            null,
            band,
          ),
          fact(
            "Waffe bei sich geführt",
            "Führte der Täter oder ein anderer Beteiligter dabei eine Waffe bei sich? Eine Scheinwaffe, eine ungeladene Schusswaffe ohne mitgeführte Munition oder ein anderes gefährliches Werkzeug genügt für diese Nummer nicht.",
          ),
          fact(
            "Vorsatz zu Bande und Waffe",
            "Umfasste der Vorsatz der Person die Bandenabrede, die Mitwirkung des anderen Bandenmitglieds und den Umstand, dass der Täter oder ein anderer Beteiligter eine Waffe bei sich führte?",
            "StGB:15",
          ),
        ),
        variant(
          "Schwere körperliche Misshandlung · Abs. 2 Nr. 3 Buchst. a",
          "Abs. 2 Nr. 3 Buchst. a",
          fact(
            "Schwere Misshandlung bei der Tat",
            "Hat der Täter oder ein anderer Beteiligter eine andere Person bei der Tat körperlich schwer misshandelt, also ihre körperliche Unversehrtheit mit erheblichen Folgen oder erheblichen Schmerzen beeinträchtigt?",
          ),
          fact(
            "Vorsatz zur Misshandlung",
            "Umfasste der Vorsatz die schwere körperliche Misshandlung?",
            "StGB:15",
          ),
        ),
        variant(
          "Gefahr des Todes · Abs. 2 Nr. 3 Buchst. b",
          "Abs. 2 Nr. 3 Buchst. b",
          fact(
            "Konkrete Todesgefahr durch die Tat",
            "Hat der Täter oder ein anderer Beteiligter eine andere Person durch die Tat in die konkrete Gefahr des Todes gebracht?",
          ),
          fact(
            "Gefährdungsvorsatz",
            "Umfasste der Vorsatz die Umstände, aus denen sich die Todesgefahr ergab?",
            "StGB:15",
          ),
        ),
        barred(
          "Keiner dieser Umstände",
          "Ein erschwerender Umstand des § 250 StGB liegt nach den Angaben nicht vor. Sind die übrigen Prüfpunkte bejaht, bleibt es beim Raub nach § 249 Abs. 1 StGB.",
        ),
      ),
      guilt(),
    ],
    [{
      label: "BGH, Beschluss vom 07.10.2025 – 6 StR 347/25, Rn. 2 zur Bezeichnung des § 250 Abs. 2 StGB im Schuldspruch",
      url: "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=KORE729912025&psml=bsjrsprod.psml&doc.part=L",
    }],
  );
  add(
    "StGB",
    "227",
    "Körperverletzung mit Todesfolge · Grunddelikt, Tod und Gefahrzusammenhang",
    "Die Person könnte sich wegen Körperverletzung mit Todesfolge nach § 227 Abs. 1 StGB strafbar gemacht haben, wenn sie durch eine vorsätzliche Körperverletzung den Tod der verletzten Person wenigstens fahrlässig verursacht hat.",
    "Die Angaben tragen eine Körperverletzung mit Todesfolge nach § 227 Abs. 1 StGB. Ein minder schwerer Fall nach Absatz 2 betrifft die Strafzumessung.",
    [
      all(
        "Vorsätzliche Körperverletzung als Grunddelikt (§§ 223 bis 226a StGB)",
        fact(
          "Körperliche Misshandlung oder Gesundheitsschädigung",
          "Hat die Person einen anderen Menschen körperlich misshandelt oder an der Gesundheit geschädigt? Blieb die Körperverletzung im Versuch stecken und führte schon die Verletzungshandlung zum Tod, kommt eine versuchte Körperverletzung mit Todesfolge (§§ 227, 22, 23 StGB) in Betracht; dieser Pfad prüft nur die vollendete Tat.",
          "StGB:223",
        ),
        fact(
          "Vorsatz zur Körperverletzung",
          "Handelte die Person hinsichtlich der Körperverletzung vorsätzlich? Bei Tötungsvorsatz sind vorrangig §§ 212, 211 StGB zu prüfen.",
          "StGB:15",
        ),
      ),
      fact(
        "Tod der verletzten Person",
        "Ist gerade die Person gestorben, gegen die sich die Körperverletzung richtete?",
      ),
      fact(
        "Ursächlichkeit",
        "Hat die Körperverletzung den Tod verursacht, kann sie also nicht hinweggedacht werden, ohne dass der Tod entfiele?",
      ),
      fact(
        "Tatbestandsspezifischer Gefahrzusammenhang",
        "Hat sich im Tod gerade die Gefahr verwirklicht, die der Körperverletzungshandlung oder dem Verletzungserfolg eigentümlich anhaftete? Daran kann es fehlen, wenn erst ein eigenverantwortliches Verhalten des Opfers oder das Eingreifen eines Dritten den Tod herbeigeführt hat.",
        null,
        deathLink,
      ),
      fact(
        "Wenigstens Fahrlässigkeit hinsichtlich des Todes",
        "War der tödliche Ausgang für die Person nach ihren persönlichen Kenntnissen und Fähigkeiten vorhersehbar (§ 18 StGB)? Die Sorgfaltspflichtverletzung liegt regelmäßig schon in der vorsätzlichen Körperverletzung.",
        "StGB:18",
      ),
      guilt(),
    ],
  );

  // ------------------------------------------------- Insolvenz und Restrukturierung
  // Fehlt ein Bestandteil der Planung, entscheidet die Fallweiche über behebbare
  // Mängel. Die Bestandteile stehen deshalb im Zweig der vollständigen Planung.
  add(
    "InsO",
    "270a",
    "Eigenverwaltung · Antrag, Eigenverwaltungsplanung und Anordnung",
    "Das Insolvenzgericht könnte auf Antrag des Schuldners die (vorläufige) Eigenverwaltung anordnen, wenn der Antrag eine vollständige und schlüssige Eigenverwaltungsplanung nach § 270a Abs. 1 InsO und die Erklärungen nach § 270a Abs. 2 InsO enthält und kein Hindernis nach §§ 270b, 270e InsO besteht (§ 270f Abs. 1 InsO).",
    "Die Voraussetzungen für die Anordnung der Eigenverwaltung liegen nach den Angaben vor.",
    [
      fact(
        "Kein Verbraucherinsolvenzverfahren",
        "Betrifft der Antrag ein Verfahren, das nicht als Verbraucherinsolvenzverfahren nach § 304 InsO geführt wird? Für Verbraucherinsolvenzverfahren ist die Eigenverwaltung ausgeschlossen (§ 270 Abs. 2 InsO).",
        "InsO:270",
      ),
      fact(
        "Antrag des Schuldners",
        "Hat der Schuldner die Anordnung der Eigenverwaltung beantragt (§ 270a Abs. 1, § 270f Abs. 1 InsO) und liegt ein Antrag auf Eröffnung des Insolvenzverfahrens vor? Den Eröffnungsantrag kann auch ein Gläubiger gestellt haben (§ 13 Abs. 1 Satz 2 InsO).",
        "InsO:13",
      ),
      all(
        "Erklärungen des Schuldners · § 270a Abs. 2 InsO",
        fact(
          "Zahlungsverzug · Nr. 1",
          "Hat der Schuldner erklärt, ob, in welchem Umfang und gegenüber welchen Gläubigern er mit Verbindlichkeiten aus Arbeitsverhältnissen, Pensionszusagen oder dem Steuerschuldverhältnis, gegenüber Sozialversicherungsträgern oder Lieferanten in Verzug ist?",
        ),
        fact(
          "Frühere Sperren · Nr. 2",
          "Hat der Schuldner erklärt, ob und in welchen Verfahren in den letzten drei Jahren vor dem Antrag zu seinen Gunsten Vollstreckungs- oder Verwertungssperren nach der InsO oder dem StaRUG angeordnet wurden?",
        ),
        fact(
          "Offenlegungspflichten · Nr. 3",
          "Hat der Schuldner erklärt, ob er für die letzten drei Geschäftsjahre seinen Offenlegungspflichten, insbesondere nach §§ 325 bis 328 oder § 339 HGB, nachgekommen ist?",
        ),
      ),
      choose(
        "Qualität der Planung · § 270b Abs. 1 InsO",
        "Wie ist die vorgelegte Eigenverwaltungsplanung zu bewerten?",
        way(
          "Vollständig und schlüssig",
          "",
          all(
            "Eigenverwaltungsplanung · § 270a Abs. 1 InsO",
            fact(
              "Finanzplan für sechs Monate · Nr. 1",
              "Liegt ein Finanzplan vor, der sechs Monate abdeckt und fundiert darstellt, aus welchen Finanzierungsquellen die Fortführung des gewöhnlichen Geschäftsbetriebs und die Verfahrenskosten in diesem Zeitraum gedeckt werden sollen?",
            ),
            fact(
              "Konzept für die Durchführung · Nr. 2",
              "Beschreibt ein Konzept auf Grundlage von Art, Ausmaß und Ursachen der Krise das Ziel der Eigenverwaltung und die dafür vorgesehenen Maßnahmen?",
            ),
            fact(
              "Stand der Verhandlungen · Nr. 3",
              "Ist der Stand der Verhandlungen mit Gläubigern, den am Schuldner beteiligten Personen und Dritten zu den vorgesehenen Maßnahmen dargestellt?",
            ),
            fact(
              "Vorkehrungen für insolvenzrechtliche Pflichten · Nr. 4",
              "Ist dargestellt, welche Vorkehrungen der Schuldner getroffen hat, um seine insolvenzrechtlichen Pflichten erfüllen zu können?",
            ),
            fact(
              "Mehr- oder Minderkosten · Nr. 5",
              "Sind die voraussichtlichen Mehr- oder Minderkosten der Eigenverwaltung gegenüber einem Regelverfahren und im Verhältnis zur Insolvenzmasse begründet dargestellt?",
            ),
          ),
        ),
        settled(
          "Behebbare Mängel",
          "Im Eröffnungsverfahren kann das Gericht die vorläufige Eigenverwaltung wegen der behebbaren Mängel nur einstweilen anordnen; es setzt dem Schuldner eine Nachbesserungsfrist von höchstens 20 Tagen (§ 270b Abs. 1 Satz 2 InsO). Werden die Mängel nicht fristgerecht behoben, wird die vorläufige Eigenverwaltung aufgehoben (§ 270e Abs. 1 Nr. 2 InsO).",
        ),
        barred(
          "Unvollständig oder unschlüssig ohne Aussicht auf Nachbesserung",
          "Die Eigenverwaltungsplanung trägt die Anordnung nicht (§ 270b Abs. 1 Satz 1 Nr. 1 InsO).",
        ),
      ),
      fact(
        "Keine unzutreffenden Tatsachen bekannt · § 270b Abs. 1 Satz 1 Nr. 2 InsO",
        "Sind keine Umstände bekannt, aus denen sich ergibt, dass die Planung in wesentlichen Punkten auf unzutreffenden Tatsachen beruht?",
        "InsO:270b",
      ),
      choose(
        "Vorläufiger Gläubigerausschuss · § 270b Abs. 3 InsO",
        "Wie hat sich ein vorläufiger Gläubigerausschuss geäußert?",
        way(
          "Kein Ausschuss bestellt oder kein einstimmiges Votum",
          "",
          fact(
            "Gelegenheit zur Äußerung · § 270b Abs. 3 Satz 1 und 2 InsO",
            "Hat sich ein bestellter vorläufiger Gläubigerausschuss geäußert, oder hatte er Gelegenheit zur Äußerung und sind seit der Antragstellung zwei Werktage vergangen? Ist kein Ausschuss bestellt, ist die Frage zu bejahen.",
            "InsO:270b",
          ),
          choose(
            "Erschwerende Umstände · § 270b Abs. 2 InsO",
            "Ist einer der folgenden Umstände gegeben oder bekannt: nach dem Finanzplan nicht gedeckte Kosten der Eigenverwaltung und der Betriebsfortführung, wesentlich höhere Kosten als im Regelverfahren, Zahlungsrückstände gegenüber Arbeitnehmern oder erhebliche Rückstände gegenüber den weiteren in § 270a Abs. 2 Nr. 1 InsO genannten Gläubigern, Vollstreckungs- oder Verwertungssperren in den letzten drei Jahren oder ein Verstoß gegen Offenlegungspflichten in einem der letzten drei Jahre?",
            settled("Nein, keiner dieser Umstände"),
            way(
              "Ja, mindestens ein Umstand",
              "",
              fact(
                "Gläubigerorientierte Geschäftsführung dennoch zu erwarten",
                "Ist trotz dieser Umstände zu erwarten, dass der Schuldner bereit und in der Lage ist, seine Geschäftsführung an den Interessen der Gläubiger auszurichten?",
                "InsO:270b",
              ),
            ),
          ),
        ),
        settled(
          "Einstimmig für die Eigenverwaltung",
          "",
          "An einen einstimmigen Beschluss, der die vorläufige Eigenverwaltung unterstützt, ist das Gericht gebunden (§ 270b Abs. 3 Satz 3, § 270f Abs. 3 InsO); auf die Erwartung nach § 270b Abs. 2 InsO kommt es dann nicht an.",
        ),
        barred(
          "Einstimmig gegen die Eigenverwaltung",
          "Stimmt der vorläufige Gläubigerausschuss einstimmig gegen die Eigenverwaltung, unterbleibt die Anordnung (§ 270b Abs. 3 Satz 4, § 270f Abs. 3 InsO).",
        ),
      ),
      choose(
        "Verfahrensabschnitt",
        "Über welchen Abschnitt entscheidet das Gericht?",
        settled(
          "Eröffnungsverfahren · vorläufige Eigenverwaltung",
          "Das Gericht bestellt einen vorläufigen Sachwalter (§ 270b Abs. 1 Satz 1 InsO). Der Schuldner bleibt verwaltungs- und verfügungsbefugt.",
        ),
        way(
          "Eröffnungsbeschluss · Anordnung der Eigenverwaltung",
          "Das Gericht ordnet im Eröffnungsbeschluss die Eigenverwaltung an und bestellt anstelle eines Insolvenzverwalters einen Sachwalter (§ 270 Abs. 1, § 270f Abs. 1 und 2 InsO).",
          fact(
            "Eröffnungsvoraussetzungen",
            "Liegen ein Eröffnungsgrund (§§ 16 bis 19 InsO) und eine die Verfahrenskosten deckende Masse (§ 26 InsO) vor?",
            "InsO:16",
          ),
          fact(
            "Kein Aufhebungsgrund nach § 270e InsO",
            "Fehlt ein Grund, aus dem eine vorläufige Eigenverwaltung nach § 270e InsO aufzuheben wäre, etwa schwerwiegende Pflichtverstöße, nicht fristgerecht behobene Mängel der Eigenverwaltungsplanung, eine aussichtslose Sanierung oder ein Antrag des vorläufigen Gläubigerausschusses?",
            "InsO:270e",
          ),
        ),
      ),
    ],
  );
  const pending = () =>
    fact(
      "Rechtshängige Restrukturierungssache",
      "Hat der Schuldner das Restrukturierungsvorhaben beim zuständigen Restrukturierungsgericht angezeigt und ist die Anzeige noch wirksam (§ 31 Abs. 1, 3 und 4 StaRUG)?",
      "StaRUG:31",
    );
  const eligible = () =>
    fact(
      "Restrukturierungsfähiger Schuldner",
      "Ist der Schuldner insolvenzfähig, bei einer natürlichen Person unternehmerisch tätig und kein Unternehmen der Finanzbranche (§ 30 StaRUG)?",
      "StaRUG:30",
    );
  add(
    "StaRUG",
    "51",
    "Stabilisierungsanordnung · Antrag und Voraussetzungen",
    "Das Restrukturierungsgericht könnte auf Antrag des Schuldners eine Stabilisierungsanordnung nach § 49 Abs. 1 StaRUG erlassen, wenn Antrag und Restrukturierungsplanung den §§ 50, 51 StaRUG genügen.",
    "Das Restrukturierungsgericht erlässt die beantragte Stabilisierungsanordnung durch Beschluss (§ 51 Abs. 1 und 5 StaRUG).",
    [
      pending(),
      eligible(),
      fact(
        "Bestimmter Antrag · § 50 Abs. 1 StaRUG",
        "Bezeichnet der Antrag die begehrte Vollstreckungs- oder Verwertungssperre nach Inhalt, Adressatenkreis und Dauer?",
        "StaRUG:50",
      ),
      fact(
        "Erklärungen · § 50 Abs. 3 StaRUG",
        "Hat der Schuldner sich zu Zahlungsverzug gegenüber Arbeitnehmern, Pensions-, Steuer- und Sozialversicherungsgläubigern sowie Lieferanten, zu früheren Sperren der letzten drei Jahre und zur Erfüllung der Offenlegungspflichten für die letzten drei abgeschlossenen Geschäftsjahre erklärt?",
      ),
      choose(
        "Qualität der Planung · § 51 Abs. 1 StaRUG",
        "Wie ist die vorgelegte Restrukturierungsplanung zu bewerten?",
        way(
          "Vollständig und schlüssig",
          "",
          all(
            "Restrukturierungsplanung · § 50 Abs. 2 StaRUG",
            fact(
              "Planentwurf oder Konzept · Nr. 1",
              "Ist ein auf den Tag der Antragstellung aktualisierter Entwurf des Restrukturierungsplans oder ein aktualisiertes Restrukturierungskonzept beigefügt?",
            ),
            fact(
              "Finanzplan für sechs Monate · Nr. 2",
              "Liegt ein Finanzplan vor, der sechs Monate umfasst und fundiert darstellt, aus welchen mit dem Restrukturierungsziel vereinbaren Quellen die Fortführung des Unternehmens finanziert wird?",
            ),
          ),
        ),
        settled(
          "Behebbare Mängel",
          "Wegen der behebbaren Mängel ergeht die Anordnung nur für höchstens 20 Tage; in dieser Zeit hat der Schuldner die Mängel zu beheben (§ 51 Abs. 1 Satz 3 StaRUG).",
        ),
        barred(
          "Unvollständig oder unschlüssig ohne Aussicht auf Nachbesserung",
          "Die Restrukturierungsplanung trägt die Stabilisierungsanordnung nicht (§ 51 Abs. 1 Satz 1 StaRUG).",
        ),
      ),
      all(
        "Keine bekannten Hinderungsgründe · § 51 Abs. 1 Satz 1 Nr. 1 bis 4 StaRUG",
        fact(
          "Zutreffende Tatsachengrundlage · Nr. 1",
          "Sind keine Umstände bekannt, aus denen sich ergibt, dass die Planung oder die Erklärungen in wesentlichen Punkten auf unzutreffenden Tatsachen beruhen?",
        ),
        fact(
          "Restrukturierung nicht aussichtslos · Nr. 2",
          "Sind keine Umstände bekannt, nach denen ein Plan, der das Konzept umsetzt, weder angenommen noch bestätigt werden würde?",
        ),
        fact(
          "Drohende Zahlungsunfähigkeit · Nr. 3",
          "Sind keine Umstände bekannt, aus denen sich ergibt, dass der Schuldner noch nicht drohend zahlungsunfähig ist?",
          "InsO:18",
        ),
        fact(
          "Erforderlichkeit · Nr. 4",
          "Sind keine Umstände bekannt, aus denen sich ergibt, dass die beantragte Anordnung zur Verwirklichung des Restrukturierungsziels nicht erforderlich ist?",
          "StaRUG:49",
        ),
      ),
      choose(
        "Erschwerende Umstände · § 51 Abs. 2 StaRUG",
        "Sind erhebliche Zahlungsrückstände gegenüber den in § 50 Abs. 3 Nr. 1 StaRUG genannten Gläubigern, ein Verstoß gegen Offenlegungspflichten für eines der letzten drei abgeschlossenen Geschäftsjahre oder Sperren und Sicherungsanordnungen der letzten drei Jahre bekannt, deren Anlass nicht durch eine nachhaltige Sanierung bewältigt wurde?",
        settled("Nein, keiner dieser Umstände"),
        way(
          "Ja, mindestens ein Umstand",
          "",
          fact(
            "Gläubigerorientierte Geschäftsführung dennoch zu erwarten",
            "Ist trotz dieser Umstände zu erwarten, dass der Schuldner bereit und in der Lage ist, seine Geschäftsführung an den Interessen der Gläubigergesamtheit auszurichten?",
          ),
        ),
      ),
      fact(
        "Zulässige Dauer · § 53 StaRUG",
        "Hält sich die beantragte Dauer im Rahmen der Erstanordnung von bis zu drei Monaten oder liegen die Voraussetzungen einer Folge- oder Neuanordnung nach § 53 Abs. 2 oder 3 StaRUG vor?",
        "StaRUG:53",
      ),
    ],
  );
  add(
    "StaRUG",
    "60",
    "Gerichtliche Bestätigung des Restrukturierungsplans",
    "Das Restrukturierungsgericht könnte den Restrukturierungsplan auf Antrag des Schuldners bestätigen (§ 60 Abs. 1 StaRUG), wenn die Planbetroffenen ihn angenommen haben und weder ein Versagungsgrund nach § 63 StaRUG noch ein begründeter Minderheitenschutzantrag nach § 64 StaRUG entgegensteht.",
    "Das Gericht bestätigt den Restrukturierungsplan durch Beschluss (§ 60 Abs. 1 Satz 1 StaRUG). Mit der Bestätigung treten die im gestaltenden Teil festgelegten Wirkungen ein, auch gegenüber überstimmten Planbetroffenen (§ 67 Abs. 1 StaRUG).",
    [
      pending(),
      eligible(),
      fact(
        "Antrag des Schuldners",
        "Hat der Schuldner die Bestätigung des Restrukturierungsplans beantragt?",
      ),
      choose(
        "Zustimmung persönlich haftender Gesellschafter · § 60 Abs. 2 StaRUG",
        "Ist der Schuldner eine rechtsfähige Personengesellschaft oder eine KGaA, deren Plan die persönlich haftenden Gesellschafter nicht von der Haftung für die gestalteten Forderungen befreit?",
        settled("Nein, oder persönlich haftend sind nur juristische Personen oder Gesellschaften ohne natürliche Person als Vollhafter"),
        way(
          "Ja",
          "",
          fact(
            "Zustimmung der persönlich haftenden Gesellschafter",
            "Haben alle persönlich haftenden Gesellschafter dem Bestätigungsantrag zugestimmt, die weder juristische Personen noch rechtsfähige Personengesellschaften ohne natürliche Person als (mittelbar) persönlich haftenden Gesellschafter sind (§ 60 Abs. 2 Satz 2 StaRUG)?",
          ),
        ),
      ),
      fact(
        "Annahme durch die Planbetroffenen",
        "Entfallen in jeder Gruppe mindestens drei Viertel der Stimmrechte auf die zustimmenden Gruppenmitglieder (§ 25 Abs. 1 StaRUG), oder gilt die fehlende Zustimmung einer Gruppe nach §§ 26 bis 28 StaRUG als erteilt? Fehlen die Voraussetzungen der §§ 26 bis 28 StaRUG allein wegen einer unzutreffenden Unternehmensbewertung, ist die Frage zu bejahen und der Mangel beim Versagungsgrund nach § 63 Abs. 1 Nr. 2 StaRUG zu prüfen.",
        "StaRUG:25",
      ),
      choose(
        "Art der Abstimmung",
        "Wie wurde über den Plan abgestimmt?",
        settled("Im gerichtlichen Erörterungs- und Abstimmungstermin (§ 45 StaRUG)"),
        way(
          "Außerhalb des gerichtlichen Verfahrens",
          "",
          fact(
            "Unterlagen zur Abstimmung beigefügt",
            "Sind dem Antrag der zur Abstimmung gestellte Plan mit Anlagen, die Dokumentation des Abstimmungsergebnisses und alle Nachweise über Durchführung und Ergebnis der Abstimmung beigefügt (§ 60 Abs. 1 Satz 3 StaRUG)? Zweifel an der ordnungsgemäßen Annahme gehen zulasten des Schuldners (§ 63 Abs. 4 Satz 1 StaRUG).",
          ),
        ),
      ),
      choose(
        "Bedingter Restrukturierungsplan · § 62 StaRUG",
        "Sieht der Plan vor, dass vor der Bestätigung bestimmte Leistungen erbracht oder andere Maßnahmen verwirklicht werden?",
        settled("Nein"),
        way(
          "Ja",
          "",
          fact(
            "Planbedingungen erfüllt",
            "Sind die im Plan vorgesehenen Leistungen erbracht und die vorgesehenen Maßnahmen verwirklicht?",
            "StaRUG:62",
          ),
        ),
      ),
      all(
        "Kein Versagungsgrund von Amts wegen · § 63 Abs. 1 StaRUG",
        fact(
          "Drohende Zahlungsunfähigkeit · Nr. 1",
          "Ist der Schuldner drohend zahlungsunfähig?",
          "InsO:18",
        ),
        fact(
          "Inhalt, Verfahren und Annahme eingehalten · Nr. 2",
          "Sind die Vorschriften über Inhalt und verfahrensmäßige Behandlung des Plans sowie über seine Annahme in allen wesentlichen Punkten beachtet oder ist ein Mangel fristgerecht behoben worden? Fehlen allein wegen einer unzutreffenden Unternehmensbewertung die Voraussetzungen der §§ 26 bis 28 StaRUG, zählt dieser Mangel nur, wenn ein dadurch benachteiligter Planbetroffener die Versagung zulässig beantragt (§ 63 Abs. 2 Satz 1 StaRUG). Zulässig ist der Antrag nur, wenn der Antragsteller dem Plan im Abstimmungsverfahren widersprochen hat; bei einer Abstimmung außerhalb eines gerichtlichen Abstimmungstermins gilt das nur, wenn im Planangebot oder, falls eine Versammlung der Planbetroffenen stattgefunden hat, im Einberufungsschreiben gesondert auf die Erforderlichkeit und die Folgen eines unterbliebenen Widerspruchs hingewiesen wurde (§ 63 Abs. 2 Satz 2 und 3 StaRUG).",
          "StaRUG:63",
        ),
        fact(
          "Erfüllbarkeit · Nr. 3",
          "Ist nicht offensichtlich, dass die den Planbetroffenen zugewiesenen Ansprüche und die unberührten Ansprüche der übrigen Gläubiger nicht erfüllt werden können?",
        ),
      ),
      choose(
        "Neue Finanzierung · § 63 Abs. 3 StaRUG",
        "Sieht der Plan eine neue Finanzierung vor?",
        settled("Nein"),
        way(
          "Ja",
          "",
          fact(
            "Tragfähiges Restrukturierungskonzept",
            "Ist das zugrunde liegende Restrukturierungskonzept schlüssig und sind keine Umstände bekannt, aus denen sich ergibt, dass es nicht von den tatsächlichen Gegebenheiten ausgeht oder keine begründete Aussicht auf Erfolg vermittelt?",
          ),
        ),
      ),
      fact(
        "Keine unlautere Herbeiführung der Annahme · § 63 Abs. 5 StaRUG",
        "Ist die Annahme des Plans ohne unlautere Mittel zustande gekommen, insbesondere ohne Begünstigung eines Planbetroffenen?",
      ),
      choose(
        "Minderheitenschutz · § 64 StaRUG",
        "Hat ein Planbetroffener, der gegen den Plan gestimmt hat, zulässig die Versagung der Bestätigung beantragt? Der Antrag setzt voraus, dass der Antragsteller dem Plan im Abstimmungsverfahren unter Hinweis auf seine voraussichtliche Schlechterstellung widersprochen hat (§ 64 Abs. 2 Satz 1 StaRUG). Bei einer Abstimmung außerhalb des gerichtlichen Termins gilt das nur, wenn im Planangebot oder im Einberufungsschreiben besonders auf dieses Erfordernis hingewiesen wurde (§ 64 Abs. 4 Satz 1 und 2 StaRUG).",
        settled("Nein"),
        way(
          "Ja",
          "",
          fact(
            "Antrag bleibt ohne Erfolg",
            "Wird der Antragsteller durch den Plan voraussichtlich nicht schlechter gestellt, als er ohne Plan stünde, oder stellt der gestaltende Teil Mittel für den Fall einer nachgewiesenen Schlechterstellung bereit (§ 64 Abs. 1 und 3 StaRUG)?",
            "StaRUG:64",
          ),
        ),
      ),
    ],
  );

  // ------------------------------------------------------------- KI-Verordnung
  const listed =
    "Art. 16 KI-VO gilt für nach Art. 6 Abs. 2 und Anhang III eingestufte Systeme ab dem 2. Dezember 2027 (Art. 113 UAbs. 3 Buchst. c Ziff. i KI-VO).";
  const product =
    "Art. 16 KI-VO gilt für nach Art. 6 Abs. 1 und Anhang I eingestufte Systeme ab dem 2. August 2028 (Art. 113 UAbs. 3 Buchst. c Ziff. ii KI-VO).";
  const conformity = (text, start) =>
    text +
    " Der Anbieter hat das Verfahren durchzuführen, bevor er das System in Verkehr bringt oder in Betrieb nimmt (Art. 16 Buchst. f KI-VO). " +
    start;
  add(
    "KI-VO",
    "43",
    "Konformitätsbewertung · einschlägiges Verfahren bestimmen",
    "Der Anbieter eines Hochrisiko-KI-Systems könnte verpflichtet sein, vor dem Inverkehrbringen oder der Inbetriebnahme ein bestimmtes Konformitätsbewertungsverfahren nach Art. 43 KI-VO durchzuführen.",
    "Das einschlägige Konformitätsbewertungsverfahren steht nach den Angaben fest.",
    [
      fact(
        "Hochrisiko-KI-System",
        "Ist das System nach Art. 6 KI-VO als Hochrisiko-KI-System einzustufen?",
        "KI-VO:6",
      ),
      fact(
        "Anbieter",
        "Ist die geprüfte Person Anbieter des Systems oder nach Art. 25 KI-VO wie ein Anbieter zu behandeln?",
        "KI-VO:16",
      ),
      choose(
        "Einstufungsweg",
        "Worauf beruht die Einstufung als Hochrisiko-KI-System?",
        way(
          "Anhang III Nr. 1 · Biometrie",
          "",
          choose(
            "Harmonisierte Normen oder gemeinsame Spezifikationen",
            "Hat der Anbieter harmonisierte Normen nach Art. 40 KI-VO oder gemeinsame Spezifikationen nach Art. 41 KI-VO vollständig angewandt?",
            settled(
              "Ja, vollständig angewandt",
              conformity(
                "Der Anbieter wählt zwischen der internen Kontrolle nach Anhang VI und der Bewertung des Qualitätsmanagementsystems und der technischen Dokumentation unter Beteiligung einer notifizierten Stelle nach Anhang VII (Art. 43 Abs. 1 UAbs. 1 KI-VO). Für das Verfahren nach Anhang VII gilt: Soll das System von Strafverfolgungs-, Einwanderungs- oder Asylbehörden oder von Organen, Einrichtungen oder sonstigen Stellen der Union in Betrieb genommen werden, übernimmt die Marktüberwachungsbehörde die Funktion der notifizierten Stelle (Art. 43 Abs. 1 UAbs. 3 Satz 2 KI-VO).",
                listed,
              ),
            ),
            settled(
              "Nein: nicht vorhanden, nicht oder nur teilweise angewandt oder nur eingeschränkt veröffentlicht",
              conformity(
                "Der Anbieter muss das Verfahren nach Anhang VII unter Beteiligung einer notifizierten Stelle befolgen (Art. 43 Abs. 1 UAbs. 2 KI-VO). Soll das System von Strafverfolgungs-, Einwanderungs- oder Asylbehörden oder von Organen, Einrichtungen oder sonstigen Stellen der Union in Betrieb genommen werden, übernimmt die Marktüberwachungsbehörde die Funktion der notifizierten Stelle (Art. 43 Abs. 1 UAbs. 3 Satz 2 KI-VO).",
                listed,
              ),
            ),
          ),
        ),
        settled(
          "Anhang III Nr. 2 bis 8",
          conformity(
            "Der Anbieter befolgt das Verfahren der internen Kontrolle nach Anhang VI; eine notifizierte Stelle ist nicht beteiligt (Art. 43 Abs. 2 KI-VO).",
            listed,
          ),
        ),
        settled(
          "Produkt oder Sicherheitsbauteil nach Anhang I Abschnitt A",
          conformity(
            "Der Anbieter befolgt das Konformitätsbewertungsverfahren, das die einschlägige Harmonisierungsrechtsvorschrift der Union verlangt. Die Anforderungen aus Kapitel III Abschnitt 2 KI-VO werden in diese Bewertung einbezogen; die Bewertung des Qualitätsmanagementsystems nach Art. 17 KI-VO wird ebenfalls durchgeführt (Art. 43 Abs. 3 UAbs. 1 KI-VO). Eine Konformitätsbewertung ohne Beteiligung Dritter, die der Sektorrechtsakt bei Anwendung harmonisierter Normen zulässt, darf der Hersteller nur nutzen, wenn er auch harmonisierte Normen oder gemeinsame Spezifikationen angewandt hat, die alle Anforderungen aus Kapitel III Abschnitt 2 KI-VO abdecken (Art. 43 Abs. 3 UAbs. 3 Satz 1 KI-VO).",
            product,
          ),
        ),
        settled(
          "Sowohl Anhang I Abschnitt A als auch Anhang III",
          conformity(
            "Maßgeblich ist das Konformitätsbewertungsverfahren der einschlägigen Harmonisierungsrechtsvorschrift nach Anhang I Abschnitt A (Art. 43 Abs. 3 UAbs. 4 KI-VO).",
            "Art. 16 KI-VO gilt ab dem 2. Dezember 2027, soweit das System nach Art. 6 Abs. 2 und Anhang III eingestuft ist, und ab dem 2. August 2028, soweit es nach Art. 6 Abs. 1 und Anhang I eingestuft ist (Art. 113 UAbs. 3 Buchst. c Ziff. i und ii KI-VO).",
          ),
        ),
        barred(
          "Produkt oder Sicherheitsbauteil nach Anhang I Abschnitt B",
          "Für Hochrisiko-KI-Systeme im Zusammenhang mit Produkten, die unter die in Anhang I Abschnitt B aufgeführten Harmonisierungsrechtsvorschriften fallen, gelten nur Art. 6 Abs. 1, Art. 60a und Art. 102 bis 112 KI-VO (Art. 2 Abs. 2 KI-VO). Art. 16 und Art. 43 KI-VO sind auf sie nicht anwendbar; die KI-VO schreibt für diese Systeme kein eigenes Konformitätsbewertungsverfahren vor.",
        ),
      ),
      choose(
        "Anlass der Bewertung · Art. 43 Abs. 4 KI-VO",
        "Aus welchem Anlass wird das System bewertet?",
        settled("Erstmalige Bewertung vor dem Inverkehrbringen oder der Inbetriebnahme"),
        settled(
          "Wesentliche Änderung eines bereits bewerteten Systems",
          "Wegen der wesentlichen Änderung ist ein neues Konformitätsbewertungsverfahren durchzuführen (Art. 43 Abs. 4 UAbs. 1 KI-VO).",
        ),
        barred(
          "Vorab festgelegte Änderung eines weiterlernenden Systems",
          "Änderungen, die der Anbieter bei der ursprünglichen Konformitätsbewertung vorab festgelegt und in der technischen Dokumentation ausgewiesen hat, gelten nicht als wesentliche Änderung; ein neues Verfahren ist dafür nicht erforderlich (Art. 43 Abs. 4 UAbs. 2 KI-VO).",
        ),
        barred(
          "Sonstige Änderung, die keine wesentliche Veränderung ist",
          "Eine Änderung, die weder die Konformität mit den Anforderungen aus Kapitel III Abschnitt 2 KI-VO beeinträchtigt noch die Zweckbestimmung ändert, ist keine wesentliche Veränderung (Art. 3 Nr. 23 KI-VO). Ein neues Konformitätsbewertungsverfahren verlangt Art. 43 Abs. 4 UAbs. 1 KI-VO nur bei einer wesentlichen Änderung.",
        ),
      ),
    ],
  );

  // ---------------------------------------------------------------- Mietkaution
  const due = decision(
    "BGH",
    "2016-07-20",
    "VIII ZR 263/14",
    "Leitsätze 1 und 2, Rn. 12 und 21–22 (verpfändetes Sparguthaben)",
    "Der Anspruch auf Rückgabe der Mietsicherheit wird erst fällig, wenn eine angemessene Überlegungsfrist abgelaufen ist und dem Vermieter keine Forderungen aus dem Mietverhältnis mehr zustehen, wegen derer er sich aus der Sicherheit befriedigen darf.",
    "richterrecht",
  );
  const settle = decision(
    "BGH",
    "2019-07-24",
    "VIII ZR 141/17",
    "Leitsätze a–c, Rn. 19–26",
    "Der Vermieter kann die Barkaution ausdrücklich oder durch schlüssiges Verhalten abrechnen und sich nach Mietende auch wegen streitiger Forderungen durch Aufrechnung aus ihr befriedigen.",
    "richterrecht",
  );
  const retain = decision(
    "BGH",
    "2006-01-18",
    "VIII ZR 71/05",
    "Leitsatz, Rn. 9–12 und 15",
    "Ist eine Betriebskostennachforderung zu erwarten, darf der Vermieter einen angemessenen Teil der Kaution bis zum Ablauf der Abrechnungsfrist einbehalten.",
    "richterrecht",
  );
  due.url = "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=KORE308752016&psml=bsjrsprod.psml&doc.part=L";
  settle.url = "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=KORE313112019&psml=bsjrsprod.psml&doc.part=L";
  retain.url = "https://lexetius.com/2006,359";
  add(
    "BGB",
    "551",
    "Mietkaution nach Mietende zurückverlangen",
    "Der Mieter könnte vom Vermieter aus der Sicherungsabrede in Verbindung mit § 551 BGB die Rückzahlung der Mietkaution nebst Erträgen verlangen.",
    "Der Mieter kann die Rückzahlung der Kaution einschließlich der Erträge im geprüften Umfang verlangen (Sicherungsabrede in Verbindung mit § 551 Abs. 3 Satz 3 BGB).",
    [
      fact(
        "Mietverhältnis mit Kautionsabrede",
        "Bestand zwischen den Beteiligten ein Mietverhältnis über Wohnraum, in dem der Mieter eine Sicherheit zu leisten hatte?",
        "535",
      ),
      fact(
        "Barkaution geleistet",
        "Hat der Mieter die zurückverlangte Geldsumme als Barkaution geleistet? Bei einem zugunsten des Vermieters verpfändeten Sparguthaben geht es um die Freigabe der Sicherheit.",
      ),
      fact(
        "Mietverhältnis beendet und Mietsache zurückgegeben",
        "Ist das Mietverhältnis beendet und hat der Mieter die Mietsache zurückgegeben?",
        "546",
      ),
      choose(
        "Abrechnung des Vermieters",
        "Ist dem Mieter eine abschließende Abrechnung über die Barkaution zugegangen? Sie kann auch schlüssig erfolgen, etwa durch Aufrechnung oder gerichtliche Geltendmachung ohne erkennbaren Vorbehalt weiterer Forderungen.",
        settled("Ja, er hat abgerechnet"),
        way(
          "Nein, noch nicht",
          "",
          fact(
            "Angemessene Überlegungsfrist abgelaufen",
            "Ist seit der Rückgabe eine nach den Umständen des Einzelfalls angemessene Prüfungs- und Überlegungsfrist verstrichen? Eine feste gesetzliche Frist gibt es nicht.",
            null,
            due,
          ),
        ),
      ),
      choose(
        "Gegenforderungen des Vermieters",
        "Macht der Vermieter Forderungen aus dem Mietverhältnis geltend, wegen derer er die Kaution ganz oder teilweise behält?",
        settled("Nein"),
        way(
          "Ja, er rechnet auf oder behält wegen offener Forderungen ein",
          "",
          fact(
            "Kein Zugriffsrecht in Höhe des verlangten Betrags",
            "Bleibt der verlangte Saldo nach Berechnung aller wirksam aufgerechneten Gegenforderungen oder noch zulässigen Einbehalte offen? Auch eine bestrittene Forderung kann zur Aufrechnung gestellt werden, muss aber bestehen. Bei verjährten Forderungen ist die frühere Aufrechnungslage nach § 215 BGB zu prüfen. Die Pfandverwertung unterliegt eigenen Regeln.",
            "387",
            settle,
          ),
        ),
        way(
          "Ja, wegen einer noch ausstehenden Betriebskostenabrechnung",
          "",
          fact(
            "Einbehalt nicht mehr gerechtfertigt",
            "Verlangt der Mieter nur den Teil zurück, der über einen angemessenen Einbehalt für die zu erwartende Nachforderung hinausgeht, oder ist die Abrechnungsfrist bereits abgelaufen?",
            "556",
            retain,
          ),
        ),
      ),
    ],
  );

  // ------------------------------------------------------- Einträge für die Auswahl
  const item = (law, id, label, basis, path) => ({ law, id, label, basis, path });
  // Prüfungen ohne Leistungsbegehren erhalten keine Karte für Einwendungen und Einreden.
  const question = (...args) => ({ ...item(...args), claim: false });
  (window.GRUNDLAGEN_STRAF ||= []).push({
    label: "Qualifikationen und Erfolgsqualifikationen",
    items: [
      item(
        "StGB",
        "250",
        "Schwerer Raub (Waffe, Werkzeug, Bande)",
        "§ 249 Abs. 1, § 250 StGB",
        "Schwerer Raub",
      ),
      item(
        "StGB",
        "224",
        "Gefährliche Körperverletzung",
        "§ 223 Abs. 1, § 224 Abs. 1 StGB",
        "Qualifikation einer vorsätzlichen Körperverletzung",
      ),
      item(
        "StGB",
        "227",
        "Körperverletzung mit Todesfolge",
        "§ 227 Abs. 1 StGB",
        "Körperverletzung mit Todesfolge",
      ),
    ],
  });
  (window.GRUNDLAGEN_WIRTSCHAFT ||= []).push(
    {
      label: "Insolvenzrecht · Antrag, Eröffnungsgründe, Eigenverwaltung, Aussonderung und Forderungsanmeldung",
      items: [
        question("InsO", "15a", "Insolvenzantragspflicht", "§ 15a InsO", "Insolvenzantragspflicht"),
        question("InsO", "17", "Zahlungsunfähigkeit", "§ 17 InsO", "Zahlungsunfähigkeit am Stichtag"),
        question("InsO", "18", "Drohende Zahlungsunfähigkeit", "§ 18 InsO", "Drohende Zahlungsunfähigkeit"),
        question("InsO", "19", "Überschuldung", "§ 19 InsO", "Überschuldung"),
        question("InsO", "13", "Eigenantrag auf Eröffnung", "§ 13 InsO", "Eigenantrag auf Eröffnung"),
        question(
          "InsO",
          "270a",
          "Eigenverwaltung beantragen",
          "§§ 270a, 270b, 270f InsO",
          "Eigenverwaltung",
        ),
        item("InsO", "47", "Aussonderung", "§ 47 InsO", "Aussonderung"),
        question("InsO", "174", "Forderung zur Tabelle anmelden", "§ 174 InsO", "Forderungsanmeldung"),
      ],
    },
    {
      label: "Restrukturierung nach dem StaRUG",
      items: [
        question(
          "StaRUG",
          "1",
          "Krisenfrüherkennung und Gegenmaßnahmen",
          "§ 1 StaRUG",
          "Gegenmaßnahmen bei erkannter Bestandsgefährdung",
        ),
        question("StaRUG", "30", "Restrukturierungsfähigkeit", "§ 30 StaRUG", "Restrukturierungsfähigkeit"),
        question(
          "StaRUG",
          "31",
          "Restrukturierungsvorhaben anzeigen",
          "§ 31 StaRUG",
          "Anzeige eines Restrukturierungsvorhabens",
        ),
        question(
          "StaRUG",
          "29",
          "Gerichtliches Restrukturierungsinstrument nutzen",
          "§ 29 StaRUG",
          "Einsatz eines gerichtlichen Restrukturierungsinstruments",
        ),
        question(
          "StaRUG",
          "2",
          "Forderung in den Plan einbeziehen",
          "§ 2 StaRUG",
          "Einbeziehung einer Forderung in den Plan",
        ),
        question(
          "StaRUG",
          "25",
          "Planannahme in den Gruppen",
          "§ 25 StaRUG",
          "Planannahme in allen Gruppen",
        ),
        question(
          "StaRUG",
          "26",
          "Gruppenübergreifende Mehrheitsentscheidung",
          "§ 26 StaRUG",
          "Ersetzung fehlender Gruppenzustimmung",
        ),
        question(
          "StaRUG",
          "51",
          "Stabilisierungsanordnung erwirken",
          "§§ 49 bis 51, 53 StaRUG",
          "Stabilisierungsanordnung",
        ),
        question(
          "StaRUG",
          "60",
          "Restrukturierungsplan gerichtlich bestätigen lassen",
          "§§ 60, 63, 64 StaRUG",
          "Gerichtliche Bestätigung",
        ),
      ],
    },
  );
  const ki = (window.GRUNDLAGEN_KI ||= []);
  ki.push({
    label: "KI-Verordnung · Pflichten vor dem Inverkehrbringen",
    items: [
      item(
        "KI-VO",
        "43",
        "Konformitätsbewertung: einschlägiges Verfahren bestimmen",
        "Art. 43 KI-VO",
        "Konformitätsbewertung",
      ),
    ],
  });
  (window.GRUNDLAGEN_BGB ||= []).push({
    label: "Mietsicherheit",
    items: [
      {
        ...item(
          "BGB",
          "551",
          "Mietkaution nach Mietende zurückverlangen",
          "Sicherungsabrede i. V. m. § 551 BGB",
          "Mietkaution nach Mietende zurückverlangen",
        ),
        claim: true,
      },
    ],
  });
})();
