// Verfahrensschritte, materielle Ansprüche und gerichtliche Entscheidungen haben eigene Prüfpfade.
(() => {
  "use strict";
  const store = (window.KLICK_PFADE ||= {});
  const insolvency = {};
  const civil = {};
  const q = (label, question, ref) => ref ? { label, question, ref } : { label, question };
  const either = (label, ...any) => ({ label, question: "Welche Alternative liegt nach den Fallangaben vor?", any });
  const register = (book) => (id, title, obersatz, conclusion, ...checks) => {
    (book[id] ||= []).push({ title, obersatz, conclusion, checks });
  };
  const ins = register(insolvency);
  const zpo = register(civil);

  ins("6", "Sofortige Beschwerde im Insolvenzverfahren", "Die sofortige Beschwerde gegen die Entscheidung des Insolvenzgerichts könnte zulässig sein.", "Die Beschwerde ist nach den geprüften verfahrensrechtlichen Voraussetzungen zulässig.",
    q("Ausdrückliche Eröffnung", "Eröffnet eine Vorschrift der InsO für die konkrete Entscheidung und die betroffene Person ausdrücklich die sofortige Beschwerde?"),
    q("Beschwer", "Wird die beschwerdeführende Person durch den Entscheidungsausspruch nachteilig betroffen?"),
    q("Frist, Form und Gericht", "Ist die Beschwerde formgerecht beim Insolvenzgericht eingelegt und die Frist ab Verkündung oder, ohne Verkündung, ab Zustellung gewahrt?", "ZPO:569"));
  ins("13", "Eigenantrag auf Eröffnung", "Ein wirksamer Eigenantrag des Schuldners könnte vorliegen.", "Die geprüften Anforderungen an den Eigenantrag sind erfüllt. Den Eröffnungsgrund und die Kostendeckung prüft das Insolvenzgericht gesondert.",
    q("Antrag und Zuständigkeit", "Hat der Schuldner oder sein berechtigter Vertreter beim zuständigen Insolvenzgericht wirksam die Eröffnung über das Vermögen des insolvenzfähigen Schuldners schriftlich beantragt?", "InsO:3"),
    q("Gläubigerverzeichnis", "Sind Verzeichnis, Angaben und Erklärung zu Richtigkeit und Vollständigkeit entsprechend den nach § 13 einschlägigen Anforderungen beigefügt?"),
    q("Besondere Verfahrensform", "Sind die für diese Schuldnerart erforderlichen zusätzlichen Angaben und gegebenenfalls die Unterlagen zum Verbraucherinsolvenzverfahren vorhanden?", "InsO:305"));
  ins("14", "Zulässigkeit des Gläubigerantrags", "Der Antrag eines Gläubigers auf Verfahrenseröffnung könnte zulässig sein.", "Der Antrag ist nach den geprüften Voraussetzungen zulässig. Das Gericht hat den Schuldner zu hören.",
    q("Antrag", "Ist der Gläubigerantrag formwirksam beim zuständigen Insolvenzgericht gestellt?", "InsO:13"),
    q("Rechtliches Interesse", "Verfolgt der Antragsteller ein rechtlich schutzwürdiges Interesse an der Eröffnung?"),
    q("Forderung", "Ist eine eigene Forderung gegen den Schuldner glaubhaft gemacht? Bei einer allein tragenden bestrittenen Forderung sind die besonderen Nachweisanforderungen zu prüfen."),
    q("Eröffnungsgrund", "Ist ein auch beim Fremdantrag zulässiger Eröffnungsgrund glaubhaft gemacht?", "InsO:16"));
  ins("15a", "Insolvenzantragspflicht", "Für die bezeichnete Person könnte eine Antragspflicht nach § 15a InsO bestehen.", "Der Antrag ist ohne schuldhaftes Zögern zu stellen. Maßgeblich ist der festgestellte Eintritt des Eröffnungsgrundes.",
    q("Verpflichtete Person", "Erfasst § 15a die Rechtsform und die Organ-, Abwickler- oder Ersatzstellung der Person, einschließlich der dort geregelten Ausnahmen?"),
    either("Qualifizierender Eröffnungsgrund", q("Zahlungsunfähigkeit", "Ist Zahlungsunfähigkeit eingetreten?", "InsO:17"), q("Überschuldung", "Ist Überschuldung eingetreten?", "InsO:19")),
    q("Eintritt und Fortbestand", "Ist der Zeitpunkt des Eintritts festgestellt und besteht die Pflicht noch? Die Höchstfristen betragen bei Zahlungsunfähigkeit drei, bei Überschuldung sechs Wochen und sind nur bei gerechtfertigtem Zuwarten nutzbar."));
  ins("15b", "Erstattung verbotswidriger Zahlungen", "Die juristische Person könnte von der antragspflichtigen Person nach § 15b Abs. 4 InsO Erstattung verlangen.", "Die festgestellte verbotswidrige Zahlung begründet im geprüften Umfang eine Erstattungspflicht.",
    q("Adressat und Insolvenzreife", "Galt für die Person das Zahlungsverbot bei eingetretener Zahlungsunfähigkeit oder Überschuldung?", "InsO:15a"),
    q("Zahlung nach Insolvenzreife", "Welche der Person zuzurechnende Zahlung hat das Gesellschaftsvermögen nach Eintritt der Insolvenzreife gemindert?"),
    q("Verstoß", "War die Zahlung unter Berücksichtigung von § 15b Abs. 1 bis 3 mit der Sorgfalt eines ordentlichen und gewissenhaften Geschäftsleiters unvereinbar?"),
    q("Erstattungsumfang", "Steht der beanspruchte Betrag fest, gegebenenfalls begrenzt auf einen nachgewiesenen geringeren Schaden der Gläubigerschaft?"));
  ins("16", "Eröffnungsgrund im Antragsverfahren", "Für die Verfahrenseröffnung müsste ein gesetzlicher Eröffnungsgrund vorliegen.", "Ein Eröffnungsgrund liegt nach dem beurteilten Sachverhalt vor. Die weiteren Eröffnungsvoraussetzungen bleiben gesondert zu prüfen.",
    either("Gesetzlicher Eröffnungsgrund",
      q("Zahlungsunfähigkeit", "Kann der Schuldner die fälligen Zahlungspflichten nicht erfüllen?", "InsO:17"),
      q("Drohende Zahlungsunfähigkeit", "Liegt bei einem Eigenantrag die erforderliche negative Liquiditätsprognose vor?", "InsO:18"),
      q("Überschuldung", "Liegt bei einem von § 19 erfassten Schuldner Überschuldung vor?", "InsO:19")));
  ins("17", "Zahlungsunfähigkeit am Stichtag", "Der Schuldner könnte am maßgeblichen Stichtag zahlungsunfähig sein.", "Nach den erfassten Tatsachen liegt der Eröffnungsgrund der Zahlungsunfähigkeit am geprüften Stichtag vor.",
    either("Feststellung der Zahlungsunfähigkeit",
      {label:"Liquiditätsstatus",question:"Ergibt die Gegenüberstellung eine die Zahlungsunfähigkeit tragende Unterdeckung?",all:[
        q("Fällige Zahlungspflichten", "Welche am Stichtag fälligen und zu berücksichtigenden Verbindlichkeiten bestanden tatsächlich?"),
        q("Verfügbare Mittel", "Welche frei verfügbaren Mittel und hinreichend sicheren kurzfristigen Zahlungseingänge standen den Verpflichtungen gegenüber?"),
        q("Zeit und Umfang der Lücke", "Lassen Umfang und Dauer der Unterdeckung unter Einbeziehung der fällig werdenden Verpflichtungen und erreichbaren Mittel auf Zahlungsunfähigkeit schließen?")]},
      q("Zahlungseinstellung", "Erweist das nach außen hervortretende Gesamtverhalten eine Zahlungseinstellung, deren Regelwirkung im Fall Bestand hat?")));
  ins("18", "Drohende Zahlungsunfähigkeit", "Beim Eigenantrag könnte drohende Zahlungsunfähigkeit als Eröffnungsgrund vorliegen.", "Die festgestellte Prognose trägt den Eröffnungsgrund der drohenden Zahlungsunfähigkeit.",
    q("Eigenantrag", "Beantragt der Schuldner selbst die Eröffnung, bei mehreren Organmitgliedern in der nach Absatz 3 erforderlichen Vertretung?", "InsO:13"),
    q("Zeithorizont", "Sind im sachgerechten Prognosezeitraum, in aller Regel 24 Monate, die bereits bestehenden Zahlungspflichten nach Fälligkeit erfasst?"),
    q("Liquiditätsprognose", "Wird der Schuldner diese Pflichten nach belastbaren Annahmen über Einnahmen, Ausgaben und Finanzierung bei Fälligkeit voraussichtlich nicht erfüllen können?"));
  ins("19", "Überschuldung", "Bei dem Schuldner könnte Überschuldung im Sinne des § 19 InsO vorliegen.", "Die Voraussetzungen des Eröffnungsgrunds der Überschuldung sind nach dem geprüften Status erfüllt.",
    q("Erfasster Schuldner", "Ist der Schuldner eine juristische Person oder eine nach Absatz 3 gleichgestellte rechtsfähige Personengesellschaft?"),
    q("Fortführungsprognose", "Fehlt eine nach den konkreten Umständen überwiegend wahrscheinliche Unternehmensfortführung in den nächsten zwölf Monaten?"),
    q("Überschuldungsstatus", "Deckt das stichtagsbezogen bewertete Vermögen die anzusetzenden Verbindlichkeiten nicht? Sind die Voraussetzungen eines unberücksichtigt bleibenden Nachrangs geprüft?"));
  ins("21", "Vorläufige Sicherungsmaßnahme", "Das Insolvenzgericht könnte im Eröffnungsverfahren eine vorläufige Sicherungsmaßnahme treffen.", "Der Sachverhalt trägt die Anordnung der bezeichneten vorläufigen Sicherungsmaßnahme.",
    q("Eröffnungsverfahren", "Ist ein Eröffnungsantrag bei dem zuständigen Gericht anhängig?", "InsO:13"),
    q("Sicherungsbedarf", "Droht bis zur Entscheidung über die Eröffnung eine den Gläubigern nachteilige Veränderung der Vermögenslage?"),
    q("Konkrete Maßnahme", "Ist die gewählte Maßnahme zur Verhütung gerade dieser Gefahr geeignet, erforderlich und verhältnismäßig? Sind ihre speziellen Voraussetzungen erfüllt?"));
  ins("26", "Abweisung mangels Masse", "Der Eröffnungsantrag könnte nach § 26 Abs. 1 InsO abzuweisen sein.", "Bei dieser Prognose ist der Eröffnungsantrag mangels Masse abzuweisen.",
    q("Fehlende Kostendeckung", "Reicht das voraussichtlich verwertbare Vermögen für die Kosten des Insolvenzverfahrens nicht aus?", "InsO:54"),
    q("Kein Vorschuss", "Fehlt ein ausreichender Kostenvorschuss?"),
    q("Keine Stundung", "Ist keine Verfahrenskostenstundung bewilligt und über einen einschlägigen Antrag entschieden?", "InsO:4a"));
  ins("35", "Zugehörigkeit zur Insolvenzmasse", "Der konkrete Vermögenswert könnte zur Insolvenzmasse gehören.", "Der bezeichnete Vermögenswert gehört nach dem geprüften Sachverhalt zur Insolvenzmasse.",
    either("Zuordnung zum Schuldner", q("Bestandsvermögen", "Stand der Vermögenswert dem Schuldner bei Eröffnung zu?"), q("Neuerwerb", "Hat ihn der Schuldner während des Verfahrens erlangt?")),
    q("Erfassbarkeit", "Ist der Wert nach § 36 InsO erfassbar, gegebenenfalls nur im pfändbaren Umfang?", "InsO:36"),
    q("Keine Freigabe", "Ist der Vermögenswert von einer wirksamen Freigabe oder einer sonstigen Sonderregelung unberührt geblieben?"));
  ins("38", "Einfache Insolvenzforderung", "Eine persönliche Forderung könnte als einfache Insolvenzforderung am Verfahren teilnehmen.", "Der Gläubiger hat die Forderung als einfache Insolvenzforderung anzumelden.",
    q("Persönlicher Vermögensanspruch", "Hat der Gläubiger einen eigenen auf Vermögensleistung gerichteten Anspruch gegen den Schuldner?"),
    q("Bei Eröffnung begründet", "War der anspruchsbegründende Rechtsgrund bei Verfahrenseröffnung bereits gelegt, auch wenn die Forderung noch nicht fällig war?"),
    q("Rang und Zuordnung", "Handelt es sich um eine gewöhnliche Insolvenzforderung, nachdem Nachrang und Masseverbindlichkeit geprüft sind?", "InsO:39"));
  ins("47", "Aussonderung", "Der Berechtigte könnte den Gegenstand kraft eines außerhalb der InsO bestehenden Rechts aussondern.", "Der festgestellte Anspruch kann außerhalb der quotalen Befriedigung als Aussonderung verfolgt werden.",
    q("Bestimmter Gegenstand", "Ist der beanspruchte Gegenstand konkret bestimmbar und befindet er sich im Zugriff der Masse?"),
    q("Fremde Zuordnung", "Ergibt sich aus einem dinglichen oder persönlichen Recht, dass der Gegenstand wirtschaftlich und rechtlich auszusondern ist?"),
    q("Materieller Herausgabeanspruch", "Trägt die einschlägige Anspruchsgrundlage außerhalb der InsO die Herausgabe, einschließlich der Gegenrechte des Besitzers?"));
  ins("50", "Absonderung aus einem Pfandgegenstand", "Der Pfandgläubiger könnte aus einem Massegegenstand abgesonderte Befriedigung verlangen.", "Das Pfandrecht vermittelt abgesonderte Befriedigung im festgestellten Umfang nach den Verwertungsregeln der InsO.",
    q("Gegenstand und gesicherte Forderung", "Gehört der konkret belastete Gegenstand zur Masse und besteht die gesicherte Forderung?", "InsO:35"),
    q("Beständiges Pfandrecht", "Besteht ein wirksames vertragliches, gesetzliches oder durch Pfändung erworbenes Pfandrecht, das im Insolvenzverfahren wirksam bleibt?", "InsO:88"),
    q("Umfang", "Erfasst das Pfandrecht die geltend gemachten Beträge, bei Vermieter- oder Verpächterpfandrechten auch nach Absatz 2?"));
  ins("55", "Masseverbindlichkeit durch Verwalterhandeln", "Aus einer Handlung des Insolvenzverwalters könnte eine Masseverbindlichkeit nach § 55 Abs. 1 Nr. 1 InsO entstanden sein.", "Die Verbindlichkeit ist nach der geprüften Alternative eine Masseverbindlichkeit.",
    q("Wirksame Verpflichtung", "Hat das Handeln des Insolvenzverwalters in Bezug auf die Masse die konkrete Verbindlichkeit wirksam begründet?"),
    q("Abgrenzung zu Kosten", "Handelt es sich um eine sonstige Verbindlichkeit außerhalb der Verfahrenskosten?", "InsO:54"));
  ins("80", "Verwaltungs- und Verfügungsbefugnis", "Die Verwaltungs- und Verfügungsbefugnis über den Gegenstand könnte auf den Insolvenzverwalter übergegangen sein.", "Die Befugnis steht dem Insolvenzverwalter zu.",
    q("Eröffnung im Regelverfahren", "Ist das Verfahren mit Bestellung eines verwaltungs- und verfügungsbefugten Insolvenzverwalters eröffnet?"),
    q("Massezugehörigkeit", "Gehört der Gegenstand zur Insolvenzmasse?", "InsO:35"));
  ins("87", "Verfolgung im Insolvenzverfahren", "Der Gläubiger könnte auf die Forderungsverfolgung nach der InsO verwiesen sein.", "Die Insolvenzforderung ist auf dem insolvenzrechtlich vorgesehenen Weg zu verfolgen.",
    q("Eröffnetes Verfahren", "Ist das Insolvenzverfahren eröffnet und noch nicht beendet?"),
    q("Insolvenzforderung", "Verfolgt der Gläubiger eine persönliche Insolvenzforderung?", "InsO:38"));
  ins("88", "Rückschlagsperre", "Eine durch Vollstreckung erlangte Sicherung könnte bei Eröffnung unwirksam geworden sein.", "Die bezeichnete Vollstreckungssicherung ist mit Eröffnung unwirksam geworden.",
    q("Vollstreckungssicherung", "Hat ein Insolvenzgläubiger im Vollstreckungsweg eine Sicherung an Massevermögen erlangt?"),
    q("Zeitliche Nähe", "Liegt der Erwerb im letzten Monat vor dem Eröffnungsantrag oder nach diesem, bei eröffnetem Verbraucherinsolvenzverfahren in der besonderen Dreimonatsfrist?"),
    q("Eröffnung", "Wurde das Insolvenzverfahren tatsächlich eröffnet?"));
  ins("89", "Verbot der Einzelvollstreckung", "Die Einzelzwangsvollstreckung könnte nach § 89 Abs. 1 InsO unzulässig sein.", "Die bezeichnete Einzelzwangsvollstreckung ist nach Absatz 1 unzulässig.",
    q("Verfahrensdauer", "Wird während eines eröffneten Insolvenzverfahrens vollstreckt?"),
    q("Gläubiger und Zugriff", "Will ein einzelner Insolvenzgläubiger wegen seiner Insolvenzforderung in die Masse oder das sonstige Schuldnervermögen vollstrecken?", "InsO:38"));
  ins("103", "Erfüllungswahl des Verwalters", "Dem Insolvenzverwalter könnte bei einem beiderseits unerfüllten Vertrag ein Wahlrecht zustehen.", "Der Verwalter kann nach § 103 InsO die Erfüllung wählen oder ablehnen.",
    q("Gegenseitiger Vertrag", "Stehen die konkret geschuldeten Leistungen in einem vertraglichen Austauschverhältnis?"),
    q("Beidseitig offen", "Hatten bei Eröffnung beide Seiten ihre Pflichten noch nicht oder nicht vollständig erfüllt?"),
    q("Anwendbarkeit", "Unterliegt der Vertrag dem Wahlrecht unter Berücksichtigung der Sondervorschriften insbesondere in §§ 104 ff. InsO?"));
  ins("129", "Anfechtung nach der InsO", "Eine Vermögensverschiebung könnte der Insolvenzanfechtung unterliegen.", "Der Vortrag trägt die Anfechtbarkeit nach dem festgestellten Anfechtungstatbestand. Die Rückgewähr richtet sich nach § 143 InsO.",
    q("Rechtshandlung", "Ist eine rechtlich wirksame Handlung oder gleichgestellte Unterlassung vor Verfahrenseröffnung feststellbar?", "InsO:140"),
    q("Gläubigerbenachteiligung", "Stehen die Befriedigungsaussichten der Insolvenzgläubiger durch diese Handlung schlechter als im hypothetischen Verlauf ohne sie?"),
    q("Besonderer Tatbestand", "Ist ein bestimmter Anfechtungstatbestand der §§ 130 ff. mit seinen Frist- und subjektiven Merkmalen erfüllt und greifen etwaige Privilegien nicht durch?", "InsO:130"));
  ins("130", "Kongruente Deckung", "Eine kongruente Sicherung oder Befriedigung könnte nach § 130 Abs. 1 InsO anfechtbar sein.", "Die bezeichnete Deckung erfüllt nach dem Vortrag den Tatbestand der kongruenten Deckungsanfechtung.",
    q("Benachteiligende Deckung", "Hat ein Insolvenzgläubiger vor Eröffnung durch eine gläubigerbenachteiligende Rechtshandlung die geschuldete Sicherung oder Befriedigung erhalten oder ermöglicht bekommen?", "InsO:129"),
    either("Zeitpunkt und Kenntnis",
      q("Vor dem Antrag", "Erfolgte die Handlung in den letzten drei Monaten vor dem Eröffnungsantrag bei bestehender Zahlungsunfähigkeit und kannte der Gläubiger diese oder die nach Absatz 2 gleichgestellten Umstände?"),
      q("Nach dem Antrag", "Erfolgte sie nach dem Eröffnungsantrag und kannte der Gläubiger zu dieser Zeit die Zahlungsunfähigkeit oder den Antrag, einschließlich der nach Absatz 2 gleichgestellten Kenntnis?")),
    q("Privilegierung", "Unterliegt die Handlung der Anfechtung auch nach Prüfung der einschlägigen gesetzlichen Ausnahmen, insbesondere des Bargeschäfts?", "InsO:142"));
  ins("131", "Inkongruente Deckung", "Eine inkongruente Sicherung oder Befriedigung könnte nach § 131 InsO anfechtbar sein.", "Der Tatbestand der inkongruenten Deckungsanfechtung ist nach den erfassten Umständen erfüllt.",
    q("Inkongruenz", "Hat ein Insolvenzgläubiger eine ihn begünstigende Deckung erlangt oder ermöglicht bekommen, die er nicht, nicht in dieser Art oder nicht zu dieser Zeit beanspruchen konnte?"),
    q("Benachteiligung und Vornahme", "Sind Gläubigerbenachteiligung und Zeitpunkt der vor Eröffnung wirksamen Rechtshandlung festgestellt?", "InsO:129"),
    either("Zeitfenster",
      q("Letzter Monat oder nach Antrag", "Lag die Handlung im letzten Monat vor dem Eröffnungsantrag oder nach dem Antrag?"),
      q("Zweiter oder dritter Monat", "Lag sie im zweiten oder dritten Monat vor Antrag und war der Schuldner zur Handlungszeit zahlungsunfähig oder kannte der Gläubiger die Benachteiligung im Sinne von § 131 Abs. 1 Nr. 3 und Abs. 2?")));
  ins("134", "Unentgeltliche Leistung", "Die Leistung könnte nach § 134 InsO als unentgeltliche Leistung anfechtbar sein.", "Der Tatbestand der Schenkungsanfechtung ist im geprüften Umfang erfüllt.",
    q("Leistung und Benachteiligung", "Hat der Schuldner vor Eröffnung einen Vermögenswert gläubigerbenachteiligend zugewendet?", "InsO:129"),
    q("Unentgeltlichkeit", "Fehlt nach dem maßgeblichen Leistungsverhältnis eine ausgleichende Gegenleistung?"),
    q("Vierjahresgrenze", "Wurde die Leistung nicht früher als vier Jahre vor dem Eröffnungsantrag vorgenommen?", "InsO:140"),
    q("Geschenkausnahme", "Fällt die Leistung außerhalb der Ausnahme für gebräuchliche Gelegenheitsgeschenke geringen Werts?"));
  ins("143", "Rückgewähr zur Insolvenzmasse", "Der Insolvenzverwalter könnte vom Anfechtungsgegner Rückgewähr zur Masse verlangen.", "Der Rückgewähranspruch ist im festgestellten Umfang begründet.",
    q("Anfechtbare Handlung", "Ist eine benachteiligende und nach einem besonderen Tatbestand anfechtbare Rechtshandlung festgestellt?", "InsO:129"),
    q("Richtiger Anspruchsgegner", "Hat der Gegner das aus dem Schuldnervermögen erlangt oder wird er als Rechtsnachfolger erfasst?", "InsO:145"),
    q("Gegenstand und Umfang", "Was ist zurückzugewähren oder zu ersetzen, unter Berücksichtigung der Sonderregeln etwa für unentgeltliche Empfänger und Gesellschafter?"));
  ins("174", "Forderungsanmeldung", "Die Insolvenzforderung könnte wirksam zur Tabelle angemeldet sein.", "Die bezeichnete Forderung ist zur Prüfung angemeldet. Ihre Feststellung ist ein eigener Verfahrensschritt.",
    q("Empfänger und Form", "Hat der Gläubiger die Forderung beim Insolvenzverwalter in der gesetzlich zugelassenen Form angemeldet?"),
    q("Individualisierung", "Sind Grund und Betrag so angegeben, dass die beanspruchte Forderung individualisierbar ist?"),
    q("Besondere Forderung", "Sind erforderliche Zusatzangaben etwa zur vorsätzlich begangenen unerlaubten Handlung gemacht und bei Nachrang die besondere Aufforderung und Rangangabe beachtet?"));
  ins("179", "Feststellung einer bestrittenen Forderung", "Der Insolvenzgläubiger könnte die Feststellung seiner bestrittenen, nicht titulierten Forderung betreiben.", "Dem Gläubiger obliegt die Feststellung gegenüber dem Bestreitenden.",
    q("Angemeldete Forderung", "Ist die nach Grund und Betrag bezeichnete Forderung angemeldet und geprüft?", "InsO:174"),
    q("Widerspruch", "Hat der Insolvenzverwalter oder ein Insolvenzgläubiger die Forderung bestritten und besteht der Widerspruch fort?"),
    q("Fehlender Titel", "Liegt weder vollstreckbarer Schuldtitel noch Endurteil über diese Forderung vor?"));
  ins("301", "Wirkung erteilter Restschuldbefreiung", "Die Restschuldbefreiung könnte die Durchsetzbarkeit der Forderung gegenüber dem Schuldner ausschließen.", "Die erteilte Restschuldbefreiung wirkt gegenüber dem Schuldner auch für diese Forderung.",
    q("Erteilung", "Wurde dem Schuldner wirksam Restschuldbefreiung erteilt?"),
    q("Insolvenzforderung", "War die persönliche Forderung bereits bei Eröffnung begründet, unabhängig von ihrer Anmeldung?", "InsO:38"),
    q("Kein Ausnahmetatbestand", "Fällt die Forderung außerhalb der in § 302 InsO ausgenommenen Verbindlichkeiten?", "InsO:302"));
  store.InsO = insolvency;

  zpo("12", "Allgemeiner Gerichtsstand", "Das angerufene Gericht könnte am allgemeinen Gerichtsstand des Beklagten örtlich zuständig sein.", "Der allgemeine Gerichtsstand begründet hier die örtliche Zuständigkeit.",
    q("Anknüpfung", "Liegt der allgemeine Gerichtsstand des Beklagten im Bezirk, bei natürlichen Personen grundsätzlich am Wohnsitz, bei juristischen Personen grundsätzlich am Sitz?", "ZPO:13"),
    q("Vorrangige Zuständigkeit", "Stehen dem allgemeinen Gerichtsstand weder eine ausschließliche Zuständigkeit noch eine wirksame ausschließliche Gerichtsstandsvereinbarung entgegen?"));
  zpo("29", "Gerichtsstand des Erfüllungsorts", "Der Rechtsstreit könnte am Erfüllungsort der streitigen Verpflichtung geführt werden.", "Das Gericht ist nach dem Gerichtsstand des Erfüllungsorts örtlich zuständig.",
    q("Vertragsstreit", "Betrifft der Anspruch ein Vertragsverhältnis oder den Streit über dessen Bestehen?"),
    q("Streitige Pflicht", "Liegt der materiell-rechtliche Erfüllungsort gerade der streitgegenständlichen Verpflichtung im Gerichtsbezirk? Bei vereinbartem Ort ist Absatz 2 zu prüfen."),
    q("Vorrangige Bindung", "Bleibt dieser Gerichtsstand neben gesetzlichen oder vereinbarten ausschließlichen Gerichtsständen eröffnet?"));
  zpo("32", "Gerichtsstand der unerlaubten Handlung", "Das Gericht könnte für die Deliktsklage nach § 32 ZPO örtlich zuständig sein.", "Der Vortrag trägt den besonderen Gerichtsstand der unerlaubten Handlung.",
    q("Deliktischer Streitgegenstand", "Trägt der Kläger Tatsachen schlüssig vor, die bei Wahrunterstellung eine unerlaubte Handlung begründen?"),
    q("Tatort", "Liegt der Handlungsort oder der für das konkrete Delikt maßgebliche Erfolgsort im Bezirk des angerufenen Gerichts?"));
  zpo("50", "Parteifähigkeit", "Die bezeichnete Person oder Vereinigung könnte eine Partei des Zivilprozesses sein.", "Die bezeichnete Partei ist nach den festgestellten Umständen parteifähig.",
    either("Parteifähiger Rechtsträger",
      q("Rechtsfähigkeit", "Kann die betroffene natürliche Person, juristische Person oder rechtsfähige Personenvereinigung Trägerin von Rechten und Pflichten sein?"),
      q("Gesetzliche Anerkennung", "Verleiht eine andere Gesetzesvorschrift gerade dem bezeichneten Gebilde ausdrücklich die Fähigkeit, im eigenen Namen Partei zu sein?")));
  zpo("114", "Prozesskostenhilfe", "Der Partei könnte für diese Rechtsverfolgung oder Rechtsverteidigung Prozesskostenhilfe zu bewilligen sein.", "Die Voraussetzungen der Prozesskostenhilfe sind nach den geprüften Umständen erfüllt.",
    q("Antrag und Nachweise", "Sind der Antrag mit Sachverhaltsdarstellung und die erforderliche Erklärung über die persönlichen und wirtschaftlichen Verhältnisse eingereicht?", "ZPO:117"),
    q("Bedürftigkeit", "Kann die Partei die Prozesskosten nach den gesetzlichen Maßstäben nicht, nur teilweise oder nur in Raten aufbringen?", "ZPO:115"),
    q("Erfolgsaussicht", "Hat die beabsichtigte Rechtsverfolgung oder Rechtsverteidigung bei summarischer Prüfung hinreichende Aussicht auf Erfolg?"),
    q("Keine Mutwilligkeit", "Würde eine verständige zahlungsfähige Partei das Verfahren in dieser Weise mit Rücksicht auf Kosten und Nutzen führen?"));
  zpo("138", "Unstreitiges Vorbringen", "Eine konkrete Tatsachenbehauptung könnte mangels wirksamen Bestreitens als zugestanden gelten.", "Die bezeichnete Tatsache ist bei der Entscheidung nach § 138 Abs. 3 ZPO als zugestanden zu behandeln.",
    q("Behaupteter Tatsachenkern", "Ist die einzelne, entscheidungserhebliche Tatsachenbehauptung der vortragenden Partei hinreichend konkret?"),
    q("Keine wirksame Erklärung", "Fehlt ein nach der Darlegungslage ausreichendes Bestreiten, auch unter Berücksichtigung zulässigen Bestreitens mit Nichtwissen nach Absatz 4?"),
    q("Kein erkennbarer Bestreitenswille", "Ergibt sich die Absicht zu bestreiten auch aus den übrigen Erklärungen der Gegenseite nicht?"));
  zpo("139", "Gebotener gerichtlicher Hinweis", "Das Gericht könnte vor seiner Entscheidung einen Hinweis erteilen und Gelegenheit zur Stellungnahme geben müssen.", "Der bezeichnete Gesichtspunkt ist mit den Parteien zu erörtern. Die Reaktion ist vor der Entscheidung zu berücksichtigen.",
    q("Entscheidungsrelevanz", "Kann der übersehene oder unterschiedlich beurteilte Gesichtspunkt die Entscheidung beeinflussen?"),
    q("Hinweisbedarf", "Fehlt unter Berücksichtigung von Prozesslage, bisherigen Erörterungen und Ausnahmen des Absatzes 2 die erforderliche Gelegenheit zu sachgerechtem Vortrag?"),
    q("Verfahrensstand", "Ist der erforderliche Hinweis bisher unterblieben oder hat die Partei noch keine angemessene Gelegenheit zur Reaktion erhalten?"));
  zpo("167", "Rückwirkung der Zustellung", "Eine demnächst erfolgte Zustellung könnte die fristwahrende Wirkung auf den Eingang des Antrags zurückbeziehen.", "Die maßgebliche Wirkung tritt nach § 167 ZPO bereits mit Eingang des Antrags oder der Erklärung ein.",
    q("Erfasste Zustellungswirkung", "Soll die Zustellung eine Frist wahren oder die gesetzlich erfasste verjährungsrechtliche Wirkung auslösen?"),
    q("Rechtzeitiger Eingang", "Ist der konkrete Antrag oder die Erklärung vor dem maßgeblichen Stichtag bei Gericht eingegangen?"),
    q("Demnächst zugestellt", "Ist die Zustellung tatsächlich erfolgt und sind unter Würdigung der Ursachen keine erheblichen, der Partei zuzurechnenden Verzögerungen eingetreten?"));
  zpo("233", "Wiedereinsetzung wegen Fristversäumung", "Der Partei könnte Wiedereinsetzung in den vorigen Stand zu gewähren sein.", "Die geprüften Voraussetzungen für Wiedereinsetzung liegen vor.",
    q("Erfasste Frist", "Wurde eine der in § 233 benannten Fristen tatsächlich versäumt?"),
    q("Unverschuldetes Hindernis", "War das Hindernis für die Fristversäumung ursächlich und traf weder die Partei noch ihren zurechenbaren Prozessbevollmächtigten ein Verschulden?", "ZPO:85"),
    q("Antrag und Glaubhaftmachung", "Sind Wiedereinsetzungsgründe in gesetzlicher Form und Frist vorgetragen und glaubhaft gemacht, gegebenenfalls unter den Voraussetzungen für Wiedereinsetzung ohne Antrag?", "ZPO:234"),
    q("Nachholung", "Ist die versäumte Prozesshandlung innerhalb der Antragsfrist wirksam nachgeholt worden?", "ZPO:236"));
  zpo("253", "Zulässigkeit der Leistungsklage", "Die erhobene Leistungsklage könnte zulässig sein.", "Die geprüften Voraussetzungen für eine Sachentscheidung über die Leistungsklage sind gegeben.",
    q("Rechtsweg und Gericht", "Sind der Zivilrechtsweg, die internationale sowie sachliche und örtliche Zuständigkeit eröffnet, gegebenenfalls nach wirksamer Rügeheilung oder Verweisung?", "ZPO:12"),
    q("Parteien und Vertretung", "Sind Kläger und Beklagter bestimmbar, parteifähig und prozessfähig oder wirksam vertreten, bei Anwaltszwang postulationsfähig vertreten?", "ZPO:50"),
    q("Klagegegenstand", "Bezeichnen die wirksam eingereichte und zugestellte Klage das Gericht, den Klagegrund und einen hinreichend bestimmten Leistungsantrag?", "ZPO:261"),
    q("Prozessführungsbefugnis", "Macht der Kläger ein eigenes Recht geltend oder ist er zur Prozessführung über das fremde Recht befugt?"),
    q("Sonstige Sachurteilsvoraussetzungen", "Bestehen Rechtsschutzbedürfnis und erforderliche besondere Voraussetzungen, ohne anderweitige Rechtshängigkeit, entgegenstehende Rechtskraft oder andere durchgreifende Prozesshindernisse?", "ZPO:322"));
  zpo("253", "Schlüssigkeit und Erheblichkeit bei einer Leistungsklage", "Der Klägervortrag könnte den Leistungsantrag tragen, während der Gegenvortrag dem Anspruch entgegenstehen könnte.", "Es besteht bei den bejahten Voraussetzungen entscheidungserheblicher Tatsachenstreit. Die bezeichneten Tatsachen sind nach Beweislast und Beweisangeboten zu behandeln.",
    q("Anspruchsgrundlage", "Ist klar, wer von wem welche Leistung aus welcher materiellen Anspruchsgrundlage verlangt?"),
    q("Schlüssigkeit", "Erfüllen die konkreten Tatsachen des Klägers, als wahr unterstellt, alle erforderlichen Merkmale für den beantragten Anspruch in diesem Umfang?"),
    either("Erheblicher Gegenvortrag",
      q("Bestreiten", "Wird eine entscheidungserhebliche Tatsache wirksam bestritten, deren Fehlen das Ergebnis ändern würde?", "ZPO:138"),
      q("Gegenrecht", "Tragen die vom Gegner behaupteten Tatsachen bei Wahrunterstellung eine rechtshindernde oder rechtsvernichtende Einwendung oder eine wirksam erhobene Einrede?")),
    q("Offener Tatsachenstreit", "Bleibt nach Replik und weiteren Erklärungen ein entscheidungserheblicher tatsächlicher Streit, der sich nicht bereits aus unstreitigem oder offenkundigem Stoff erledigt?", "ZPO:286"));
  zpo("256", "Feststellungsklage", "Die begehrte Feststellung könnte nach § 256 Abs. 1 ZPO zulässig sein.", "Die besonderen Zulässigkeitsvoraussetzungen der Feststellungsklage liegen vor.",
    either("Feststellungsfähiger Gegenstand",
      q("Rechtsverhältnis", "Geht es um Bestehen oder Nichtbestehen eines hinreichend konkreten Rechtsverhältnisses?"),
      q("Urkunde", "Bezieht sich der Antrag auf die Anerkennung einer Urkunde oder die Feststellung ihrer Unechtheit?")),
    q("Gegenwärtiges Interesse", "Besteht ein rechtliches Interesse an alsbaldiger Feststellung, das sich aus der konkreten Ungewissheit und dem Nutzen des Urteils ergibt?"),
    q("Rechtsschutzform", "Besteht das Interesse auch bei Berücksichtigung einer möglichen, zumutbaren und umfassenderen Leistungsklage?"));
  zpo("260", "Objektive Klagehäufung", "Mehrere Klageansprüche könnten in einer Klage geltend gemacht werden.", "Die Ansprüche können nach § 260 ZPO in einer Klage verbunden werden.",
    q("Parteienidentität", "Richtet derselbe Kläger die mehreren Ansprüche gegen denselben Beklagten?"),
    q("Gemeinsames Gericht", "Ist das Prozessgericht für sämtliche Ansprüche zuständig?"),
    q("Prozessart", "Ist für alle Ansprüche dieselbe Prozessart zulässig?"));
  zpo("261", "Rechtshängigkeit durch Zustellung", "Der Streitgegenstand könnte durch Klageerhebung rechtshängig geworden sein.", "Der bezeichnete Streitgegenstand ist rechtshängig. Eine weitere Klage über dieselbe Sache ist währenddessen unzulässig.",
    q("Bestimmter Streitgegenstand", "Sind Parteien, Klageantrag und der ihm zugrunde liegende Lebenssachverhalt bestimmt?", "ZPO:253"),
    q("Zustellung", "Ist die Klageschrift dem Beklagten wirksam zugestellt, gegebenenfalls unter Heilung eines Zustellungsmangels?", "ZPO:189"));
  zpo("263", "Änderung der Klage", "Die Änderung einer rechtshängigen Klage könnte zulässig sein.", "Die Klageänderung ist nach den geprüften Voraussetzungen zulässig.",
    q("Klageänderung", "Wird ein rechtshängiger Streitgegenstand geändert oder ergänzt, ohne dass lediglich eine nach § 264 privilegierte Anpassung vorliegt?", "ZPO:264"),
    either("Zulassungsgrund",
      q("Einwilligung", "Hat der Gegner ausdrücklich oder nach § 267 durch rügelose Verhandlung eingewilligt?", "ZPO:267"),
      q("Sachdienlichkeit", "Kann der bisherige Prozessstoff verwertet und der Streit dadurch ohne vermeidbaren Folgeprozess sachgerecht erledigt werden?")));
  zpo("286", "Beweiswürdigung über eine streitige Tatsache", "Das Gericht könnte die streitige Tatsache nach § 286 Abs. 1 ZPO als bewiesen ansehen.", "Die geprüfte Tatsache kann bei der gerichtlichen Entscheidung als bewiesen zugrunde gelegt werden.",
    q("Beweisthema", "Ist die beweisbedürftige Tatsache entscheidungserheblich, wirksam bestritten und dem richtigen Beweismaß unterstellt?", "ZPO:138"),
    q("Verwertbarer Prozessstoff", "Sind die maßgeblichen Beweise ordnungsgemäß erhoben und können die Parteien zu den relevanten Erkenntnissen Stellung nehmen?"),
    q("Überzeugungsbildung", "Trägt die Würdigung des gesamten Verhandlungsinhalts und der Beweise die persönliche Überzeugung von der Wahrheit der Behauptung unter Beachtung bindender Beweisregeln?"));
  zpo("287", "Schadensschätzung", "Das Gericht könnte die Schadenshöhe nach § 287 Abs. 1 ZPO schätzen.", "Die bezifferte Schadenshöhe kann auf Grundlage der bezeichneten Anknüpfungstatsachen geschätzt werden.",
    q("Haftungsgrund", "Ist der haftungsbegründende Tatbestand nach dem für ihn geltenden Maßstab festgestellt?", "ZPO:286"),
    q("Schätzbarer Schaden", "Geht es um den aus dem Haftungsereignis entstandenen Schaden oder seine Höhe?"),
    q("Tatsachengrundlage", "Liegen hinreichend greifbare tatsächliche Anhaltspunkte für eine nachvollziehbare Schätzung nach Würdigung aller Umstände vor?"));
  zpo("294", "Glaubhaftmachung", "Eine gesetzlich nur glaubhaft zu machende Tatsache könnte hinreichend belegt sein.", "Die Tatsache ist für die konkrete Verfahrensentscheidung glaubhaft gemacht.",
    q("Zulässiger Maßstab", "Genügt in der konkreten Verfahrenssituation Glaubhaftmachung?"),
    q("Präsente Mittel", "Sind die eingesetzten Beweismittel sofort verfügbar oder liegt eine verwertbare Versicherung an Eides statt vor?"),
    q("Überwiegende Wahrscheinlichkeit", "Überwiegt nach Gesamtwürdigung die Wahrscheinlichkeit für die behauptete Tatsache?"));
  zpo("307", "Anerkenntnisurteil", "Die Partei könnte ihrem prozessualen Anerkenntnis entsprechend zu verurteilen sein.", "Im anerkannten Umfang ist ein Anerkenntnisurteil zu erlassen.",
    q("Zulässige Klage", "Sind die erforderlichen Prozessvoraussetzungen des anerkannten Begehrens erfüllt?", "ZPO:253"),
    q("Wirksames Anerkenntnis", "Hat die befugte Partei oder ihr Vertreter den gegen sie erhobenen, disponiblen prozessualen Anspruch wirksam ganz oder teilweise anerkannt?"),
    q("Umfang", "Deckt sich die vorgesehene Entscheidung mit Antrag und Reichweite des Anerkenntnisses?"));
  zpo("322", "Materielle Rechtskraft", "Der neuen Entscheidung könnte die Rechtskraft eines früheren Urteils entgegenstehen.", "Die Rechtskraft des früheren Urteils bindet hinsichtlich des festgestellten Streitgegenstands.",
    q("Rechtskräftige Entscheidung", "Ist ein rechtskraftfähiges Urteil formell rechtskräftig?"),
    q("Objektive Reichweite", "Betrifft das neue Verfahren denselben bereits entschiedenen Anspruch nach Antrag und Lebenssachverhalt oder ist der früher rechtskräftig entschiedene Anspruch im neuen Verfahren vorgreiflich?"),
    q("Subjektiver und zeitlicher Umfang", "Werden die betroffenen Personen von der Bindung erfasst und liegt der Streit innerhalb ihrer zeitlichen Grenzen?", "ZPO:325"));
  zpo("330", "Versäumnisurteil gegen den Kläger", "Auf Antrag des Beklagten könnte die Klage durch Versäumnisurteil abzuweisen sein.", "Die Klage ist auf den geprüften Antrag durch Versäumnisurteil abzuweisen.",
    q("Säumnis des Klägers", "Ist der ordnungsgemäß geladene Kläger im Termin zur mündlichen Verhandlung nicht erschienen oder hat er nicht verhandelt?", "ZPO:333"),
    q("Prozesslage", "Ist die Klage zulässig und beantragt der verhandelnde Beklagte die Entscheidung durch Versäumnisurteil?"),
    q("Hinderungsgründe", "Sind Ausschlusstatbestände sowie Gründe für Vertagung oder Zurückweisung des Antrags geprüft?", "ZPO:335"));
  zpo("331", "Versäumnisurteil gegen den Beklagten", "Der Kläger könnte gegen den säumigen Beklagten ein stattgebendes Versäumnisurteil erhalten.", "Soweit die als zugestanden zu behandelnden Tatsachen den Antrag tragen, ist nach dem Antrag zu erkennen.",
    q("Antrag und zulässige Klage", "Hat der Kläger bei zulässiger Klage ein Versäumnisurteil beantragt?", "ZPO:253"),
    either("Säumnis",
      q("Mündlicher Termin", "Ist der ordnungsgemäß geladene Beklagte im Termin ausgeblieben oder hat er nicht verhandelt?", "ZPO:333"),
      q("Schriftliches Vorverfahren", "Fehlt nach ordnungsgemäßer Aufforderung und Belehrung die rechtzeitige Verteidigungsanzeige und durfte bei der Entscheidung noch nach Absatz 3 verfahren werden?", "ZPO:276")),
    q("Keine Entscheidungssperre", "Stehen §§ 335, 337 ZPO oder sonstige Verfahrenshindernisse einem Versäumnisurteil nicht entgegen?", "ZPO:335"),
    q("Schlüssigkeit", "Trägt das nach § 331 zu berücksichtigende tatsächliche Vorbringen bei unterstellter Wahrheit den geltend gemachten Anspruch in beantragtem Umfang?"));
  zpo("338", "Einspruch gegen ein Versäumnisurteil", "Der Einspruch der säumigen Partei gegen das Versäumnisurteil könnte zulässig sein.", "Der Rechtsstreit wird im Umfang des zulässigen Einspruchs in die Lage vor Eintritt der Säumnis zurückversetzt.",
    q("Statthaftigkeit", "Wendet sich die durch ein echtes, mit Einspruch angreifbares Versäumnisurteil beschwerte Partei gegen dieses Urteil?"),
    q("Frist", "Ist die gesetzliche Einspruchsfrist ab wirksamer Zustellung oder eine einschlägige besondere Frist eingehalten, gegebenenfalls mit Wiedereinsetzung?", "ZPO:339"),
    q("Form und Gericht", "Ist die Einspruchsschrift mit Bezeichnung des Urteils und Erklärung des Einspruchs formwirksam beim Prozessgericht eingegangen?", "ZPO:340"));
  zpo("511", "Zulässigkeit der Berufung", "Die Berufung gegen das erstinstanzliche Endurteil könnte zulässig sein.", "Die Berufung ist nach den geprüften Zulässigkeitsvoraussetzungen eröffnet und ordnungsgemäß eingelegt und begründet.",
    q("Urteil und Beschwer", "Ist die beschwerte Partei durch ein berufungsfähiges erstinstanzliches Endurteil eines Amts- oder Landgerichts betroffen und steht keine Sonderregel entgegen?"),
    either("Wert oder Zulassung",
      q("Beschwerdewert", "Übersteigt der Wert des Beschwerdegegenstands die für diesen Fall geltende Wertgrenze nach Absatz 2 Nr. 1, unter Beachtung des Übergangsrechts?"),
      q("Zulassung", "Hat das Erstgericht die Berufung im Urteil zugelassen?")),
    q("Einlegung", "Ist die Berufung innerhalb der Frist formgerecht durch postulationsfähige Vertretung beim Berufungsgericht eingelegt?", "ZPO:519"),
    q("Begründung", "Ist die Berufung rechtzeitig mit den erforderlichen konkreten Angriffen begründet?", "ZPO:520"));
  zpo("517", "Wahrung der Berufungsfrist", "Die Berufung könnte innerhalb der einmonatigen Notfrist eingelegt worden sein.", "Die Berufungsfrist ist nach den erfassten Daten gewahrt.",
    q("Fristbeginn", "Sind der Zeitpunkt der Zustellung des vollständig abgefassten Urteils und der späteste Beginn fünf Monate nach Verkündung richtig bestimmt?"),
    q("Fristende", "Ist der Ablauf der Monatsfrist mit den Regeln über Wochenenden und allgemeine Feiertage am Gerichtsort berechnet?", "ZPO:222"),
    q("Eingang", "Ist die formgerechte Berufungsschrift bis dahin beim Berufungsgericht eingegangen?", "ZPO:519"));
  zpo("543", "Zulassung der Revision", "Ein gesetzlicher Grund für die Zulassung der Revision könnte vorliegen.", "Der festgestellte Zulassungsgrund trägt die Zulassung der Revision.",
    q("Revisionsfähige Entscheidung", "Betrifft das Verfahren ein Endurteil der Berufungsinstanz, für das die Revision gesetzlich eröffnet sein kann?", "ZPO:542"),
    either("Zulassungsgrund",
      q("Grundsätzliche Bedeutung", "Wirft der Fall eine entscheidungserhebliche, klärungsfähige und klärungsbedürftige Rechtsfrage allgemeiner Bedeutung auf?"),
      q("Rechtsfortbildung", "Erfordert die Fortbildung des Rechts eine Entscheidung des Revisionsgerichts?"),
      q("Einheitliche Rechtsprechung", "Ist eine Entscheidung zur Sicherung einer einheitlichen Rechtsprechung erforderlich?")));
  zpo("567", "Sofortige Beschwerde gegen einen Beschluss", "Die sofortige Beschwerde könnte als Rechtsbehelf zulässig sein.", "Die sofortige Beschwerde ist nach den geprüften Voraussetzungen zulässig.",
    q("Entscheidung", "Betrifft die Beschwerde eine nach § 567 oder einer besonderen Verweisung beschwerdefähige Entscheidung?"),
    either("Eröffnungsgrund",
      q("Gesetzliche Bestimmung", "Sieht das Gesetz für die Entscheidung ausdrücklich sofortige Beschwerde vor?"),
      q("Zurückgewiesenes Verfahrensgesuch", "Ist ein das Verfahren betreffendes Gesuch durch eine eine mündliche Verhandlung nicht erfordernde Entscheidung erster Instanz zurückgewiesen worden?")),
    q("Beschwer und Wert", "Ist der Beschwerdeführer beschwert und bei Kostenentscheidungen die besondere Wertvoraussetzung erfüllt?"),
    q("Form und Frist", "Ist der Rechtsbehelf form- und fristgerecht bei einem gesetzlich zuständigen Gericht eingegangen?", "ZPO:569"));
  zpo("688", "Zugang zum Mahnverfahren", "Der Gläubiger könnte seinen Zahlungsanspruch im gerichtlichen Mahnverfahren verfolgen.", "Der bezeichnete Anspruch kann in der geprüften Verfahrensart geltend gemacht werden.",
    q("Bestimmte Geldsumme", "Wird die Zahlung einer bestimmten Geldsumme in Euro verlangt?"),
    q("Kein Ausschluss", "Greift keiner der Ausschlüsse des Absatzes 2, insbesondere wegen ausstehender Gegenleistung, öffentlicher Zustellung oder bestimmter Verbraucherkredite?"),
    q("Auslandszustellung", "Ist die Zustellung im Inland möglich oder eine erforderliche Auslandszustellung nach Absatz 3 zulässig?"));
  zpo("694", "Widerspruch im Mahnverfahren", "Ein wirksamer Widerspruch könnte den Erlass des Vollstreckungsbescheids im angegriffenen Umfang hindern.", "Der Widerspruch hindert in seinem Umfang den Erlass des Vollstreckungsbescheids. Das weitere Verfahren richtet sich nach § 696 ZPO.",
    q("Mahnbescheid", "Richtet sich der Widerspruch des Antragsgegners gegen einen erlassenen Mahnbescheid?"),
    q("Erklärung und Umfang", "Ist der formgerechte Widerspruch mit erkennbarem Umfang beim Gericht eingegangen, das den Mahnbescheid erlassen hat?"),
    q("Zeitpunkt", "War bei Eingang noch kein Vollstreckungsbescheid verfügt? Ein späterer Widerspruch wird nach Absatz 2 als Einspruch behandelt."));
  zpo("699", "Erlass des Vollstreckungsbescheids", "Auf Antrag könnte ein Vollstreckungsbescheid auf Grundlage des Mahnbescheids erlassen werden.", "Das Gericht kann im zulässigen Umfang den Vollstreckungsbescheid erlassen.",
    q("Mahnbescheid", "Ist ein wirksamer Mahnbescheid zugestellt und seine Wirkung noch nicht nach § 701 entfallen?", "ZPO:701"),
    q("Widerspruch", "Fehlt für den beantragten Betrag ein rechtzeitig vor Verfügung des Vollstreckungsbescheids erhobener Widerspruch?", "ZPO:694"),
    q("Antrag", "Ist nach Ablauf der Widerspruchsfrist ein ordnungsgemäßer Antrag einschließlich der Erklärung über Teilzahlungen gestellt?"));
  zpo("700", "Einspruch gegen den Vollstreckungsbescheid", "Der Antragsgegner könnte gegen den Vollstreckungsbescheid zulässig Einspruch eingelegt haben.", "Der Einspruch eröffnet im angegriffenen Umfang das streitige Verfahren.",
    q("Einspruchsziel", "Wendet sich der belastete Schuldner gegen einen erlassenen Vollstreckungsbescheid?"),
    q("Frist und Form", "Ist der Einspruch nach den für das Versäumnisurteil geltenden Regeln rechtzeitig und formwirksam beim zuständigen Gericht eingegangen?", "ZPO:338"));
  const judgment = q("Vollstreckbarer Titel", "Liegt ein vollstreckbarer, inhaltlich hinreichend bestimmter Titel vor?", "ZPO:704");
  const execution = q("Allgemeine Voraussetzungen", "Sind Titel, erforderliche Klausel und Zustellungen sowie besondere Vollstreckungsbedingungen erfüllt?", "ZPO:750");
  zpo("704", "Vollstreckbarer Urteilstitel", "Das Endurteil könnte einen vollstreckbaren Titel darstellen.", "Der bestimmte Urteilsausspruch ist nach § 704 ZPO als Vollstreckungstitel geeignet.",
    q("Vollstreckungsfähiger Ausspruch", "Enthält das Endurteil einen hinreichend bestimmten und der Vollstreckung zugänglichen Leistungsausspruch?"),
    either("Vollstreckbarkeit",
      q("Rechtskraft", "Ist das Urteil rechtskräftig?"),
      q("Vorläufige Vollstreckbarkeit", "Wurde das Urteil für vorläufig vollstreckbar erklärt? Eine erforderliche Sicherheit ist beim Vollstreckungsbeginn gesondert zu behandeln.")));
  zpo("750", "Beginn der Zwangsvollstreckung", "Die Zwangsvollstreckung aus dem Urteil könnte begonnen werden.", "Die geprüften Voraussetzungen für den Beginn der beantragten Vollstreckung liegen vor.",
    judgment, q("Klausel", "Liegt die erforderliche vollstreckbare Ausfertigung vor oder greift eine gesetzliche Ausnahme?", "ZPO:724"),
    q("Parteibezeichnung und Zustellung", "Sind Gläubiger und Schuldner im Urteil oder in der beigefügten Klausel bezeichnet und alle nach § 750 vorzulegenden Dokumente vor oder zugleich mit Vollstreckungsbeginn wirksam zugestellt?"),
    q("Besondere Voraussetzungen", "Sind die für den Titel erforderlichen weiteren Voraussetzungen wie Sicherheitsleistung oder Gegenleistung erfüllt und fehlt eine vollstreckungshindernde Anordnung?", "ZPO:751"));
  zpo("765a", "Vollstreckungsschutz wegen besonderer Härte", "Der Schuldner könnte eine Schutzanordnung nach § 765a ZPO erreichen.", "Das Vollstreckungsgericht kann eine nach Umfang und Dauer angemessene Schutzanordnung treffen.",
    q("Zulässiger Antrag", "Hat der betroffene Schuldner beim Vollstreckungsgericht Schutz gegen eine konkrete Maßnahme beantragt und bei Räumung die besondere Frist oder eine Ausnahme beachtet?"),
    q("Außergewöhnliche Umstände", "Welche konkreten besonderen Umstände machen die Vollstreckung zu einer mit den guten Sitten unvereinbaren Härte?"),
    q("Interessenabwägung", "Rechtfertigt die Abwägung mit dem Vollstreckungsinteresse des Gläubigers und möglichen milderen Maßnahmen den begehrten Schutz?"));
  zpo("766", "Vollstreckungserinnerung", "Die Erinnerung gegen eine Vollstreckungsmaßnahme könnte zulässig und begründet sein.", "Das Vollstreckungsgericht kann dem begründeten Erinnerungsbegehren im festgestellten Umfang abhelfen.",
    q("Verfahrensrüge", "Betrifft der Angriff Art und Weise der Vollstreckung, das dabei zu beobachtende Verfahren, eine Weigerung oder den Kostenansatz des Gerichtsvollziehers nach Absatz 2?"),
    q("Befugnis und Rechtsschutzbedarf", "Ist der Erinnerungsführer in eigenen geschützten Rechten betroffen und kann das zuständige Vollstreckungsgericht noch effektive Abhilfe gewähren?"),
    q("Verfahrensverstoß", "Verletzt die konkrete Maßnahme eine einschlägige Verfahrensvorschrift oder ist die beanstandete Weigerung rechtswidrig?"));
  zpo("767", "Vollstreckungsabwehrklage", "Der Schuldner könnte die Vollstreckung aus dem angegebenen Titel durch Vollstreckungsabwehrklage für unzulässig erklären lassen.", "Die Zwangsvollstreckung ist in dem Umfang für unzulässig zu erklären, in dem der materielle Einwand durchgreift.",
    q("Klageart und Parteien", "Erhebt der Titelschuldner gegen den Titelgläubiger einen Einwand gegen den titulierten Anspruch selbst?"),
    q("Zuständigkeit und Rechtsschutzbedarf", "Ist die Klage beim zuständigen Gericht erhoben und besteht ein Rechtsschutzbedürfnis hinsichtlich des vollstreckbaren Titels?"),
    q("Materielles Gegenrecht", "Trägt der Schuldner Tatsachen vor, die den titulierten Anspruch etwa durch Erfüllung, Aufrechnung oder wirksame Einrede im behaupteten Umfang beseitigen oder hemmen?"),
    q("Präklusion", "Kann der Einwand nach den für den jeweiligen Titel geltenden zeitlichen und verfahrensrechtlichen Grenzen, einschließlich der Absätze 2 und 3, noch geltend gemacht werden?"));
  zpo("771", "Drittwiderspruchsklage", "Ein Dritter könnte gegen die Vollstreckung in einen bestimmten Gegenstand erfolgreich Drittwiderspruchsklage erheben.", "Die Zwangsvollstreckung in den bezeichneten Gegenstand ist im geprüften Umfang für unzulässig zu erklären.",
    q("Angriff eines Dritten", "Klagt ein außerhalb des Titels stehender Dritter gegen den Vollstreckungsgläubiger wegen einer konkreten Vollstreckung in den bezeichneten Gegenstand?"),
    q("Gericht und Rechtsschutzbedarf", "Ist das zuständige Gericht am Vollstreckungsort angerufen und besteht noch ein Rechtsschutzbedürfnis?"),
    q("Interventionsrecht", "Steht dem Dritten am Gegenstand ein die Veräußerung hinderndes Recht zu, insbesondere Eigentum?"),
    q("Durchsetzbarkeit", "Kann der Dritte das Recht gerade diesem Vollstreckungsgläubiger entgegenhalten, ohne zur Duldung verpflichtet zu sein?"));
  zpo("793", "Beschwerde im Vollstreckungsverfahren", "Gegen die bezeichnete Vollstreckungsentscheidung könnte sofortige Beschwerde statthaft sein.", "Gegen die Entscheidung ist nach den geprüften Voraussetzungen sofortige Beschwerde statthaft.",
    q("Gerichtliche Entscheidung", "Geht es um eine Entscheidung im Vollstreckungsverfahren, die ohne mündliche Verhandlung ergehen kann?"),
    q("Passender Rechtsbehelf", "Liegt eine anfechtbare Entscheidung vor, für die keine speziellere Vorschrift den Rechtsbehelf ausschließt oder anders regelt?", "ZPO:766"));
  zpo("829", "Pfändung einer Geldforderung", "Die Geldforderung des Schuldners gegen den Drittschuldner könnte wirksam gepfändet sein.", "Die Pfändung ist mit der maßgeblichen Zustellung im festgestellten Umfang bewirkt.",
    execution,
    q("Pfändbarer Gegenstand", "Ist eine bestehende oder ausreichend bestimmte künftige Geldforderung bezeichnet und nach den Pfändungsschutzvorschriften im beanspruchten Umfang pfändbar?"),
    q("Pfändungsbeschluss", "Hat das zuständige Vollstreckungsgericht einen Beschluss mit Zahlungs- und Verfügungsverbot erlassen?", "ZPO:828"),
    q("Zustellung an Drittschuldner", "Ist der Beschluss dem Drittschuldner wirksam zugestellt?"));
  zpo("887", "Ersatzvornahme", "Der Gläubiger könnte zur Ersatzvornahme auf Kosten des Schuldners zu ermächtigen sein.", "Der Gläubiger kann zur Vornahme durch einen Dritten auf Kosten des Schuldners ermächtigt werden.",
    execution,
    q("Vertretbare Handlung", "Kann ein Dritter die titulierte Handlung mit demselben Leistungserfolg vornehmen und greift die Ausnahme des Absatzes 3 nicht?"),
    q("Nichterfüllung und Antrag", "Hat der Schuldner die Handlung nicht erbracht und beantragt der Gläubiger die Ermächtigung beim Prozessgericht des ersten Rechtszugs?"));
  zpo("888", "Erzwingung einer unvertretbaren Handlung", "Das Gericht könnte den Schuldner durch Zwangsmittel zur Vornahme der titulierten Handlung anhalten.", "Die Voraussetzungen für den Einsatz eines zulässigen Zwangsmittels sind erfüllt.",
    execution,
    q("Unvertretbare Handlung", "Kann die noch ausstehende Handlung ausschließlich durch den Willen des Schuldners bewirkt werden?"),
    q("Durchsetzbarkeit", "Ist die Handlung für den Schuldner noch möglich und greift keine gesetzliche Ausnahme, insbesondere nach Absatz 3?"),
    q("Antrag", "Hat der Gläubiger beim Prozessgericht des ersten Rechtszugs ein zulässiges Zwangsmittel beantragt?"));
  zpo("890", "Ordnungsmittel bei Unterlassung oder Duldung", "Gegen den Schuldner könnte wegen Zuwiderhandlung ein Ordnungsmittel festgesetzt werden.", "Das Gericht kann ein verhältnismäßiges Ordnungsmittel wegen der festgestellten Zuwiderhandlung festsetzen.",
    execution,
    q("Androhung", "War vor der konkreten Zuwiderhandlung das Ordnungsmittel in der gesetzlich erforderlichen Weise angedroht?"),
    q("Schuldhafter Verstoß", "Hat der Schuldner den bestimmten Inhalt der vollstreckbaren Unterlassungs- oder Duldungsverpflichtung schuldhaft verletzt?"),
    q("Antrag", "Liegt ein Antrag des Gläubigers beim Prozessgericht des ersten Rechtszugs vor?"));
  zpo("917", "Dinglicher Arrest", "Ein dinglicher Arrest könnte zur Sicherung der späteren Vollstreckung angeordnet werden.", "Der Antrag trägt den begehrten dinglichen Arrest, soweit die geprüfte Sicherung erforderlich ist.",
    q("Arrestanspruch", "Besteht ein Geldanspruch oder ein in Geld übergehender Anspruch mit gegenwärtigem Vermögenswert?", "ZPO:916"),
    q("Arrestgrund", "Droht ohne Sicherung die Vereitelung oder wesentliche Erschwerung der künftigen Vollstreckung oder greift eine besondere Regel des Absatzes 2?"),
    q("Gesuch und Glaubhaftmachung", "Sind Anspruch, Betrag und Grund im zuständigen Gericht ordnungsgemäß geltend und glaubhaft gemacht, vorbehaltlich einer zulässigen Sicherheitsleistung?", "ZPO:920"));
  zpo("935", "Sicherungsverfügung", "Eine einstweilige Verfügung könnte zur Sicherung eines konkreten Rechts geboten sein.", "Die Voraussetzungen einer Sicherungsverfügung sind im bezeichneten Umfang dargelegt.",
    q("Verfügungsanspruch", "Steht dem Antragsteller das zu sichernde, für diese Verfahrensart geeignete materielle Recht zu?"),
    q("Verfügungsgrund", "Ist zu besorgen, dass eine Zustandsänderung die Verwirklichung des Rechts vereitelt oder wesentlich erschwert?"),
    q("Antrag und Mittel", "Sind Anspruch und Grund vor dem zuständigen Gericht im erforderlichen Maß glaubhaft gemacht und ist die erbetene Anordnung zur vorläufigen Sicherung geeignet und verhältnismäßig?", "ZPO:920"));
  zpo("940", "Regelungsverfügung", "Eine einstweilige Regelung des streitigen Rechtsverhältnisses könnte erforderlich sein.", "Der Sachverhalt trägt eine vorläufige Regelung im festgestellten Umfang.",
    q("Streitiges Rechtsverhältnis", "Besteht ein streitiges Rechtsverhältnis und ein materieller Anspruch, zu dessen vorläufigem Schutz die Regelung dient?"),
    q("Regelungsbedürfnis", "Ist eine vorläufige Regelung zur Abwendung wesentlicher Nachteile, zur Verhinderung drohender Gewalt oder aus anderen gewichtigen Gründen notwendig?"),
    q("Antrag und Abwägung", "Sind die Voraussetzungen glaubhaft gemacht und trägt die Abwägung die begehrte Maßnahme, bei Vorwegnahme der Hauptsache auch deren besondere Erforderlichkeit?", "ZPO:920"));
  store.ZPO = civil;
  const restructuring = {};
  const sta = register(restructuring);
  sta("1", "Gegenmaßnahmen bei erkannter Bestandsgefährdung", "Die Geschäftsleitung könnte zu Gegenmaßnahmen und zur Unterrichtung der zuständigen Organe verpflichtet sein.", "Die Geschäftsleitung muss geeignete Gegenmaßnahmen ergreifen, dem Überwachungsorgan unverzüglich berichten und erforderlichenfalls auf die Befassung anderer Organe hinwirken.",
    q("Erfasste Geschäftsleitung", "Handelt die Person als Geschäftsleiter einer juristischen Person oder einer nach Absatz 2 gleichgestellten Gesellschaft?"),
    q("Erkannte Entwicklung", "Welche im Rahmen der fortlaufenden Überwachung erkannte Entwicklung kann den Fortbestand des konkreten Unternehmens gefährden?"));
  sta("2", "Einbeziehung einer Forderung in den Plan", "Die Forderung könnte als Restrukturierungsforderung nach § 2 Abs. 1 Nr. 1 StaRUG im Plan gestaltbar sein.", "Die bezeichnete Forderung ist dem Grunde nach einer Plangestaltung zugänglich.",
    q("Restrukturierungsfähiger Schuldner", "Richtet sich die Forderung gegen einen restrukturierungsfähigen Schuldner?", "StaRUG:30"),
    q("Forderungsgrund und Stichtag", "Ist die Forderung am einschlägigen Zeitpunkt nach Absatz 5 bereits begründet, bei gegenseitigen Verträgen unter Beachtung von § 3?", "StaRUG:3"),
    q("Gestaltbare Kategorie", "Fällt die Forderung außerhalb der Ausnahmen nach § 4 und sonstiger gesetzlicher Gestaltungssperren?", "StaRUG:4"));
  sta("4", "Ausnahme von der Plangestaltung", "Das Recht könnte nach § 4 StaRUG einer Gestaltung durch den Restrukturierungsplan entzogen sein.", "Die bezeichnete Rechtsposition ist einer Plangestaltung nach § 4 StaRUG unzugänglich.",
    either("Gesetzlicher Ausschluss",
      q("Arbeitsverhältnis", "Handelt es sich um eine Arbeitnehmerforderung aus oder im Zusammenhang mit dem Arbeitsverhältnis einschließlich betrieblicher Altersversorgung?"),
      q("Vorsätzliche unerlaubte Handlung", "Beruht die Forderung auf einer vorsätzlich begangenen unerlaubten Handlung?"),
      q("Sanktion", "Gehört die Forderung zu den Sanktionen und Nebenfolgen des § 39 Abs. 1 Nr. 3 InsO?", "InsO:39"),
      q("Private Rechtsposition", "Handelt es sich bei einem Schuldner, der eine natürliche Person ist, um eine Forderung oder Absonderungsanwartschaft ohne Zusammenhang mit dessen unternehmerischer Tätigkeit?")));
  sta("8", "Auswahl der Planbetroffenen", "Die Auswahl der in den Plan einbezogenen Gläubiger könnte sachgerecht sein.", "Die Auswahl ist nach den geprüften Kriterien sachgerecht und im darstellenden Teil erläutert.",
    q("Auswahl nachvollziehbar", "Sind die Auswahlkriterien im darstellenden Teil des Plans angegeben und konkret erläutert?", "StaRUG:6"),
    either("Sachlicher Grund",
      q("Vollständige Befriedigung", "Würden die nicht einbezogenen Forderungen voraussichtlich auch im Insolvenzverfahren vollständig erfüllt?"),
      q("Krisenspezifische Differenzierung", "Ist die Abgrenzung nach den finanziellen Schwierigkeiten und Umständen angemessen, etwa wegen der Konzentration auf Finanzverbindlichkeiten oder der Schonung von Kleingläubigern?"),
      q("Sämtliche gestaltbaren Forderungen", "Sind mit Ausnahme der gemäß § 4 geschützten Forderungen sämtliche Forderungen einbezogen?", "StaRUG:4")));
  sta("25", "Planannahme in allen Gruppen", "Der Restrukturierungsplan könnte die erforderlichen Mehrheiten in jeder Gruppe erreicht haben.", "Der Plan hat in sämtlichen Gruppen die nach § 25 erforderliche Mehrheit erreicht.",
    q("Gruppen und Stimmrechte", "Sind die Gruppen und die Stimmrechte je Gruppe zutreffend bestimmt, bei gemeinschaftlichen Rechten unter Beachtung des Absatzes 2?", "StaRUG:24"),
    q("Abstimmungsauswertung", "Entfallen in jeder Gruppe mindestens drei Viertel sämtlicher Stimmrechte dieser Gruppe auf die zustimmenden Gruppenmitglieder?"));
  sta("26", "Ersetzung fehlender Gruppenzustimmung", "Die Zustimmung einer ablehnenden Gruppe könnte nach § 26 StaRUG als erteilt gelten.", "Die Zustimmung der bezeichneten Gruppe gilt aufgrund der geprüften gruppenübergreifenden Entscheidung als erteilt.",
    q("Verfehlte Gruppenmehrheit", "Ist die Mehrheit nach § 25 in der konkret bezeichneten Gruppe verfehlt?", "StaRUG:25"),
    q("Vergleich ohne Plan", "Stehen die Mitglieder der Gruppe mit Plan voraussichtlich mindestens so gut wie ohne Plan?", "StaRUG:6"),
    q("Beteiligung am Planwert", "Ist die Gruppe nach §§ 27 und 28 angemessen am Planwert beteiligt und bei Betroffenheit von Sicherungsrechten nach Absatz 2 angemessen entschädigt?", "StaRUG:27"),
    q("Andere Gruppen", "Hat die Mehrheit der abstimmenden Gruppen mit der je erforderlichen Mehrheit zugestimmt, bei zwei Gruppen die andere Gruppe? Gehört mindestens eine zustimmende Gruppe weder den Anteilsinhabern noch den nachrangigen Restrukturierungsgläubigern an?"));
  sta("29", "Einsatz eines gerichtlichen Restrukturierungsinstruments", "Das gewählte Instrument könnte zur nachhaltigen Beseitigung drohender Zahlungsunfähigkeit in Betracht kommen.", "Das bezeichnete Instrument kommt nach § 29 StaRUG in Betracht. Seine besonderen Antrags- und Entscheidungsvoraussetzungen sind gesondert zu prüfen.",
    q("Drohende Zahlungsunfähigkeit", "Droht dem Schuldner Zahlungsunfähigkeit nach § 18 Abs. 2 InsO?", "InsO:18"),
    q("Ziel", "Dient der Einsatz des Instruments der nachhaltigen Beseitigung gerade dieser drohenden Zahlungsunfähigkeit?"),
    q("Instrument", "Ist das Ziel einer der vier Verfahrenshilfen zugeordnet, also gerichtliche Planabstimmung, Vorprüfung, Stabilisierung oder Planbestätigung?"));
  sta("30", "Restrukturierungsfähigkeit", "Der Schuldner könnte persönlich Zugang zum Stabilisierungs- und Restrukturierungsrahmen haben.", "Der Schuldner ist nach den geprüften personenbezogenen Voraussetzungen restrukturierungsfähig.",
    q("Insolvenzfähigkeit", "Ist der Schuldner insolvenzfähig?", "InsO:11"),
    q("Bei natürlichen Personen", "Handelt es sich um eine Organisation oder ist der Schuldner als natürliche Person im relevanten Umfang unternehmerisch tätig?"),
    q("Finanzbranche", "Fällt der Schuldner außerhalb der nach Absatz 2 ausgenommenen Unternehmen der Finanzbranche?"));
  sta("31", "Anzeige eines Restrukturierungsvorhabens", "Die Inanspruchnahme der gerichtlichen Instrumente könnte auf eine wirksame Anzeige des Vorhabens gestützt werden.", "Eine wirksame Anzeige liegt vor. Die Restrukturierungssache ist rechtshängig.",
    q("Zuständiges Gericht", "Hat der Schuldner das konkrete Vorhaben beim zuständigen Restrukturierungsgericht angezeigt?"),
    q("Plan oder Konzept", "Ist ein Planentwurf beigefügt oder, wenn er noch nicht ausgearbeitet und ausgehandelt werden konnte, ein Konzept mit Krisenanalyse, Ziel und Maßnahmen?"),
    q("Weitere Darstellungen", "Sind Verhandlungsstand, Vorkehrungen zur Pflichterfüllung, Betroffenheit geschützter Gruppen, erwarteter Gruppenwiderstand und frühere Restrukturierungssachen nach Absatz 2 angegeben?"),
    q("Fortdauer", "Wirkt die Anzeige noch unter Beachtung der Beendigungsgründe und der Fristen des Absatzes 4?"));
  sta("49", "Vollstreckungs- oder Verwertungssperre", "Das Restrukturierungsgericht könnte die beantragte Stabilisierungsanordnung erlassen.", "Die Voraussetzungen der bezeichneten Sperre liegen im beantragten, erforderlichen Umfang vor.",
    q("Antrag und Planung", "Hat der Schuldner bei wirksamer Anzeige einen nach Adressaten, Inhalt und Dauer bestimmten Antrag mit Restrukturierungsplanung und Erklärungen eingereicht?", "StaRUG:50"),
    either("Erfasste Sperre",
      q("Vollstreckungssperre", "Sollen konkrete Vollstreckungsmaßnahmen gegen den Schuldner untersagt oder einstweilen eingestellt werden?"),
      q("Verwertungssperre", "Geht es um ein erfasstes Ab- oder Aussonderungsrecht an beweglichem Vermögen, bei begehrtem Einsatz zur Fortführung auch um einen Gegenstand von erheblicher Bedeutung?"),
      q("Gruppeninterne Drittsicherheit", "Betrifft die beantragte Sperre die Durchsetzung eines nach § 2 Abs. 4 erfassten Sicherungsrechts?", "StaRUG:2")),
    q("Erforderlichkeit und Reichweite", "Ist die Sperre zur Wahrung der Aussichten auf das Restrukturierungsziel erforderlich und werden die Ausnahmen des § 4 berücksichtigt?", "StaRUG:4"),
    q("Anordnungsvoraussetzungen", "Erfüllt die Planung die Voraussetzungen des § 51, einschließlich der Sonderprüfung bei Rückständen, früheren Sperren und Offenlegungsverstößen?", "StaRUG:51"));
  store.StaRUG = restructuring;
})();
