// Besondere Schuldverhältnisse. Varianten betreffen jeweils die bezeichnete Rechtsfolge.
(() => {
  "use strict";
  const rules = {};
  function node(label, question, ref) {
    return ref ? { label, question, ref } : { label, question };
  }
  function either(label, ...any) {
    return { label, question: "Welche der folgenden Alternativen greift im Fall?", any };
  }
  function rule(id, title, proposition, conclusion, ...checks) {
    (rules[id] ||= []).push({title, obersatz: "Zu prüfen ist, ob " + proposition + ".", conclusion, checks});
  }

  const sale = node("Wirksamer Kaufvertrag", "Was haben die Parteien über Kaufgegenstand und Kaufpreis vereinbart?", "433");
  const defect = either("Mangel des Kaufgegenstands",
    node("Sachmangel", "Welche Anforderung verfehlte die Sache im maßgebenden Zeitpunkt?", "434"),
    node("Rechtsmangel", "Welches Recht kann ein Dritter gegenüber dem Käufer geltend machen?", "435"));
  const warranty = node("Mängelrechte erhalten", "Welche Kenntnis, Vorbehalte oder Haftungsvereinbarungen sind erheblich? Welche Verbraucherschutzvorschriften greifen?", "442");
  rule("435", "Rechtsmangel der Kaufsache", "die Kaufsache mit einem Rechtsmangel belastet ist", "Ein Rechtsmangel der Kaufsache ist dargelegt.", sale,
    either("Rechtliche Belastung",
      node("Recht eines Dritten", "Welches vom Käufer nicht übernommene Recht kann ein Dritter in Bezug auf die Sache gegen ihn geltend machen?"),
      node("Unrichtiges Grundbuch", "Welches nicht bestehende Recht ist für das verkaufte Grundstück im Grundbuch eingetragen?")));
  rule("440", "Entbehrlichkeit der Frist zur Nacherfüllung", "Rücktritt oder Schadensersatz nach § 440 ohne weitere Fristsetzung in Betracht kommt", "Eine Fristsetzung ist nach dem geprüften Grund entbehrlich.", sale, defect,
    either("Besonderer Grund",
      node("Beide Arten verweigert", "Hat der Verkäufer beide Arten der Nacherfüllung nach § 439 Abs. 4 verweigert?", "439"),
      node("Nacherfüllung fehlgeschlagen", "Warum ist die zustehende Art der Nacherfüllung fehlgeschlagen? Bei Nachbesserung sind Art der Sache, des Mangels und weitere Umstände für die Regelvermutung nach dem zweiten Versuch zu prüfen."),
      node("Unzumutbarkeit", "Welche konkreten Umstände machen die zustehende Art der Nacherfüllung für den Käufer unzumutbar?")));
  rule("441", "Kaufpreis mindern", "der Käufer den Kaufpreis wirksam gemindert hat", "Der Kaufpreis ist im Verhältnis der Werte bei Vertragsschluss herabgesetzt.", sale, defect, warranty,
    node("Voraussetzungen des Rücktritts", "Sind die Rücktrittsvoraussetzungen einschließlich Fristsetzung oder Entbehrlichkeit erfüllt? Unerheblichkeit des Mangels steht der Minderung nicht entgegen.", "323"),
    node("Minderungserklärung", "Wann ist die Erklärung dem Verkäufer zugegangen? Bei Beteiligung mehrerer ist Abs. 2 zu prüfen."),
    node("Wertverhältnis", "Welchen Wert hätte die mangelfreie Sache im Verhältnis zu ihrem tatsächlichen Wert bei Vertragsschluss gehabt?"));
  rule("442", "Ausschluss bei Kenntnis des Mangels", "die Mängelrechte des Käufers wegen Kenntnis oder grob fahrlässiger Unkenntnis ausgeschlossen sind", "Der Ausschluss der Mängelrechte ist für den geprüften Mangel dargelegt.", sale,
    node("Regel anwendbar", "Ist § 442 anwendbar, insbesondere mit Blick auf § 475 Abs. 3 und auf eingetragene Rechte nach Abs. 2?", "475"),
    either("Kenntnisstand bei Vertragsschluss", node("Positive Kenntnis", "Woraus folgt die Kenntnis gerade dieses Mangels bei Vertragsschluss?"),
      node("Grob fahrlässige Unkenntnis", "Warum blieb dieser Mangel grob fahrlässig unbekannt, obwohl weder Arglist noch eine Beschaffenheitsgarantie vorliegt?")));
  rule("444", "Unwirksamkeit der Berufung auf einen Haftungsausschluss", "sich der Verkäufer wegen eines Mangels auf den vereinbarten Haftungsausschluss nicht berufen kann", "Der Haftungsausschluss greift für diesen Mangel nicht.", sale,
    node("Vereinbarung", "Welche Vereinbarung beschränkt die Käuferrechte für den konkreten Mangel?"),
    either("Schranke", node("Arglist", "Welche bekannte oder für möglich gehaltene Tatsache hat der Verkäufer trotz Aufklärungspflicht verschwiegen?"),
      node("Beschaffenheitsgarantie", "Welche Beschaffenheit hat der Verkäufer mit erkennbarem Einstandswillen garantiert?", "443")));
  rule("446", "Gefahrübergang", "der Käufer die Gefahr des zufälligen Untergangs oder der zufälligen Verschlechterung trägt", "Die Preisgefahr ist auf den Käufer übergegangen.", sale,
    either("Zeitpunkt", node("Übergabe", "Wann und wie wurde die Sache an den Käufer übergeben?"),
      node("Annahmeverzug", "War der Käufer im maßgebenden Zeitpunkt mit der Annahme in Verzug?", "293")),
    node("Zufälliges Ereignis", "Worin besteht der Untergang oder die Verschlechterung, für die der Verkäufer nicht einzustehen hat?"));
  rule("447", "Gefahr beim Versendungskauf", "die Preisgefahr bei Übergabe an die Transportperson auf den Käufer übergegangen ist", "Die Preisgefahr ist mit der Auslieferung an die Transportperson übergegangen.", sale,
    node("Versendung auf Verlangen", "Wünschte der Käufer, dass die Sache an einen anderen Ort als den Erfüllungsort versandt wird?", "269"),
    node("Auslieferung", "Wann übergab der Verkäufer die geschuldete Sache dem Spediteur, Frachtführer oder der sonst bestimmten Transportperson?"),
    node("Verbrauchsgüterkauf berücksichtigt", "Ist der Gefahrübergang insbesondere unter den besonderen Voraussetzungen des § 475 Abs. 2 anwendbar?", "475"));
  rule("449", "Eigentumsvorbehalt", "der Erwerb des Eigentums an der beweglichen Sache unter der aufschiebenden Bedingung vollständiger Kaufpreiszahlung steht", "Die Übereignung steht unter der vereinbarten Bedingung.", sale,
    node("Bewegliche Kaufsache", "Welche bewegliche Sache ist Gegenstand der Verfügung?"),
    node("Bedingte Übereignung", "Wie haben die Parteien den Eigentumsvorbehalt im Rahmen der dinglichen Einigung vereinbart?", "929"),
    node("Auslegung", "Ist die vollständige Kaufpreiszahlung die vereinbarte Bedingung? Welche Auswirkungen hat Abs. 3 bei Forderungen Dritter?", "158"));
  rule("463", "Eintritt des Vorkaufsfalls", "der Berechtigte sein Vorkaufsrecht ausüben kann", "Der Vorkaufsfall ist eingetreten.",
    node("Vorkaufsrecht", "Woraus ergibt sich ein Vorkaufsrecht des Berechtigten gerade an diesem Gegenstand?"),
    node("Kaufvertrag mit Drittem", "Wann schloss der Verpflichtete mit einem Dritten einen wirksamen Vertrag über den Kauf desselben Gegenstands?"),
    node("Reichweite", "Fällt der Verkauf in den Anwendungsbereich des Rechts, auch unter Berücksichtigung der §§ 470 und 471?", "471"));
  rule("464", "Ausübung des Vorkaufsrechts", "durch die Ausübung des Vorkaufsrechts ein Kaufvertrag zwischen Berechtigtem und Verpflichtetem zustande gekommen ist", "Der Kaufvertrag kommt mit dem gesetzlich bestimmten Inhalt zustande.",
    node("Vorkaufsfall", "Ist ein ausübbares Vorkaufsrecht durch den konkreten Verkauf ausgelöst worden?", "463"),
    node("Ausübungserklärung", "Wie und wann ist die Ausübung dem Verpflichteten erklärt worden?"),
    node("Frist", "Wurde die nach Vertrag oder Gesetz maßgebende Ausübungsfrist gewahrt?", "469"));
  rule("474", "Einordnung als Verbrauchsgüterkauf", "ein Verbrauchsgüterkauf vorliegt", "Die Vorschriften über den Verbrauchsgüterkauf kommen zur Anwendung.", sale,
    node("Verbraucher als Käufer", "Zu welchem überwiegenden Zweck schloss die natürliche Person den Kauf ab?", "13"),
    node("Unternehmer als Verkäufer", "In welchem Rahmen seiner gewerblichen oder selbständigen beruflichen Tätigkeit handelte der Verkäufer?", "14"),
    node("Ware", "Welche Ware im Sinne des § 241a Abs. 1 ist Vertragsgegenstand, gegebenenfalls zusammen mit einer Dienstleistung?", "241a"));
  rule("477", "Vermutung eines Mangels bei Gefahrübergang · Abs. 1", "die Vermutung zugunsten des Verbrauchers für den Zeitpunkt des Gefahrübergangs greift", "Ein Mangel bei Gefahrübergang wird widerleglich vermutet.",
    node("Anwendbarer Verbrauchsgüterkauf", "Ist § 477 auf den Kauf anwendbar? Zu prüfen sind insbesondere die Voraussetzungen und die Versteigerungsausnahme des § 474.", "474"),
    node("Abweichender Zustand", "Welche Abweichung von den Anforderungen aus § 434 oder § 475b hat sich gezeigt?", "434"),
    node("Zeitfenster", "Zeigte sich der Zustand innerhalb eines Jahres seit Gefahrübergang, bei einem lebenden Tier innerhalb von sechs Monaten?", "446"),
    node("Vereinbarkeit", "Ist die Vermutung mit der Art der Ware und der Art des mangelhaften Zustands vereinbar?"));

  const loan = node("Wirksamer Darlehensvertrag", "Wann einigten sich Darlehensgeber und Darlehensnehmer auf die Überlassung und Rückzahlung eines Geldbetrags?");
  rule("488", "Rückzahlung des Gelddarlehens", "der Darlehensgeber Rückzahlung der Darlehensvaluta verlangen kann", "Der Anspruch auf Rückzahlung ist nach dem Vortrag fällig.", loan,
    node("Valutierung", "Welcher Geldbetrag wurde dem Darlehensnehmer oder auf seine Weisung einem Dritten zur Verfügung gestellt?"),
    node("Fälligkeit und Restbetrag", "Wann trat die vereinbarte Fälligkeit ein oder wann wurde wirksam mit der maßgebenden Frist gekündigt? Welcher Betrag ist noch offen?"));
  rule("516", "Schenkung", "die Zuwendung eine Schenkung ist", "Die Zuwendung ist nach dem Vortrag als Schenkung einzuordnen.",
    node("Bereicherung aus fremdem Vermögen", "Was hat der Zuwendende aus seinem Vermögen hingegeben und welchen Vermögensvorteil erhielt der Empfänger?"),
    node("Einigung über die Unentgeltlichkeit", "Woraus folgt das Einverständnis beider Seiten, dass keine Gegenleistung geschuldet sein soll? Ist Abs. 2 einschlägig?"));
  rule("518", "Wirksamkeit des Schenkungsversprechens", "das Schenkungsversprechen die Anforderungen des § 518 erfüllt", "Das Schenkungsversprechen scheitert nicht an der Form des § 518.",
    node("Schenkungsversprechen", "Welche unentgeltliche Leistung wurde vertraglich versprochen?", "516"),
    either("Form oder Heilung", node("Notarielle Beurkundung", "Wurde das Versprechen des Schenkers notariell beurkundet?"),
      node("Bewirkung", "Hat der Schenker die versprochene Leistung tatsächlich bewirkt?")));
  rule("525", "Vollziehung einer Schenkungsauflage", "der Schenker die Vollziehung der Auflage verlangen kann", "Der Schenker kann Vollziehung der vereinbarten Auflage verlangen.",
    node("Schenkung unter Auflage", "Welche verpflichtende Auflage haben die Parteien vereinbart?", "516"),
    node("Leistung des Schenkers", "Wann hat der Schenker seinerseits geleistet?"));
  rule("530", "Widerrufsgrund wegen groben Undanks · Abs. 1", "ein Widerrufsgrund wegen groben Undanks vorliegt", "Ein Grund zum Widerruf wegen groben Undanks ist dargelegt.",
    node("Schenkung", "Welche Zuwendung erhielt der Beschenkte?", "516"),
    node("Schwere Verfehlung", "Welches Verhalten gegenüber dem Schenker oder einem nahen Angehörigen stellt objektiv eine schwere Verfehlung dar?"),
    node("Grober Undank", "Welche Umstände des Einzelfalls lassen subjektiv eine Gesinnung erkennen, die die erwartete Dankbarkeit in erheblichem Maße vermissen lässt?"));
  rule("531", "Rückgewähr nach Widerruf", "der Schenker das Geschenk nach Widerruf herausverlangen kann", "Das Geschenk ist nach Bereicherungsrecht herauszugeben.",
    node("Widerrufsrecht", "Welche Tatsachen tragen einen Widerrufsgrund und warum ist das Recht noch ausübbar?", "530"),
    node("Kein Ausschluss", "Stehen insbesondere Verzeihung, Frist, Tod des Beschenkten oder die Art der Schenkung dem Widerruf entgegen? Weshalb bleibt er möglich?", "532"),
    node("Widerrufserklärung", "Wann und mit welchem Inhalt wurde der Widerruf dem Beschenkten erklärt?"),
    node("Umfang der Herausgabe", "Was ist nach den bereicherungsrechtlichen Vorschriften noch herauszugeben?", "818"));

  const lease = node("Mietverhältnis", "Woraus ergeben sich Vertragsparteien, Mietgegenstand und vereinbarter Gebrauch?", "535");
  const leaseDefect = node("Mangel der Mietsache", "Welcher Fehler, welche fehlende zugesicherte Eigenschaft oder welches Drittrecht beeinträchtigt den vereinbarten Gebrauch?", "536");
  const leaseBars = node("Mängelrechte erhalten", "Ist der geltend gemachte Umfang unter Berücksichtigung von Kenntnis, Vorbehalt und Anzeige erhalten?", "536c");
  rule("536", "Mietminderung wegen eines Sachmangels · Abs. 1", "die geschuldete Miete wegen eines Sachmangels gemindert ist", "Für den Zeitraum der Beeinträchtigung ist die geschuldete Miete entsprechend herabgesetzt.", lease,
    node("Abweichung vom vertragsgemäßen Zustand", "Welche erhebliche Beeinträchtigung der Gebrauchstauglichkeit bestand bei Überlassung oder entstand während der Mietzeit?"),
    node("Zeitraum und Ausmaß", "Wann und wie stark war der Gebrauch beeinträchtigt? Welcher Zeitraum verbleibt gegebenenfalls nach Abs. 1a?"), leaseBars);
  rule("536a", "Schadensersatz wegen Mietmangels", "der Mieter Ersatz seines mangelbedingten Schadens verlangen kann", "Ein Anspruch auf Ersatz des mangelbedingten Schadens ist dargelegt.", lease, leaseDefect,
    either("Haftungsgrund", node("Anfänglicher Mangel", "War der Mangel bereits bei Vertragsschluss vorhanden?"),
      node("Später zu vertretender Mangel", "Auf welchen vom Vermieter zu vertretenden Umstand geht der spätere Mangel zurück?", "276"),
      node("Verzug mit Beseitigung", "Seit wann befand sich der Vermieter mit der Mängelbeseitigung in Verzug?", "286")),
    node("Kausaler Schaden", "Welcher Schaden beruht auf dem einschlägigen Haftungsgrund?", "249"), leaseBars);
  rule("540", "Sonderkündigung nach verweigerter Erlaubnis", "der Mieter nach verweigerter Erlaubnis außerordentlich mit gesetzlicher Frist kündigen kann", "Das Sonderkündigungsrecht nach § 540 Abs. 1 Satz 2 ist dargelegt.", lease,
    node("Verweigerte Erlaubnis", "Für welche beabsichtigte Gebrauchsüberlassung an welchen Dritten hat der Vermieter die Erlaubnis verweigert?"),
    node("Kein wichtiger Grund in der Person des Dritten", "Auf welche Tatsachen stützt sich die Beurteilung der vorgesehenen Person?"));
  rule("541", "Unterlassung vertragswidrigen Gebrauchs", "der Vermieter Unterlassung des Gebrauchs verlangen kann", "Der Unterlassungsanspruch wegen vertragswidrigen Gebrauchs ist dargelegt.", lease,
    node("Vertragswidriger Gebrauch", "Welches Verhalten des Mieters überschreitet den vereinbarten Gebrauch?"),
    node("Abmahnung und Fortsetzung", "Wann hat der Vermieter den Gebrauch abgemahnt und wie setzte der Mieter ihn danach fort?"));
  rule("546", "Rückgabe der Mietsache durch den Mieter", "der Vermieter vom Mieter die Mietsache zurückverlangen kann", "Die vertragliche Rückgabepflicht des Mieters ist dargelegt.", lease,
    node("Beendigung", "Durch Zeitablauf, Kündigung oder Aufhebungsvertrag endete die Miete zu welchem Zeitpunkt? Ist sie nach § 545 verlängert?", "545"),
    node("Ausstehende Rückgabe", "Welche Mietsache hat der Vermieter noch nicht zurückerhalten?"));
  rule("546a", "Nutzungsentschädigung bei Vorenthaltung", "der Vermieter für die Dauer der Vorenthaltung Entschädigung beanspruchen kann", "Ein Anspruch auf Nutzungsentschädigung für die Dauer der Vorenthaltung ist dargelegt.",
    node("Beendetes Mietverhältnis", "Wann und wodurch endete das Mietverhältnis?", "546"),
    node("Vorenthaltung", "Wodurch unterblieb die Rückgabe gegen den Willen des Vermieters?"),
    node("Zeitraum und Höhe", "Für welchen Zeitraum wird die vereinbarte oder die für vergleichbare Sachen ortsübliche Miete geltend gemacht?"));
  rule("553", "Erlaubnis zur teilweisen Untervermietung", "der Wohnraummieter die Erlaubnis zur Gebrauchsüberlassung an einen Dritten verlangen kann", "Der Anspruch auf Erlaubnis zur teilweisen Gebrauchsüberlassung ist dargelegt.", lease,
    node("Teil des Wohnraums", "Welchen Teil der Wohnung will der Mieter dem konkret benannten Dritten überlassen?"),
    node("Nachträgliches berechtigtes Interesse", "Welches berechtigte Interesse ist nach Vertragsschluss entstanden?"),
    node("Zumutbarkeit", "Weshalb stehen weder persönliche Gründe noch Überbelegung oder sonstige Unzumutbarkeit entgegen? Ist eine angemessene Mieterhöhung nach Abs. 2 erforderlich?"));
  rule("566", "Eintritt des Erwerbers in die Wohnraummiete", "der Erwerber kraft Gesetzes in das bestehende Mietverhältnis eingetreten ist", "Der Erwerber tritt für die Dauer seines Eigentums in die mietvertraglichen Rechte und Pflichten ein.", lease,
    node("Überlassener Wohnraum", "Hat der Mieter den Wohnraum bereits vor dem Eigentumswechsel überlassen bekommen?"),
    node("Veräußerung durch Vermieter", "Ist das Eigentum vom vermietenden Eigentümer auf einen Dritten übergegangen?", "873"));
  rule("581", "Anspruch auf Entrichtung der Pacht", "der Verpächter die vereinbarte Pacht verlangen kann", "Ein Anspruch auf die vereinbarte Pacht ist dargelegt.",
    node("Pachtvertrag", "Wurden Gebrauch und Fruchtgenuss nach den Regeln ordnungsmäßiger Wirtschaft gegen Entgelt vereinbart?"),
    node("Pachtzins", "In welcher Höhe und für welchen Zeitraum wurde die Pacht vereinbart?"),
    node("Fälligkeit", "Wann ist die Pacht nach Vertrag und anwendbarem Recht fällig geworden?"));
  rule("598", "Leihe", "der Verleiher dem Entleiher den Gebrauch unentgeltlich zu gestatten hat", "Eine Pflicht zur unentgeltlichen Gebrauchsüberlassung ist dargelegt.",
    node("Rechtsbindungswille", "Woraus folgt, dass die Parteien eine verbindliche Gebrauchsüberlassung vereinbart haben?"),
    node("Sache und Gebrauch", "Welche Sache soll der Entleiher zu welchem Zweck gebrauchen dürfen?"),
    node("Unentgeltlichkeit", "Welche Umstände tragen die Vereinbarung unentgeltlicher Überlassung?"));
  rule("604", "Rückgabe der Leihsache", "der Verleiher die verliehene Sache vom Entleiher zurückverlangen kann", "Die Rückgabepflicht aus der Leihe ist fällig.",
    node("Leihe", "Welche konkrete Sache hat der Entleiher überlassen erhalten?", "598"),
    either("Rückgabezeitpunkt", node("Zeitablauf", "Ist die vereinbarte Zeit abgelaufen?"),
      node("Gebrauchszweck", "Hat der Entleiher den zweckgemäßen Gebrauch gemacht oder ist die dafür erforderliche Zeit abgelaufen?"),
      node("Rückforderung ohne Bindung", "Fehlen eine bestimmte Dauer und ein Zweck, aus dem sich die Dauer ergibt, und hat der Verleiher zurückgefordert?")));

  const paymentScope = node("Anwendbares Zahlungsdiensterecht", "Welche Dienstleister, Vertragsbedingungen, Währung und Orte der Leistung sind beteiligt? Tragen § 675c und die Sonderregeln der §§ 675d bis 675i die Anwendung der geprüften Vorschrift?", "675e");
  const authorized = node("Autorisierung", "Wie hat der Zahler genau diesem Vorgang in der vereinbarten Weise zugestimmt?", "675j");
  const unauthorized = {
    ...node("Fehlende Autorisierung", "Welche Zustimmung zu dieser Zahlung bestreitet der Zahler? Welche Freigabe oder Vertretung behauptet der Dienstleister? Bei bestrittener Autorisierung ist § 675w zu prüfen. Die technische Aufzeichnung allein belegt die Zustimmung nicht notwendigerweise.", "675j"),
    refs: ["675w"]
  };
  const outsideTimeBar = node("Anspruch zeitlich erhalten", "Wann waren Belastung, ordnungsgemäße Unterrichtung und Anzeige? Weshalb ist der Anspruch nach der einschlägigen Fassung des § 676b noch erhalten?", "676b");

  rule("675s", "Frist für den Eingang beim Empfängerdienstleister", "der Zahlungsbetrag fristgerecht beim Zahlungsdienstleister des Zahlungsempfängers eingegangen ist", "Der Zahlungseingang wahrt die hier ermittelte gesetzliche oder zulässig vereinbarte Ausführungsfrist.", paymentScope,
    node("Zugangszeitpunkt", "An welchem Geschäftstag gilt der Zahlungsauftrag für § 675s als zugegangen? Sind Terminauftrag oder Annahmeschluss einschlägig?", "675n"),
    node("Ausführungsfrist", "Welche Frist gilt nach Abs. 1 und 3? Regelfrist ist das Ende des nächsten Geschäftstags. Bei EWR-Zahlungen außerhalb des Euro sind bis zu vier Geschäftstage vereinbar. Bei Papieraufträgen kann die Frist nach Satz 1 um einen Geschäftstag verlängert werden."),
    node("Eingang", "Wann stand der Betrag dem Zahlungsdienstleister des Empfängers tatsächlich zur Verfügung?"));
  rule("675s", "Rechtzeitige Übermittlung einer Lastschrift", "der Empfängerdienstleister den Lastschriftauftrag rechtzeitig übermittelt hat", "Die Lastschrift ist für die Verrechnung am Fälligkeitstag rechtzeitig übermittelt worden.", paymentScope,
    node("Von Empfängerseite ausgelöste Lastschrift", "Welcher Zahlungsempfänger löste die Lastschrift zu welchem Fälligkeitstag aus?"),
    node("Übermittlung", "Wann erreichte der Auftrag den Dienstleister des Zahlers und weshalb war die Verrechnung am mitgeteilten Fälligkeitstag möglich?"));
  rule("675t", "Unverzügliche Verfügbarkeit für den Zahlungsempfänger", "der Zahlungsdienstleister den eingegangenen Betrag unverzüglich verfügbar machen muss", "Der Betrag ist dem Empfänger unverzüglich verfügbar zu machen.", paymentScope,
    node("Zahlungseingang", "Wann ist der Zahlungsbetrag auf dem Konto des Empfängerdienstleisters eingegangen?"),
    either("Währungsumrechnung", node("Keine Umrechnung", "Kann der Betrag ohne Umrechnung verfügbar gemacht werden?"),
      node("Erfasste Währungen", "Ist nur ein Umtausch Euro/EWR-Währung oder zwischen zwei Währungen von EWR-Vertragsstaaten erforderlich?")));
  rule("675t", "Betragssperre für eine Kartenzahlung", "der Zahlungsdienstleister einen verfügbaren Kontobetrag nach Abs. 4 sperren darf", "Der konkret vereinbarte verfügbare Geldbetrag darf für diesen Vorgang bis zum Freigabezeitpunkt gesperrt werden.", paymentScope,
    node("Kartenumsatz", "Hat der Zahlungsempfänger die kartengebundene Zahlung selbst oder mittelbar ausgelöst?"),
    node("Genauer Sperrbetrag", "Wann und wie stimmte der Zahler der genauen Höhe des verfügbaren, zu sperrenden Betrags zu?"),
    node("Freigabe noch nicht geboten", "Stehen sowohl die Mitteilung des genauen Zahlungsbetrags als auch der Zugang des Zahlungsauftrags noch aus?"));
  rule("675u", "Erstattung einer nicht autorisierten Zahlung", "der Zahler von seinem Zahlungsdienstleister die Erstattung des Zahlungsbetrags beanspruchen kann", "Der nicht autorisierte Zahlungsbetrag ist dem Zahler zu erstatten. Ein etwaiger Gegenanspruch des Dienstleisters ist gesondert zu prüfen.", paymentScope,
    node("Zahlungsvorgang und Anspruchsgegner", "Welchen Betrag ließ welcher Dienstleister wann ausführen? Bei Einschaltung eines Zahlungsauslösedienstleisters trifft die Erstattungspflicht den kontoführenden Dienstleister.", "675f"),
    unauthorized);
  rule("675u", "Kontostand nach unberechtigter Belastung wiederherstellen", "der kontoführende Zahlungsdienstleister den Kontostand des Zahlers wiederherstellen muss", "Das Konto ist auf den Stand zu bringen, der ohne die nicht autorisierte Belastung bestünde.", paymentScope,
    node("Belastetes Zahlungskonto", "Auf welchem Zahlungskonto hat der kontoführende Dienstleister welchen Betrag belastet? Welche Folgen hat die Buchung für den Kontostand?"),
    unauthorized);
  rule("675u", "Spätester Erfüllungszeitpunkt", "die äußerste Erstattungsfrist des Zahlungsdienstleisters bereits abgelaufen ist", "Die äußerste Frist für die unverzügliche Erstattung ist abgelaufen.",
    node("Erstattungspflicht", "Sind die Voraussetzungen des Erstattungsanspruchs aus § 675u Satz 2 erfüllt?", "675j"),
    node("Anzeige oder sonstige Kenntnis", "An welchem Tag wurde dem Dienstleister die fehlende Autorisierung angezeigt oder auf anderem Wege bekannt?"),
    node("Folgegeschäftstag abgelaufen", "Ist das Ende des darauf folgenden Geschäftstags des Dienstleisters verstrichen?", "675n"),
    node("Keine abweichende Behandlung bei Betrugsverdacht", "Greift Satz 4 nicht ein? Ein bloßer Verdacht genügt nicht. Berechtigte Gründe für einen Betrugsverdacht gegen den Zahler müssen der zuständigen Behörde schriftlich mitgeteilt worden sein. Dann ist unverzüglich zu prüfen und bei ausbleibender Bestätigung zu erfüllen."));
  const misuse = node("Missbrauch eines Zahlungsinstruments", "Welches verlorene, gestohlene oder sonst abhandengekommene Instrument wurde genutzt oder worin bestand seine sonstige missbräuchliche Verwendung?");
  const harm = node("Kausaler Schaden des Dienstleisters", "Welchen eigenen Vermögensschaden hat gerade der nicht autorisierte Vorgang dem Zahlungsdienstleister des Zahlers verursacht?");
  const strong = node("Starke Kundenauthentifizierung", "Hat der Dienstleister des Zahlers starke Kundenauthentifizierung verlangt und haben Zahlungsempfänger und dessen Dienstleister sie akzeptiert? Bei betrügerischer Absicht des Zahlers gilt der Haftungsausschluss nach Abs. 4 Satz 1 nicht.");
  const alert = node("Zeitpunkt und Möglichkeit der Sperranzeige", "Weshalb bleibt der geltend gemachte Schaden trotz Abs. 5 ersatzfähig? Ordne die Nutzung zeitlich zur Anzeige ein. Prüfe den Meldeweg nach § 675m Abs. 1 Nr. 3 für Schäden im Sinne des Abs. 1 und die Betrugsausnahme.", "675m");
  rule("675v", "Ersatz bis 50 Euro · Abs. 1", "der Zahlungsdienstleister des Zahlers nach § 675v Abs. 1 Ersatz verlangen kann", "Der dargelegte Schaden ist nach Abs. 1 bis zur Höchstgrenze von 50 Euro ersatzfähig.", paymentScope,
    unauthorized, misuse, harm,
    node("Kein Ausschluss nach Abs. 2", "Konnte der Zahler den Verlust oder Missbrauch vor dem Vorgang bemerken, und wurde der Verlust nicht von einem in Nr. 2 genannten Mitarbeiter, Agenten, einer Zweigniederlassung oder ausgelagerten Stelle verursacht?"), strong, alert);
  rule("675v", "Gesamtschaden bei Betrug oder qualifiziertem Pflichtverstoß", "der Zahlungsdienstleister des Zahlers nach § 675v Abs. 3 den gesamten Schaden ersetzt verlangen kann", "Nach der geprüften Alternative kommt Ersatz des gesamten kausalen Schadens in Betracht.", paymentScope,
    unauthorized, harm,
    either("Zurechnungsgrund",
      node("Betrügerische Absicht", "Welche Handlungen und unterstützenden Beweismittel tragen die behauptete betrügerische Absicht des Zahlers?", "675w"),
      node("Pflicht aus § 675l verletzt", "Welche Pflicht zum Schutz von Sicherheitsmerkmalen oder zur unverzüglichen Anzeige hat der Zahler vorsätzlich oder grob fahrlässig verletzt? Wie verursachte der Verstoß diesen Schaden?", "675l"),
      node("Vereinbarte Nutzungsbedingung verletzt", "Welche wirksame Ausgabe- oder Nutzungsbedingung wurde vorsätzlich oder grob fahrlässig verletzt und wie verursachte das den Schaden?", "675l")),
    strong, alert);
  rule("675v", "Keine Zahlerhaftung wegen fehlender starker Kundenauthentifizierung", "die Schadensersatzhaftung des Zahlers nach Abs. 4 ausgeschlossen ist", "Der Zahler schuldet nach Abs. 4 keinen Ersatz nach Abs. 1 oder 3.", paymentScope,
    node("Haftung nach Abs. 1 oder 3 im Raum", "Für welchen Vorgang und Schaden nimmt der eigene Zahlungsdienstleister den Zahler in Anspruch?"),
    either("Authentifizierungshindernis", node("Nicht verlangt", "Hat der Zahlungsdienstleister des Zahlers keine starke Kundenauthentifizierung nach § 1 Abs. 24 ZAG verlangt?"),
      node("Nicht akzeptiert", "Hat der Zahlungsempfänger oder sein Dienstleister eine starke Kundenauthentifizierung nicht akzeptiert?")),
    node("Keine betrügerische Absicht", "Welche Umstände und Beweise sprechen für oder gegen betrügerisches Handeln des Zahlers?", "675w"));
  rule("675w", "Technischer Nachweis bei bestrittener Autorisierung", "der Zahlungsdienstleister bei streitiger Autorisierung die technischen Tatsachen des § 675w Satz 1 nachgewiesen hat", "Der technische Nachweis nach Satz 1 ist geführt. Die Zustimmung des Zahlers und ein etwaiges Verschulden sind eigenständig zu würdigen.", paymentScope,
    node("Streit über Autorisierung", "Welcher ausgeführte Vorgang wird vom Zahler als nicht autorisiert bestritten?", "675j"),
    node("Authentifizierung", "Mit welchem Verfahren hat der Dienstleister die Verwendung des konkreten Zahlungsinstruments einschließlich seiner personalisierten Sicherheitsmerkmale geprüft?"),
    node("Aufzeichnung und Verbuchung", "Welche vollständigen Protokolle und Buchungen belegen die ordnungsgemäße Erfassung dieses Vorgangs?"),
    node("Keine Beeinträchtigung durch Störung", "Welche Nachweise belegen, dass der Vorgang nicht durch eine Störung beeinträchtigt wurde?"));
  rule("675w", "Beweis für Betrug, Vorsatz oder grobe Fahrlässigkeit", "die weiteren Beweismittel den vorgeworfenen Betrug oder qualifizierten Pflichtverstoß des Zahlers tragen", "Der geprüfte subjektive Vorwurf ist nach der vorgenommenen Beweiswürdigung belegt.", paymentScope,
    node("Konkreter Vorwurf", "Welche konkrete Handlung oder Unterlassung soll Betrug, Vorsatz oder grobe Fahrlässigkeit begründen?", "675v"),
    node("Unterstützende Beweismittel", "Welche unterstützenden Beweismittel legt der Dienstleister neben der Aufzeichnung der Instrumentennutzung einschließlich Authentifizierung vor?"),
    node("Würdigung im Einzelfall", "Welche tragfähigen Schlüsse folgen aus den Beweisen unter Berücksichtigung der Einlassung des Zahlers und möglicher Abläufe durch Dritte?"));
  const debit = node("Belasteter Betrag", "Wann, in welcher Höhe und auf welchem Konto wurde die Zahlung belastet?");
  const eightWeeks = node("Acht Wochen gewahrt", "Hat der Zahler die Erstattung gegenüber seinem Dienstleister innerhalb von acht Wochen ab Belastung geltend gemacht?");
  const notExcluded = node("Keine wirksame Abbedingung", "Greift eine wirksame Vereinbarung nach § 675x Abs. 3 oder § 675e ein? Bei Abs. 3 sind direkte Zustimmung gegenüber dem Dienstleister und, sofern vereinbart, Unterrichtung mindestens vier Wochen vor Fälligkeit zu prüfen.", "675e");
  rule("675x", "Autorisierte Empfängerzahlung mit unerwartetem Betrag", "der Zahler die autorisierte, vom oder über den Zahlungsempfänger ausgelöste Zahlung zurückverlangen kann", "Der volle Betrag ist zu erstatten. Bei Kontobelastung ist die Gutschrift spätestens auf den Geschäftstag der Belastung wertzustellen.", paymentScope, authorized, debit,
    node("Vom oder über den Empfänger ausgelöst", "Auf welchem Weg hat der Empfänger die Ausführung ausgelöst?"),
    node("Betrag offen", "Welche Angaben zum Betrag lagen bei der Autorisierung vor und weshalb war der genaue Betrag nicht angegeben?"),
    node("Erwartbaren Betrag überschritten", "Welche Höhe war nach Ausgabeverhalten, Rahmenvertrag und Einzelfall zu erwarten? Bei vereinbartem Referenzwechselkurs bleiben umtauschbezogene Gründe außer Betracht. Auf Verlangen hat der Zahler beide Betragsvoraussetzungen nachzuweisen."),
    eightWeeks, notExcluded);
  rule("675x", "Erstattung einer autorisierten SEPA-Lastschrift", "der Zahler für eine SEPA-Lastschrift Erstattung ohne Angabe von Gründen verlangen kann", "Der volle Betrag ist zu erstatten. Für das rechtzeitig geltend gemachte Erstattungsverlangen nach Abs. 2 besteht kein Ablehnungsrecht nach Abs. 5.", paymentScope, authorized, debit,
    node("Lastschriftverfahren", "Belegen Mandat und Buchungsdaten eine SEPA-Basis- oder SEPA-Firmenlastschrift? Insbesondere bei Firmenlastschriften ist die vertragliche Anwendbarkeit zu prüfen."), eightWeeks, notExcluded);
  rule("675x", "Reaktion auf das Erstattungsverlangen", "der Zahlungsdienstleister die gesetzliche Reaktionsfrist eingehalten hat", "Die Reaktion des Zahlungsdienstleisters wahrt die Anforderungen des Abs. 5.", paymentScope,
    node("Zugang des Verlangens", "Wann ist das auf einen bestimmten Umsatz bezogene Erstattungsverlangen eingegangen?"),
    node("Zehn Geschäftstage", "Ist der Dienstleister innerhalb von zehn Geschäftstagen nach Zugang tätig geworden?"),
    either("Reaktion", node("Vollständige Erstattung", "Wurde der volle Betrag erstattet?"),
      node("Zulässige und begründete Ablehnung", "Durfte die Erstattung abgelehnt werden und hat der Dienstleister Gründe, Beschwerdemöglichkeiten und Schlichtungsstelle genannt? Bei rechtzeitigem Anspruch nach Abs. 2 besteht kein Ablehnungsrecht.")));

  const payerInitiated = node("Vom Zahler ausgelöst", "Welchen Auftrag hat der Zahler gegeben? Bei Einschaltung eines Zahlungsauslösedienstleisters treffen die Pflichten nach Abs. 1 und 3 den kontoführenden Dienstleister.", "675f");
  const recipientInitiated = node("Vom oder über den Zahlungsempfänger ausgelöst", "Wer hat den Zahlungsvorgang ausgelöst und wann hat welcher Dienstleister den Auftrag erhalten?", "675n");
  const failedExecution = node("Nicht oder fehlerhaft ausgeführt", "Welche Ausführung des autorisierten Auftrags blieb ganz aus oder inwiefern wich sie vom Auftrag ab? Bei bloßer Verspätung sind Abs. 3 und 4 zu prüfen.", "676");
  rule("675y", "Erstattung bei ausgebliebener oder fehlerhafter Überweisung", "der Zahler wegen Nichtausführung oder fehlerhafter Ausführung seines Zahlungsauftrags unverzügliche und ungekürzte Erstattung verlangen kann", "Der Dienstleister schuldet unverzügliche ungekürzte Erstattung und gegebenenfalls die Wiederherstellung des Kontostands.", paymentScope,
    payerInitiated, failedExecution, node("Entlastungsnachweis fehlt", "Ist der ungekürzte Eingang beim Dienstleister des Empfängers offen oder widerlegt? Den entlastenden Eingang hat der Dienstleister des Zahlers nachzuweisen."),
    node("Kundenkennung", "Unterblieb die Ausführung gemäß der vom Nutzer selbst angegebenen fehlerhaften Kennung? Soweit der Auftrag gerade gemäß dieser Kennung ausgeführt wurde, greift Abs. 5 Satz 1.", "675r"), outsideTimeBar);
  rule("675y", "Übermittlung des vom Empfänger ausgelösten Auftrags", "der Zahlungsempfänger von seinem Dienstleister die unverzügliche Übermittlung oder erneute Übermittlung verlangen kann", "Der Zahlungsauftrag ist unverzüglich, gegebenenfalls erneut, an den Dienstleister des Zahlers zu übermitteln.", paymentScope,
    recipientInitiated, failedExecution,
    node("Offene Ausführungspflicht", "Bleibt die Übermittlung durch den Dienstleister des Empfängers geschuldet? Weist dieser Erfüllung seiner Pflichten nach, betrifft Abs. 2 Satz 2 die mögliche Erstattung an den Zahler durch dessen Dienstleister."), outsideTimeBar);
  rule("675y", "Verspätete Überweisung · richtige Wertstellung durchsetzen", "der Zahler verlangen kann, dass sein Dienstleister die Berichtigung der Wertstellung beim Empfängerdienstleister geltend macht", "Der Dienstleister des Zahlers muss gegenüber dem Empfängerdienstleister auf Gutschrift wie bei ordnungsgemäßer Ausführung hinwirken.", paymentScope,
    payerInitiated, node("Ausführung verspätet", "Zu welchem Termin war auszuführen und wann wurde der Vorgang tatsächlich ausgeführt?", "675s"),
    node("Rechtzeitiger Eingang nicht nachgewiesen", "Kann der Dienstleister den rechtzeitigen Eingang beim Empfängerdienstleister belegen? Was spricht gegen diesen Entlastungsnachweis?", "676"));
  rule("675y", "Verspätete Übermittlung durch den Empfängerdienstleister", "der Zahlungsempfänger Gutschrift wie bei fristgerechter Ausführung verlangen kann", "Der Empfängerdienstleister muss die Gutschrift zeitlich wie bei ordnungsgemäßer Ausführung vornehmen.", paymentScope, recipientInitiated,
    either("Verzögerung", node("Verspätete Übermittlung", "Inwiefern hat der Empfängerdienstleister den Auftrag verspätet übermittelt?", "675s"),
      node("Lediglich verspäteter Eingang", "Hat der Empfängerdienstleister rechtzeitige Übermittlung und der Zahlerdienstleister einen lediglich verspäteten Eingang beim Empfängerdienstleister nachgewiesen?")));
  rule("675y", "Wiedererlangung bei fehlerhafter Kundenkennung", "der Zahler Bemühungen zur Wiedererlangung des Gelds verlangen kann", "Der Dienstleister des Zahlers muss sich im Rahmen seiner Möglichkeiten um die Wiedererlangung bemühen.", paymentScope,
    node("Fehlerhafte Kundenkennung des Nutzers", "Welche Kundenkennung gab der Nutzer an und weshalb bezeichnet sie nicht den gewollten Empfänger?", "675r"),
    node("Kennungsgerechte Ausführung", "Wurde die Zahlung gerade in Übereinstimmung mit dieser Kennung ausgeführt?"),
    node("Wiedererlangungsverlangen", "Welchen Betrag fordert der Zahler durch seinen Zahlungsdienstleister zurück?"));
  rule("675y", "Auskunft zur Rückforderung vom falschen Empfänger", "der Zahlungsdienstleister dem Zahler die verfügbaren Informationen zur Rückforderung mitteilen muss", "Der Dienstleister muss dem Zahler die verfügbaren Informationen zur Geltendmachung der Erstattung mitteilen.", paymentScope,
    node("Fehlerhafte Kennung", "Wurde an die vom Nutzer angegebene fehlerhafte Kennung geleistet?", "675r"),
    node("Wiedererlangung nicht möglich", "Warum haben die Bemühungen der Zahlungsdienstleister nach Abs. 5 Sätze 2 und 3 nicht zur Wiedererlangung geführt?"),
    node("Schriftlicher Antrag", "Wann und mit welchem Inhalt hat der Zahler die Informationen schriftlich beantragt?"));
  rule("675y", "Entgelte und Zinsen bei Ausführungsfehlern", "der Nutzer die durch fehlerhafte oder ausgebliebene Ausführung berechneten Entgelte oder Zinsen erstattet verlangen kann", "Die zugeordneten Entgelte und Zinsen sind nach Abs. 6 zu erstatten.", paymentScope,
    failedExecution,
    node("Entgelte oder Zinsen des eigenen Dienstleisters", "Was hat der Dienstleister dem Nutzer wegen der konkreten Nicht- oder Fehlausführung berechnet oder dem Konto belastet?"), outsideTimeBar);
  rule("675y", "Nachforschung und Unterrichtung", "der Nutzer die Nachforschung und Mitteilung des Ergebnisses beanspruchen kann", "Der zuständige Dienstleister hat den Vorgang nachzuvollziehen und den Nutzer über das Ergebnis zu unterrichten.", paymentScope,
    failedExecution,
    node("Beteiligte und Verlangen", "Hat der Nutzer, der auslöste oder über den ausgelöst wurde, von seinem eigenen Dienstleister die Nachforschung verlangt?"));
  rule("675z", "Weiterer Ausführungsschaden und vertragliche Haftungsgrenze", "der Zahlungsdienstleister für einen über § 675y hinausgehenden Ausführungsschaden nach der einschlägigen Anspruchsgrundlage haftet", "Ein über § 675y hinausgehender Schadensersatzanspruch ist im geprüften Umfang dargelegt.", paymentScope,
    node("Eigene Anspruchsgrundlage", "Welche Anspruchsgrundlage, etwa § 280 Abs. 1, trägt den Ersatz wegen nicht erfolgter, fehlerhafter oder verspäteter Ausführung? Die abschließend in §§ 675u und 675y geregelten Ansprüche werden dort geprüft.", "280"),
    node("Weiterer kausaler Schaden", "Welche konkrete Vermögenseinbuße ist durch die Pflichtverletzung entstanden und noch nicht nach § 675y erfasst?", "675y"),
    node("Verantwortlicher", "Welches Verschulden ist dem Dienstleister zuzurechnen? Bei wesentlicher Ursache in einer vom Nutzer vorgegebenen Zwischenstelle haftet diese an seiner Stelle. Prüfe Auslandsbezug nach dem letzten Satz."),
    node("Kundenkennung und Höhe", "Welcher Betrag verbleibt nach Prüfung der fehlerhaften Kundenkennung und einer wirksam vereinbarten Begrenzung auf 12.500 Euro? Die Begrenzung greift insbesondere nicht bei Vorsatz, grober Fahrlässigkeit, Zinsschaden oder besonders übernommenen Gefahren.", "675r"),
    node("Anspruch erhalten", "Wurde der Vorgang rechtzeitig angezeigt oder kann der Nutzer bei anderen Ansprüchen die unverschuldete Verhinderung nach § 676b Abs. 3 bzw. 5 dartun?", "676b"));
  rule("675z", "Begrenzung der Ersatzpflicht auf 12.500 Euro", "eine vereinbarte Haftungsbegrenzung nach § 675z Satz 2 für diesen Schadensposten eingreift", "Für den geprüften Schadensposten greift die wirksame Haftungsbegrenzung ein.", paymentScope,
    node("Erfasster Ausführungsschaden", "Handelt es sich um einen weitergehenden Schaden wegen nicht erfolgter, fehlerhafter oder verspäteter Ausführung, der nicht von § 675y erfasst ist?", "675y"),
    node("Wirksame Vereinbarung", "Wann und wie haben die Parteien eine wirksame Haftungsbegrenzung auf 12.500 Euro vereinbart? Eine gesetzliche Pauschalobergrenze besteht nicht."),
    node("Keine Ausnahme", "Fehlen Vorsatz und grobe Fahrlässigkeit, und liegt weder ein Zinsschaden noch eine besonders übernommene Gefahr vor?"));
  rule("676", "Technischer Nachweis der ordnungsgemäßen Ausführung", "der Zahlungsdienstleister den ihm bei streitiger Ausführung obliegenden Nachweis geführt hat", "Die in § 676 genannten technischen Tatsachen der Ausführung sind nachgewiesen.", paymentScope,
    node("Streit über die Ausführung", "Welcher behauptete Fehler bei der Durchführung des Auftrags ist zwischen Nutzer und Dienstleister streitig?"),
    node("Aufzeichnung", "Welche zeitlich und sachlich zugeordneten Protokolle belegen die ordnungsgemäße Aufzeichnung?"),
    node("Verbuchung", "Welche Buchungsdaten belegen die ordnungsgemäße Verbuchung?"),
    node("Störungsfreiheit", "Welche Belege zeigen, dass keine technische oder sonstige Störung den Zahlungsvorgang beeinträchtigte?"));
  rule("676a", "Ausgleich im Innenverhältnis der Dienstleister", "der leistende Zahlungsdienstleister von einem anderen Beteiligten Ersatz verlangen kann", "Der verantwortliche Beteiligte hat den aus der Anspruchserfüllung entstandenen Schaden zu ersetzen.", paymentScope,
    node("Außenhaftung", "Welchen begründeten Nutzeranspruch nach § 675u, § 675y oder § 675z hat der Dienstleister erfüllt?", "675u"),
    node("Fremder Verantwortungsbereich", "Inwieweit liegt die Haftungsursache im Verantwortungsbereich eines anderen Dienstleisters, Zahlungsauslösedienstleisters oder einer zwischengeschalteten Stelle?"),
    node("Ausgleichsschaden", "Welche Einbuße ist gerade durch die Erfüllung dieses Nutzeranspruchs entstanden?"));
  rule("676a", "Beweislast des Zahlungsauslösedienstleisters", "der Zahlungsauslösedienstleister den im Verhältnis zum kontoführenden Dienstleister maßgeblichen Nachweis erbracht hat", "Der Zahlungsauslösedienstleister hat für seinen Verantwortungsbereich den einschlägigen Nachweis geführt.", paymentScope,
    either("Streitgegenstand und besonderer Nachweis",
      node("Autorisierung", "Ist im Streit um die Autorisierung eines ausgeführten Vorgangs die Authentifizierung im Verantwortungsbereich des Zahlungsauslösedienstleisters nachgewiesen?", "675w"),
      node("Ausführung", "Ist im Streit um die ordnungsgemäße Ausführung der Zugang des Auftrags beim kontoführenden Dienstleister nachgewiesen?", "675n")),
    node("Aufzeichnung und Störungsfreiheit", "Ist für den Verantwortungsbereich des Zahlungsauslösedienstleisters ordnungsgemäße Aufzeichnung ohne Störungsbeeinträchtigung nachgewiesen?"));

  rule("676b", "Unverzügliche Unterrichtung nach Feststellung", "der Nutzer die Anzeigepflicht nach § 676b Abs. 1 erfüllt hat", "Die Anzeige wahrt die Pflicht zur unverzüglichen Unterrichtung nach Feststellung.", paymentScope,
    node("Feststellung", "An welchem Tag erkannte der Nutzer den nicht autorisierten oder fehlerhaft ausgeführten konkreten Vorgang?"),
    node("Mitteilung an den eigenen Dienstleister", "Wann und mit welchen Angaben unterrichtete der Nutzer seinen Zahlungsdienstleister über den Vorgang?"),
    node("Ohne schuldhaftes Zögern", "Warum erfolgte die Unterrichtung nach Feststellung unverzüglich? Die gesonderte Ausschlussfrist folgt aus Abs. 2 oder 4."));
  rule("676b", "Ausschluss nach Ablauf der Anzeigefrist", "Ansprüche oder Einwendungen des Nutzers wegen Ablaufs der Ausschlussfrist entfallen", "Für den geprüften Anspruch oder die Einwendung ist die Ausschlussfrist abgelaufen.", paymentScope,
    node("Erfasster Vorgang und Anspruch", "Auf welchen nicht autorisierten oder fehlerhaft ausgeführten, belasteten Vorgang stützt sich welcher Anspruch oder welche Einwendung? Bei Zahlungsauslösedienst gilt Abs. 4 für die kontoführende Stelle."),
    node("Fristbeginn nach Unterrichtung", "Wann wurde belastet und wann ordnungsgemäß nach Art. 248 §§ 7, 10 oder 14 EGBGB unterrichtet? Ohne die erforderliche Unterrichtung beginnt die Frist nicht, bei späterer Unterrichtung ist deren Tag maßgeblich.", "675d"),
    node("Keine rechtzeitige Anzeige", "Lagen mehr als 13 Monate zwischen maßgeblichem Fristbeginn und Unterrichtung des zuständigen Dienstleisters? Welche wirksamen abweichenden Fristen gelten bei Nichtverbrauchern?", "675e"),
    node("Keine anspruchsspezifische Ausnahme", "Bei anderen Ansprüchen als den in § 675z Satz 1 genannten bleibt die Geltendmachung bei unverschuldeter Fristversäumung möglich. Warum greift diese Ausnahme hier nicht? Bei Zahlungsauslösediensten ist auch Abs. 5 Nr. 1 zu prüfen.", "675z"));
  rule("676b", "Unverschuldete Fristversäumung bei weiteren Ansprüchen", "ein weiterer Anspruch trotz abgelaufener Anzeigefrist geltend gemacht werden kann", "Die unverschuldete Versäumung schließt die Geltendmachung des geprüften weiteren Anspruchs nicht aus.", paymentScope,
    node("Anderer Anspruch", "Welche Anspruchsgrundlage betrifft einen anderen als die in § 675z Satz 1 bezeichneten Ansprüche?", "675z"),
    node("Ablauf der einschlägigen Frist", "Welche Frist nach Abs. 2 oder 4 lief nach ordnungsgemäßer Unterrichtung ab?", "675d"),
    node("Unverschuldet verhindert", "Welche konkreten Umstände hinderten den Nutzer ohne Verschulden an der rechtzeitigen Anzeige?"));
  rule("676c", "Ausschluss wegen unvermeidbaren Ereignisses oder gesetzlicher Pflicht", "der geltend gemachte Anspruch nach § 676c ausgeschlossen ist", "Der besondere Ausschlussgrund ist für den geprüften Anspruch dargelegt.", paymentScope,
    node("Anspruch aus dem Kapitel", "Welcher Anspruch und welche ihn begründenden Umstände sind im Streit?"),
    either("Ursache der anspruchsbegründenden Umstände",
      node("Ungewöhnliches und unvorhersehbares Ereignis", "Warum hatte die betroffene Partei keinen Einfluss auf das ungewöhnliche und unvorhersehbare Ereignis und weshalb konnten dessen Folgen trotz gebotener Sorgfalt nicht vermieden werden?"),
      node("Gesetzliche Verpflichtung", "Welche konkrete gesetzliche Verpflichtung zwang den Dienstleister, gerade die anspruchsbegründenden Umstände herbeizuführen?")));

  rule("675c", "Anwendungsbereich der Zahlungsdienstevorschriften", "der Vertrag dem Untertitel über Zahlungsdienste unterliegt", "Die Zahlungsdienstevorschriften sind auf den geprüften Vertrag im festgestellten Umfang anwendbar.",
    either("Vertragsgegenstand", node("Zahlungsdienst", "Welche vereinbarte Tätigkeit erfüllt die Merkmale eines Zahlungsdienstes nach dem ZAG?", "675f"), node("E-Geld", "Welche Vereinbarung regelt Ausgabe und Nutzung des E-Geldes?")),
    node("Reichweite", "Welche Vorschrift ist für die konkrete Leistung einschlägig? Für einen reinen Kontoinformationsdienst beschränkt Abs. 4 die Anwendung auf § 675d Abs. 2 Satz 2 und Abs. 3.", "675d"));
  rule("675d", "Unterrichtung über Zahlungsdienste", "der Dienstleister zur Unterrichtung über den konkreten Umstand verpflichtet ist", "Die bezeichnete Information ist im vorgeschriebenen Umfang mitzuteilen.",
    node("Rolle des Dienstleisters", "Wer erbringt welchen Dienst? Für Zahlungsauslöse- und Kontoinformationsdienste gelten die besonderen Verweisungen des Abs. 2.", "675c"),
    node("Informationsgegenstand", "Welche in Art. 248 EGBGB geregelte Angabe ist für diesen Dienst zu welchem Zeitpunkt und in welcher Form geschuldet?"),
    node("Räumlicher und vertraglicher Geltungsbereich", "Welche Währung, Leistungsorte und Dienstleister sind beteiligt? Bleibt die Pflicht nach Abs. 6 und einer zulässigen Vereinbarung anwendbar?", "675e"));
  rule("675d", "Beweislast für die Unterrichtung", "der Zahlungsdienstleister die ordnungsgemäße Unterrichtung beweisen muss", "Für die streitige ordnungsgemäße Unterrichtung trägt der Zahlungsdienstleister die Beweislast.",
    node("Geschuldete Information", "Welche Angabe musste der Zahlungsdienstleister dem Nutzer wann und in welcher Form mitteilen?"),
    node("Streit über die Erfüllung", "Welche konkrete Unterrichtung bestreitet der Nutzer? Welche Unterlagen oder sonstigen Beweismittel bietet der Dienstleister an?"));
  rule("675e", "Schranke für eine nachteilige Vertragsklausel", "eine Vertragsklausel wegen einer nachteiligen Abweichung von den Zahlungsdienstevorschriften unwirksam ist", "Auf die geprüfte nachteilige Abweichung kann sich der Dienstleister nicht berufen.",
    node("Gesetzliche Ausgangslage", "Welche auf den Zahlungsvorgang anwendbare Regel wird durch die Klausel geändert? Für Auslandsvorgänge ist der Anwendungsbereich gesondert zu bestimmen.", "675d"),
    node("Nachteil für den Nutzer", "Welches Recht wird verkürzt oder welche zusätzliche Last wird dem Nutzer auferlegt?"),
    node("Fehlende Öffnung", "Warum wird die Abweichung weder durch die Spezialnorm noch durch Abs. 2 bis 4 gedeckt? Welche Währung, welchen Verbraucherstatus und welchen konkreten Vertragsinhalt haben die Parteien?", "13"));
  rule("675f", "Pflicht zur Ausführung von Zahlungsvorgängen", "sich der Dienstleister vertraglich zur Ausführung des bezeichneten Zahlungsvorgangs verpflichtet hat", "Der bezeichnete Zahlungsdienst fällt unter die vertragliche Ausführungspflicht.",
    either("Vertragsart", node("Einzelzahlungsvertrag", "Wann wurde die Ausführung gerade dieses Zahlungsvorgangs vereinbart?"), node("Rahmenvertrag", "Welche Vereinbarung erfasst einzelne und aufeinanderfolgende Zahlungsvorgänge, gegebenenfalls zusammen mit einer Kontoführung?")),
    node("Geschuldete Leistung", "Welche Bereitstellung, Übermittlung oder Abhebung eines Geldbetrags wird zwischen welchen Beteiligten verlangt?"));
  rule("675f", "Anspruch auf das Entgelt für eine Nebenpflicht", "der Dienstleister für die Erfüllung einer Nebenpflicht ein Entgelt verlangen kann", "Der vertragliche Entgeltanspruch für die geprüfte Nebenleistung ist dargelegt.",
    node("Erfüllte Nebenpflicht", "Welche Nebenpflicht nach diesem Untertitel hat der Dienstleister erfüllt?"),
    node("Zulässigkeit und Vereinbarung", "Welche Vorschrift gestattet ein Entgelt und was haben die Parteien dafür vereinbart?", "675e"),
    node("Höhe", "Warum ist das Entgelt angemessen und wie richtet es sich nach den tatsächlichen Kosten aus?"));
  rule("675g", "Vertragsänderung durch Angebot und Annahme", "der Zahlungsdiensterahmenvertrag auf Veranlassung des Dienstleisters geändert wurde", "Die vereinbarte Änderung des Rahmenvertrags ist dargelegt.",
    node("Rahmenvertrag und Änderungsangebot", "Welchen bestehenden Rahmenvertrag und welche bestimmte Änderung nennt das Angebot?", "675f"),
    node("Form und Vorlauf", "Wurde das Angebot gemäß Art. 248 §§ 2 und 3 EGBGB spätestens zwei Monate vor dem vorgeschlagenen Zeitpunkt unterbreitet?"),
    either("Annahme", node("Ausdrückliche Zustimmung", "Wann und wie hat der Nutzer die Änderung angenommen?"), node("Wirksame Zustimmungsfiktion", "Erfasst eine auch nach AGB-Recht wirksame Vereinbarung diese konkrete Änderung? Hat der Dienstleister im Angebot über Schweigen und kostenfreie fristlose Kündigung belehrt und blieb die Ablehnung vor dem vorgeschlagenen Zeitpunkt aus?", "307")));
  rule("675h", "Ordentliche Kündigung durch den Nutzer", "der Zahlungsdienstnutzer den Rahmenvertrag ordentlich gekündigt hat", "Der Rahmenvertrag endet zum ermittelten Kündigungstermin.",
    node("Rahmenvertrag", "Welcher Rahmenvertrag soll beendet werden?", "675f"),
    node("Erklärung und Zugang", "Wann ist die Kündigung des Nutzers dem Dienstleister zugegangen?", "130"),
    node("Termin", "Wurde ohne Frist gekündigt oder wurde eine wirksame vereinbarte Frist von höchstens einem Monat gewahrt? Ist eine zulässige abweichende Vereinbarung zu beachten?", "675e"));
  rule("675h", "Ordentliche Kündigung durch den Dienstleister", "der Zahlungsdienstleister den Rahmenvertrag ordentlich gekündigt hat", "Die ordentliche Kündigung durch den Dienstleister ist nach dem geprüften Tatbestand wirksam.",
    node("Unbestimmte Laufzeit", "Welche Laufzeit hat der Rahmenvertrag?", "675f"),
    node("Vertragliches Kündigungsrecht", "Wo haben die Parteien das ordentliche Kündigungsrecht des Dienstleisters vereinbart?"),
    node("Form, Zugang und Frist", "Ging die Kündigung in der Form nach Art. 248 §§ 2 und 3 EGBGB mit der maßgeblichen Frist von mindestens zwei Monaten zu? Ist eine zulässige Abweichung vereinbart?", "675e"));
  rule("675i", "Einordnung als Kleinbetragsinstrument", "ein vertraglich überlassenes Zahlungsmittel die Grenzen eines Kleinbetragsinstruments einhält", "Das Mittel ist ein Kleinbetragsinstrument im Sinne des Abs. 1.",
    node("Überlassung", "Welches im Zahlungsdienstevertrag vorgesehene Mittel wurde dem Nutzer überlassen?", "675f"),
    either("Betragsgrenze", node("Einzelvorgang", "Können ausschließlich einzelne Vorgänge bis höchstens 30 Euro ausgelöst werden?"), node("Ausgabenobergrenze", "Beträgt die Ausgabenobergrenze höchstens 150 Euro oder bei ausschließlich inländischer Nutzung höchstens 200 Euro?"), node("Speichergrenze", "Übersteigt der gespeicherte Betrag zu keiner Zeit 150 Euro oder bei ausschließlich inländischer Nutzung 200 Euro?")));
  rule("675i", "E-Geld und fehlende Sperrmöglichkeit", "die §§ 675u und 675v auf den E-Geld-Vorgang nach Abs. 3 unanwendbar sind", "Der gesetzliche Ausschluss nach Abs. 3 erfasst diesen E-Geld-Vorgang.",
    node("E-Geld und Höchstwert", "Beträgt der Wert des Zahlungskontos mit gespeichertem E-Geld oder des Kleinbetragsinstruments höchstens 200 Euro?"),
    node("Fehlende Sperrmöglichkeit", "Warum kann der Zahlungsdienstleister des Zahlers das betreffende Konto oder Kleinbetragsinstrument nicht sperren?"));
  rule("675j", "Autorisierung des Zahlungsvorgangs", "der Zahler den konkreten Zahlungsvorgang autorisiert hat", "Die Zustimmung des Zahlers zu dem festgestellten Zahlungsvorgang ist dargelegt.",
    node("Konkreter Zahlungsvorgang", "Welcher Zahlungsvorgang war nach Empfänger, Inhalt und Umfang von der Erklärung des Zahlers erfasst?", "675f"),
    node("Zurechenbare Zustimmung", "Welche Erklärung des Zahlers oder seines wirksam handelnden Vertreters lässt auf den Willen schließen, gerade diesen Vorgang freizugeben? Bei Streit ist § 675w zu prüfen.", "675w"),
    node("Vereinbarte Art und Weise", "Auf welchem vereinbarten Weg wurde die Zustimmung erteilt, gegebenenfalls mit welchem Zahlungsinstrument?"),
    either("Zeitpunkt", node("Einwilligung", "Hat der Zahler vor Ausführung des Vorgangs zugestimmt?"), node("Genehmigung", "War eine nachträgliche Genehmigung zwischen Zahler und Dienstleister zuvor vereinbart und hat der Zahler sie danach erteilt?")),
    node("Fortbestand", "Weshalb war die Zustimmung bei Ausführung noch wirksam? Welcher Zeitpunkt ist für einen etwaigen Widerruf maßgeblich?", "675p"));
  rule("675j", "Widerruf einer Einzel- oder Serienzustimmung", "der Zahler die Zustimmung für den in Rede stehenden Zahlungsvorgang wirksam widerrufen hat", "Die widerrufene Zustimmung deckt den geprüften Zahlungsvorgang nicht mehr.",
    node("Umfang der Zustimmung", "Welche einzelne oder aus mehreren Vorgängen bestehende Zahlungsfolge hatte der Zahler freigegeben?"),
    node("Erklärung gegenüber dem Dienstleister", "Wann erhielt der Zahlungsdienstleister die Widerrufserklärung und auf welchen Vorgang oder welche Serie bezog sie sich?", "130"),
    node("Rechtzeitigkeit und Reichweite", "War der Auftrag beim Widerruf noch widerruflich? Bei einer Serienzustimmung ist zu bestimmen, ob der einzelne Vorgang dem Widerruf nachfolgte.", "675p"));
  rule("675k", "Berechtigung zur Sperrung eines Zahlungsinstruments", "der Dienstleister zur Sperrung des Zahlungsinstruments berechtigt ist", "Für das Zahlungsinstrument besteht ein vertraglich gedeckter Sperrgrund.",
    node("Vereinbartes Sperrrecht", "Auf welche wirksame Vertragsregelung stützt der Dienstleister sein Sperrrecht?"),
    either("Fortbestehender Sperrgrund", node("Sicherheit", "Welche sachlichen Gründe betreffen die Sicherheit dieses Instruments?"), node("Missbrauchsverdacht", "Welche Tatsachen tragen den Verdacht einer unautorisierten oder betrügerischen Verwendung?"), node("Instrument mit Kreditgewährung", "Weshalb besteht bei diesem Instrument mit Kreditgewährung ein wesentlich erhöhtes Risiko der Nichtzahlung?")));
  rule("675l", "Verletzung der Schutzpflicht für Sicherheitsmerkmale", "der Nutzer eine Pflicht zum Schutz seiner personalisierten Sicherheitsmerkmale verletzt hat", "Eine Verletzung der Schutzpflicht ist im geprüften Umfang dargelegt.",
    node("Erhalt des Instruments", "Seit wann verfügte der Zahlungsdienstnutzer über das Instrument und welche personalisierten Sicherheitsmerkmale waren zu schützen?"),
    node("Zumutbare Vorkehrung", "Welche konkrete und zumutbare Schutzmaßnahme gegen den Zugriff Unbefugter war geboten?"),
    node("Unterlassen", "Inwiefern hat der Nutzer die Vorkehrung nach Erhalt nicht getroffen? Für eine Haftung sind die weiteren Voraussetzungen des § 675v gesondert zu prüfen.", "675v"));
  rule("675l", "Anzeigepflicht bei Verlust oder Missbrauch", "der Nutzer den Vorfall unverzüglich anzeigen musste", "Mit Kenntnis des Nutzers entstand die Pflicht zur unverzüglichen Anzeige an den Dienstleister oder die von ihm benannte Stelle.",
    node("Ereignis", "Welcher Verlust, Diebstahl, Missbrauch oder sonstige unautorisierte Einsatz betraf das Zahlungsinstrument?"),
    node("Kenntnis", "Wann erlangte der Zahlungsdienstnutzer Kenntnis von diesem Vorfall? Welcher Ablauf folgt daraus für die gebotene Anzeige?"));
  rule("675m", "Sperrpflicht nach Anzeige", "der ausgebende Dienstleister jede weitere Nutzung des Instruments verhindern muss", "Der ausgebende Dienstleister muss die weitere Nutzung des betroffenen Instruments verhindern.",
    node("Ausgabe", "Welcher Zahlungsdienstleister hat das betroffene Instrument ausgegeben?"),
    node("Eingegangene Anzeige", "Wann und wem hat der Nutzer den Verlust, Diebstahl, Missbrauch oder die sonstige nicht autorisierte Nutzung angezeigt?", "675l"),
    node("Anwendbarkeit", "Ist die Pflicht unter Berücksichtigung etwaiger wirksamer Abreden für Kleinbetragsinstrumente anwendbar?", "675i"));
  rule("675n", "Wirksamwerden eines Zahlungsauftrags", "der Zahlungsauftrag gegenüber dem Dienstleister des Zahlers wirksam geworden ist", "Der Zahlungsauftrag gilt zum ermittelten Zugangszeitpunkt als wirksam.",
    node("Bestimmter Zahlungsauftrag", "Welche Anweisung zur Ausführung welcher Zahlung wurde erteilt?", "675f"),
    node("Eingang beim Dienstleister", "Wann erreichte die Anweisung den Zahlungsdienstleister des Zahlers?"),
    node("Geschäftstag", "Ist der gesetzliche Zugangstag erreicht? An einem Tag ohne den erforderlichen Geschäftsbetrieb gilt der Auftrag erst am folgenden Geschäftstag als zugegangen."));
  rule("675n", "Zugang für den Beginn der Ausführungsfrist", "für § 675s Abs. 1 ein abweichender Zugangstag maßgeblich ist", "Für die Ausführungsfrist gilt der anhand der gewählten Alternative ermittelte Tag.",
    either("Verschobener Fristbeginn", node("Annahmeschluss", "Erreichte der Auftrag den Dienstleister nach einem festgelegten Zeitpunkt nahe dem Ende des Geschäftstags, sodass der folgende Geschäftstag gilt?"), node("Vereinbarter Termin", "Welcher Termin, welches Fristende oder welcher Tag der Bereitstellung des Geldes war als Ausführungsbeginn vereinbart? Fällt der Termin auf einen Nichtgeschäftstag, gilt der nächste Geschäftstag.", "675s")));
  rule("675o", "Unzulässige Ablehnung der Ausführung", "der Dienstleister die Ausführung des autorisierten Auftrags nicht ablehnen durfte", "Die Ablehnung der Ausführung ist nach Abs. 2 unzulässig.",
    node("Autorisierung", "Welchen konkreten Auftrag hat der Zahler freigegeben?", "675j"),
    node("Vertragliche Bedingungen", "Welche Bedingungen sieht der Rahmenvertrag vor und durch welche Tatsachen sind sie erfüllt?", "675f"),
    node("Gesetzlich zulässige Ausführung", "Warum verstößt die Durchführung des Auftrags gegen keine entgegenstehende Rechtsvorschrift?"));
  rule("675o", "Unterrichtung bei Ablehnung", "der Zahlungsdienstleister den Nutzer über eine Ablehnung unterrichten musste", "Die Ablehnung ist unverzüglich innerhalb der für den Auftrag geltenden Höchstfrist mitzuteilen.",
    node("Abgelehnter Auftrag", "Wann hat der Dienstleister Ausführung oder Auslösung welches Auftrags abgelehnt?"),
    node("Anwendbare Mitteilungspflicht", "Greift Abs. 1 unter Berücksichtigung wirksamer Vereinbarungen über Kleinbetragsinstrumente?", "675i"));
  rule("675p", "Rechtzeitiger Widerruf des Zahlungsauftrags", "der Nutzer seinen Zahlungsauftrag rechtzeitig widerrufen hat", "Der Widerruf des Zahlungsauftrags liegt im maßgeblichen Zeitfenster.",
    node("Widerrufserklärung", "Welchen Auftrag erfasste die Widerrufserklärung und wann ging sie dem zuständigen Dienstleister zu?"),
    either("Zeitfenster nach Art des Auftrags",
      node("Unmittelbarer Auftrag", "Erreichte der Widerruf den Dienstleister des Zahlers vor oder spätestens gleichzeitig mit dem unmittelbaren, unbefristeten Auftrag?", "675n"),
      node("Auslösung über Dritte", "Ging der Widerruf vor Zustimmung zur Auslösung an den Zahlungsauslösedienstleister oder vor Zustimmung zur Ausführung an den Zahlungsempfänger zu?"),
      node("Lastschrift", "Ging der Widerruf spätestens am Ende des Geschäftstags vor dem vereinbarten Fälligkeitstag zu? Ein späteres Erstattungsverlangen beurteilt sich eigenständig.", "675x"),
      node("Terminauftrag", "Ging der Widerruf spätestens am Ende des Geschäftstags vor dem für die Ausführung vereinbarten Tag zu?", "675n"),
      node("Spätere Vereinbarung", "Haben Nutzer und jeweiliger Dienstleister einen späteren Widerruf vereinbart und hat in den Fällen des Abs. 2 zusätzlich der Zahlungsempfänger zugestimmt?")),
    node("Besondere Regeln", "Wahrt der Widerruf gegebenenfalls den Systemzeitpunkt nach Abs. 5 sowie wirksame Sondervereinbarungen?", "675e"));
  rule("675q", "Abzug von Entgelten vor der Gutschrift", "der Dienstleister des Zahlungsempfängers sein Entgelt vor der Gutschrift abziehen durfte", "Der vereinbarte Abzug steht dem Dienstleister im geprüften Umfang zu.",
    node("Stellung und zustehendes Entgelt", "Welches Entgelt steht dem Dienstleister des Zahlungsempfängers gegen diesen zu?"),
    node("Vereinbarter Vorwegabzug", "Wo wurde mit dem Zahlungsempfänger vereinbart, dass das Entgelt vom eingegangenen Betrag vor Gutschrift abgezogen werden darf? Welche Abweichung gilt gegebenenfalls nach Abs. 4?"));
  rule("675r", "Ausführung anhand der Kundenkennung", "der Auftrag hinsichtlich des durch die Kundenkennung bezeichneten Zahlungsempfängers als ordnungsgemäß ausgeführt gilt", "Die Ausführung entspricht hinsichtlich des Empfängers der angegebenen Kundenkennung.",
    node("Mitgeteilte Kundenkennung", "Welche zur eindeutigen Identifikation des Empfängers oder seines Kontos erforderliche Kennung hat der Nutzer angegeben?"),
    node("Übereinstimmende Ausführung", "Welche Aufzeichnungen belegen die Ausführung an genau den durch diese Kennung identifizierten Empfänger?", "676"));
  rule("675r", "Erkennbar nicht zuordenbare Kennung", "der Zahlungsdienstleister den Zahler unverzüglich über die fehlende Zuordenbarkeit unterrichten muss", "Der Dienstleister muss den Zahler unverzüglich unterrichten und ihm gegebenenfalls den Zahlungsbetrag herausgeben.",
    node("Angabe des Zahlers", "Welche Kundenkennung hatte der Zahler angegeben?"),
    node("Erkennbare fehlende Zuordnung", "Woran war für den Dienstleister erkennbar, dass die Kennung keinem Zahlungsempfänger oder Zahlungskonto zugeordnet werden konnte?"));

  (window.BGB_BOOKS ||= {}).schuldBT = rules;
})();
