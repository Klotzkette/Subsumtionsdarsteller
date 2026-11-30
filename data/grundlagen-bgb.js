// Redaktionelle Auswahl konkret verlangbarer Leistungen. Weitere Vorschriften
// im Feld basis gehören zur Prüfung des Anspruchs, auf den der Eintrag führt.
(() => {
  "use strict";

  const law = "BGB";
  const supplements = ((window.KLICK_PFADE ||= {}).BGB ||= {});
  const item = (id, label, basis, path) => ({ law, id, label, basis, path });
  const fact = (label, question, ref) => ({ label, question, ref });
  const any = (label, ...alternatives) => ({ label, any: alternatives });
  function claim(id, label, basis, obersatz, conclusion, ...checks) {
    (supplements[id] ||= []).push({
      title: label,
      obersatz,
      conclusion,
      checks,
      ergaenzung: true,
    });
    return item(id, label, basis, label);
  }
  const workDefect = () =>
    fact(
      "Abgenommenes mangelhaftes Werk",
      "Hat der Unternehmer aufgrund eines Werkvertrags ein Werk erbracht, das bei Abnahme mangelhaft war?",
      "633",
    );
  const workRights = () =>
    fact(
      "Mängelrechte erhalten",
      "Sind die Mängelrechte trotz einer etwaigen Kenntnis bei der Abnahme und eines etwaigen Haftungsausschlusses erhalten geblieben?",
      "640",
    );
  const workDeadline = () =>
    any(
      "Gelegenheit zur Nacherfüllung",
      fact(
        "Frist abgelaufen",
        "Ist eine angemessene Frist zur Nacherfüllung erfolglos abgelaufen?",
      ),
      fact(
        "Frist entbehrlich",
        "Ist die Frist insbesondere wegen endgültiger Verweigerung, Fehlschlagens oder Unzumutbarkeit entbehrlich?",
        "637",
      ),
    );
  const performanceWithoutBasis = () =>
    fact(
      "Kein anderer Rechtsgrund",
      "Fehlt für die konkret geleistete Zahlung auch nach den übrigen Vereinbarungen und dem gesetzlichen Ersatzrecht ein Rechtsgrund?",
      "306",
    );
  const recovery = () =>
    fact(
      "Umfang der Rückforderung",
      "Kann der Empfänger das Erlangte oder seinen Wert im geprüften Umfang noch herausgeben, auch nach Prüfung von Entreicherung und verschärfter Haftung?",
      "818",
    );
  const noKnowingPayment = () =>
    fact(
      "Keine Rückforderungssperre",
      "Greift für die Zahlung kein Ausschluss ein, insbesondere wegen positiver Kenntnis der Nichtschuld nach § 814?",
      "814",
    );

  window.GRUNDLAGEN_BGB = [
    {
      label: "Kauf, Werk und digitale Produkte",
      items: [
        item(
          "433",
          "Kaufpreis verlangen",
          "§ 433 Abs. 2 BGB",
          "Kaufpreiszahlung · Abs. 2",
        ),
        item(
          "433",
          "Übergabe und Übereignung der Kaufsache",
          "§ 433 Abs. 1 Satz 1 BGB",
          "Übergabe und Übereignung · Abs. 1",
        ),
        item(
          "433",
          "Abnahme der Kaufsache",
          "§ 433 Abs. 2 BGB",
          "Abnahme · Abs. 2",
        ),
        item(
          "439",
          "Nacherfüllung beim Kauf",
          "§§ 437 Nr. 1, 439 Abs. 1 BGB",
          "Nacherfüllung beim Kauf · Abs. 1",
        ),
        claim(
          "346",
          "Kaufpreis nach Mängelrücktritt zurückverlangen",
          "§§ 437 Nr. 2, 323, 346 Abs. 1 BGB",
          "Der Käufer könnte nach seinem Rücktritt vom Verkäufer Rückzahlung des geleisteten Kaufpreises verlangen.",
          "Der Käufer kann den geleisteten Kaufpreis im geprüften Umfang zurückverlangen. Treffen beide Seiten Rückgewährpflichten, erfolgt die Rückgewähr Zug um Zug (§ 348 BGB).",
          fact(
            "Wirksamer Kauf und Zahlung",
            "Hat der Käufer den verlangten Betrag auf einen wirksamen Kaufvertrag an den Verkäufer gezahlt?",
            "433",
          ),
          fact(
            "Mangel bei Gefahrübergang",
            "War die Kaufsache nach der anwendbaren Beschaffenheitsvereinbarung oder den gesetzlichen Anforderungen bei Gefahrübergang mangelhaft?",
            "434",
          ),
          any(
            "Voraussetzungen des Rücktritts",
            fact(
              "Erfolglose Frist",
              "Hat der Käufer eine angemessene Frist zur Nacherfüllung gesetzt, die ohne vertragsgemäße Leistung abgelaufen ist?",
              "323",
            ),
            fact(
              "Frist entbehrlich",
              "Ist die Frist im konkreten Fall nach § 323 Abs. 2, § 440 oder beim Verbrauchsgüterkauf nach § 475d Abs. 1 entbehrlich?",
              "475d",
            ),
          ),
          fact(
            "Kein Rücktrittsausschluss",
            "Ist der Mangel erheblich und sind Rücktritt und Mängelrechte insbesondere nach §§ 323 Abs. 5 und 6, 442, 444 und 218 eröffnet?",
            "323",
          ),
          fact(
            "Rücktritt erklärt",
            "Ist dem Verkäufer eine wirksame Rücktrittserklärung des Käufers zugegangen?",
            "349",
          ),
        ),
        claim(
          "441",
          "Überzahlung nach Kaufpreisminderung zurückverlangen",
          "§§ 437 Nr. 2, 441 Abs. 4 Satz 1 BGB",
          "Der Käufer könnte vom Verkäufer die Differenz zwischen gezahltem und gemindertem Kaufpreis verlangen.",
          "Der Verkäufer muss den über den geminderten Kaufpreis hinaus gezahlten Betrag erstatten.",
          fact(
            "Minderung wirksam",
            "War die Minderung wegen eines Mangels eröffnet und wurde sie wirksam gegenüber dem Verkäufer erklärt? Die Unerheblichkeit des Mangels allein schließt sie nicht aus.",
            "441",
          ),
          fact(
            "Geminderter Kaufpreis",
            "Steht der herabgesetzte Preis anhand des Verhältnisses beider Werte zur Zeit des Vertragsschlusses fest?",
            "441",
          ),
          fact(
            "Mehrbetrag bezahlt",
            "Hat der Käufer tatsächlich mehr als den geminderten Preis gezahlt?",
          ),
        ),
        item(
          "631",
          "Werklohn verlangen",
          "§§ 631 Abs. 1, 641 BGB",
          "Werklohn · Abs. 1",
        ),
        claim(
          "635",
          "Nacherfüllung eines Werkes",
          "§§ 634 Nr. 1, 635 Abs. 1 BGB",
          "Der Besteller könnte nach Abnahme vom Unternehmer die Nacherfüllung des mangelhaft hergestellten Werkes verlangen.",
          "Der Besteller kann Nacherfüllung verlangen. Die Wahl zwischen Mangelbeseitigung und Neuherstellung steht grundsätzlich dem Unternehmer zu.",
          workDefect(),
          workRights(),
          fact(
            "Nacherfüllung möglich",
            "Bleibt eine geeignete Art der Nacherfüllung möglich und durchsetzbar, einschließlich der Prüfung eines Verweigerungsrechts nach § 635 Abs. 3?",
            "635",
          ),
        ),
        claim(
          "637",
          "Aufwendungen für Selbstvornahme ersetzen",
          "§§ 634 Nr. 2, 637 Abs. 1 und 2 BGB",
          "Der Besteller könnte vom Unternehmer Ersatz der erforderlichen Aufwendungen für die Beseitigung des Werkmangels verlangen.",
          "Die erforderlichen und entstandenen Aufwendungen für die Selbstvornahme sind im geprüften Umfang zu ersetzen.",
          workDefect(),
          workRights(),
          workDeadline(),
          fact(
            "Keine berechtigte Verweigerung",
            "War der Unternehmer nicht berechtigt, die Nacherfüllung zu verweigern?",
            "635",
          ),
          fact(
            "Selbstvornahme und Kosten",
            "Hat der Besteller den Mangel selbst oder durch Dritte beseitigt und sind die verlangten Aufwendungen erforderlich und angefallen?",
          ),
        ),
        claim(
          "637",
          "Vorschuss für die Mangelbeseitigung am Werk",
          "§§ 634 Nr. 2, 637 Abs. 1 bis 3 BGB",
          "Der Besteller könnte vor der Selbstvornahme vom Unternehmer einen Vorschuss für die erforderlichen Aufwendungen verlangen.",
          "Der Besteller kann einen zweckgebundenen Vorschuss in Höhe der voraussichtlich erforderlichen Kosten verlangen.",
          workDefect(),
          workRights(),
          workDeadline(),
          fact(
            "Selbstvornahme eröffnet",
            "Hat der Unternehmer die Nacherfüllung nicht berechtigt verweigert und will der Besteller den Mangel tatsächlich beseitigen lassen?",
            "635",
          ),
          fact(
            "Voraussichtlicher Bedarf",
            "Lässt sich der zur Mangelbeseitigung erforderliche Aufwand im verlangten Umfang bestimmen?",
          ),
        ),
        claim(
          "327l",
          "Nacherfüllung bei einem digitalen Produkt",
          "§§ 327i Nr. 1, 327l BGB",
          "Der Verbraucher könnte vom Unternehmer die Herstellung des vertragsgemäßen Zustands des digitalen Produkts verlangen.",
          "Der Unternehmer muss den vertragsgemäßen Zustand innerhalb angemessener Frist und ohne erhebliche Unannehmlichkeiten für den Verbraucher herstellen.",
          fact(
            "Verbrauchervertrag über ein digitales Produkt",
            "Ist ein vom Anwendungsbereich erfasster Verbrauchervertrag über digitale Inhalte oder Dienstleistungen gegeben?",
            "327",
          ),
          fact(
            "Produktmangel",
            "Weicht das bereitgestellte digitale Produkt zum maßgeblichen Zeitpunkt von den einschlägigen Anforderungen ab?",
            "327e",
          ),
          fact(
            "Mangel mitgeteilt und Nacherfüllung verlangt",
            "Hat der Verbraucher dem Unternehmer den Mangel mitgeteilt und verlangt er die Herstellung des vertragsgemäßen Zustands?",
          ),
          fact(
            "Nacherfüllung verfügbar",
            "Ist Nacherfüllung möglich und mit verhältnismäßigen Kosten verbunden?",
            "327l",
          ),
        ),
      ],
    },
    {
      label: "Miete, Darlehen und weitere Verträge",
      items: [
        item("535", "Miete zahlen", "§ 535 Abs. 2 BGB", "Mietzahlung · Abs. 2"),
        item(
          "535",
          "Gebrauch der Mietsache gewähren",
          "§ 535 Abs. 1 BGB",
          "Gebrauchsgewährung · Abs. 1",
        ),
        item(
          "536a",
          "Schadensersatz wegen Mietmangels",
          "§ 536a Abs. 1 BGB",
          "Schadensersatz wegen Mietmangels",
        ),
        item(
          "541",
          "Vertragswidrigen Mietgebrauch unterlassen",
          "§ 541 BGB",
          "Unterlassung vertragswidrigen Gebrauchs",
        ),
        item(
          "546",
          "Mietsache nach Mietende zurückgeben",
          "§ 546 Abs. 1 BGB",
          "Rückgabe der Mietsache durch den Mieter",
        ),
        item(
          "546a",
          "Entschädigung für vorenthaltene Mietsache",
          "§ 546a Abs. 1 BGB",
          "Nutzungsentschädigung bei Vorenthaltung",
        ),
        item(
          "553",
          "Erlaubnis zur teilweisen Untervermietung",
          "§ 553 Abs. 1 BGB",
          "Erlaubnis zur teilweisen Untervermietung",
        ),
        item(
          "581",
          "Pacht zahlen",
          "§ 581 Abs. 1 Satz 2 BGB",
          "Anspruch auf Entrichtung der Pacht",
        ),
        item(
          "488",
          "Gelddarlehen zurückzahlen",
          "§ 488 Abs. 1 Satz 2 BGB",
          "Rückzahlung des Gelddarlehens",
        ),
        item(
          "604",
          "Geliehene Sache zurückgeben",
          "§ 604 BGB",
          "Rückgabe der Leihsache",
        ),
        claim(
          "611a",
          "Arbeitsvergütung für geleistete Arbeit",
          "§ 611a Abs. 2 BGB",
          "Der Arbeitnehmer könnte vom Arbeitgeber Zahlung der Vergütung für geleistete Arbeit verlangen.",
          "Der Arbeitgeber schuldet die fällige Arbeitsvergütung in dem geprüften Umfang.",
          fact(
            "Arbeitsverhältnis",
            "Bestand zwischen den Beteiligten ein Arbeitsvertrag?",
            "611a",
          ),
          fact(
            "Arbeit geleistet",
            "Hat der Arbeitnehmer die geschuldete Arbeit im geltend gemachten Zeitraum geleistet?",
          ),
          fact(
            "Vergütung fällig",
            "Ist die Höhe der vereinbarten oder geschuldeten Vergütung bestimmt und der Zahlungstermin erreicht?",
            "614",
          ),
        ),
        claim(
          "667",
          "Aus einem Auftrag Erlangtes herausgeben",
          "§ 667 BGB",
          "Der Auftraggeber könnte vom Beauftragten die Herausgabe des zur Ausführung Erhaltenen oder aus der Geschäftsbesorgung Erlangten verlangen.",
          "Der Beauftragte schuldet die Herausgabe des konkret zugeordneten Gegenstands, Betrags oder Rechts.",
          fact(
            "Auftrag",
            "Bestand zwischen den Beteiligten ein wirksamer Auftrag?",
            "662",
          ),
          any(
            "Herkunft des Erlangten",
            fact(
              "Zur Ausführung erhalten",
              "Hat der Beauftragte den Gegenstand zur Ausführung des Auftrags erhalten?",
            ),
            fact(
              "Aus der Geschäftsbesorgung erlangt",
              "Hat der Beauftragte den Gegenstand in innerem Zusammenhang mit der Geschäftsbesorgung erworben?",
            ),
          ),
          fact(
            "Herausgabe geschuldet",
            "Ist das Erlangte herauszugeben, etwa weil es nicht mehr zur Ausführung benötigt und nicht bestimmungsgemäß verbraucht wurde?",
          ),
        ),
        claim(
          "670",
          "Aufwendungen aus einem Auftrag ersetzen",
          "§ 670 BGB",
          "Der Beauftragte könnte vom Auftraggeber Ersatz seiner Aufwendungen verlangen.",
          "Der Auftraggeber schuldet Ersatz der konkret für erforderlich zu haltenden Aufwendungen.",
          fact(
            "Auftrag",
            "Bestand ein wirksamer Auftrag zwischen den Beteiligten?",
            "662",
          ),
          fact(
            "Aufwendung",
            "Hat der Beauftragte zum Zweck der Ausführung ein eigenes Vermögensopfer erbracht?",
          ),
          fact(
            "Erforderlichkeit",
            "Durfte er die Aufwendung nach den Umständen bei ihrer Vornahme für erforderlich halten?",
          ),
        ),
        item(
          "525",
          "Vollziehung einer Schenkungsauflage",
          "§ 525 Abs. 1 BGB",
          "Vollziehung einer Schenkungsauflage",
        ),
        item(
          "531",
          "Schenkung nach Widerruf zurückfordern",
          "§ 531 Abs. 2 i. V. m. §§ 530, 818 BGB",
          "Rückgewähr nach Widerruf",
        ),
        claim(
          "765",
          "Bürgen auf Zahlung in Anspruch nehmen",
          "§§ 765 Abs. 1, 767 Abs. 1 BGB",
          "Der Gläubiger könnte vom Bürgen Zahlung auf die gesicherte Verbindlichkeit verlangen.",
          "Die Bürgschaft trägt die Inanspruchnahme im geprüften Umfang. Einreden des Bürgen bleiben gesondert zu prüfen.",
          fact(
            "Bürgschaftsvertrag",
            "Hat sich der Bürge gegenüber dem Gläubiger wirksam zur Sicherung einer hinreichend bestimmbaren Verbindlichkeit eines Dritten verpflichtet?",
            "765",
          ),
          fact(
            "Form",
            "Ist die Bürgschaftserklärung formwirksam oder greift eine gesetzliche Ausnahme oder Heilung?",
            "766",
          ),
          fact(
            "Gesicherte Verbindlichkeit",
            "Besteht die gesicherte Hauptforderung im geltend gemachten Umfang und ist sie fällig?",
            "767",
          ),
        ),
      ],
    },
    {
      label: "Pflichtverletzung, Verzug und Rückabwicklung",
      items: [
        item(
          "280",
          "Schadensersatz neben der Leistung",
          "§ 280 Abs. 1 BGB",
          "Schadensersatz neben der Leistung · Abs. 1",
        ),
        item(
          "280",
          "Verzögerungsschaden",
          "§§ 280 Abs. 1 und 2, 286 BGB",
          "Verzögerungsschaden · Abs. 1 und 2",
        ),
        item(
          "280",
          "Schadensersatz statt der Leistung nach Fristsetzung",
          "§§ 280 Abs. 1 und 3, 281 BGB",
          "Schadensersatz statt der Leistung · § 281",
        ),
        item(
          "282",
          "Schadensersatz statt der Leistung wegen Schutzpflichtverletzung",
          "§§ 280 Abs. 1 und 3, 282, 241 Abs. 2 BGB",
          "Unzumutbarkeit nach Schutzpflichtverletzung",
        ),
        item(
          "283",
          "Schadensersatz bei nachträglichem Leistungshindernis",
          "§§ 280 Abs. 1 und 3, 283, 275 BGB",
          "Schadensersatz bei nachträglichem Hindernis",
        ),
        claim(
          "311a",
          "Schadensersatz bei anfänglichem Leistungshindernis",
          "§ 311a Abs. 2 BGB",
          "Der Gläubiger könnte wegen eines bereits bei Vertragsschluss bestehenden Leistungshindernisses Schadensersatz statt der Leistung verlangen.",
          "Der Gläubiger kann den durch die ausgefallene Leistung verursachten, ersatzfähigen Schaden im geprüften Umfang verlangen.",
          fact(
            "Wirksamer Vertrag",
            "Haben sich die Beteiligten wirksam über die geschuldete Leistung geeinigt?",
          ),
          fact(
            "Anfängliches Hindernis",
            "Bestand das Hindernis schon bei Vertragsschluss und braucht der Schuldner nach § 275 Abs. 1 bis 3 nicht zu leisten?",
            "275",
          ),
          any(
            "Verantwortlichkeit",
            fact(
              "Kenntnis",
              "Kannte der Schuldner das Hindernis bei Vertragsschluss?",
            ),
            fact(
              "Zu vertretende Unkenntnis",
              "Hat er seine Unkenntnis zu vertreten?",
              "276",
            ),
          ),
          fact(
            "Schaden statt der Leistung",
            "Ist der geltend gemachte Schaden durch den Leistungsausfall entstanden und im verlangten Umfang ersatzfähig?",
            "249",
          ),
        ),
        claim(
          "280",
          "Schadensersatz aus vorvertraglicher Pflichtverletzung",
          "§§ 280 Abs. 1, 311 Abs. 2, 241 Abs. 2 BGB",
          "Die geschädigte Person könnte vom anderen Teil Ersatz wegen der Verletzung einer vorvertraglichen Rücksichtnahmepflicht verlangen.",
          "Die vorvertragliche Pflichtverletzung trägt einen Ersatzanspruch im geprüften Umfang.",
          fact(
            "Vorvertraglicher Kontakt",
            "Bestand zwischen den Parteien aufgrund von Verhandlungen, Vertragsanbahnung oder eines ähnlichen geschäftlichen Kontakts ein vorvertragliches Schuldverhältnis?",
            "311",
          ),
          fact(
            "Pflichtverletzung",
            "Hat der andere Teil bei diesem Kontakt eine konkret geschuldete Schutz-, Aufklärungs- oder Rücksichtnahmepflicht verletzt?",
            "241",
          ),
          fact(
            "Vertretenmüssen",
            "Hat er die Pflichtverletzung selbst oder über einen Erfüllungsgehilfen zu vertreten?",
            "278",
          ),
          fact(
            "Schaden",
            "Hat gerade diese Pflichtverletzung einen ersatzfähigen Schaden im geltend gemachten Umfang verursacht?",
            "249",
          ),
        ),
        item(
          "284",
          "Vergebliche Aufwendungen ersetzen",
          "§ 284 BGB, etwa i. V. m. §§ 280 Abs. 1 und 3, 281 BGB",
          "Vergebliche Aufwendungen",
        ),
        item(
          "285",
          "Ersatzgegenstand herausgeben oder Ersatzanspruch abtreten",
          "§ 285 Abs. 1 BGB",
          "Herausgabe des Ersatzes",
        ),
        item(
          "288",
          "Verzugszinsen verlangen",
          "§§ 286, 288 BGB",
          "Verzugszinsen",
        ),
        item(
          "288",
          "Verzugspauschale verlangen",
          "§§ 286, 288 Abs. 5 BGB",
          "Verzugspauschale",
        ),
        item(
          "304",
          "Mehraufwendungen bei Annahmeverzug ersetzen",
          "§§ 293 ff., 304 BGB",
          "Mehraufwendungen im Annahmeverzug",
        ),
        item(
          "122",
          "Vertrauensschaden nach Nichtigkeit oder Anfechtung",
          "§ 122 Abs. 1 BGB",
          "Vertrauensschaden",
        ),
        item(
          "179",
          "Vertreter bei bekannter Vollmachtlosigkeit auf Erfüllung oder Ersatz in Anspruch nehmen",
          "§ 179 Abs. 1 BGB",
          "Haftung bei bekannter Vollmachtlosigkeit",
        ),
        claim(
          "426",
          "Ausgleich zwischen Gesamtschuldnern verlangen",
          "§ 426 Abs. 1 Satz 1 BGB",
          "Ein Gesamtschuldner könnte vom anderen nach überquotiger Zahlung Ausgleich für den gemeinsam geschuldeten Betrag verlangen.",
          "Der mithaftende Gesamtschuldner schuldet im Innenverhältnis den auf ihn entfallenden Ausgleichsbetrag.",
          fact(
            "Gesamtschuld",
            "Hafteten die Beteiligten demselben Gläubiger für dieselbe Leistung als Gesamtschuldner?",
            "421",
          ),
          fact(
            "Innenquote",
            "Steht nach den Vereinbarungen und gesetzlichen Zurechnungsregeln fest, welchen Anteil jede Seite im Innenverhältnis tragen soll?",
          ),
          fact(
            "Überquotige Zahlung",
            "Hat die anspruchstellende Partei an den Gläubiger mehr als ihren eigenen Anteil geleistet und dadurch auch die Verpflichtung der Gegenseite erfüllt?",
            "422",
          ),
          fact(
            "Ausgleichsumfang",
            "Verbleibt im Innenverhältnis ein Betrag, den gerade der in Anspruch genommene Gesamtschuldner zu tragen hat?",
          ),
        ),
        claim(
          "357",
          "Kaufpreis nach Widerruf zurückverlangen · Fernabsatz oder außerhalb von Geschäftsräumen",
          "§§ 312g Abs. 1, 355 Abs. 3, 357 BGB",
          "Der Verbraucher könnte vom Unternehmer Rückzahlung des Kaufpreises nach dem Widerruf eines im Fernabsatz oder außerhalb von Geschäftsräumen geschlossenen Kaufs verlangen.",
          "Der Unternehmer muss den gezahlten Kaufpreis im gesetzlichen Umfang zurückgewähren. Bei einem Warenkauf ist das Leistungsverweigerungsrecht bis zur Rücksendung oder deren Nachweis zu berücksichtigen.",
          any(
            "Fernabsatz oder außerhalb von Geschäftsräumen",
            fact(
              "Fernabsatzkauf",
              "Hat ein Verbraucher mit einem Unternehmer im Rahmen eines für den Fernabsatz organisierten Systems einen Warenkauf ausschließlich über Fernkommunikationsmittel geschlossen?",
              "312c",
            ),
            fact(
              "Kauf außerhalb von Geschäftsräumen",
              "Hat ein Verbraucher mit einem Unternehmer einen Warenkauf außerhalb von dessen Geschäftsräumen geschlossen, etwa bei gleichzeitiger körperlicher Anwesenheit an der Haustür, oder dort sein Angebot abgegeben?",
              "312b",
            ),
          ),
          fact(
            "Widerrufsrecht",
            "Unterfällt der Vertrag § 312g und besteht das Widerrufsrecht ohne gesetzlichen Ausschluss oder Erlöschen?",
            "312g",
          ),
          fact(
            "Widerruf erklärt",
            "Hat der Verbraucher den Entschluss zum Widerruf gegenüber dem Unternehmer eindeutig und rechtzeitig erklärt?",
            "355",
          ),
          fact(
            "Kaufpreis gezahlt",
            "Hat der Unternehmer die Zahlung erhalten, deren Rückgewähr der Verbraucher verlangt?",
          ),
        ),
      ],
    },
    {
      label: "Zahlungsdienste und Bankentgelte",
      items: [
        claim(
          "675f",
          "Autorisierten Zahlungsauftrag ausführen",
          "§§ 675f Abs. 1 oder 2, 675o Abs. 2 BGB",
          "Der Zahlungsdienstnutzer könnte von seinem kontoführenden Zahlungsdienstleister die Ausführung des konkret erteilten Überweisungsauftrags verlangen.",
          "Der Dienstleister darf die Ausführung des konkreten autorisierten Zahlungsauftrags im geprüften Umfang nicht ablehnen.",
          fact(
            "Vertrag über den Zahlungsdienst",
            "Erfasst der wirksame Einzelzahlungs- oder Zahlungsdiensterahmenvertrag die verlangte Überweisung?",
          ),
          fact(
            "Zustimmung des Zahlers",
            "Hat der Zahler dem Zahlungsvorgang in der vereinbarten Weise zugestimmt?",
            "675j",
          ),
          fact(
            "Wirksamer Zahlungsauftrag",
            "Ist der Auftrag dem Dienstleister zugegangen und weiterhin wirksam, insbesondere ohne wirksamen Widerruf?",
            "675n",
          ),
          fact(
            "Ausführungsbedingungen",
            "Sind die vereinbarten Voraussetzungen der Ausführung erfüllt, etwa hinsichtlich Kundenkennung und erforderlicher Deckung?",
            "675o",
          ),
          fact(
            "Kein gesetzliches Ausführungsverbot",
            "Verstößt die Durchführung des Auftrags nicht gegen sonstige Rechtsvorschriften?",
            "675o",
          ),
        ),
        item(
          "675f",
          "Vereinbartes Entgelt für eine Nebenpflicht",
          "§ 675f Abs. 5 Satz 2 BGB",
          "Anspruch auf das Entgelt für eine Nebenpflicht",
        ),
        item(
          "675t",
          "Eingegangenen Zahlungsbetrag verfügbar machen",
          "§ 675t Abs. 1 BGB",
          "Unverzügliche Verfügbarkeit für den Zahlungsempfänger",
        ),
        item(
          "675u",
          "Nicht autorisierte Zahlung erstatten",
          "§ 675u Satz 2 BGB",
          "Erstattung einer nicht autorisierten Zahlung",
        ),
        item(
          "675u",
          "Konto nach unberechtigter Belastung wiederherstellen",
          "§ 675u Satz 2 BGB",
          "Kontostand nach unberechtigter Belastung wiederherstellen",
        ),
        item(
          "675v",
          "Schaden aus missbräuchlicher Nutzung bis 50 Euro ersetzen",
          "§ 675v Abs. 1 BGB",
          "Ersatz bis 50 Euro · Abs. 1",
        ),
        item(
          "675v",
          "Gesamtschaden bei Betrug oder qualifiziertem Pflichtverstoß",
          "§ 675v Abs. 3 BGB",
          "Gesamtschaden bei Betrug oder qualifiziertem Pflichtverstoß",
        ),
        item(
          "675x",
          "Autorisierte Empfängerzahlung mit unerwartetem Betrag erstatten",
          "§ 675x Abs. 1 und 4 BGB",
          "Autorisierte Empfängerzahlung mit unerwartetem Betrag",
        ),
        item(
          "675x",
          "Autorisierte SEPA-Lastschrift erstatten",
          "§ 675x Abs. 2 und 4 BGB",
          "Erstattung einer autorisierten SEPA-Lastschrift",
        ),
        item(
          "675y",
          "Fehlerhaft ausgeführte Überweisung erstatten",
          "§ 675y Abs. 1 BGB",
          "Erstattung bei ausgebliebener oder fehlerhafter Überweisung",
        ),
        item(
          "675y",
          "Verspätete Überweisung richtig wertstellen lassen",
          "§ 675y Abs. 3 BGB",
          "Verspätete Überweisung · richtige Wertstellung durchsetzen",
        ),
        item(
          "675y",
          "Bei falscher Kundenkennung Wiedererlangung betreiben",
          "§ 675y Abs. 5 BGB",
          "Wiedererlangung bei fehlerhafter Kundenkennung",
        ),
        item(
          "675y",
          "Informationen zur Rückforderung vom falschen Empfänger",
          "§ 675y Abs. 5 BGB",
          "Auskunft zur Rückforderung vom falschen Empfänger",
        ),
        item(
          "675y",
          "Entgelte oder Zinsen wegen Ausführungsfehlern erstatten",
          "§ 675y Abs. 6 BGB",
          "Entgelte und Zinsen bei Ausführungsfehlern",
        ),
        item(
          "675y",
          "Zahlung nachverfolgen und Ergebnis mitteilen",
          "§ 675y Abs. 7 BGB",
          "Nachforschung und Unterrichtung",
        ),
        item(
          "676a",
          "Rückgriff zwischen Zahlungsdienstleistern",
          "§ 676a Abs. 1 BGB",
          "Ausgleich im Innenverhältnis der Dienstleister",
        ),
        claim(
          "812",
          "Bankentgelt nach unwirksamer Zustimmungsfiktion zurückverlangen",
          "§ 812 Abs. 1 Satz 1 Alt. 1 i. V. m. §§ 675g, 307 Abs. 1, 306 BGB",
          "Der Kontoinhaber könnte von der Bank Rückzahlung eines Entgelts verlangen, dessen Erhöhung allein auf einer unwirksamen AGB-Zustimmungsfiktion beruht.",
          "Das ohne wirksame Entgeltvereinbarung geleistete Entgelt kann im geprüften Umfang zurückverlangt werden.",
          fact(
            "Gebühr tatsächlich geleistet",
            "Hat die Bank das konkret angegriffene erhöhte Entgelt für den betreffenden Zeitraum auf Kosten des Kunden erhalten?",
          ),
          fact(
            "Vertragsänderung durch Schweigen",
            "Beruft sich die Bank für die Erhöhung auf eine vorformulierte Vereinbarung, die Schweigen des Kunden auf ihr Änderungsangebot als Zustimmung behandelt?",
            "675g",
          ),
          fact(
            "Klausel unwirksam",
            "Ist die konkrete Änderungsregelung auch nach Berücksichtigung von § 675g wegen ihrer Reichweite bei der Inhaltskontrolle unwirksam?",
            "307",
          ),
          fact(
            "Keine anderweitige Preisvereinbarung",
            "Fehlt eine ausdrückliche oder im konkreten Fall wirksame konkludente Vereinbarung über den erhöhten Preis?",
          ),
          performanceWithoutBasis(),
          noKnowingPayment(),
          recovery(),
        ),
      ],
    },
    {
      label: "Bereicherung, AGB und Geschäftsführung ohne Auftrag",
      items: [
        item(
          "812",
          "Leistung ohne Rechtsgrund zurückfordern",
          "§ 812 Abs. 1 Satz 1 Alt. 1 BGB",
          "Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1",
        ),
        item(
          "812",
          "Bereicherung durch Eingriff herausgeben",
          "§ 812 Abs. 1 Satz 1 Alt. 2 BGB",
          "Eingriffskondiktion · Abs. 1 S. 1 Alt. 2",
        ),
        item(
          "812",
          "Leistung nach späterem Wegfall des Rechtsgrunds zurückfordern",
          "§ 812 Abs. 1 Satz 2 Alt. 1 BGB",
          "Späterer Wegfall · Abs. 1 S. 2 Alt. 1",
        ),
        item(
          "812",
          "Leistung nach Verfehlung des vereinbarten Zwecks zurückfordern",
          "§ 812 Abs. 1 Satz 2 Alt. 2 BGB",
          "Verfehlter Zweck · Abs. 1 S. 2 Alt. 2",
        ),
        claim(
          "812",
          "Zahlung aufgrund einer unwirksamen AGB-Klausel zurückfordern",
          "§ 812 Abs. 1 Satz 1 Alt. 1 i. V. m. §§ 306, 307 BGB, ggf. §§ 308, 309 BGB",
          "Die zahlende Partei könnte Rückzahlung verlangen, wenn die Forderung allein aus einer unwirksamen vorformulierten Vertragsbestimmung hergeleitet wird.",
          "Die Zahlung ist in dem Umfang herauszugeben, in dem sie nach dem verbleibenden Vertrag und dem gesetzlichen Recht ohne Rechtsgrund geleistet wurde.",
          fact(
            "Zahlung und Leistungszweck",
            "Hat der Vertragspartner an den Verwender gezahlt, um die betreffende vermeintliche Verbindlichkeit zu erfüllen?",
          ),
          fact(
            "Kontrollfähige Vertragsbedingung",
            "Ist die konkrete vorformulierte Bestimmung eine einbezogene und der Inhaltskontrolle zugängliche AGB-Klausel?",
            "305",
          ),
          fact(
            "Unwirksamer Klauselinhalt",
            "Ist nach der für die Beteiligten geltenden Inhaltskontrolle eine unangemessene Benachteiligung oder ein einschlägiges Klauselverbot festgestellt?",
            "307",
          ),
          performanceWithoutBasis(),
          noKnowingPayment(),
          recovery(),
        ),
        claim(
          "816",
          "Erlös aus wirksamer Verfügung eines Nichtberechtigten herausgeben",
          "§ 816 Abs. 1 Satz 1 BGB",
          "Der Berechtigte könnte vom nichtberechtigten Verfügenden Herausgabe des durch die Verfügung Erlangten verlangen.",
          "Der Nichtberechtigte schuldet Herausgabe des durch die Verfügung Erlangten nach Bereicherungsrecht.",
          fact(
            "Fremder Gegenstand",
            "War die anspruchstellende Person Inhaberin des betroffenen Rechts?",
          ),
          fact(
            "Entgeltliche Verfügung eines Nichtberechtigten",
            "Hat der Anspruchsgegner ohne Verfügungsberechtigung entgeltlich über dieses Recht verfügt?",
          ),
          any(
            "Wirksamkeit gegenüber dem Berechtigten",
            fact(
              "Kraft Gesetzes wirksam",
              "Ist die Verfügung gegenüber dem Berechtigten wirksam, etwa wegen gutgläubigen Erwerbs des Dritten?",
              "932",
            ),
            fact(
              "Genehmigt",
              "Hat der Berechtigte die zunächst unwirksame Verfügung genehmigt?",
              "185",
            ),
          ),
          fact(
            "Gegenleistung erlangt",
            "Hat der Verfügende gerade durch die Verfügung die begehrte Gegenleistung erlangt?",
          ),
          recovery(),
        ),
        claim(
          "816",
          "Leistung an einen Nichtberechtigten herausgeben",
          "§ 816 Abs. 2 BGB",
          "Der Berechtigte könnte vom Empfänger die Herausgabe einer ihm gegenüber wirksamen Leistung verlangen.",
          "Der nichtberechtigte Empfänger schuldet die Herausgabe des Erlangten im geprüften Umfang.",
          fact(
            "Leistung an Nichtberechtigten",
            "Hat ein Dritter an den Anspruchsgegner geleistet, obwohl der Anspruchsteller zur Entgegennahme berechtigt war?",
          ),
          fact(
            "Befreiende Wirkung",
            "Ist die Leistung gegenüber dem Berechtigten wirksam, etwa durch gesetzlichen Schuldnerschutz oder Genehmigung?",
            "407",
          ),
          recovery(),
        ),
        claim(
          "683",
          "Aufwendungen aus berechtigter Geschäftsführung ohne Auftrag ersetzen",
          "§§ 677, 683 Satz 1, 670 BGB",
          "Der Geschäftsführer könnte vom Geschäftsherrn Ersatz seiner Aufwendungen aus berechtigter Geschäftsführung ohne Auftrag verlangen.",
          "Die für erforderlich zu haltenden Aufwendungen sind nach den Regeln der berechtigten Geschäftsführung ohne Auftrag zu ersetzen.",
          fact(
            "Fremdes Geschäft",
            "Hat der Geschäftsführer ein für den Geschäftsherrn fremdes Geschäft mit Fremdgeschäftsführungswillen übernommen?",
            "677",
          ),
          fact(
            "Ohne Auftrag",
            "Fehlten ein Auftrag und eine sonstige Berechtigung zur Geschäftsführung gegenüber dem Geschäftsherrn?",
            "677",
          ),
          fact(
            "Interesse und Wille",
            "Entsprach die Übernahme dem objektiven Interesse und dem wirklichen oder mutmaßlichen Willen des Geschäftsherrn?",
            "683",
          ),
          fact(
            "Erforderliche Aufwendungen",
            "Hat der Geschäftsführer zur Ausführung Aufwendungen gemacht, die er den Umständen nach für erforderlich halten durfte?",
            "670",
          ),
        ),
      ],
    },
    {
      label: "Unerlaubte Handlung und gesetzlicher Schadensersatz",
      items: [
        item(
          "823",
          "Schaden aus Verletzung eines absoluten Rechts ersetzen",
          "§ 823 Abs. 1 BGB",
          "Verletzung eines absoluten Rechts · Abs. 1",
        ),
        item(
          "823",
          "Schaden aus Verletzung eines Schutzgesetzes ersetzen",
          "§ 823 Abs. 2 BGB i. V. m. dem einschlägigen Schutzgesetz",
          "Verstoß gegen ein Schutzgesetz · Abs. 2",
        ),
        claim(
          "826",
          "Schaden aus vorsätzlicher sittenwidriger Schädigung ersetzen",
          "§ 826 BGB",
          "Die geschädigte Person könnte vom Schädiger Ersatz wegen vorsätzlicher sittenwidriger Schädigung verlangen.",
          "Der Schädiger hat den von seinem Vorsatz erfassten und zurechenbaren Schaden im geprüften Umfang zu ersetzen.",
          fact(
            "Schädigendes Verhalten",
            "Hat das konkrete Handeln oder pflichtwidrige Unterlassen einen nachweisbaren Schaden bei der betroffenen Person verursacht?",
          ),
          fact(
            "Sittenwidrigkeit",
            "Ist das Verhalten nach seinem Gesamtcharakter einschließlich Inhalt, Zweck, Beweggründen und Mitteln besonders verwerflich?",
          ),
          fact(
            "Schädigungsvorsatz",
            "Kannte der Handelnde die tatsächlichen Umstände der Sittenwidrigkeit und nahm er den Schaden zumindest billigend in Kauf?",
          ),
          fact(
            "Schadensumfang",
            "Ist der geltend gemachte Nachteil diesem Verhalten zuzurechnen?",
            "249",
          ),
        ),
        claim(
          "831",
          "Geschäftsherrn für einen Verrichtungsgehilfen in Anspruch nehmen",
          "§ 831 Abs. 1 BGB",
          "Der Geschädigte könnte vom Geschäftsherrn Schadensersatz für das Verhalten eines Verrichtungsgehilfen verlangen.",
          "Der Geschäftsherr haftet im geprüften Umfang für den durch seinen Verrichtungsgehilfen verursachten Schaden.",
          fact(
            "Verrichtungsgehilfe",
            "War der Handelnde im Tätigkeitsbereich des Geschäftsherrn von dessen Weisungen abhängig und mit der Verrichtung betraut?",
          ),
          fact(
            "Unerlaubte Handlung in Ausführung",
            "Hat er einem Dritten bei Ausführung der übertragenen Verrichtung tatbestandsmäßig und rechtswidrig Schaden zugefügt?",
            "823",
          ),
          fact(
            "Entlastung ausgeschlossen",
            "Scheitert die Entlastung des Geschäftsherrn nach § 831 Abs. 1 Satz 2 hinsichtlich gebotener Sorgfalt und fehlender Ursächlichkeit?",
          ),
          fact(
            "Schaden",
            "Ist der verlangte Schaden auf die Rechtsverletzung zurückzuführen?",
            "249",
          ),
        ),
        claim(
          "833",
          "Tierhalter auf Schadensersatz in Anspruch nehmen",
          "§ 833 BGB",
          "Der Geschädigte könnte vom Tierhalter Ersatz eines durch das Tier verursachten Schadens verlangen.",
          "Der Tierhalter haftet für die im geprüften Umfang zurechenbaren Folgen der Tiergefahr.",
          fact(
            "Tierhalter",
            "Trug der Anspruchsgegner die Kosten und das wirtschaftliche Risiko für das Tier und bestimmte er für eigene Rechnung über dessen Haltung?",
          ),
          fact(
            "Typische Tiergefahr",
            "Hat sich gerade das selbständige, unberechenbare Verhalten des Tieres verwirklicht?",
          ),
          fact(
            "Erfasste Verletzung",
            "Wurde hierdurch ein Mensch getötet, an Körper oder Gesundheit verletzt oder eine Sache beschädigt?",
          ),
          any(
            "Haftung nach der Tierart und Zweckbestimmung",
            fact(
              "Keine Privilegierung",
              "Fällt das Tier mangels der Voraussetzungen eines dem Beruf, Erwerb oder Unterhalt dienenden Haustiers unter die Gefährdungshaftung nach Satz 1?",
            ),
            fact(
              "Entlastung scheitert",
              "Greift beim privilegierten Haustier die Entlastung nach Satz 2 weder aufgrund sorgfältiger Beaufsichtigung noch wegen fehlender Ursächlichkeit?",
            ),
          ),
          fact(
            "Schaden",
            "Ist der geltend gemachte Nachteil durch die erfasste Verletzung entstanden?",
            "249",
          ),
        ),
        item(
          "12",
          "Namensanmaßung beseitigen",
          "§ 12 Satz 1 BGB",
          "Beseitigung einer Namensanmaßung",
        ),
      ],
    },
    {
      label: "Eigentum, Besitz und Grundstücke",
      items: [
        item(
          "985",
          "Sache vom Besitzer herausverlangen",
          "§§ 985, 986 BGB",
          "Herausgabe des Besitzes",
        ),
        item(
          "861",
          "Entzogenen Besitz wiedereinräumen",
          "§ 861 Abs. 1 BGB",
          "Wiedereinräumung des Besitzes",
        ),
        item(
          "862",
          "Besitzstörung beseitigen",
          "§ 862 Abs. 1 Satz 1 BGB",
          "Beseitigung der Besitzstörung",
        ),
        item(
          "862",
          "Weitere Besitzstörungen unterlassen",
          "§ 862 Abs. 1 Satz 2 BGB",
          "Unterlassung weiterer Störungen",
        ),
        item(
          "1004",
          "Eigentumsbeeinträchtigung beseitigen",
          "§ 1004 Abs. 1 Satz 1 BGB",
          "Beseitigung einer Störung · Abs. 1 Satz 1",
        ),
        item(
          "1004",
          "Weitere Eigentumsbeeinträchtigungen unterlassen",
          "§ 1004 Abs. 1 Satz 2 BGB",
          "Unterlassung · Abs. 1 Satz 2",
        ),
        item(
          "987",
          "Nutzungen vom verklagten Besitzer herausverlangen",
          "§ 987 Abs. 1 BGB",
          "Herausgabe gezogener Nutzungen · Abs. 1",
        ),
        item(
          "989",
          "Schadensersatz vom verklagten Besitzer",
          "§ 989 BGB",
          "Schadensersatz des verklagten Besitzers",
        ),
        item(
          "994",
          "Notwendige Verwendungen auf die Sache ersetzen",
          "§§ 994 Abs. 1, 1001 BGB",
          "Ersatz notwendiger Verwendungen · Abs. 1",
        ),
        item(
          "996",
          "Nützliche Verwendungen auf die Sache ersetzen",
          "§§ 996, 1001 BGB",
          "Ersatz nützlicher Verwendungen",
        ),
        item(
          "894",
          "Zustimmung zur Grundbuchberichtigung",
          "§ 894 BGB",
          "Grundbuchberichtigung",
        ),
        item(
          "906",
          "Ausgleich für zu duldende Einwirkungen",
          "§ 906 Abs. 2 Satz 2 BGB",
          "Geldausgleich · Abs. 2 Satz 2",
        ),
        item(
          "917",
          "Nutzung eines Notwegs dulden",
          "§ 917 Abs. 1 BGB",
          "Duldung eines Notwegs",
        ),
        item(
          "951",
          "Geldvergütung nach gesetzlichem Rechtsverlust",
          "§ 951 Abs. 1 Satz 1 i. V. m. §§ 812 ff. BGB",
          "Geldvergütung wegen Rechtsverlusts",
        ),
        item(
          "1027",
          "Beeinträchtigung einer Grunddienstbarkeit abwehren",
          "§§ 1027, 1004 BGB",
          "Abwehr einer Dienstbarkeitsbeeinträchtigung",
        ),
        item(
          "1147",
          "Zwangsvollstreckung aus der Hypothek dulden",
          "§ 1147 BGB",
          "Duldung der Zwangsvollstreckung",
        ),
      ],
    },
    {
      label: "Familie, Unterhalt und Zugewinn",
      items: [
        item(
          "1360",
          "Zum Familienunterhalt beitragen",
          "§§ 1360, 1360a BGB",
          "Beitrag zum Familienunterhalt",
        ),
        item(
          "1361",
          "Unterhalt bei Getrenntleben zahlen",
          "§ 1361 Abs. 1 BGB",
          "Laufender Trennungsunterhalt",
        ),
        item(
          "1378",
          "Zugewinn ausgleichen",
          "§ 1378 Abs. 1 und 2 BGB",
          "Güterrechtliche Ausgleichsforderung",
        ),
        claim(
          "1570",
          "Nachehelichen Betreuungsunterhalt zahlen",
          "§§ 1569, 1570, 1577, 1578, 1581 BGB",
          "Ein geschiedener Ehegatte könnte vom anderen Ehegatten wegen der Betreuung eines gemeinschaftlichen Kindes Unterhalt verlangen.",
          "Für den geprüften Zeitraum besteht ein Unterhaltsanspruch in Höhe des ungedeckten Bedarfs innerhalb der Leistungsfähigkeit und unter Berücksichtigung einschlägiger Begrenzungen.",
          fact(
            "Geschiedene Ehe und Kinderbetreuung",
            "Ist die Ehe rechtskräftig geschieden und pflegt oder erzieht die anspruchstellende Person ein gemeinschaftliches Kind?",
          ),
          any(
            "Betreuungszeitraum",
            fact(
              "Basiszeitraum",
              "Liegt der beanspruchte Unterhaltszeitraum innerhalb der ersten drei Lebensjahre des Kindes?",
            ),
            fact(
              "Verlängerung",
              "Ist nach den Belangen des Kindes, den Betreuungsmöglichkeiten oder nach ehebezogenen Gründen eine Verlängerung geboten?",
            ),
          ),
          fact(
            "Ungedeckter Unterhaltsbedarf",
            "Verbleibt ein nach den ehelichen Lebensverhältnissen bemessener Bedarf, den die berechtigte Person bei zumutbarer Eigenversorgung nicht deckt?",
            "1577",
          ),
          fact(
            "Leistungsfähigkeit und Umfang",
            "Kann der andere Ehegatte nach Berücksichtigung der Rangfolge und einschlägiger Begrenzungen für den verlangten Zeitraum und Betrag leisten?",
            "1581",
          ),
        ),
        item(
          "1601",
          "Unterhalt für Verwandte in gerader Linie zahlen",
          "§§ 1601 ff. BGB",
          "Verwandtenunterhalt dem Grunde nach",
        ),
        item(
          "1605",
          "Auskunft über Einkünfte und Vermögen geben",
          "§ 1605 BGB",
          "Auskunft unter Verwandten",
        ),
        item(
          "1632",
          "Kind an den Sorgeberechtigten herausgeben",
          "§ 1632 Abs. 1 BGB",
          "Herausgabe eines Kindes · Abs. 1",
        ),
        item(
          "1686",
          "Auskunft über das Kind geben",
          "§ 1686 BGB",
          "Auskunft über das Kind",
        ),
        item(
          "1298",
          "Vertrauensschaden nach Rücktritt vom Verlöbnis ersetzen",
          "§ 1298 BGB",
          "Ersatz nach Rücktritt vom Verlöbnis",
        ),
      ],
    },
    {
      label: "Nachlass, Vermächtnis und Pflichtteil",
      items: [
        item(
          "2018",
          "Erbschaft vom Erbschaftsbesitzer herausverlangen",
          "§ 2018 BGB",
          "Erbschaftsanspruch",
        ),
        item(
          "2027",
          "Auskunft vom Erbschaftsbesitzer verlangen",
          "§ 2027 Abs. 1 BGB",
          "Auskunft des Erbschaftsbesitzers",
        ),
        item(
          "2042",
          "Auseinandersetzung der Erbengemeinschaft verlangen",
          "§ 2042 BGB",
          "Anspruch auf Auseinandersetzung",
        ),
        item(
          "2174",
          "Vermächtnis erfüllen",
          "§§ 2147, 2174 BGB",
          "Leistung des vermachten Gegenstands",
        ),
        item(
          "2194",
          "Vollziehung einer Auflage verlangen",
          "§ 2194 BGB",
          "Vollziehung einer Auflage",
        ),
        item(
          "2287",
          "Beeinträchtigende Schenkung herausgeben",
          "§ 2287 Abs. 1 BGB",
          "Beeinträchtigende Schenkung",
        ),
        item(
          "2303",
          "Ordentlichen Pflichtteil zahlen",
          "§ 2303 BGB",
          "Ordentlicher Pflichtteilsanspruch",
        ),
        item(
          "2305",
          "Zusatzpflichtteil zahlen",
          "§ 2305 BGB",
          "Zusatzpflichtteil",
        ),
        item(
          "2314",
          "Auskunft über den Nachlass verlangen",
          "§ 2314 Abs. 1 BGB",
          "Auskunft über den Nachlass",
        ),
        item(
          "2325",
          "Pflichtteil wegen Schenkung ergänzen",
          "§ 2325 BGB",
          "Pflichtteilsergänzung gegen den Erben",
        ),
        item(
          "2329",
          "Pflichtteilsergänzung vom Beschenkten verlangen",
          "§ 2329 BGB",
          "Ergänzung durch den Beschenkten",
        ),
        item(
          "2362",
          "Unrichtigen Erbschein an das Nachlassgericht herausgeben",
          "§ 2362 Abs. 1 BGB",
          "Herausgabe eines unrichtigen Erbscheins",
        ),
      ],
    },
  ];
})();
