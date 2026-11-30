// Öffentliche Gewalt, Verwaltungsverfahren und gerichtlicher Rechtsschutz.
(() => {
  "use strict";
  const paths = (window.KLICK_PFADE ||= {});
  function entries(book) {
    const catalogue = (paths[book] ||= {});
    return (id, title, obersatz, conclusion, ...checks) => {
      (catalogue[id] ||= []).push({title, obersatz, conclusion, checks});
    };
  }
  const gg = entries("GG");
  const v = entries("VwVfG");
  const g = entries("VwGO");
  const q = (label, question, ref) => ref ? {label, question, ref} : {label, question};
  const any = (label, ...children) => ({label, question:"Welche Voraussetzung ist erfüllt?", any:children});
  const choose = (label, question, ...branches) => ({label, question, branches});
  const way = (label, ...checks) => ({label, checks});

  gg("2", "Eingriff in die allgemeine Handlungsfreiheit", "Die Maßnahme könnte die allgemeine Handlungsfreiheit aus Art. 2 Abs. 1 GG verletzen.", "Die Angaben sprechen für eine Verletzung der allgemeinen Handlungsfreiheit.",
    q("Geschütztes Verhalten", "Betrifft die Maßnahme das Tun oder Unterlassen eines Grundrechtsträgers und tritt Art. 2 Abs. 1 hier nicht hinter ein spezielleres Freiheitsrecht zurück?"),
    q("Eingriff", "Erschwert oder verhindert die öffentliche Gewalt gerade dieses Verhalten in grundrechtsrelevanter Weise?"),
    q("Fehlende Rechtfertigung", "Fehlt eine den Schranken des Art. 2 Abs. 1 genügende, verfassungsgemäße Grundlage oder ist ihre Anwendung im Einzelfall unverhältnismäßig oder sonst rechtswidrig?"));
  gg("3", "Ungleichbehandlung durch eine Behörde", "Die behördliche Behandlung könnte den allgemeinen Gleichheitssatz aus Art. 3 Abs. 1 GG verletzen.", "Der Vergleich und die fehlende Rechtfertigung tragen den Einwand einer Verletzung des allgemeinen Gleichheitssatzes.",
    q("Vergleichsfälle", "Welche in den entscheidenden Punkten wesentlich gleichen Personen oder Sachverhalte unterliegen demselben Träger öffentlicher Gewalt?"),
    q("Abweichende Behandlung", "Behandelt dieser Träger die Vergleichsfälle in einer rechtlich erheblichen Hinsicht unterschiedlich?"),
    q("Fehlende Rechtfertigung", "Fehlen für Art und Ausmaß der konkreten Differenzierung hinreichend gewichtige sachliche Gründe, gemessen an der jeweils gebotenen Kontrolldichte?"));
  gg("8", "Beschränkung einer Versammlung", "Die Maßnahme könnte die Versammlungsfreiheit aus Art. 8 GG verletzen.", "Der Vortrag trägt eine mögliche Verletzung der Versammlungsfreiheit durch die bezeichnete Maßnahme.",
    q("Grundrechtsträger und Versammlung", "Nimmt ein durch Art. 8 geschützter Träger an einer gemeinschaftlichen Zusammenkunft zur Teilhabe an der Meinungsbildung teil, die friedlich und ohne Waffen stattfindet?"),
    q("Eingriff", "Macht die Maßnahme Organisation, Teilnahme oder Durchführung unmöglich oder wesentlich schwieriger?"),
    choose("Versammlungsort", "Wo fand die Versammlung im verfassungsrechtlichen Sinn statt?",
      way("Unter freiem Himmel", q("Rechtfertigung fehlt", "Fehlt eine verfassungsgemäße gesetzliche Grundlage oder ist ihre Anwendung einschließlich der Verhältnismäßigkeit fehlerhaft?")),
      way("In geschlossenen Räumen", q("Rechtfertigung fehlt", "Lässt sich der Eingriff nicht zum Schutz kollidierenden Verfassungsrechts auf tragfähiger gesetzlicher Grundlage verhältnismäßig rechtfertigen?"))));
  gg("12", "Berufsbezogene Aufsichtsmaßnahme", "Eine Aufsichtsmaßnahme könnte die Berufsfreiheit aus Art. 12 Abs. 1 GG verletzen.", "Die Angaben tragen den Einwand, dass die berufsbezogene Maßnahme die Berufsfreiheit verletzt.",
    q("Beruf und Träger", "Betrifft die Tätigkeit den Schutzbereich der Berufsfreiheit des konkreten Grundrechtsträgers?", "GG:19"),
    q("Berufsbezug", "Beschränkt die Maßnahme die Wahl oder Ausübung des Berufs oder wirkt sie objektiv berufsregelnd?"),
    q("Rechtfertigungsdefizit", "Fehlt eine tragfähige gesetzliche Grundlage oder wiegt der Gemeinwohlgrund angesichts der Eingriffsintensität und milderer gleich wirksamer Maßnahmen zu gering?"));
  gg("14", "Eigentumsbeschränkung durch Aufsicht", "Die bezeichnete Einschränkung könnte die Eigentumsgarantie verletzen.", "Der Sachverhalt trägt den Einwand einer nicht gerechtfertigten Beschränkung des Eigentums.",
    q("Eigentumsposition", "Welche bestehende vermögenswerte Rechtsposition ist dem Betroffenen rechtlich zugeordnet und vom Eigentumsgrundrecht erfasst?"),
    q("Inhalts- oder Nutzungsbeschränkung", "Gestaltet oder beschränkt die Maßnahme den Inhalt oder die Nutzung der Position, ohne sie zur Erfüllung öffentlicher Aufgaben gezielt zu entziehen?"),
    q("Rechtfertigungsdefizit", "Fehlt eine verfassungsgemäße gesetzliche Grundlage oder ist der Ausgleich zwischen Gemeinwohl und privater Belastung im konkreten Fall unverhältnismäßig?"));
  gg("17", "Petition an die zuständige Stelle", "Die Eingabe könnte als Petition nach Art. 17 GG entgegenzunehmen und zu behandeln sein.", "Der Sachverhalt trägt das Recht auf Entgegennahme, sachliche Prüfung und Mitteilung der Erledigung der Petition.",
    q("Bitte oder Beschwerde", "Bringt die Person allein oder gemeinsam mit anderen ein bestimmbares Anliegen als Bitte oder Beschwerde vor?"),
    q("Schriftliche Eingabe", "Ist die Eingabe in einer für diesen Übermittlungsweg anerkannten schriftlichen Form eingegangen?"),
    q("Adressat", "Richtet sie sich an die für das Anliegen zuständige Stelle oder an eine Volksvertretung?"));
  gg("19", "Gerichtlicher Rechtsschutz gegen öffentliche Gewalt", "Für den geltend gemachten Eingriff könnte die Rechtsschutzgarantie aus Art. 19 Abs. 4 GG eingreifen.", "Das Begehren fällt nach den Angaben in den Schutzbereich der Garantie effektiven gerichtlichen Rechtsschutzes. Der konkrete Rechtsweg folgt aus dem Prozessrecht.",
    q("Öffentliche Gewalt", "Greift die betroffene Stelle durch Ausübung öffentlicher Gewalt im Sinne von Art. 19 Abs. 4 in die Rechtssphäre des Betroffenen ein?"),
    q("Eigene Rechte", "Macht die Person eine mögliche Verletzung eines eigenen subjektiven Rechts durch das bezeichnete Handeln oder Unterlassen geltend?"));
  gg("19", "Grundrechtsfähigkeit einer juristischen Person", "Eine juristische Person könnte sich nach Art. 19 Abs. 3 GG auf das angeführte Grundrecht berufen.", "Für das angegebene Grundrecht tragen die Tatsachen die Grundrechtsfähigkeit der juristischen Person.",
    q("Person und Zuordnung", "Ist die juristische Person inländisch oder nach den hierfür geltenden unionsrechtlichen Maßstäben gleichzustellen? Ist sie gegenüber dem Staat grundrechtsberechtigt?"),
    q("Wesensmäßige Anwendbarkeit", "Kann die Organisation das konkrete Grundrecht seiner Schutzrichtung nach selbst ausüben?"));
  gg("20", "Gesetzesbindung der Aufsichtsbehörde", "Die aufsichtsrechtliche Maßnahme könnte gegen die Bindung der Verwaltung an Gesetz und Recht verstoßen.", "Die Feststellungen tragen einen Einwand gegen die Gesetzmäßigkeit dieser Aufsichtsmaßnahme.",
    q("Maßnahme der Verwaltung", "Ist die Aufsichtshandlung einer Stelle der vollziehenden Gewalt zuzurechnen und sind Eingriffsgegenstand und Rechtsfolgen bestimmt?"),
    any("Verstoß",
      q("Gesetzesvorrang", "Widerspricht die Maßnahme einer einschlägigen höherrangigen Rechtsnorm?"),
      q("Gesetzesvorbehalt", "Betrifft die Maßnahme einen Bereich, in dem das Gesetz eine hinreichende Ermächtigung bereitstellen muss, und fehlt eine solche Grundlage?")));
  gg("28", "Kommunale Selbstverwaltung und Aufsicht", "Eine Aufsichtsmaßnahme könnte die Garantie kommunaler Selbstverwaltung nach Art. 28 Abs. 2 GG verletzen.", "Die Angaben tragen den Einwand eines ungerechtfertigten Eingriffs in die kommunale Selbstverwaltung.",
    q("Träger und Aufgabe", "Ist eine Gemeinde in einer Angelegenheit der örtlichen Gemeinschaft oder ein Gemeindeverband in seinem gesetzlichen Aufgabenbereich betroffen?"),
    q("Eigenverantwortung", "Beschränkt die Aufsicht die geschützte eigenverantwortliche Aufgabenwahrnehmung, etwa Organisations-, Personal- oder Finanzhoheit?"),
    q("Rechtfertigungsdefizit", "Fehlt die erforderliche gesetzliche Grundlage, ist der Kernbereich berührt oder überschreitet die Aufsicht die gesetzlichen und verhältnismäßigen Grenzen?"));
  gg("34", "Amtshaftung für Aufsichtsmaßnahmen", "Der Staat oder die verantwortliche Körperschaft könnte aus § 839 BGB in Verbindung mit Art. 34 GG auf Schadensersatz haften.", "Der Vortrag trägt im geprüften Umfang einen Amtshaftungsanspruch. Für ihn ist der ordentliche Rechtsweg vorgesehen.",
    q("Öffentliches Amt und Zurechnung", "Handelte die Person in Ausübung eines anvertrauten öffentlichen Amtes und ist die Pflichtverletzung dem in Anspruch genommenen Hoheitsträger zuzurechnen?"),
    q("Drittbezogene Amtspflicht", "Schützt die konkrete Amtspflicht gerade den Anspruchsteller und das betroffene Interesse, und ist sie verletzt?"),
    q("Verschulden und Schaden", "Hat der Amtswalter zumindest fahrlässig gehandelt und ist ein vom Schutzzweck erfasster Schaden zurechenbar entstanden?"),
    q("Haftungsgrenzen", "Besteht der Anspruch auch unter Berücksichtigung von § 839 Abs. 1 Satz 2, Abs. 2 und 3 BGB und einschlägigen spezialgesetzlichen Regelungen?", "BGB:839"));
  gg("103", "Verletzung rechtlichen Gehörs vor Gericht", "Eine gerichtliche Entscheidung könnte das Recht auf rechtliches Gehör aus Art. 103 Abs. 1 GG verletzen.", "Die Tatsachen tragen die Rüge einer Gehörsverletzung. Für eine Anhörungsrüge sind die besonderen Verfahrensvoraussetzungen zu prüfen.",
    q("Gerichtliches Verfahren", "Ist die Person Beteiligter eines gerichtlichen Verfahrens?"),
    any("Gehörsdefizit",
      q("Äußerungsmöglichkeit", "Fehlte eine angemessene Gelegenheit, sich zu entscheidungserheblichen Tatsachen oder zu einem unerwarteten Gesichtspunkt zu äußern?"),
      q("Berücksichtigung", "Deuten besondere Umstände darauf hin, dass das Gericht entscheidungserhebliches Vorbringen nicht zur Kenntnis genommen oder nicht in Erwägung gezogen hat?")));

  v("1", "Anwendbarkeit des Bundes-VwVfG", "Auf das konkrete Verwaltungsverfahren könnte das Verwaltungsverfahrensgesetz des Bundes anwendbar sein.", "Für den geprüften Verfahrensgegenstand ist das Bundes-VwVfG im festgestellten Umfang anwendbar.",
    q("Verwaltungstätigkeit", "Handelt eine Behörde öffentlich-rechtlich?"),
    q("Verwaltungsträger", "Erfasst § 1 Abs. 1 oder 2 die handelnde Stelle und die konkrete Art der Gesetzesausführung?"),
    q("Spezial- und Landesrecht", "Fehlen einschlägige vorrangige Sonderregeln, ein auf die Tätigkeit anwendbares Landesverfahrensgesetz nach Absatz 3 und eine Ausnahme nach § 2?", "VwVfG:2"));
  v("24", "Ermittlungsdefizit der Aufsichtsbehörde", "Die Behörde könnte gegen den Untersuchungsgrundsatz verstoßen haben.", "Die Angaben tragen einen Einwand gegen die behördliche Sachverhaltsermittlung.",
    q("Erhebliche Tatsache", "Welche konkrete Tatsache war nach dem anzuwendenden materiellen Recht für die Entscheidung erheblich?"),
    q("Ermittlungsanlass", "Gab es konkrete Anhaltspunkte, die bei pflichtgemäßer Bestimmung von Art und Umfang der Ermittlungen weitere Aufklärung erforderten?"),
    q("Unterbliebene Aufklärung", "Hat die Behörde die gebotene Ermittlung oder die Berücksichtigung auch günstiger Umstände tatsächlich unterlassen?"));
  v("28", "Anhörung vor einem Eingriffsbescheid", "Vor Erlass der Aufsichtsmaßnahme könnte die Behörde zur Anhörung des Beteiligten verpflichtet gewesen sein.", "Die Behörde musste dem Beteiligten Gelegenheit geben, sich zu den entscheidungserheblichen Tatsachen zu äußern.",
    q("Eingreifender Verwaltungsakt", "War der Erlass eines Verwaltungsakts beabsichtigt, der in Rechte des Beteiligten eingreift?", "VwVfG:35"),
    q("Erhebliche Tatsachen", "Sind Tatsachen betroffen, zu denen der Beteiligte sich vor der Entscheidung äußern können muss?"),
    q("Ausnahmen geprüft", "Ist weder ein wirksames Absehen nach Absatz 2 noch ein zwingendes öffentliches Interesse nach Absatz 3 gegeben?"));
  v("29", "Akteneinsicht durch einen Beteiligten", "Der Beteiligte könnte Einsicht in die Verfahrensakten verlangen.", "Nach dem Vortrag besteht im festgestellten Umfang ein Anspruch auf Akteneinsicht.",
    q("Beteiligter oder Vertreter", "Beantragt ein Beteiligter oder der nach Absatz 1 zuständige Vertreter die Einsicht in Akten dieses Verwaltungsverfahrens?"),
    q("Erforderlichkeit", "Ist die Kenntnis dieser Unterlagen für die Geltendmachung oder Verteidigung rechtlicher Interessen erforderlich?"),
    q("Reichweite", "Ist der geltend gemachte Teil zugänglich, auch nach Berücksichtigung von Entscheidungsentwürfen, Geheimhaltung und schutzwürdigen Interessen?"));
  v("35", "Aufsichtsmaßnahme als Verwaltungsakt", "Die konkrete Maßnahme könnte ein Verwaltungsakt gemäß § 35 Satz 1 VwVfG sein.", "Die beurteilte Maßnahme erfüllt die Merkmale eines Verwaltungsakts.",
    q("Behörde", "Handelt eine Stelle, die Aufgaben der öffentlichen Verwaltung wahrnimmt?", "VwVfG:1"),
    q("Hoheitliche Maßnahme", "Trifft diese Stelle eine einseitige Maßnahme auf dem Gebiet des öffentlichen Rechts?"),
    q("Regelung", "Begründet, ändert, beseitigt oder stellt die Maßnahme unmittelbar verbindlich eine Rechtsfolge fest?"),
    q("Einzelfall", "Bezieht sich die Regelung auf einen konkreten Einzelfall oder auf eine der Fallgruppen der Allgemeinverfügung?"),
    q("Außenwirkung", "Ist sie auf unmittelbare Rechtswirkung gegenüber einer Person außerhalb des rein verwaltungsinternen Bereichs gerichtet?"));
  v("35a", "Vollautomatisierter Erlass", "Der Verwaltungsakt könnte vollständig durch eine automatische Einrichtung erlassen werden dürfen.", "Die besonderen Voraussetzungen des § 35a VwVfG für eine vollständig automatisierte Entscheidung sind erfüllt.",
    q("Rechtsvorschrift", "Gestattet eine für die konkrete Entscheidung einschlägige Rechtsvorschrift den vollständig automatisierten Erlass?"),
    q("Gebundene Entscheidung", "Bestehen für die Entscheidung weder Ermessen noch ein Beurteilungsspielraum?"));
  v("36", "Zulässigkeit einer Nebenbestimmung", "Die dem Verwaltungsakt beigefügte Regelung könnte als Nebenbestimmung zulässig sein.", "Die erfassten Voraussetzungen tragen die Nebenbestimmung nach § 36 VwVfG.",
    q("Einordnung", "Regelt der Zusatz eine eigenständige Nebenbestimmung, etwa Auflage, Befristung oder Bedingung, und ist sein Inhalt hinreichend bestimmt?", "VwVfG:37"),
    choose("Hauptentscheidung", "Welchen Entscheidungsspielraum hat die Behörde beim Hauptverwaltungsakt?",
      way("Anspruch auf den Hauptverwaltungsakt", q("Gesetzliche Zulassung oder Sicherung", "Ist diese Nebenbestimmung durch eine Rechtsvorschrift zugelassen oder soll sie sicherstellen, dass die gesetzlichen Voraussetzungen des Hauptverwaltungsakts erfüllt werden?")),
      way("Ermessensentscheidung", q("Pflichtgemäßes Ermessen", "Ist die nach dem Fachrecht zulässige Nebenbestimmung nach pflichtgemäßem Ermessen gewählt?", "VwVfG:40"))),
    q("Vereinbarkeit", "Ist die Nebenbestimmung mit dem Zweck des Verwaltungsakts vereinbar und in ihrer konkreten Ausgestaltung verhältnismäßig?"));
  v("37", "Bestimmtheit der Anordnung", "Die Aufsichtsanordnung könnte nach § 37 Abs. 1 VwVfG hinreichend bestimmt sein.", "Die Regelung ist für den Adressaten nach Inhalt und Reichweite hinreichend bestimmbar.",
    q("Adressat", "Ist durch Auslegung nach dem objektiven Empfängerhorizont erkennbar, wen die Regelung betrifft?"),
    q("Pflicht und Reichweite", "Lassen sich das verlangte, erlaubte oder verbotene Verhalten und seine zeitliche und sachliche Reichweite aus Bescheid und erkennbaren Umständen zuverlässig ermitteln?"));
  v("38", "Bindung an eine Zusicherung", "Die Behörde könnte an ihre Zusicherung gebunden sein, einen bestimmten Verwaltungsakt zu erlassen oder zu unterlassen.", "Die geprüfte Zusage entfaltet als Zusicherung im bezeichneten Umfang Bindungswirkung.",
    q("Bindungswille", "Hat die zuständige Behörde erkennbar verbindlich zugesagt, einen bestimmten Verwaltungsakt später zu erlassen oder zu unterlassen?"),
    q("Form und Mitwirkung", "Sind die gesetzliche Schriftform oder ein wirksamer Ersatz und erforderliche Anhörungen oder Mitwirkungen einschließlich möglicher Heilung erfüllt?"),
    q("Fortbestand", "Besteht die Bindung fort, einschließlich der Prüfung von Nichtigkeit, Aufhebung und einer erheblichen nachträglichen Änderung der Sach- oder Rechtslage?"));
  v("39", "Begründung eines Aufsichtsbescheids", "Die Begründung des Verwaltungsakts könnte den Anforderungen des § 39 VwVfG genügen.", "Der Bescheid ist nach den geprüften Maßstäben ausreichend begründet.",
    q("Begründungspflicht", "Ist der Verwaltungsakt schriftlich oder elektronisch erlassen oder bestätigt und greift keine Ausnahme nach Absatz 2?"),
    q("Tragende Gründe", "Teilt die Behörde die wesentlichen tatsächlichen und rechtlichen Gründe mit, die sie zur Entscheidung bewogen haben?"),
    q("Bezug zur Entscheidung", "Gibt die Begründung bei Ermessen auch die maßgeblichen Abwägungsgründe zu erkennen oder liegt eine gebundene Entscheidung vor?", "VwVfG:40"));
  v("40", "Ermessensfehler", "Die Behörde könnte ihr Ermessen bei der Aufsichtsmaßnahme fehlerhaft ausgeübt haben.", "Der geprüfte Vortrag trägt einen konkreten Ermessensfehler.",
    q("Ermessensnorm", "Räumt die einschlägige Ermächtigungsgrundlage der Behörde für die gewählte Rechtsfolge Ermessen ein?"),
    any("Fehlertyp",
      q("Ermessensausfall", "Hat die Behörde ihr Ermessen trotz bestehender Handlungsspielräume nicht erkannt oder tatsächlich nicht ausgeübt?"),
      q("Ermessensfehlgebrauch", "Hat sie sachfremde Zwecke verfolgt oder wesentliche Belange gemessen am Normzweck unberücksichtigt gelassen?"),
      q("Ermessensüberschreitung", "Überschreitet die Rechtsfolge eine gesetzliche Grenze, insbesondere den Grundsatz der Verhältnismäßigkeit?")));
  v("41", "Bekanntgabe eines Bescheids", "Der Verwaltungsakt könnte dem maßgeblichen Beteiligten wirksam bekanntgegeben worden sein.", "Der der Person zurechenbare Bekanntgabezeitpunkt ist nach der gewählten Übermittlungsart bestimmbar.",
    q("Bekanntgabewille", "Veranlasste die Behörde die Mitteilung des konkreten Verwaltungsakts an den richtigen Beteiligten oder Empfangsbevollmächtigten?"),
    choose("Übermittlungsart", "Wie wurde der Bescheid mitgeteilt?",
      way("Inlandspost oder elektronische Übermittlung nach Abs. 2", q("Zugang", "Sind Aufgabe oder Absendung und der nach der maßgeblichen Gesetzesfassung geltende Bekanntgabetag feststellbar? Bei ausbleibendem oder späterem Zugang sind Zweifel und Nachweis durch die Behörde zu prüfen.")),
      way("Abruf oder öffentliche Bekanntgabe", q("Besonderer Tatbestand", "Sind die gesetzlichen Voraussetzungen des einschlägigen Abruf- oder öffentlichen Bekanntgabeverfahrens erfüllt und ist der Bekanntgabezeitpunkt bestimmbar?")),
      way("Andere Übermittlung oder förmliche Zustellung", q("Empfang", "Ist der tatsächliche Empfang beziehungsweise die wirksame Zustellung nach den einschlägigen Zustellvorschriften belegt?"))));
  v("43", "Wirksamkeit gegenüber dem Betroffenen", "Der Verwaltungsakt könnte gegenüber dem Betroffenen mit dem bekanntgegebenen Inhalt wirksam sein.", "Der bezeichnete Verwaltungsakt entfaltet gegenüber dem Betroffenen weiterhin die festgestellte Regelungswirkung.",
    q("Bekanntgabe", "Ist der Verwaltungsakt dem Betroffenen mit dem in Anspruch genommenen Inhalt wirksam bekanntgegeben?", "VwVfG:41"),
    q("Kein Nichtigkeitsgrund", "Besteht der Verwaltungsakt die Prüfung der Nichtigkeit?", "VwVfG:44"),
    q("Fortbestand", "Besteht die Regelung noch, nachdem Rücknahme, Widerruf, anderweitige Aufhebung und Erledigung geprüft sind?"));
  v("44", "Nichtigkeit", "Der Verwaltungsakt könnte nichtig sein.", "Nach dem geprüften Tatbestand sprechen die Angaben für Nichtigkeit im festgestellten Umfang.",
    any("Nichtigkeitstatbestand",
      q("Gesetzlicher Katalog", "Erfüllt der Verwaltungsakt einen der zwingenden Nichtigkeitstatbestände des Absatzes 2?"),
      q("Offensichtlicher schwerer Fehler", "Liegt außerhalb bloßer Fehler nach Absatz 3 ein besonders schwerwiegender Fehler vor, der bei verständiger Würdigung aller Umstände offensichtlich ist?")),
    q("Teil oder Gesamtakt", "Ist der betroffene Regelungsteil bestimmt und bei beanspruchter Gesamtnichtigkeit die Wesentlichkeit eines etwa nichtigen Teils nach Absatz 4 festgestellt?"));
  v("45", "Heilung einer unterbliebenen Anhörung", "Die unterbliebene Anhörung könnte nach § 45 Abs. 1 Nr. 3 und Abs. 2 VwVfG wirksam nachgeholt worden sein.", "Der bezeichnete Anhörungsmangel ist nach dem erfassten Verlauf geheilt.",
    q("Heilbarer Fehler", "War eine erforderliche Anhörung unterblieben, ohne dass der Verwaltungsakt nichtig ist?", "VwVfG:28"),
    q("Funktionsgerechte Nachholung", "Konnte der Betroffene sich zu den erheblichen Tatsachen äußern und hat die Behörde das Vorbringen ergebnisoffen bei erneuter Überprüfung der Entscheidung berücksichtigt?"),
    q("Zeitpunkt", "Ist dies vor Abschluss der letzten Tatsacheninstanz eines verwaltungsgerichtlichen Verfahrens erfolgt?"));
  v("46", "Einflussloser Verfahrensfehler", "Die Aufhebung könnte nach § 46 VwVfG allein wegen des vorgetragenen Fehlers nicht beansprucht werden.", "Der bezeichnete Fehler trägt für sich den Aufhebungsanspruch nach der geprüften Norm nicht.",
    q("Erfasster Fehler", "Geht es um Verfahren, Form oder örtliche Zuständigkeit eines nicht nichtigen Verwaltungsakts?", "VwVfG:44"),
    q("Offensichtliche Einflusslosigkeit", "Steht nach den konkreten Umständen offensichtlich fest, dass der Fehler die Sachentscheidung nicht beeinflusst hat?"),
    q("Anwendbarkeit", "Ist die Unbeachtlichkeitsregel im konkreten Fall auch unter Beachtung vorrangigen Fach- und Unionsrechts anwendbar?"));
  v("48", "Rücknahme eines rechtswidrigen Verwaltungsakts", "Der Aufsichtsbescheid oder die erteilte Begünstigung könnte nach § 48 VwVfG zurückgenommen werden.", "Die geprüften Voraussetzungen tragen die Rücknahme im bezeichneten zeitlichen und sachlichen Umfang.",
    q("Rechtswidriger Ausgangsakt", "Ist der noch wirksame Ausgangsverwaltungsakt nach dem maßgeblichen Sach- und Rechtsstand rechtswidrig und findet keine vorrangige Spezialregel Anwendung?"),
    choose("Art der Regelung", "Welche Wirkung hat der zurückzunehmende Verwaltungsakt?",
      way("Nicht begünstigend", q("Belastende Regelung", "Begründet oder bestätigt der Akt für den Betroffenen weder ein Recht noch einen rechtlich erheblichen Vorteil?")),
      way("Geld- oder teilbare Sachleistung", q("Vertrauensschutz", "Trägt die Rücknahme auch nach der Vertrauensschutzprüfung in Absatz 2, unter Berücksichtigung von Vertrauenstatbestand, Schutzwürdigkeit und Ausschlussgründen?")),
      way("Andere Begünstigung", q("Sonstige Begünstigung", "Sind die besonderen Folgen des Absatzes 3 und ein möglicher Ausgleich schutzwürdiger Vertrauensschäden berücksichtigt?"))),
    q("Frist und Entscheidung", "Wahrt die zuständige Behörde die einschlägigen Verfahrens- und Fristvorgaben einschließlich Absatz 4, soweit anwendbar, und sind Umfang und zeitliche Wirkung ermessensgerecht?", "VwVfG:40"));
  v("49", "Widerruf einer Begünstigung für die Zukunft", "Ein rechtmäßiger begünstigender Verwaltungsakt könnte für die Zukunft widerrufen werden.", "Der gewählte Widerrufsgrund kann den Widerruf für die Zukunft im geprüften Umfang tragen.",
    q("Ausgangsakt", "Liegt ein wirksamer rechtmäßiger begünstigender Verwaltungsakt vor, für den § 49 Abs. 2 gilt?"),
    q("Widerrufsgrund", "Ist ein konkreter Widerrufsgrund des Absatzes 2 Satz 1 Nr. 1 bis 5 mit allen Merkmalen erfüllt, etwa ein zulässiger Widerrufsvorbehalt oder eine nicht erfüllte Auflage?"),
    q("Frist und Ermessen", "Sind die anwendbare Jahresfrist sowie die Grenzen und der Zweck des Widerrufsermessens gewahrt und mögliche Entschädigungsfolgen berücksichtigt?", "VwVfG:40"));
  v("49a", "Erstattung einer behördlichen Leistung", "Eine bereits erbrachte Leistung könnte nach § 49a Abs. 1 VwVfG zu erstatten sein.", "Der ermittelte Rückforderungsbetrag kann nach § 49a Abs. 1 durch schriftlichen Verwaltungsakt festgesetzt werden.",
    q("Erbrachte Leistung", "Welche Leistung hat der Begünstigte auf Grundlage des betreffenden Verwaltungsakts tatsächlich erhalten?"),
    any("Wegfall der Grundlage",
      q("Rückwirkende Aufhebung", "Wurde der Verwaltungsakt im betreffenden Umfang mit Wirkung für die Vergangenheit zurückgenommen oder widerrufen?", "VwVfG:48"),
      q("Auflösende Bedingung", "Ist der Verwaltungsakt durch Eintritt einer wirksamen auflösenden Bedingung im betreffenden Umfang unwirksam geworden?", "VwVfG:36")),
    q("Erstattungsumfang", "Ist die geltend gemachte Höhe nach Absatz 2 einschließlich eines etwaigen Wegfalls der Bereicherung nachvollziehbar bestimmt?"));
  v("51", "Wiederaufgreifen des Verfahrens", "Der Betroffene könnte eine erneute Entscheidung über einen unanfechtbaren Verwaltungsakt verlangen.", "Die geprüften Gründe tragen einen Anspruch auf Wiederaufgreifen und erneute Sachentscheidung.",
    q("Bestandskraft und Antrag", "Betrifft der Antrag des Betroffenen die Aufhebung oder Änderung eines unanfechtbaren Verwaltungsakts?"),
    any("Wiederaufgreifensgrund",
      q("Geänderte Lage", "Hat sich die dem Verwaltungsakt zugrunde liegende Sach- oder Rechtslage nachträglich zugunsten des Betroffenen geändert?"),
      q("Neue Beweismittel", "Liegen neue Beweismittel vor, die eine günstigere Entscheidung herbeigeführt haben würden?"),
      q("Wiederaufnahmegrund", "Liegt ein Wiederaufnahmegrund entsprechend § 580 ZPO vor?", "ZPO:580")),
    q("Zulässigkeit und Frist", "War der Betroffene ohne grobes Verschulden außerstande, den Grund früher geltend zu machen, und hat er binnen drei Monaten ab Kenntnis den Antrag gestellt?"));

  g("40", "Eröffnung des Verwaltungsrechtswegs", "Für die Streitigkeit könnte der Verwaltungsrechtsweg eröffnet sein.", "Die geprüften Angaben tragen die Zuständigkeit der Verwaltungsgerichtsbarkeit für den Rechtsweg.",
    choose("Rechtswegzuweisung", "Welche Regelung ist für das Begehren maßgeblich?",
      way("Aufdrängende Sonderzuweisung", q("Besondere Vorschrift", "Weist eine einschlägige Sondernorm diese konkrete Streitigkeit unmittelbar der Verwaltungsgerichtsbarkeit zu?")),
      way("Generalklausel des § 40 Abs. 1", q("Öffentlich-rechtlich", "Wird der Streit durch Normen entschieden, die einen Träger öffentlicher Gewalt gerade in dieser Eigenschaft berechtigen oder verpflichten?"),
        q("Nichtverfassungsrechtlich", "Handelt es sich um eine Streitigkeit nichtverfassungsrechtlicher Art?"),
        q("Keine abdrängende Zuweisung", "Bleibt der Rechtsweg unter Berücksichtigung besonderer Zuweisungen einschließlich § 40 Abs. 2 VwGO eröffnet?"))));
  const ownRight = q("Klagebefugnis", "Ist nach dem Klägervortrag eine Verletzung eines eigenen subjektiven Rechts möglich, gegebenenfalls nach einer konkret benannten drittschützenden Norm?", "VwGO:42");
  const access = q("Gericht und Beteiligte", "Sind Rechtsweg, zuständiges Gericht, Beteiligten- und Prozessfähigkeit, gegebenenfalls Vertretung und der richtige Beklagte nach dem einschlägigen Recht geklärt?", "VwGO:78");
  const properClaim = q("Weitere Prozessvoraussetzungen", "Ist die Klage formgerecht erhoben, besteht ein Rechtsschutzbedürfnis und greifen keine sonstigen Prozesshindernisse durch?", "VwGO:82");
  g("42", "Anfechtung oder Verpflichtung nach dem Klageziel", "Das Begehren könnte mit einer Anfechtungs- oder Verpflichtungsklage verfolgt werden.", "Das erklärte Rechtsschutzziel ist der gewählten Klageart zugeordnet. Frist und weitere Sachurteilsvoraussetzungen sind gesondert zu prüfen.",
    choose("Rechtsschutzziel", "Welche Veränderung der Rechtslage begehrt der Kläger?",
      way("Bestehenden Bescheid aufheben", q("Aufhebungsziel", "Begehrt er die Aufhebung eines noch wirksamen Verwaltungsakts, der ihn belastet oder einen Dritten begünstigt?", "VwVfG:35")),
      way("Abgelehnten Bescheid erlangen", q("Erlassziel nach Ablehnung", "Begehrt er den Erlass eines zuvor beantragten und abgelehnten Verwaltungsakts oder eine neue ermessensfehlerfreie Bescheidung?", "VwGO:113")),
      way("Bislang unterlassenen Bescheid erlangen", q("Erlassziel bei Untätigkeit", "Begehrt er den Erlass eines zuvor beantragten und noch nicht beschiedenen Verwaltungsakts oder eine Bescheidung?", "VwGO:75"))),
    ownRight);
  g("42", "Zulässigkeit der Anfechtungsklage", "Gegen den belastenden Verwaltungsakt könnte eine Anfechtungsklage zulässig sein.", "Die Angaben tragen die geprüften Sachurteilsvoraussetzungen der Anfechtungsklage.",
    q("Statthaftigkeit", "Ist das tatsächliche Ziel die vollständige oder teilweise Aufhebung eines fortbestehenden belastenden Verwaltungsakts?", "VwVfG:35"),
    ownRight, access,
    q("Vorverfahren und Frist", "Ist ein nötiges Vorverfahren ordnungsgemäß abgeschlossen oder entbehrlich und die Klagefrist gewahrt, gegebenenfalls nach Wiedereinsetzung?", "VwGO:74"),
    properClaim);
  g("42", "Zulässigkeit der Verpflichtungsklage", "Mit der Verpflichtungsklage könnte der Erlass eines unterlassenen oder abgelehnten Verwaltungsakts verfolgt werden.", "Die Angaben tragen die geprüften Sachurteilsvoraussetzungen der Verpflichtungsklage.",
    q("Beantragter Verwaltungsakt", "Hat der Kläger bei der Behörde die konkrete Regelung beantragt und begehrt er deren Erlass oder eine erneute Entscheidung hierüber?", "VwVfG:35"),
    ownRight, access,
    choose("Reaktion auf den Antrag", "Wie hat die Behörde den Antrag behandelt?",
      way("Ablehnung", q("Vorverfahren und Frist", "Sind bei der Versagungsgegenklage ein nötiges Vorverfahren abgeschlossen und die Klagefrist gewahrt, gegebenenfalls nach Wiedereinsetzung?", "VwGO:74")),
      way("Ausbleibende Entscheidung", q("Untätigkeit", "Sind die besonderen Voraussetzungen des § 75 für eine Klage vor Abschluss der behördlichen Prüfung erfüllt?", "VwGO:75"))),
    properClaim);
  g("43", "Feststellungsklage", "Das konkrete Begehren könnte als Feststellungsklage zulässig sein.", "Der Vortrag trägt die besonderen Zulässigkeitsvoraussetzungen der Feststellungsklage.",
    choose("Feststellungsziel", "Was soll gerichtlich festgestellt werden?",
      way("Bestehen oder Nichtbestehen eines Rechtsverhältnisses", q("Konkretes Rechtsverhältnis", "Richtet sich die Klage auf hinreichend konkretisierte öffentlich-rechtliche Rechte und Pflichten Beteiligter?"),
        q("Subsidiarität", "Kann oder konnte das Rechtsschutzziel nicht ebenso mit einer vorrangigen Gestaltungs- oder Leistungsklage verfolgt werden?")),
      way("Nichtigkeit eines Verwaltungsakts", q("Nichtigkeitsfeststellung", "Geht es um die Nichtigkeit eines bestimmten Verwaltungsakts? § 43 Abs. 2 Satz 2 nimmt dieses Begehren von der Subsidiarität aus.", "VwVfG:44"))),
    q("Feststellungsinteresse", "Besteht ein berechtigtes gegenwärtiges Interesse an der alsbaldigen Feststellung?"));
  g("47", "Normenkontrolle vor dem Oberverwaltungsgericht", "Ein Antrag auf Kontrolle der Gültigkeit der Norm könnte zulässig sein.", "Die Angaben tragen die besonderen Zulässigkeitsvoraussetzungen eines Normenkontrollantrags.",
    q("Taugliche Rechtsvorschrift", "Ist die angegriffene Vorschrift ein in Absatz 1 genannter Gegenstand der Kontrolle im Rahmen der Verwaltungsgerichtsbarkeit?"),
    choose("Antragsteller", "Wer greift die Norm an?",
      way("Natürliche oder juristische Person", q("Antragsbefugnis", "Kann die Person durch die Vorschrift oder deren Anwendung gegenwärtig oder in absehbarer Zeit in eigenen Rechten verletzt sein?")),
      way("Behörde", q("Behördliches Interesse", "Stellt eine Behörde einen auf ihre Aufgaben bezogenen Antrag und besteht ein sachlicher Bedarf an der Klärung?"))),
    q("Frist und Antragsgegner", "Ist der Antrag binnen eines Jahres nach Bekanntmachung gegen den nach Absatz 2 richtigen Rechtsträger beim zuständigen Oberverwaltungsgericht gestellt?"));
  g("58", "Rechtsbehelfsbelehrung und Frist", "Der Rechtsbehelf könnte unter Berücksichtigung seiner Belehrung rechtzeitig sein.", "Der Eingang liegt nach der geprüften Belehrung und dem errechneten Fristlauf innerhalb der maßgeblichen Frist.",
    choose("Belehrung", "Welche Belehrung hat der Betroffene erhalten?",
      way("Ordnungsgemäße Belehrung", q("Lauf der Regelfrist", "Sind Rechtsbehelf, zuständige Stelle, Sitz und Frist ordnungsgemäß schriftlich oder elektronisch bezeichnet und ist der Rechtsbehelf ab dem maßgeblichen Ereignis rechtzeitig eingegangen?")),
      way("Fehlende oder unrichtige Belehrung", q("Jahresfrist oder Ausnahme", "Ist der Rechtsbehelf innerhalb eines Jahres seit Zustellung, Eröffnung oder Verkündung eingegangen oder ist ein Ausnahmetatbestand des Absatzes 2 erfüllt?"))));
  g("60", "Wiedereinsetzung in den vorigen Stand", "Dem Beteiligten könnte wegen Versäumung einer gesetzlichen Frist Wiedereinsetzung eröffnet sein.", "Der Vortrag trägt einen Wiedereinsetzungsgrund und die geprüften formellen Voraussetzungen.",
    q("Unverschuldete Fristversäumung", "Ist eine gesetzliche Frist wegen eines ursächlichen Hindernisses versäumt worden, das weder die Partei noch ein ihr zurechenbarer Bevollmächtigter verschuldet hat?"),
    q("Antragsfrist", "Ist die ab Wegfall des Hindernisses maßgebliche Zweiwochen- oder Monatsfrist sowie die Jahresgrenze einschließlich ihrer Ausnahmen gewahrt?"),
    q("Nachholung und Glaubhaftmachung", "Wurden die versäumte Rechtshandlung fristgerecht nachgeholt, die Gründe glaubhaft gemacht und erforderlichenfalls ein Antrag beim zuständigen Gericht gestellt?"));
  g("68", "Erforderlichkeit eines Vorverfahrens", "Vor der Klage könnte eine Nachprüfung im Widerspruchsverfahren erforderlich sein.", "Für diese Klage ist nach den geprüften Normen grundsätzlich ein Vorverfahren erforderlich.",
    q("Erfasste Klage", "Begehrt der Betroffene die Aufhebung eines Verwaltungsakts oder den Erlass eines abgelehnten Verwaltungsakts?", "VwGO:42"),
    q("Spezialrecht", "Schreiben das für die konkrete Aufsichtsmaßnahme geltende Bundes- oder Landesrecht und die Art der Behörde kein abweichendes Verfahren vor?"),
    q("Ausnahmen", "Greift weder die Ausnahme für oberste Behörden noch die Ausnahme für eine erstmalige Beschwer durch Abhilfe- oder Widerspruchsbescheid oder eine andere gesetzliche Ausnahme durch?"));
  g("70", "Form und Frist des Widerspruchs", "Der Widerspruch könnte form- und fristgerecht erhoben worden sein.", "Der Widerspruch erfüllt die geprüften Anforderungen an Erhebung, Form und Frist.",
    q("Anfechtungswille und Adresse", "Lässt die Erklärung den angegriffenen Verwaltungsakt und den Widerspruchswillen erkennen und ist sie bei Ausgangs- oder Widerspruchsbehörde eingegangen?"),
    q("Form", "Ist der Widerspruch schriftlich, in einer der ausdrücklich zugelassenen elektronischen oder schriftformersetzenden Formen oder zur Niederschrift erhoben?"),
    q("Frist", "Ist er regelmäßig binnen eines Monats nach Bekanntgabe eingegangen, gegebenenfalls nach den Belehrungs- oder Wiedereinsetzungsregeln?", "VwGO:58"));
  g("74", "Monatsfrist für die Klage", "Die Klage könnte innerhalb der maßgeblichen Klagefrist erhoben sein.", "Nach den erfassten Daten ist die einschlägige Klagefrist gewahrt.",
    choose("Abschluss des Verwaltungsverfahrens", "Welches Ereignis setzt die Monatsfrist in Gang?",
      way("Widerspruchsbescheid", q("Zustellung", "Ist die Klagefrist ab wirksamer Zustellung des Widerspruchsbescheids berechnet?")),
      way("Vorverfahren entbehrlich", q("Bekanntgabe", "Ist bei entbehrlichem Vorverfahren die Frist ab wirksamer Bekanntgabe des Ausgangs- oder Ablehnungsbescheids berechnet?", "VwVfG:41"))),
    q("Belehrung und Eingang", "Sind Belehrung und gesetzliche Fristberechnung berücksichtigt und ist die Klage bis Fristende wirksam bei Gericht erhoben?", "VwGO:58"));
  g("75", "Klage trotz ausstehender Entscheidung", "Die Klage könnte wegen behördlicher Untätigkeit ohne Abschluss des Vorverfahrens erhoben werden.", "Die Angaben tragen den Zugang nach § 75 für die zugrunde liegende Klageart.",
    q("Offener Antrag oder Widerspruch", "Liegt ein bislang sachlich unbeschiedener Antrag auf Erlass eines Verwaltungsakts oder ein wirksam erhobener Widerspruch vor?"),
    q("Zeitablauf", "Sind drei Monate seit Antrag oder Widerspruch verstrichen oder rechtfertigen besondere Umstände eine kürzere Wartezeit?"),
    q("Verzögerungsgrund", "Ist ohne zureichenden Grund in angemessener Frist keine Sachentscheidung ergangen? Bei zureichendem Grund kommt eine Aussetzung mit Fristsetzung in Betracht."));
  g("78", "Richtiger Beklagter", "Die Anfechtungs- oder Verpflichtungsklage könnte gegen den richtigen Beklagten gerichtet sein.", "Die bezeichnete Stelle oder ihr Rechtsträger ist nach dem für den Fall geltenden Beklagtenprinzip zutreffend bestimmt.",
    q("Zurechenbare Behörde", "Welche Behörde hat den Verwaltungsakt erlassen oder unterlassen, bei erstmaliger Beschwer durch den Widerspruchsbescheid die Widerspruchsbehörde?"),
    choose("Anwendbares Beklagtenprinzip", "Welche Regelung gilt nach dem einschlägigen Recht?",
      way("Rechtsträgerprinzip", q("Rechtsträger", "Ist die Klage dem Bund, Land oder sonstigen Rechtsträger der Behörde zugeordnet, gegebenenfalls durch zulässige Angabe der Behörde?")),
      way("Behördenprinzip", q("Besondere landesrechtliche Regel", "Erlaubt das Landesrecht hier die Klage unmittelbar gegen die Behörde und ist diese zutreffend bezeichnet?"))));
  g("80", "Aufschiebende Wirkung eines Rechtsbehelfs", "Der gegen den Verwaltungsakt erhobene Rechtsbehelf könnte aufschiebende Wirkung haben.", "Die Angaben sprechen für aufschiebende Wirkung des bezeichneten Rechtsbehelfs.",
    q("Anfechtender Rechtsbehelf", "Ist gegen einen wirksamen Verwaltungsakt ein grundsätzlich suspensiv wirkender Widerspruch oder eine Anfechtungsklage erhoben?"),
    q("Kein Ausschluss", "Fehlt ein gesetzlicher Ausschluss nach Absatz 2 und eine wirksame Anordnung der sofortigen Vollziehung im Einzelfall?"));
  g("80", "Eilrechtsschutz gegen die Vollziehung", "Ein Antrag nach § 80 Abs. 5 VwGO könnte die vorläufige Aussetzung der Vollziehbarkeit erreichen.", "Nach den beurteilten Umständen spricht die Eilprüfung für den beantragten vorläufigen Rechtsschutz.",
    q("Anfechtungssituation", "Betrifft das Begehren den Vollzug eines Verwaltungsakts, der in der Hauptsache mit Widerspruch oder Anfechtungsklage angegriffen werden kann?", "VwGO:42"),
    choose("Grund für den Sofortvollzug", "Warum fehlt die aufschiebende Wirkung?",
      way("Gesetzlicher Ausschluss", q("Anordnung der aufschiebenden Wirkung", "Greift ein gesetzlicher Sofortvollzug und ist der Antrag auf Anordnung der aufschiebenden Wirkung gerichtet? Bei öffentlichen Abgaben und Kosten ist Absatz 6 zu beachten.")),
      way("Behördliche Vollziehungsanordnung", q("Wiederherstellung", "Hat die Behörde die sofortige Vollziehung nach Absatz 2 Satz 1 Nr. 4 angeordnet und wird die Wiederherstellung der aufschiebenden Wirkung begehrt?"))),
    q("Rechtsschutzbedürfnis", "Liegt der Antrag eines möglicherweise in eigenen Rechten Betroffenen beim Gericht der Hauptsache vor und sind die besonderen Zugangsvoraussetzungen erfüllt?"),
    q("Ergebnis der Eilprüfung", "Trägt ein im Fall erheblicher formeller Fehler der Vollziehungsanordnung oder die eigenständige Abwägung von Aussetzungs- und Vollzugsinteresse unter Berücksichtigung der Erfolgsaussichten und Vollzugsfolgen das Begehren?"));
  g("86", "Aufklärung einer entscheidungserheblichen Tatsache", "Die gerichtliche Sachaufklärung könnte weitere Ermittlungen erfordern.", "Die Angaben sprechen nach dem maßgeblichen materiellen Recht für weitere Sachaufklärung.",
    q("Relevante Tatsachenfrage", "Ist die konkrete offene Tatsachenfrage nach dem maßgeblichen materiell-rechtlichen Prüfungsmaßstab erheblich?"),
    q("Ermittlungsanlass", "Bestehen greifbare Anhaltspunkte, dass eine weitere erreichbare und taugliche Beweiserhebung die Frage klären kann?"),
    q("Aufklärungsbedarf", "Ist die Tatsachenfrage nach Würdigung des verfügbaren Stoffs und der Mitwirkung der Beteiligten noch klärungsbedürftig?"));
  g("88", "Ermittlung des Rechtsschutzziels", "Das Gericht könnte den Antrag entsprechend dem erkennbaren Rechtsschutzziel auslegen müssen.", "Das tatsächliche Rechtsschutzziel bestimmt innerhalb der Grenzen des Begehrens die weitere Prüfung.",
    q("Erkennbares Begehren", "Lassen Antrag, Begründung und Gesamtumstände erkennen, welche Änderung oder Feststellung der Kläger erreichen will?"),
    q("Grenze der Auslegung", "Bleibt die gewählte Auslegung innerhalb des erkennbaren Begehrens, ohne dem Kläger einen weitergehenden oder anderen Streitgegenstand zuzuschreiben?"));
  g("113", "Begründetheit der Anfechtungsklage", "Der Kläger könnte nach § 113 Abs. 1 Satz 1 VwGO die Aufhebung des Verwaltungsakts beanspruchen.", "Nach dem geprüften Sachverhalt liegen die materiellen Voraussetzungen für eine Aufhebung im bezeichneten Umfang vor.",
    q("Rechtswidriger Verwaltungsakt", "Ist der angegriffene Verwaltungsakt im maßgeblichen Zeitpunkt mangels tragfähiger Rechtsgrundlage, aufgrund eines formellen Fehlers oder materiell rechtswidrig?", "VwVfG:35"),
    q("Eigene Rechtsverletzung", "Verletzt gerade dieser Rechtsverstoß ein eigenes subjektives Recht des Klägers?"),
    q("Erheblicher Aufhebungsgrund", "Trägt der Verstoß die begehrte Aufhebung auch unter Beachtung etwaiger Heilung und der Unbeachtlichkeit von Verfahrens- oder Formfehlern?", "VwVfG:46"));
  g("113", "Verpflichtung oder erneute Bescheidung", "Der Kläger könnte aufgrund rechtswidriger Ablehnung oder Unterlassung die beantragte Entscheidung oder zumindest eine neue Bescheidung verlangen.", "Der geprüfte Anspruch trägt das dem gewählten Ziel entsprechende Verpflichtungs- oder Bescheidungsbegehren.",
    q("Anspruchsgrundlage", "Vermittelt gerade die konkrete öffentlich-rechtliche Vorschrift dem Kläger eine eigene Rechtsposition hinsichtlich des beantragten Verwaltungsakts?"),
    q("Rechtswidrige Ablehnung oder Unterlassung", "Ist die bisherige Weigerung oder Untätigkeit rechtswidrig und verletzt sie diese Rechtsposition?"),
    choose("Spruchreife und begehrte Rechtsfolge", "Welchen Umfang hat der materielle Anspruch?",
      way("Erlass des konkreten Verwaltungsakts", q("Spruchreife", "Sind alle Anspruchsvoraussetzungen erfüllt und ist genau diese Entscheidung geboten, gegebenenfalls aufgrund einer Ermessensreduzierung auf null?")),
      way("Erneute Bescheidung", q("Verbleibende behördliche Entscheidung", "Besteht ein Anspruch auf rechtmäßige Entscheidung und muss die Behörde etwa verbleibendes Ermessen unter Beachtung der rechtlichen Vorgaben erneut ausüben?", "VwGO:114"))));
  g("113", "Fortsetzungsfeststellung nach Erledigung", "Der Kläger könnte die Feststellung begehren, dass der erledigte Verwaltungsakt rechtswidrig war.", "Die besonderen Voraussetzungen des geprüften Fortsetzungsfeststellungsbegehrens sind nach den Angaben erfüllt.",
    q("Erledigter Verwaltungsakt", "Hat eine ursprünglich anfechtbare Regelung ihre Wirkung verloren und ist § 113 Abs. 1 Satz 4 unmittelbar oder nach den Grundsätzen der analogen Anwendung einschlägig?", "VwVfG:43"),
    q("Feststellungsinteresse", "Besteht ein konkretes berechtigtes Interesse, etwa Wiederholungsgefahr, Rehabilitierung oder ein unter den anerkannten Voraussetzungen gewichtiger, typischerweise kurzfristiger Grundrechtseingriff?"),
    q("Rechtswidrigkeit und Rechtsverletzung", "War der Verwaltungsakt im maßgeblichen Zeitpunkt rechtswidrig und verletzte er den Kläger in einem eigenen Recht?"));
  g("114", "Gerichtliche Ermessenskontrolle", "Das Gericht könnte einen gerichtlich überprüfbaren Ermessensfehler der Behörde feststellen.", "Der Vortrag trägt die Rüge eines Fehlers innerhalb der gerichtlichen Ermessenskontrolle.",
    q("Ermessensentscheidung", "War die Behörde auf Rechtsfolgenseite ermächtigt, Ermessen auszuüben?", "VwVfG:40"),
    q("Fehler und Reichweite", "Überschreitet die Entscheidung gesetzliche Grenzen, verfehlt sie den Ermächtigungszweck oder hat die Behörde auf die gebotene Ermessensbetätigung verzichtet?"),
    q("Ergänzung", "Besteht der Fehler trotz zulässiger Ergänzungen im Prozess fort? Ein erstmaliges oder vollständiges Auswechseln der Entscheidung ist von bloßer Ergänzung abzugrenzen."));
  g("123", "Einstweilige Anordnung", "Vorläufiger Rechtsschutz könnte durch einstweilige Anordnung eröffnet und sachlich gerechtfertigt sein.", "Die glaubhaft gemachten Angaben können die bezeichnete vorläufige Sicherung oder Regelung tragen.",
    q("Abgrenzung", "Ist der Rechtsschutz für das Hauptsachebegehren außerhalb der vorrangigen Verfahren nach §§ 80 und 80a VwGO zu gewähren?", "VwGO:80"),
    q("Anordnungsanspruch", "Ist das geltend gemachte, im Hauptsacheverfahren zu schützende subjektive Recht glaubhaft gemacht?", "ZPO:294"),
    choose("Vorläufiges Ziel", "Soll ein bestehender Zustand gesichert oder vorläufig geregelt werden?",
      way("Sicherung eines bestehenden Rechts", q("Anordnungsgrund", "Ist glaubhaft, dass eine Zustandsänderung die Verwirklichung dieses Rechts vereiteln oder wesentlich erschweren könnte?")),
      way("Vorläufige Regelung", q("Anordnungsgrund", "Ist glaubhaft, dass eine vorläufige Regelung zur Abwendung wesentlicher Nachteile, zur Verhinderung drohender Gewalt oder aus anderen Gründen notwendig ist?"))),
    q("Reichweite", "Ist die beantragte Maßnahme geeignet und erforderlich, bei Vorwegnahme der Hauptsache auch zur Gewährleistung effektiven Rechtsschutzes in diesem Umfang geboten?", "GG:19"));
  g("152a", "Anhörungsrüge", "Wegen einer entscheidungserheblichen Verletzung rechtlichen Gehörs könnte eine Anhörungsrüge zulässig und begründet sein.", "Die Angaben tragen im geprüften Umfang eine Anhörungsrüge gegen die bezeichnete Entscheidung.",
    q("Taugliche Entscheidung", "Ist der Beteiligte durch eine mit anderen Rechtsbehelfen nicht angreifbare Entscheidung beschwert, die nicht bloß der Endentscheidung vorausgeht?"),
    q("Form und Frist", "Ist die Rüge beim entscheidenden Gericht formgerecht binnen zwei Wochen ab glaubhaft gemachter Kenntnis und vor Ablauf der gesetzlichen Höchstfrist erhoben?"),
    q("Gehör und Entscheidungserheblichkeit", "Liegt eine konkret dargelegte Verletzung des rechtlichen Gehörs vor und kann die Entscheidung darauf beruhen?", "GG:103"));
})();
