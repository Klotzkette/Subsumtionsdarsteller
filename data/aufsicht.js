// Die Auswahl unter „branches“ bestimmt den zu prüfenden gesetzlichen Fall.
(() => {
  "use strict";
  const catalog = window.KLICK_PFADE ||= {};
  function c(label, question, ref) {
    return ref ? {label, question, ref} : {label, question};
  }
  function branch(label, ...checks) { return {label, checks}; }
  function choose(label, question, ...branches) { return {label, question, branches}; }
  function add(law, id, title, obersatz, conclusion, ...checks) {
    const provisions = catalog[law] ||= {};
    (provisions[id] ||= []).push({title, obersatz, conclusion, checks});
  }

  function businessScale() {
    return choose("Gewerbsmäßigkeit oder Umfang", "Auf welcher Grundlage erreicht die Tätigkeit die gesetzliche Schwelle?",
      branch("Gewerbsmäßigkeit", c("Dauer und Gewinnerzielung", "Ist die Tätigkeit auf eine gewisse Dauer und auf Gewinnerzielung angelegt?")),
      branch("Kaufmännische Einrichtung erforderlich", c("Organisationsbedarf", "Erfordert der tatsächliche oder beabsichtigte Geschäftsumfang objektiv einen kaufmännisch eingerichteten Betrieb? Welche Umsätze, Kundenzahlen oder Abläufe belegen das?")));
  }
  function regulatoryDecision() {
    return c("Ermessen und Verhältnismäßigkeit", "Tragen die Umstände die konkrete Auswahl von Adressat, Mittel, Umfang und Zeitpunkt unter Berücksichtigung milderer wirksamer Mittel?");
  }

  add("KWG", "1", "Einlagengeschäft · Abs. 1 Satz 2 Nr. 1", "Die Geldannahme könnte den Tatbestand des Einlagengeschäfts erfüllen.", "Die Geldannahme ist als Einlagengeschäft einzuordnen. Die Erlaubnispflicht richtet sich nach § 32 KWG.",
    c("Fremde Gelder", "Nimmt das Unternehmen Gelder an, über die es wirtschaftlich verfügen kann und die ihm von anderen überlassen werden?"),
    choose("Grund der Rückzahlung", "Wie ist die Geldannahme nach den Vereinbarungen und den tatsächlichen Abläufen einzuordnen?",
      branch("Einlagen", c("Annahme als Einlage", "Werden die Gelder nach der wirtschaftlichen Funktion als Einlagen des Publikums entgegengenommen?")),
      branch("Andere Publikumsgelder", c("Publikum", "Stammen die Gelder vom Publikum?"), c("Unbedingter Anspruch", "Besteht ein unbedingt rückzahlbarer Geldanspruch gegen das Unternehmen?"))),
    c("Keine privilegierte Verbriefung", "Fehlt eine Verbriefung des Rückzahlungsanspruchs in Inhaber- oder Orderschuldverschreibungen?"));
  add("KWG", "1", "Kreditgeschäft · Abs. 1 Satz 2 Nr. 2", "Die Finanzierung könnte ein Kreditgeschäft nach § 1 Abs. 1 Satz 2 Nr. 2 KWG sein.", "Die ausgewählte Finanzierungsform erfüllt den Tatbestand des Kreditgeschäfts.",
    choose("Art des Kredits", "In welcher Form gewährt das Unternehmen Kredit?",
      branch("Gelddarlehen", c("Geld wird überlassen", "Ist eine Geldsumme als Darlehen für Rechnung des Darlehensgebers zur Verfügung zu stellen?"), c("Rückzahlung", "Ist der Darlehensnehmer zur Rückzahlung des überlassenen Betrags verpflichtet?", "BGB:488")),
      branch("Akzeptkredit", c("Wechsel akzeptiert", "Akzeptiert der Kreditgeber einen für Rechnung des Kunden auf ihn gezogenen Wechsel und stellt ihm damit Kredit zur Verfügung?"))));
  add("KWG", "1", "Factoring · Abs. 1a Satz 2 Nr. 9", "Der Erwerb von Forderungen könnte die Finanzdienstleistung Factoring darstellen.", "Die Forderungsankäufe erfüllen den Factoringtatbestand unabhängig vom vereinbarten Rückgriff.",
    c("Rahmenvertrag", "Gibt es eine Rahmenvereinbarung über die Übertragung von Forderungen an den Anbieter?"),
    c("Laufender Ankauf", "Werden Forderungen auf dieser Grundlage fortlaufend gegen Zahlung eines Kaufpreises erworben?"));
  add("KWG", "2", "Bankgeschäfte ausschließlich im Konzern", "Das Unternehmen könnte unter die Ausnahme des § 2 Abs. 1 Nr. 7 KWG fallen.", "Für die geprüften Bankgeschäfte greift die konzernbezogene Ausnahme im Umfang des § 2 Abs. 1 KWG.",
    c("Bankgeschäfte", "Welche Geschäfte aus § 1 Abs. 1 Satz 2 KWG betreibt das Unternehmen tatsächlich?", "KWG:1"),
    c("Konzernbeziehung", "Ist jede Gegenpartei der Bankgeschäfte Mutter-, Tochter- oder Schwesterunternehmen des Betreibers?"),
    c("Ausschließlichkeit", "Werden solche Bankgeschäfte ausschließlich mit diesen Unternehmen betrieben?"),
    c("Gesetzlicher Vorbehalt", "Bleibt die Ausnahme auch unter den Vorbehalten des § 2 Abs. 2 und 3 anwendbar?"));
  add("KWG", "4", "Entscheidung im Zweifelsfall", "Die BaFin könnte im Zweifelsfall feststellen, dass ein Unternehmen den Vorschriften des KWG unterliegt.", "Die BaFin entscheidet im geprüften Zweifelsfall über die Unterstellung. Ihre Entscheidung bindet die Verwaltungsbehörden.",
    c("Konkretes Unternehmen", "Sind Unternehmen und Geschäftstätigkeit so bestimmt, dass die Aufsichtsfrage dazu geklärt werden kann?"),
    c("Gesetzliche Statusfrage", "Bestehen Zweifel, ob das Unternehmen den Vorschriften des KWG unterliegt?"));
  add("KWG", "25b", "Register für Auslagerungen", "Das Institut könnte verpflichtet sein, den Vorgang in sein Auslagerungsregister aufzunehmen.", "Die betreffende Auslagerung ist im Auslagerungsregister des Instituts zu erfassen.",
    c("Institut", "Unterliegt das Unternehmen den organisatorischen Anforderungen des § 25b KWG?", "KWG:1"),
    c("Auslagerung", "Erbringt ein anderes Unternehmen eine dem Institut zuzurechnende Aktivität oder einen Prozess im Rahmen einer Auslagerung?"),
    choose("Wesentlichkeit", "Welche Kategorie erfasst das Register hier?", branch("Wesentliche Auslagerung", c("Wesentlichkeit", "Ist die ausgelagerte Aktivität für das Institut wesentlich?")), branch("Nicht wesentliche Auslagerung", c("Sonstige Auslagerung", "Bleibt die ausgelagerte Aktivität unter der Wesentlichkeitsschwelle?"))));
  add("KWG", "32", "Erlaubnispflicht für die geplante Tätigkeit", "Der Betreiber könnte vor Aufnahme der Tätigkeit einer Erlaubnis nach § 32 Abs. 1 Satz 1 KWG bedürfen.", "Für das eingeordnete Geschäft ist vor Aufnahme eine deckende schriftliche oder elektronische Erlaubnis der zuständigen Aufsichtsbehörde erforderlich.",
    choose("Gegenstand", "Welcher gesetzliche Geschäftstatbestand wird verwirklicht?",
      branch("Bankgeschäft", c("Bankgeschäft bestimmt", "Welcher Tatbestand des § 1 Abs. 1 Satz 2 trifft auf die tatsächlichen Vertrags- und Geldflüsse zu?", "KWG:1")),
      branch("Finanzdienstleistung", c("Dienst für andere", "Welche Leistung für andere fällt unter § 1 Abs. 1a KWG?", "KWG:1"))),
    c("Inlandsbezug", "Soll das konkrete Geschäft im Inland betrieben oder die Dienstleistung hier erbracht werden?"),
    businessScale(),
    c("Anwendungsbereich", "Bleibt die Tätigkeit nach Prüfung insbesondere der Bereichsausnahmen, einer wirksamen Freistellung und anwendbarer grenzüberschreitender Berechtigungen dem deutschen Erlaubnisvorbehalt unterworfen?", "KWG:2"),
    c("Verhältnis zum WpIG", "Bleibt der KWG-Vorbehalt unter § 32 Abs. 1 Satz 2 ff. anwendbar, insbesondere nach Prüfung der Reichweite einer WpIG-Erlaubnis und der dort vorausgesetzten Größenmerkmale?", "WpIG:15"));
  add("KWG", "33", "Versagung wegen fehlender Mittel", "Die Erlaubnis könnte nach § 33 Abs. 1 Satz 1 Nr. 1 KWG wegen unzureichender Mittel zu versagen sein.", "Der konkrete Kapital- oder Mittelfehlbetrag begründet einen gesetzlichen Versagungsgrund.",
    c("Erlaubnisverfahren", "Liegt ein Antrag für eine nach KWG zu erlaubende Tätigkeit vor?", "KWG:32"),
    c("Maßgeblicher Bedarf", "Welche Mittel einschließlich des Anfangskapitals verlangt der geltende Tatbestand für das konkrete Institut und seine Geschäfte?"),
    c("Unterdeckung", "Bleiben die im Inland tatsächlich verfügbaren und nach den gesetzlichen Regeln anrechenbaren Mittel hinter diesem Bedarf zurück?"));
  add("KWG", "35", "Erlöschen wegen Nichtgebrauchs", "Die Erlaubnis könnte nach § 35 Abs. 1 Satz 1 KWG durch Nichtgebrauch erloschen sein.", "Die Erlaubnis ist mit Ablauf der gesetzlichen Jahresfrist erloschen.",
    c("Erlaubnis erteilt", "Ab welchem Zeitpunkt bestand die Erlaubnis zum geprüften Geschäft?", "KWG:32"),
    c("Jahresfrist", "Ist seit Erteilung ein vollständiges Jahr abgelaufen?"),
    c("Kein Gebrauch", "Unterblieb innerhalb dieses Jahres die tatsächliche Aufnahme des von der Erlaubnis gedeckten Geschäfts?"));
  add("KWG", "37", "Einstellungs- oder Abwicklungsanordnung · Abs. 1 Nr. 1", "Die BaFin könnte gegen unerlaubte Bankgeschäfte oder Finanzdienstleistungen einschreiten.", "Die BaFin kann die sofortige Einstellung des Geschäftsbetriebs oder die unverzügliche Abwicklung der betroffenen Geschäfte anordnen.",
    c("Geschäft wird betrieben", "Werden Bankgeschäfte tatsächlich betrieben oder Finanzdienstleistungen tatsächlich erbracht?", "KWG:1"),
    choose("Fehlende Erlaubnis", "Welche für genau dieses Geschäft erforderliche Erlaubnis fehlt?",
      branch("KWG-Erlaubnis", c("Erlaubnispflicht und Lücke", "Ist das Geschäft nach § 32 KWG erlaubnispflichtig und fehlt eine gültige, in ihrem Umfang ausreichende Erlaubnis?", "KWG:32")),
      branch("WpIG-Erlaubnis", c("Erlaubnispflicht und Lücke", "Ist die Erlaubnis nach § 15 WpIG für dieses tatsächlich betriebene Geschäft erforderlich und nicht vorhanden?", "WpIG:15"))),
    c("Gesetzlicher Adressat", "Trifft die Anordnung den Betreiber, ein Mitglied seiner Organe oder ein in Anbahnung, Abschluss oder Abwicklung einbezogenes Unternehmen?"),
    regulatoryDecision());
  add("KWG", "44c", "Auskunft bei Verdacht auf unerlaubte Geschäfte", "Eine Person oder ein Unternehmen könnte nach § 44c Abs. 1 KWG zur Auskunft und Vorlage von Geschäftsunterlagen verpflichtet sein.", "Dem konkreten Auskunfts- oder Vorlageverlangen ist im geprüften Umfang nachzukommen.",
    c("Tatsachengrundlage", "Rechtfertigen konkrete Tatsachen die Annahme eines in Absatz 1 genannten unerlaubten oder verbotenen Geschäfts, oder steht es bereits fest?", "KWG:37"),
    c("Auskunftspflichtiger", "Gehört der Adressat zum erfassten Unternehmen, zu seinen gegenwärtigen oder früheren Organmitgliedern oder Beschäftigten oder zu den in die Abwicklung einbezogenen Unternehmen?"),
    c("Behördliches Verlangen", "Verlangt die BaFin oder Deutsche Bundesbank im Rahmen dieser Aufgabe Auskunft über Geschäftsangelegenheiten oder die Vorlage entsprechender Unterlagen?"),
    c("Umfang und Verweigerungsrechte", "Bleibt das konkrete Verlangen verhältnismäßig und bei Auskünften innerhalb der Grenzen des persönlichen Auskunftsverweigerungsrechts?"));
  add("KWG", "45b", "Maßnahme bei Organisationsmängeln", "Die Aufsichtsbehörde könnte wegen organisatorischer Mängel eine Anordnung gegenüber dem Institut treffen.", "Die festgestellten Mängel tragen die ausgewählte aufsichtsrechtliche Maßnahme nach § 45b Abs. 1 KWG.",
    c("Mangelhafte Organisation", "Welcher festgestellte Mangel verletzt die Anforderungen an die ordnungsgemäße Geschäftsorganisation?", "KWG:25a"),
    choose("Gegenstand der Anordnung", "Welche der ausdrücklich genannten Maßnahmen ist einschlägig?",
      branch("Geschäftsrisiken reduzieren", c("Bestimmte Risikoquelle", "Setzt die verlangte Risikoreduzierung bei konkreten Geschäften, Produkten, Systemen oder Auslagerungen an?")),
      branch("Weitere Zweigstellen", c("Zustimmungsvorbehalt", "Sollen weitere Zweigstellen nur mit behördlicher Zustimmung errichtet werden dürfen?")),
      branch("Geschäftsarten beschränken", c("Abgrenzbarer Geschäftsbereich", "Soll das Institut bestimmte Geschäftsarten unterlassen oder nur in beschränktem Umfang betreiben?"))),
    regulatoryDecision());

  add("ZAG", "1", "Finanztransfergeschäft", "Die Dienstleistung könnte ein Finanztransfergeschäft nach § 1 Abs. 1 Satz 2 Nr. 6 ZAG sein.", "Die Dienstleistung erfüllt den Tatbestand des Finanztransfergeschäfts.",
    c("Ohne Zahlungskonto", "Erfolgt der Dienst ohne Einrichtung eines Zahlungskontos auf den Namen des Zahlers oder des Empfängers?"),
    choose("Geldfluss", "Welche Rolle übernimmt der Dienstleister?",
      branch("Weiterleitung für den Zahler", c("Entgegennahme", "Nimmt er einen Geldbetrag des Zahlers entgegen?"), c("Übermittlungszweck", "Geschieht dies nur, um einen entsprechenden Betrag an den Empfänger oder dessen Zahlungsdienstleister zu übermitteln?")),
      branch("Entgegennahme für den Empfänger", c("Empfängerseite", "Nimmt er den Geldbetrag im Namen des Zahlungsempfängers entgegen?"), c("Bereitstellung", "Macht er ihn diesem verfügbar?"))),
    c("Keine Bereichsausnahme", "Bleibt die Tätigkeit nach Prüfung der einschlägigen Bereichsausnahmen ein Zahlungsdienst?", "ZAG:2"));
  add("ZAG", "1", "E-Geld · Abs. 2", "Der ausgegebene Wert könnte E-Geld im Sinne des § 1 Abs. 2 ZAG sein.", "Der geprüfte Wert ist E-Geld. Seine Ausgabe ist E-Geld-Geschäft.",
    c("Elektronischer Geldwert", "Ist ein monetärer Wert elektronisch oder magnetisch als Forderung gegen den Emittenten gespeichert?"),
    c("Ausgabe gegen Zahlung", "Wird der Wert gegen Zahlung eines Geldbetrags ausgegeben?"),
    c("Zahlungszweck", "Dient er der Durchführung von Zahlungsvorgängen?", "BGB:675f"),
    c("Akzeptanz durch Dritte", "Akzeptiert mindestens eine andere natürliche oder juristische Person als der Emittent den Wert?"),
    c("Keine Instrumentenausnahme", "Bleibt der Wert außerhalb der Ausnahmen für Instrumente nach § 2 Abs. 1 Nr. 10 und Zahlungen nach Nr. 11?", "ZAG:2"));
  add("ZAG", "2", "Technischer Dienstleister · Nr. 9", "Die technische Unterstützung könnte nach § 2 Abs. 1 Nr. 9 ZAG vom Begriff des Zahlungsdienstes ausgenommen sein.", "Der konkrete technische Beitrag gilt nach dieser Vorschrift nicht als eigener Zahlungsdienst.",
    c("Technische Unterstützung", "Trägt der Dienstleister technisch zur Abwicklung der Zahlungsdienste eines anderen bei?"),
    c("Kein Besitz an Geldern", "Bleiben die zu übertragenden Gelder während der gesamten Abwicklung außerhalb seines Besitzes?"),
    c("Art des Dienstes", "Hält sich das Angebot außerhalb der Zahlungsauslöse- und Kontoinformationsdienste?", "ZAG:1"));
  add("ZAG", "2", "Begrenzte Zahlungsinstrumente · Nr. 10", "Der Einsatz des Instruments könnte nach § 2 Abs. 1 Nr. 10 ZAG ausgenommen sein.", "Der geprüfte Dienst fällt unter die gewählte Ausnahme für begrenzte Zahlungsinstrumente.",
    choose("Einsatz des Instruments", "Wie ist der vertraglich und tatsächlich mögliche Einsatz begrenzt?",
      branch("Geschäftsräume des Emittenten", c("Räumliche Beschränkung", "Kann das Instrument nur in den Geschäftsräumen des Emittenten für Waren oder Dienstleistungen eingesetzt werden?")),
      branch("Begrenztes Netz", c("Netz von Akzeptanzstellen", "Ist das Akzeptanznetz nach Zusammensetzung und Ausdehnung tatsächlich begrenzt?"), c("Geschäftsvereinbarung", "Beruht die Akzeptanz auf einer Geschäftsvereinbarung mit einem professionellen Emittenten?")),
      branch("Sehr begrenztes Sortiment", c("Produkte", "Beschränkt sich der Erwerb auf ein sehr begrenztes Waren- oder Dienstleistungsspektrum?")),
      branch("Sozialer oder steuerlicher Zweck", c("Einsatz im Inland", "Ist die Nutzung auf das Inland beschränkt?"), c("Öffentlich geregelter Zweck", "Erfolgt die Bereitstellung auf Ersuchen eines Unternehmens oder einer öffentlichen Stelle für einen bestimmten sozialen oder steuerlichen Zweck nach öffentlich-rechtlichen Bestimmungen?"), c("Anbieter und Waren", "Ist sie auf die darin bestimmten Angebote und Anbieter mit gewerblicher Emittentenvereinbarung begrenzt?"))));
  add("ZAG", "2", "Anzeige bei Überschreiten von einer Million Euro", "Der Anbieter könnte seine begrenzten Zahlungsdienste nach § 2 Abs. 2 ZAG der BaFin anzeigen müssen.", "Die Tätigkeit ist unter Beschreibung des Angebots und Angabe der beanspruchten Ausnahme anzuzeigen.",
    c("Begrenztes Netz oder Sortiment", "Übt das Unternehmen eine Tätigkeit nach Absatz 1 Nr. 10 Buchstabe a oder b aus?"),
    c("Umsatzschwelle", "Übersteigt der Gesamtwert der Zahlungsvorgänge der vorangegangenen zwölf Monate eine Million Euro?"));
  add("ZAG", "10", "Erlaubnis für Zahlungsdienste", "Für das geplante Angebot könnte eine Erlaubnis als Zahlungsinstitut nach § 10 Abs. 1 ZAG erforderlich sein.", "Vor Aufnahme der festgestellten Tätigkeit bedarf es einer deckenden schriftlichen oder elektronischen Erlaubnis der BaFin.",
    c("Zahlungsdienst", "Welcher Zahlungsdienst nach § 1 Abs. 1 Satz 2 soll für Nutzer erbracht werden?", "ZAG:1"),
    c("Inland", "Soll der Dienst im Inland erbracht werden?"),
    businessScale(),
    c("Anbieterstatus", "Ist der Anbieter weder Zahlungsdienstleister nach § 1 Abs. 1 Satz 1 Nr. 2 bis 5 noch aufgrund einer einschlägigen EWR-Berechtigung zum Geschäft befugt?"),
    c("Keine Ausnahme", "Bleibt die konkrete Tätigkeit nach § 2 erlaubnisrelevant?", "ZAG:2"),
    c("Mehr als Kontoinformation", "Soll mindestens ein anderer Zahlungsdienst als ein reiner Kontoinformationsdienst erbracht werden?", "ZAG:34"));
  add("ZAG", "11", "Erlaubnis für das E-Geld-Geschäft", "Die beabsichtigte Ausgabe von E-Geld könnte nach § 11 Abs. 1 ZAG erlaubnispflichtig sein.", "Vor Aufnahme ist eine das E-Geld-Geschäft deckende schriftliche oder elektronische Erlaubnis der BaFin erforderlich.",
    c("Ausgabe von E-Geld", "Gibt der Anbieter selbst einen Wert aus, der die Merkmale von E-Geld erfüllt?", "ZAG:1"),
    c("Inland", "Soll das E-Geld-Geschäft im Inland betrieben werden?"),
    c("Emittentenstellung", "Fällt der Anbieter außerhalb der anderweitig legitimierten Emittenten nach § 1 Abs. 2 Satz 1 Nr. 2 bis 4 und fehlt eine einschlägige EWR-Berechtigung?", "ZAG:39"));
  add("ZAG", "12", "Versagung wegen fehlenden Anfangskapitals", "Die Zulassung könnte wegen fehlenden Anfangskapitals nach § 12 Nr. 3 ZAG zu versagen sein.", "Der nach dem ausgewählten Geschäftsmodell festgestellte Kapitalfehlbetrag ist ein Versagungsgrund.",
    choose("Geschäftsmodell", "Welches Geschäftsmodell bestimmt im vorliegenden Fall die gesetzliche Mindestschwelle?",
      branch("Nur Finanztransfer", c("20.000 Euro", "Fehlen im Inland anrechenbare Mittel bis zur Mindesthöhe von 20.000 Euro für das reine Finanztransfergeschäft?")),
      branch("Nur Zahlungsauslösung", c("50.000 Euro", "Unterschreiten die anrechenbaren Mittel für reine Zahlungsauslösedienste 50.000 Euro?")),
      branch("Zahlungsdienste Nr. 1–5", c("125.000 Euro", "Unterschreiten die Mittel für einen angebotenen Dienst nach § 1 Abs. 1 Satz 2 Nr. 1 bis 5 den Gegenwert von 125.000 Euro?")),
      branch("E-Geld-Institut", c("350.000 Euro oder höher", "Unterschreitet das Kapital 350.000 Euro oder bei zusätzlicher KWG- oder WpIG-Institutsstellung den jeweils höheren maßgeblichen Betrag?"))));
  add("ZAG", "17", "Kundengelder sichern", "Das Institut könnte die für Zahlungsvorgänge oder die Ausgabe von E-Geld entgegengenommenen Gelder ausreichend gesichert haben.", "Für die geprüften Beträge ist die gewählte gesetzliche Sicherungsmethode erfüllt.",
    c("Kundengelder erfasst", "Hat das Institut als Anbieter der Zahlungsdienste Nr. 1–6 oder des E-Geld-Geschäfts die betreffenden Gelder für Zahlungsvorgänge oder zur Ausgabe von E-Geld erhalten?"),
    choose("Sicherungsmethode", "Auf welchem Weg werden diese Kundengelder gesichert?",
      branch("Trennung und Hinterlegung oder Anlage", c("Getrennte Gelder", "Sind die Beträge jederzeit von Fremdmitteln anderer Personen als der begünstigten Kunden getrennt?"), c("Frist und Verwahrung", "Werden bis Ende des folgenden Geschäftstags noch gehaltene, nicht weitergeleitete Gelder auf einem gesetzlich vorgesehenen gesonderten Konto hinterlegt oder nach Abstimmung mit der BaFin zulässig angelegt?")),
      branch("Versicherung oder Garantie", c("Externer Sicherungsgeber", "Ist der Versicherer oder das Kreditinstitut im Geltungsbereich geschäftsberechtigt und gruppenfremd?"), c("Deckung bei Zahlungsunfähigkeit", "Deckt die Absicherung den gesamten sonst zu trennenden Betrag und ist er im Insolvenzfall auszuzahlen?"))),
    c("Vorgaben beachtet", "Stimmt die Methode mit einer etwaigen Vorgabe der BaFin und der erforderlichen Zuordnung von Mischbeträgen nach Abs. 2 überein?"));
  add("ZAG", "33", "Rücktausch von E-Geld zum Nennwert", "Der Inhaber könnte vom Emittenten Rücktausch seines E-Geldes in gesetzliche Zahlungsmittel verlangen.", "Der Emittent schuldet den Rücktausch im geprüften Umfang zum Nennwert.",
    c("E-Geld-Inhaber", "Ist der Antragsteller Inhaber eines gegenüber dem in Anspruch genommenen Emittenten bestehenden E-Geld-Wertes?", "ZAG:1"),
    c("Rücktausch verlangt", "Hat er gegenüber dem Emittenten den Rücktausch verlangt?"),
    c("Betrag und Zeitpunkt", "Entspricht der verlangte Umfang den Regeln für Teil- oder Gesamtrücktausch im betreffenden Zeitpunkt sowie einer gegebenenfalls nach Abs. 5 zulässigen Vereinbarung?"));
  add("ZAG", "34", "Registrierung für Kontoinformation", "Für das Vorhaben könnte eine Registrierung als Kontoinformationsdienstleister erforderlich sein.", "Für den ausschließlich angebotenen Kontoinformationsdienst ist die schriftliche oder elektronische Registrierung erforderlich.",
    c("Kontoinformationsdienst", "Werden online konsolidierte Informationen über ein oder mehrere bei einem oder mehreren anderen Zahlungsdienstleistern geführte Zahlungskonten bereitgestellt?", "ZAG:1"),
    c("Alleiniger Zahlungsdienst", "Beschränkt sich das angebotene Zahlungsdienstgeschäft vollständig auf Kontoinformationsdienste?"),
    c("Inland und Anbieterstatus", "Soll der Dienst im Inland durch einen Anbieter erbracht werden, der dafür keine anderweitige Berechtigung besitzt?"),
    businessScale());
  add("ZAG", "7", "Einstellen oder Abwickeln unerlaubter Geschäfte", "Die BaFin könnte die sofortige Einstellung oder unverzügliche Abwicklung des unerlaubten Betriebs anordnen.", "Die BaFin kann im geprüften Umfang gegen den unerlaubten Betrieb vorgehen.",
    choose("Unerlaubt betriebene Tätigkeit", "Welche tatsächlich ausgeübte Tätigkeit ist nicht von der erforderlichen Zulassung gedeckt?",
      branch("Zahlungsdienste", c("Erlaubnis fehlt", "Werden erlaubnispflichtige Zahlungsdienste ohne eine deckende Erlaubnis erbracht?", "ZAG:10")),
      branch("Kontoinformationsdienst", c("Registrierung fehlt", "Wird ein registrierungspflichtiger Kontoinformationsdienst ohne die erforderliche Registrierung erbracht?", "ZAG:34")),
      branch("E-Geld-Geschäft", c("E-Geld-Erlaubnis fehlt", "Wird das E-Geld-Geschäft ohne die erforderliche Erlaubnis betrieben?", "ZAG:11"))),
    c("Zulässiger Adressat", "Trifft die Maßnahme den Betreiber, ein einbezogenes Unternehmen oder einen der jeweils vom Gesetz erfassten Gesellschafter oder Organangehörigen?"),
    regulatoryDecision());
  add("ZAG", "8", "Auskunftsverlangen · Abs. 1", "Die BaFin oder die Deutsche Bundesbank könnte Auskunft und Vorlage von Unterlagen über mutmaßlich unerlaubte Tätigkeiten verlangen.", "Das Verlangen löst im geprüften Umfang die gesetzliche Auskunfts- und Vorlagepflicht aus.",
    c("Tatsachen oder Feststellung", "Gibt es konkrete Tatsachen oder eine Feststellung, dass unerlaubte Geschäfte betrieben werden oder das Unternehmen in deren Anbahnung, Abschluss oder Abwicklung einbezogen ist oder war?", "ZAG:7"),
    c("Erfasster Adressat", "Trifft das Verlangen das Unternehmen oder ein gesetzlich erfasstes gegenwärtiges oder früheres Organmitglied, einen Gesellschafter oder Beschäftigten?"),
    c("Geschäftsbezogenes Verlangen", "Bezieht sich das verhältnismäßige behördliche Verlangen auf entsprechende Geschäftsangelegenheiten oder Unterlagen?"),
    c("Verweigerungsrecht", "Besteht für die konkret verlangte Antwort kein persönliches Auskunftsverweigerungsrecht nach Absatz 5?"));
  add("WpIG", "2", "Individuelle Anlageberatung", "Die Empfehlung könnte Anlageberatung im Sinne von § 2 Abs. 2 Satz 1 Nr. 4 WpIG sein.", "Die geprüfte Empfehlung ist als Anlageberatung einzuordnen.",
    c("Bestimmtes Finanzinstrument", "Auf welches Geschäft mit welchem konkret bestimmten Finanzinstrument bezieht sich die Empfehlung?"),
    c("Persönliche Empfehlung", "Welche Empfehlung im Sinne des Art. 9 der Delegierten Verordnung (EU) 2017/565 ging an einen Kunden oder seinen Vertreter?"),
    choose("Individualisierung", "Woraus folgt der persönliche Bezug?",
      branch("Persönliche Umstände geprüft", c("Kundendaten berücksichtigt", "Welche persönlichen Umstände des Anlegers wurden geprüft und der Empfehlung zugrunde gelegt?")),
      branch("Als geeignet dargestellt", c("Eignung für diesen Anleger", "Durch welche Äußerung oder welchen Kontext wurde gerade diesem Anleger die Anlage als für ihn geeignet vorgestellt?"))),
    c("Persönliche Übermittlung", "Wurde die Empfehlung auch auf anderem Wege als ausschließlich über Informationsverbreitungskanäle oder für die Öffentlichkeit bekannt gegeben?"));
  add("WpIG", "3", "Vertraglich gebundener Vermittler", "Das Unternehmen könnte als vertraglich gebundener Vermittler nach § 3 Abs. 2 WpIG vom Institutsbegriff ausgenommen sein.", "Die erfasste Vermittlertätigkeit wird dem haftenden Wertpapierinstitut zugerechnet.",
    c("Inland und Geschäftskreis", "Hat das Unternehmen seinen Sitz im Inland, betreibt es keine Bankgeschäfte und beschränkt es seine Wertpapierdienstleistungen auf Anlagevermittlung, Anlageberatung oder Platzierungsgeschäft?", "WpIG:2"),
    c("Ausschließliche Haftungsübernahme", "Ist das Unternehmen ausschließlich für Rechnung und unter Haftung eines Wertpapierinstituts tätig, das im Inland sitzt oder hier nach § 73 Abs. 1 tätig ist?", "WpIG:73"),
    c("Vorherige Anzeige", "Wann hat das haftende Institut das Unternehmen der Bundesanstalt vor Tätigkeitsaufnahme angezeigt?"));
  add("WpIG", "5", "Aufsichtsanordnung gegen ein Institut", "Die Bundesanstalt könnte eine Anordnung nach § 5 Abs. 2 Satz 1 WpIG gegen ein Wertpapierinstitut treffen.", "Die materiellen Voraussetzungen der geprüften Ermessensanordnung liegen vor.",
    c("Aufsicht und Adressat", "Welche Aufsichtsaufgabe der Bundesanstalt und welche Tätigkeit des betroffenen Wertpapierinstituts erfasst die Anordnung?"),
    choose("Aufsichtsanlass", "Welcher konkrete Anlass erfordert ein Einschreiten?",
      branch("Aufsichtsverstoß", c("Betroffene Vorschrift", "Welcher Verstoß gegen eine erfasste Aufsichtsvorschrift droht oder besteht bereits?")),
      branch("Missstand", c("Konkrete Gefährdung", "Welche Tatsachen belegen einen erfassten Missstand, etwa eine Gefährdung anvertrauter Vermögenswerte?"))),
    c("Mittelwahl und Ermessen", "Warum ist die Maßnahme zur Verhinderung oder Beseitigung des Anlasses geeignet, erforderlich und angemessen? Welche Erwägungen tragen Adressaten- und Mittelwahl?"));
  add("WpIG", "15", "Erlaubnispflicht für Wertpapierdienstleistungen", "Für die beabsichtigte inländische Wertpapierdienstleistung könnte eine schriftliche Erlaubnis der Bundesanstalt nach § 15 Abs. 1 WpIG erforderlich sein.", "Das Unternehmen benötigt für die geprüfte Dienstleistung grundsätzlich die schriftliche Erlaubnis der Bundesanstalt.",
    c("Inlandsbezug", "Welche Dienstleistung soll das Unternehmen im Inland erbringen?"),
    c("Wertpapierdienstleistung", "Welcher Tatbestand des § 2 Abs. 2 Satz 1 Nr. 1 bis 10 ist durch die geplanten Geschäfte erfüllt?", "WpIG:2"),
    choose("Betriebsweise", "Wie ist die Geschäftstätigkeit organisiert?",
      branch("Gewerbsmäßig", c("Geschäftsplan", "Welche Umstände tragen die auf Dauer und Ertrag angelegte Tätigkeit?")),
      branch("Kaufmännischer Umfang", c("Geschäftsumfang", "Warum erfordert der Umfang dieser Geschäfte einen in kaufmännischer Weise eingerichteten Geschäftsbetrieb?"))),
    c("Aufsichtsregime", "Bleibt das Geschäft unter oder auf der einschlägigen Schwelle des § 32 Abs. 1 Satz 2 KWG und bedarf es nach Berücksichtigung von Ausnahmen sowie anwendbaren grenzüberschreitenden Berechtigungen einer eigenen inländischen Erlaubnis?", "WpIG:3"));
  add("WpIG", "17", "Anfangskapital bei beschränkter Erlaubnis", "Für das Institut könnte das Anfangskapital nach § 17 Abs. 1 Nr. 2 WpIG mindestens 75.000 Euro betragen.", "Für die geprüfte Erlaubnis gilt die Kapitalstufe von 75.000 Euro. Der dargelegte anrechenbare Betrag deckt sie.",
    c("Erlaubnisumfang", "Beschränkt sich die beantragte Erlaubnis auf Anlage- oder Abschlussvermittlung, Finanzportfolioverwaltung, Anlageberatung oder Platzierungsgeschäft ohne Tätigkeit einer höheren Kapitalstufe?", "WpIG:15"),
    c("Keine Verfügung über Kundenwerte", "Schließt eine ausdrückliche Beschränkung der Erlaubnis Eigentum oder Besitz an Kundengeldern oder Kundenwertpapieren im Zusammenhang mit diesen Dienstleistungen aus?"),
    c("Anrechenbares Kapital", "Sind mindestens 75.000 Euro durch die nach Abs. 2 anrechenbaren Eigenmittelbestandteile gedeckt, gegebenenfalls nach den Abzügen des Abs. 3?"));
  add("WpIG", "18", "Versagung wegen fehlender Mittel", "Die Wertpapierinstitutserlaubnis könnte wegen fehlender Mittel nach § 18 Abs. 1 Nr. 1 WpIG zwingend zu versagen sein.", "Der geprüfte Mittelmangel begründet die Versagung nach § 18 Abs. 1 Nr. 1 WpIG.",
    c("Kapital- und Mittelbedarf", "Welche Mittel erfordert der beantragte Geschäftsbetrieb einschließlich des nach § 17 maßgeblichen Anfangskapitals?", "WpIG:17"),
    c("Unterdeckung", "Welcher erforderliche Betrag steht dem Unternehmen im maßgeblichen Entscheidungszeitpunkt nachweislich nicht zur Verfügung?"));
  add("WpIG", "19", "Gesetzliches Erlöschen der Erlaubnis", "Die bestehende Erlaubnis könnte nach § 19 Abs. 1 WpIG kraft Gesetzes erloschen sein.", "Mit Eintritt des geprüften Tatbestands ist die Erlaubnis erloschen.",
    c("Bestehende WpIG-Erlaubnis", "Welche Erlaubnis hatte das Unternehmen und wann wurde sie erteilt?", "WpIG:15"),
    choose("Erlöschenstatbestand", "Was ist nach Erteilung der Erlaubnis geschehen?",
      branch("Jahr ohne Gebrauch", c("Keine Nutzung im ersten Jahr", "Verstrich ein Jahr seit Erteilung, ohne dass von der konkreten Erlaubnis Gebrauch gemacht wurde?")),
      branch("KWG-Erlaubnis", c("KWG-Erlaubnis erteilt", "Ist dem Institut eine Erlaubnis nach § 32 Abs. 1 Satz 1 KWG erteilt worden?")),
      branch("Umwandlung mit Wegzug", c("Juristische Person", "Ist das Institut als juristische Person verfasst?"), c("Auslandsverlegung", "Hat es seinen juristischen Sitz im Zuge einer Umwandlung nach § 305, § 320 oder § 333 UmwG ins Ausland verlegt?"))));
  add("WpIG", "20", "Persönliche Eignung der Geschäftsleitung", "Die vorgesehene Person könnte die persönlichen Anforderungen des § 20 Abs. 1 bis 3 WpIG an die Bestellung erfüllen.", "Die persönlichen Voraussetzungen des § 20 Abs. 1 bis 3 WpIG sind für die geprüfte Bestellung dargelegt.",
    c("Kleines oder mittleres Institut", "Unterfällt das Institut der für kleine und mittlere Wertpapierinstitute geltenden Regelung?", "WpIG:2"),
    c("Fachliche Eignung", "Welche Belege tragen theoretische und praktische Kenntnisse des konkreten Geschäfts und Leitungserfahrung? Welche dreijährige vergleichbare Leitungstätigkeit ist gegebenenfalls nachgewiesen?"),
    c("Zuverlässigkeit und Zeit", "Welche Tatsachen belegen persönliche Zuverlässigkeit und ausreichenden Zeitaufwand unter Berücksichtigung weiterer Mandate?"),
    c("Gesamtgremium", "Erreichen die Geschäftsleiter gemeinsam die Kenntnisse, Fähigkeiten und Erfahrungen, die zur Leitung und zum Verständnis der Geschäftstätigkeit erforderlich sind?"),
    c("Ämtertrennung", "Ist die Bestellung mit der Trennung von Geschäftsleitung und Aufsicht vereinbar, bei einer monistischen SE unter Berücksichtigung der Sonderregel?"));
  add("WpIG", "28", "Pflichten bei Einsatz eines Vermittlers", "Das Wertpapierinstitut könnte seine Pflichten aus § 28 Abs. 1 und 2 WpIG beim Einsatz eines vertraglich gebundenen Vermittlers erfüllt haben.", "Die geprüften Auswahl-, Sicherstellungs- und Nachweispflichten sind erfüllt.",
    c("Gebundener Vermittler", "Welchen vertraglich gebundenen Vermittler setzt das Institut ein?", "WpIG:3"),
    c("Auswahl und Tätigkeit", "Wie stellt das Institut Zuverlässigkeit und fachliche Eignung sowie die Einhaltung der gesetzlichen Vorgaben bei der Tätigkeit des Vermittlers sicher?"),
    c("Kundeninformation", "Wie stellt das Institut die Statusinformation vor Aufnahme der Kundenbeziehung und die unverzügliche Mitteilung einer Beendigung des Status sicher?"),
    c("Nachweise", "Welche Nachweise führt das Institut und verwahrt es diese bis zum Ablauf von fünf Jahren nach Ende des Vermittlerstatus?"));
  add("WpIG", "38", "Übergang vom mittleren zum kleinen Institut", "Die ausschließlich für mittlere Institute geltenden Anforderungen des Abschnitts könnten nach § 38 Abs. 2 WpIG entfallen sein.", "Die ausschließlich für mittlere Institute geltenden Anforderungen dieses Abschnitts finden auf das geprüfte Institut keine Anwendung mehr.",
    c("Bisherige Einstufung", "War das nun kleine Wertpapierinstitut zuvor als mittleres Wertpapierinstitut eingestuft?", "WpIG:2"),
    c("Sechs Monate", "Anhand welcher Kennzahlen sind die Bedingungen des Art. 12 Abs. 1 Verordnung (EU) 2019/2033 während sechs Monaten ununterbrochen erfüllt?"),
    c("Mitteilungen", "Wann wurden Bundesanstalt und Deutsche Bundesbank über die Änderung in Kenntnis gesetzt?"));
  add("WpIG", "39", "Risikotragfähigkeit und Liquidität", "Das Institut könnte seine Pflichten zur Sicherung der Risikotragfähigkeit und Liquidität nach § 39 WpIG erfüllen.", "Die geprüften Verfahren tragen die gesetzlich geforderte Sicherung der Risikotragfähigkeit und Liquidität.",
    choose("Anwendungsgrund", "Warum gelten die Anforderungen für dieses Institut?",
      branch("Mittleres Institut", c("Anwendbarkeit", "Ist das Institut als mittleres Wertpapierinstitut eingestuft und sind die Anforderungen nach den Übergangsregeln anwendbar?", "WpIG:38")),
      branch("Kleines Institut", c("Behördliches Verlangen", "Hat die Bundesanstalt vom kleinen Institut die Einhaltung in dem hier geprüften Umfang verlangt?"))),
    c("Risikodeckung", "Wie bestimmen vorsichtige Verfahren laufend die Risiken und das verfügbare Risikodeckungspotenzial?"),
    c("Zahlungsbereitschaft", "Welche Anlage- und Liquiditätsverfahren gewährleisten jederzeit ausreichende Zahlungsbereitschaft?"),
    c("Verhältnismäßigkeit und Prüfung", "Wie entsprechen Verfahren und Strategien der Art, dem Umfang und der Komplexität der Geschäfte und wie werden sie regelmäßig intern überprüft?"));
  add("WpIG", "40", "Vorkehrungen bei wesentlicher Auslagerung", "Das Institut könnte die Anforderungen an die geprüfte wesentliche Auslagerung nach § 40 Abs. 1 und 2 WpIG erfüllt haben.", "Die geprüften Vorkehrungen decken die Anforderungen an diese wesentliche Auslagerung.",
    c("Wesentliche Aufgabe", "Welche ausschlaggebende oder wichtige betriebliche Aufgabe im Sinne des Art. 30 Abs. 1 der Delegierten Verordnung (EU) 2017/565 wird ausgelagert?"),
    c("Steuerung und Kontrolle", "Wie bleiben ordnungsgemäße Dienstleistungen, Geschäftsorganisation und wirksames Risikomanagement gewahrt und wie werden übermäßige Zusatzrisiken vermieden?"),
    c("Vertrag und Register", "Sind die einschlägigen Vorgaben der Art. 30 bis 32 der Delegierten Verordnung (EU) 2017/565 gewahrt und ist die Auslagerung im Auslagerungsregister erfasst?"),
    c("Zustellungsbevollmächtigter", "Ist bei einem Auslagerungsunternehmen im Drittstaat die Benennung eines inländischen Zustellungsbevollmächtigten vertraglich sichergestellt oder fehlt der Drittstaatenbezug?"));
})();
