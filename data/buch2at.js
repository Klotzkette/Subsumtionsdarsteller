// Einzelne Prüfwege zum Allgemeinen Schuldrecht. Jeder Weg nennt die geprüfte Rechtsfolge.
(() => {
  "use strict";
  const entries = {};
  const check = (label, question, ref) => ref ? { label, question, ref } : { label, question };
  const any = (label, ...branches) => ({ label, question: "Welche Alternative trägt der Sachverhalt?", any: branches });
  function add(id, title, obersatz, conclusion, ...checks) {
    (entries[id] ||= []).push({ title, obersatz, conclusion, checks });
  }

  add("241", "Rücksichtnahmepflicht", "Aus dem Schuldverhältnis könnte eine Rücksichtnahmepflicht nach § 241 Abs. 2 BGB folgen.", "Die angegebene Rücksichtnahme war geschuldet.",
    check("Schuldverhältnis", "Bestand zwischen den Beteiligten bereits ein gesetzliches, vertragliches oder vorvertragliches Schuldverhältnis?", "311"),
    check("Schutzbedürftiges Interesse", "Welches Recht, Rechtsgut oder Interesse des anderen Teils war von dem Verhalten betroffen?"),
    check("Konkrete Pflicht", "Ergab sich nach Inhalt und Umständen des Schuldverhältnisses die bezeichnete Schutz-, Aufklärungs- oder Rücksichtnahmepflicht?"));
  add("241a", "Unbestellte Lieferung", "Eine unbestellte Leistung könnte nach § 241a BGB Ansprüche gegen den Verbraucher ausschließen.", "Aus der unbestellten Leistung wird gegen den Verbraucher im geprüften Umfang kein Anspruch begründet.",
    check("Unternehmer und Verbraucher", "Hat ein Unternehmer einem Verbraucher Waren geliefert oder eine sonstige Leistung erbracht?", "13"),
    check("Unbestellt", "Erfolgte die konkrete Leistung ohne Bestellung des Verbrauchers?"),
    check("Reichweite des Ausschlusses", "Fällt der geltend gemachte Anspruch unter Absatz 1, bei einem gesetzlichen Anspruch unter Berücksichtigung der Irrtumsfälle in Absatz 2?"));
  add("243", "Konkretisierung der Gattungsschuld", "Das Schuldverhältnis könnte sich nach § 243 Abs. 2 BGB auf die ausgewählte Sache beschränkt haben.", "Die Leistungspflicht hat sich auf die konkret ausgesonderte Sache beschränkt.",
    check("Gattungsschuld", "War die Leistung ursprünglich nur nach Gattungsmerkmalen bestimmt?"),
    check("Leistungstaugliche Auswahl", "Hat der Schuldner eine vertragsgerechte Sache, grundsätzlich mittlerer Art und Güte, ausgewählt?"),
    check("Erforderliche Leistungshandlung", "Hat er je nach Hol-, Bring- oder Schickschuld alles seinerseits zur Leistung Erforderliche getan?", "269"));
  add("249", "Herstellungskosten in Geld", "Der Geschädigte könnte nach § 249 Abs. 2 Satz 1 BGB den zur Herstellung erforderlichen Geldbetrag verlangen.", "Der nachgewiesene erforderliche Herstellungsaufwand ist im geprüften Umfang in Geld ersatzfähig.",
    check("Schadensersatzpflicht", "Besteht aus einer festgestellten Anspruchsgrundlage eine Ersatzpflicht für die Verletzung einer Person oder Beschädigung einer Sache?"),
    check("Erforderlicher Aufwand", "Welche Aufwendungen durfte ein verständiger Geschädigter für die Wiederherstellung als erforderlich ansehen?"),
    check("Umsatzsteuer", "Enthält der bei Sachbeschädigung angesetzte Betrag nur solche Umsatzsteuer, die tatsächlich angefallen ist?"));
  add("250", "Geldersatz nach Fristsetzung", "Der Gläubiger könnte nach § 250 BGB von der Herstellung zum Geldersatz übergegangen sein.", "Der Gläubiger kann Ersatz in Geld verlangen. Der Herstellungsanspruch ist ausgeschlossen.",
    check("Herstellung geschuldet", "War der Schuldner zur Wiederherstellung verpflichtet?", "249"),
    check("Frist und Ablehnung", "Hat der Gläubiger eine angemessene Frist mit der Erklärung gesetzt, die Herstellung nach Fristablauf abzulehnen?"),
    check("Erfolgloser Ablauf", "Ist die Frist ohne rechtzeitige Herstellung verstrichen?"));
  add("251", "Entschädigung in Geld", "Der Ersatzpflichtige könnte nach § 251 Abs. 1 BGB eine Entschädigung in Geld schulden.", "Soweit die bezeichnete Voraussetzung reicht, ist in Geld zu entschädigen.",
    check("Ersatzpflicht", "Steht die Schadensersatzpflicht dem Grunde nach fest?"),
    any("Grenze der Herstellung",
      check("Unmöglichkeit", "Kann der frühere Zustand nicht hergestellt werden?"),
      check("Unzureichende Herstellung", "Bliebe trotz Herstellung eine auszugleichende Vermögenseinbuße?")));
  add("252", "Entgangener Gewinn", "Der Ersatzanspruch könnte nach § 252 BGB den entgangenen Gewinn umfassen.", "Der mit Wahrscheinlichkeit zu erwartende entgangene Gewinn ist im ermittelten Umfang zu ersetzen.",
    check("Haftung und Kausalität", "Hat ein dem Ersatzpflichtigen zurechenbares Ereignis die Gewinnerzielung verhindert?"),
    any("Gewinnerwartung",
      check("Gewöhnlicher Lauf", "Machen Verlauf und Vergleichsdaten einen Gewinn nach dem gewöhnlichen Lauf der Dinge wahrscheinlich?"),
      check("Besondere Umstände", "Begründen bereits getroffene Vorkehrungen oder andere konkrete Umstände die wahrscheinliche Gewinnerzielung?")),
    check("Nettogewinn", "Ist der Ausfall unter Berücksichtigung ersparter Kosten bezifferbar oder anhand greifbarer Tatsachen schätzbar?"));
  add("253", "Schmerzensgeld", "Die verletzte Person könnte nach § 253 Abs. 2 BGB eine billige Entschädigung in Geld verlangen.", "Eine billige Geldentschädigung für den festgestellten immateriellen Schaden ist dem Grunde nach geschuldet.",
    check("Haftung dem Grunde nach", "Besteht eine Schadensersatzpflicht gerade wegen Verletzung des Körpers, der Gesundheit, der Freiheit oder der sexuellen Selbstbestimmung?"),
    check("Immaterieller Schaden", "Welche persönlich erlittenen Beeinträchtigungen sind der Verletzung zuzurechnen?"),
    check("Bemessung", "Welche Tatsachen zu Art, Ausmaß, Dauer und Folgen tragen eine billige Entschädigung?"));
  add("254", "Mitverantwortung bei der Schadensentstehung", "Ein eigener Verursachungsbeitrag des Geschädigten könnte nach § 254 Abs. 1 BGB den Ersatz mindern.", "Bei der Bemessung des Ersatzes sind die festgestellten Beiträge beider Seiten gegeneinander abzuwägen.",
    check("Eigenes Verhalten", "Hat der Geschädigte die in eigenen Angelegenheiten gebotene Rücksicht auf seine Interessen vorwerfbar außer Acht gelassen?"),
    check("Mitursache", "Hat das Verhalten zur Entstehung des konkreten Schadens beigetragen?"),
    check("Abwägung", "Ergibt die Abwägung der feststehenden Verursachungs- und Verschuldensbeiträge eine Kürzung?"));
  add("267", "Erfüllung durch einen Dritten", "Ein Dritter könnte die geschuldete Leistung nach § 267 BGB wirksam bewirken.", "Der Dritte kann durch die zugeordnete Leistung die Schuld des Schuldners erfüllen.",
    check("Drittleistungsfähige Schuld", "Ist der Schuldner nicht zur persönlichen Leistung verpflichtet?"),
    check("Fremdtilgung", "Bewirkt der Dritte die geschuldete Leistung erkennbar auf diese fremde Schuld?"),
    check("Annahme", "Unterbleibt eine nach Widerspruch des Schuldners zulässige Ablehnung durch den Gläubiger?"));
  add("269", "Leistungsort mangels Abrede", "Der Leistungsort könnte sich mangels abweichender Bestimmung aus § 269 Abs. 1 oder 2 BGB ergeben.", "Maßgeblich ist der festgestellte Wohnsitz beziehungsweise der an seine Stelle tretende Ort der gewerblichen Niederlassung.",
    check("Keine anderweitige Bestimmung", "Fehlt eine vertragliche oder gesetzliche Festlegung und ergibt sich auch aus Umständen oder Natur der Schuld kein Leistungsort?"),
    check("Maßgeblicher Ort", "Ist der Wohnsitz des Schuldners bei Entstehung des Schuldverhältnisses oder bei einer im Gewerbebetrieb entstandenen Verbindlichkeit der betreffende Niederlassungsort festgestellt?"));
  add("271", "Sofortige Fälligkeit", "Der Gläubiger könnte die Leistung nach § 271 Abs. 1 BGB sofort verlangen.", "Der Gläubiger kann die Leistung sofort verlangen.",
    check("Entstandene Leistungspflicht", "Ist der konkrete Anspruch entstanden?"),
    check("Keine Leistungszeit", "Ist weder eine Zeit für die Leistung bestimmt noch eine solche aus den Umständen zu entnehmen?"));
  add("273", "Zurückbehaltungsrecht", "Der Schuldner könnte seine Leistung nach § 273 Abs. 1 BGB zurückhalten.", "Der Schuldner kann die Leistung bis zur Bewirkung der ihm gebührenden Leistung verweigern.",
    check("Gegenanspruch", "Hat der Schuldner gegen seinen Gläubiger einen fälligen, durchsetzbaren Anspruch?"),
    check("Zusammenhang", "Rühren Gegenanspruch und Hauptanspruch aus demselben rechtlichen Verhältnis her?"),
    check("Ausübung", "Hat sich der Schuldner zulässigerweise auf das Zurückbehaltungsrecht berufen, ohne dass es vertraglich oder kraft der Natur des Schuldverhältnisses ausgeschlossen oder durch zulässige Sicherheit abgewendet ist?"));
  add("274", "Verurteilung Zug um Zug", "Eine wirksam erhobene Einrede könnte nach § 274 Abs. 1 BGB zu einer Verurteilung Zug um Zug führen.", "Die Verurteilung erfolgt zur Leistung gegen Empfang der Gegenleistung.",
    check("Klage auf Leistung", "Ist der geltend gemachte Hauptanspruch im Übrigen begründet?"),
    check("Erhobene Einrede", "Hat der Beklagte ein bestehendes Zurückbehaltungsrecht wirksam geltend gemacht?", "273"));
  add("275", "Ausschluss wegen Unmöglichkeit", "Der Leistungsanspruch könnte nach § 275 Abs. 1 BGB ausgeschlossen sein.", "Der Leistungsanspruch ist im Umfang der Unmöglichkeit ausgeschlossen.",
    check("Bestimmte Leistung", "Ist der genaue Inhalt der noch geschuldeten Leistung ermittelt, bei einer Gattungsschuld einschließlich einer etwaigen Konkretisierung?", "243"),
    any("Leistungshindernis",
      check("Objektive Unmöglichkeit", "Kann niemand mehr den geschuldeten Leistungserfolg herbeiführen?"),
      check("Subjektive Unmöglichkeit", "Ist die Leistung jedenfalls diesem Schuldner endgültig unmöglich?")));
  add("275", "Einrede des groben Missverhältnisses", "Der Schuldner könnte die Leistung nach § 275 Abs. 2 BGB verweigern.", "Die Leistung kann im festgestellten Umfang verweigert werden.",
    check("Aufwand und Interesse", "Steht der erforderliche Leistungsaufwand in einem groben Missverhältnis zum konkreten Leistungsinteresse des Gläubigers?"),
    check("Zumutbare Anstrengung", "Trägt die Abwägung diese Beurteilung nach Inhalt des Schuldverhältnisses, Treu und Glauben und einer möglichen Verantwortung des Schuldners für das Hindernis?"),
    check("Ausübung", "Hat der Schuldner das Leistungsverweigerungsrecht geltend gemacht?"));
  add("276", "Fahrlässigkeit", "Ein Verhalten könnte nach § 276 Abs. 2 BGB fahrlässig sein.", "Das Verhalten erfüllt den geprüften Fahrlässigkeitsmaßstab.",
    check("Sorgfaltsmaßstab", "Welche Sorgfalt war im betreffenden Verkehrskreis und in der konkreten Situation erforderlich?"),
    check("Sorgfaltspflichtwidrigkeit", "Hat die handelnde Person diese Sorgfalt bei einer vorhersehbaren und vermeidbaren Gefahr außer Acht gelassen?"));
  add("278", "Zurechnung fremden Verschuldens", "Dem Schuldner könnte nach § 278 Satz 1 BGB das Verschulden einer Hilfsperson zuzurechnen sein.", "Der Schuldner muss das festgestellte Verschulden der Hilfsperson wie eigenes vertreten.",
    check("Schuldverhältnis", "Bestand zwischen Anspruchsteller und Schuldner eine Verbindlichkeit, auf welche sich das Verhalten der Hilfsperson bezieht?"),
    any("Zurechenbare Person",
      check("Gesetzlicher Vertreter", "War die Person gesetzlicher Vertreter des Schuldners?"),
      check("Erfüllungsgehilfe", "Wurde die Person mit Wissen und Wollen des Schuldners zur Erfüllung seiner Verbindlichkeit tätig?")),
    check("Verhalten bei Erfüllung", "Besteht ein innerer Zusammenhang zwischen der Pflichtverletzung und der Erfüllung der übertragenen Aufgabe?"),
    check("Verschulden", "Trifft die Hilfsperson ein nach dem für den Schuldner maßgeblichen Maßstab zurechenbares Verschulden?", "276"));
  const deadline = any("Frist oder gesetzlicher Ersatz",
    check("Erfolglose Frist", "Ist eine angemessene Frist zur Leistung oder Nacherfüllung erfolglos abgelaufen?"),
    check("Endgültige Verweigerung", "Hat der Schuldner die Leistung ernsthaft und endgültig verweigert?"),
    check("Besondere Umstände", "Rechtfertigen besondere Umstände nach Abwägung beider Interessen die sofortige Geltendmachung von Schadensersatz?"),
    check("Abmahnung", "Kam eine Frist nach Art der Pflichtverletzung nicht in Betracht und blieb die gebotene Abmahnung ohne Erfolg?"));
  add("281", "Schadensersatz statt der Leistung", "Der Gläubiger könnte nach §§ 280 Abs. 1 und 3, 281 BGB Schadensersatz statt der Leistung verlangen.", "Der Schaden statt der Leistung ist im geprüften Umfang ersatzfähig.",
    check("Fällige Leistungspflicht", "Schuldete der Anspruchsgegner eine fällige und durchsetzbare Leistung?"),
    check("Leistungsdefizit", "Ist die geschuldete Leistung ausgeblieben oder vertragswidrig erbracht worden?"),
    deadline,
    check("Vertretenmüssen", "Bleibt es bei der Vermutung des § 280 Abs. 1 Satz 2 BGB, weil keine Entlastung durchgreift?", "280"),
    check("Schaden und Reichweite", "Ist ein zurechenbarer Schaden anstelle der Leistung entstanden und bei Ersatz statt der ganzen Leistung die Grenze des Absatzes 1 Satz 2 oder 3 gewahrt?"));
  add("282", "Unzumutbarkeit nach Schutzpflichtverletzung", "Der Gläubiger könnte nach §§ 280 Abs. 1 und 3, 282 BGB Schadensersatz statt der Leistung verlangen.", "Ein zurechenbarer Schaden statt der Leistung ist nach dem geprüften Vortrag ersatzfähig.",
    check("Schutzpflichtverletzung", "Hat der Schuldner im Schuldverhältnis eine konkrete Rücksichtnahmepflicht verletzt?", "241"),
    check("Unzumutbarkeit", "Ist dem Gläubiger infolgedessen die Leistung gerade durch diesen Schuldner nach Abwägung aller Umstände unzumutbar?"),
    check("Vertretenmüssen und Schaden", "Ist die Pflichtverletzung nach § 280 Abs. 1 BGB zu vertreten und hat sie den geltend gemachten Ersatzschaden verursacht?", "280"));
  add("283", "Schadensersatz bei nachträglichem Hindernis", "Der Gläubiger könnte nach §§ 280 Abs. 1 und 3, 283 BGB Schadensersatz statt der Leistung verlangen.", "Der Gläubiger kann im geprüften Umfang den Schaden statt der Leistung verlangen.",
    check("Nachträglicher Leistungsausschluss", "Ist der Schuldner infolge eines erst nach Begründung der Pflicht eingetretenen Hindernisses nach § 275 Abs. 1 bis 3 leistungsfrei?", "275"),
    check("Vertretenmüssen", "Hat sich der Schuldner hinsichtlich der Pflichtverletzung nicht nach § 280 Abs. 1 Satz 2 BGB entlastet?", "280"),
    check("Schaden und Umfang", "Besteht ein kausaler Ersatzschaden und sind bei Ersatz statt der ganzen Leistung die Grenzen aus § 281 Abs. 1 Satz 2 und 3 gewahrt?", "281"));
  add("284", "Vergebliche Aufwendungen", "Der Gläubiger könnte nach § 284 BGB Ersatz vergeblicher Aufwendungen verlangen.", "Statt des Schadensersatzes statt der Leistung sind die festgestellten vergeblichen Aufwendungen ersatzfähig.",
    check("Haftung statt der Leistung", "Liegen die Voraussetzungen des Schadensersatzes statt der Leistung mit Ausnahme eines Schadens vor?", "280"),
    check("Vertrauensaufwand", "Hat der Gläubiger die Vermögensaufwendungen im Vertrauen auf die Leistung gemacht und durfte er sie billigerweise machen?"),
    check("Zweckverfehlung", "Sind sie wegen der Pflichtverletzung nutzlos geworden und wäre ihr Zweck ohne diese Verletzung erreichbar gewesen?"));
  add("285", "Herausgabe des Ersatzes", "Der Gläubiger könnte nach § 285 Abs. 1 BGB Herausgabe des Ersatzes oder Abtretung des Ersatzanspruchs verlangen.", "Der Gläubiger kann die Herausgabe des Ersatzes oder die Abtretung des Ersatzanspruchs verlangen.",
    check("Befreiung", "Braucht der Schuldner die geschuldete Leistung nach § 275 Abs. 1 bis 3 BGB nicht zu erbringen?", "275"),
    check("Ersatz gerade für den Gegenstand", "Hat der Schuldner für den geschuldeten Gegenstand einen Ersatz oder Ersatzanspruch erlangt?"),
    check("Gleicher Umstand", "Beruhen der Ersatz und das Leistungshindernis auf demselben Umstand?"));
  add("288", "Verzugszinsen", "Der Gläubiger könnte nach § 288 Abs. 1 oder 2 BGB Verzugszinsen verlangen.", "Die Geldschuld ist für die festgestellte Dauer zum einschlägigen Verzugszinssatz zu verzinsen.",
    check("Geldschuld und Verzug", "Schuldet der Gegner eine bezifferte Geldleistung und befand er sich im geltend gemachten Zeitraum damit im Verzug?", "286"),
    check("Zinssatz und Zeitraum", "Sind für die Berechnung der jeweilige Basiszinssatz und der passende Zuschlag eingesetzt, neun Prozentpunkte nur bei Entgeltforderungen aus Rechtsgeschäften ohne Verbraucherbeteiligung?", "247"));
  add("288", "Verzugspauschale", "Dem Gläubiger könnte nach § 288 Abs. 5 BGB eine Pauschale von 40 Euro zustehen.", "Dem Gläubiger steht die Pauschale zu. Auf geschuldeten Ersatz von Rechtsverfolgungskosten ist sie anzurechnen.",
    check("Entgeltforderung", "Handelt es sich um die Gegenleistung für eine erbrachte oder zu erbringende Leistung?"),
    check("Kein Verbraucherschuldner", "Handelt der Schuldner bei diesem Geschäft außerhalb seiner Verbrauchereigenschaft?", "13"),
    check("Zahlungsverzug", "Ist der Schuldner mit der Entgeltforderung in Verzug geraten?", "286"));
  add("293", "Annahmeverzug", "Der Gläubiger könnte nach §§ 293 ff. BGB in Annahmeverzug geraten sein.", "Der Gläubiger befindet sich nach den eingetragenen Umständen in Annahmeverzug.",
    check("Leistbarkeit", "War die geschuldete Leistung erfüllbar und war der Schuldner zur Leistung bereit und imstande?", "297"),
    any("Erforderliches Angebot",
      check("Tatsächlich", "Wurde die Leistung am rechten Ort zur rechten Zeit so angeboten, wie sie zu bewirken war?", "294"),
      check("Wörtlich", "Genügte unter den Voraussetzungen des § 295 BGB ein wörtliches Angebot und wurde es abgegeben?", "295"),
      check("Entbehrlich", "War das Angebot infolge der ausgebliebenen kalendermäßig bestimmten Mitwirkung entbehrlich?", "296")),
    check("Unterbliebene Annahme", "Hat der Gläubiger die erforderliche Annahme oder Mitwirkung unterlassen und greift kein Fall bloß vorübergehender Verhinderung nach § 299 BGB?", "299"));
  add("295", "Wörtliches Angebot", "Für den Annahmeverzug könnte nach § 295 BGB ein wörtliches Angebot ausreichen.", "Das wörtliche Angebot oder die gleichgestellte Aufforderung genügt.",
    any("Anlass",
      check("Ablehnung angekündigt", "Hat der Gläubiger erklärt, er werde die Leistung nicht annehmen?"),
      check("Mitwirkung erforderlich", "Muss der Gläubiger eine Handlung vornehmen, insbesondere die Sache abholen?")),
    check("Angebot oder Aufforderung", "Hat der Schuldner die geschuldete Leistung wörtlich angeboten oder zur erforderlichen Mitwirkung aufgefordert?"));
  add("304", "Mehraufwendungen im Annahmeverzug", "Der Schuldner könnte vom Gläubiger nach § 304 BGB Ersatz von Mehraufwendungen verlangen.", "Die vom Annahmeverzug verursachten Mehraufwendungen sind im geprüften Umfang zu ersetzen.",
    check("Annahmeverzug", "Befand sich der Gläubiger im Annahmeverzug?", "293"),
    check("Mehraufwand", "Welche im Verhältnis zur ordnungsgemäßen Abwicklung zusätzlichen Aufwendungen musste der Schuldner für das erfolglose Angebot oder für Aufbewahrung und Erhaltung des geschuldeten Gegenstands machen?"));

  const clause = check("Gestellte Vertragsbedingung", "Gilt die konkrete Bestimmung als AGB oder als kontrollfähige vorformulierte Einmalbedingung nach § 310 Abs. 3 Nr. 2?", "305");
  const included = check("Einbeziehung und Vorrang", "Ist die Klausel wirksam Vertragsbestandteil geworden und für die Streitfrage maßgebend, auch nach Prüfung des Vorrangs der Individualabrede und der Überraschungskontrolle?", "305c");
  const control = check("Kontrollfähiger Inhalt", "Weicht die nach den Umständen ausgelegte Klausel von Rechtsvorschriften ab oder ergänzt sie diese?", "307");
  add("305", "Allgemeine Geschäftsbedingungen", "Die Vertragsbestimmung könnte eine Allgemeine Geschäftsbedingung gemäß § 305 Abs. 1 BGB sein.", "Die bezeichnete Vertragsbedingung ist als AGB zu prüfen.",
    check("Vertragsbedingung", "Soll die Regelung den Inhalt eines Vertrags bestimmen?"),
    check("Vorformulierung", "War der Inhalt vor Vertragsschluss für eine Vielzahl von Verträgen festgelegt? Eine Mehrfachverwendungsabsicht kann auch bei einem Dritten vorliegen."),
    check("Stellen", "Hat eine Vertragspartei die Einbeziehung verlangt oder gilt die Bedingung nach § 310 Abs. 3 Nr. 1 als von ihr gestellt?", "310"),
    check("Fehlendes Aushandeln", "Blieb der betreffende Regelungsinhalt vorgegeben, ohne dass der Verwender seinen Kern ernsthaft zur Disposition gestellt und dem Gegenüber reale Einflussnahme ermöglicht hat?"));
  add("305", "Einbeziehung bei Vertragsschluss", "Die Klausel könnte gemäß § 305 Abs. 2 BGB Bestandteil des Vertrags geworden sein.", "Die geprüfte Klausel wurde nach § 305 Abs. 2 BGB einbezogen. Überraschende Bestimmungen sind gesondert zu prüfen.",
    clause,
    check("Einbeziehungsvorschrift anwendbar", "Gilt Absatz 2 nach dem Vertragstyp und dem Status des Vertragspartners?", "310"),
    any("Hinweis bei Vertragsschluss",
      check("Ausdrücklicher Hinweis", "Hat der Verwender bei Vertragsschluss ausdrücklich auf die AGB hingewiesen?"),
      check("Aushang", "War ein ausdrücklicher Hinweis wegen der Abschlussart unverhältnismäßig schwierig und hing ein deutlich sichtbarer Hinweis am Abschlussort aus?")),
    check("Zumutbare Kenntnisnahme", "Konnte der Vertragspartner den Inhalt bei Vertragsschluss in zumutbarer Weise einsehen, auch unter Berücksichtigung einer erkennbaren körperlichen Behinderung?"),
    check("Einverständnis", "Hat der Vertragspartner der Geltung der Bedingungen zugestimmt?"));
  add("305a", "Einbeziehung in Sonderfällen", "AGB könnten nach § 305a BGB auch ohne die in § 305 Abs. 2 Nr. 1 und 2 genannten Schritte einbezogen sein.", "Die Sonderregel ermöglicht die Einbeziehung der bezeichneten Bedingungen.",
    check("Einverständnis", "War der Vertragspartner mit der Geltung der Bedingungen einverstanden?"),
    any("Gesetzlich privilegierte Bedingungen",
      check("Beförderung nach Nr. 1", "Geht es um die nach Nr. 1 genehmigten oder auf internationalen Übereinkommen beruhenden Tarife oder Beförderungsbedingungen im betroffenen Beförderungsvertrag?"),
      check("Posteinwurf nach Nr. 2a", "Wurde der Beförderungsvertrag außerhalb von Geschäftsräumen durch Briefkasteneinwurf geschlossen und wurden die AGB im Amtsblatt der Bundesnetzagentur veröffentlicht und in den Geschäftsstellen bereitgehalten?"),
      check("Fernkommunikation nach Nr. 2b", "Erfolgte die Dienstleistung per Fernkommunikation während einer Telekommunikationsdienstleistung in einem Mal, war vorherige Zugänglichmachung unverhältnismäßig schwierig und wurden die AGB veröffentlicht und bereitgehalten?"),
      check("Kapitalverwaltung nach Nr. 3", "Handelt es sich um die genehmigten Anlagebedingungen einer Kapitalverwaltungsgesellschaft?")));
  add("305b", "Vorrang der Individualabrede", "Die individuelle Vereinbarung könnte nach § 305b BGB gegenüber der AGB-Klausel vorrangig sein.", "Für den widersprüchlich geregelten Punkt gilt die Individualabrede.",
    check("Wirksame Individualabrede", "Was haben die Parteien im Einzelfall wirksam abweichend vereinbart, gegebenenfalls auch mündlich oder konkludent?"),
    check("Kollision", "Regelt die AGB-Klausel denselben Punkt mit einem unvereinbaren Inhalt?"));
  add("305c", "Überraschende Klausel", "Die Klausel könnte nach § 305c Abs. 1 BGB vom Vertragsschluss ausgenommen sein.", "Die überraschende Bestimmung ist nicht Vertragsbestandteil geworden.",
    check("AGB", "Liegt eine gestellte Allgemeine Geschäftsbedingung vor?", "305"),
    check("Ungewöhnlichkeit", "Ist die Klausel für diesen Vertrag unter Berücksichtigung von Inhalt, Gestaltung und Platzierung ungewöhnlich?"),
    check("Überrumpelung", "Überrumpelt die Klausel den Vertragspartner, weil er nach den konkreten Umständen, auch unter Berücksichtigung etwaiger Hinweise oder Hervorhebungen, an dieser Stelle nicht mit ihr zu rechnen brauchte?"));
  add("305c", "Mehrdeutige Auslegung", "Verbleibende Auslegungszweifel könnten nach § 305c Abs. 2 BGB zulasten des Verwenders gehen.", "Für den Streitfall geht die verbleibende Unklarheit zulasten des Verwenders.",
    clause,
    check("Mehrere vertretbare Bedeutungen", "Lassen Wortlaut, Zusammenhang und typischer Vertragszweck nach Ausschöpfung der Auslegung mindestens zwei ernsthaft vertretbare Ergebnisse offen?"),
    check("Auswirkung", "Führen die Lesarten beim Streitpunkt zu verschiedenen Ergebnissen und ist erkennbar, welche zulasten des Verwenders geht?"));
  add("306", "Restvertrag und gesetzlicher Ersatz", "Der Vertrag könnte nach § 306 Abs. 1 und 2 BGB mit dem gesetzlichen Ersatzinhalt fortbestehen.", "Der Vertrag bleibt im Übrigen wirksam. Die Lücke richtet sich nach den gesetzlichen Vorschriften.",
    any("Wegfall der Klausel",
      check("Fehlende Einbeziehung", "Ist eine als Vertragsinhalt vorgesehene Klausel nicht Bestandteil des Vertrags geworden?", "305c"),
      check("Unwirksamkeit", "Ist die einbezogene Klausel aufgrund einer wirksamen Inhaltskontrolle unwirksam?", "307")),
    check("Ersatzinhalt und Härte", "Welche gesetzliche Regelung füllt die Lücke und ist das Festhalten am verbleibenden Vertrag beiden Parteien zumutbar?"));
  add("306", "Unzumutbare Härte", "Der Vertrag könnte insgesamt nach § 306 Abs. 3 BGB unwirksam sein.", "Der Vertrag ist insgesamt unwirksam.",
    check("Klauselausfall", "Ist eine Klausel unwirksam oder nicht einbezogen?"),
    check("Härte trotz Ersatzrecht", "Würde das Festhalten am verbleibenden Vertrag selbst mit dem gesetzlichen Ersatzinhalt für eine Vertragspartei eine unzumutbare Härte darstellen?"));
  add("306a", "Umgehung der AGB-Kontrolle", "Die §§ 305 ff. BGB könnten nach § 306a BGB auf eine anderweitige Gestaltung anzuwenden sein.", "Auf die Umgehungsgestaltung sind die umgangenen AGB-Vorschriften anzuwenden.",
    check("Geschützte Rechtsposition", "Welche konkrete AGB-Regel würde den Vertragspartner bei der sachtypischen Gestaltung schützen?"),
    check("Funktionsgleiche Gestaltung", "Erreicht die gewählte Gestaltung in der Sache das Ergebnis, das diese Regel verhindern soll?"));
  add("307", "Unangemessene Benachteiligung", "Eine Vertragsklausel könnte gemäß § 307 Abs. 1 Satz 1 BGB unwirksam sein.", "Die geprüfte Klausel ist wegen unangemessener Benachteiligung unwirksam. Der Restvertrag ist nach § 306 BGB zu beurteilen.",
    clause, included, control,
    check("Anwendungsbereich", "Ist § 307 nach Maßgabe von § 310 BGB anwendbar? Sind Vertragsschlussumstände, Handelsgebräuche oder arbeitsrechtliche Besonderheiten einbezogen, soweit einschlägig?", "310"),
    any("Benachteiligung entgegen Treu und Glauben",
      check("Gesetzliches Leitbild", "Ist die Klausel mit wesentlichen Grundgedanken der gesetzlichen Regelung unvereinbar und greift die Vermutung des Absatzes 2 Nr. 1 im Fall durch?"),
      check("Vertragszweck gefährdet", "Beschränkt die Klausel wesentliche vertragstypische Rechte oder Pflichten so, dass der Vertragszweck gefährdet ist und die Vermutung des Absatzes 2 Nr. 2 durchgreift?"),
      check("Unangemessene Interessenverschiebung", "Überwiegen bei der gebotenen Abwägung die Nachteile des Vertragspartners unangemessen, auch unabhängig von den Regelbeispielen des Absatzes 2?")));
  add("307", "Transparenzkontrolle", "Die Bestimmung könnte nach § 307 Abs. 1 Satz 1 und 2 BGB wegen Intransparenz unwirksam sein.", "Die intransparente Bestimmung benachteiligt den Vertragspartner unangemessen und ist unwirksam.",
    clause, included,
    check("Verständlichkeit", "Bleiben für den typischen Vertragspartner wesentliche Rechte, Pflichten oder wirtschaftliche Nachteile bei Vertragsschluss unklar?"),
    check("Unangemessene Benachteiligung", "Führt das Transparenzdefizit auch unter Berücksichtigung der Umstände nach § 310 BGB zu einer unangemessenen Benachteiligung? Absatz 3 Satz 2 erfasst auch sonst kontrollfreie Bestimmungen.", "310"));
  add("310", "Verbrauchervertrag", "Die besonderen Prüfmaßstäbe des § 310 Abs. 3 BGB könnten für den Vertrag gelten.", "Die AGB-Kontrolle richtet sich nach den besonderen Maßgaben für Verbraucherverträge.",
    check("Unternehmer", "Handelt eine Partei bei Abschluss in Ausübung einer gewerblichen oder selbständigen beruflichen Tätigkeit?", "14"),
    check("Verbraucher", "Handelt die andere Partei als natürliche Person überwiegend außerhalb einer solchen Tätigkeit?", "13"),
    check("Sachlicher Geltungsbereich", "Greift der AGB-Abschnitt für diesen Vertrag, unter Berücksichtigung der Sonderregelungen insbesondere für Arbeitsverträge und der Ausschlüsse in Absatz 4?"));
  add("310", "Vorformulierte Einmalklausel", "Die einmalig vorformulierte Bestimmung könnte gemäß § 310 Abs. 3 Nr. 2 BGB der Klauselkontrolle unterliegen.", "Auf die Einmalbedingung finden die in § 310 Abs. 3 Nr. 2 genannten Regeln Anwendung.",
    check("Verbrauchervertrag", "Liegt ein Vertrag eines Unternehmers mit einem Verbraucher vor?", "13"),
    check("Vorgegebene Bedingung", "Wurde die Regelung für den Vertrag vorformuliert und dem Verbraucher vorgegeben?"),
    check("Fehlende Einflussmöglichkeit", "Konnte der Verbraucher den Inhalt gerade aufgrund dieser Vorformulierung nicht beeinflussen?"));
  add("310", "Kontrolle im unternehmerischen Verkehr", "Die Prüfung könnte nach § 310 Abs. 1 BGB den besonderen Maßstäben des unternehmerischen Verkehrs unterliegen.", "Im geprüften Verhältnis gelten die Beschränkungen des § 310 Abs. 1. Die Wertungen der Klauselverbote sind im Rahmen des § 307 unter Berücksichtigung der Handelsgebräuche zu würdigen.",
    check("Status der Gegenseite", "Werden die Bedingungen gegenüber einem Unternehmer, einer juristischen Person des öffentlichen Rechts oder einem öffentlich-rechtlichen Sondervermögen verwendet?", "14"),
    check("Prüfgegenstand", "Sind § 305 Abs. 2 und 3, § 308 Nr. 1, 2 bis 9 und § 309 von den weiterhin gesondert zu prüfenden §§ 307 und 308 Nr. 1a, 1b abgegrenzt?"),
    check("Sonderregeln", "Ist für die jeweilige Prüfung geklärt, ob die unveränderte insgesamt einbezogene VOB/B oder ein Geschäft mit besonders qualifizierten Finanzmarktparteien nach Absatz 1a einer Einzelkontrolle entgegensteht?"));
  add("310", "Ausschluss in bestimmten Rechtsgebieten", "Die AGB-Vorschriften könnten nach § 310 Abs. 4 Satz 1 BGB ausgeschlossen sein.", "Auf den geprüften Vertrag oder die Kollektivvereinbarung findet der AGB-Abschnitt nicht Anwendung.",
    any("Ausgenommener Gegenstand",
      check("Rechtsgebiet", "Ist der zu prüfende Vertrag dem Erb-, Familien- oder Gesellschaftsrecht zuzuordnen?"),
      check("Kollektivvereinbarung", "Handelt es sich um einen Tarifvertrag oder um eine Betriebs- oder Dienstvereinbarung?")));
  add("310", "Arbeitsvertrag", "Die AGB-Kontrolle eines Arbeitsvertrags könnte den besonderen Regeln des § 310 Abs. 4 Satz 2 und 3 unterliegen.", "Die arbeitsrechtlichen Besonderheiten sind zu berücksichtigen. § 305 Abs. 2 und 3 ist nicht anzuwenden.",
    check("Arbeitsvertrag", "Handelt es sich nach Vertragsinhalt und tatsächlicher Durchführung um einen Arbeitsvertrag?", "611a"),
    check("Vertragsklausel", "Ist die geprüfte Bestimmung Bestandteil eines Individualarbeitsvertrags und ist ihr Verhältnis zu Tarifvertrag, Betriebs- oder Dienstvereinbarung geklärt?"));

  function prohibition(id, number, name, ...facts) {
    const citation = "§ " + id + " Nr. " + number + " BGB";
    const directlyApplicable = id === "308" && ["1a", "1b"].includes(number)
      ? "Ist das Klauselverbot unmittelbar anwendbar, auch unter Berücksichtigung der Ausnahmen für VOB/B, Finanzgeschäfte, Versorgung und besondere Vertragsarten nach § 310?"
      : "Ist das Verbot gegenüber diesem Vertragspartner und für diese Vertragsart unmittelbar anwendbar? Im Unternehmerverkehr erfolgt die Wertung grundsätzlich über § 307.";
    add(id, "Nr. " + number + " · " + name, "Die Klausel könnte nach " + citation + " unwirksam sein.", "Die geprüfte Klausel ist nach " + citation + " unwirksam. Die Folgen für den Vertrag richten sich nach § 306 BGB.",
      check("Geltungsbereich", directlyApplicable, "310"), clause, included, control, ...facts);
  }
  prohibition("308","1","Annahme- oder Leistungsfrist",
    check("Fristvorbehalt", "Behält sich der Verwender für Annahme, Ablehnung oder eigene Leistung eine Frist vor?"),
    check("Unangemessene oder unbestimmte Frist", "Ist die Frist nach Zweck und Umständen unangemessen lang oder nicht hinreichend bestimmt und geht die Klausel über einen zulässigen Vorbehalt bis zum Ablauf der Widerrufsfrist hinaus?", "355"));
  prohibition("308","1a","Zahlungsfrist",
    check("Entgeltforderung", "Behält sich der Verwender Zeit für die Bezahlung der Gegenleistung des Vertragspartners vor?"),
    check("Unangemessene Dauer", "Ist die Zahlungszeit unangemessen lang? Bei einem Verwender, der kein Verbraucher ist, sprechen mehr als 30 Tage ab Empfang der Gegenleistung oder ab Zugang der späteren Rechnung oder Zahlungsaufstellung im Zweifel dafür."));
  prohibition("308","1b","Überprüfung und Abnahme",
    check("Zahlungsaufschub", "Darf der Verwender das Entgelt für die Dauer seiner Überprüfung oder Abnahme zurückhalten?"),
    check("Unangemessene Dauer", "Ist diese Zeit unangemessen lang? Bei einem Verwender, der kein Verbraucher ist, sprechen mehr als 15 Tage nach Empfang der Gegenleistung im Zweifel dafür."));
  prohibition("308","2","Nachfrist",
    check("Abweichender Nachfristvorbehalt", "Räumt sich der Verwender abweichend vom Gesetz eine Nachfrist für seine eigene Leistung ein?"),
    check("Dauer oder Bestimmtheit", "Ist diese Frist unangemessen lang oder nicht hinreichend bestimmt?"));
  prohibition("308","3","Rücktrittsvorbehalt",
    check("Vertragstyp", "Betrifft die Klausel ein anderes Verhältnis als ein Dauerschuldverhältnis?"),
    check("Lösungsrecht", "Kann sich der Verwender ohne sachlich gerechtfertigten und im Vertrag angegebenen Grund von seiner Leistungspflicht lösen?"));
  prohibition("308","4","Änderungsvorbehalt",
    check("Änderungsrecht", "Kann der Verwender seine versprochene Leistung ändern oder von ihr abweichen?"),
    check("Unzumutbarkeit", "Ist der Vorbehalt dem anderen Teil auch unter Berücksichtigung der Interessen des Verwenders nach Art und Umfang der zulässigen Änderung unzumutbar?"));
  prohibition("308","5","Fingierte Erklärungen",
    check("Erklärungsfiktion", "Behandelt die Klausel ein Tun oder Unterlassen als abgegebene oder nicht abgegebene Erklärung des Vertragspartners?"),
    any("Fehlende Absicherung",
      check("Buchstabe a · Erklärungsfrist", "Fehlt eine angemessene Frist, um ausdrücklich zu erklären, was der Vertragspartner will?"),
      check("Buchstabe b · besonderer Hinweis", "Fehlt die Verpflichtung des Verwenders, bei Fristbeginn besonders auf die vorgesehene Bedeutung des Verhaltens hinzuweisen?")));
  prohibition("308","6","Fingierter Zugang",
    check("Erklärung von besonderer Bedeutung", "Geht es um eine für den Vertragspartner besonders bedeutsame Erklärung des Verwenders?"),
    check("Zugangsfiktion", "Lässt die Klausel die Erklärung ohne tatsächlichen Zugang als zugegangen gelten?"));
  prohibition("308","7","Kosten der Vertragsabwicklung",
    check("Rücktritt oder Kündigung", "Gilt die Klausel für die Abwicklung nach Rücktritt oder Kündigung einer Vertragspartei?"),
    any("Unangemessener Betrag",
      check("Buchstabe a · Vergütung", "Kann der Verwender für Nutzung, Gebrauch oder bereits erbrachte Leistungen unangemessen hohe Vergütung verlangen?"),
      check("Buchstabe b · Aufwendungsersatz", "Kann der Verwender unangemessen hohen Ersatz seiner Aufwendungen verlangen?")));
  prohibition("308","8","Nichtverfügbarkeit",
    check("Vorbehalt", "Gibt die Klausel dem Verwender bei Nichtverfügbarkeit ein nach Nr. 3 grundsätzlich zulässiges Lösungsrecht?"),
    any("Fehlende Verpflichtung",
      check("Buchstabe a · Information", "Fehlt die Pflicht zur unverzüglichen Mitteilung der Nichtverfügbarkeit?"),
      check("Buchstabe b · Rückzahlung", "Fehlt die Pflicht zur unverzüglichen Erstattung von Gegenleistungen?")));
  prohibition("308","9","Abtretungsausschluss",
    check("Ausschluss", "Schließt die Klausel die Abtretung eines Anspruchs oder Rechts des Vertragspartners gegen den Verwender aus?"),
    any("Erfasstes Recht",
      check("Buchstabe a · Geldanspruch", "Geht es um einen Geldanspruch außerhalb eines Zahlungsdiensterahmenvertrags?"),
      check("Buchstabe b Doppelbuchstabe aa", "Betrifft der Ausschluss ein anderes Recht und fehlt dem Verwender ein schützenswertes Interesse daran?"),
      check("Buchstabe b Doppelbuchstabe bb", "Betrifft der Ausschluss ein anderes Recht und überwiegen die berechtigten Abtretungsbelange des Vertragspartners das schützenswerte Interesse des Verwenders?")),
    check("Betriebsrentenrecht", "Liegt der Anspruch außerhalb der Versorgungsleistungen im Sinne des Betriebsrentengesetzes?"));
  prohibition("309","1","Kurzfristige Preiserhöhung",
    check("Preisvorbehalt", "Erlaubt die Klausel eine Entgelterhöhung für Waren oder Leistungen, die binnen vier Monaten nach Vertragsschluss geliefert oder erbracht werden sollen?"),
    check("Einzelgeschäft", "Werden diese Waren oder Leistungen außerhalb eines Dauerschuldverhältnisses geschuldet?"));
  prohibition("309","2","Leistungsverweigerungsrechte",
    any("Ausgeschlossene oder eingeschränkte Einrede",
      check("Buchstabe a · Nichterfüllter Vertrag", "Beschränkt oder beseitigt die Klausel das Recht des anderen Teils aus § 320 BGB?", "320"),
      check("Buchstabe b · Zurückbehaltung", "Beschränkt sie ein Zurückbehaltungsrecht aus demselben Vertragsverhältnis, etwa durch das Erfordernis einer Anerkennung der Mängel durch den Verwender?", "273")));
  prohibition("309","3","Aufrechnung",
    check("Verbot", "Nimmt die Klausel dem Vertragspartner die Möglichkeit der Aufrechnung?", "387"),
    any("Betroffene Gegenforderung",
      check("Unbestritten", "Erfasst die Klausel auch unbestrittene Forderungen?"),
      check("Rechtskräftig festgestellt", "Erfasst sie auch rechtskräftig festgestellte Forderungen?")));
  prohibition("309","4","Mahnung und Fristsetzung",
    any("Befreiung von gesetzlicher Obliegenheit",
      check("Mahnung", "Soll der Verwender von einer gesetzlich erforderlichen Mahnung befreit sein?", "286"),
      check("Fristsetzung", "Soll er von einer gesetzlich geschuldeten Fristsetzung zur Leistung oder Nacherfüllung befreit sein?", "281")));
  prohibition("309","5","Schadenspauschale",
    check("Pauschalierung", "Vereinbart die Klausel für den Verwender pauschalen Schadensersatz oder pauschalen Ersatz einer Wertminderung?"),
    any("Unzulässige Ausgestaltung",
      check("Buchstabe a · Höhe", "Übersteigt die Pauschale den nach gewöhnlichem Verlauf zu erwartenden Schaden oder die gewöhnliche Wertminderung?"),
      check("Buchstabe b · Gegenbeweis", "Fehlt die ausdrückliche Erlaubnis zum Nachweis, dass überhaupt kein oder nur ein wesentlich niedrigerer Schaden oder Minderwert entstanden ist?")));
  prohibition("309","6","Vertragsstrafe",
    check("Strafversprechen", "Verspricht der Vertragspartner eine Vertragsstrafe zugunsten des Verwenders?", "339"),
    any("Auslöser",
      check("Abnahme", "Knüpft sie an Nichtabnahme oder verspätete Abnahme der Leistung an?"),
      check("Verzug", "Knüpft sie an Zahlungsverzug an?"),
      check("Vertragslösung", "Wird sie bei Lösung des anderen Teils vom Vertrag fällig?")));
  prohibition("309","7","Haftungsbeschränkung",
    check("Beschränkung der Ersatzpflicht", "Schließt die Klausel die Haftung des Verwenders aus oder begrenzt sie?"),
    any("Geschützter Haftungsfall",
      check("Buchstabe a · Personenschäden", "Erfasst die Begrenzung Schäden an Leben, Körper oder Gesundheit aus zumindest fahrlässiger Pflichtverletzung des Verwenders, eines gesetzlichen Vertreters oder Erfüllungsgehilfen?", "278"),
      check("Buchstabe b · grobes Verschulden", "Erfasst sie sonstige Schäden aus grob fahrlässiger Pflichtverletzung des Verwenders oder vorsätzlicher oder grob fahrlässiger Pflichtverletzung eines gesetzlichen Vertreters oder Erfüllungsgehilfen? Liegt der Fall außerhalb staatlich genehmigter Lotterie- und Ausspielverträge?", "276")),
    check("Beförderungsbedingungen", "Liegt die Klausel außerhalb der gesetzlich privilegierten genehmigten Beförderungsbedingungen und Tarifvorschriften für Straßenbahn, Obus oder Kraftfahrzeuglinien?"));
  prohibition("309","8","Lösungsrechte und Mängelrechte",
    any("Betroffene Rechtsposition",
      check("Buchstabe a · Lösungsrecht", "Beschränkt die Klausel bei einer vom Verwender zu vertretenden Pflichtverletzung außerhalb eines Sach- oder Werkmangels das Lösungsrecht, ohne unter die Ausnahme für die Beförderungsbedingungen der Nr. 7 zu fallen?"),
      {label:"Buchstabe b · Mängelrechte", question:"Sind die Voraussetzung zum Vertragstyp und eines der Verbote aa bis ff erfüllt?", all:[
        check("Vertragstyp", "Betrifft die Bestimmung einen Vertrag über die Lieferung neu hergestellter Sachen oder über Werkleistungen?"),
        any("Mängelklausel",
          check("Doppelbuchstabe aa · Ausschluss", "Werden Mängelansprüche ganz oder für Teile ausgeschlossen, auf Ansprüche gegen Dritte beschränkt oder von einer vorherigen Klage gegen Dritte abhängig gemacht?"),
          check("Doppelbuchstabe bb · Nacherfüllung", "Bleibt bei einer Beschränkung auf Nacherfüllung das Recht zur Minderung bei Fehlschlagen oder bei anderen als Bauleistungen die Wahl des Rücktritts ohne ausdrücklichen Vorbehalt?"),
          check("Doppelbuchstabe cc · Aufwendungen", "Beschränkt die Klausel die gesetzliche Kostentragungs- oder Ersatzpflicht bei Nacherfüllung nach § 439 Abs. 2 oder 3 oder § 635 Abs. 2?", "439"),
          check("Doppelbuchstabe dd · Vorleistung", "Hängt die Nacherfüllung von der vorherigen Zahlung des gesamten Entgelts oder eines angesichts des Mangels unverhältnismäßig hohen Teils ab?"),
          check("Doppelbuchstabe ee · Mängelanzeige", "Unterschreitet eine Ausschlussfrist zur Anzeige nicht offensichtlicher Mängel die nach Doppelbuchstabe ff zulässige Frist?"),
          check("Doppelbuchstabe ff · Verjährung", "Wird in den Fällen des § 438 Abs. 1 Nr. 2 oder § 634a Abs. 1 Nr. 2 die Verjährung erleichtert oder sonst weniger als ein Jahr ab gesetzlichem Verjährungsbeginn erreicht?", "438"))
      ]}));
  prohibition("309","9","Laufzeit und Kündigung",
    check("Vertragstyp", "Schuldet der Verwender regelmäßig Waren, Dienst- oder Werkleistungen, außerhalb von Versicherungsverträgen und Verträgen über zusammengehörig verkaufte Sachen?"),
    any("Unzulässige Bindung",
      check("Buchstabe a · Erstlaufzeit", "Bindet die Laufzeit den Vertragspartner länger als zwei Jahre?"),
      check("Buchstabe b · Verlängerung", "Sieht die Klausel eine stillschweigende Verlängerung vor, ohne sie auf unbestimmte Zeit mit jederzeitiger Kündigung binnen höchstens eines Monats zu begrenzen?"),
      check("Buchstabe c · Kündigungsfrist", "Ist für den Vertragspartner vor Ablauf der ursprünglichen Dauer eine längere Kündigungsfrist als ein Monat vorgesehen?")));
  prohibition("309","10","Wechsel des Vertragspartners",
    check("Vertragstyp und Eintritt", "Soll bei einem Kauf-, Darlehens-, Dienst- oder Werkvertrag ein Dritter anstelle des Verwenders in dessen Vertragsstellung eintreten oder eintreten können?"),
    check("Buchstabe a · Benennung fehlt", "Bleibt der eintretende Dritte in der Klausel ohne namentliche Bezeichnung?"),
    check("Buchstabe b · Lösungsrecht fehlt", "Fehlt zugleich das Recht des anderen Vertragsteils, sich vom Vertrag zu lösen?"));
  prohibition("309","11","Haftung des Abschlussvertreters",
    check("Vertragsschluss durch Vertreter", "Legt die Klausel dem Vertreter der Gegenseite eine eigene Haftung für das Geschäft auf?"),
    any("Erweiterte Haftung",
      check("Buchstabe a · eigene Haftung", "Fehlt eine gerade auf die eigene Einstandspflicht gerichtete ausdrückliche und gesonderte Erklärung?"),
      check("Buchstabe b · vollmachtlose Vertretung", "Geht die auferlegte Haftung im Fall vollmachtloser Vertretung über § 179 BGB hinaus?", "179")));
  prohibition("309","12","Beweislastverschiebung",
    any("Nachteil für den Vertragspartner",
      check("Buchstabe a · Verantwortungsbereich", "Muss der andere Teil Umstände beweisen, die im Verantwortungsbereich des Verwenders liegen?"),
      check("Buchstabe b · Tatsachenbestätigung", "Soll der andere Teil beweislaständernd Tatsachen bestätigen, außerhalb eines gesondert unterschriebenen oder gesondert qualifiziert elektronisch signierten Empfangsbekenntnisses?"),
      check("Andere Beweislaständerung", "Ändert die Klausel die Beweislast auf andere Weise zum Nachteil des Vertragspartners?")));
  prohibition("309","13","Form und Zugang",
    check("Anzeige oder Erklärung", "Betrifft die Klausel eine Anzeige oder Erklärung, die gegenüber dem Verwender oder einem Dritten abzugeben ist?"),
    any("Unzulässiges Erfordernis",
      check("Buchstabe a · notarielle Verträge", "Verlangt die Klausel bei einem gesetzlich notariell zu beurkundenden Vertrag eine strengere Form als Schriftform?", "126"),
      check("Buchstabe b · andere Verträge", "Verlangt sie in einem anderen Vertrag eine strengere Form als Textform?", "126b"),
      check("Buchstabe c · Zugang", "Knüpft sie die Erklärung an besondere Zugangserfordernisse?")));
  prohibition("309","14","Vorgeschaltete Streitbeilegung",
    check("Geltendmachung von Ansprüchen", "Geht es um den Zugang zu Gericht für Ansprüche des Vertragspartners gegen den Verwender?"),
    check("Zwingender Einigungsversuch", "Macht die Klausel die gerichtliche Geltendmachung von einem vorherigen Einigungsversuch in einem Verfahren zur außergerichtlichen Streitbeilegung abhängig?"));
  prohibition("309","15","Abschläge und Sicherheiten",
    check("Werkvertrag", "Betrifft die Bestimmung einen Werkvertrag?", "631"),
    any("Benachteiligung",
      check("Buchstabe a · Überhöhte Abschläge", "Sind die verlangbaren Teilzahlungen wesentlich höher als die nach § 632a Abs. 1 und § 650m Abs. 1 geschuldeten Abschläge?", "632a"),
      check("Buchstabe b · Sicherheit", "Entfällt die nach § 650m Abs. 2 BGB vorgesehene Sicherheit des Bestellers oder wird sie unterschritten?", "650m")));

  add("307", "Gesamtprüfung · Unwirksamkeit einer einbezogenen Klausel", "Der Verwender könnte sich nach §§ 305 ff. BGB nicht auf die einbezogene Bestimmung berufen können.", "Die geprüfte Bestimmung ist unwirksam. Über den Restvertrag und das an die Stelle der Bestimmung tretende Recht ist nach § 306 BGB zu entscheiden.",
    check("Vertragstyp und Vertragsparteien", "Erfasst das AGB-Recht diese Vertragsart und ist geklärt, welche Kontrollvorschriften nach Verbraucher-, Unternehmer- oder sonstigem Vertragspartnerstatus anzuwenden sind?", "310"),
    clause,
    check("Einbeziehung", "Wurden die Bedingungen nach den für diesen Vertrag geltenden Regeln wirksam einbezogen?", "305"),
    check("Individuelle Vereinbarung", "Behält die Klausel für den Streitpunkt nach Abgleich mit wirksamen individuellen Vereinbarungen einen eigenen Anwendungsbereich?", "305b"),
    check("Überraschung und Auslegung", "Ist die Klausel unter Berücksichtigung von § 305c Abs. 1 Bestandteil des Vertrags und steht ihr maßgeblicher Inhalt nach Ausschöpfung der Auslegung und gegebenenfalls Anwendung der Unklarheitenregel fest?", "305c"),
    any("Durchgreifender Unwirksamkeitsgrund",
      check("§ 309 · Verbot ohne Wertungsmöglichkeit", "Verstößt die Klausel bei unmittelbarer Anwendbarkeit gegen ein konkret bezeichnetes Verbot des § 309 und ist sie gemäß § 307 Abs. 3 kontrollfähig?", "309"),
      check("§ 308 · Verbot mit Wertungsmöglichkeit", "Verstößt die nach § 307 Abs. 3 kontrollfähige Klausel bei unmittelbarer Anwendbarkeit unter Würdigung der Umstände gegen eine bestimmte Nummer des § 308?", "308"),
      check("§ 307 · Generalklausel", "Benachteiligt die Klausel den anderen Teil entgegen Treu und Glauben unangemessen, gegebenenfalls wegen Intransparenz oder bei einem Unternehmer unter Berücksichtigung der Wertungen von §§ 308 und 309?", "307")),
    check("Reichweite der Unwirksamkeit", "Ist bestimmt, welcher eigenständige Regelungsteil entfällt und welche Rechtslage sich gemäß § 306 BGB für den konkret streitigen Punkt ergibt?", "306"));
  (window.BGB_BOOKS ||= {}).schuldAT = entries;
})();
