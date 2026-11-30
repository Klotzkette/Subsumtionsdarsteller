// Fachgerichtliche Prüfungen. Der Ergebnissatz bezeichnet nur die jeweils geprüfte Rechtsfrage.
(() => {
  "use strict";
  const registry = (window.KLICK_PFADE ||= {});
  const c = (label, question, ref) =>
    ref ? { label, question, ref } : { label, question };
  const b = (label, ...checks) => ({ label, checks });
  const choice = (label, question, ...branches) => ({
    label,
    question,
    branches,
  });
  function add(law, id, title, proposition, conclusion, ...checks) {
    const book = (registry[law] ||= {});
    (book[id] ||= []).push({
      title,
      obersatz: "Zu prüfen ist, ob " + proposition + ".",
      conclusion,
      checks,
    });
  }

  add(
    "ArbGG",
    "2",
    "Arbeitsrechtsweg für eine Individualstreitigkeit",
    "eine bürgerliche Rechtsstreitigkeit nach § 2 Abs. 1 Nr. 3 vor die Gerichte für Arbeitssachen gehört",
    "Für diesen Individualstreit ist der Arbeitsrechtsweg im Urteilsverfahren eröffnet.",
    c(
      "Beteiligte",
      "Wer macht als Arbeitnehmer gegen den Arbeitgeber oder umgekehrt einen Anspruch geltend? Welcher Status folgt aus § 5 ArbGG? Bei streitigem Arbeitnehmerstatus sind Anspruchsgrundlage und Vortrag zum Arbeitsverhältnis zu würdigen.",
    ),
    choice(
      "Gegenstand des Streits",
      "Welchen Bezug hat das Begehren zum Arbeitsverhältnis?",
      b(
        "Anspruch aus dem Arbeitsverhältnis",
        c(
          "Arbeitsvertraglicher Bezug",
          "Welcher Anspruch, etwa auf Vergütung, wurzelt im Arbeitsverhältnis?",
        ),
      ),
      b(
        "Bestand oder Beendigung",
        c(
          "Bestandsstreit",
          "Betrifft der Antrag das Bestehen oder Nichtbestehen des Arbeitsverhältnisses, etwa nach einer Kündigung?",
        ),
      ),
      b(
        "Anderer Fall der Nr. 3",
        c(
          "Besondere Zuweisung",
          "Betrifft der Streit Vertragsverhandlungen, Nachwirkungen, eine mit dem Arbeitsverhältnis zusammenhängende unerlaubte Handlung oder Arbeitspapiere?",
        ),
      ),
    ),
  );
  add(
    "ArbGG",
    "46",
    "Verfahrensrecht im arbeitsgerichtlichen Urteilsverfahren",
    "die bezeichnete Vorschrift der ZPO im erstinstanzlichen arbeitsgerichtlichen Urteilsverfahren entsprechend anwendbar ist",
    "Die bezeichnete ZPO-Vorschrift kann im geprüften Verfahren entsprechend angewendet werden.",
    c(
      "Urteilsverfahren vor dem Arbeitsgericht",
      "Welcher individualrechtliche Streit wird in erster Instanz im Urteilsverfahren geführt?",
      "ArbGG:2",
    ),
    c(
      "Ergänzungsbedarf",
      "Welche Verfahrensfrage regelt das ArbGG nicht abschließend und welche Vorschrift über das Verfahren vor den Amtsgerichten soll sie beantworten?",
    ),
    c(
      "Keine gesetzliche Ausnahme",
      "Weshalb greift keiner der Ausschlüsse des § 46 Abs. 2 ein, etwa für das schriftliche Vorverfahren? Welche dort vorgesehenen Modifikationen sind zu beachten?",
    ),
  );
  add(
    "KSchG",
    "23",
    "Betrieblicher Geltungsbereich des Kündigungsschutzes",
    "der Betrieb für den betroffenen Arbeitnehmer vom allgemeinen Kündigungsschutz des ersten Abschnitts erfasst ist",
    "Der betriebliche Geltungsbereich für die Prüfung nach § 1 KSchG ist eröffnet.",
    c(
      "Betrieb oder Verwaltung",
      "Welche organisatorische Einheit und welche regelmäßige Personalstärke sind maßgeblich? Gelten Besonderheiten nach § 24 KSchG?",
    ),
    c(
      "Beschäftigte gewichten",
      "Sind Auszubildende ausgenommen und Teilzeitbeschäftigte mit höchstens 20 Wochenstunden mit 0,5 sowie bis einschließlich 30 Stunden mit 0,75 berücksichtigt?",
    ),
    choice(
      "Beschäftigungsschwelle",
      "Welche Schwelle eröffnet den Schutz für diese Person?",
      b(
        "Mehr als zehn Arbeitnehmer",
        c(
          "Regelbelegschaft",
          "Überschreitet die so ermittelte regelmäßige Zahl der Beschäftigten zehn?",
        ),
      ),
      b(
        "Bestandsschutz der Altbelegschaft",
        c(
          "Stichtag und Altbestand",
          "Begann das Arbeitsverhältnis spätestens am 31. Dezember 2003 und sind im Betrieb regelmäßig noch mehr als fünf nach der Altregel zählende Arbeitnehmer beschäftigt?",
        ),
      ),
    ),
  );
  add(
    "KSchG",
    "1",
    "Soziale Rechtfertigung einer Kündigung",
    "die arbeitgeberseitige ordentliche Kündigung im Anwendungsbereich des § 1 sozial gerechtfertigt ist",
    "Der geprüfte Kündigungsgrund trägt die soziale Rechtfertigung. Weitere Wirksamkeitserfordernisse und die Klagefrist sind eigenständig zu beurteilen.",
    c(
      "Geltungsbereich",
      "Ist der allgemeine Kündigungsschutz für Arbeitnehmer und Betrieb eröffnet?",
      "KSchG:23",
    ),
    c(
      "Wartezeit",
      "Bestand das Arbeitsverhältnis in demselben Betrieb oder Unternehmen beim Zugang der Kündigung ohne Unterbrechung länger als sechs Monate?",
    ),
    choice(
      "Tragender Kündigungsgrund",
      "Auf welche Art von Kündigungsgrund stützt sich der Arbeitgeber?",
      b(
        "Personenbedingt",
        c(
          "Personenbezogener Grund",
          "Welche in der Person liegende Tatsache und welche Zukunftsprognose lassen erhebliche Beeinträchtigungen der arbeitsvertraglichen oder betrieblichen Interessen erwarten?",
        ),
      ),
      b(
        "Verhaltensbedingt",
        c(
          "Pflichtverletzung und Prognose",
          "Welche vorwerfbare, erhebliche Vertragspflichtverletzung trägt eine negative Prognose? Wurde einschlägig abgemahnt oder welche Umstände machten eine Abmahnung entbehrlich?",
        ),
      ),
      b(
        "Betriebsbedingt",
        c(
          "Dringendes betriebliches Erfordernis",
          "Warum entfällt der konkrete Beschäftigungsbedarf dauerhaft? Welchen Einfluss hat gegebenenfalls eine wirksame Namensliste nach Abs. 5?",
        ),
        c(
          "Sozialauswahl",
          "Wurden Dauer der Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten und Schwerbehinderung unter vergleichbaren Arbeitnehmern ausreichend berücksichtigt? Greifen berechtigte Ausnahmen oder ein beschränkter Prüfungsmaßstab nach Abs. 3 bis 5?",
        ),
      ),
    ),
    c(
      "Erforderlichkeit und Interessenabwägung",
      "Weshalb fehlt eine zumutbare mildere Lösung, insbesondere eine Weiterbeschäftigung gegebenenfalls nach Umschulung oder zu geänderten Bedingungen? Welche gegensätzlichen Interessen und Widersprüche der Arbeitnehmervertretung sind nach Abs. 2 erheblich?",
    ),
  );
  add(
    "KSchG",
    "4",
    "Frist für die Kündigungsschutzklage",
    "die Kündigungsschutzklage innerhalb der Frist des § 4 erhoben ist",
    "Die Klage wahrt im geprüften Fall die Frist nach § 4.",
    c(
      "Kündigung und Fristbeginn",
      "Wann ging die schriftliche Kündigung zu? Bedurfte sie einer behördlichen Zustimmung und wann wurde die dafür maßgebende Entscheidung dem Arbeitnehmer bekannt gegeben?",
    ),
    c(
      "Klagegegenstand",
      "Richtet sich der Antrag gegen die konkret bezeichnete Kündigung oder im Fall des § 2 gegen die Änderung der Arbeitsbedingungen?",
    ),
    c(
      "Drei Wochen",
      "Wurde die Klage innerhalb der maßgeblichen Dreiwochenfrist beim Arbeitsgericht erhoben, gegebenenfalls mit fristwahrender Rückwirkung der Zustellung? Eine nachträgliche Zulassung nach § 5 ist gesondert zu prüfen.",
    ),
  );
  add(
    "AO",
    "37",
    "Erstattung einer rechtsgrundlosen Steuerzahlung",
    "der Anspruchsteller nach § 37 Abs. 2 AO den gezahlten oder zurückgezahlten Betrag vom Leistungsempfänger erstattet verlangen kann",
    "Für den auf Rechnung des Berechtigten geleisteten Betrag ist ein Erstattungsanspruch im geprüften Umfang dargelegt.",
    c(
      "Erfasste Zahlung",
      "Welche Steuer, Steuervergütung, welcher Haftungsbetrag oder welche steuerliche Nebenleistung wurde gezahlt oder zurückgezahlt?",
    ),
    c(
      "Anspruchsberechtigter und Empfänger",
      "Auf wessen Rechnung und an welchen Leistungsempfänger wurde gezahlt? Bei Abtretung, Verpfändung oder Pfändung ist die erweiterte Haftung nach Satz 3 zu prüfen.",
    ),
    choice(
      "Rechtsgrund",
      "Warum fehlt der Rechtsgrund für die Zahlung?",
      b(
        "Von Anfang an",
        c(
          "Keine tragfähige Grundlage",
          "Warum trug bei der Zahlung weder ein wirksamer Bescheid noch eine sonstige rechtliche Grundlage den Betrag?",
        ),
      ),
      b(
        "Später weggefallen",
        c(
          "Nachträglicher Wegfall",
          "Welches spätere Ereignis, etwa eine Aufhebung oder Herabsetzung der Festsetzung, beseitigte die Grundlage in welcher Höhe?",
        ),
      ),
    ),
    c(
      "Erstattungsumfang",
      "Welcher Teilbetrag verbleibt nach Zahlung, Änderungen und bereits erfolgter Erstattung oder wirksamer Verrechnung?",
    ),
  );
  add(
    "FGO",
    "40",
    "Klageart vor dem Finanzgericht",
    "die gewählte Klageart dem Rechtsschutzziel nach § 40 entspricht und die Klägerseite die erforderliche eigene Rechtsverletzung geltend macht",
    "Klageart und Klagebefugnis sind für das bezeichnete Begehren dargelegt. Vorverfahren, Form und Frist bleiben gesondert zu prüfen.",
    c(
      "Finanzrechtsweg",
      "Welcher Streit ist der Finanzgerichtsbarkeit zugewiesen?",
    ),
    choice(
      "Rechtsschutzziel",
      "Welche Änderung der Rechtslage wird begehrt?",
      b(
        "Anfechtung",
        c(
          "Belastender Verwaltungsakt",
          "Welcher Verwaltungsakt soll aufgehoben oder in einem Fall des § 100 Abs. 2 geändert werden?",
        ),
      ),
      b(
        "Verpflichtung",
        c(
          "Abgelehnter oder unterlassener Verwaltungsakt",
          "Welchen hinreichend bestimmten Verwaltungsakt soll die Finanzbehörde erlassen?",
        ),
      ),
      b(
        "Andere Leistung",
        c(
          "Leistungsbegehren",
          "Welche Leistung soll die Behörde erbringen, ohne dass dafür der Erlass eines begehrten Verwaltungsakts Gegenstand der Klage ist?",
        ),
      ),
    ),
    c(
      "Klagebefugnis",
      "Welche Verletzung eigener Rechte ist nach dem Klagevorbringen möglich oder welche besondere Klagebefugnis sieht das Gesetz vor?",
    ),
  );
  add(
    "FGO",
    "44",
    "Außergerichtlicher Rechtsbehelf vor Klage",
    "das Erfordernis des finanzgerichtlichen Vorverfahrens erfüllt ist",
    "Das Vorverfahren steht der Klage nach dem geprüften Sachverhalt nicht entgegen.",
    choice(
      "Verfahrensstand",
      "Wie verhält sich die Klage zum außergerichtlichen Rechtsbehelf?",
      b(
        "Abgeschlossenes Vorverfahren",
        c(
          "Erfolgloser Rechtsbehelf",
          "Welcher statthafte außergerichtliche Rechtsbehelf wurde ganz oder teilweise erfolglos abgeschlossen? Welche Gestalt hat der Ausgangsbescheid durch die Entscheidung erhalten?",
        ),
      ),
      b(
        "Gesetzliche Ausnahme",
        c(
          "Entbehrlichkeit",
          "Welcher Ausnahmetatbestand, insbesondere Sprungklage nach § 45 oder Untätigkeitsklage nach § 46, ist in allen Voraussetzungen erfüllt?",
        ),
      ),
      b(
        "Kein Rechtsbehelf gegeben",
        c(
          "Gesetzliche Einordnung",
          "Warum war für den Streitgegenstand kein außergerichtlicher Rechtsbehelf eröffnet?",
        ),
      ),
    ),
  );
  add(
    "FGO",
    "69",
    "Gerichtliche Aussetzung oder Aufhebung der Vollziehung",
    "das Finanzgericht nach § 69 Abs. 3 vorläufigen Vollziehungsschutz gewähren kann",
    "Die Voraussetzungen einer gerichtlichen Entscheidung über den geprüften vorläufigen Vollziehungsschutz sind dargelegt.",
    c(
      "Angefochtener vollziehbarer Verwaltungsakt",
      "Welcher wirksam angefochtene Verwaltungsakt ist vollziehbar? Ist Aussetzung oder bei bereits erfolgter Vollziehung Aufhebung beantragt?",
    ),
    c(
      "Zugang zum Gericht",
      "Hat die Behörde den Aussetzungsantrag ganz oder teilweise abgelehnt, droht Vollstreckung oder blieb der Antrag ohne mitgeteilten zureichenden Grund in angemessener Frist unbeschieden? Zuständig ist das Gericht der Hauptsache.",
    ),
    choice(
      "Grund für Vollziehungsschutz",
      "Welcher Grund trägt das Begehren?",
      b(
        "Ernstliche Zweifel",
        c(
          "Rechtmäßigkeit",
          "Welche gewichtigen Gründe sprechen bei summarischer Prüfung gegen die Rechtmäßigkeit des Verwaltungsakts?",
        ),
      ),
      b(
        "Unbillige Härte",
        c(
          "Folgen der Vollziehung",
          "Welche über die gewöhnliche Zahlungslast hinausgehende unbillige Härte droht und warum ist diese Härte nicht durch überwiegende öffentliche Interessen geboten?",
        ),
      ),
    ),
    c(
      "Umfang",
      "In welcher Höhe und gegebenenfalls gegen welche Sicherheit kommt der Schutz in Betracht? Bei Steuerbescheiden sind die Grenzen nach Abs. 2 Satz 8 und deren Ausnahme zu beachten.",
    ),
  );
  add(
    "SGG",
    "54",
    "Klageart vor dem Sozialgericht",
    "die gewählte Klageart dem sozialrechtlichen Begehren nach § 54 entspricht",
    "Die gewählte Klageart trägt das bezeichnete Rechtsschutzziel. Über den Leistungsanspruch und weitere Prozessvoraussetzungen ist gesondert zu entscheiden.",
    c(
      "Sozialrechtsweg",
      "Weshalb ist der konkrete Streitgegenstand der Sozialgerichtsbarkeit zugewiesen?",
    ),
    choice(
      "Klageziel",
      "Was soll das Gericht entscheiden?",
      b(
        "Verwaltungsakt aufheben oder ändern",
        c(
          "Anfechtung",
          "Welcher belastende Bescheid soll aufgehoben oder geändert werden und welche mögliche Beschwer behauptet der Kläger?",
        ),
      ),
      b(
        "Verwaltungsakt erlassen",
        c(
          "Verpflichtung",
          "Welcher abgelehnte oder unterlassene Verwaltungsakt wird begehrt und wie kann die Ablehnung oder Unterlassung den Kläger beschweren?",
        ),
      ),
      b(
        "Bescheid aufheben und Leistung zusprechen",
        c(
          "Kombinierte Anfechtungs- und Leistungsklage",
          "Welcher angefochtene Bescheid betrifft die begehrte Leistung und welcher Rechtsanspruch wird behauptet?",
        ),
      ),
      b(
        "Leistung ohne Verwaltungsakt",
        c(
          "Echte Leistungsklage",
          "Welche Leistung wird als Rechtsanspruch geltend gemacht, ohne dass ein Verwaltungsakt zu ergehen hatte?",
        ),
      ),
    ),
  );
  add(
    "SGG",
    "86b",
    "Eilrechtsschutz vor dem Sozialgericht",
    "das Sozialgericht den beantragten vorläufigen Rechtsschutz gewähren kann",
    "Die Voraussetzungen des ausgewählten sozialgerichtlichen Eilantrags sind im geprüften Umfang dargelegt.",
    c(
      "Gericht und Begehren",
      "Welche vorläufige Regelung wird vom Gericht der Hauptsache begehrt und warum besteht dafür ein Rechtsschutzbedürfnis? Ein Antrag ist schon vor Klageerhebung möglich.",
    ),
    choice(
      "Eilsituation",
      "Geht es um die Vollziehung eines Verwaltungsakts oder um eine vorläufige Regelung?",
      b(
        "Vollziehung nach Abs. 1",
        c(
          "Status der aufschiebenden Wirkung",
          "Welche Wirkung haben Widerspruch oder Anfechtungsklage nach § 86a? Welches Begehren folgt daraus nach Abs. 1 Nr. 1, 2 oder 3 und wurde bereits vollzogen?",
        ),
        c(
          "Abwägung",
          "Welche Erfolgsaussichten, Vollzugs- und Aufschubinteressen tragen den konkreten Eilantrag?",
        ),
      ),
      b(
        "Sicherung nach Abs. 2 Satz 1",
        c(
          "Anordnungsanspruch",
          "Welches materielle Recht ist glaubhaft gemacht und warum scheidet Abs. 1 aus?",
        ),
        c(
          "Anordnungsgrund",
          "Welche glaubhaft gemachte Veränderung des bestehenden Zustands droht die Verwirklichung dieses Rechts zu vereiteln oder wesentlich zu erschweren?",
        ),
      ),
      b(
        "Regelung nach Abs. 2 Satz 2",
        c(
          "Anordnungsanspruch",
          "Welcher Anspruch aus dem streitigen Rechtsverhältnis ist glaubhaft gemacht und warum scheidet Abs. 1 aus?",
        ),
        c(
          "Anordnungsgrund",
          "Welche glaubhaft gemachten wesentlichen Nachteile erfordern gerade jetzt die vorläufige Regelung?",
        ),
      ),
    ),
  );
  const insured = c(
    "Versicherter vor der Regelaltersgrenze",
    "Wann trat die Erwerbsminderung bei der versicherten Person ein und betrifft der Anspruch einen Zeitraum vor Erreichen der Regelaltersgrenze?",
  );
  const contributions = c(
    "Wartezeit und Pflichtbeiträge",
    "War vor Eintritt der Erwerbsminderung die allgemeine Wartezeit erfüllt? Liegen im gegebenenfalls nach Abs. 4 verlängerten Fünfjahreszeitraum drei Jahre Pflichtbeiträge vor oder greift eine gesetzliche Ausnahme, etwa Abs. 5 oder § 241 Abs. 2 SGB VI?",
  );
  add(
    "SGB VI",
    "43",
    "Rente wegen teilweiser Erwerbsminderung",
    "die Voraussetzungen der Rente wegen teilweiser Erwerbsminderung nach § 43 Abs. 1 erfüllt sind",
    "Die Voraussetzungen des § 43 Abs. 1 sind nach den eingegebenen Daten dargelegt. Ein Anspruch auf volle Rente, etwa bei verschlossenem Teilzeitarbeitsmarkt, ist eigenständig zu prüfen.",
    insured,
    c(
      "Gesundheitsbedingtes Leistungsvermögen",
      "Welche funktionellen Einschränkungen lassen wegen Krankheit oder Behinderung auf nicht absehbare Zeit unter den üblichen Bedingungen des allgemeinen Arbeitsmarktes keine Erwerbstätigkeit von mindestens sechs Stunden täglich zu?",
    ),
    contributions,
  );
  add(
    "SGB VI",
    "43",
    "Rente wegen voller Erwerbsminderung",
    "nach § 43 Abs. 2 oder Abs. 6 eine Rente wegen voller Erwerbsminderung beansprucht werden kann",
    "Die Voraussetzungen der gewählten gesetzlichen Anspruchsvariante für eine volle Erwerbsminderungsrente sind dargelegt.",
    insured,
    choice(
      "Anspruchsvariante",
      "Worauf stützt sich die volle Erwerbsminderung?",
      b(
        "Gesundheitliches Leistungsvermögen unter drei Stunden",
        c(
          "Dauer und Leistungsvermögen",
          "Warum ist die Person wegen Krankheit oder Behinderung auf nicht absehbare Zeit außerstande, unter den üblichen Bedingungen des allgemeinen Arbeitsmarktes mindestens drei Stunden täglich tätig zu sein?",
        ),
        contributions,
      ),
      b(
        "Gesetzlich gleichgestellter Fall des Abs. 2",
        c(
          "Sonderfall",
          "Welche Voraussetzungen des Abs. 2 Satz 3 Nr. 1 oder Nr. 2 sind konkret erfüllt?",
        ),
        contributions,
      ),
      b(
        "Ununterbrochene volle Erwerbsminderung nach Abs. 6",
        c(
          "Zeitpunkt und Fortbestand",
          "War die Person bereits vor Erfüllung der allgemeinen Wartezeit voll erwerbsgemindert und blieb sie es ununterbrochen?",
        ),
        c(
          "Zwanzigjährige Wartezeit",
          "Welche anrechenbaren Zeiten erfüllen die besondere Wartezeit von 20 Jahren?",
        ),
      ),
    ),
  );

  add(
    "BVerfGG",
    "90",
    "Individualverfassungsbeschwerde",
    "Beschwerdeberechtigung, Gegenstand, Befugnis und Subsidiarität die Individualverfassungsbeschwerde tragen",
    "Die geprüften Voraussetzungen nach § 90 sind dargelegt. Form, Begründung, Frist und Annahme sind gesondert zu prüfen.",
    c(
      "Beschwerdefähigkeit",
      "Kann der Beschwerdeführer Träger des konkret gerügten Grundrechts oder grundrechtsgleichen Rechts sein? Bei juristischen Personen ist Art. 19 Abs. 3 GG zu beachten.",
    ),
    c(
      "Akt öffentlicher Gewalt",
      "Welches bestimmte Handeln oder Unterlassen deutscher öffentlicher Gewalt wird angegriffen?",
    ),
    c(
      "Eigene mögliche Rechtsverletzung",
      "Warum erscheint eine Verletzung eines Grundrechts oder eines in § 90 Abs. 1 bezeichneten Rechts möglich und weshalb ist der Beschwerdeführer selbst, gegenwärtig und unmittelbar betroffen?",
    ),
    c(
      "Rechtswegerschöpfung und Subsidiarität",
      "Welche verfügbaren zumutbaren Möglichkeiten fachgerichtlicher Abhilfe wurden genutzt? War kein Rechtsweg eröffnet oder unter welchen Voraussetzungen könnte das Bundesverfassungsgericht nach Abs. 2 Satz 2 vorab entscheiden?",
    ),
  );
  add(
    "BVerfGG",
    "93",
    "Frist der Verfassungsbeschwerde",
    "die Frist zur Erhebung und Begründung der Verfassungsbeschwerde gewahrt ist",
    "Die Verfassungsbeschwerde wahrt nach dem gewählten Tatbestand die geprüfte Frist.",
    choice(
      "Beschwerdegegenstand",
      "Welcher Hoheitsakt wird unmittelbar angegriffen?",
      b(
        "Gerichtliche Entscheidung",
        c(
          "Fristbeginn",
          "Wann wurde die vollständige Entscheidung von Amts wegen zugestellt oder mitgeteilt? In den übrigen Fällen sind Verkündung oder Bekanntgabe sowie eine Unterbrechung nach Abs. 1 Sätze 3 und 4 zu prüfen.",
        ),
        c(
          "Monatsfrist",
          "Sind Beschwerde und erforderliche Begründung innerhalb eines Monats beim Bundesverfassungsgericht eingegangen? Eine Wiedereinsetzung nach Abs. 2 ist eigenständig zu prüfen.",
        ),
      ),
      b(
        "Gesetz oder sonstiger Hoheitsakt ohne Rechtsweg",
        c(
          "Unmittelbarer Angriff",
          "Warum ist gegen diesen Gegenstand kein Rechtsweg eröffnet und wann trat das Gesetz in Kraft oder wurde der Hoheitsakt erlassen?",
        ),
        c(
          "Jahresfrist",
          "Wurde die Beschwerde innerhalb eines Jahres seit diesem Zeitpunkt erhoben und hinreichend begründet?",
        ),
      ),
    ),
  );
  add(
    "BVerfGG",
    "34",
    "Kostenfreiheit und Missbrauchsgebühr",
    "ausnahmsweise eine Missbrauchsgebühr nach § 34 Abs. 2 auferlegt werden kann",
    "Das Bundesverfassungsgericht kann im geprüften Ausnahmefall eine Gebühr bis zu 2.600 Euro auferlegen.",
    c(
      "Erfasstes Verfahren",
      "Handelt es sich um eine Verfassungsbeschwerde, eine Beschwerde nach Art. 41 Abs. 2 GG oder einen Antrag nach § 32 BVerfGG?",
    ),
    c(
      "Missbräuchliche Einlegung oder Antragstellung",
      "Welche besonderen Umstände tragen den Missbrauchsvorwurf über das bloße Unterliegen oder die Erfolglosigkeit hinaus?",
    ),
    c(
      "Ermessensentscheidung",
      "Welche Umstände sind für das Ob und die Höhe einer Gebühr innerhalb der Obergrenze erheblich? Im Ausgangspunkt ist das Verfahren nach Abs. 1 kostenfrei.",
    ),
  );
  add(
    "FamFG",
    "23",
    "Verfahrenseinleitender Antrag",
    "ein Antrag nach § 23 FamFG die einschlägigen gesetzlichen Inhaltsvorgaben berücksichtigt",
    "Die einschlägigen Sollangaben des § 23 sind im geprüften Antrag berücksichtigt. Besondere zwingende Vorgaben des Fachverfahrens sind gesondert zu prüfen.",
    c(
      "Verfahren und Anwendbarkeit",
      "Welches Verfahren wird auf Antrag eingeleitet? Findet § 23 nach den Verweisungen und Ausnahmen des FamFG Anwendung, insbesondere unter Beachtung des § 113 in Ehe- und Familienstreitsachen?",
    ),
    c(
      "Begründung und Beteiligte",
      "Welches Rechtsschutzziel, welche tragenden Tatsachen, welche Beweismittel und welche in Betracht kommenden Beteiligten sind angegeben?",
    ),
    c(
      "Weitere Sollangaben",
      "Sind in Bezug genommene Urkunden beigefügt, der Antrag unterschrieben und gegebenenfalls in geeigneten Fällen Angaben zur außergerichtlichen Konfliktbeilegung enthalten?",
    ),
  );
  add(
    "FamFG",
    "111",
    "Einordnung als Familiensache",
    "der Verfahrensgegenstand eine Familiensache nach § 111 ist",
    "Der Gegenstand ist der gewählten familienrechtlichen Verfahrensart zugeordnet.",
    choice(
      "Gegenstand",
      "Welchen Gegenstand hat das konkrete Begehren?",
      b(
        "Ehe, Vermögen oder Unterhalt",
        c(
          "Gesetzlicher Sachbereich",
          "Welcher Antrag betrifft eine Ehesache, Ehewohnungs- oder Haushaltssache, Versorgungsausgleichs-, Unterhalts- oder Güterrechtssache nach den speziellen Begriffsbestimmungen?",
        ),
      ),
      b(
        "Kind, Abstammung oder Adoption",
        c(
          "Gesetzlicher Sachbereich",
          "Welche der besonderen Begriffsbestimmungen für Kindschafts-, Abstammungs- oder Adoptionssachen erfasst den Antrag?",
        ),
      ),
      b(
        "Gewaltschutz oder Lebenspartnerschaft",
        c(
          "Gesetzlicher Sachbereich",
          "Wodurch ist der Antrag als Gewaltschutz- oder Lebenspartnerschaftssache eingeordnet?",
        ),
      ),
      b(
        "Sonstige Familiensache",
        c(
          "Voraussetzungen des § 266",
          "Welcher konkrete Tatbestand des § 266 ist erfüllt? Weshalb greifen dort geregelte Ausnahmen nicht ein?",
        ),
      ),
    ),
  );
  add(
    "FamFG",
    "352",
    "Erbscheinsantrag und Nachweise",
    "die erforderlichen Angaben und Nachweise im Antrag auf Erteilung des Erbscheins vorliegen",
    "Die für den gewählten Berufungsgrund erforderlichen Antragsangaben und Nachweise sind dargelegt. Die Feststellung des Erbrechts bleibt dem Nachlassgericht vorbehalten.",
    c(
      "Allgemeine Angaben",
      "Sind Todeszeitpunkt, letzter gewöhnlicher Aufenthalt, Staatsangehörigkeit, anhängiger Erbrechtsstreit, Annahme der Erbschaft und Größe des beanspruchten Erbteils angegeben?",
    ),
    choice(
      "Berufungsgrund",
      "Worauf stützt die Person ihr Erbrecht?",
      b(
        "Gesetzliche Erbfolge",
        c(
          "Verhältnis und andere Erben",
          "Welches Verhältnis trägt die gesetzliche Erbfolge? Welche Personen könnten ausschließen oder mindern, wie sind sie gegebenenfalls weggefallen und welche Verfügungen von Todes wegen sind vorhanden?",
        ),
      ),
      b(
        "Verfügung von Todes wegen",
        c(
          "Bezeichnete Verfügungen",
          "Welche Verfügung trägt das Erbrecht, welche weiteren Verfügungen sind vorhanden und in welcher Weise sind gegebenenfalls Personen weggefallen?",
        ),
      ),
    ),
    c(
      "Urkunden und weitere Beweismittel",
      "Liegen die nach Abs. 3 erforderlichen öffentlichen Urkunden und gegebenenfalls die Verfügung von Todes wegen vor, oder sind bei nicht oder nur unverhältnismäßig schwer zu beschaffenden Urkunden andere Beweismittel angegeben?",
    ),
    c(
      "Versicherung an Eides statt",
      "Wurde die für die übrigen Angaben und gegebenenfalls den Güterstand erforderliche Versicherung vor Gericht oder Notar abgegeben oder durch das Nachlassgericht erlassen?",
    ),
  );
  add(
    "OWiG",
    "67",
    "Einspruch gegen den Bußgeldbescheid",
    "der Einspruch gegen den bezeichneten Bußgeldbescheid in der erforderlichen Form und Frist eingelegt ist",
    "Form und Frist des Einspruchs sind für den bezeichneten Anfechtungsumfang gewahrt.",
    c(
      "Einspruchsberechtigung und Gegenstand",
      "Welcher Betroffene oder dazu Berechtigte greift welchen Bußgeldbescheid gegebenenfalls nur in bestimmten Beschwerdepunkten an?",
    ),
    c(
      "Form und Empfänger",
      "Wann ging der Einspruch schriftlich, in zulässiger elektronischer Form oder zur Niederschrift bei der Verwaltungsbehörde ein, die den Bescheid erlassen hat?",
    ),
    c(
      "Zweiwochenfrist",
      "Wann wurde wirksam zugestellt, wann endete die Frist und wann erfolgte der Eingang? Eine Wiedereinsetzung bei Fristversäumnis ist gesondert zu prüfen.",
    ),
  );
  add(
    "OWiG",
    "71",
    "Gerichtliches Verfahren nach Einspruch",
    "sich das gerichtliche Verfahren nach § 71 Abs. 1 an den StPO-Vorschriften über das Verfahren nach Einspruch gegen einen Strafbefehl orientiert",
    "Für die bezeichnete Frage gelten im Bußgeldverfahren die insoweit anwendbaren StPO-Vorschriften entsprechend.",
    c(
      "Zulässiger Einspruch",
      "Welcher zulässige und aufrechterhaltene Einspruch gegen den Bußgeldbescheid ist in welchem Umfang Gegenstand des gerichtlichen Verfahrens?",
      "OWiG:67",
    ),
    c(
      "Einzelne Verfahrensfrage",
      "Welche Frage regelt die StPO nach einem zulässigen Einspruch gegen einen Strafbefehl?",
    ),
    c(
      "Vorrang des OWiG",
      "Weshalb bestimmt das OWiG für diese Frage nichts Abweichendes, etwa zu Beschlussentscheidung, persönlichem Erscheinen oder Umfang der Beweisaufnahme?",
    ),
  );
  add(
    "StVollzG",
    "109",
    "Gerichtlicher Rechtsschutz im Strafvollzug",
    "der Antrag auf gerichtliche Entscheidung hinsichtlich Gegenstand und Antragsbefugnis nach § 109 eröffnet ist",
    "Gegenstand und Antragsbefugnis nach § 109 sind dargelegt. Zuständigkeit, Fristen und ein etwaiges Vorverfahren sind gesondert zu prüfen.",
    c(
      "Vollzugsrechtlicher Regelungsgegenstand",
      "Betrifft das Begehren die Regelung einer einzelnen Angelegenheit beim Strafvollzug oder dem Vollzug einer freiheitsentziehenden Maßregel? Welches Bundes- oder Landesvollzugsrecht ist anwendbar?",
    ),
    choice(
      "Begehren",
      "Was soll das Gericht überprüfen?",
      b(
        "Belastende Maßnahme",
        c(
          "Maßnahme",
          "Welche konkret auf die einzelne vollzugsrechtliche Angelegenheit bezogene Regelung soll überprüft werden?",
        ),
      ),
      b(
        "Begehrte Maßnahme",
        c(
          "Ablehnung oder Unterlassen",
          "Welche konkrete Maßnahme soll die Vollzugsbehörde treffen und wann hat sie deren Erlass abgelehnt oder unterlassen?",
        ),
      ),
    ),
    c(
      "Antragsbefugnis",
      "Welche mögliche Verletzung eines eigenen Rechts durch die Maßnahme, Ablehnung oder Unterlassung wird nachvollziehbar geltend gemacht?",
    ),
  );
  add(
    "UVgO",
    "1",
    "Anwendungsbereich der Unterschwellenvergabeordnung",
    "die UVgO für den konkreten Beschaffungsvorgang anzuwenden ist",
    "Die Vergabe fällt nach dem festgestellten Anwendungsbefehl in den sachlichen Anwendungsbereich der UVgO.",
    c(
      "Anwendungsbefehl",
      "Welche Bundes- oder Landesvorschrift, haushaltsrechtliche Verwaltungsvorschrift oder einbezogene Zuwendungsbedingung bindet den Auftraggeber zur maßgeblichen Zeit? Welche Abweichungen enthält sie?",
    ),
    c(
      "Liefer- oder Dienstleistungsauftrag",
      "Welcher öffentliche Liefer- oder Dienstleistungsauftrag oder welche entsprechende Rahmenvereinbarung ist Gegenstand der Beschaffung?",
    ),
    c(
      "Unterschwellenbereich",
      "Welcher zum maßgeblichen Zeitpunkt geschätzte Auftragswert ohne Umsatzsteuer bleibt unter dem einschlägigen Schwellenwert nach § 106 GWB? Sind Optionen, Laufzeit und gegebenenfalls Lose berücksichtigt?",
    ),
    c(
      "Kein Ausschluss",
      "Warum liegt keine der in § 1 Abs. 2 UVgO bezeichneten Ausnahmen nach §§ 107 bis 109, 116, 117 oder 145 GWB vor?",
    ),
  );
  add(
    "UVgO",
    "8",
    "Wahl der Verfahrensart",
    "der Auftraggeber die gewählte Verfahrensart für die konkrete Unterschwellenbeschaffung wählen darf",
    "Die gewählte Verfahrensart steht für das geprüfte Vorhaben nach der einschlägigen Regelung zur Verfügung.",
    c(
      "UVgO und Sonderregeln",
      "Welcher Anwendungsbefehl, welcher geschätzte Nettoauftragswert und welche abweichenden Verfahrensregeln sind für diese Vergabe maßgebend?",
      "UVgO:1",
    ),
    choice(
      "Verfahrensart",
      "Auf welchen Zulassungstatbestand stützt sich die Wahl?",
      b(
        "Öffentliche Ausschreibung",
        c(
          "Regelverfahren",
          "Sind eine öffentliche Ausschreibung vorgesehen und etwaige spezielle Vorgaben für diese Beschaffung beachtet?",
        ),
      ),
      b(
        "Beschränkte Ausschreibung mit Teilnahmewettbewerb",
        c(
          "Teilnahmewettbewerb",
          "Ist eine beschränkte Ausschreibung mit vorausgehendem Teilnahmewettbewerb vorgesehen und bleibt die Wahl nach den anwendbaren Regeln eröffnet?",
        ),
      ),
      b(
        "Beschränkte Ausschreibung ohne Teilnahmewettbewerb",
        c(
          "Ausnahmegrund",
          "Blieb eine öffentliche Ausschreibung ohne wirtschaftliches Ergebnis oder wäre der Aufwand aus den Gründen des Abs. 3 unverhältnismäßig? Gilt eine abweichende spezielle Regel?",
        ),
      ),
      b(
        "Verhandlungsvergabe nach § 8 Abs. 4",
        c(
          "Zulassungsgrund",
          "Welche konkrete Nummer des Abs. 4 oder wirksame abweichende Bestimmung ist durch die dokumentierten Umstände erfüllt? Welche Art der Beteiligung ist vorgesehen?",
        ),
      ),
      b(
        "Verhandlungsvergabe nach abweichender Bundesregel",
        c(
          "Adressat und Zeitraum",
          "Gilt die ab 1. Juli 2026 und bis zur Bekanntmachung einer neuen UVgO geltende Regelung BAnz AT 18.06.2026 B3 für den Bundesauftraggeber oder für den nach Ziff. II erfassten Zuwendungsempfänger?",
        ),
        c(
          "Wertgrenze und Verfahren",
          "Erfolgt die Verhandlungsvergabe ohne Teilnahmewettbewerb bis einschließlich 100.000 Euro netto oder mit Teilnahmewettbewerb bzw. mit Bekanntmachung im Unterschwellenbereich? Welche fortgeltenden Vorgaben sind zu beachten?",
        ),
      ),
    ),
  );
  add(
    "GWB",
    "106",
    "EU-Schwellenwert im Vergaberecht",
    "die Beschaffung den für den vierten Teil des GWB maßgeblichen Schwellenwert erreicht",
    "Die Wertvoraussetzung nach § 106 ist erfüllt. Zuweisung des Auftraggebers, sachlicher Anwendungsbereich und Ausnahmen sind eigenständig zu prüfen.",
    c(
      "Auftraggeber und Beschaffungsart",
      "Welche Kategorie nach Abs. 2 ist betroffen? Handelt es sich etwa um einen öffentlichen Auftrag, einen Sektorenauftrag oder eine Konzession?",
    ),
    c(
      "Maßgeblicher EU-Schwellenwert",
      "Welchen Schwellenwert ordnet die in Abs. 2 bezeichnete Richtlinie in der am Stichtag maßgeblichen Fassung für diese Art und diesen Auftraggeber an?",
    ),
    c(
      "Vergleich",
      "Erreicht oder überschreitet der methodisch geschätzte Auftrags- oder Vertragswert ohne Umsatzsteuer unter Einbeziehung der maßgeblichen Optionen, Laufzeiten und Lose diesen Schwellenwert?",
    ),
  );
  add(
    "GWB",
    "160",
    "Nachprüfungsantrag bei der Vergabekammer",
    "ein Nachprüfungsantrag nach § 160 hinsichtlich Antrag, Antragsbefugnis und Präklusion zulässig ist",
    "Die geprüften Zugangsvoraussetzungen des § 160 für die Nachprüfung sind dargelegt.",
    c(
      "Vergabe im Anwendungsbereich",
      "Welche Vergabe nach Teil 4 GWB und welche zuständige Vergabekammer betrifft der konkrete Antrag?",
      "GWB:106",
    ),
    c(
      "Antrag und Interesse",
      "Welches Unternehmen beantragt die Nachprüfung und wie belegt es sein Interesse am Auftrag oder der Konzession?",
    ),
    c(
      "Rechtsverletzung und drohender Schaden",
      "Welche Verletzung eines eigenen Rechts nach § 97 Abs. 6 durch einen Vergabefehler wird mit bereits eingetretenem oder drohendem Schaden dargelegt? Greift die spezielle Grenze des Abs. 2 Satz 2 zum Bundestariftreuegesetz?",
    ),
    choice(
      "Rüge und Präklusion",
      "Welche Regel des Abs. 3 gilt für diesen Antrag?",
      b(
        "Regelfall",
        c(
          "Erkannte und erkennbare Verstöße",
          "Wurden bereits erkannte Verstöße binnen zehn Kalendertagen und aus Bekanntmachung oder Vergabeunterlagen erkennbare Verstöße bis zur maßgeblichen Bewerbungs- oder Angebotsfrist gerügt? Warum droht nach den einschlägigen Tatbeständen keine Präklusion?",
        ),
        c(
          "Nichtabhilfe und Missbrauch",
          "Sind nach einer Nichtabhilfemitteilung höchstens 15 Kalendertage bis zum Antrag vergangen und fehlt ein offensichtlicher Missbrauch im Sinne des Abs. 3 Nr. 5? Die Zehntagesrüge verändert die Frist des § 134 Abs. 2 nicht.",
        ),
      ),
      b(
        "Besonderer Feststellungsantrag",
        c(
          "Unwirksamkeitsgrund",
          "Geht es konkret um die Feststellung der Unwirksamkeit des Vertrags nach § 135 Abs. 1 Nr. 2, für die § 160 Abs. 3 Satz 1 nicht gilt? Welche eigene Frist nach § 135 ist gewahrt?",
        ),
      ),
    ),
  );
  add(
    "GWB",
    "171",
    "Sofortige Beschwerde in Vergabesachen",
    "gegen die Entscheidung oder Untätigkeit der Vergabekammer die sofortige Beschwerde statthaft ist",
    "Die sofortige Beschwerde ist nach § 171 dem Grunde nach eröffnet und das Beschwerdegericht bestimmt. Frist und Form sind nach § 172 zu prüfen.",
    c(
      "Beteiligter und Beschwer",
      "Wer war am Verfahren vor der Vergabekammer beteiligt und inwiefern ist der Beteiligte durch den Verfahrensausgang beschwert?",
    ),
    choice(
      "Ausgangspunkt",
      "Liegt eine Entscheidung der Vergabekammer vor?",
      b(
        "Entscheidung",
        c(
          "Angegriffene Entscheidung",
          "Welche Entscheidung der Vergabekammer soll durch die sofortige Beschwerde überprüft werden?",
        ),
      ),
      b(
        "Keine rechtzeitige Entscheidung",
        c(
          "Fristablauf",
          "Ist die Frist des § 167 Abs. 1 einschließlich etwaiger zulässiger Verlängerung ohne Entscheidung abgelaufen, sodass der Antrag als abgelehnt gilt?",
        ),
      ),
    ),
    c(
      "Zuständiges Gericht",
      "Welches für den Sitz der Vergabekammer zuständige Oberlandesgericht oder abweichend durch Verordnung bestimmte Gericht entscheidet?",
    ),
  );
})();
