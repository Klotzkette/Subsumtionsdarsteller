// Materielles Strafrecht und Strafverfahren. Jeder Pfad hat ein eigenes, begrenztes Prüfungsziel.
(() => {
  "use strict";
  const paths = { StGB: {}, StPO: {} };
  const c = (label, question, ref) => ref ? {label, question, ref} : {label, question};
  const either = (label, ...any) => ({label, question: "Welche Alternative trägt die rechtliche Einordnung?", any});
  function path(law, id, title, proposition, conclusion, ...checks) {
    (paths[law][id] ||= []).push({title, obersatz: "Zu prüfen ist, ob " + proposition + ".", conclusion, checks});
  }
  const stgb = (...args) => path("StGB", ...args);
  const stpo = (...args) => path("StPO", ...args);
  const intent = c("Vorsatz zur Tatzeit", "Welche Tatsachen belegen Wissen und Wollen hinsichtlich der objektiven Tatbestandsmerkmale bei der Tat?", "StGB:15");
  const injury = either("Körperverletzungserfolg",
    c("Körperliche Misshandlung", "Welche üble, unangemessene Behandlung beeinträchtigte das körperliche Wohlbefinden oder die körperliche Unversehrtheit mehr als nur unerheblich?"),
    c("Gesundheitsschädigung", "Welcher krankhafte Zustand wurde hervorgerufen oder gesteigert?"));
  const attribution = c("Kausalität und objektive Zurechnung", "Wodurch hat das Verhalten den Erfolg verursacht? Welches rechtlich missbilligte Risiko hat sich gerade im Erfolg verwirklicht?");
  stgb("12", "Einordnung als Verbrechen", "der Tatbestand ein Verbrechen bezeichnet", "Der geprüfte Tatbestand ist als Verbrechen eingeordnet.",
    c("Gesetzliche Regelstrafdrohung", "Welches Mindestmaß sieht der einschlägige Tatbestand vor? Allgemeine Milderungen und Schärfungen sowie besonders schwere und minder schwere Fälle bleiben nach Abs. 3 außer Betracht."),
    c("Mindestmaß", "Beträgt das Mindestmaß der angedrohten Freiheitsstrafe mindestens ein Jahr?"));
  stgb("13", "Einstehenmüssen für einen Erfolg durch Unterlassen", "der Erfolg eines bestimmten Tatbestands dem Unterlassen zugerechnet werden kann", "Die besonderen Voraussetzungen einer Erfolgszurechnung durch Unterlassen sind nach dem eingegebenen Sachverhalt erfüllt.",
    c("Tatbestandsmäßiger Erfolg", "Welcher vom jeweiligen Erfolgsdelikt erfasste Erfolg ist eingetreten?"),
    c("Garantenstellung", "Aus welcher konkreten Rechtspflicht musste die Person für die Abwendung gerade dieses Erfolgs einstehen?"),
    c("Unterlassene mögliche Handlung", "Welche gebotene Handlung konnte die Person in der konkreten Situation tatsächlich ausführen?"),
    c("Vermeidbarkeit und Zurechnung", "Hätte die Handlung den Erfolg mit an Sicherheit grenzender Wahrscheinlichkeit abgewendet und realisierte sich das von der Pflicht erfasste Risiko?"),
    c("Entsprechungsklausel", "Warum entspricht das Unterlassen der Verwirklichung des gesetzlichen Tatbestands durch ein Tun?"));
  stgb("15", "Vorsatz hinsichtlich der Tatbestandsmerkmale", "die Person bei Tatbegehung vorsätzlich handelte", "Die Angaben tragen den geprüften Tatbestandsvorsatz.",
    c("Kenntnis", "Welche Umstände kannte die Person bei Begehung der Tat? Hielt sie die Tatbestandsverwirklichung mindestens für möglich?"),
    c("Willenselement", "Woraus folgt bei Gesamtwürdigung, dass die Person die Tatbestandsverwirklichung wenigstens billigend in Kauf nahm? Ein Vertrauen auf das Ausbleiben des Erfolgs ist zu würdigen."),
    c("Erforderliche Vorsatzform", "Genügt bedingter Vorsatz oder verlangt die konkrete Norm hinsichtlich eines Merkmals Absicht oder Wissentlichkeit? Wie ist die geforderte Form belegt?"));
  stgb("16", "Tatbestandsirrtum nach Abs. 1", "ein Irrtum über einen Tatumstand den Vorsatz ausschließt", "Der Vorsatz hinsichtlich dieses Tatbestands entfällt. Eine ausdrücklich strafbare Fahrlässigkeitstat bleibt gesondert zu prüfen.",
    c("Gesetzliches Merkmal", "Welcher tatsächliche oder normativ geprägte Umstand gehört zum gesetzlichen Tatbestand?"),
    c("Fehlende Kenntnis bei Begehung", "Welche Vorstellung hatte die Person bei der Tat und worin lag die Unkenntnis dieses Umstands oder seiner sozialen Bedeutung?"));
  stgb("17", "Unvermeidbarer Verbotsirrtum", "die Person wegen eines unvermeidbaren Verbotsirrtums ohne Schuld handelte", "Bei der geprüften Tat entfällt die Schuld nach § 17 Satz 1.",
    c("Fehlende Unrechtseinsicht", "Weshalb fehlte bei Begehung das Bewusstsein, mit dem Verhalten rechtliches Unrecht zu tun?"),
    c("Unvermeidbarkeit", "Weshalb konnte die Person auch bei der nach ihren Fähigkeiten und den Umständen gebotenen Gewissensanspannung und Erkundigung das Unrecht nicht erkennen?"));
  stgb("19", "Schuldunfähigkeit eines Kindes", "die Person bei Begehung der Tat nach § 19 schuldunfähig war", "Für diese Tat liegt altersbedingte Schuldunfähigkeit vor.",
    c("Tatzeit", "Auf welchen Begehungszeitpunkt kommt es an?"),
    c("Alter", "Ergibt der Vergleich von Geburtstag und Tatzeit, dass die Person das vierzehnte Lebensjahr noch nicht vollendet hatte?"));
  stgb("20", "Schuldunfähigkeit bei der Tat", "die Person infolge eines Merkmals des § 20 ohne Schuld handelte", "Die geprüften Tatsachen tragen die Voraussetzungen der Schuldunfähigkeit nach § 20.",
    c("Eingangsmerkmal", "Welches gesetzliche Eingangsmerkmal lag zur Tatzeit vor und welche tatsächlichen Befunde tragen die Einordnung?"),
    either("Auswirkung auf die konkrete Tat", c("Einsichtsunfähigkeit", "Warum war die Person gerade wegen dieses Merkmals unfähig, das Unrecht der konkreten Tat einzusehen?"),
      c("Steuerungsunfähigkeit", "Warum war die Person gerade wegen dieses Merkmals unfähig, nach vorhandener Unrechtseinsicht zu handeln?")));
  stgb("21", "Erheblich verminderte Schuldfähigkeit", "eine Strafmilderung wegen erheblicher Verminderung der Schuldfähigkeit in Betracht kommt", "Eine Milderung nach § 49 Abs. 1 kommt in Betracht. Die Entscheidung darüber obliegt dem Gericht.",
    c("Gesetzliches Eingangsmerkmal", "Welches in § 20 beschriebene Merkmal ist bezogen auf die Tatzeit belegt?"),
    either("Tatbezogene erhebliche Verminderung", c("Steuerungsfähigkeit", "Warum war die Fähigkeit, nach der Unrechtseinsicht zu handeln, erheblich vermindert?"),
      c("Einsichtsfähigkeit", "Warum war die Einsichtsfähigkeit erheblich vermindert und fehlte der Person infolgedessen tatsächlich die Unrechtseinsicht?")),
    c("Abgrenzung zur Schuldunfähigkeit", "Welche Feststellungen lassen eine vollständige Aufhebung der maßgebenden Fähigkeit ausscheiden?"));
  stgb("22", "Versuch eines Delikts", "das Verhalten die Versuchsschwelle des § 22 erreicht hat", "Tatentschluss und unmittelbares Ansetzen sind für das bezeichnete Delikt dargelegt.",
    c("Tatentschluss", "Welche Vorstellungen und gegebenenfalls besonderen Absichten umfassten sämtliche Merkmale des beabsichtigten Delikts?", "StGB:15"),
    c("Unmittelbares Ansetzen", "Weshalb war nach der Vorstellung der Person die Schwelle zum unmittelbaren Beginn der Tatbestandsverwirklichung überschritten?"));
  stgb("23", "Gesetzliche Versuchsstrafbarkeit", "das Gesetz den Versuch des konkreten Delikts unter Strafe stellt", "Für den geprüften Tatbestand gibt es eine gesetzliche Versuchsstrafbarkeit.",
    either("Deliktsart", c("Verbrechen", "Handelt es sich nach der Regelstrafdrohung um ein Verbrechen?", "StGB:12"),
      c("Vergehen mit ausdrücklicher Versuchsstrafbarkeit", "Welche Bestimmung ordnet die Strafbarkeit des Versuchs dieses Vergehens ausdrücklich an?")));
  stgb("24", "Rücktritt vom Versuch bei einer allein handelnden Person", "ein strafbefreiender Rücktritt vom Versuch nach § 24 Abs. 1 vorliegt", "Für den geprüften Versuch greift der persönliche Strafaufhebungsgrund des Rücktritts.",
    c("Rücktrittsfähiger Versuch", "Welches Delikt war versucht und noch nicht vollendet? Warum war der Versuch nach Vorstellung der Person nicht fehlgeschlagen?", "StGB:22"),
    either("Rücktrittsleistung", c("Aufgabe der weiteren Ausführung", "War der Versuch nach dem Rücktrittshorizont unbeendet und gab die Person die weitere Ausführung endgültig auf?"),
      c("Verhinderung der Vollendung", "Hat die Person die Vollendung des beendeten Versuchs durch ihr Verhalten verhindert?"),
      c("Ernsthaftes Bemühen", "Blieb die Vollendung ohne ihr Zutun aus und bemühte sie sich ernsthaft um deren Verhinderung?")),
    c("Freiwilligkeit", "Welche Umstände sprechen für eine autonome Entscheidung zur Rückkehr in die Legalität?"));
  stgb("25", "Gemeinschaftliche Begehung nach Abs. 2", "ein Tatbeitrag der Person im Wege der Mittäterschaft zugerechnet werden kann", "Eine mittäterschaftliche Zurechnung kommt für die vom gemeinsamen Tatplan erfassten Beiträge in Betracht.",
    c("Gemeinsamer Tatplan", "Worin bestand der vor oder während der Tat gefasste gemeinsame Entschluss?"),
    c("Gemeinsame Tatausführung", "Welche Bedeutung hatte der eigene Beitrag nach einer Gesamtwürdigung, insbesondere nach Tatinteresse, Umfang der Beteiligung und Tatherrschaft oder Willen hierzu?"),
    c("Reichweite", "Welche Beiträge lagen im gemeinsamen Plan und welche persönlichen Tatbestandsmerkmale müssen bei der Person selbst vorliegen?"));
  stgb("26", "Anstiftung", "die Voraussetzungen einer Anstiftung vorliegen", "Die Merkmale der Anstiftung sind für die bezeichnete Haupttat dargelegt.",
    c("Vorsätzliche rechtswidrige Haupttat", "Welche bestimmte vorsätzlich begangene und rechtswidrige Tat einer anderen Person ist belegt?"),
    c("Bestimmen", "Weshalb geht der Entschluss zur Haupttat auf den Einfluss der geprüften Person zurück?"),
    c("Doppelter Vorsatz", "Welche Feststellungen tragen den Vorsatz hinsichtlich Bestimmen und wesentlicher Merkmale der konkreten Haupttat?", "StGB:15"));
  stgb("27", "Beihilfe", "die Voraussetzungen einer Beihilfe vorliegen", "Die Merkmale einer Beihilfe zur konkret bezeichneten Tat sind dargelegt.",
    c("Vorsätzliche rechtswidrige Haupttat", "Welche vorsätzlich begangene und rechtswidrige Haupttat einer anderen Person ist festgestellt?"),
    c("Hilfeleistung", "Welcher festgestellte Beitrag hat die konkrete Tat objektiv unterstützt?"),
    c("Doppelter Vorsatz", "Wusste und wollte die Person die Unterstützung sowie die wesentlichen Merkmale der Haupttat zumindest mit bedingtem Vorsatz?", "StGB:15"));
  stgb("32", "Rechtfertigung durch Notwehr oder Nothilfe", "die festgestellte Handlung durch Notwehr oder Nothilfe gerechtfertigt ist", "Für die geprüfte Handlung greift der Rechtfertigungsgrund des § 32.",
    c("Gegenwärtiger rechtswidriger Angriff", "Welches menschliche Verhalten bedrohte ein rechtlich geschütztes Interesse der Person oder eines anderen? Warum war der Angriff bei der Handlung gegenwärtig und rechtswidrig?"),
    c("Erforderlichkeit", "War die konkrete Verteidigung zur sofortigen Abwehr geeignet und stand ein gleich wirksames milderes Mittel zur Verfügung? Weshalb war sie das mildeste gleich wirksame Mittel?"),
    c("Gebotenheit", "Welche Umstände begründen die Gebotenheit der Verteidigung, auch im Hinblick auf mögliche sozialethische Einschränkungen?"),
    c("Subjektives Rechtfertigungselement", "Woraus ergeben sich Kenntnis der Angriffslage und Verteidigungswille?"));
  stgb("34", "Rechtfertigender Notstand", "die Handlung durch § 34 gerechtfertigt ist", "Die eingegebenen Feststellungen tragen einen rechtfertigenden Notstand.",
    c("Gegenwärtige Gefahr", "Welches Rechtsgut war zur Tatzeit gegenwärtig gefährdet?"),
    c("Nicht anders abwendbar", "Warum war die gewählte Handlung zur Abwehr geeignet und gab es keinen gleich wirksamen schonenderen Weg?"),
    c("Wesentliches Überwiegen", "Warum überwiegt bei Abwägung der widerstreitenden Interessen das geschützte Interesse wesentlich?"),
    c("Angemessenheit und Rettungswille", "Warum war das Mittel angemessen und weshalb handelte die Person in Kenntnis der Gefahr, um sie abzuwenden?"));
  stgb("35", "Entschuldigender Notstand", "die Voraussetzungen einer Entschuldigung nach § 35 Abs. 1 vorliegen", "Für die konkrete rechtswidrige Handlung kommt eine Entschuldigung nach § 35 Abs. 1 zum Tragen.",
    c("Gefahr für geschützte Person und Rechtsgut", "Bestand eine gegenwärtige Gefahr für Leben, Leib oder Freiheit der Person selbst, eines Angehörigen oder einer anderen nahestehenden Person?"),
    c("Gefahrabwendung", "War die Gefahr nicht anders abwendbar und wurde die rechtswidrige Tat begangen, um sie abzuwenden?"),
    c("Unzumutbarkeit der Hinnahme", "Warum war das Hinnehmen der Gefahr nach den Umständen trotz etwaiger Selbstverursachung oder eines besonderen Rechtsverhältnisses unzumutbar?"));
  stgb("77", "Berechtigung zum Strafantrag", "die betreffende Person zum Strafantrag berechtigt ist", "Die Antragsberechtigung für die geprüfte Tat ist dargelegt.",
    c("Antragsdelikt", "Aus welcher Strafvorschrift ergibt sich das Antragserfordernis?"),
    either("Antragsberechtigte Person", c("Verletzte Person", "Weshalb ist die Person in einem durch das Strafgesetz unmittelbar geschützten Interesse verletzt?"),
      c("Andere gesetzlich berechtigte Person", "Welche gesetzliche Regel trägt hier das eigene oder übergegangene Antragsrecht und sind deren besonderen Voraussetzungen erfüllt?")));
  stgb("77b", "Dreimonatige Antragsfrist", "der Strafantrag innerhalb der gesetzlichen Frist gestellt worden ist", "Der konkrete Strafantrag wahrt die ermittelte Antragsfrist.",
    c("Berechtigter und Kenntnis", "An welchem Tag erlangte dieser Antragsberechtigte Kenntnis von Tat und Person des Täters? Bei mehreren Berechtigten oder Beteiligten ist gesondert zu rechnen.", "StGB:77"),
    c("Fristende", "Welches Ende ergibt sich ab Ablauf dieses Tages unter Berücksichtigung von Samstag, Sonntag, Feiertag sowie gegebenenfalls Rechtsübergang bei Tod und Ruhen beim Sühneversuch?"),
    c("Rechtzeitiger Antrag", "Wann wurde der Antrag bei einer zuständigen Stelle angebracht? Waren Identität und Verfolgungswille sichergestellt?", "StPO:158"));
  stgb("223", "Vorsätzliche Körperverletzung · Tatbestand", "der Tatbestand der vorsätzlichen Körperverletzung zum Nachteil einer anderen Person erfüllt ist", "Die eingegebenen Tatsachen tragen den Tatbestand des § 223 Abs. 1.",
    c("Andere Person", "Wessen körperliche Unversehrtheit war betroffen?"), injury, attribution, intent);
  stgb("229", "Fahrlässige Körperverletzung · Tatbestand", "der tatbestandliche Erfolg einer fahrlässigen Körperverletzung zurechenbar ist", "Der objektive Fahrlässigkeitstatbestand des § 229 ist dargelegt.",
    c("Andere Person", "Welche andere Person ist betroffen?"), injury,
    c("Objektive Sorgfaltspflichtverletzung", "Welcher Sorgfaltsmaßstab galt in der Situation und welche konkrete Pflicht blieb unerfüllt?"),
    c("Objektive Vorhersehbarkeit und Zurechnung", "War der wesentliche Verlauf objektiv vorhersehbar? Beruht die Verletzung gerade auf dem pflichtwidrigen Verhalten und liegt sie im Schutzzweck der Pflicht?"));
  stgb("230", "Verfolgbarkeit einer Körperverletzung", "die besondere Verfolgungsvoraussetzung bei § 223 oder § 229 vorliegt", "Die besondere Verfolgungsvoraussetzung nach § 230 ist erfüllt.",
    c("Erfasste Tat", "Geht es um den Vorwurf nach § 223 oder § 229?"),
    either("Besondere Verfolgungsvoraussetzung", c("Wirksamer Strafantrag", "Wer stellte rechtzeitig einen wirksamen Strafantrag und ist er noch wirksam? Sind Besonderheiten für Angehörige oder Dienstvorgesetzte relevant?", "StGB:77b"),
      c("Besonderes öffentliches Interesse", "Hält die Strafverfolgungsbehörde wegen des besonderen öffentlichen Interesses ein Einschreiten von Amts wegen für geboten?")));
  stgb("242", "Diebstahl · Tatbestand", "die Merkmale eines vollendeten Diebstahls vorliegen", "Die eingegebenen Feststellungen tragen den Tatbestand des § 242 Abs. 1.",
    c("Fremde bewegliche Sache", "Welcher körperliche und bewegliche Gegenstand stand zumindest auch im Eigentum eines anderen?"),
    c("Wegnahme", "Wie wurde fremder Gewahrsam gegen oder ohne den Willen des bisherigen Inhabers gebrochen und neuer Gewahrsam begründet?"),
    intent,
    c("Zueignungsabsicht", "Welche Tatsachen sprechen für die Absicht zumindest vorübergehender Aneignung für sich oder einen Dritten und zumindest bedingten Vorsatz dauernder Enteignung?"),
    c("Rechtswidrigkeit der erstrebten Zueignung", "Warum bestand kein fälliger und einredefreier Anspruch auf Übereignung gerade dieser Sache, und inwiefern war das vom Vorsatz umfasst?"));
  stgb("246", "Unterschlagung · Tatbestand", "eine rechtswidrige Zueignung nach § 246 Abs. 1 vorliegt", "Der Tatbestand der Unterschlagung ist dargelegt. Die gesetzliche Subsidiarität ist beim Zusammentreffen mit anderen Strafvorschriften gesondert zu prüfen.",
    c("Fremde bewegliche Sache", "Welcher bewegliche Gegenstand stand zumindest auch im Eigentum eines anderen?"),
    c("Zueignung", "Welches von außen erkennbare Verhalten trägt die Zueignung für die Person selbst oder einen Dritten?"),
    c("Rechtswidrige Zueignung", "Warum widersprach die Zueignung der Eigentumsordnung und bestand kein durchsetzbarer Übereignungsanspruch gerade an dieser Sache?"), intent);
  stgb("248a", "Verfolgbarkeit bei geringwertiger Sache", "bei Diebstahl oder Unterschlagung einer geringwertigen Sache die besondere Verfolgungsvoraussetzung erfüllt ist", "Der Strafverfolgung steht das Antragserfordernis des § 248a im geprüften Fall nicht entgegen.",
    c("Erfasste Tat", "Geht es um § 242 oder § 246 und war die Sache zum maßgeblichen Zeitpunkt nach ihrem objektiven Verkehrswert geringwertig?"),
    either("Verfolgungsvoraussetzung", c("Wirksamer Strafantrag", "Liegt ein wirksamer und rechtzeitiger Strafantrag vor?", "StGB:77b"),
      c("Besonderes öffentliches Interesse", "Hält die zuständige Behörde ein Einschreiten von Amts wegen wegen des besonderen öffentlichen Interesses für geboten?")));
  stgb("263", "Betrug · Tatbestand", "die Merkmale eines vollendeten Betrugs vorliegen", "Die eingegebenen Feststellungen tragen den Tatbestand des § 263 Abs. 1.",
    c("Täuschung über Tatsachen", "Welche überprüfbare Tatsache wurde ausdrücklich oder schlüssig falsch dargestellt oder pflichtwidrig verschwiegen? Bei einem Unterlassen ist die Einstandspflicht zu klären."),
    c("Irrtum", "Welche durch die Täuschung erregte oder aufrechterhaltene Fehlvorstellung hatte die getäuschte natürliche Person?"),
    c("Vermögensverfügung", "Welches irrtumsbedingte Handeln, Dulden oder Unterlassen wirkte unmittelbar vermögensmindernd? Bei verschiedenen Personen ist die Verfügung dem geschädigten Vermögen zuzuordnen."),
    c("Vermögensschaden", "Welches objektiv bezifferbare wirtschaftliche Minus verbleibt beim Vergleich des Vermögens vor und nach der Verfügung unter Einbeziehung eines unmittelbaren Gegenwerts?"),
    intent, c("Bereicherungsabsicht und Stoffgleichheit", "Welchen eigenen oder fremden rechtswidrigen Vorteil strebte die Person an? Entspricht dieser unmittelbar dem Schaden und umfasst der Vorsatz seine Rechtswidrigkeit?"));
  stgb("303", "Sachbeschädigung · Abs. 1", "der Tatbestand einer vorsätzlichen Sachbeschädigung nach Abs. 1 vorliegt", "Die geprüften Merkmale des § 303 Abs. 1 sind dargelegt.",
    c("Fremde Sache", "Welcher körperliche Gegenstand gehört zumindest auch einer anderen Person?"),
    either("Taterfolg", c("Beschädigung", "Welche nicht nur unerhebliche Beeinträchtigung der Substanz oder bestimmungsgemäßen Brauchbarkeit ist festgestellt?"),
      c("Zerstörung", "Wodurch ist die bestimmungsgemäße Brauchbarkeit vollständig aufgehoben worden?")), attribution, intent);

  stpo("52", "Zeugnisverweigerungsrecht von Angehörigen", "der Zeuge das Zeugnis nach § 52 verweigern darf", "Für den Zeugen besteht im geprüften Verfahren ein Zeugnisverweigerungsrecht.",
    c("Zeugenstellung", "In welchem Verfahren soll die Person als Zeuge über eine andere beschuldigte Person aussagen?"),
    c("Gesetzliche Nähebeziehung", "Auf welche der in Abs. 1 genannten Beziehungen zum Beschuldigten stützt sich das Recht und wann bestand sie?"));
  stpo("55", "Auskunftsverweigerung bei Verfolgungsgefahr", "der Zeuge die Auskunft auf eine bestimmte Frage verweigern darf", "Das Auskunftsverweigerungsrecht erfasst die geprüfte Frage.",
    c("Konkrete Frage", "Zu welcher bestimmten Frage wird der Zeuge um Auskunft ersucht?"),
    c("Verfolgungsgefahr", "Welche tatsächlichen Anhaltspunkte zeigen, dass die wahrheitsgemäße Antwort dem Zeugen oder einem in § 52 Abs. 1 bezeichneten Angehörigen Gefahr der Verfolgung wegen einer Straftat oder Ordnungswidrigkeit bringen würde?", "StPO:52"));
  stpo("136", "Rechtsbelehrung bei erster richterlicher Beschuldigtenvernehmung", "die zentralen Belehrungspflichten über Tatvorwurf, Aussagefreiheit und Verteidigerkonsultation erfüllt wurden", "Die geprüften Belehrungen zu Tatvorwurf, Aussagefreiheit und Verteidigerkonsultation sind dokumentiert.",
    c("Beschuldigtenvernehmung", "Welche Person wurde wann erstmals als Beschuldigter richterlich zur Sache vernommen?"),
    c("Eröffnung des Vorwurfs", "Welche Tat und welche in Betracht kommenden Strafvorschriften wurden zu Beginn bezeichnet?"),
    c("Schweigerecht", "Wurde verständlich erklärt, dass es freisteht, sich zur Beschuldigung zu äußern oder nicht zur Sache auszusagen?"),
    c("Recht auf Verteidiger", "Wurde über das Recht belehrt, jederzeit, auch schon vor der Vernehmung, einen selbst gewählten Verteidiger zu befragen?"));
  stpo("136a", "Verbot der Verwertung einer Aussage", "eine Aussage nach § 136a Abs. 3 Satz 2 unverwertbar ist", "Die unter dem Verstoß zustande gekommene Aussage darf auch mit Zustimmung des Beschuldigten nicht verwertet werden.",
    c("Gesetzliches Vernehmungsverbot", "Welche dokumentierten Umstände erfüllen eines der in § 136a Abs. 1 oder 2 bezeichneten Verbote?"),
    c("Zusammenhang mit der Aussage", "Welche konkrete Aussage ist unter Verletzung gerade dieses Verbots zustande gekommen?"));
  stpo("152", "Anfangsverdacht und Verfolgungspflicht", "die Staatsanwaltschaft wegen eines Anfangsverdachts einschreiten muss", "Der geprüfte Sachverhalt begründet die Pflicht zur weiteren Sachverhaltsaufklärung nach dem Legalitätsprinzip.",
    c("Konkrete tatsächliche Anhaltspunkte", "Welche überprüfbaren Tatsachen sind bekannt und aus welcher Quelle stammen sie?"),
    c("Mögliche verfolgbare Straftat", "Welche Merkmale eines bestimmten Strafgesetzes können diese Anhaltspunkte bei vorläufiger Würdigung erfüllen? Woraus ergibt sich die Verfolgbarkeit?"),
    c("Keine gesetzliche Ausnahme", "Welche Umstände lassen die Verfolgungspflicht unter Berücksichtigung gesetzlicher Ausnahmen bestehen?"));
  stpo("153", "Absehen von Verfolgung wegen Geringfügigkeit vor Anklage", "die Staatsanwaltschaft vor Anklage nach § 153 Abs. 1 von der Verfolgung absehen darf", "Die Voraussetzungen für die Ermessensentscheidung der Staatsanwaltschaft nach § 153 Abs. 1 sind dargelegt.",
    c("Vergehen", "Welche Strafdrohung weist die Tat als Vergehen aus?"),
    c("Geringe hypothetische Schuld", "Welche Umstände ließen die Schuld bei unterstellter Tatbegehung als gering erscheinen?"),
    c("Kein öffentliches Verfolgungsinteresse", "Welche Umstände tragen diese Bewertung im Einzelfall?"),
    either("Gerichtliche Zustimmung", c("Zustimmung erteilt", "Hat das für die Eröffnung zuständige Gericht zugestimmt?"),
      c("Zustimmung entbehrlich", "Ist das Vergehen nicht mit einer im Mindestmaß erhöhten Strafe bedroht und sind die Tatfolgen gering?")));
  stpo("153a", "Vorläufiges Absehen von Anklage gegen Auflagen", "die Staatsanwaltschaft nach § 153a Abs. 1 vorläufig von der Erhebung der öffentlichen Klage absehen kann", "Das vorläufige Absehen von der Anklage steht im Ermessen der Staatsanwaltschaft.",
    c("Vergehen vor Anklage", "Wegen welchen Vergehens wird im Ermittlungsverfahren ermittelt?"),
    c("Geeignete Auflage oder Weisung", "Welche konkrete Auflage oder Weisung ist geeignet, das öffentliche Verfolgungsinteresse zu beseitigen, und welche zulässige Frist soll gelten?"),
    c("Schuldschwere", "Warum steht die Schwere der in Betracht kommenden Schuld der Einstellung nicht entgegen?"),
    c("Zustimmungen", "Hat der Beschuldigte zugestimmt und liegt die erforderliche gerichtliche Zustimmung vor oder ist sie nach Abs. 1 in Verbindung mit § 153 Abs. 1 Satz 2 entbehrlich?"));
  stpo("158", "Wirksame Anbringung eines Strafantrags", "der Strafantrag wirksam angebracht wurde", "Identität, Verfolgungswille, Adressat und Frist tragen den geprüften Strafantrag.",
    c("Antragsberechtigung", "Wer übt aus welchem Grund ein Antragsrecht für die konkrete Tat aus?", "StGB:77"),
    c("Identität und Verfolgungswille", "Wie sind die Person des Antragstellers und sein Wille, die konkret bezeichnete Tat strafrechtlich verfolgen zu lassen, sichergestellt?"),
    c("Zuständige Stelle", "Ist der Antrag bei Staatsanwaltschaft, Polizei oder Amtsgericht angebracht worden? Wie ist sein Eingang dokumentiert?"),
    c("Frist", "Wann wurde der Antrag im Verhältnis zur maßgebenden Antragsfrist angebracht?", "StGB:77b"));
  stpo("160", "Umfang staatsanwaltschaftlicher Ermittlungen", "der gesetzliche Ermittlungsauftrag die bezeichnete Aufklärung erfasst", "Die bezeichnete tatsächliche Frage fällt in den Ermittlungsauftrag der Staatsanwaltschaft.",
    c("Kenntnis eines Tatverdachts", "Welche Anzeige oder sonstige Kenntnis begründet den Verdacht einer verfolgbaren Straftat?", "StPO:152"),
    c("Bedeutung für die Entscheidung", "Welche belastende oder entlastende Tatsache, welcher für Rechtsfolgen relevante Umstand oder welcher drohende Beweisverlust ist aufzuklären?"),
    c("Rechtliche Grenzen", "Darf der betreffende Umstand mit den in Betracht kommenden Mitteln erhoben und verarbeitet werden, insbesondere unter Beachtung von Abs. 4?"));
  stpo("163a", "Gelegenheit zur Äußerung vor Abschluss der Ermittlungen", "dem Beschuldigten vor Abschluss der Ermittlungen die nach § 163a Abs. 1 gebotene Gelegenheit zur Äußerung eingeräumt wurde", "Die Gelegenheit zur Äußerung vor Abschluss der Ermittlungen ist im geprüften Umfang gewahrt.",
    c("Ermittlungsverfahren gegen Beschuldigten", "Gegen wen und wegen welcher Tat wird ermittelt und weshalb kommt eine Einstellung im Sinne des Abs. 1 hier nicht in Betracht?"),
    either("Art der Anhörung", c("Vernehmung", "Wann konnte sich der Beschuldigte spätestens vor Abschluss der Ermittlungen nach ordnungsgemäßer Belehrung äußern?", "StPO:136"),
      c("Schriftliche Äußerung im einfachen Fall", "Welche Umstände kennzeichnen den Fall als einfach und welche Gelegenheit zur schriftlichen Äußerung erhielt der Beschuldigte?")));
  stpo("170", "Anklagereife nach Abschluss der Ermittlungen", "die Ermittlungen genügenden Anlass zur Erhebung der öffentlichen Klage bieten", "Die Voraussetzungen der Anklageerhebung sind nach der eingegebenen vorläufigen Würdigung dargelegt.",
    c("Prozessgegenstand", "Welche bestimmte prozessuale Tat wird welcher bekannten Person vorgeworfen?"),
    c("Hinreichender Tatverdacht", "Welche verwertbaren Beweismittel lassen nach Würdigung auch der entlastenden Gesichtspunkte eine spätere Verurteilung wahrscheinlicher als einen Freispruch erscheinen?", "StPO:160"),
    c("Verfolgbarkeit", "Welche Verfahrensvoraussetzungen bestehen und weshalb stehen der Verfolgung keine Hindernisse entgegen?"),
    c("Verfolgungsentscheidung", "Weshalb bleibt es bei der Anklageerhebung unter Berücksichtigung gesetzlicher Möglichkeiten, von Verfolgung abzusehen?"));
  stpo("170", "Einstellung nach Abs. 2", "mangels genügenden Anlasses zur Anklage einzustellen ist", "Die Voraussetzungen der Einstellung nach § 170 Abs. 2 sind im geprüften Fall dargelegt.",
    c("Entscheidungsreifer Ermittlungsstand", "Welche sachdienlichen Ermittlungen, einschließlich entlastender Umstände, wurden abgeschlossen?", "StPO:160"),
    either("Fehlender Anlass zur Anklage", c("Keine tragfähige Prognose", "Warum reichen die verwertbaren Ermittlungsergebnisse für einen hinreichenden Tatverdacht nicht aus?"),
      c("Rechtliche Gründe", "Warum erfüllt der feststellbare Sachverhalt kein Strafgesetz oder welches Verfahrenshindernis steht der Anklage entgegen?")));
  stpo("200", "Inhalt und Umgrenzung der Anklage", "die Anklageschrift die gesetzlichen Inhaltsanforderungen erfüllt", "Die geprüfte Anklageschrift bezeichnet Tat und Beteiligte und enthält die gesetzlich gebotenen Angaben.",
    c("Anklagesatz", "Sind Angeschuldigter, vorgeworfene prozessuale Tat, Zeit und Ort, gesetzliche Merkmale und anwendbare Strafvorschriften so bestimmt, dass der Verfahrensgegenstand erkennbar ist?"),
    c("Weitere Angaben", "Sind Beweismittel, vorgesehenes Gericht und gegebenenfalls Verteidiger benannt und die Vorgaben zum Zeugenschutz beachtet?"),
    c("Wesentliches Ermittlungsergebnis", "Ist das wesentliche Ergebnis dargestellt oder darf bei Anklage zum Strafrichter davon abgesehen werden?", "StPO:170"));
  stpo("203", "Eröffnung des Hauptverfahrens", "das Gericht das Hauptverfahren eröffnen kann", "Die Eröffnungsvoraussetzungen sind nach der vorläufigen Würdigung dargelegt.",
    c("Anklage und Prozessvoraussetzungen", "Liegt eine wirksame Anklage für die konkrete Tat vor dem zuständigen Gericht vor und bestehen keine durchgreifenden Verfahrenshindernisse?", "StPO:200"),
    c("Hinreichender Tatverdacht", "Welche belastenden und entlastenden Erkenntnisse ergeben nach eigenständiger vorläufiger gerichtlicher Bewertung, dass eine Verurteilung wegen der angeklagten Tat wahrscheinlicher ist als ein Freispruch?"));
  stpo("244", "Gerichtliche Aufklärungspflicht", "das Gericht die Beweisaufnahme von Amts wegen auf einen weiteren Umstand erstrecken muss", "Die bezeichnete Beweiserhebung ist von der gerichtlichen Aufklärungspflicht umfasst.",
    c("Entscheidungserhebliche Tatsache", "Welche konkrete Tatsache ist für Schuld- oder Rechtsfolgenfrage bedeutsam?"),
    c("Erreichbares Beweismittel", "Welche rechtlich zulässige Beweisquelle steht für die weitere Aufklärung zur Verfügung?"),
    c("Aufklärungsbedarf", "Warum muss sich die Erhebung dem Gericht angesichts des bisherigen Ergebnisses aufdrängen?"));
  stpo("244", "Beweisantrag nach Abs. 3 Satz 1", "ein Beweisantrag im gesetzlichen Sinne vorliegt", "Das Vorbringen ist als Beweisantrag nach § 244 Abs. 3 Satz 1 eingeordnet.",
    c("Ernsthaftes Beweisverlangen", "Welcher Beteiligte verlangt in der Hauptverhandlung ernsthaft eine bestimmte Beweiserhebung?"),
    c("Bestimmte Beweistatsache", "Welche bestimmte konkrete Tatsache der Schuld- oder Rechtsfolgenfrage wird behauptet?"),
    c("Bestimmtes Beweismittel und Zusammenhang", "Welches konkrete Beweismittel ist bezeichnet und weshalb kann es nach dem Antrag die behauptete Tatsache belegen?"));
  stpo("250", "Grundsatz der persönlichen Vernehmung", "eine Person für den Wahrnehmungsbeweis in der Hauptverhandlung persönlich zu vernehmen ist", "Der unmittelbare Personenbeweis ist für die geprüfte Tatsache geboten.",
    c("Eigene Wahrnehmung", "Welcher Zeuge oder Sachverständige hat die beweisrelevante Tatsache selbst wahrgenommen?"),
    c("Beweiserhebung hierüber", "Soll gerade diese Wahrnehmung zum Beweis der Tatsache verwertet werden?"),
    c("Keine gesetzliche Ausnahme", "Weshalb erlauben die Vorschriften über Verlesung oder Vorführung einer Aufzeichnung im konkreten Fall keinen Ersatz der persönlichen Vernehmung?"));
  stpo("261", "Grenzen freier richterlicher Beweiswürdigung", "die gerichtliche Beweiswürdigung für eine bestimmte Feststellung den Maßstab des § 261 wahrt", "Die eingegebenen Erwägungen tragen die geprüfte Einzelfeststellung nach dem Maßstab des § 261.",
    c("Inbegriff der Verhandlung", "Auf welche in die Hauptverhandlung ordnungsgemäß eingeführten Beweismittel stützt sich die Feststellung?", "StPO:250"),
    c("Verwertbarkeit", "Sind für diese Beweismittel einschlägige Verwertungsverbote berücksichtigt?"),
    c("Gesamtwürdigung und Zweifel", "Wie wurden belastende und entlastende Gesichtspunkte widerspruchsfrei gewürdigt? Weshalb sind bei einer belastenden Feststellung vernünftige Zweifel nach der Beweisaufnahme überwunden?"));
  stpo("264", "Tatidentität in der Urteilsfindung", "der zur Entscheidung gestellte Lebenssachverhalt noch von der angeklagten prozessualen Tat erfasst ist", "Der beurteilte Sachverhalt liegt im geprüften Umfang innerhalb der angeklagten Tat.",
    c("Umgrenzte Anklagetat", "Welchen historischen Vorgang bezeichnet die Anklage?", "StPO:200"),
    c("Identität trotz Veränderungen", "Warum bleibt der nach der Verhandlung festgestellte Vorgang bei natürlicher Betrachtung derselbe Lebenssachverhalt?"),
    c("Rechtliche Einordnung", "Welche Würdigung ergibt sich unabhängig von der Bezeichnung in der Anklage und welche Hinweispflichten folgen gegebenenfalls daraus?", "StPO:265"));
  stpo("265", "Rechtlicher Hinweis bei geänderter Würdigung", "ein gerichtlicher Hinweis nach § 265 Abs. 1 erforderlich ist", "Vor einer Verurteilung nach dem anderen Strafgesetz sind ein besonderer Hinweis und Gelegenheit zur Verteidigung erforderlich.",
    c("Zur Hauptverhandlung zugelassene Anklage", "Nach welchem Strafgesetz ist die Tat in der zugelassenen Anklage bezeichnet?", "StPO:200"),
    c("Abweichendes Strafgesetz", "Welches andere Strafgesetz kommt bei unveränderter Tatidentität nach dem Verhandlungsergebnis in Betracht?", "StPO:264"));
  stpo("304", "Statthaftigkeit der Beschwerde", "die Beschwerde gegen die bezeichnete Entscheidung statthaft ist", "Die Beschwerde ist gegen den geprüften Entscheidungsgegenstand statthaft.",
    c("Anfechtbare Entscheidung", "Welcher gerichtliche Beschluss oder welche richterliche Verfügung ist in welcher Instanz ergangen?"),
    c("Gesetzliche Reichweite", "Weshalb greift die Beschwerde nach Abs. 1 bis 5 ein? Prüfe insbesondere ausdrückliche Ausschlüsse, § 305, die Grenzen bei Obergerichten und gegebenenfalls den Beschwerdewert."));
  stpo("311", "Frist der sofortigen Beschwerde", "die sofortige Beschwerde rechtzeitig eingelegt wurde", "Die Wochenfrist für die sofortige Beschwerde ist im geprüften Fall gewahrt.",
    c("Sofortige Beschwerde eröffnet", "Welche spezielle Norm lässt gegen die konkrete Entscheidung die sofortige Beschwerde zu?", "StPO:304"),
    c("Fristbeginn und Eingang", "Wann wurde die Entscheidung gemäß § 35 bekannt gemacht und wann ging die Beschwerde formgerecht bei der zuständigen Stelle ein?"),
    c("Berechnung", "Liegt der Eingang innerhalb der Wochenfrist unter Anwendung von § 43 StPO?"));
  stpo("312", "Berufung gegen ein amtsgerichtliches Strafurteil", "die Berufung gegen das bezeichnete Urteil eröffnet ist", "Das bezeichnete Urteil ist mit der Berufung anfechtbar. Die weiteren Zulässigkeitsvoraussetzungen sind fallbezogen zu prüfen.",
    c("Urteil der Eingangsinstanz", "Handelt es sich um ein erstinstanzliches Urteil des Strafrichters oder Schöffengerichts?"),
    c("Annahmeberufung", "Ist eine Annahme nach § 313 erforderlich, und falls ja, wurde die Berufung angenommen?", "StPO:313"));
  stpo("313", "Annahme einer Berufung", "die Berufung in einem Fall des § 313 anzunehmen ist", "Der geprüfte Annahmemaßstab steht der Berufung nicht entgegen.",
    c("Annahmebedürftigkeit", "Welcher Fall nach Abs. 1 oder 3 liegt unter Berücksichtigung von Entscheidung, Tagessätzen, Anträgen und gegebenenfalls Bußgeldverfahren vor?"),
    either("Annahmegrund", c("Keine offensichtliche Unbegründetheit", "Warum ist die Berufung nach vorläufiger Bewertung nicht offensichtlich unbegründet?"),
      c("Besondere Annahmepflicht", "Weshalb ordnet Abs. 3 Satz 1 die zwingende Annahme im vorliegenden Ordnungswidrigkeitenfall an?")));
  stpo("314", "Form und Frist der Berufungseinlegung", "die Berufung form- und fristgerecht eingelegt wurde", "Form und Einlegungsfrist der Berufung sind gewahrt.",
    c("Zuständiger Adressat und Form", "Ist die Erklärung bei dem Gericht des ersten Rechtszugs schriftlich oder zu Protokoll der Geschäftsstelle eingegangen? Sind besondere elektronische Übermittlungspflichten einschlägig?"),
    c("Fristbeginn", "Wann wurde das Urteil verkündet? Gilt für den abwesenden Angeklagten der Zustellungszeitpunkt oder die gesetzliche Ausnahme für die anwesende vertretungsbefugte Verteidigung?"),
    c("Wochenfrist", "Welches Ende hat die Wochenfrist und wann ist die Berufung eingegangen?"));
  stpo("337", "Begründetheit einer Revision nach § 337", "das angefochtene Urteil auf einer Gesetzesverletzung beruht", "Ein revisionsrechtlich erheblicher Rechtsfehler ist nach dem geprüften Vorbringen dargelegt.",
    c("Konkrete Rechtsverletzung", "Welche Rechtsnorm hat das Gericht nicht oder nicht richtig angewendet?"),
    c("Beruhen", "Warum kann nicht ausgeschlossen werden, dass das Urteil ohne diesen Rechtsfehler anders ausgefallen wäre? Bei einem einschlägigen absoluten Revisionsgrund ist § 338 gesondert zu prüfen.", "StPO:338"));
  stpo("338", "Absoluter Revisionsgrund", "der gesetzlich geregelte Grund das Beruhen des Urteils auf dem Fehler begründet", "Bei dem geprüften absoluten Revisionsgrund gilt das Urteil als auf der Gesetzesverletzung beruhend.",
    c("Gesetzlicher Katalogfall", "Welche einzelne Nummer des § 338 ist mit welchem Sachverhalt angesprochen?"),
    c("Vollständige Voraussetzungen", "Welche Tatsachen erfüllen gerade diese Nummer einschließlich ihrer Einschränkungen, etwa einer erforderlichen rechtzeitigen Rüge oder eines wesentlichen Verfahrensabschnitts?"));
  stpo("341", "Form und Frist der Revisionseinlegung", "die Revision rechtzeitig und in der vorgesehenen Form eingelegt wurde", "Die Einlegungsfrist und die geprüften Formvorgaben der Revision sind gewahrt.",
    c("Eingang und Form", "Wann wurde die Revision bei dem Gericht, dessen Urteil angefochten wird, schriftlich oder zu Protokoll der Geschäftsstelle eingelegt? Ist eine elektronische Übermittlung vorgeschrieben?"),
    c("Fristbeginn", "Welcher Verkündungs- oder Zustellungszeitpunkt ist bei Anwesenheit, Abwesenheit oder bevollmächtigter Vertretung nach Abs. 1 und 2 maßgeblich?"),
    c("Wochenfrist", "Liegt der Eingang innerhalb der nach § 43 berechneten Wochenfrist?"));
  stpo("344", "Revisionsantrag und Bezeichnung der Rüge", "Anfechtungsumfang, Antrag und Revisionsrüge hinreichend bezeichnet sind", "Die Anforderungen des § 344 an die geprüfte Rüge sind dargelegt.",
    c("Anfechtung und Antrag", "Inwieweit wird das Urteil angefochten und seine Aufhebung beantragt?"),
    either("Art der Rüge", c("Sachrüge", "Wird die Verletzung einer sachlich-rechtlichen Vorschrift beanstandet?"),
      c("Verfahrensrüge", "Welche das fehlerhafte Verfahren begründenden Tatsachen sind so vollständig und bestimmt angegeben, dass die Prüfung anhand des Vorbringens möglich ist?")));
  stpo("345", "Form und Frist der Revisionsbegründung", "Anträge und Revisionsbegründung form- und fristgerecht angebracht wurden", "Anbringung und Form der Begründung wahren die geprüften Anforderungen des § 345.",
    c("Maßgeblicher Fristbeginn", "Wann lief die Einlegungsfrist ab? War das Urteil zugestellt oder wann erfolgten die spätere Zustellung sowie gegebenenfalls die Mitteilung nach Abs. 1 Satz 3?", "StPO:341"),
    c("Dauer und Eingang", "Fiel der Eingang beim Ausgangsgericht in die Monatsfrist einschließlich etwaiger Verlängerungen bei Urteilen, die später als 21 oder 35 Wochen nach Verkündung zu den Akten gebracht wurden?"),
    c("Form", "Sind die besonderen Formvorschriften des Abs. 2 für den Angeklagten und gegebenenfalls elektronische Übermittlungspflichten gewahrt?"));
  stpo("359", "Wiederaufnahme zugunsten des Verurteilten mit neuen Tatsachen oder Beweisen", "ein Wiederaufnahmegrund nach § 359 Nr. 5 vorliegt", "Der geprüfte Wiederaufnahmegrund zugunsten des Verurteilten ist dargelegt.",
    c("Rechtskräftiges Urteil", "Welches Strafverfahren ist durch rechtskräftiges Urteil abgeschlossen worden?"),
    c("Neue Tatsachen oder Beweismittel", "Welches Material ist bezogen auf die frühere gerichtliche Entscheidung neu?"),
    c("Gesetzliches Entscheidungsziel", "Warum ist das Neue allein oder zusammen mit früheren Beweisen geeignet, einen Freispruch, eine geringere Bestrafung nach milderem Strafgesetz oder eine wesentlich andere Maßregelentscheidung zu begründen?"));
  stpo("410", "Einspruch gegen einen Strafbefehl", "gegen den Strafbefehl rechtzeitig und formgerecht Einspruch erhoben wurde", "Der Einspruch wahrt im angefochtenen Umfang die geprüften Form- und Fristvoraussetzungen.",
    c("Strafbefehl und Zustellung", "Welcher Strafbefehl ist dem Betroffenen wann wirksam zugestellt worden?"),
    c("Zuständiges Gericht und Form", "Wann ging der Einspruch beim erlassenden Gericht schriftlich oder zu Protokoll der Geschäftsstelle ein? Sind gegebenenfalls elektronische Übermittlungspflichten erfüllt?"),
    c("Zweiwochenfrist und Reichweite", "Liegt der Eingang innerhalb der Zweiwochenfrist und auf welche Beschwerdepunkte ist der Einspruch gegebenenfalls beschränkt?"));
  stgb("224", "Qualifikation einer vorsätzlichen Körperverletzung", "zusätzlich zum Grundtatbestand ein Qualifikationsmerkmal des § 224 Abs. 1 erfüllt ist", "Für den geprüften Sachverhalt ist eine Qualifikation nach § 224 Abs. 1 dargelegt.",
    c("Grundtatbestand", "Welche Feststellungen erfüllen die vorsätzliche Körperverletzung?", "StGB:223"),
    c("Gesetzliches Qualifikationsmerkmal", "Welche Nummer des Absatzes 1 wird durch welche bereits festgestellten Tatsachen getragen? Sind ihre besonderen Voraussetzungen einschließlich des Zusammenhangs mit der Verletzung erfüllt?"),
    c("Vorsatz zur Qualifikation", "Welche Feststellungen tragen den Vorsatz hinsichtlich gerade der qualifizierenden tatsächlichen Umstände?", "StGB:15"));
  stpo("333", "Statthaftigkeit der Revision gegen das Urteil", "gegen das bezeichnete Urteil die Revision nach § 333 statthaft ist", "Das bezeichnete Urteil gehört zu den nach § 333 mit der Revision anfechtbaren Entscheidungen.",
    c("Urteil", "Welche gerichtliche Entscheidung in Urteilsform soll mit der Revision angefochten werden?"),
    either("Spruchkörper und Instanz", c("Strafkammer oder Schwurgericht", "Erging das Urteil durch eine Strafkammer oder das Schwurgericht?"),
      c("Oberlandesgericht im ersten Rechtszug", "Erging das angefochtene Urteil durch ein Oberlandesgericht im ersten Rechtszug?")));
  stpo("335", "Sprungrevision", "gegen das Urteil anstelle der Berufung Revision eingelegt werden kann", "Der Rechtsmittelweg der Sprungrevision ist für das Urteil grundsätzlich eröffnet.",
    c("Mit Berufung anfechtbares Urteil", "Welches mit Berufung anfechtbare Urteil liegt vor?", "StPO:312"),
    c("Wahl und Zusammentreffen von Rechtsmitteln", "Ist als Rechtsmittel die Revision gewählt worden und steht keine Berufung eines anderen Beteiligten der Behandlung als Revision nach Abs. 3 entgegen?"));
  const predicateProceeds = c("Gegenstand aus rechtswidriger Tat", "Welcher konkrete Vermögensgegenstand rührt nach den festgestellten Tatsachen aus welcher tatbestandsmäßigen und rechtswidrigen Vortat her? Bei einer Auslandstat müssen zusätzlich die Voraussetzungen des Abs. 9 vorliegen. Für den FIU-Meldeanlass nach § 43 Abs. 1 Satz 1 Nr. 1 GwG genügen bei einem Verpflichteten Tatsachen, die im gesetzlich erfassten Geschäftszusammenhang auf die Herkunft aus einer möglichen Geldwäschevortat hindeuten.");
  const thirdPartyAcquisition = c("Kein privilegierter Dritterwerb", "Steht fest, dass der Gegenstand nicht zuvor von einem Dritten erlangt wurde, ohne dass dieser durch den Erwerb eine rechtswidrige Tat beging (Abs. 1 Satz 2)?");
  const defenceFee = c("Kenntnis bei Verteidigerhonorar", "Fällt der Erwerb außerhalb der Honorarannahme durch einen Strafverteidiger oder hatte der Verteidiger bereits bei Annahme sichere Kenntnis von der Herkunft?");
  const criminalReporting = " Für die präventive Meldung an die FIU gelten die eigenständigen Tatsachenindikatoren des § 43 GwG.";
  stgb("261", "Vorsätzliche Geldwäsche am Gegenstand · Abs. 1", "der festgestellte Sachverhalt den objektiven und subjektiven Tatbestand des § 261 Abs. 1 erfüllt", "Der geprüfte Tatbestand ist erfüllt. Für eine Bestrafung sind insbesondere Rechtswidrigkeit, Schuld und die persönlichen Regeln der Absätze 7 und 8 gesondert zu prüfen." + criminalReporting,
    predicateProceeds,
    {label: "Gesetzliche Tatvariante", question: "Welcher gesetzliche Tatbestand ergibt sich aus dem bereits festgestellten Geschehen?", branches: [
      {label: "Verbergen · Nr. 1", checks: [c("Gegenstand verborgen", "Welche Feststellungen belegen das Verbergen des konkreten Gegenstands?")]},
      {label: "Umtauschen, Übertragen oder Verbringen · Nr. 2", checks: [
        c("Handlung am Gegenstand", "Welche der drei in Nr. 2 genannten Handlungen ist festgestellt?"),
        c("Vereitelungsabsicht", "Tragen die Beweise die Absicht, das Auffinden, die Einziehung oder die Ermittlung der Herkunft des Gegenstands zu vereiteln?")]},
      {label: "Sich oder einem Dritten verschaffen · Nr. 3", checks: [
        c("Verfügungsgewalt", "Ist festgestellt, dass die Person sich oder einem Dritten tatsächliche Verfügungsgewalt über den Gegenstand verschafft hat?"),
        thirdPartyAcquisition, defenceFee]},
      {label: "Verwahren oder Verwenden · Nr. 4", checks: [
        c("Verwahrung oder Verwendung", "Ist die Verwahrung des Gegenstands oder dessen Verwendung für sich oder einen Dritten festgestellt?"),
        c("Kenntnis beim Erlangen", "Kannte die Person die rechtswidrige Herkunft bereits in dem Zeitpunkt, in dem sie den Gegenstand erlangte?"),
        thirdPartyAcquisition, defenceFee]}
    ]},
    c("Vorsatz belegt", "Tragen die Feststellungen den Vorsatz hinsichtlich der Handlung und der Herkunft des Gegenstands sowie die gewählte besondere Vorsatzform?", "StGB:15"));
  stgb("261", "Verheimlichen oder Verschleiern von Tatsachen · Abs. 2", "der festgestellte Sachverhalt den Tatbestand des § 261 Abs. 2 erfüllt", "Der geprüfte Tatbestand des Absatzes 2 ist erfüllt. Rechtswidrigkeit, Schuld und die persönlichen Regeln der Absätze 7 und 8 bleiben zu prüfen." + criminalReporting,
    predicateProceeds,
    c("Bedeutsame Tatsache", "Welche bestimmte Tatsache konnte für das Auffinden des Gegenstands, dessen Einziehung oder die Ermittlung seiner Herkunft von Bedeutung sein?"),
    c("Verheimlicht oder verschleiert", "Welche festgestellte Handlung erfüllt das gesetzliche Merkmal des Verheimlichens oder Verschleierns dieser Tatsache?"),
    c("Vorsatz", "Erfasste der Vorsatz die Handlung, den Bezug zum Gegenstand und die mögliche Bedeutung der Tatsache?", "StGB:15"));
  stgb("261", "Leichtfertige Unkenntnis der Herkunft · Abs. 6", "die Person bei einer Handlung nach Absatz 1 oder 2 die Herkunft des Gegenstands leichtfertig nicht erkannt hat", "Die geprüften Voraussetzungen des Absatzes 6 sind erfüllt. Für eine Bestrafung sind Rechtswidrigkeit, Schuld und die persönlichen Regeln der Absätze 7 und 8 zu prüfen." + criminalReporting,
    predicateProceeds,
    c("Gesetzliche Handlung", "Welche Handlung nach Abs. 1 oder 2 ist objektiv festgestellt? Sind die von der Herkunftskenntnis unabhängigen subjektiven Anforderungen dieser Variante erfüllt, insbesondere die besondere Absicht bei Abs. 1 Satz 1 Nr. 2?"),
    c("Leichtfertigkeit", "Musste sich die rechtswidrige Herkunft nach den persönlichen Kenntnissen und Fähigkeiten geradezu aufdrängen und wurde dies aus besonderer Gleichgültigkeit oder grober Unachtsamkeit übersehen? Für Abs. 1 Satz 1 Nr. 4 ist der Erlangungszeitpunkt maßgeblich."),
    c("Grenzen bei Nr. 3 und 4", "Greift für die geprüfte Handlung weder der Ausschluss wegen straflosen Dritterwerbs nach Abs. 1 Satz 2 noch das Honorarprivileg des Strafverteidigers nach Abs. 6 Satz 2?"));
  stgb("261", "Handeln als GwG-Verpflichteter · Abs. 4", "die persönliche Qualifikation des § 261 Abs. 4 erfüllt ist", "Für die geprüfte Tat als Verpflichteter gilt der Strafrahmen des Absatzes 4." + criminalReporting,
    c("Tat nach Abs. 1 oder 2", "Sind die Voraussetzungen einer vorsätzlichen Tat nach § 261 Abs. 1 oder 2 einschließlich Rechtswidrigkeit und Schuld festgestellt?"),
    c("Verpflichtetenstellung", "Fällt die Person mit dieser Tätigkeit unter einen der Verpflichtetentatbestände des § 2 GwG?", "GwG:2"),
    c("Handeln in dieser Eigenschaft", "Wurde die Tat gerade in Ausübung der Tätigkeit als Verpflichteter begangen?"));
  Object.assign(window.KLICK_PFADE ||= {}, paths);
})();
