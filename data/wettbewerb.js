// Privater Lauterkeits- und Kartellrechtsschutz. Jede Variante bezeichnet ihre eigene Rechtsfolge.
(() => {
  "use strict";
  const paths = { UWG: {}, GWB: {} };
  const c = (label, question, ref) => ref ? { label, question, ref } : { label, question };
  const branch = (label, ...checks) => ({ label, checks });
  const choose = (label, question, ...branches) => ({ label, question, branches });
  function add(law, id, title, proposition, conclusion, ...checks) {
    (paths[law][id] ||= []).push({title, obersatz: "Zu prüfen ist, ob " + proposition + ".", conclusion, checks});
  }
  const uwg = (...args) => add("UWG", ...args);
  const gwb = (...args) => add("GWB", ...args);
  const business = c("Geschäftliche Handlung", "Welches Verhalten zugunsten des eigenen oder eines fremden Unternehmens hängt unmittelbar und objektiv mit Absatz, Bezug oder Abschluss bzw. Durchführung eines Vertrags zusammen?", "UWG:2");
  const decision = c("Geschäftliche Relevanz", "Zu welcher geschäftlichen Entscheidung kann das Verhalten die angesprochenen Personen veranlassen, die sie sonst nicht getroffen hätten? Welches Verkehrsverständnis ist maßgeblich?");
  const rival = c("Konkretes Wettbewerbsverhältnis", "Welche Waren oder Dienstleistungen bieten beide Unternehmer auf demselben Markt an oder fragen sie dort nach? Wie kann das Verhalten den Absatz oder Bezug des anderen beeinträchtigen?");
  uwg("2", "Verhalten als geschäftliche Handlung einordnen", "eine geschäftliche Handlung im Sinne des § 2 Abs. 1 Nr. 2 vorliegt", "Das bezeichnete Verhalten ist als geschäftliche Handlung eingeordnet.",
    c("Unternehmensbezug", "Welches Verhalten einer Person vor, bei oder nach einem Geschäftsabschluss begünstigt das eigene oder ein fremdes Unternehmen?"),
    c("Unmittelbarer objektiver Zusammenhang", "Womit hängt das Verhalten unmittelbar und objektiv zusammen: Absatz oder Bezug von Waren oder Dienstleistungen, Vertragsschluss oder Vertragsdurchführung?"));
  uwg("3", "Unzulässige Geschäftspraxis gegenüber Verbrauchern", "die konkrete Handlung gegenüber Verbrauchern nach § 3 Abs. 2 oder 3 unzulässig ist", "Für den gewählten Tatbestand ist eine unzulässige geschäftliche Handlung dargelegt.", business,
    c("Verbraucherbezug", "Welche Verbraucher erreicht die Handlung und welches Mitglied der nach Abs. 4 maßgeblichen Gruppe dient als Bewertungsmaßstab?"),
    choose("Tatbestand", "Worauf stützt sich der Unlauterkeitsvorwurf?",
      branch("Tatbestand des Anhangs", c("Einzelner Katalogtatbestand", "Welche konkrete Nummer des Anhangs ist mit sämtlichen Voraussetzungen erfüllt?")),
      branch("Unternehmerische Sorgfalt", c("Sorgfaltswidrigkeit", "Welche anständigen Marktgepflogenheiten oder Gebote von Treu und Glauben unterläuft die Praxis?"),
        c("Wesentliche Beeinflussung", "Warum ist die Handlung geeignet, das wirtschaftliche Verhalten des maßgeblichen Verbrauchers wesentlich zu beeinflussen?"))));
  uwg("3a", "Verstoß gegen eine Marktverhaltensregel", "der Rechtsbruch eine unlautere geschäftliche Handlung begründet", "Die Verletzung einer Marktverhaltensregel ist im geprüften Umfang dargelegt.", business,
    c("Schutzzweck der verletzten Norm", "Welche gesetzliche Vorschrift soll zumindest auch das Marktverhalten im Interesse der Marktteilnehmer regeln?"),
    c("Verstoß", "Welche Feststellungen erfüllen die konkreten Tatbestandsmerkmale der verletzten Vorschrift?"),
    c("Spürbarkeit", "Weshalb ist der Verstoß geeignet, Interessen von Verbrauchern, anderen Marktteilnehmern oder Mitbewerbern spürbar zu beeinträchtigen?"));
  uwg("4", "Unlauteres Verhalten gegenüber Mitbewerbern", "der Mitbewerberschutz nach § 4 eingreift", "Der gewählte Unlauterkeitstatbestand zum Schutz von Mitbewerbern ist dargelegt.", business, rival,
    choose("Art der Beeinträchtigung", "Welchen Vorwurf erhebt der Mitbewerber?",
      branch("Herabsetzung oder Verunglimpfung", c("Abwertende Äußerung", "Welche Äußerung über ein gesetzlich genanntes Merkmal eines Mitbewerbers überschreitet nach Aussagegehalt, Kontext und Interessenabwägung die zulässige Kritik?")),
      branch("Geschäftsschädigende Tatsachenbehauptung", c("Behaupten oder Verbreiten", "Welche Tatsachenbehauptung ist geeignet, Betrieb oder Kredit des bezeichneten Unternehmers zu schädigen?"),
        c("Wahrheitsmaßstab", "Warum ist die Tatsache nicht erweislich wahr? Bei vertraulicher Mitteilung mit berechtigtem Interesse ist ihre Unwahrheit erforderlich.")),
      branch("Nachahmung", c("Wettbewerbliche Eigenart und Nachahmung", "Welche nachgeahmten Merkmale prägen die wettbewerbliche Eigenart der angebotenen Ware oder Dienstleistung?"),
        c("Besondere Unlauterkeit", "Worin liegen vermeidbare Herkunftstäuschung, unangemessene Ausnutzung oder Beeinträchtigung der Wertschätzung oder unredliche Erlangung der Kenntnisse oder Unterlagen?")),
      branch("Gezielte Behinderung", c("Unlautere Behinderungswirkung", "Warum übersteigt die Beeinträchtigung der wettbewerblichen Entfaltung nach Abwägung der beteiligten Interessen die gewöhnlichen Folgen des Leistungswettbewerbs?"))));
  uwg("4a", "Aggressive geschäftliche Handlung", "die Handlung wegen erheblicher Beeinträchtigung der Entscheidungsfreiheit aggressiv und unlauter ist", "Die Merkmale der aggressiven geschäftlichen Handlung sind dargelegt.", business,
    c("Mittel der Einflussnahme", "Welche Belästigung, Nötigung oder unzulässige Beeinflussung im Sinne des Abs. 1 ist festgestellt?"),
    c("Entscheidungsfreiheit", "Warum ist das Verhalten nach den Umständen des Abs. 2 zu einer erheblichen Beeinträchtigung der Entscheidungsfreiheit geeignet?"), decision);
  uwg("5", "Irreführung durch eine geschäftliche Angabe", "eine Angabe nach § 5 Abs. 1 und 2 irreführend ist", "Für die bezeichnete Angabe ist eine relevante Irreführung dargelegt.", business,
    c("Inhalt und Publikum", "Welchen Gesamteindruck vermittelt die konkrete Aussage oder Darstellung den angesprochenen Verkehrskreisen?"),
    choose("Irreführungsgrund", "Wie verhält sich der Aussagegehalt zur Wirklichkeit?",
      branch("Unwahre Angabe", c("Unrichtigkeit", "Welche überprüfbare Angabe ist nach ihrem maßgeblichen Verständnis tatsächlich falsch?")),
      branch("Sonstige täuschungsgeeignete Angabe", c("Relevanter Umstand", "Welcher in Abs. 2 erfasste Umstand ist betroffen, etwa Preis, Leistung, Herkunft oder Verbraucherrechte?"),
        c("Täuschungseignung", "Welche falsche Vorstellung kann aus Wortlaut, Bild, Aufmachung oder Zusammenhang entstehen?"))), decision);
  uwg("5a", "Irreführung durch Vorenthalten einer Information", "das Vorenthalten der bezeichneten Information unlauter ist", "Eine Irreführung durch Vorenthalten der geprüften Information ist dargelegt.", business,
    c("Wesentliche Information", "Welche Information benötigt das Publikum nach den konkreten Umständen für eine informierte geschäftliche Entscheidung? Gilt sie nach § 5b als wesentlich?", "UWG:5b"),
    c("Vorenthalten", "Wie wurde die Information verheimlicht, unklar, zweideutig, unverständlich, zu spät oder überhaupt nicht bereitgestellt? Welche Grenzen des Mediums und ergänzenden Informationswege sind nach Abs. 3 zu würdigen?"), decision);
  uwg("5a", "Fehlende Kennzeichnung des kommerziellen Zwecks", "die Handlung wegen ihres nicht kenntlich gemachten kommerziellen Zwecks unlauter ist", "Die fehlende Kenntlichmachung ist im geprüften Fall lauterkeitsrechtlich erheblich.", business,
    c("Kommerzieller Zweck", "Welchen kommerziellen Zweck verfolgt die Handlung? Bei Förderung eines fremden Unternehmens sind Entgelt oder ähnliche Gegenleistung, gesetzliche Vermutung und mögliche Glaubhaftmachung nach Abs. 4 zu prüfen."),
    c("Keine hinreichende Erkennbarkeit", "Weshalb wurde der Zweck nicht kenntlich gemacht und war er für die angesprochenen Personen auch nicht unmittelbar aus den Umständen erkennbar?"), decision);
  uwg("5b", "Wesentliche Informationen in einem Kaufangebot", "eine Information zu einem konkreten Angebot nach § 5b Abs. 1 als wesentlich gilt", "Die bezeichnete Angebotsinformation gilt als wesentlich im Sinne von § 5a Abs. 1.",
    c("Abschlussfähiges Angebot", "Sind Produktmerkmale und Preis so angegeben, dass ein durchschnittlicher Verbraucher nach Maßgabe des Mediums das Geschäft abschließen kann?"),
    c("Einschlägige Information", "Welcher Fall des Abs. 1 ist betroffen und welche Anforderungen gelten dafür, etwa zum Gesamtpreis, zur Identität oder zum Widerruf?"),
    c("Nicht unmittelbar erkennbar", "Warum ergibt sich die Information nicht bereits unmittelbar aus den Umständen?"));
  uwg("6", "Unlautere vergleichende Werbung", "die vergleichende Werbung nach § 6 Abs. 2 unlauter ist", "Der konkret geprüfte Werbevergleich ist nach dem gewählten Maßstab unlauter.", business,
    c("Erkennbarkeit des Mitbewerbers", "Welcher Mitbewerber oder welches Angebot wird durch die Werbung unmittelbar oder mittelbar erkennbar?"),
    choose("Unlauterkeitsgrund", "Welchen Fehler weist der Vergleich auf?",
      branch("Vergleichsgegenstand", c("Bedarf oder Zweck", "Warum betreffen die verglichenen Angebote nicht denselben Bedarf oder dieselbe Zweckbestimmung?")),
      branch("Vergleichsmaßstab", c("Objektivität", "Warum fehlt der objektive Bezug auf wesentliche, relevante, nachprüfbare und typische Eigenschaften oder den Preis?")),
      branch("Kennzeichen oder Ruf", c("Tatbestand", "Welche konkreten Umstände begründen Verwechslungsgefahr, eine unlautere Rufausnutzung oder eine Rufbeeinträchtigung?")),
      branch("Herabsetzung oder Imitationswerbung", c("Aussage des Vergleichs", "Weshalb erfüllt die Darstellung die Herabsetzung nach Nr. 5 oder die Darstellung als Imitation oder Nachahmung nach Nr. 6?"))));
  uwg("7", "Unzumutbare Belästigung durch Direktwerbung", "die Werbung über den verwendeten Kommunikationsweg unzulässig ist", "Die geprüfte Werbemaßnahme ist als unzumutbare Belästigung einzuordnen.", business,
    choose("Kontaktweg", "Über welchen Weg wurde geworben?",
      branch("Telefonanruf beim Verbraucher", c("Vorherige ausdrückliche Einwilligung fehlt", "Welche Person wurde zu privaten Zwecken angerufen und weshalb fehlte eine wirksame vorherige ausdrückliche Einwilligung gerade in diese Werbung?")),
      branch("Telefonanruf bei anderem Marktteilnehmer", c("Keine zumindest mutmaßliche Einwilligung", "Warum ließ das konkrete geschäftliche Interesse nach den erkennbaren Umständen auch eine mutmaßliche Einwilligung nicht erwarten?")),
      branch("Elektronische Post", c("Keine vorherige ausdrückliche Einwilligung", "Welche Werbenachricht wurde ohne hinreichende vorherige ausdrückliche Einwilligung versandt?"),
        c("Bestandskundenausnahme greift nicht", "Welche der vier Voraussetzungen des Abs. 3 fehlt? Prüfe Adresserhebung beim Verkauf, eigene ähnliche Angebote, ausbleibenden Widerspruch und die Hinweise bei Erhebung und jeder Nutzung.")),
      branch("Automatische Anrufmaschine oder Fax", c("Keine vorherige ausdrückliche Einwilligung", "Welche konkrete Werbeübermittlung erfolgte ohne vorherige ausdrückliche Einwilligung des Adressaten?"))));
  const standing = choose("Anspruchsberechtigung", "Wer verlangt Unterlassung oder Beseitigung?",
    branch("Mitbewerber", rival, c("Tatsächliche Marktteilnahme", "Vertreibt oder bezieht der Mitbewerber Waren oder Dienstleistungen in nicht unerheblichem Maße und nicht nur gelegentlich?")),
    branch("Qualifizierter Wirtschaftsverband", c("Verband und Mitgliederbezug", "Ist der Verband wirksam nach § 8b eingetragen, gehört ihm eine erhebliche Zahl einschlägiger Marktteilnehmer an und berührt der Verstoß die Interessen seiner Mitglieder?")),
    branch("Verbraucherverband oder EU-Einrichtung", c("Qualifikation", "Ist die Einrichtung im maßgeblichen Verzeichnis nach Abs. 3 Nr. 3 eingetragen und ruht die Eintragung nicht?")),
    branch("Kammer, Körperschaft oder Gewerkschaft", c("Aufgabenbereich", "Welche Stelle des Abs. 3 Nr. 4 handelt innerhalb ihres gesetzlichen Aufgabenbereichs?")));
  const violation = c("Unzulässige geschäftliche Handlung", "Welche konkrete Handlung ist nach § 3 oder § 7 unzulässig und anhand welcher Tatsachen?", "UWG:3");
  const liable = c("Anspruchsgegner", "Welche Person beging die Zuwiderhandlung oder welchem Unternehmensinhaber ist sie über einen Mitarbeiter oder Beauftragten nach Abs. 2 zuzurechnen?");
  uwg("8", "Unterlassung einer unlauteren Geschäftspraxis", "der Anspruchsteller Unterlassung nach § 8 Abs. 1 verlangen kann", "Der Unterlassungsanspruch ist für die konkret bezeichnete Verletzungsform dargelegt.", standing, liable,
    choose("Begehungsgefahr", "Ist die Handlung bereits erfolgt?",
      branch("Wiederholungsgefahr", violation, c("Fortbestehende Gefahr", "Welche Tatsachen tragen die aus der Erstverletzung regelmäßig folgende Wiederholungsgefahr und weshalb ist sie noch nicht ausgeräumt?")),
      branch("Erstbegehungsgefahr", c("Konkret drohender Verstoß", "Welche greifbaren tatsächlichen Anhaltspunkte lassen eine bestimmte erstmalige Verletzung nach § 3 oder § 7 ernsthaft und unmittelbar befürchten?"))));
  uwg("8", "Beseitigung fortwirkender Folgen", "der Anspruchsteller Beseitigung nach § 8 Abs. 1 verlangen kann", "Ein Beseitigungsanspruch ist hinsichtlich der fortdauernden Störung dargelegt.", standing, violation, liable,
    c("Andauernde Beeinträchtigung", "Welcher vom Verstoß verursachte Störungszustand besteht fort und welche tatsächlich mögliche, geeignete und zumutbare Maßnahme beseitigt ihn?"));
  uwg("8c", "Missbräuchliche Anspruchsgeltendmachung", "die Geltendmachung eines Anspruchs nach § 8 Abs. 1 missbräuchlich ist", "Die Geltendmachung ist unter den geprüften Umständen nach § 8c unzulässig.",
    c("Geltend gemachter Anspruch", "Welcher Anspruch aus § 8 Abs. 1 wird in welcher Weise verfolgt?", "UWG:8"),
    c("Konkrete Indizien", "Welches Indiz nach Abs. 2 oder welcher sonstige Umstand spricht für ein überwiegend sachfremdes Motiv?"),
    c("Gesamtwürdigung", "Warum trägt das Gesamtbild unter Einschluss der entgegenstehenden Umstände die Missbrauchseinordnung?"));
  uwg("9", "Schadensersatz wegen unlauteren Verhaltens", "der Anspruchsteller wegen einer unzulässigen geschäftlichen Handlung Schadensersatz verlangen kann", "Ein individueller Schadensersatzanspruch ist nach der gewählten Variante dargelegt.",
    choose("Person des Geschädigten", "Wer verlangt Ersatz?",
      branch("Mitbewerber · Abs. 1", rival, violation),
      branch("Verbraucher · Abs. 2", c("Handlung nach § 3", "Welche nach § 3 unzulässige Handlung liegt vor und weshalb greifen weder §§ 3a, 4, 6 noch Nr. 23e oder 32 des Anhangs als Ausschlüsse ein?", "UWG:3"),
        c("Tatsächliche Entscheidung", "Welche geschäftliche Entscheidung hat der Verbraucher gerade deswegen tatsächlich getroffen und wie hätte er sich andernfalls entschieden?"))),
    c("Verschulden", "Welche Tatsachen belegen Vorsatz oder Fahrlässigkeit? Bei verantwortlichen Personen periodischer Druckschriften setzt Abs. 3 Vorsatz voraus."),
    c("Kausaler Schaden", "Welche konkrete Vermögenseinbuße verbleibt im Vergleich zur Lage ohne die Zuwiderhandlung und ist ihr zurechenbar?"));
  uwg("10", "Gewinnabschöpfung", "ein Berechtigter die Herausgabe des Gewinns an den Bundeshaushalt verlangen kann", "Der Anspruch auf Gewinnherausgabe an den Bundeshaushalt ist im geprüften Umfang dargelegt.",
    c("Berechtigter", "Welche der in § 8 Abs. 3 Nr. 2 bis 4 bezeichneten Stellen ist für den Verstoß anspruchsberechtigt?"), violation,
    c("Qualifiziertes Verschulden", "Welche Tatsachen tragen Vorsatz oder grobe Fahrlässigkeit?"),
    c("Gewinn zulasten vieler Abnehmer", "Welchen Gewinn erzielte der Schuldner gerade durch diese Handlung zulasten einer Vielzahl von Abnehmern und welche Leistungen sind nach Abs. 2 anzurechnen?"));
  uwg("11", "Verjährung lauterkeitsrechtlicher Ansprüche", "die Verjährungsfrist für den bezeichneten UWG-Anspruch abgelaufen ist", "Die Verjährungsfrist für den geprüften Anspruch ist abgelaufen.",
    choose("Anspruch und Frist", "Welche kurze Verjährungsfrist ist zu prüfen?",
      branch("Sechs Monate", c("Erfasster Anspruch", "Liegt ein Anspruch aus § 8, § 9 Abs. 1 oder § 13 Abs. 3 vor?")),
      branch("Ein Jahr", c("Verbraucherschaden", "Liegt ein Anspruch aus § 9 Abs. 2 Satz 1 vor?", "UWG:9"))),
    c("Beginn und Lauf", "Wann war der Anspruch entstanden und bestand Kenntnis oder grob fahrlässige Unkenntnis von anspruchsbegründenden Umständen und Schuldner?"),
    c("Ablauf", "Wann endete die Frist unter Berücksichtigung der Höchstfristen nach Abs. 3 und 4, Hemmung und Neubeginn?"));
  uwg("13", "Ersatz von Abmahnkosten", "der Abmahnende Ersatz erforderlicher Aufwendungen verlangen kann", "Erforderliche Aufwendungen der berechtigten Abmahnung sind im geprüften Umfang ersatzfähig.",
    c("Berechtigte Abmahnung", "Stand dem Abmahnenden ein Unterlassungsanspruch zu und gab er Gelegenheit zur außergerichtlichen Streitbeilegung?", "UWG:8"),
    c("Pflichtangaben", "Enthielt die Abmahnung klar und verständlich alle im konkreten Fall erforderlichen Angaben nach Abs. 2?"),
    c("Kosten und Ausschlüsse", "Welche Kosten waren zur Abmahnung erforderlich und weshalb greift für den Abmahnenden kein Ausschluss nach Abs. 4 ein?"));

  const market = c("Relevanter Markt", "Welche Güter oder Leistungen sind aus Sicht der Marktgegenseite austauschbar und in welchem Gebiet herrschen hinreichend gleichartige Wettbewerbsbedingungen? Welche Zeitspanne ist erheblich?");
  gwb("1", "Kartellverbot · koordinierte Wettbewerbsbeschränkung", "eine Koordinierung den Tatbestand des Kartellverbots nach § 1 erfüllt", "Die Koordinierung fällt unter § 1 GWB. Die Freistellung ist gesondert zu prüfen.",
    c("Selbständige Unternehmen", "Wer übt eine wirtschaftliche Tätigkeit aus und trifft seine Marktentscheidungen selbständig?"),
    choose("Form der Koordinierung", "In welcher Form wurde das Marktverhalten koordiniert?",
      branch("Vereinbarung", c("Willensübereinstimmung", "Welche festgestellten Erklärungen oder Verhaltensweisen zeigen einen gemeinsamen Willen über das Marktverhalten?")),
      branch("Beschluss", c("Unternehmensvereinigung", "Welche Vereinigung brachte ihren Willen hinsichtlich des Marktverhaltens ihrer Mitglieder in einem Beschluss zum Ausdruck?")),
      branch("Abgestimmte Verhaltensweise", c("Abstimmung und Umsetzung", "Welche Fühlungnahme ersetzte den Wettbewerb bewusst durch praktische Zusammenarbeit und wie hängt das Marktverhalten damit zusammen?"))),
    choose("Wettbewerbsbeschränkung", "Auf welchem Weg wird der Wettbewerb beeinträchtigt?",
      branch("Bezweckt", c("Schädlichkeit nach Art und Kontext", "Weshalb lässt die Koordinierung nach Inhalt, Ziel und wirtschaftlich-rechtlichem Kontext hinreichende Wettbewerbsschädlichkeit erkennen?")),
      branch("Bewirkt", market, c("Wirkungsvergleich", "Welche tatsächlichen oder zu erwartenden Auswirkungen ergeben sich gegenüber dem wahrscheinlichen Wettbewerb ohne die Koordinierung?"))),
    c("Spürbarkeit und Inlandswirkung", "Woraus ergeben sich Spürbarkeit und räumlicher Anwendungsbereich? Bei grenzüberschreitenden Sachverhalten ist die parallele Anwendung des Unionsrechts zu prüfen."));
  gwb("2", "Freistellung vom Kartellverbot", "die Vereinbarung oder Koordinierung vom Verbot des § 1 freigestellt ist", "Die geprüfte Koordinierung ist unter den festgestellten Voraussetzungen freigestellt.",
    c("Erfasste Koordinierung", "Welche unter § 1 fallende Vereinbarung, welcher Beschluss oder welche Verhaltensabstimmung soll freigestellt sein?", "GWB:1"),
    choose("Freistellungsweg", "Auf welche Grundlage wird die Freistellung gestützt?",
      branch("Einzelfreistellung", c("Effizienzgewinn", "Welche überprüfbare Verbesserung der Warenerzeugung oder -verteilung oder des technischen oder wirtschaftlichen Fortschritts entsteht durch die Kooperation?"),
        c("Angemessene Verbraucherbeteiligung", "Inwiefern gleichen die weitergegebenen Vorteile die Nachteile für die betroffenen Verbraucher aus?"),
        c("Unerlässlichkeit", "Weshalb sind gerade die beanstandeten Beschränkungen zur Erreichung der Vorteile notwendig?"),
        c("Restwettbewerb", "Warum bleibt für einen wesentlichen Teil der betroffenen Waren wirksamer Wettbewerb möglich?")),
      branch("Gruppenfreistellung", c("Anwendungsbereich und Grenzen", "Welche nach Abs. 2 entsprechend geltende Gruppenfreistellungsverordnung erfasst die Vereinbarung und sind deren Voraussetzungen, Marktanteilsschwellen, Kernbeschränkungen und zeitliche Geltung gewahrt?"))));
  gwb("3", "Mittelstandskartell", "die Voraussetzungen der gesetzlichen Sonderregel zur Rationalisierung erfüllt sind", "Die geprüfte Vereinbarung oder der Beschluss erfüllt nach § 3 die Voraussetzungen des § 2 Abs. 1.",
    c("Beteiligte und Gegenstand", "Liegt eine Vereinbarung konkurrierender Unternehmen oder ein Beschluss einer Unternehmensvereinigung vor, der wirtschaftliche Vorgänge durch zwischenbetriebliche Zusammenarbeit rationalisiert?"),
    c("Marktwirkung", "Warum wird der Wettbewerb auf dem relevanten Markt nicht wesentlich beeinträchtigt?"),
    c("Förderung kleiner oder mittlerer Unternehmen", "Wodurch dient die Kooperation der Verbesserung der Wettbewerbsfähigkeit kleiner oder mittlerer Unternehmen?"));
  gwb("18", "Einzelmarktbeherrschung", "das Unternehmen als Anbieter oder Nachfrager den relevanten Markt beherrscht", "Eine marktbeherrschende Stellung des geprüften Unternehmens ist dargelegt.", market,
    choose("Marktstellung", "Welche Alternative des § 18 Abs. 1 liegt vor?",
      branch("Ohne Wettbewerber", c("Alleinstellung", "Welche Umstände und Marktdaten belegen, dass kein anderer Anbieter oder Nachfrager auf demselben Markt tätig ist?")),
      branch("Kein wesentlicher Wettbewerb", c("Wettbewerbsdruck", "Warum beschränken tatsächliche oder potenzielle Wettbewerber das Unternehmen nicht wesentlich?")),
      branch("Überragende Marktstellung", c("Gesamtwürdigung", "Welche Bedeutung haben Marktanteil, Finanzkraft, Marktzutritt, Ausweichmöglichkeiten und gegebenenfalls Daten, Netzwerkeffekte und Vermittlungsmacht? Welche Tatsachen tragen oder widerlegen die Vermutung ab 40 Prozent Marktanteil?"))));
  gwb("19", "Missbrauch einer marktbeherrschenden Stellung", "ein marktbeherrschendes Unternehmen seine Stellung missbraucht", "Ein Missbrauch der marktbeherrschenden Stellung ist nach der gewählten Fallgruppe dargelegt.",
    c("Marktbeherrschung", "Welches Unternehmen beherrscht den abgegrenzten Markt allein oder gemeinsam mit anderen?", "GWB:18"),
    choose("Missbrauchstatbestand", "Welches Marktverhalten wird beanstandet?",
      branch("Behinderung oder Ungleichbehandlung", c("Unternehmerische Beeinträchtigung", "Welche unmittelbare oder mittelbare Behinderung oder Ungleichbehandlung gegenüber gleichartigen Unternehmen liegt vor?"),
        c("Bewertung", "Weshalb ist die Behinderung bei Abwägung der Interessen unbillig oder fehlt ein sachlicher Grund für die Ungleichbehandlung?")),
      branch("Missbräuchliche Entgelte oder Bedingungen", c("Wettbewerbsvergleich", "Welche Entgelte oder Bedingungen weichen von denen ab, die bei wirksamem Wettbewerb mit hoher Wahrscheinlichkeit bestünden? Welche Vergleichsmärkte und Strukturunterschiede sind belegt?")),
      branch("Abweichung auf Vergleichsmärkten", c("Eigene Vergleichskonditionen", "Wo fordert das Unternehmen selbst von gleichartigen Abnehmern auf vergleichbaren Märkten günstigere Entgelte oder Bedingungen und weshalb fehlt ein sachlicher Grund?")),
      branch("Belieferungs- oder Zugangsverweigerung", c("Objektive Notwendigkeit", "Welche Leistung gegen angemessenes Entgelt wird verweigert und warum ist sie für Tätigkeiten auf dem vor- oder nachgelagerten Markt objektiv notwendig?"),
        c("Gefahr für den Wettbewerb", "Warum droht die Weigerung wirksamen Wettbewerb auf diesem Markt auszuschalten und weshalb fehlt eine sachliche Rechtfertigung?")),
      branch("Forderung eines Vorteils", c("Fehlende Rechtfertigung", "Welcher Vorteil wird ohne sachlichen Grund gefordert? Sind die Begründung nachvollziehbar und Vorteil und Grund verhältnismäßig?"))));
  gwb("20", "Behinderung oder Diskriminierung bei relativer Marktmacht", "ein Unternehmen ein abhängiges Unternehmen entgegen § 20 Abs. 1 behindert oder diskriminiert", "Der geprüfte Behinderungs- oder Diskriminierungstatbestand greift bei relativer Marktmacht.",
    choose("Abhängigkeit", "Worin liegt die relative Marktmacht?",
      branch("Angebot oder Nachfrage", c("Fehlende Ausweichmöglichkeiten", "Weshalb bestehen für das andere Unternehmen bei diesen Waren oder Leistungen keine ausreichenden und zumutbaren Ausweichmöglichkeiten?"),
        c("Machtungleichgewicht", "Welche Tatsachen tragen ein deutliches Ungleichgewicht zur Gegenmacht des anderen Unternehmens?")),
      branch("Vermittlung auf mehrseitigem Markt", c("Abhängigkeit vom Vermittler", "Weshalb hängt der Zugang zu Beschaffungs- oder Absatzmärkten von dieser Vermittlungsleistung ab und weshalb fehlt eine ausreichende und zumutbare Alternative?"))),
    c("Verhalten nach § 19 Abs. 2 Nr. 1", "Wie wird das abhängige Unternehmen unmittelbar oder mittelbar unbillig behindert oder ohne sachlich gerechtfertigten Grund anders als gleichartige Unternehmen behandelt?"));
  gwb("21", "Boykottaufruf", "die Aufforderung zu einer Liefer- oder Bezugssperre nach § 21 Abs. 1 verboten ist", "Die Voraussetzungen eines verbotenen Boykottaufrufs sind dargelegt.",
    c("Beteiligte", "Welches Unternehmen oder welche Unternehmensvereinigung wendet sich an welches andere Unternehmen oder welche andere Unternehmensvereinigung?"),
    c("Aufforderung", "Welche Erklärung fordert den Adressaten zu einer bestimmten Liefer- oder Bezugssperre auf?"),
    c("Unbillige Beeinträchtigung", "Welches bestimmte Unternehmen soll dadurch beeinträchtigt werden und aus welchen Umständen folgt die Absicht einer nach Interessenabwägung unbilligen Beeinträchtigung?"));
  const legalBasis = choose("Verletzte Regel", "Welcher kartellrechtliche Verstoß trägt das Begehren?",
    branch("Kartellverbot", c("Koordinierung", "Welche koordinierte Wettbewerbsbeschränkung erfüllt § 1?", "GWB:1"),
      c("Keine Freistellung", "Welche Prüfung ergibt, dass keine Einzelfreistellung, Gruppenfreistellung oder Sonderregel eingreift?")),
    branch("Missbrauch von Marktmacht", c("Missbrauch", "Welches konkrete Verhalten fällt unter das Verbot des § 19?", "GWB:19")),
    branch("Relative Marktmacht", c("Abhängigkeit und Verhalten", "Welcher Verstoß ist bei relativer Marktmacht festgestellt?", "GWB:20")),
    branch("Sonstiges Verbot oder Verfügung", c("Reichweite", "Welche weitere Vorschrift des ersten Teils, Art. 101 oder 102 AEUV, Art. 5, 6 oder 7 DMA oder welche Verfügung der Kartellbehörde bindet den Anspruchsgegner?"),
      c("Tatbestandsmäßige Zuwiderhandlung", "Welche konkreten Tatsachen erfüllen die maßgebenden Merkmale oder verletzen das konkrete Verfügungsgebot?")));
  const claimant = choose("Anspruchsteller", "Wer macht den kartellrechtlichen Abwehranspruch geltend?",
    branch("Betroffener Marktteilnehmer", c("Eigene Beeinträchtigung", "Weshalb wird der Anspruchsteller als Mitbewerber oder sonstiger Marktbeteiligter durch die bezeichnete Zuwiderhandlung beeinträchtigt oder bei drohendem Verstoß konkret bedroht?")),
    branch("Anspruchsberechtigte Einrichtung", c("Verbandsbefugnis", "Welche Einrichtung des § 33 Abs. 4 macht den Anspruch geltend und welche Tatsachen belegen ihre gesetzlich geforderte Qualifikation?")));
  gwb("33", "Kartellrechtlicher Unterlassungsanspruch", "der Anspruchsteller Unterlassung der bezeichneten Zuwiderhandlung verlangen kann", "Der Unterlassungsanspruch ist für das konkret bezeichnete Verhalten dargelegt.", claimant,
    choose("Begehungsgefahr", "Ist das verbotene Verhalten bereits verwirklicht?",
      branch("Wiederholung", legalBasis, c("Wiederholungsgefahr", "Weshalb ist nach der schon begangenen Zuwiderhandlung eine Wiederholung weiterhin zu besorgen?")),
      branch("Erstmalige Begehung", c("Drohende Zuwiderhandlung", "Welche konkreten Anhaltspunkte zeigen, dass der Anspruchsgegner in absehbarer Zeit einen bestimmten Verstoß nach Abs. 1 begehen wird? Welche Merkmale dieses Verstoßes wären erfüllt?"))));
  gwb("33", "Beseitigung einer kartellrechtlichen Beeinträchtigung", "der Anspruchsteller Beseitigung der fortdauernden Beeinträchtigung verlangen kann", "Die Voraussetzungen eines Beseitigungsanspruchs sind für den fortdauernden Zustand dargelegt.", claimant, legalBasis,
    c("Fortdauer und Abhilfe", "Welche durch die Zuwiderhandlung verursachte Beeinträchtigung besteht fort und inwiefern ist die konkret verlangte Abhilfe zu ihrer Beseitigung geeignet und möglich?"));
  gwb("33a", "Schadensersatz wegen eines Kartellrechtsverstoßes", "der Anspruchsteller vom Rechtsverletzer Ersatz seines individuellen Schadens verlangen kann", "Der kartellrechtliche Schadensersatzanspruch ist im geprüften Umfang dargelegt.",
    choose("Feststellung des Verstoßes", "Wie wird der anspruchsbegründende Verstoß dargelegt?",
      branch("Eigenständiger Nachweis", legalBasis),
      branch("Bindende Feststellung", c("Reichweite der Entscheidung", "Welche bestands- oder rechtskräftige Entscheidung stellt gerade den geltend gemachten Verstoß des Anspruchsgegners verbindlich fest?", "GWB:33b"))),
    c("Vorsatz oder Fahrlässigkeit", "Welche Umstände belegen, dass der Rechtsverletzer den Verstoß schuldhaft begangen hat?"),
    c("Individuelle Betroffenheit", "Welche eigenen Geschäfte oder Marktpositionen des Geschädigten sind sachlich, räumlich und zeitlich mit dem Verstoß verknüpft? Greift die widerlegliche Vermutung nach Abs. 2 Satz 4?"),
    c("Kausaler Vermögensschaden", "Wie stünde der Anspruchsteller ohne den Verstoß? Greift die widerlegliche Vermutung kartellbedingter Schäden und welche fallbezogenen Tatsachen ermöglichen die Bemessung nach § 287 ZPO?"),
    c("Verbleibender Betrag", "In welcher Höhe verbleibt der zurechenbare Verlust nach einer etwaigen Schadensabwälzung und unter Berücksichtigung entgangenen Gewinns?", "GWB:33c"));
  gwb("33b", "Bindungswirkung einer Verstoßfeststellung", "das Gericht im Schadensersatzverfahren an die Verstoßfeststellung gebunden ist", "Die Verstoßfeststellung bindet das Schadensersatzgericht in ihrer sachlichen, zeitlichen und persönlichen Reichweite.",
    c("Schadensersatzverfahren", "Welcher Schadensersatzanspruch wegen eines von § 33b erfassten Verstoßes ist Gegenstand des Verfahrens?"),
    c("Bestands- oder rechtskräftige Entscheidung", "Welche vom Gesetz erfasste Behörde oder welches Gericht hat den Verstoß verbindlich festgestellt? Bei DMA-Bezug ist auch der bestandskräftige Benennungsbeschluss zu prüfen."),
    c("Deckungsgleicher Gegenstand", "Welche notwendigen tatsächlichen und rechtlichen Feststellungen zum Verstoß erfassen den Anspruchsgegner und den maßgebenden Zeitraum?"));
  gwb("33c", "Schadensabwälzung beim unmittelbaren Abnehmer", "der dem unmittelbaren Abnehmer entstandene Preisaufschlagschaden durch Weitergabe ausgeglichen ist", "Der ursprüngliche Preisaufschlagschaden ist im festgestellten Umfang ausgeglichen. Ein durch die Weitergabe verursachter entgangener Gewinn ist gesondert zu bewerten.",
    c("Kartellbedingter Preisaufschlag", "Welcher vom Verstoß verursachte Preisaufschlag hat den Erwerb verteuert?", "GWB:33a"),
    c("Tatsächliche Weitergabe", "Welchen Teil hat der Abnehmer tatsächlich durch einen höheren Preis an seine Abnehmer weitergegeben? Die bloße Weiterveräußerung reicht dafür nicht aus."),
    c("Umfang", "Welcher Ausgleich folgt aus Mengen, Zeiträumen und Preisänderungen unter Berücksichtigung der Schätzung nach Abs. 5?"));
  gwb("33c", "Vermutung der Weitergabe an mittelbare Abnehmer", "zugunsten des mittelbaren Abnehmers die Weitergabe des Preisaufschlags dem Grunde nach vermutet wird", "Für den mittelbaren Abnehmer greift die Vermutung einer Weitergabe dem Grunde nach.",
    c("Erfasster Verstoß", "Welcher Verstoß gegen § 1 oder § 19 GWB oder gegen Art. 101 oder 102 AEUV ist nachgewiesen?"),
    c("Aufschlag für unmittelbaren Abnehmer", "Warum hat gerade dieser Verstoß zu einem Preisaufschlag für den unmittelbaren Abnehmer geführt?"),
    c("Passender Erwerb", "Welche erworbenen Waren oder Leistungen waren Gegenstand des Verstoßes, sind daraus hervorgegangen oder enthalten betroffene Waren bzw. Leistungen?"),
    c("Keine Entkräftung", "Warum greift der Einwand aus Abs. 3 einer glaubhaft gemachten fehlenden oder unvollständigen Weitergabe nicht durch?"));
  gwb("33d", "Gesamtschuldnerische Haftung", "mehrere Beteiligte gesamtschuldnerisch zum Schadensersatz verpflichtet sind", "Die bezeichneten Beteiligten haften im geprüften Umfang als Gesamtschuldner.",
    c("Gemeinschaftlicher Verstoß", "Welche Rechtsverletzer begingen den schuldhaften Verstoß gemeinschaftlich und welche Tatsachen tragen die Zurechnung?"),
    c("Gemeinsamer Schaden", "Welcher Schaden ist gerade aus diesem Verstoß für den Anspruchsteller entstanden?", "GWB:33a"),
    c("Haftungsumfang", "In welchem Umfang greifen gegebenenfalls die Sonderregelungen für kleine und mittlere Unternehmen nach Abs. 3 bis 5, Kronzeugen nach § 33e oder Vergleiche nach § 33f?"));
  gwb("33g", "Herausgabe von Beweismitteln für den Schadensersatzanspruch", "der Anspruchsteller die bezeichneten Beweismittel nach § 33g Abs. 1 verlangen kann", "Der Herausgabeanspruch ist für die konkret bezeichneten Beweismittel im geprüften Umfang dargelegt.",
    c("Plausibler Schadensersatzanspruch", "Welche Tatsachen und Unterlagen machen einen eigenen Anspruch nach § 33a Abs. 1 glaubhaft?", "GWB:33a"),
    c("Besitz, Erforderlichkeit und Bestimmtheit", "Wer besitzt welche für die Anspruchserhebung erforderlichen Beweismittel? Sind sie so genau bezeichnet, wie es nach zumutbarer Recherche möglich ist?"),
    c("Verhältnismäßigkeit und Schutzgrenzen", "Weshalb ist die Herausgabe nach Interessenabwägung verhältnismäßig? Prüfe insbesondere Geheimnisschutz, Kronzeugenerklärungen, Vergleichsausführungen, Schutz behördlicher Verfahren und Zeugnisverweigerungsrechte."));
  gwb("33h", "Ablauf der kartellrechtlichen Verjährungsfrist", "der Abwehr- oder Schadensersatzanspruch nach § 33h verjährt ist", "Für den bezeichneten Anspruch ist mindestens eine maßgebliche Verjährungsfrist abgelaufen.",
    c("Erfasster Anspruch und Übergangsrecht", "Liegt ein Anspruch nach § 33 Abs. 1 oder § 33a Abs. 1 vor und welche Gesetzesfassung ist für seinen Entstehungszeitraum maßgeblich?"),
    choose("Frist", "Welche Frist soll abgelaufen sein?",
      branch("Fünf Jahre", c("Kenntnisabhängiger Beginn", "Mit Schluss welchen Jahres waren Anspruch entstanden und Verstoß beendet, und hatte der Berechtigte die erforderliche Kenntnis oder grob fahrlässige Unkenntnis von Umständen, Verstoß und Identität?")),
      branch("Zehn Jahre", c("Kenntnisunabhängiger Beginn", "Zu welchem Zeitpunkt waren der Anspruch entstanden und der Verstoß beendet?")),
      branch("Dreißig Jahre", c("Schadensauslösender Verstoß", "Wann ereignete sich der Verstoß, der den Schaden ausgelöst hat?"))),
    c("Hemmung und tatsächlicher Ablauf", "Welche Verfahren oder Maßnahmen nach Abs. 6 oder sonstigen Vorschriften beeinflussen den Fristlauf, wann endet die Hemmung und wann lief die Frist ab?"));
  gwb("34a", "Vorteilsabschöpfung durch Verbände", "die anspruchsberechtigte Stelle Herausgabe des wirtschaftlichen Vorteils an den Bundeshaushalt verlangen kann", "Der Anspruch auf Herausgabe des wirtschaftlichen Vorteils an den Bundeshaushalt ist im geprüften Umfang dargelegt.",
    c("Anspruchsberechtigte Stelle", "Welche Stelle ist nach § 33 Abs. 4 zur Geltendmachung eines Unterlassungsanspruchs berechtigt?", "GWB:33"),
    c("Vorsätzlicher Verstoß", "Welchen Verstoß im Sinne von § 34 Abs. 1 beging der Anspruchsgegner vorsätzlich?"),
    c("Wirtschaftlicher Vorteil", "Welcher Vorteil entstand dem Verletzer gerade dadurch zulasten einer Vielzahl von Abnehmern oder Anbietern?"),
    c("Verbleibender Abschöpfungsbetrag", "In welchem Umfang hat die Kartellbehörde keine Abschöpfung nach Abs. 1 angeordnet und welche Leistungen sind nach Abs. 2 anzurechnen?"));
  Object.assign(window.KLICK_PFADE ||= {}, paths);
})();
