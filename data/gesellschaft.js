// Geschäft, Vertretung, Haftung und Organisation haben jeweils ein eigenes Prüfziel.
(() => {
  "use strict";
  const catalog = window.KLICK_PFADE ||= {};
  function c(label, question, ref) {
    return ref ? {label, question, ref} : {label, question};
  }
  function any(label, question, ...children) {
    return {label, question, any: children};
  }
  function add(law, id, title, obersatz, conclusion, ...checks) {
    const provisions = catalog[law] ||= {};
    (provisions[id] ||= []).push({title, obersatz, conclusion, checks});
  }

  add("HGB", "1", "Kaufmann kraft Gewerbebetriebs", "Die Person könnte als Betreiber eines Handelsgewerbes Kaufmann nach § 1 HGB sein.", "Die Person ist als Betreiber eines Handelsgewerbes Kaufmann.",
    c("Gewerbe", "Wird eine selbständige, planmäßige und nach außen gerichtete gewerbliche Tätigkeit ausgeübt?"),
    c("Betrieb im eigenen Namen", "Trägt die Person als Inhaber die Rechte und Pflichten des Betriebs?"),
    c("Kaufmännische Einrichtung erforderlich", "Erfordert das Unternehmen nach Art oder Umfang eine kaufmännische Organisation, etwa wegen Umsatz, Kreditverkehr und Zahl seiner Geschäftsvorgänge?"));
  add("HGB", "2", "Kaufmann durch Eintragung", "Das Unternehmen könnte aufgrund seiner Eintragung als Handelsgewerbe gelten.", "Die Firma ist für dieses gewerbliche Unternehmen mit konstitutiver Wirkung eingetragen.",
    c("Kleingewerbe", "Wird ein Gewerbe betrieben, das noch keine kaufmännische Einrichtung erfordert?", "HGB:1"),
    c("Handelsregister", "Wurde die Firma des Unternehmens eingetragen und war die Eintragung im maßgeblichen Zeitpunkt wirksam?"));
  add("HGB", "15", "Fehlende Publizität · Abs. 1", "Die eintragungspflichtige Tatsache könnte dem Dritten nach § 15 Abs. 1 HGB nicht entgegengehalten werden.", "Die Person, in deren Angelegenheiten einzutragen war, kann dem geschützten Dritten diese Tatsache nicht entgegenhalten.",
    c("Eintragungspflicht", "Welche tatsächlich eingetretene Tatsache war in den Angelegenheiten des Gegners ins Handelsregister einzutragen?"),
    c("Publizität fehlt", "Fehlte bei dem Vorgang die Eintragung oder Bekanntmachung?"),
    c("Geschützter Dritter", "Handelte der Dritte im einschlägigen Geschäftsverkehr ohne positive Kenntnis der Tatsache?"));
  add("HGB", "15", "Unrichtige Eintragung · Abs. 3", "Der Dritte könnte sich auf eine unrichtig eingetragene und bekannt gemachte Tatsache berufen.", "Der Dritte kann sich gegenüber dem Eintragungspflichtigen auf den unrichtigen Registerinhalt berufen.",
    c("Unrichtiger Inhalt", "Ist eine einzutragende und bekannt gemachte Tatsache unrichtig im Handelsregister eingetragen?"),
    c("Geschäftsverkehr", "Ist der falsch eingetragene Sachverhalt für dieses Rechtsgeschäft mit der betroffenen Person erheblich?"),
    c("Unrichtigkeit unbekannt", "War die Unrichtigkeit dem Dritten beim maßgeblichen Vorgang unbekannt?"));
  add("HGB", "25", "Haftung bei Firmenfortführung", "Der Geschäftsgläubiger könnte den Erwerber des Handelsgeschäfts für eine frühere Geschäftsverbindlichkeit in Anspruch nehmen.", "Der Erwerber haftet neben dem früheren Inhaber für die geprüfte Geschäftsverbindlichkeit.",
    c("Unternehmen erworben", "Hat der Erwerber das Handelsgeschäft unter Lebenden übernommen und im wesentlichen Bestand fortgeführt?"),
    c("Firma fortgeführt", "Wurde die bisherige Firma in ihrem prägenden Kern beibehalten, gegebenenfalls mit Nachfolgezusatz?"),
    c("Altverbindlichkeit", "Bestand die konkrete Forderung aus dem Betrieb des früheren Inhabers?"),
    c("Kein wirksamer Ausschluss", "Fehlt ein dem Gläubiger wirksam mitgeteilter oder eingetragener und bekannt gemachter Haftungsausschluss?"));
  add("HGB", "28", "Haftung bei Eintritt in ein Einzelgeschäft", "Eine neu gebildete Gesellschaft könnte für die früheren Geschäftsschulden des Einzelkaufmanns haften.", "Die Gesellschaft haftet für die bezeichnete betriebliche Altverbindlichkeit.",
    c("Eintritt", "Ist ein persönlich haftender Gesellschafter oder Kommanditist in das Unternehmen des Einzelkaufmanns eingetreten?"),
    c("Betriebliche Forderung", "War die noch bestehende Verbindlichkeit im Betrieb des früheren Geschäftsinhabers begründet?"),
    c("Kein Ausschluss", "Fehlt ein dem Gläubiger mitgeteilter oder eingetragener und bekannt gemachter Haftungsausschluss?"));
  add("HGB", "37", "Unterlassung des Firmengebrauchs · Abs. 2", "Der Betroffene könnte Unterlassung eines unbefugten Firmengebrauchs verlangen.", "Der Vortrag trägt den privatrechtlichen Unterlassungsanspruch.",
    c("Firma unbefugt benutzt", "Verwendet der Gegner einen kaufmännischen Namen, zu dessen Gebrauch er nicht berechtigt ist?", "HGB:17"),
    c("Eigenes Recht verletzt", "Welches eigene Recht des Betroffenen beeinträchtigt der Gebrauch?"),
    c("Fortdauer oder Wiederholung", "Dauert der beanstandete Gebrauch an oder besteht Wiederholungsgefahr?"));
  add("HGB", "48", "Erteilung der Prokura", "Der Handelnde könnte wirksam Prokura erhalten haben.", "Die Prokura ist im erklärten Vertretungsmodus erteilt.",
    c("Erteilungsbefugnis", "Hat der Inhaber des Handelsgeschäfts oder sein gesetzlicher Vertreter gehandelt?"),
    c("Ausdrückliche Erklärung", "Wurde die Prokura ausdrücklich und wirksam gegenüber dem Prokuristen oder dem Geschäftsgegner erklärt?", "BGB:167"),
    c("Vertretungsmodus", "Ergibt sich aus der Erklärung, ob Einzel- oder Gesamtprokura besteht?"));
  add("HGB", "49", "Reichweite der Prokura", "Die Prokura könnte das konkrete Geschäft erfassen.", "Das Geschäft liegt innerhalb des gesetzlichen Umfangs der Prokura.",
    c("Prokura besteht", "War dem Handelnden im maßgeblichen Zeitpunkt wirksam Prokura erteilt?", "HGB:48"),
    c("Handelsgewerbe", "Ist das Geschäft seiner Art nach einem Handelsgewerbe zuzurechnen und kein dem Inhaber vorbehaltenes Grundlagengeschäft?"),
    c("Grundstücksklausel", "Ist das Geschäft ohne Grundstücksveräußerung oder -belastung möglich oder liegt die dafür erforderliche besondere Ermächtigung vor?"));
  add("HGB", "54", "Umfang der Handlungsvollmacht", "Das Geschäft könnte von einer Handlungsvollmacht gedeckt sein.", "Die festgestellte Handlungsvollmacht deckt das konkrete Geschäft.",
    c("Vollmacht", "Wurde eine Vollmacht für den Betrieb, eine Art von Geschäften oder das Einzelgeschäft eingeräumt?", "BGB:167"),
    c("Gewöhnliches Geschäft", "Gehört der Vorgang zu den Geschäften, die ein derartiger Betrieb oder die übertragene Aufgabe gewöhnlich mit sich bringt?"),
    c("Sonderbefugnisse", "Liegt für Grundstücksveräußerung oder -belastung, Wechselverbindlichkeit, Darlehensaufnahme oder Prozessführung gegebenenfalls die besondere Befugnis vor?"),
    c("Sonstige Grenzen", "Blieb das Geschäft innerhalb der Beschränkungen, die der Dritte kannte oder kennen musste?"));
  add("HGB", "56", "Ladenangestellte", "Der Kunde könnte sich auf die gesetzlich typisierte Verkaufsvollmacht des Ladenangestellten berufen.", "Der Vertretene muss die geprüfte Erklärung nach den Regeln der Ladenvollmacht gegen sich gelten lassen.",
    c("Laden oder Warenlager", "War die handelnde Person mit Wissen und Wollen des Geschäftsinhabers in einem Laden oder offenen Warenlager tätig?"),
    c("Typisches Geschäft", "Ist der konkrete Verkauf oder die Empfangnahme dort gewöhnlich?"),
    c("Schutzwürdiger Kunde", "Blieb dem Kunden ein Mangel der Vollmacht ohne Fahrlässigkeit unbekannt?"));
  add("HGB", "84", "Handelsvertretereigenschaft", "Die Person könnte als selbständiger Handelsvertreter tätig sein.", "Die Tätigkeit fällt unter den Begriff des Handelsvertreters.",
    c("Ständige Betrauung", "War sie auf Dauer mit der Vermittlung von Geschäften oder deren Abschluss im Namen eines anderen Unternehmers betraut?"),
    c("Selbständigkeit", "Konnte sie ihre Tätigkeit und Arbeitszeit im Wesentlichen frei gestalten?"));
  add("HGB", "87", "Provision für Geschäfte während der Vertragszeit", "Der Handelsvertreter könnte für das bezeichnete Geschäft nach § 87 Abs. 1 HGB provisionsberechtigt sein.", "Das Geschäft ist dem Handelsvertreter provisionsrechtlich zugeordnet. Entstehung und Fälligkeit richten sich nach § 87a HGB.",
    c("Handelsvertreter", "Bestand im Zeitpunkt des Geschäftsabschlusses ein Handelsvertretervertrag?", "HGB:84"),
    any("Geschäft zugeordnet", "Auf welchem Weg ist das Geschäft dem Handelsvertreter zuzurechnen?",
      c("Vermittlung", "Ist gerade dieser Abschluss auf die Tätigkeit des Handelsvertreters zurückzuführen?"),
      c("Geworbener Kunde", "Hat er den Geschäftspartner für Geschäfte gleicher Art als Kunden geworben?")),
    c("Keine vorrangige Provision", "Bleibt der geltend gemachte Anteil unter Berücksichtigung der Rechte eines ausgeschiedenen Handelsvertreters bei ihm?"));
  add("HGB", "87c", "Buchauszug · Abs. 2", "Der Handelsvertreter könnte vom Unternehmer einen Buchauszug zur Abrechnung verlangen.", "Der Unternehmer schuldet den Buchauszug im geprüften Umfang.",
    c("Vertreterstellung", "Ist der Anspruchsteller Handelsvertreter des in Anspruch genommenen Unternehmers?", "HGB:84"),
    c("Provisionsrelevante Geschäfte", "Bezieht sich das Verlangen auf Geschäfte und Zeiträume, für die ihm Provision gebühren kann?", "HGB:87"),
    c("Auszug steht aus", "Fehlt ein bereits erteilter vollständiger und geordneter Buchauszug für diesen Umfang?"));
  add("HGB", "89b", "Ausgleich nach Vertragsende", "Der ausgeschiedene Warenhandelsvertreter könnte einen angemessenen Ausgleich verlangen.", "Der Ausgleich ist nach Billigkeit und innerhalb der gesetzlichen Höchstgrenze zu bemessen.",
    c("Vertrag beendet", "Welcher Handelsvertretervertrag endete wann und aus welchem Anlass?", "HGB:84"),
    c("Erhebliche Vorteile", "Bringen selbst geworbene Neukunden oder wirtschaftlich gleichwertig intensivierte Altkunden dem Unternehmer nach Vertragsende erhebliche Vorteile?"),
    c("Billigkeit und Höhe", "Welche Zahlung ist unter Berücksichtigung insbesondere entgehender Provisionen billig und bleibt innerhalb der Grenze des Abs. 2?"),
    c("Ausschlüsse geprüft", "Besteht der Anspruch unter Berücksichtigung der Beendigungs- und Nachfolgegründe des Abs. 3?"),
    c("Binnen Jahresfrist", "Hat der Vertreter den Ausgleich innerhalb eines Jahres nach Vertragsende geltend gemacht?"));
  add("HGB", "105", "Offene Handelsgesellschaft", "Die Gesellschaft könnte eine OHG nach § 105 Abs. 1 HGB sein.", "Der Gesellschaftszweck und die Haftungsverhältnisse tragen die Einordnung als OHG.",
    c("Gesellschaft", "Haben sich mehrere Personen zur gemeinsamen Förderung eines Zwecks verbunden?", "BGB:705"),
    c("Handelsgewerbe", "Ist ihr Zweck auf ein Handelsgewerbe unter gemeinschaftlicher Firma gerichtet?", "HGB:1"),
    c("Unbeschränkte Haftung", "Ist bei keinem Gesellschafter die Haftung gegenüber den Gesellschaftsgläubigern beschränkt?"));
  add("HGB", "124", "Vertretung der OHG", "Die Erklärung könnte die OHG aufgrund organschaftlicher Vertretung binden.", "Die Erklärung des Gesellschafters ist der Gesellschaft zuzurechnen.",
    c("Gesellschafter", "War die handelnde Person Gesellschafter und zur Vertretung berufen?"),
    c("Vertretungsmodus", "Wurden Einzel-, Gesamt- oder gemischte Gesamtvertretung oder eine zulässige Ermächtigung für dieses Geschäft eingehalten?"),
    c("Erklärung für die OHG", "Ist die Willenserklärung der Gesellschaft nach den allgemeinen Vertretungsregeln zuzuordnen?", "BGB:164"));
  add("HGB", "126", "Persönliche Haftung des OHG-Gesellschafters", "Ein Gesellschaftsgläubiger könnte den OHG-Gesellschafter persönlich für eine Gesellschaftsverbindlichkeit in Anspruch nehmen.", "Der Gesellschafter haftet für die geprüfte Schuld persönlich als Gesamtschuldner.",
    c("Gesellschaftsschuld", "Besteht die bezeichnete Forderung gegen die OHG in der geltend gemachten Höhe?", "HGB:105"),
    c("Gesellschafterstellung", "War der in Anspruch Genommene bei Begründung der Schuld persönlich haftender Gesellschafter und besteht seine Haftung fort?"),
    c("Kein individueller Ausschluss", "Bleibt die Haftung nach den Vereinbarungen mit dem konkreten Gläubiger bestehen?"));
  add("HGB", "127", "Haftung für Altschulden bei Eintritt", "Der neu eingetretene OHG-Gesellschafter könnte für eine bereits begründete Verbindlichkeit haften.", "Der eingetretene Gesellschafter haftet für die Altverbindlichkeit.",
    c("Eintritt", "Ist die Person als persönlich haftender Gesellschafter in eine bestehende OHG eingetreten?"),
    c("Vorher begründete Schuld", "War die noch bestehende Gesellschaftsverbindlichkeit bei Eintritt bereits begründet?", "HGB:126"),
    c("Kein Verzicht des Gläubigers", "Fehlt ein gegenüber diesem Gläubiger wirkender Ausschluss der Haftung?"));
  add("HGB", "128", "Leistungsverweigerung bei Gestaltungsrecht", "Der persönlich haftende Gesellschafter könnte die Befriedigung nach § 128 Abs. 2 HGB verweigern.", "Solange das Gestaltungsrecht der Gesellschaft besteht, kann der Gesellschafter insoweit die Leistung verweigern.",
    c("Inanspruchnahme", "Nimmt ein Gläubiger den Gesellschafter wegen einer Gesellschaftsverbindlichkeit in Anspruch?", "HGB:126"),
    c("Gestaltungsrecht der Gesellschaft", "Steht der Gesellschaft aktuell ein Anfechtungs-, Aufrechnungs- oder sonstiges Gestaltungsrecht zu?"),
    c("Rechtsfolge bei Ausübung", "Würde die Ausübung der Gesellschaft erlauben, im geltend gemachten Umfang die Leistung zu verweigern?"));
  add("HGB", "161", "Kommanditgesellschaft", "Die Gesellschaft könnte eine KG im Sinne des § 161 Abs. 1 HGB sein.", "Die unterschiedlichen Außenhaftungen tragen die Einordnung als KG.",
    c("Gemeinsame Firma", "Ist der gemeinsame Zweck auf den Betrieb eines Handelsgewerbes unter gemeinschaftlicher Firma gerichtet?", "HGB:105"),
    c("Komplementär", "Ist mindestens ein Gesellschafter gegenüber Gläubigern unbeschränkt haftbar?"),
    c("Kommanditist", "Ist bei mindestens einem anderen Gesellschafter die Außenhaftung auf eine Haftsumme beschränkt?"));
  add("HGB", "171", "Außenhaftung des Kommanditisten", "Für die Gesellschaftsschuld könnte der Kommanditist bis zur offenen Haftsumme unmittelbar haften.", "Die unmittelbare Haftung besteht bis zum niedrigeren Betrag aus Gesellschaftsschuld und offener Haftsumme.",
    c("Schuld der KG", "Besteht die geltend gemachte Verbindlichkeit der KG?", "HGB:161"),
    c("Offene Haftsumme", "Welcher Teil der gegenüber dem Gläubiger maßgeblichen Haftsumme bleibt nach haftungsbefreienden Leistungen und etwaigen Rückzahlungen offen?", "HGB:172"),
    c("Geltendmachungsbefugnis", "Wird die Forderung vom Gläubiger oder während des Insolvenzverfahrens über die KG vom Insolvenzverwalter oder Sachwalter geltend gemacht?"));
  add("HGB", "172", "Wiederaufleben nach Einlagenrückzahlung", "Die Kommanditeinlage könnte nach § 172 Abs. 4 Satz 1 HGB gegenüber den Gläubigern als nicht geleistet gelten.", "Die Haftung lebt im Umfang der zurückgezahlten Einlage bis zur maßgeblichen Haftsumme wieder auf.",
    c("Einlage geleistet", "In welchem Umfang hat die frühere Leistung die Außenhaftung beseitigt?", "HGB:171"),
    c("Wirtschaftliche Rückzahlung", "Ist dem Kommanditisten eine Zuwendung ohne entsprechenden werthaltigen Ausgleich zugeflossen, die wirtschaftlich eine Rückzahlung der Einlage darstellt?"),
    c("Haftsumme betroffen", "Übersteigt die Haftsumme den nach der Zuwendung verbleibenden, haftungsbefreiend geleisteten Betrag?"));
  add("HGB", "343", "Handelsgeschäft", "Das Geschäft könnte auf Seiten des Handelnden ein Handelsgeschäft sein.", "Das Geschäft gehört auf dieser Seite zum Betrieb eines Handelsgewerbes.",
    c("Kaufmann", "Ist der Handelnde Kaufmann oder eine den Kaufleuten gleichgestellte Handelsgesellschaft?", "HGB:1"),
    c("Betriebsbezug", "Besteht der erforderliche Bezug zum Handelsgewerbe unter Berücksichtigung der gesetzlichen Zweifelsregel?", "HGB:344"));
  add("HGB", "349", "Ausschluss der Vorausklage", "Die Einrede der Vorausklage könnte dem Handelsbürgen versagt sein.", "Der Handelsbürge kann die Leistung nicht unter Verweis auf eine vorherige Vollstreckung gegen den Hauptschuldner verweigern.",
    c("Bürgenhaftung", "Besteht eine Bürgschaft oder eine Bürgenhaftung aus Kreditauftrag?", "BGB:765"),
    c("Handelsgeschäft des Bürgen", "Gehört die Bürgschaft auf Seiten des Bürgen zum Betrieb seines Handelsgewerbes?", "HGB:343"));
  add("HGB", "350", "Formfreiheit der Handelsbürgschaft", "Die Bürgschaftserklärung könnte trotz fehlender Schriftform wirksam sein.", "Das besondere Schriftformerfordernis des § 766 Satz 1 und 2 BGB greift für diese Bürgschaft nicht.",
    c("Bürgschaftserklärung", "Wurde der Wille erklärt, für die Verbindlichkeit eines Dritten einzustehen?", "BGB:765"),
    c("Handelsgeschäft", "War die Bürgschaft für den Bürgen ein Handelsgeschäft?", "HGB:343"));
  add("HGB", "353", "Fälligkeitszinsen", "Ein Kaufmann könnte von einem anderen Kaufmann ab Fälligkeit Zinsen nach § 353 HGB verlangen.", "Für die fällige Hauptforderung können im geprüften Umfang Fälligkeitszinsen verlangt werden.",
    c("Beiderseitiges Handelsgeschäft", "Beruht die Forderung auf einem Handelsgeschäft beider Kaufleute?", "HGB:343"),
    c("Fällige Hauptforderung", "Welcher Hauptforderungsbetrag ist seit welchem Tag fällig und unbezahlt?"),
    c("Zinsforderung", "Sind Zeitraum und Zinssatz zutreffend bestimmt und Zinseszinsen aus der Basis herausgerechnet?", "HGB:352"));
  add("HGB", "366", "Gutgläubiger Erwerb bei Verfügung eines Kaufmanns", "Der Erwerber könnte trotz fehlender Verfügungsbefugnis des Kaufmanns Eigentum erlangt haben.", "Der gute Glaube an die Verfügungsbefugnis trägt unter den geprüften Voraussetzungen den Erwerb.",
    c("Veräußerung im Betrieb", "Hat ein Kaufmann eine fremde bewegliche Sache im Betrieb seines Handelsgewerbes im eigenen Namen veräußert?", "HGB:343"),
    c("Erwerbstatbestand", "Sind Einigung, Übergabe oder deren erforderlicher Ersatz sowie die weiteren Voraussetzungen des in Betracht kommenden Erwerbstatbestands erfüllt?", "BGB:929"),
    c("Guter Glaube", "Vertraute der Erwerber ohne grobe Fahrlässigkeit auf die Verfügungsbefugnis des Veräußerers für den Eigentümer?", "BGB:932"),
    c("Kein Erwerbshindernis", "Erlaubt die Prüfung insbesondere des Abhandenkommens den gutgläubigen Erwerb?", "BGB:935"));
  add("HGB", "377", "Genehmigungsfiktion beim Handelskauf", "Die Ware könnte hinsichtlich des konkreten Mangels nach § 377 Abs. 2 oder 3 HGB als genehmigt gelten.", "Für den geprüften Mangel greift die Genehmigungsfiktion zulasten des Käufers.",
    c("Beiderseitiger Handelskauf", "Betrifft der Kauf von Ware für Käufer und Verkäufer jeweils ein Handelsgeschäft?", "HGB:343"),
    c("Ware abgeliefert", "Hat der Verkäufer die Ware dem Käufer so bereitgestellt, dass er sie untersuchen konnte?"),
    any("Anzeige versäumt", "Welcher Fristverlauf ist für den konkreten Mangel festgestellt?",
      c("Erkennbarer Mangel", "War der Mangel bei der unverzüglich tunlichen Untersuchung erkennbar und unterblieb die rechtzeitige Absendung einer hinreichend konkreten Rüge?"),
      c("Verdeckter Mangel", "Wurde der Mangel erst später entdeckt und unterblieb danach die unverzügliche Absendung einer hinreichend konkreten Rüge?")),
    c("Keine Arglist", "Hat der Verkäufer diesen Mangel nicht arglistig verschwiegen?"));
  add("HGB", "407", "Frachtzahlung", "Der Frachtführer könnte vom Absender die vereinbarte Fracht verlangen.", "Die geprüften Voraussetzungen der Frachtforderung gegen den Absender liegen vor.",
    c("Frachtvertrag", "Hat der Absender die Beförderung und Ablieferung bestimmter Güter im Anwendungsbereich des § 407 Abs. 3 HGB beauftragt?"),
    c("Vereinbarte Fracht", "Welcher Betrag ist für den Transport vereinbart?"),
    c("Fälligkeit", "Ist das Gut abgeliefert oder ergibt sich die Fälligkeit aus einer anderen anwendbaren Regel?", "HGB:420"));
  add("HGB", "425", "Obhutshaftung für Güterschäden", "Der Anspruchsberechtigte könnte gegen den Frachtführer Schadensersatz wegen Verlust oder Beschädigung verlangen.", "Der Vortrag trägt die Obhutshaftung dem Grunde nach. Haftungsanteil und Höchstbetrag richten sich nach den anwendbaren Sonderregeln.",
    c("Frachtvertrag und Berechtigung", "Ist der Gegner Frachtführer und macht eine nach Frachtrecht berechtigte Person den Schaden geltend?", "HGB:407"),
    c("Schaden in der Obhut", "Ging das Gut zwischen Übernahme zur Beförderung und Ablieferung verloren oder wurde es in dieser Zeit beschädigt?"),
    c("Ersatzfähiger Schaden", "Welcher durch die Beschädigung oder den Verlust verursachte Schaden verbleibt nach Berücksichtigung mitwirkender Umstände?", "HGB:431"),
    c("Kein Haftungsausschluss", "Bleibt ein Haftungsanteil unter Berücksichtigung der Ausschlussgründe, insbesondere nach §§ 426, 427 HGB?", "HGB:426"));

  add("GmbHG", "2", "Formgerechte Gründung", "Der Gesellschaftsvertrag der GmbH könnte formgerecht errichtet worden sein.", "Die Errichtung wahrt die geprüften Formerfordernisse.",
    c("Notarielle Beurkundung", "Wurde der Vertrag notariell beurkundet, gegebenenfalls im gesetzlich zugelassenen Videoverfahren?"),
    c("Alle Gründer", "Haben alle Gründer selbst oder durch eine mit der erforderlichen notariellen Vollmacht ausgestattete Person unterzeichnet?"));
  add("GmbHG", "3", "Mindestinhalt der Satzung", "Der Gesellschaftsvertrag könnte alle nach § 3 GmbHG erforderlichen Angaben enthalten.", "Die geprüften Pflichtangaben stehen im Gesellschaftsvertrag.",
    c("Firma, Sitz und Gegenstand", "Sind Firma, Sitz und Unternehmensgegenstand bestimmt?"),
    c("Kapital und Anteile", "Sind Stammkapital sowie Zahl und Nennbeträge der von jedem Gesellschafter übernommenen Geschäftsanteile angegeben?"),
    c("Weitere Vereinbarungen", "Sind etwaige Befristungen und zusätzliche Gesellschafterpflichten in den Vertrag aufgenommen?"));
  add("GmbHG", "5a", "UG zur Eintragung anmelden", "Die Unternehmergesellschaft könnte die besonderen Voraussetzungen für die Anmeldung nach § 5a Abs. 1 und 2 GmbHG erfüllen.", "Firma und vollständige Bareinzahlung erfüllen die besonderen Anforderungen der UG-Gründung.",
    c("Stammkapital unter Mindestbetrag", "Liegt das Stammkapital bei Gründung unter dem gesetzlichen Mindeststammkapital der GmbH?", "GmbHG:5"),
    c("Firma", "Enthält die Firma vollständig die Bezeichnung „Unternehmergesellschaft (haftungsbeschränkt)“ oder „UG (haftungsbeschränkt)“?"),
    c("Vollständige Bareinlage", "Wurde das gesamte Stammkapital vor Anmeldung in Geld eingezahlt, ohne dass Sacheinlagen vorgesehen sind?"));
  add("GmbHG", "7", "Einlagen vor Anmeldung", "Die Kapitalaufbringung könnte für die Anmeldung einer regulären GmbH ausreichen.", "Die gesetzlichen Mindestleistungen zur Anmeldung sind nach dem Vortrag erbracht.",
    c("Viertel je Bareinlage", "Wurde auf jeden bar zu leistenden Anteil mindestens ein Viertel seines Nennbetrags eingezahlt?"),
    c("Gesamtschwelle", "Erreichen eingezahlte Geldbeträge und Nennbeträge der Sacheinlageanteile zusammen mindestens die Hälfte des gesetzlichen Mindeststammkapitals?", "GmbHG:5"),
    c("Sachen frei verfügbar", "Stehen sämtliche geschuldeten Sacheinlagen vor Anmeldung endgültig zur freien Verfügung der Geschäftsführer?"));
  add("GmbHG", "9", "Differenzhaftung bei Sacheinlage", "Die Gesellschaft könnte vom Sacheinleger eine Geldeinlage in Höhe des Fehlbetrags verlangen.", "Der Sacheinleger schuldet den Unterschied zwischen Nennbetrag und tatsächlichem Wert in Geld.",
    c("Sacheinlagevereinbarung", "Welcher Gegenstand ist für welchen Nennbetrag des übernommenen Anteils als Sacheinlage festgesetzt?", "GmbHG:5"),
    c("Unterdeckung bei Anmeldung", "Unterschritt ihr tatsächlicher Wert im Zeitpunkt der Anmeldung den Nennbetrag?"),
    c("Fehlbetrag offen", "Welcher positive Differenzbetrag verbleibt nach bereits geleistetem Ausgleich?"));
  add("GmbHG", "11", "Persönliche Handelndenhaftung", "Der vor Eintragung für die Vor-GmbH Handelnde könnte nach § 11 Abs. 2 GmbHG persönlich haften.", "Der Handelnde haftet für die geprüfte Verbindlichkeit persönlich, mehrere Handelnde als Gesamtschuldner.",
    c("Vor-GmbH", "War die Satzung bei Vornahme des Geschäfts bereits beurkundet und die Gesellschaft noch nicht eingetragen?", "GmbHG:2"),
    c("Organmäßiges Handeln", "Ist die Person als Geschäftsführer oder wie ein solcher im Namen der künftigen Gesellschaft rechtsgeschäftlich aufgetreten?"),
    c("Begründete Verbindlichkeit", "Hat das Geschäft die geltend gemachte Verpflichtung begründet?"),
    c("Haftung besteht fort", "Ist die persönliche Haftung unter Berücksichtigung einer späteren Eintragung und etwaiger Vereinbarungen noch gegeben?"));
  add("GmbHG", "13", "Haftungsträger bestimmen", "Eine Forderung könnte sich allein gegen die GmbH als Schuldnerin richten.", "Für die bezeichnete Gesellschaftsverbindlichkeit haftet nach § 13 Abs. 2 GmbHG das Gesellschaftsvermögen.",
    c("GmbH entstanden", "Ist die Gesellschaft wirksam in das Handelsregister eingetragen?", "GmbHG:11"),
    c("Eigene Schuld der GmbH", "Welche wirksame Handlung oder gesetzliche Regel hat die Verpflichtung der Gesellschaft begründet?", "GmbHG:35"),
    c("Kein eigener Haftungsgrund", "Fehlt für die persönliche Inanspruchnahme eines Gesellschafters ein eigenständiger Verpflichtungs- oder Haftungstatbestand?"));
  add("GmbHG", "15", "Abtretung eines Geschäftsanteils", "Der Erwerber könnte den Geschäftsanteil durch Abtretung nach § 15 Abs. 3 GmbHG erlangt haben.", "Die geprüften Voraussetzungen der Übertragung des bestimmten Anteils liegen vor.",
    c("Bestimmter Anteil", "Welcher bestehende Geschäftsanteil soll zwischen welchen Personen übertragen werden?"),
    c("Notarieller Abtretungsvertrag", "Wurde die auf Übertragung gerichtete Einigung notariell beurkundet?"),
    c("Berechtigung", "Ist der Veräußerer verfügungsbefugt oder ermöglichen die Listenregeln einen gutgläubigen Erwerb?", "GmbHG:16"),
    c("Zusatzvoraussetzungen", "Sind satzungsmäßige Zustimmungen, vereinbarte Bedingungen und weitere Übertragungsvoraussetzungen erfüllt?"));
  add("GmbHG", "16", "Legitimation gegenüber der GmbH", "Die Person könnte gegenüber der Gesellschaft als Anteilsinhaber gelten.", "Für das Gesellschaftsverhältnis greift die geprüfte Listenlegitimation.",
    c("Gesellschafterwechsel", "Ist die Person des Gesellschafters oder der Umfang der Beteiligung verändert?"),
    c("Aufgenommene Liste", "Ist die Person für diesen Anteil in der im Handelsregister aufgenommenen Gesellschafterliste eingetragen?"));
  add("GmbHG", "16", "Gutgläubiger Erwerb vom Nichtberechtigten", "Der Erwerber könnte den Geschäftsanteil trotz fehlender Berechtigung des Veräußerers gutgläubig erworben haben.", "Der Erwerber erlangt das geprüfte Recht aufgrund der Legitimation durch die Liste.",
    c("Wirksames Erwerbsgeschäft", "Ist die rechtsgeschäftliche Verfügung über einen bestehenden Anteil im Übrigen wirksam?", "GmbHG:15"),
    c("Listeneintrag", "Ist der nichtberechtigte Veräußerer als Inhaber dieses Anteils in der aufgenommenen Liste eingetragen?"),
    any("Dauer oder Zurechnung", "Welche Voraussetzung trägt den Rechtsschein?",
      c("Drei Jahre", "War die Liste in Bezug auf den Anteil beim Erwerb bereits mindestens drei Jahre unrichtig?"),
      c("Unrichtigkeit zurechenbar", "Ist die Unrichtigkeit dem tatsächlichen Berechtigten zuzurechnen?")),
    c("Guter Glaube", "War dem Erwerber die fehlende Berechtigung weder bekannt noch infolge grober Fahrlässigkeit unbekannt?"),
    c("Kein Widerspruch", "Fehlte beim Erwerb ein der Liste zugeordneter Widerspruch?"));
  add("GmbHG", "19", "Einlageforderung der GmbH", "Die GmbH könnte vom Gesellschafter Zahlung der offenen Geldeinlage verlangen.", "Die GmbH kann den fälligen Restbetrag der übernommenen Geldeinlage verlangen.",
    c("Einlage übernommen", "Hat der Gesellschafter eine Geldeinlage für den bezeichneten Geschäftsanteil übernommen?", "GmbHG:3"),
    c("Fällig gestellt", "Ist die Einlage nach Satzung oder wirksamer Einforderung in der geltend gemachten Höhe fällig?", "GmbHG:46"),
    c("Betrag offen", "Welcher Rest bleibt nach wirksamen Zahlungen und einer zulässigen Anrechnung, insbesondere bei einer verdeckten Sacheinlage?"));
  add("GmbHG", "21", "Kaduzierung eines Geschäftsanteils", "Der säumige Gesellschafter könnte den Anteil wegen ausstehender Einzahlung verloren haben.", "Mit der wirksamen Ausschlusserklärung geht die Anteilsstellung des säumigen Gesellschafters insoweit verloren.",
    c("Zahlung säumig", "War der eingeforderte Einlagebetrag auf genau diesen Geschäftsanteil fällig und unbezahlt?", "GmbHG:19"),
    c("Erneute Zahlungsaufforderung", "Wurde per eingeschriebenem Brief eine mindestens einmonatige Nachfrist unter konkreter Ausschlussandrohung bestimmt?"),
    c("Nachfrist verstrichen", "Blieb die geschuldete Einzahlung bis zum Ablauf der Nachfrist aus?"),
    c("Ausschluss erklärt", "Wurde der Verlust des Geschäftsanteils anschließend durch eingeschriebenen Brief erklärt?"));
  add("GmbHG", "29", "Auszahlung des Gewinnanteils", "Der Gesellschafter könnte Zahlung seines Anteils am ausgeschütteten Gewinn verlangen.", "Die GmbH schuldet dem berechtigten Gesellschafter den errechneten Gewinnanteil.",
    c("Ausschüttungsberechtigt", "Vermittelt der Geschäftsanteil dem Anspruchsteller für diesen Zeitraum ein Gewinnbezugsrecht?", "GmbHG:16"),
    c("Ausschüttung bestimmt", "Welcher Betrag steht nach Feststellung des Jahresabschlusses und wirksamer Ergebnisverwendung zur Verteilung?"),
    c("Anteil berechnet", "Welcher Betrag entfällt nach dem Verhältnis der Geschäftsanteile oder einem wirksamen abweichenden Verteilungsmaßstab auf den Anspruchsteller?"),
    c("Auszahlung zulässig", "Ist die Auszahlung im maßgeblichen Zeitpunkt mit der Kapitalerhaltung vereinbar?", "GmbHG:30"));
  add("GmbHG", "30", "Verbotene Auszahlung", "Eine Vermögensleistung an einen Gesellschafter könnte gegen die Kapitalerhaltung verstoßen.", "Die geprüfte Leistung unterliegt dem Auszahlungsverbot. Eine Erstattung richtet sich nach § 31 GmbHG.",
    c("Leistung an Gesellschafter", "Ist dem Gesellschafter offen oder mittelbar aufgrund seines Gesellschaftsverhältnisses Vermögen zugeflossen?"),
    c("Stammkapital angegriffen", "Wurde eine bilanzielle Unterdeckung bezogen auf das Stammkapital ausgelöst oder vertieft?"),
    c("Keine gesetzliche Ausnahme", "Fehlen ein einschlägiger Unternehmensvertrag, eine vollwertige Gegenleistung oder Rückgewährforderung sowie eine privilegierte Darlehensrückzahlung?"));
  add("GmbHG", "31", "Erstattung verbotener Zahlung", "Die GmbH könnte vom Empfänger Erstattung einer verbotenen Auszahlung verlangen.", "Der Empfänger muss den geprüften Betrag an die Gesellschaft erstatten.",
    c("Verbotene Auszahlung", "Wurde gegen § 30 GmbHG verstoßen?", "GmbHG:30"),
    c("Empfänger", "Ist der Gegner Empfänger oder ist ihm die Zuwendung rechtlich zuzurechnen?"),
    any("Umfang der Erstattung", "Warum ist die Zahlung im geltend gemachten Umfang zu erstatten?",
      c("Kein guter Glaube", "Fehlte beim Empfang der gute Glaube an die Zulässigkeit der Auszahlung?"),
      c("Gläubigerbefriedigung", "Ist die Erstattung bei gutgläubigem Empfang in dieser Höhe zur Befriedigung von Gesellschaftsgläubigern erforderlich?")) );
  add("GmbHG", "34", "Einziehung ohne Zustimmung", "Der Geschäftsanteil könnte durch eine zulässige Zwangseinziehung untergegangen sein.", "Die gesetzlichen und satzungsmäßigen Voraussetzungen der geprüften Einziehung sind erfüllt.",
    c("Vorherige Satzungsgrundlage", "Waren Einziehung und deren Voraussetzungen bereits vor Erwerb dieses Anteils in der Satzung geregelt?"),
    c("Einziehungsgrund", "Welche konkreten Tatsachen erfüllen den vorgesehenen Einziehungsgrund?"),
    c("Beschluss und Wirksamwerden", "Hat das zuständige Organ wirksam beschlossen und wurde der Beschluss dem Betroffenen gegenüber wirksam?", "GmbHG:46"),
    c("Kapitalschutz", "Ist die Abfindung mit der Kapitalerhaltung vereinbar, insbesondere hinsichtlich der bei Beschlussfassung absehbaren Finanzierung?", "GmbHG:30"));
  add("GmbHG", "35", "Vertretung durch Geschäftsführer", "Das Geschäft könnte die GmbH aufgrund einer Erklärung ihres Geschäftsführers binden.", "Die organschaftliche Erklärung ist der GmbH zuzurechnen.",
    c("Geschäftsführer bestellt", "War die handelnde Person wirksam zum Geschäftsführer bestellt?"),
    c("Vertretungsmodus", "Wurde bei mehreren Geschäftsführern der nach Satzung oder Gesetz geltende Vertretungsmodus eingehalten?"),
    c("Für die GmbH gehandelt", "Gab der Geschäftsführer die konkrete Erklärung im Namen der Gesellschaft ab?", "BGB:164"),
    c("Vertretung zulässig", "War das Geschäft insbesondere unter den Regeln über Selbstkontrahieren und Mehrvertretung zulässig?", "BGB:181"));
  add("GmbHG", "37", "Interne Grenze und Außenwirkung", "Das Geschäft könnte die GmbH trotz eines internen Zustimmungsvorbehalts binden.", "Die geprüfte interne Beschränkung steht der Außenwirkung des Geschäfts nicht entgegen.",
    c("Organschaftliche Befugnis", "Handelte ein Geschäftsführer innerhalb seiner gesetzlichen Vertretungsmacht und im erforderlichen Vertretungsmodus?", "GmbHG:35"),
    c("Interne Beschränkung", "Beschränkt sich das Hindernis auf eine Weisung oder einen Zustimmungsvorbehalt im Innenverhältnis?"),
    c("Kein Missbrauch", "Blieb die Gegenseite schutzwürdig, insbesondere ohne Kollusion oder evidenten Missbrauch der Vertretungsmacht?"));
  add("GmbHG", "38", "Abberufung eines Geschäftsführers", "Die Organstellung des Geschäftsführers könnte durch Widerruf der Bestellung beendet worden sein.", "Die Abberufung beendet die Organstellung. Ansprüche aus dem Dienstvertrag sind eigenständig zu prüfen.",
    c("Zuständiges Organ", "Hat das zuständige Organ mit der erforderlichen Mehrheit die Bestellung widerrufen?", "GmbHG:46"),
    c("Satzungsgrenzen", "Ist die freie Abberufung zulässig oder liegt der nach der Satzung erforderliche wichtige Grund vor?"),
    c("Abberufung wirksam", "Wurde dem Geschäftsführer der Beschluss mitgeteilt und ist der vorgesehene Wirksamkeitszeitpunkt erreicht?"));
  add("GmbHG", "43", "Schadensersatz gegen Geschäftsführer", "Die GmbH könnte ihren Geschäftsführer aus § 43 Abs. 2 GmbHG auf Ersatz ihres Schadens in Anspruch nehmen.", "Der Geschäftsführer haftet der GmbH für den durch seine Pflichtverletzung verursachten Schaden.",
    c("Organstellung", "War der Gegner bei dem schädigenden Verhalten Geschäftsführer der Gesellschaft?", "GmbHG:35"),
    c("Geschäftsführerpflicht verletzt", "Welche konkrete Organpflicht wurde verletzt? Bei unternehmerischen Entscheidungen ist der zulässige Ermessensspielraum einzubeziehen."),
    c("Verschulden", "Bleibt unter Berücksichtigung einer Entlastung eine vorwerfbare Abweichung von der Sorgfalt eines ordentlichen Geschäftsmanns?"),
    c("Kausaler Gesellschaftsschaden", "Welche nachteilige Vermögensdifferenz ist der GmbH gerade durch die Pflichtverletzung entstanden?", "BGB:249"));
  add("GmbHG", "43a", "Sofortige Kreditrückgewähr", "Die GmbH könnte von der Leitungsperson sofortige Rückgewähr eines unzulässigen Kredits verlangen.", "Der noch offene verbotswidrige Kredit ist sofort zurückzugewähren.",
    c("Erfasste Leitungsperson", "Ist der Empfänger Geschäftsführer, anderer gesetzlicher Vertreter, Prokurist oder zum gesamten Betrieb ermächtigter Handlungsbevollmächtigter?"),
    c("Kredit aus gebundenem Vermögen", "Wurde der Kredit aus dem zur Erhaltung des Stammkapitals erforderlichen Gesellschaftsvermögen gewährt?", "GmbHG:30"),
    c("Kreditbetrag offen", "Welcher verbotswidrig gewährte Betrag steht noch zur Rückzahlung aus?"));
  add("GmbHG", "47", "Stimmverbot bei Entlastung", "Ein Gesellschafter könnte von der Abstimmung über seine Entlastung ausgeschlossen sein.", "Der Betroffene darf bei diesem Beschluss weder eigene noch fremde Stimmen ausüben.",
    c("Gesellschafter", "Ist der Abstimmende Gesellschafter der GmbH?", "GmbHG:16"),
    c("Eigene Entlastung", "Soll gerade dieser Gesellschafter durch den konkreten Beschluss entlastet oder von einer Verbindlichkeit befreit werden?"));
  add("GmbHG", "48", "Schriftliches Beschlussverfahren", "Die Gesellschafter könnten nach § 48 Abs. 2 GmbHG ohne Versammlung beschließen.", "Eine Versammlung war für den geprüften Beschluss entbehrlich.",
    c("Gesellschafterkreis", "Wurden sämtliche für das Verfahren maßgeblichen Gesellschafter beteiligt?", "GmbHG:16"),
    any("Zustimmung aller", "Welche gesetzliche Alternative für den Verzicht auf die Versammlung ist erfüllt?",
      c("Zustimmung zur Bestimmung", "Haben sich sämtliche Gesellschafter in Textform mit der konkreten Regelung einverstanden erklärt?", "BGB:126b"),
      c("Zustimmung zur Abstimmungsart", "Haben sich sämtliche Gesellschafter in Textform mit der Stimmabgabe in Textform einverstanden erklärt und wurde so abgestimmt?", "BGB:126b")));
  add("GmbHG", "50", "Einberufungsverlangen der Minderheit", "Die Minderheit könnte die Einberufung einer Gesellschafterversammlung verlangen.", "Die Geschäftsführer müssen dem wirksamen Einberufungsverlangen entsprechen.",
    c("Minderheitsquorum", "Erreichen die Geschäftsanteile der Antragsteller zusammen ein Zehntel des Stammkapitals oder die wirksam herabgesetzte Satzungsschwelle?"),
    c("Zweck und Gründe", "Bezeichnet das an die zuständige Stelle gerichtete Verlangen den Zweck der Versammlung und die Gründe für ihre Einberufung?"));
  add("GmbHG", "51a", "Auskunft oder Einsicht", "Der Gesellschafter könnte von der GmbH Auskunft über Gesellschaftsangelegenheiten oder Einsicht in Bücher und Schriften verlangen.", "Die verlangte Auskunft oder Einsicht ist unverzüglich zu gewähren.",
    c("Gesellschafterstellung", "Ist der Antragsteller im Verhältnis zur Gesellschaft Gesellschafter?", "GmbHG:16"),
    c("Konkretes Verlangen", "Betrifft das Verlangen Gesellschaftsangelegenheiten oder die Bücher und Schriften der GmbH?"),
    c("Keine wirksame Verweigerung", "Fehlt eine durch Gesellschafterbeschluss getragene Verweigerung wegen drohender gesellschaftsfremder Nutzung mit nicht unerheblichem Nachteil?"));
  add("GmbHG", "53", "Beschluss zur Satzungsänderung", "Die Gesellschafter könnten die Satzungsänderung wirksam beschlossen haben.", "Der Änderungsbeschluss erfüllt die geprüften Anforderungen. Rechtswirksam wird die Änderung durch Registereintragung.",
    c("Beschlussfassung", "Haben die Gesellschafter ordnungsgemäß über den bestimmten neuen Satzungsinhalt beschlossen?", "GmbHG:48"),
    c("Erforderliche Mehrheit", "Wurden die erforderlichen drei Viertel der abgegebenen Stimmen sowie zusätzliche Satzungserfordernisse erreicht?"),
    c("Zusatzleistungen", "Haben bei einer Vermehrung von Leistungen alle betroffenen Gesellschafter zugestimmt?"),
    c("Notarielle Beurkundung", "Ist der Beschluss nach dem zulässigen Verfahren notariell beurkundet?", "GmbHG:54"));
  add("GmbHG", "73", "Haftung der Liquidatoren", "Die Gesellschaft könnte von den Liquidatoren Ersatz gesetzwidrig verteilter Beträge verlangen.", "Die verantwortlichen Liquidatoren sind der Gesellschaft zum Ersatz der verbotswidrig verteilten Beträge verpflichtet.",
    c("Verteilung in Liquidation", "Welcher Liquidator hat welches Gesellschaftsvermögen an die Gesellschafter verteilt?"),
    any("Verteilungsverbot verletzt", "Weshalb war diese Verteilung gesperrt?",
      c("Sperrjahr lief", "War seit dem öffentlichen Gläubigeraufruf noch kein Jahr abgelaufen?"),
      c("Gläubiger ungesichert", "Fehlte die gebotene Tilgung, Hinterlegung oder Sicherstellung einer Gesellschaftsschuld?")),
    c("Zurechenbarer Betrag", "In welcher Höhe ist dem in Anspruch genommenen Liquidator die pflichtwidrige Verteilung vorwerfbar?"));
  add("AktG", "53a", "Ungleichbehandlung von Aktionären", "Die AG könnte gegen das Gebot verstoßen haben, Aktionäre unter gleichen Voraussetzungen gleich zu behandeln.", "Die Behandlung verletzt nach den festgestellten Umständen § 53a AktG.",
    c("Maßnahme der AG", "Welche der Gesellschaft zurechenbare Maßnahme betrifft den Aktionär in seiner Mitgliedschaft?"),
    c("Vergleichbare Lage", "Welche anderen Aktionäre befanden sich hinsichtlich der Maßnahme in gleicher rechtlicher und tatsächlicher Lage?"),
    c("Sachwidriger Unterschied", "Welcher Nachteil wurde gerade diesem Aktionär zugefügt und weshalb fehlt ein tragfähiger sachlicher Grund?"));
  add("AktG", "54", "Offene Bareinlage", "Der AG könnte gegen den Aktionär ein Anspruch auf Einzahlung des noch offenen Ausgabebetrags zustehen.", "Die AG kann die eingeforderte offene Bareinlage in der geprüften Höhe verlangen.",
    c("Einlage übernommen", "Welche Aktien hat der Schuldner zu welchem Ausgabebetrag übernommen?"),
    c("Bareinlage geschuldet", "Welcher Betrag ist in Geld zu leisten, nachdem satzungsmäßige Sacheinlagen und bewirkte Leistungen berücksichtigt wurden?"),
    c("Einzahlung eingefordert", "Wann und mit welchem Zahlungstermin forderte der Vorstand den Betrag formwirksam ein?", "AktG:63"));
  add("AktG", "57", "Verbotene Einlagenrückgewähr", "Eine Leistung an einen Aktionär könnte gegen das Verbot der Einlagenrückgewähr verstoßen.", "Die geprüfte Leistung fällt unter das Rückgewährverbot. Den Rückgewähranspruch regelt § 62 AktG.",
    c("Vermögensleistung", "Welchen Vermögensvorteil gewährte die AG dem Aktionär oder für dessen Rechnung?"),
    c("Gesellschaftsverhältnis", "Warum beruht der Vorteil auf der Aktionärsstellung und überschreitet die zulässige Gewinnausschüttung?", "AktG:58"),
    c("Keine gesetzliche Ausnahme", "Warum greifen weder ein zulässiger Erwerb eigener Aktien noch die Ausnahmen für Unternehmensverträge, vollwertige Gegenansprüche oder Aktionärsdarlehen ein?"));
  add("AktG", "58", "Auszahlung der Dividende", "Der Aktionär könnte aus § 58 Abs. 4 AktG Zahlung seines Anteils am ausgeschütteten Bilanzgewinn verlangen.", "Der Aktionär kann Zahlung des geprüften fälligen Gewinnanteils verlangen.",
    c("Bezugsberechtigung", "Welche Aktien vermitteln dem Berechtigten für die beschlossene Ausschüttung das Gewinnbezugsrecht?"),
    c("Gewinnverwendung", "Welchen Betrag weist der wirksame Gewinnverwendungsbeschluss auf Grundlage des festgestellten Abschlusses zur Ausschüttung aus?"),
    c("Individueller Anteil", "Welcher Betrag entfällt nach Kapitalanteil, Satzung und Rechten der Aktiengattung auf die betreffenden Aktien?", "AktG:60"),
    c("Fälligkeit", "Ist der dritte Geschäftstag nach dem Beschluss oder ein wirksam bestimmter späterer Zahlungstermin erreicht?"));
  add("AktG", "60", "Höhe des Gewinnanteils", "Der auf den Aktionär entfallende Anteil am verteilbaren Gewinn könnte sich nach § 60 AktG bestimmen.", "Die geprüfte Verteilungsregel ergibt den dargelegten Anteil am ausschüttbaren Gewinn.",
    c("Verteilungsmasse", "Welcher Bilanzgewinn steht zur Verteilung an die Aktionäre bereit?", "AktG:58"),
    c("Verteilungsregel", "Welcher Maßstab folgt aus der Satzung oder mangels Sonderregel aus den Anteilen am Grundkapital?"),
    c("Unterschiedliche Einzahlungen", "Wie wirken sich bei Anwendung des gesetzlichen Maßstabs unterschiedlich geleistete Einlagen und ihre Leistungszeitpunkte auf Vorweg- und Restverteilung aus?"));
  add("AktG", "62", "Rückgewähr einer verbotenen Leistung", "Die AG könnte vom Aktionär Rückgewähr einer aktienrechtswidrigen Leistung verlangen.", "Die AG kann Rückgewähr der in der Prüfung bestimmten Leistung verlangen.",
    c("Leistung empfangen", "Welche Leistung der AG hat der Aktionär wann und in welcher Höhe erhalten?"),
    c("Aktienrechtlicher Verstoß", "Welches konkrete aktienrechtliche Verbot verletzt die Zuwendung?", "AktG:57"),
    any("Art der Leistung", "Welche Voraussetzungen gelten für den Bezug?", c("Sonstige Leistung", "Wurde die Leistung außerhalb eines Bezugs als Gewinnanteil empfangen?"), c("Unberechtigter Gewinnbezug", "Wusste der Empfänger des Gewinnanteils vom fehlenden Bezugsrecht oder blieb ihm dies infolge von Fahrlässigkeit unbekannt?")));
  add("AktG", "63", "Zinsen auf ausstehende Einlagen", "Die AG könnte nach § 63 Abs. 2 AktG Zinsen auf eine verspätet eingezahlte Einlage verlangen.", "Die AG kann jährlich fünf Prozent Zinsen auf den rückständigen Betrag ab Fälligkeit verlangen.",
    c("Offene Einlage", "Welche Einlage schuldete der Aktionär der Gesellschaft?", "AktG:54"),
    c("Fälligkeit ausgelöst", "Wann endete der in der ordnungsgemäßen Aufforderung bestimmte Zahlungszeitraum?"),
    c("Rückstand", "Welcher Teil der fälligen Einlage blieb für welchen Zeitraum unbezahlt?"));
  add("AktG", "76", "Leitung in eigener Verantwortung", "Die Entscheidung könnte zur eigenverantwortlichen Leitung der AG durch den Vorstand gehören.", "Die geprüfte Leitungsentscheidung fällt in die eigene Verantwortung des Vorstands.",
    c("Leitungsmaßnahme", "Welche unternehmerische Leitungsentscheidung für die AG steht an?"),
    c("Organzuständigkeit", "Weshalb verbleibt die Entscheidung nach Gesetz, Satzung und konkreter Aufgabenverteilung beim Vorstand?", "AktG:119"),
    c("Konzernrecht", "Warum vermittelt insbesondere ein Beherrschungsvertrag keinem anderen Unternehmen ein einschlägiges Weisungsrecht?", "AktG:308"));
  add("AktG", "78", "Aktive Vertretung der AG", "Die rechtsgeschäftliche Erklärung könnte die AG aufgrund der organschaftlichen Vertretungsmacht des Vorstands binden.", "Die Erklärung wirkt nach dem geprüften Vertretungstatbestand für die AG.",
    c("Handeln für die AG", "Wer hat erkennbar im Namen der AG eine eigene Erklärung abgegeben?", "BGB:164"),
    c("Zuständiges Organ", "Warum ist für dieses Geschäft der Vorstand vertretungsbefugt, insbesondere gegenüber der Gegenpartei?", "AktG:112"),
    any("Vertretungsregel", "Welche Vertretungsregel deckt die Erklärung?", c("Gesamtvertretung", "Haben bei Gesamtvertretung sämtliche erforderlichen Organmitglieder mitgewirkt?"), c("Einzel- oder Mischvertretung", "Deckt eine wirksame Einzelvertretungs- oder Mischvertretungsregel die konkrete Zeichnung einschließlich eines erforderlichen Prokuristen?"), c("Geschäftsermächtigung", "Haben die Gesamtvertreter das handelnde Mitglied wirksam für dieses Geschäft oder diese Geschäftsart ermächtigt?")));
  add("AktG", "82", "Interne Bindung des Vorstands", "Das Vorstandsmitglied könnte mit der Maßnahme eine interne Beschränkung seiner Geschäftsführungsbefugnis verletzt haben.", "Die Maßnahme verletzt die geprüfte interne Bindung. Für die Außenvertretung gilt § 82 Abs. 1 AktG.",
    c("Wirksame Vorgabe", "Welche zulässige Bindung folgt aus Satzung, Organbeschluss oder Geschäftsordnung?"),
    c("Geschäft erfasst", "Welche konkrete Geschäftsführungsmaßnahme fällt unter die Vorgabe?"),
    c("Vorgabe missachtet", "Welche erforderliche Zustimmung oder sonstige Bedingung fehlte bei Vornahme des Geschäfts?"));
  add("AktG", "84", "Abberufung aus wichtigem Grund", "Der Aufsichtsrat könnte die Bestellung eines Vorstandsmitglieds nach § 84 Abs. 4 AktG aus wichtigem Grund widerrufen haben.", "Der geprüfte Widerruf der Organbestellung ist auf einen wichtigen Grund gestützt.",
    c("Bestehendes Amt", "Welche Bestellung zum Vorstandsmitglied ist betroffen?"),
    c("Wichtiger Grund", "Welche Tatsachen tragen eine grobe Pflichtverletzung, fehlende Geschäftsführungsfähigkeit oder einen tragfähigen Vertrauensentzug der Hauptversammlung?"),
    c("Wirksamer Widerruf", "Welchen ordnungsgemäßen Beschluss hat der zuständige Aufsichtsrat gefasst und wann wurde der Widerruf mitgeteilt?"));
  add("AktG", "88", "Schadensersatz wegen Wettbewerbs", "Die AG könnte von einem Vorstandsmitglied Schadensersatz wegen Verletzung des Wettbewerbsverbots verlangen.", "Der AG steht nach den geprüften Tatsachen Ersatz des durch den Wettbewerb verursachten Schadens zu.",
    c("Organstellung", "War die Person während der Tätigkeit Vorstandsmitglied dieser AG?"),
    c("Verbotene Tätigkeit", "Welches Handelsgewerbe, Geschäft im Geschäftszweig der AG oder Organamt beziehungsweise welche Stellung als persönlich haftender Gesellschafter erfüllt § 88 Abs. 1?"),
    c("Fehlende Einwilligung", "Weshalb deckte keine wirksame, bestimmte Einwilligung des Aufsichtsrats die Tätigkeit?"),
    c("Vorwerfbarer Schaden", "Welchen bezifferbaren Schaden hat die vorwerfbare Wettbewerbstätigkeit bei der AG verursacht?"));
  add("AktG", "93", "Innenhaftung des Vorstands", "Die AG könnte vom Vorstandsmitglied Ersatz eines durch pflichtwidrige Geschäftsführung entstandenen Schadens verlangen.", "Die AG kann Ersatz des dem Vorstandsmitglied zurechenbaren Schadens verlangen.",
    c("Amtsausübung", "Welche Handlung oder Unterlassung fiel in den Aufgabenbereich des Vorstandsmitglieds?"),
    c("Pflichtverletzung", "Welche gesetzliche, satzungsmäßige oder organschaftliche Pflicht hat das Mitglied objektiv verletzt? Bei unternehmerischen Entscheidungen ist der Handlungsspielraum des § 93 Abs. 1 Satz 2 zu prüfen."),
    c("Vertretenmüssen", "Weshalb ist die Pflichtverletzung vorwerfbar? Bei Streit über die angewandte Sorgfalt trifft das Vorstandsmitglied die Beweislast."),
    c("Schaden und Kausalität", "Welche Vermögensdifferenz der AG wurde gerade durch die Pflichtverletzung verursacht?"),
    c("Kein haftungsbefreiender Beschluss", "Warum beruht die Handlung auf keinem gesetzmäßigen Hauptversammlungsbeschluss im Sinne des § 93 Abs. 4 Satz 1?"));
  add("AktG", "93", "Unternehmerischer Handlungsspielraum", "Die unternehmerische Entscheidung könnte nach § 93 Abs. 1 Satz 2 AktG innerhalb des geschützten Handlungsspielraums liegen.", "Die geprüfte unternehmerische Entscheidung erfüllt die Voraussetzungen des § 93 Abs. 1 Satz 2 AktG.",
    c("Unternehmerische Entscheidung", "Zwischen welchen rechtlich zulässigen Handlungsoptionen war unter Unsicherheit zu wählen?"),
    c("Angemessene Information", "Welche Informationen wurden angesichts Bedeutung, Kosten und Zeitdruck der Entscheidung eingeholt und ausgewertet?"),
    c("Gesellschaftswohl", "Warum durfte das Vorstandsmitglied bei der Entscheidung vernünftigerweise annehmen, frei von sachfremden Eigeninteressen zum Wohl der AG zu handeln?"));
  add("AktG", "111", "Zustimmungsersatz durch die Hauptversammlung", "Eine Zustimmung der Hauptversammlung könnte die verweigerte Zustimmung des Aufsichtsrats nach § 111 Abs. 4 AktG ersetzen.", "Die Hauptversammlung hat der bezeichneten Geschäftsführungsmaßnahme nach § 111 Abs. 4 AktG zugestimmt.",
    c("Zustimmungsvorbehalt", "Welche in Satzung oder durch den Aufsichtsrat festgelegte Geschäftsart erfasst die Maßnahme?"),
    c("Verweigerung", "Wann hat der Aufsichtsrat seine Zustimmung zu dieser Maßnahme verweigert?"),
    c("Vorlage des Vorstands", "Hat der Vorstand einen Hauptversammlungsbeschluss über die Zustimmung verlangt?"),
    c("Dreiviertelmehrheit", "Erreichte der ordnungsgemäß gefasste Zustimmungsbeschluss mindestens drei Viertel der abgegebenen Stimmen?"));
  add("AktG", "112", "Aufsichtsrat vertritt die AG", "Im Verhältnis zu einem Vorstandsmitglied könnte die AG durch den Aufsichtsrat vertreten werden.", "Die geprüfte Vertretung gegenüber dem Vorstandsmitglied ist dem Aufsichtsrat zugewiesen.",
    c("Gegenüberstellung", "An welchem Rechtsgeschäft oder Verfahren sind die AG und ein Vorstandsmitglied auf verschiedenen Seiten beteiligt?"),
    c("Organhandeln", "Wie hat der Aufsichtsrat die Entscheidung getroffen und die Erklärung durch vertretungsbefugte Personen umgesetzt oder entgegengenommen?"));
  add("AktG", "116", "Innenhaftung des Aufsichtsrats", "Die AG könnte ein Aufsichtsratsmitglied nach §§ 116, 93 Abs. 2 AktG auf Ersatz eines Schadens in Anspruch nehmen.", "Die AG kann den durch die schuldhafte Organpflichtverletzung verursachten Schaden ersetzt verlangen.",
    c("Organpflicht", "Welche Überwachungs-, Verschwiegenheits- oder sonstige Organpflicht traf das Aufsichtsratsmitglied?", "AktG:111"),
    c("Sorgfaltsverstoß", "Welche gebotene Maßnahme hat das Mitglied schuldhaft unterlassen oder welche pflichtwidrige Maßnahme getroffen?", "AktG:93"),
    c("Kausaler Schaden", "Wie stünde das Vermögen der AG bei pflichtgemäßem Verhalten und welcher konkrete Schaden folgt aus der Abweichung?"),
    c("Haftungsgrenzen", "Weshalb greift bei sinngemäßer Anwendung des § 93 Abs. 4 keine Haftungsbefreiung ein?", "AktG:93"));
  add("AktG", "119", "Beschluss über Geschäftsführung", "Die Hauptversammlung könnte zur Entscheidung über eine vom Vorstand vorgelegte Geschäftsführungsfrage befugt sein.", "Für die bezeichnete Vorlage besteht die Entscheidungszuständigkeit nach § 119 Abs. 2 AktG.",
    c("Geschäftsführungsfrage", "Welche Maßnahme fällt grundsätzlich in den Aufgabenbereich des Vorstands?", "AktG:76"),
    c("Beschlussverlangen", "Durch welche Entscheidung hat der Vorstand verlangt, dass die Hauptversammlung über genau diese Maßnahme beschließt?"));
  add("AktG", "122", "Minderheit verlangt Einberufung", "Die Aktionärsminderheit könnte vom Vorstand die Einberufung einer Hauptversammlung verlangen.", "Der Vorstand muss aufgrund des geprüften Minderheitsverlangens eine Hauptversammlung einberufen.",
    c("Beteiligungsquote", "Erreichen die Anteile zusammen fünf Prozent des Grundkapitals oder eine geringere satzungsmäßige Schwelle?"),
    c("Besitzdauer", "Wie weisen die Antragsteller den Aktienbesitz seit mindestens 90 Tagen vor Zugang und bis zur Entscheidung des Vorstands nach?"),
    c("Form und Zugang", "Wann ging dem Vorstand das Verlangen in Schriftform oder in der abweichend bestimmten Satzungsform zu?"),
    c("Zweck und Gründe", "Sind der zulässige Zweck der Versammlung und die Gründe für das Verlangen angegeben?"));
  add("AktG", "131", "Auskunft in der Präsenzversammlung", "Der Aktionär könnte in der Hauptversammlung vom Vorstand Auskunft zu einer Angelegenheit der Gesellschaft verlangen.", "Zu der geprüften Frage ist dem Aktionär Auskunft nach § 131 Abs. 1 AktG zu erteilen.",
    c("Berechtigtes Verlangen", "Welcher teilnahmeberechtigte Aktionär hat während der Versammlung welche konkrete Frage innerhalb wirksamer Rede- und Fragezeitvorgaben gestellt?"),
    c("Angelegenheit der AG", "Welcher Sachverhalt der AG oder welche erfasste Beziehung zu einem verbundenen Unternehmen wird angesprochen?"),
    c("Tagesordnungsbezug", "Warum ist die Auskunft für die sachgemäße Beurteilung des benannten Tagesordnungspunkts erforderlich?"),
    c("Kein Verweigerungsgrund", "Weshalb liegt kein gesetzlicher Grund zur Auskunftsverweigerung nach § 131 Abs. 3 vor?"));
  add("AktG", "132", "Gerichtliche Entscheidung über Auskunft", "Der Aktionär könnte eine gerichtliche Entscheidung über das verweigerte Auskunftsverlangen erreichen.", "Der geprüfte Antrag auf Erteilung der verweigerten Auskunft ist begründet und zulässig.",
    c("Berechtigter Antragsteller", "Hat der Aktionär die Auskunft selbst vergeblich verlangt oder die weiteren Teilnahme-, Beschluss- und Widerspruchsvoraussetzungen des Abs. 2 erfüllt?"),
    c("Auskunft geschuldet", "Welche nach § 131 geschuldete Information hat der Vorstand verweigert?", "AktG:131"),
    c("Form und Frist", "Ist der Antrag binnen zwei Wochen nach der Hauptversammlung bei dem zuständigen Landgericht am Sitz der AG gestellt worden?"));
  add("AktG", "136", "Stimmverbot wegen eigener Betroffenheit", "Für den Beschluss könnte ein Aktionär nach § 136 Abs. 1 AktG vom Stimmrecht ausgeschlossen sein.", "Das Stimmrecht durfte für den geprüften Beschluss nicht ausgeübt werden.",
    c("Personenbezug", "Wen betrifft die zur Abstimmung gestellte Maßnahme unmittelbar?"),
    any("Beschlussinhalt", "Welcher persönliche Interessenkonflikt liegt vor?", c("Eigene Entlastung", "Soll über die Entlastung dieser Person abgestimmt werden?"), c("Erlass einer Schuld", "Soll die Person von einer Verbindlichkeit befreit werden?"), c("Anspruchsverfolgung", "Soll die AG einen Anspruch gegen diese Person geltend machen?")),
    c("Stimmrechtsausübung", "Sollte die betroffene Person für eigene oder fremde Rechnung stimmen oder sollte jemand für ihre betroffenen Aktien stimmen?"));
  add("AktG", "179", "Beschluss über Satzungsänderung", "Die Hauptversammlung könnte die Änderung der Satzung wirksam beschlossen haben.", "Die geprüften Beschlussvoraussetzungen sind erfüllt. Die Satzungsänderung wird mit der erforderlichen Registereintragung wirksam.",
    c("Beschlussgegenstand", "Welcher Satzungsinhalt soll geändert werden und hat die zuständige Hauptversammlung darüber beschlossen?"),
    c("Erforderliche Mehrheiten", "Sind die erforderliche Stimmenmehrheit und die gesetzliche oder satzungsmäßige Kapitalmehrheit erreicht? Grundsätzlich sind drei Viertel des vertretenen Grundkapitals erforderlich."),
    c("Sonderrechte gewahrt", "Sind zusätzliche Satzungserfordernisse und gegebenenfalls die erforderlichen Sonderbeschlüsse benachteiligter Aktiengattungen erfüllt?"));
  add("AktG", "186", "Bezug neuer Aktien", "Der Aktionär könnte Zuteilung eines seinem bisherigen Kapitalanteil entsprechenden Teils der neuen Aktien verlangen.", "Dem Aktionär steht das fristgerecht ausgeübte Bezugsrecht im geprüften Umfang zu.",
    c("Bezugsberechtigung", "Welche bisherigen Aktien vermitteln das Bezugsrecht bei der konkreten Kapitalerhöhung?"),
    c("Bezugsrecht erhalten", "In welchem Umfang besteht das Bezugsrecht nach Prüfung eines etwaigen Ausschlussbeschlusses?"),
    c("Ausübung", "Wie übte der Aktionär sein Bezugsrecht innerhalb der maßgeblichen, mindestens zweiwöchigen Bezugsfrist aus?"),
    c("Bezugsverhältnis", "Wie viele neue Aktien entfallen nach dem Verhältnis der Beteiligung am bisherigen Grundkapital auf den Aktionär?"));
  add("AktG", "186", "Vereinfachter Bezugsrechtsausschluss", "Das Bezugsrecht könnte bei einer Barkapitalerhöhung nach § 186 Abs. 3 Satz 4 AktG wirksam ausgeschlossen worden sein.", "Die geprüften Voraussetzungen eines vereinfachten Bezugsrechtsausschlusses sind erfüllt.",
    c("Barkapitalerhöhung", "Erfolgt die Kapitalerhöhung gegen Bareinlagen und beträgt sie höchstens zwanzig Prozent des Grundkapitals?"),
    c("Börsenpreis", "Unterschreitet der Ausgabebetrag den maßgeblichen Börsenpreis nur unwesentlich oder gar nicht?"),
    c("Bekanntmachung und Bericht", "Wurde der Ausschluss ausdrücklich ordnungsgemäß bekanntgemacht und der schriftliche Vorstandsbericht mit Begründung von Ausschluss und Ausgabebetrag zugänglich gemacht?"),
    c("Ausschlussbeschluss", "Enthält der ordnungsgemäße Erhöhungsbeschluss den Ausschluss und erreicht er die Dreiviertelmehrheit des vertretenen Grundkapitals sowie höhere Satzungsvorgaben?"));
  add("AktG", "221", "Ermächtigung für Wandelschuldverschreibungen", "Die Hauptversammlung könnte den Vorstand wirksam zur Ausgabe von Wandelschuldverschreibungen ermächtigt haben.", "Die geprüfte Ermächtigung deckt die Ausgabe im beschlossenen Umfang und Zeitraum.",
    c("Instrument", "Räumen die Schuldverschreibungen den Gläubigern oder der Gesellschaft ein Umtausch- oder Bezugsrecht auf Aktien ein?"),
    c("Ermächtigungsbeschluss", "Welche Ausgabe deckt der bestimmende Hauptversammlungsbeschluss und beträgt die Ermächtigungsdauer höchstens fünf Jahre?"),
    c("Mehrheiten", "Sind die erforderliche Stimmen- und Kapitalmehrheit, gegebenenfalls Sonderbeschlüsse nach § 182 Abs. 2 und weitere Satzungserfordernisse erfüllt?", "AktG:182"),
    c("Aktionärsbezugsrecht", "Bleibt das Bezugsrecht der Aktionäre gewahrt oder wurde es wirksam ausgeschlossen?", "AktG:186"));
  add("AktG", "241", "Inhaltliche Nichtigkeit eines Beschlusses", "Der Inhalt des Hauptversammlungsbeschlusses könnte dessen Nichtigkeit nach § 241 Nr. 3 oder 4 AktG begründen.", "Die Nichtigkeit des Beschlusses kann nach den geprüften Umständen geltend gemacht werden.",
    c("Beschluss der Hauptversammlung", "Welcher konkrete Hauptversammlungsbeschluss ist mit welchem Inhalt festgestellt worden?"),
    any("Nichtigkeitsgrund", "Welcher inhaltliche Nichtigkeitsgrund trifft zu?", c("Wesen der AG", "Weshalb ist der Inhalt mit dem Wesen der Aktiengesellschaft unvereinbar?"), c("Gläubiger- oder Allgemeinschutz", "Welche ausschließlich oder überwiegend im Interesse der Gläubiger oder der Allgemeinheit erlassene Vorschrift verletzt der Beschlussinhalt?"), c("Gute Sitten", "Warum verstößt der Inhalt des Beschlusses gegen die guten Sitten?")),
    c("Nichtigkeit noch geltend machbar", "Warum steht eine Heilung nach § 242 der Geltendmachung nicht entgegen?", "AktG:242"));
  add("AktG", "243", "Anfechtungsgrund bei Informationsmangel", "Eine fehlerhafte Auskunft könnte einen Anfechtungsgrund gegen den Hauptversammlungsbeschluss bilden.", "Der geprüfte Informationsmangel begründet einen Anfechtungsgrund. Befugnis und Klagefrist sind gesondert zu prüfen.",
    c("Auskunftspflicht verletzt", "Welche geschuldete Information wurde verweigert, unvollständig oder unrichtig erteilt?", "AktG:131"),
    c("Wesentlichkeit", "Weshalb hätte ein objektiv urteilender Aktionär die Information für die sachgerechte Ausübung seiner Teilnahme- oder Mitgliedschaftsrechte als wesentlich angesehen?"),
    c("Kein Ausschluss", "Weshalb greifen im konkreten Fall weder ein Anfechtungsausschluss nach Abs. 3 noch der Vorrang eines Spruchverfahrens nach Abs. 4 Satz 2?"));
  add("AktG", "245", "Anfechtungsbefugnis eines erschienenen Aktionärs", "Der erschienene Aktionär könnte nach § 245 Satz 1 Nr. 1 AktG zur Anfechtung befugt sein.", "Die Anfechtungsbefugnis des erschienenen Aktionärs ist nach dem Vortrag gegeben.",
    c("Früher Aktienerwerb", "War der Kläger bereits vor Bekanntmachung der Tagesordnung Aktionär?"),
    c("Teilnahme", "Wie war er in der Hauptversammlung anwesend, vertreten oder in der virtuellen Versammlung elektronisch zugeschaltet?"),
    c("Widerspruch", "Wann ließ der Aktionär gegen den angegriffenen Beschluss Widerspruch zur Niederschrift erklären?"));
  add("AktG", "246", "Frist und Erhebung der Anfechtungsklage", "Die Anfechtungsklage könnte fristgerecht gegen die ordnungsgemäß vertretene AG erhoben sein.", "Die geprüften Anforderungen an Frist, Zuständigkeit und Klagegegner sind erfüllt.",
    c("Monatsfrist", "Wann wurde der Beschluss gefasst und wann zugestellt? Bei rechtzeitigem Eingang der Klage ist eine demnächst erfolgte Zustellung nach § 167 ZPO zu berücksichtigen."),
    c("Richtige Beklagte", "Ist die Klage gegen die AG gerichtet und wird diese abhängig von der Person des Klägers nach § 246 Abs. 2 vertreten?"),
    c("Zuständiges Gericht", "Wurde das ausschließlich zuständige Landgericht unter Berücksichtigung der Sitz- und Zuständigkeitsregeln angerufen?"));
})();
