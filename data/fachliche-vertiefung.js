// Fachpfade nach Gesetzeswortlaut. Eine bestehende Verfahrenslage ist eine Prämisse,
// eine rechtliche Alternative eine Auswahl. Die Auswahl allein bestätigt keine Tatsache.
(() => {
  "use strict";
  const groups = {};
  function add(menu, category, law, id, title, basis, obersatz, conclusion, checks) {
    const path = { title, obersatz, conclusion, checks, ergaenzung: true };
    const book = ((window.KLICK_PFADE ||= {})[law] ||= {});
    (book[id] ||= []).push(path);
    if (!groups[category]) {
      groups[category] = { label: category, items: [] };
      (window[menu] ||= []).push(groups[category]);
    }
    groups[category].items.push({ law, id, label: title, path: title, basis, claim: false });
    return path;
  }
  const fact = (label, question, ref, rechtsprechung) => ({
    label, question, ref, ...(rechtsprechung ? { rechtsprechung } : {}),
  });
  const premise = (label, question, ref) => ({ ...fact(label, question, ref), premise: true });
  const any = (label, ...items) => ({ label, any: items });
  const all = (label, ...items) => ({ label, all: items });
  const choose = (label, question, ...branches) => ({ label, question, branches });
  const way = (label, ...checks) => ({ label, checks });
  const yes = (label) => ({ label, outcome: "yes" });
  const no = (label, negativeConclusion) => ({ label, outcome: "no", negativeConclusion });
  const open = (label, note) => ({ label, outcome: "unknown", note });
  const source = (gericht, datum, az, fundstelle, url, aussage) => ({ gericht, datum, az, fundstelle, url, aussage });
  const attempt = source("BGH", "09.10.2002", "5 StR 42/02", "BGHSt 48, 34, Gründe B II 3",
    "https://www.judicialis.de/Bundesgerichtshof_5-StR-42-02_Urteil_09.10.2002.html",
    "Der Versuch des Grunddelikts kann für § 227 StGB ausreichen, wenn sich bereits eine der Verletzungshandlung eigentümliche Gefahr im Tod der betroffenen Person verwirklicht.");
  const omission = source("BGH", "26.01.2017", "3 StR 479/16", "Rn. 10–11",
    "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=KORE614882017&psml=bsjrsprod.psml&doc.part=L",
    "Unterbleibt der gebotene Schutz vor der Körperverletzung durch einen Dritten, muss der Vorsatz die Umstände erfassen, die dieser Verletzungshandlung ihre besondere Gefährlichkeit geben. Für die Todesfolge genügt Fahrlässigkeit.");
  const straf = (...args) => add("GRUNDLAGEN_STRAF", "Körperverletzung mit Todesfolge · Sonderfälle", "StGB", ...args);
  const culpable = () => fact("Rechtswidrigkeit und Schuld", "Handelte die Person rechtswidrig und schuldhaft?", "StGB:20");
  const deathFault = () => fact("Todesfolge wenigstens fahrlässig verursacht",
    "War der tödliche Ausgang bei pflichtgemäßem Verhalten vermeidbar und nach den Umständen objektiv sowie für diese Person vorhersehbar?", "StGB:18");

  straf("227", "Erfolgsqualifizierter Versuch der Körperverletzung mit Todesfolge", "§§ 227, 223 Abs. 2, 18, 22, 23 StGB",
    "Die Person könnte wegen einer versuchten Körperverletzung mit Todesfolge strafbar sein, wenn bereits der Versuch des Grunddelikts den Tod verursacht hat.",
    "Die Angaben tragen eine versuchte Körperverletzung mit Todesfolge. Das Grunddelikt blieb im Versuch, die schwere Folge ist eingetreten.", [
      premise("Grunddelikt blieb unvollendet", "Blieb die beabsichtigte Körperverletzung gegenüber der betroffenen Person unvollendet?", "StGB:223"),
      fact("Tatentschluss", "Hatte die Person Vorsatz zur körperlichen Misshandlung oder Gesundheitsschädigung eines anderen Menschen?", "StGB:223"),
      fact("Unmittelbares Ansetzen", "Hat sie nach ihrer Vorstellung unmittelbar zur Verwirklichung der Körperverletzung angesetzt?", "StGB:22"),
      fact("Tod der betroffenen Person", "Ist die Person gestorben, gegen die sich der Versuch richtete?", "StGB:227"),
      fact("Ursache und spezifische Gefahr", "Hat die Versuchshandlung den Tod verursacht und hat sich im Tod gerade ihre körperverletzungstypische Gefahr verwirklicht?", "StGB:227", attempt),
      deathFault(), culpable(),
      fact("Kein strafbefreiender Rücktritt", "Scheitert ein strafbefreiender Rücktritt nach den für den konkreten Versuch geltenden Voraussetzungen des § 24 StGB?", "StGB:24"),
    ]);

  straf("227", "Unterlassen des Garanten bei Körperverletzung mit Todesfolge", "§§ 227, 223, 13, 18 StGB",
    "Eine schutzpflichtige Person könnte durch Unterlassen für eine Körperverletzung eines Dritten mit tödlichem Ausgang verantwortlich sein.",
    "Die Angaben tragen für diesen Schutzpflichtfall eine Körperverletzung mit Todesfolge durch Unterlassen (§§ 227, 13 StGB).", [
      premise("Verletzung durch einen Dritten", "Geht es um den unterbliebenen Schutz einer Person vor einer durch einen Dritten begangenen, vollendeten Körperverletzung?", "StGB:223"),
      fact("Rechtliche Einstandspflicht", "War die Person rechtlich verpflichtet, gerade die betroffene Person vor dieser Verletzung zu schützen?", "StGB:13"),
      fact("Gebotene Handlung möglich", "Hat sie eine ihr tatsächlich mögliche und zumutbare Schutzhandlung unterlassen?", "StGB:13"),
      fact("Verhinderbarkeit und Entsprechung", "Hätte rechtzeitiges Handeln die Verletzung mit an Sicherheit grenzender Wahrscheinlichkeit verhindert und entspricht das Unterlassen wertungsmäßig der Verwirklichung durch ein Tun?", "StGB:13"),
      fact("Verletzungsvorsatz", "Erkannte die schutzpflichtige Person die maßgeblichen Tatsachen ihrer Pflicht und Handlungsmöglichkeit und nahm sie gerade die Körperverletzung in Kauf, deren besondere Gefährlichkeit sie erfasste?", "StGB:15", omission),
      fact("Tod durch die spezifische Gefahr", "Ist die verletzte Person infolge gerade der Körperverletzung gestorben, die der Garant hätte verhindern müssen, und verwirklichte sich darin deren besondere Gefahr?", "StGB:227", omission),
      deathFault(), culpable(),
    ]);

  const ins = (...args) => add("GRUNDLAGEN_WIRTSCHAFT", "Eigenverwaltung · Schutzschirm und Aufhebung", "InsO", ...args);
  ins("270d", "Schutzschirm zur Vorbereitung eines Insolvenzplans", "§§ 270a, 270b, 270d InsO",
    "Das Insolvenzgericht könnte dem Schuldner im Eigenverwaltungsverfahren eine Frist für die Vorlage seines Insolvenzplans bestimmen.",
    "Das Insolvenzgericht bestimmt auf den Antrag eine Frist von höchstens drei Monaten. Später eingetretene Zahlungsunfähigkeit ist unverzüglich anzuzeigen (§ 270d Abs. 4 InsO).", [
      premise("Eigenverwaltungsverfahren", "Liegen ein Eigenantrag, ein Antrag auf Eigenverwaltung und die Voraussetzungen für die vorläufige Eigenverwaltung vor?", "InsO:270b"),
      fact("Planfrist beantragt", "Beantragt der Schuldner die Frist zur Vorlage eines Insolvenzplans?", "InsO:270d"),
      fact("Begründete Bescheinigung mit dem Antrag", "Lag dem Antrag eine mit Gründen versehene Bescheinigung einer in Insolvenzsachen erfahrenen steuerberatenden, wirtschaftsprüfenden oder anwaltlichen Person oder einer vergleichbar qualifizierten Person bei?", "InsO:270d"),
      any("Bescheinigter Eröffnungsgrund",
        fact("Drohende Zahlungsunfähigkeit", "Bescheinigt die sachverständige Person drohende Zahlungsunfähigkeit?", "InsO:18"),
        fact("Überschuldung", "Bescheinigt sie eine Überschuldung?", "InsO:19")),
      fact("Noch zahlungsfähig", "Ergibt sich aus der Bescheinigung, dass keine Zahlungsunfähigkeit eingetreten ist?", "InsO:17"),
      fact("Sanierungsaussicht", "Ergibt sich aus der Bescheinigung auch, dass die angestrebte Sanierung nicht offensichtlich aussichtslos ist?", "InsO:270d"),
    ]);
  ins("272", "Eigenverwaltung im eröffneten Verfahren aufheben", "§ 272 Abs. 1 und 2 InsO",
    "Das Insolvenzgericht könnte die Eigenverwaltung wegen eines gesetzlichen Aufhebungsgrundes aufheben müssen.",
    "Die Voraussetzungen des gewählten Aufhebungsgrundes liegen vor. Der bisherige Sachwalter kann zum Insolvenzverwalter bestellt werden.", [
      premise("Eröffnetes Verfahren", "Ist die Eigenverwaltung im eröffneten Insolvenzverfahren angeordnet? Die vorläufige Eigenverwaltung richtet sich nach § 270e.", "InsO:270f"),
      choose("Aufhebungsgrund", "Auf welchen gesetzlichen Grund stützt sich die Aufhebung?",
        way("Pflichtenverstoß oder fehlende Ausrichtung am Gläubigerinteresse",
          fact("Gewicht des Mangels", "Verstößt der Schuldner schwerwiegend gegen Insolvenzpflichten oder zeigt sich eine fehlende Bereitschaft oder Fähigkeit zur gläubigerorientierten Geschäftsführung, etwa durch wesentlich falsche Planungsdaten, unzureichende Buchführung oder erschwerte Organhaftungsansprüche?", "InsO:272")),
        way("Eigenverwaltungsziel aussichtslos", fact("Prognose", "Erweist sich die Zielerreichung, insbesondere eine angestrebte Sanierung, als aussichtslos?", "InsO:272")),
        way("Antrag der Gläubigerversammlung",
          fact("Summenmehrheit", "Hat die Versammlung die Aufhebung mit der Mehrheit nach § 76 Abs. 2 InsO beantragt?", "InsO:76"),
          fact("Kopfmehrheit", "Stimmte zugleich die Mehrheit der abstimmenden Gläubiger für den Antrag?", "InsO:272")),
        way("Antrag eines einzelnen Gläubigers",
          fact("Antragsberechtigung", "Hat ein Insolvenzgläubiger oder ein absonderungsberechtigter Gläubiger die Aufhebung beantragt?", "InsO:272"),
          fact("Anordnungsvoraussetzungen weggefallen", "Sind die in § 272 Abs. 1 Nr. 4 genannten Anordnungsvoraussetzungen weggefallen?", "InsO:270b"),
          fact("Erheblicher Nachteil", "Drohen dem Antragsteller durch die Eigenverwaltung erhebliche Nachteile?", "InsO:272"),
          fact("Glaubhaftmachung und Anhörung", "Sind die Voraussetzungen des Gläubigerantrags glaubhaft gemacht und wurde der Schuldner vor der Entscheidung gehört?", "InsO:272")),
        way("Eigenantrag des Schuldners", fact("Aufhebung beantragt", "Hat der Schuldner selbst die Aufhebung beantragt?", "InsO:272"))),
    ]);

  const sta = (...args) => add("GRUNDLAGEN_WIRTSCHAFT", "Restrukturierung · Mehrheiten, Beauftragter und Moderation", "StaRUG", ...args);
  const planComparison = source("AG München", "06.06.2025", "1501 RES 337/25", "Rn. 19–24, 28–31",
    "https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2025-N-14812",
    "Für den Vergleich zählt das realistische Szenario ohne Plan. Waren alle Aktionäre in derselben Gruppe, fehlte im entschiedenen Fall eine weitere gleichgestellte Aktionärsgruppe für § 27 Abs. 2 Nr. 2. Die interne Gleichbehandlung richtete sich nach § 10 Abs. 1.");
  const involvement = () => all("Für den Planwert unerlässliche Person",
    fact("Besondere persönliche Mitwirkung", "Ist die persönliche Mitwirkung an der Fortführung infolge besonderer Umstände unerlässlich, um den Planwert zu verwirklichen?", "StaRUG:28"),
    fact("Bindung im Plan", "Verpflichtet der Plan die Person zur Mitwirkung und zur Übertragung der wirtschaftlichen Werte, wenn sie ihre Mitwirkung aus von ihr zu vertretenden Gründen vor Ablauf von fünf Jahren oder der kürzeren Planvollzugsfrist beendet?", "StaRUG:28"));
  sta("26", "Fehlende Gruppenzustimmung nach §§ 26 bis 28 StaRUG ersetzen", "§§ 25–28 StaRUG",
    "Trotz der fehlenden Dreiviertelmehrheit könnte die Zustimmung der konkret überstimmten Gruppe als erteilt gelten.",
    "Die Zustimmung der geprüften Gruppe gilt als erteilt. Jede weitere überstimmte Gruppe und die gerichtliche Planbestätigung sind gesondert zu prüfen.", [
      premise("Ablehnende Gruppe", "Verfehlt die geprüfte Gruppe die Zustimmung von mindestens drei Vierteln der Stimmrechte in ihrer Gruppe?", "StaRUG:25"),
      fact("Vergleich ohne Plan", "Stehen die Gruppenmitglieder mit Plan voraussichtlich wenigstens so gut wie im realistischen Alternativszenario ohne Plan?", "StaRUG:26", planComparison),
      fact("Mehrheit der Gruppen", "Erreicht der Plan in der Mehrheit der abstimmenden Gruppen die erforderliche Mehrheit oder stimmt bei genau zwei gebildeten Gruppen die andere zu?", "StaRUG:26"),
      fact("Tragende Gläubigergruppe", "Gibt es unter den zustimmenden Gruppen mindestens eine, die weder ausschließlich aus Anteilsinhabern noch ausschließlich aus nachrangigen Gläubigern oder ausschließlich aus Angehörigen dieser beiden Kategorien besteht?", "StaRUG:26"),
      fact("Keine Überbefriedigung", "Erhält kein anderer planbetroffener Gläubiger mehr als den vollen Betrag seines Anspruchs?", "StaRUG:27"),
      choose("Art der überstimmten Gruppe", "Wessen angemessene Beteiligung am Planwert wird geprüft?",
        way("Gläubigergruppe",
          fact("Vorrang vor nachrangigen Gläubigern", "Bleibt jeder gegenüber der Gruppe nachrangige Gläubiger ohne wirtschaftlichen Wert, den er nicht durch Leistung in das Schuldnervermögen vollständig ausgleicht?", "StaRUG:27"),
          any("Beteiligung von Schuldner oder Anteilsinhaber",
            fact("Kein unausgeglichener Wert", "Erhält weder der Schuldner noch eine beteiligte Person einen nicht vollständig durch Leistung ausgeglichenen wirtschaftlichen Wert?", "StaRUG:27"),
            all("Beteiligung bleibt ausnahmsweise bestehen",
              fact("Unternehmensbeteiligung", "Besteht der unausgeglichene Wert im Fortbestand der Beteiligung am Unternehmensvermögen?", "StaRUG:28"),
              any("Grund für den Fortbestand", involvement(),
                fact("Geringfügiger Gläubigereingriff", "Sind die Eingriffe geringfügig, etwa wenn die Rechte ungekürzt bleiben und ihre Fälligkeit um höchstens 18 Monate verschoben wird?", "StaRUG:28")))),
          any("Behandlung gleichrangiger Gläubiger",
            fact("Kein gleichrangiger Gläubiger bessergestellt", "Erhält kein gleichrangiger planbetroffener Gläubiger eine bessere Behandlung?", "StaRUG:27"),
            all("Sachgerechte Abweichung",
              fact("Sachlicher Grund", "Ist die Abweichung nach Art der Schwierigkeiten und den Umständen des Falls sachgerecht?", "StaRUG:28"),
              fact("Anteil der überstimmten Gruppe", "Entfällt auf die überstimmte Gruppe höchstens die Hälfte der Gläubigerstimmrechte der betroffenen Rangklasse?", "StaRUG:28")))),
        way("Gruppe der Anteilsinhaber",
          any("Behandlung gleichgestellter Anteilseigner",
            fact("Kein Werterhalt bei gleichgestellten Außenstehenden", "Fehlt eine außerhalb dieser Gruppe stehende, ohne Plan gleichgestellte beteiligte Person, die einen wirtschaftlichen Wert behält?", "StaRUG:27", planComparison),
            involvement()))),
      choose("Gruppe nach § 9 Abs. 1 Satz 3", "Werden die in § 26 Abs. 2 genannten Sicherungs- oder Haftungsrechte gestaltet?",
        yes("Keine solche Sondergruppe"), way("Sondergruppe betroffen",
          fact("Verlust entschädigt", "Entschädigt die vorgesehene Leistung die Rechtsinhaber angemessen für den Rechtsverlust oder den Verlust der persönlichen Haftung?", "StaRUG:26"))),
    ]);

  sta("73", "Restrukturierungsbeauftragten von Amts wegen bestellen", "§§ 73–76 StaRUG",
    "Das Restrukturierungsgericht könnte eine geeignete Person von Amts wegen zum Restrukturierungsbeauftragten bestellen müssen oder dürfen.",
    "Die gewählte Bestellungsgrundlage trägt die Bestellung der geprüften Person.", [
      fact("Persönliche Eignung", "Ist die zur Übernahme bereite natürliche Person unabhängig, für den Einzelfall geeignet und in Restrukturierungs- und Insolvenzsachen als Steuerberater, Wirtschaftsprüfer, Rechtsanwalt oder vergleichbar qualifiziert?", "StaRUG:74"),
      choose("Bestellungsgrund", "Weshalb soll das Gericht tätig werden?",
        way("Schutzbedürftige Beteiligte, umfassende Stabilisierung oder Überwachung",
          any("Einer der Fälle des Absatzes 1",
            fact("Besonders betroffene Beteiligte", "Sollen Forderungen oder Absonderungsanwartschaften von Verbrauchern oder von mittleren, kleinen oder Kleinstunternehmen im Plan gestaltet oder ihre Durchsetzung durch Stabilisierung gesperrt werden?", "StaRUG:73"),
            fact("Umfassende Anordnung", "Hat der Schuldner eine Stabilisierung gegenüber allen oder im Wesentlichen allen Gläubigern außer den nach § 4 ausgenommenen Forderungen beantragt?", "StaRUG:73"),
            fact("Planüberwachung", "Sieht der Plan die Überwachung der Anspruchserfüllung nach § 72 vor?", "StaRUG:72")),
          choose("Ausnahmsweises Absehen", "Sieht das Gericht wegen fehlender Erforderlichkeit zum Schutz der Beteiligten oder offensichtlicher Unverhältnismäßigkeit im Einzelfall von der Bestellung ab?",
            yes("Keine solche Ausnahmeentscheidung"), no("Gericht sieht von der Bestellung ab", "Das Gericht macht für diesen Grund von § 73 Abs. 1 Satz 2 StaRUG Gebrauch."))),
        way("Überstimmung voraussichtlich erforderlich",
          fact("Planbestätigung nur gruppenübergreifend", "Ist absehbar, dass das Ziel nur gegen den Willen von Forderungs- oder Absonderungsberechtigten erreicht werden kann, deren Zustimmung nur über § 26 ersetzt werden kann?", "StaRUG:26"),
          fact("Ausnahme für Finanzsektor greift nicht", "Ist wenigstens ein Planbetroffener weder ein Unternehmen des Finanzsektors noch nach § 73 Abs. 2 Satz 3 oder 4 gleichgestellt?", "StaRUG:73")),
        way("Sachverständigenprüfung",
          fact("Prüfauftrag und Ermessen", "Entscheidet sich das Gericht zur Bestellung für eine Sachverständigenprüfung, etwa der Planbestätigungsvoraussetzungen oder der Entschädigung für Drittsicherheiten?", "StaRUG:73"))),
      fact("Vorschläge berücksichtigt", "Wurden die jeweils nach § 74 Abs. 2 maßgeblichen Vorschläge und Bindungen bei der Personenauswahl beachtet?", "StaRUG:74"),
    ]);
  sta("77", "Fakultativen Restrukturierungsbeauftragten beantragen", "§§ 77–79 StaRUG",
    "Auf Antrag könnte das Gericht einen Restrukturierungsbeauftragten zur Förderung der Verhandlungen bestellen müssen.",
    "Die Voraussetzungen der beantragten Bestellung sind gegeben. Weitere Aufgaben nach § 76 können in den Antrag aufgenommen werden.", [
      choose("Antragsteller", "Wer beantragt die Unterstützung bei den Verhandlungen?",
        way("Schuldner", fact("Antrag", "Hat der Schuldner die Bestellung zur Förderung der Verhandlungen beantragt?", "StaRUG:77")),
        way("Gläubiger gemeinsam",
          fact("Stimmrechtsanteil", "Haben die gemeinsam antragstellenden Gläubiger mehr als 25 Prozent der tatsächlichen oder voraussichtlichen Stimmrechte in einer Gruppe?", "StaRUG:77"),
          fact("Kostenübernahme", "Verpflichten sie sich zur gesamtschuldnerischen Übernahme der Kosten?", "StaRUG:77"))),
      fact("Auswahl", "Entspricht die Person § 74 Abs. 1 und sind die Vorschlagsrechte nach § 78 Abs. 2 beachtet?", "StaRUG:78"),
    ]);
  sta("94", "Sanierungsmoderation beantragen", "§§ 94–96 StaRUG",
    "Ein restrukturierungsfähiger Schuldner könnte die gerichtliche Bestellung eines Sanierungsmoderators erreichen.",
    "Das zuständige Gericht bestellt den Moderator für höchstens drei Monate. Er vermittelt zwischen Schuldner und Gläubigern und berichtet monatlich schriftlich. Die Bestellung wird nicht öffentlich bekannt gemacht.", [
      fact("Antragsberechtigter Schuldner", "Ist der Schuldner restrukturierungsfähig und hat er die Bestellung beim zuständigen Restrukturierungsgericht beantragt?", "StaRUG:94"),
      fact("Antragsinhalt und Anlagen", "Nennt der Antrag Unternehmensgegenstand und Schwierigkeiten und enthält er Gläubigerverzeichnis, Vermögensverzeichnis und die Erklärung, nicht zahlungsunfähig zu sein?", "StaRUG:94"),
      fact("Keine offensichtliche Zahlungsunfähigkeit", "Fehlt es an offensichtlicher Zahlungsunfähigkeit?", "StaRUG:94"),
      choose("Rechtsform", "Ist der Schuldner eine juristische Person oder eine rechtsfähige Personengesellschaft ohne unmittelbar oder mittelbar persönlich haftende natürliche Person?",
        way("Ja", fact("Überschuldung", "Fehlt offensichtliche Überschuldung und erklärt der Schuldner außerdem, nicht überschuldet zu sein?", "StaRUG:94")), yes("Nein")),
      fact("Geeignete Person", "Ist der vorgesehene Moderator eine für den Fall geeignete, insbesondere geschäftskundige natürliche Person, die von Schuldner und Gläubigern unabhängig ist?", "StaRUG:94"),
    ]);
  sta("95", "Amtszeit des Sanierungsmoderators verlängern", "§ 95 Abs. 1 StaRUG",
    "Die Bestellung des Moderators könnte über den ursprünglichen Zeitraum hinaus fortdauern.",
    "Die Voraussetzungen des gewählten Verlängerungswegs liegen vor.", [
      premise("Bestehende Bestellung", "Läuft eine gerichtliche Bestellung zum Sanierungsmoderator?", "StaRUG:95"),
      choose("Anlass der Verlängerung", "Was ist während des Bestellungszeitraums geschehen?",
        { ...way("Verlängerungsantrag des Moderators",
          fact("Antrag und Zustimmung", "Hat der Moderator eine Verlängerung um höchstens drei weitere Monate beantragt und haben der Schuldner sowie die einbezogenen Gläubiger zugestimmt?", "StaRUG:95")),
          conclusion: "Das Gericht kann die Bestellung um bis zu drei weitere Monate verlängern." },
        { ...way("Bestätigung eines Sanierungsvergleichs beantragt",
          fact("Rechtzeitiger Bestätigungsantrag", "Wurde innerhalb des Bestellungszeitraums die Bestätigung eines Sanierungsvergleichs nach § 97 beantragt?", "StaRUG:97")),
          conclusion: "Die Bestellung verlängert sich bis zur gerichtlichen Entscheidung über die Bestätigung." }),
    ]);
  sta("97", "Sanierungsvergleich gerichtlich bestätigen lassen", "§ 97 StaRUG",
    "Ein bereits geschlossener Sanierungsvergleich könnte vom Restrukturierungsgericht bestätigt werden.",
    "Das Restrukturierungsgericht kann den Sanierungsvergleich bestätigen. Der bestätigte Vergleich ist nur nach Maßgabe des § 90 StaRUG anfechtbar.", [
      fact("Geschlossener Vergleich und Antrag", "Hat der Schuldner mit seinen Gläubigern einen Sanierungsvergleich geschlossen und dessen Bestätigung beantragt?", "StaRUG:97"),
      fact("Tragfähiges Konzept", "Ist das Sanierungskonzept schlüssig, geht es von den tatsächlichen Gegebenheiten aus und bietet es eine vernünftige Aussicht auf Erfolg?", "StaRUG:97"),
      fact("Stellungnahme", "Hat der Moderator zu diesen Voraussetzungen schriftlich Stellung genommen?", "StaRUG:97"),
    ]);

  sta("75", "Restrukturierungsbeauftragten aus dem Amt entlassen", "§ 75 Abs. 2 und 3 StaRUG",
    "Das Restrukturierungsgericht könnte den bestellten Restrukturierungsbeauftragten entlassen.",
    "Das Gericht kann den Beauftragten aus dem festgestellten wichtigen Grund entlassen. Dem Beauftragten steht gegen die Entlassung die sofortige Beschwerde zu.", [
      premise("Bestellter Beauftragter", "Ist die Person als Restrukturierungsbeauftragter bestellt?", "StaRUG:75"),
      choose("Initiative", "Wer betreibt die Entlassung?",
        way("Gericht von Amts wegen oder Beauftragter selbst", fact("Wichtiger Grund", "Liegt ein wichtiger Grund für die Entlassung vor?", "StaRUG:75")),
        way("Schuldner oder Gläubiger", fact("Unabhängigkeit fehlt", "Fehlt die Unabhängigkeit des Beauftragten und hat der Antragsteller dies glaubhaft gemacht?", "StaRUG:75"))),
      fact("Rechtliches Gehör", "Wurde der Beauftragte vor der Entscheidung gehört?", "StaRUG:75"),
    ]);
  sta("99", "Sanierungsmoderator abberufen", "§§ 96, 99, 100 StaRUG",
    "Das Restrukturierungsgericht könnte den Moderator abberufen müssen.",
    "Der Moderator ist abzuberufen. Nur bei Abberufung auf Antrag nach § 99 Abs. 1 Nr. 1 bestellt das Gericht auf Antrag des Schuldners einen anderen Moderator.", [
      premise("Laufendes Amt", "Ist das Amt des Sanierungsmoderators noch nicht beendet, etwa durch Ablauf oder die Bestellung eines Restrukturierungsbeauftragten?", "StaRUG:100"),
      any("Abberufungsgrund",
        fact("Antrag des Moderators", "Hat der Moderator seine Abberufung beantragt?", "StaRUG:99"),
        fact("Antrag des Schuldners", "Hat der Schuldner die Abberufung beantragt?", "StaRUG:99"),
        fact("Insolvenzreife angezeigt", "Hat der Moderator dem Gericht die Insolvenzreife im Sinne des § 96 Abs. 4 angezeigt?", "StaRUG:96")),
    ]);

  const ai = (...args) => add("GRUNDLAGEN_KI", "KI-Verordnung · Pflichten nach Rolle und Einsatz", "KI-VO", ...args);
  const norm = (id) => "KI-VO:" + id;
  const current = (label, deadline) => way(label,
    fact("Stichtag erreicht", "Liegt der zu prüfende Sachverhalt am oder nach dem " + deadline + "?", norm("113")));
  const highRisk = (role) => [
    premise("Rolle und Hochrisikosystem", "Ist die geprüfte Stelle " + role + " eines erfassten Hochrisiko-KI-Systems nach Art. 6? Für die Übernahme der Anbieterrolle gilt Art. 25.", norm("6")),
    choose("Einstufung und Stichtag", "Nach welchem Einstufungsweg ist die Vorschrift zeitlich und sachlich anzuwenden?",
      current("Einsatzfeld nach Anhang III", "2. Dezember 2027"),
      current("Produkt nach Anhang I Abschnitt A", "2. August 2028"),
      no("Produkt nur nach Anhang I Abschnitt B", "Für diesen Produktweg beschränkt Art. 2 Abs. 2 KI-VO die unmittelbar anwendbaren Vorschriften. Die hier gewählte Pflicht zählt nicht dazu.")),
    choose("Neues System oder Bestand", "Welche Übergangsregel betrifft diese Verwendung?",
      yes("System ab dem einschlägigen Stichtag in Verkehr gebracht oder in Betrieb genommen"),
      way("Früheres System, später erheblich veränderte Konzeption", fact("Änderung nach Stichtag", "Wurde die Konzeption nach Beginn der Anwendung von Kapitel III erheblich verändert?", norm("111"))),
      way("Unveränderter Altbestand zur Behördenverwendung", fact("Behördenstichtag", "Ist das System zur Verwendung durch Behörden bestimmt und liegt der Stichtag am oder nach dem 2. August 2030?", norm("111"))),
      way("Frühere Komponente eines IT-Großsystems nach Anhang X", fact("Besonderer Bestand und Frist", "Handelt es sich um eine vor dem 2. August 2027 bereitgestellte oder in Betrieb genommene Komponente nach Art. 111 Abs. 1 und ist der Erfüllungsstichtag 31. Dezember 2030 erreicht?", norm("111"))),
      no("Sonstiges unverändertes früheres System", "Dieser Altbestand unterliegt der geprüften Hochrisiko-Pflicht nach Art. 111 Abs. 2 KI-VO im untersuchten Fall noch nicht.")),
  ];
  const compliance = (label, result, ...checks) => ({ label, checks, conclusion: result });
  ai("16", "Anbieterpflicht eines Hochrisiko-KI-Systems prüfen", "Art. 16–21, 43, 47–49, 111, 113 KI-VO",
    "Für den Anbieter könnten die Anforderungen des Art. 16 KI-VO gelten. Geprüft wird die Erfüllung der ausgewählten Pflicht.",
    "Die ausgewählte Anbieterpflicht ist nach den bestätigten Angaben erfüllt.", [
      ...highRisk("Anbieter"),
      fact("Umfang der Einzelpflicht", "Bleibt die ausgewählte Anforderung im geprüften Umfang anwendbar, auch unter Berücksichtigung einer zulässigen sektorspezifischen Beschränkung nach Art. 2 Abs. 13?", norm("2")),
      choose("Anbieterpflicht", "Welche Pflicht soll für dieses System beurteilt werden?",
        way("Systemanforderungen und Anbieterangaben",
          fact("Anforderungen an das System", "Entspricht das System den für es geltenden Anforderungen aus Kapitel III Abschnitt 2, einschließlich Risikomanagement, Daten, Dokumentation, Aufsicht, Genauigkeit und Robustheit?", norm("16")),
          fact("Anbieterkennzeichnung", "Sind der Name, eingetragene Handelsname oder die eingetragene Marke und die Kontaktanschrift am System, hilfsweise auf Verpackung oder Begleitdokumentation, angegeben?", norm("16"))),
        way("Qualitätsmanagement", fact("Qualitätsmanagementsystem", "Besteht ein Art. 17 entsprechendes dokumentiertes Qualitätsmanagementsystem unter Berücksichtigung der einschlägigen sektoralen Erleichterungen?", norm("17"))),
        way("Dokumentation", fact("Zehn Jahre bereitgehalten", "Hält der Anbieter die technische Dokumentation, Unterlagen zum Qualitätsmanagement, etwaige genehmigte Änderungen und Entscheidungen sowie die EU-Konformitätserklärung nach Art. 18 zehn Jahre ab Inverkehrbringen oder Inbetriebnahme für die Behörden bereit?", norm("18"))),
        way("Automatische Protokolle", fact("Protokollaufbewahrung", "Werden die automatisch erzeugten Protokolle im Kontrollbereich des Anbieters für eine zweckangemessene Dauer von mindestens sechs Monaten aufbewahrt, soweit anderes Unions- oder nationales Recht nichts anderes bestimmt?", norm("19"))),
        way("Konformitätsbewertung", fact("Vor Marktzugang bewertet", "Hat das System vor Inverkehrbringen oder Inbetriebnahme das einschlägige Konformitätsbewertungsverfahren durchlaufen?", norm("43"))),
        way("Konformitätserklärung und CE", fact("Erklärung ausgestellt", "Liegt die EU-Konformitätserklärung nach Art. 47 vor?", norm("47")),
          fact("CE-Kennzeichnung", "Ist das CE-Kennzeichen nach Art. 48 am System oder, wenn dies unmöglich ist, auf Verpackung oder Begleitdokumentation angebracht?", norm("48"))),
        way("Registrierung", fact("Registerpflicht erfüllt", "Hat der Anbieter für dieses System die ihn treffenden Registrierungspflichten nach Art. 49 Abs. 1 erfüllt?", norm("49"))),
        way("Korrektur von Nichtkonformität", fact("Anlass und Korrektur", "Hat der Anbieter bei erkannter oder begründet vermuteter Nichtkonformität unverzüglich die erforderliche Korrektur, Rücknahme, Deaktivierung oder den Rückruf veranlasst und die vorgesehenen Beteiligten informiert?", norm("20")),
          fact("Risiko und Ursachen", "Hat er bei einem ihm bekannten Risiko nach Art. 79 Abs. 1 die Ursachen unverzüglich untersucht und die zuständigen Behörden sowie gegebenenfalls die notifizierte Stelle unterrichtet, oder fehlt ein solcher Risikoanlass?", norm("20"))),
        way("Nachweis gegenüber der Behörde", fact("Behördenanfrage erfüllt", "Liegen einer begründet anfragenden zuständigen Behörde die erforderlichen Informationen und Dokumente in der passenden Amtssprache vor und wurde, soweit erforderlich, Zugang zu kontrollierten Protokollen gewährt?", norm("21"))),
        way("Barrierefreiheit", fact("Anwendbare Anforderungen erfüllt", "Entspricht das System den nach Art. 16 Buchst. l einschlägigen Barrierefreiheitsanforderungen?", norm("16")))),
    ]);
  ai("26", "Betreiberpflicht beim Einsatz eines Hochrisiko-KI-Systems prüfen", "Art. 26, 111, 113 KI-VO",
    "Für den konkreten Einsatz könnte eine Betreiberpflicht aus Art. 26 gelten. Die Auswahl bestimmt, wessen Verhalten und welcher Vorgang geprüft werden.",
    "Die ausgewählte Betreiberpflicht ist nach den bestätigten Angaben erfüllt.", [
      ...highRisk("Betreiber"),
      choose("Pflicht im Betrieb", "Welche Pflicht und welcher Anlass sind zu beurteilen?",
        way("Betriebsanleitung und menschliche Aufsicht",
          fact("Organisatorische und technische Maßnahmen", "Sichert der Betreiber durch geeignete Maßnahmen die Verwendung nach der Betriebsanleitung?", norm("26")),
          fact("Aufsicht", "Ist die menschliche Aufsicht natürlichen Personen mit Kompetenz, Ausbildung und Befugnissen übertragen, und erhalten sie die notwendige Unterstützung?", norm("26"))),
        way("Kontrollierte Eingabedaten", fact("Zweck und Repräsentativität", "Unterliegen die geprüften Eingabedaten der Kontrolle des Betreibers und sind sie für den bestimmungsgemäßen Einsatz geeignet und ausreichend repräsentativ?", norm("26"))),
        way("Überwachung und Intervention", fact("Betrieb überwacht", "Überwacht der Betreiber das System nach Betriebsanleitung oder erfüllt er die Gleichstellung für Finanzinstitute nach Art. 26 Abs. 5?", norm("26")),
          choose("Ereignis", "Welcher Anlass ist bei der Überwachung eingetreten?",
            yes("Weder erkennbares Risiko noch schwerwiegender Vorfall"),
            way("Anhalt für ein Risiko trotz bestimmungsgemäßer Nutzung", fact("Aussetzen und informieren", "Wurden die Verwendung ausgesetzt und Anbieter oder Händler sowie die Marktüberwachungsbehörde unverzüglich informiert?", norm("26"))),
            way("Schwerwiegender Vorfall", fact("Meldung", "Wurden unverzüglich zunächst der Anbieter, dann Einführer oder Händler und die Marktüberwachungsbehörden informiert oder bei unerreichbarem Anbieter Art. 73 entsprechend beachtet? Die Ausnahme für sensible operative Daten ist zu berücksichtigen.", norm("73"))))),
        way("Automatische Protokolle", fact("Aufbewahrung", "Werden die kontrollierten Protokolle für den zum Zweck passenden Zeitraum, grundsätzlich mindestens sechs Monate, unter Beachtung abweichenden Rechts und der Sonderregel für Finanzinstitute verwahrt?", norm("26"))),
        way("Einsatz durch Arbeitgeber", fact("Vorabinformation am Arbeitsplatz", "Hat der Arbeitgeber die betroffenen Beschäftigten und ihre Vertreter vor Inbetriebnahme oder Verwendung über den Einsatz informiert?", norm("26"))),
        way("Registrierung durch Stellen der Union", fact("Registrierung und Nutzungsverzicht", "Hat die betroffene Unionsstelle Art. 49 beachtet und bei fehlender Registrierung des Systems die Verwendung unterlassen sowie Anbieter oder Händler informiert?", norm("49"))),
        way("Datenschutz-Folgenabschätzung", fact("Anbieterinformationen genutzt", "Wurden die Informationen nach Art. 13 für eine im konkreten Fall erforderliche Datenschutz-Folgenabschätzung genutzt?", norm("13"))),
        way("Nachträgliche biometrische Fernidentifizierung", fact("Voraussetzungen im konkreten Verfahren", "Sind die Bedingungen des Art. 26 Abs. 10 zu gezielter Verwendung, Genehmigung und engen Ausnahmen, Dokumentation, Löschung bei Ablehnung, Berichterstattung und nationalem Recht im geprüften Fall eingehalten?", norm("26"))),
        way("Entscheidung über eine natürliche Person", fact("Betroffene Person informiert", "Wurde die betroffene Person über den Einsatz eines Systems nach Anhang III bei der Entscheidung oder deren Unterstützung informiert, bei Strafverfolgung nach Maßgabe des Art. 13 der Richtlinie (EU) 2016/680?", norm("26"))),
        way("Zusammenarbeit", fact("Behörde unterstützt", "Arbeitet der Betreiber bei den von den zuständigen Behörden ergriffenen Maßnahmen mit ihnen zusammen?", norm("26")))),
    ]);

  const since = (date, id) => fact("Stichtag", "Liegt der Prüfzeitpunkt am oder nach dem " + date + "?", norm(id));
  const policeException = (question) => fact("Strafverfolgungsausnahme greift nicht", question, norm("50"));
  ai("50", "Transparenzpflicht für eine KI-Anwendung bestimmen", "Art. 50 Abs. 1–5, Art. 111 Abs. 4, Art. 113 KI-VO",
    "Die Art des generierten Inhalts oder der Interaktion könnte eine bestimmte Informations-, Kennzeichnungs- oder Offenlegungspflicht auslösen.",
    "Die gewählte Transparenzpflicht gilt für die bezeichnete Verwendung.", [
      since("2. August 2026", "113"),
      choose("Rolle und Verwendung", "Welche Transparenzpflicht kommt für die konkrete Verwendung in Betracht?",
        compliance("Anbieter eines interaktiven Systems", "Der Anbieter muss die Information über die KI-Interaktion durch geeignete Gestaltung sicherstellen. Art. 50 Abs. 5 regelt Zeitpunkt, Klarheit und Barrierefreiheit.",
          fact("Direkte Interaktion", "Ist das System zur direkten Interaktion mit natürlichen Personen bestimmt?", norm("50")),
          fact("KI-Einsatz nicht offensichtlich", "Ist der KI-Einsatz für eine angemessen informierte, aufmerksame und verständige Person im konkreten Kontext nicht ohnehin offensichtlich?", norm("50")),
          policeException("Fehlt ein gesetzlich zugelassenes Strafverfolgungssystem mit geeigneten Schutzvorkehrungen, oder steht gerade dieses System der Öffentlichkeit zur Anzeige von Straftaten zur Verfügung?")),
        compliance("Anbieter eines Systems für synthetische Inhalte", "Die Ausgaben sind maschinenlesbar zu kennzeichnen und als künstlich erzeugt oder manipuliert erkennbar zu machen. Die technische Umsetzung richtet sich nach Art. 50 Abs. 2.",
          fact("Synthetischer Inhalt", "Erzeugt das System synthetische Audio-, Bild-, Video- oder Textinhalte?", norm("50")),
          fact("Bearbeitung geht über Ausnahme hinaus", "Geht die Funktion im geprüften Umfang über bloße Standardbearbeitung oder eine unwesentliche Änderung von Eingaben oder Semantik hinaus?", norm("50")),
          policeException("Fehlt eine gesetzliche Zulassung für den in Abs. 2 ausgenommenen Strafverfolgungszweck?"),
          choose("Inverkehrbringen", "Wann wurde das System in Verkehr gebracht?",
            yes("Am oder nach dem 2. August 2026"), way("Vor dem 2. August 2026", since("2. Dezember 2026", "111")))),
        compliance("Betreiber von Emotionserkennung oder biometrischer Kategorisierung", "Der Betreiber muss betroffene Personen über den Betrieb informieren. Für die Verarbeitung gelten die einschlägigen Datenschutzvorschriften.",
          fact("Betroffene Personen", "Betreibt die Stelle ein Emotionserkennungssystem oder ein System zur biometrischen Kategorisierung gegenüber natürlichen Personen?", norm("50")),
          policeException("Fehlt die gesetzlich zugelassene, unionsrechtskonforme Nutzung zur Aufdeckung, Verhütung oder Ermittlung von Straftaten mit geeigneten Schutzvorkehrungen?")),
        compliance("Betreiber veröffentlicht einen Deepfake", "Der Betreiber muss die künstliche Erzeugung oder Manipulation offenlegen. Bei offensichtlich künstlerischen, kreativen, satirischen, fiktionalen oder vergleichbaren Werken genügt die in Abs. 4 geregelte werkverträgliche Offenlegung.",
          fact("Deepfake", "Erzeugt oder manipuliert das benutzte KI-System Bild-, Ton- oder Videoinhalte, die einen Deepfake im Sinne von Art. 3 Nr. 60 bilden?", norm("3")),
          policeException("Fehlt die gesetzliche Zulassung des Einsatzes zu den in Abs. 4 genannten Strafverfolgungszwecken?")),
        compliance("Betreiber veröffentlicht Text zu Fragen öffentlichen Interesses", "Der Betreiber muss offenlegen, dass der veröffentlichte Text künstlich erzeugt oder manipuliert wurde.",
          fact("Öffentlichkeitsinformation", "Wird KI-generierter oder manipulierter Text veröffentlicht, um die Öffentlichkeit über Angelegenheiten von öffentlichem Interesse zu informieren?", norm("50")),
          policeException("Fehlt die gesetzliche Zulassung des Einsatzes zu den in Abs. 4 genannten Strafverfolgungszwecken?"),
          fact("Redaktionelle Ausnahme greift nicht", "Fehlt eine menschliche Überprüfung oder redaktionelle Kontrolle oder fehlt eine natürliche oder juristische Person mit redaktioneller Verantwortung für die Veröffentlichung?", norm("50")))),
    ]);
  const gpai = () => premise("KI-Modell mit allgemeinem Verwendungszweck", "Erfüllt das Modell die Begriffsmerkmale des Art. 3 Nr. 63 und fällt das untersuchte Bereitstellen in den Anwendungsbereich der Verordnung?", norm("3"));
  const modelDate = () => choose("Modell erstmals in Verkehr gebracht", "Zu welchem Zeitpunkt wurde das Modell in Verkehr gebracht?",
    way("Am oder nach dem 2. August 2025", since("2. August 2025", "113")),
    way("Vor dem 2. August 2025", since("2. August 2027", "111")));
  ai("51", "Allzweck-KI-Modell mit systemischem Risiko einstufen", "Art. 51 und 52 KI-VO",
    "Ein KI-Modell mit allgemeinem Verwendungszweck könnte nach Art. 51 als Modell mit systemischem Risiko einzustufen sein.",
    "Die Angaben tragen die Einstufung als KI-Modell mit allgemeinem Verwendungszweck mit systemischem Risiko.", [
      gpai(),
      since("2. August 2025", "113"),
      choose("Einstufungsweg", "Auf welcher Grundlage wird das Modell eingestuft?",
        way("Fähigkeiten mit hohem Wirkungsgrad",
          any("Bewertung oder gesetzliche Vermutung",
            fact("Technische Bewertung", "Zeigt die Beurteilung anhand geeigneter Instrumente und Methoden einschließlich Indikatoren und Benchmarks Fähigkeiten mit hohem Wirkungsgrad?", norm("51")),
            fact("Trainingsrechenaufwand", "Übersteigt der kumulierte Trainingsrechenaufwand 10²⁵ Gleitkommaoperationen? Bei genau 10²⁵ greift die Vermutung nicht.", norm("51"))),
          choose("Einzelfalleinwand des Anbieters", "Wie steht es um einen Einwand nach Art. 52 Abs. 2?",
            yes("Kein Einwand oder Kommission hat ihn zurückgewiesen"), no("Kommission hat Ausnahme anerkannt", "Die Kommission erkennt im konkreten Fall die Ausnahme von der Einstufung an."), open("Begründeter Einwand noch nicht entschieden", "Die abschließende Einordnung im Ausnahmeverfahren ist offen."))),
        way("Ausweisung durch die Kommission", fact("Wirksame Kommissionsentscheidung", "Hat die Kommission nach den Kriterien des Anhangs XIII von Amts wegen oder aufgrund qualifizierter Warnung eine Einstufung nach Art. 51 Abs. 1 Buchst. b und Art. 52 getroffen, die weiter Bestand hat?", norm("52")))),
    ]);
  ai("52", "Modell mit hohem Wirkungsgrad der Kommission melden", "Art. 51 Abs. 1 Buchst. a, Art. 52 Abs. 1 und 2, Art. 111 Abs. 3 KI-VO",
    "Für den Anbieter könnte wegen der Fähigkeiten seines Modells eine Mitteilungspflicht gegenüber der Kommission bestehen.",
    "Der Anbieter muss die Kommission unverzüglich, spätestens binnen zwei Wochen nach Erfüllung oder Bekanntwerden der Bedingung benachrichtigen und die erforderlichen Informationen beifügen. Einen begründeten Ausnahmeantrag kann er mit der Mitteilung verbinden.", [
      gpai(), modelDate(),
      fact("Anbieter und Fähigkeiten", "Betrifft die Prüfung den Anbieter eines Modells, das die Bedingung des Art. 51 Abs. 1 Buchst. a erfüllt?", norm("51")),
    ]);
  ai("53", "Pflichten des Anbieters eines Allzweck-KI-Modells bestimmen", "Art. 53–55, 111, 113 KI-VO",
    "Den Anbieter eines Modells mit allgemeinem Verwendungszweck könnte die ausgewählte Pflicht treffen.",
    "Für diesen Anbieter gilt die gewählte Pflicht im festgestellten Umfang.", [
      gpai(), modelDate(),
      fact("Anbieter", "Ist die untersuchte Person Anbieter des Modells im Sinne von Art. 3 Nr. 3?", norm("3")),
      choose("Gewählte Pflicht", "Welche Verpflichtung wird geprüft?",
        compliance("Technische Dokumentation und Informationen für integrierende Anbieter", "Die technische Dokumentation ist nach Anhang XI zu erstellen und aktuell zu halten. Anbieter integrierender Systeme erhalten Informationen nach Anhang XII über Fähigkeiten und Grenzen des Modells.",
          fact("Dokumentationspflicht trotz Lizenz", "Fehlt die freie und quelloffene Lizenz mit veröffentlichten Parametern einschließlich Gewichten, Architektur- und Nutzungsinformationen nach Abs. 2, oder birgt das Modell systemische Risiken?", norm("53"))),
        compliance("Urheberrechtsstrategie und Trainingszusammenfassung", "Die Urheberrechtsstrategie muss insbesondere geltend gemachte Rechtsvorbehalte berücksichtigen. Die hinreichend detaillierte Trainingszusammenfassung ist nach Vorlage des KI-Büros zu veröffentlichen. Beide Pflichten gelten auch für offen lizenzierte Modelle.",
          fact("Bereitstellung des Modells", "Wird das Modell als Anbieter auf dem Unionsmarkt in Verkehr gebracht?", norm("2"))),
        compliance("Bevollmächtigter bei Drittlandsanbieter", "Vor Inverkehrbringen auf dem Unionsmarkt ist schriftlich ein in der Union niedergelassener Bevollmächtigter mit den Aufgaben des Art. 54 zu benennen.",
          fact("Niederlassung im Drittland", "Ist der Anbieter außerhalb der Union niedergelassen und soll das Modell auf dem Unionsmarkt in Verkehr gebracht werden?", norm("54")),
          fact("Keine offene Lizenz mit Privileg", "Fehlt die freie und quelloffene Bereitstellung mit den nach Art. 54 Abs. 6 veröffentlichten Parametern und Informationen, oder birgt das Modell systemische Risiken?", norm("54"))),
        compliance("Zusatzpflichten des Modells mit systemischem Risiko", "Zusätzlich fallen Modellbewertung, Bewertung und Minderung systemischer Risiken, Dokumentation und unverzügliche Meldung schwerwiegender Vorfälle sowie angemessene Cybersicherheit nach Art. 55 an.",
          fact("Systemisches Risiko", "Ist das Modell nach Art. 51 und 52 als Modell mit systemischem Risiko eingestuft?", norm("51")))),
    ]);
  ai("55", "Zusätzliche Anbieterpflichten bei einem Modell mit systemischem Risiko erfüllen", "Art. 51–55, 111, 113 KI-VO",
    "Der Anbieter eines Allzweck-KI-Modells mit systemischem Risiko könnte die zusätzlichen Anforderungen des Art. 55 erfüllen.",
    "Die vier zusätzlichen Anforderungen des Art. 55 Abs. 1 sind nach den festgestellten Angaben erfüllt. Die Pflichten aus Art. 53 und gegebenenfalls Art. 54 sind gesondert zu prüfen.", [
      gpai(), modelDate(),
      premise("Anbieter eines Modells mit systemischem Risiko", "Ist die geprüfte Stelle Anbieter eines nach Art. 51 und 52 eingestuften Modells mit systemischem Risiko?", norm("51")),
      fact("Modellbewertung", "Wurde das Modell nach dem Stand der Technik mit standardisierten Verfahren bewertet, einschließlich der in Art. 55 Abs. 1 Buchst. a vorgesehenen dokumentierten Prüfungen zur Ermittlung und Minderung systemischer Risiken?", norm("55")),
      fact("Systemische Risiken auf Unionsebene", "Werden die möglichen systemischen Risiken aus Entwicklung, Inverkehrbringen und Verwendung einschließlich ihrer Ursachen bewertet und gemindert?", norm("55")),
      choose("Schwerwiegende Vorfälle", "Sind beim Modell schwerwiegende Vorfälle aufgetreten?",
        yes("Kein solcher Vorfall im Prüfzeitraum"), way("Mindestens ein schwerwiegender Vorfall",
          fact("Dokumentation und Mitteilung", "Wurden Informationen über die Vorfälle und mögliche Abhilfemaßnahmen erfasst und dokumentiert und das KI-Büro sowie gegebenenfalls die nationalen Behörden unverzüglich unterrichtet?", norm("55")))),
      fact("Cybersicherheit", "Ist ein angemessenes Maß an Cybersicherheit sowohl für das Modell als auch für seine physische Infrastruktur gewährleistet?", norm("55")),
    ]);
})();
