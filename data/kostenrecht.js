// Zuständigkeit, Kostenhaftung und einzelne Gebührenpositionen sind getrennte Prüfziele.
(() => {
  "use strict";
  const laws = {
    GVG: {},
    RVG: {},
    GKG: {},
    FamGKG: {},
    GNotKG: {},
    GvKostG: {},
    JVEG: {},
  };
  const c = (label, question, ref) =>
    ref ? { label, question, ref } : { label, question };
  const b = (label, ...checks) => ({ label, checks });
  const choice = (label, question, ...branches) => ({
    label,
    question,
    branches,
  });
  function add(law, id, title, proposition, conclusion, ...checks) {
    (laws[law][id] ||= []).push({
      title,
      obersatz: "Zu prüfen ist, ob " + proposition + ".",
      conclusion,
      checks,
    });
  }
  const gvg = (...args) => add("GVG", ...args);
  const rvg = (...args) => add("RVG", ...args);
  const gkg = (...args) => add("GKG", ...args);
  const fam = (...args) => add("FamGKG", ...args);
  const notar = (...args) => add("GNotKG", ...args);
  const voll = (...args) => add("GvKostG", ...args);
  const jveg = (...args) => add("JVEG", ...args);

  gvg(
    "13",
    "Ordentlicher Rechtsweg in einer bürgerlichen Rechtsstreitigkeit",
    "für den Streit der ordentliche Rechtsweg eröffnet ist",
    "Die Voraussetzungen des ordentlichen Rechtswegs sind für die eingeordnete Streitigkeit dargelegt.",
    c(
      "Bürgerliche Rechtsstreitigkeit",
      "Welche Rechtsnatur hat das Rechtsverhältnis, aus dem das konkrete Begehren abgeleitet wird?",
    ),
    c(
      "Sonderzuweisung",
      "Warum ist der Streit keinem anderen Gerichtszweig oder einer Verwaltungsbehörde zugewiesen?",
    ),
  );
  const civil = c(
    "Bürgerliche Rechtsstreitigkeit",
    "Welcher Streitgegenstand soll in einem Zivilverfahren der ordentlichen Gerichtsbarkeit entschieden werden?",
    "GVG:13",
  );
  const temporal = c(
    "Zeitlich anwendbares Zuständigkeitsrecht",
    "Wann wurde das Verfahren anhängig und welche Fassung gilt nach dem Übergangsrecht? Für vor dem 1. Januar 2026 anhängig gewordene Verfahren ist insbesondere § 44 EGGVG zu beachten.",
  );
  gvg(
    "23",
    "Amtsgericht oder Landgericht · Zuständigkeit des Amtsgerichts",
    "das Amtsgericht für die bürgerliche Rechtsstreitigkeit im ersten Rechtszug sachlich zuständig ist",
    "Die sachliche Zuständigkeit des Amtsgerichts ist nach der gewählten Alternative dargelegt.",
    civil,
    temporal,
    c(
      "Keine vorrangige Landgerichtszuständigkeit",
      "Warum greift keine streitwertunabhängige Zuweisung an das Landgericht ein, etwa nach § 71 Abs. 2 GVG oder einem Spezialgesetz?",
    ),
    choice(
      "Zuständigkeitsgrund",
      "Welche Zuweisung führt zum Amtsgericht?",
      b(
        "Streitwert nach Nr. 1",
        c(
          "Zuständigkeitsstreitwert",
          "Beträgt der nach dem Prozessrecht ermittelte Wert höchstens 10.000 Euro? Dieser Schwellenwert gilt nach der seit 1. Januar 2026 geltenden Fassung.",
        ),
      ),
      b(
        "Wohnraummiete",
        c(
          "Ausschließliche Zuweisung",
          "Geht es um Ansprüche aus einem Mietverhältnis über Wohnraum oder um dessen Bestand?",
        ),
      ),
      b(
        "Weitere Sonderzuweisung",
        c(
          "Gesetzlicher Tatbestand",
          "Welche konkrete Zuweisung nach § 23, etwa für eine Streitigkeit nach § 43 Abs. 2 WEG, greift unabhängig vom Streitwert?",
        ),
      ),
    ),
  );
  gvg(
    "71",
    "Sachliche Zuständigkeit des Landgerichts",
    "die Zivilkammer des Landgerichts im ersten Rechtszug sachlich zuständig ist",
    "Die sachliche Zuständigkeit des Landgerichts ist für den geprüften Streitgegenstand dargelegt.",
    civil,
    temporal,
    choice(
      "Zuweisung",
      "Woraus ergibt sich die Zuständigkeit?",
      b(
        "Allgemeine Zuständigkeit",
        c(
          "Keine Zuweisung an das Amtsgericht",
          "Übersteigt der Zuständigkeitsstreitwert in der geltenden Fassung 10.000 Euro oder liegt ein anderer Fall außerhalb der Amtsgerichtszuständigkeit vor? Greift keine streitwertunabhängige Zuweisung an das Amtsgericht?",
        ),
      ),
      b(
        "Ausschließliche Landgerichtszuständigkeit",
        c(
          "Sondertatbestand",
          "Welche Nummer des § 71 Abs. 2 oder welches Spezialgesetz weist den Streit ohne Rücksicht auf seinen Wert dem Landgericht zu? Welche Tatsachen erfüllen gerade diesen Tatbestand?",
        ),
      ),
    ),
  );
  gvg(
    "23a",
    "Familiengericht oder freiwillige Gerichtsbarkeit",
    "die Angelegenheit nach § 23a vor das Amtsgericht gehört",
    "Die Zuständigkeit des Amtsgerichts ist nach der bezeichneten Zuweisung dargelegt.",
    choice(
      "Materie",
      "Um welche Angelegenheit geht es?",
      b(
        "Familiensache",
        c(
          "Gesetzliche Einordnung",
          "Weshalb handelt es sich um eine Familiensache nach dem FamFG? Für diese ist das Amtsgericht nach Abs. 1 Satz 2 ausschließlich zuständig.",
        ),
      ),
      b(
        "Freiwillige Gerichtsbarkeit",
        c(
          "Zugewiesenes Verfahren",
          "Welche Angelegenheit der freiwilligen Gerichtsbarkeit nach Abs. 2 liegt vor und weshalb ordnet kein Gesetz eine andere Zuständigkeit an?",
        ),
      ),
    ),
  );
  gvg(
    "17a",
    "Verweisung in den zuständigen Rechtsweg",
    "der Rechtsstreit nach § 17a Abs. 2 an ein Gericht des zulässigen Rechtswegs zu verweisen ist",
    "Die Voraussetzungen der Rechtswegverweisung sind dargelegt.",
    c(
      "Unzulässiger Rechtsweg",
      "Welches Begehren wurde in welchem Rechtsweg erhoben und warum eröffnet das Gesetz hierfür einen anderen Rechtsweg?",
      "GVG:13",
    ),
    c(
      "Keine entgegenstehende Bindung",
      "Besteht eine bindende rechtskräftige Vorabentscheidung oder eine bindende frühere Verweisung über den Rechtsweg? Warum steht sie der begehrten Verweisung nicht entgegen?",
    ),
    c(
      "Anhörung und Zielgericht",
      "Wurden die Parteien angehört und ist das zuständige Zielgericht unter Beachtung eines Wahlrechts des Klägers oder Antragstellers bestimmt?",
    ),
  );
  gvg(
    "72",
    "Landgericht als Rechtsmittelgericht",
    "das Landgericht für die Berufung oder Beschwerde gegen die Entscheidung des Amtsgerichts zuständig ist",
    "Das Landgericht ist für das bezeichnete Rechtsmittel zuständig.",
    c(
      "Ausgangsentscheidung",
      "Welches Amtsgericht hat in welcher bürgerlichen Rechtsstreitigkeit entschieden und welches Rechtsmittel ist betroffen?",
    ),
    c(
      "Abgrenzung zum Oberlandesgericht",
      "Weshalb weist § 119 oder eine andere Vorschrift das Rechtsmittel nicht dem Oberlandesgericht zu?",
    ),
    c(
      "Örtliche Konzentration",
      "Ist gegebenenfalls eine besondere Zuweisung bei Wohnungseigentumssachen nach Abs. 2 beachtet?",
    ),
  );
  gvg(
    "119",
    "Oberlandesgericht als Rechtsmittelgericht",
    "das Oberlandesgericht nach § 119 Abs. 1 über das Rechtsmittel entscheidet",
    "Das Oberlandesgericht ist der nach § 119 zuständige Rechtsmittelzug.",
    choice(
      "Ausgangsgericht",
      "Welche Entscheidung soll überprüft werden?",
      b(
        "Amtsgericht",
        c(
          "Erfasste Beschwerde",
          "Betrifft die Beschwerde eine Entscheidung des Familiengerichts oder der freiwilligen Gerichtsbarkeit außerhalb der Ausnahmen für Freiheitsentziehung und Betreuung?",
        ),
      ),
      b(
        "Landgericht",
        c(
          "Berufung oder Beschwerde",
          "Liegt eine Entscheidung des Landgerichts vor, gegen die eine Berufung oder Beschwerde zum Oberlandesgericht in Betracht kommt?",
        ),
      ),
    ),
  );

  const mandate = c(
    "Auftrag und Angelegenheit",
    "Wer hat welchen anwaltlichen Auftrag für welche Angelegenheit erteilt und welche Tätigkeit ist daraufhin erfolgt?",
  );
  const rvgVersion = c(
    "Anwendbare Fassung",
    "Welche Zeitpunkte von unbedingtem Auftrag, Beiordnung oder Bestellung sind nach § 60 für die Vergütung in derselben Angelegenheit maßgebend?",
    "RVG:60",
  );
  rvg(
    "2",
    "Gesetzliche Anwaltsvergütung bestimmen",
    "die anwaltliche Vergütung nach dem gewählten Gebührentatbestand und Wertmaßstab zu bestimmen ist",
    "Die Voraussetzungen für den Ansatz der bezeichneten gesetzlichen Vergütungsposition sind dargelegt.",
    mandate,
    rvgVersion,
    c(
      "Einschlägige VV-Position",
      "Welche Nummer der Anlage 1 erfasst die Tätigkeit? Sind Vorbemerkungen, Abgeltung, Ermäßigung und Anrechnung berücksichtigt?",
      "RVG:Anlage 1",
    ),
    choice(
      "Gebührenart",
      "Nach welchem Maßstab wird diese Position bemessen?",
      b(
        "Wertgebühr",
        c(
          "Gegenstandswert und Satz",
          "Welche Wertgrundlage gilt für den gebührenpflichtigen Gegenstand und welcher Satz ist nach dem VV anzuwenden?",
          "RVG:13",
        ),
      ),
      b(
        "Betragsrahmen oder fester Betrag",
        c(
          "Gebührenhöhe",
          "Welcher feste Betrag oder Rahmen ist vorgeschrieben und, bei einer Rahmengebühr, wie wird die konkrete Gebühr nach § 14 bestimmt?",
        ),
      ),
    ),
  );
  rvg(
    "8",
    "Fälligkeit der anwaltlichen Vergütung",
    "die entstandene anwaltliche Vergütung fällig geworden ist",
    "Die bezeichnete Vergütung ist nach § 8 Abs. 1 fällig.",
    mandate,
    choice(
      "Fälligkeitsgrund",
      "Welches Ereignis ist eingetreten?",
      b(
        "Abschluss des Auftrags",
        c(
          "Erledigung oder Beendigung",
          "Wann war der Auftrag erledigt oder die betreffende Angelegenheit beendet?",
        ),
      ),
      b(
        "Gerichtliches Verfahren",
        c(
          "Besonderer Zeitpunkt",
          "Ist eine Kostenentscheidung ergangen, der Rechtszug beendet oder ruht das Verfahren seit mehr als drei Monaten?",
        ),
      ),
    ),
  );
  rvg(
    "9",
    "Angemessener Vergütungsvorschuss",
    "der Rechtsanwalt einen Vorschuss von seinem Auftraggeber verlangen kann",
    "Für die entstandenen und voraussichtlichen Gebühren und Auslagen kommt ein angemessener Vorschuss in Betracht.",
    mandate,
    c(
      "Bemessung",
      "Welche voraussichtlichen oder schon entstandenen Gebühren und Auslagen tragen den Betrag unter Berücksichtigung bereits geleisteter Vorschüsse?",
    ),
  );
  rvg(
    "10",
    "Mitgeteilte anwaltliche Kostenberechnung",
    "die Kostenberechnung die Voraussetzungen der Einforderung nach § 10 erfüllt",
    "Eine den geprüften Anforderungen entsprechende Berechnung ist dem Auftraggeber mitgeteilt worden.",
    c(
      "Mitteilung in Textform",
      "Wann wurde dem Auftraggeber die Berechnung durch den Rechtsanwalt oder auf dessen Veranlassung in Textform mitgeteilt?",
    ),
    c(
      "Pflichtangaben",
      "Sind Gebühren und Auslagen mit Beträgen, Vorschüsse, kurze Tatbestandsbezeichnungen, VV-Nummern und bei Wertgebühren der Gegenstandswert angegeben?",
    ),
  );
  rvg(
    "13",
    "Tabellengebühr nach Gegenstandswert",
    "für die bezeichnete Gebührenposition die Wertgebühr nach § 13 anzusetzen ist",
    "Wertgrundlage, Gebührenstufe und einschlägiger Gebührensatz sind für die Gebührenberechnung bestimmt.",
    rvgVersion,
    c(
      "Gebührenwert",
      "Wie ergibt sich der Gegenstandswert und welche gerichtliche Wertfestsetzung ist gegebenenfalls bindend?",
      "RVG:32",
    ),
    c(
      "Tabellenstufe und Sonderregeln",
      "Welcher Betrag ergibt sich aus § 13 Abs. 1 oder Anlage 2? Sind der Sonderfall der unbestrittenen Kleinstforderung nach Abs. 2 und der Mindestbetrag nach Abs. 3 geprüft?",
    ),
    c(
      "Gebührensatz",
      "Welcher Satz des einschlägigen VV-Tatbestands ist auf die Tabellengebühr anzuwenden?",
      "RVG:Anlage 1",
    ),
  );
  rvg(
    "14",
    "Bemessung einer Rahmengebühr",
    "die bestimmte Rahmengebühr billigem Ermessen entspricht",
    "Die konkret bestimmte Rahmengebühr liegt nach den eingegebenen Faktoren innerhalb des gesetzlichen Ermessens.",
    c(
      "Gebührentatbestand",
      "Welche VV-Nummer eröffnet welchen Gebührenrahmen?",
    ),
    c(
      "Umstände des Mandats",
      "Wie wirken sich Umfang, Schwierigkeit, Bedeutung der Angelegenheit sowie Einkommen und Vermögen des Auftraggebers auf die Einordnung aus? Was folgt aus dem Haftungsrisiko?",
    ),
    c(
      "Festgelegte Höhe",
      "Welchen Betrag oder Satz legt der Rechtsanwalt innerhalb des Rahmens fest und weshalb trägt die Gesamtwürdigung gerade diese Bestimmung?",
    ),
  );
  rvg(
    "15",
    "Einmalige Abgeltung in derselben Angelegenheit",
    "die weitere Tätigkeit von einer bereits entstandenen Gebühr erfasst ist",
    "Die Gebühr ist in derselben Angelegenheit im geprüften Umfang bereits abgegolten.",
    c(
      "Dieselbe Angelegenheit",
      "Weshalb gehören die Tätigkeiten unter Berücksichtigung von Auftrag, Rahmen und innerem Zusammenhang zu derselben Angelegenheit? Greifen besondere Regeln der §§ 16 bis 19?",
    ),
    c(
      "Identischer Gebührentatbestand",
      "Welche Tätigkeit deckt die bereits entstandene Gebühr ab und weshalb lässt die neue Tätigkeit keinen weiteren gesonderten Tatbestand entstehen?",
    ),
  );
  rvg(
    "32",
    "Bindung an gerichtliche Wertfestsetzung",
    "der gerichtliche Gebührenwert auch für die anwaltlichen Gebühren maßgeblich ist",
    "Der gerichtliche Gebührenwert gilt für die wertgleichen Gegenstände auch für die Anwaltsgebühren.",
    c(
      "Gerichtlich festgesetzter Wert",
      "Hat das Gericht den für die Gerichtsgebühren maßgebenden Wert festgesetzt?",
    ),
    c(
      "Übereinstimmender Gegenstand",
      "Deckt die Festsetzung denselben Gegenstand der anwaltlichen Tätigkeit ab und gibt es keine abweichende Wertregel?",
    ),
  );
  rvg(
    "34",
    "Vergütung einer Beratung",
    "für die anwaltliche Beratung eine Vergütung nach § 34 Abs. 1 verlangt werden kann",
    "Die Grundlage der Beratungsvergütung ist nach der gewählten Alternative dargelegt.",
    c(
      "Beratungsauftrag",
      "Welcher mündliche oder schriftliche Rat oder welche Auskunft bildet einen eigenständigen Auftrag außerhalb einer anderen gebührenpflichtigen Tätigkeit? Greift keine Spezialgebühr nach Teil 2 Abschnitt 1 VV?",
    ),
    choice(
      "Vergütungsgrundlage",
      "Welche Grundlage bestimmt die Beratungsvergütung?",
      b(
        "Vereinbarung",
        c(
          "Vergütungsabrede",
          "Welche wirksame Vereinbarung bestimmt die Vergütung für die konkrete Beratung?",
        ),
      ),
      b(
        "Keine Vereinbarung",
        c(
          "Bürgerlich-rechtlicher Maßstab",
          "Welche Vergütung ist nach bürgerlichem Recht geschuldet? Beim Verbraucher sind die Höchstgrenzen von 250 Euro für Beratung bzw. Gutachten und 190 Euro für ein erstes Beratungsgespräch zu prüfen.",
        ),
      ),
    ),
  );
  rvg(
    "60",
    "Bisheriges Gebührenrecht bei Gesetzesänderung",
    "für die anwaltliche Vergütung in der betreffenden Angelegenheit das bisherige Recht anzuwenden ist",
    "Für die eingeordnete Angelegenheit ist nach der geprüften Übergangsregel das bisherige Recht maßgebend.",
    c(
      "Stichtag und Angelegenheit",
      "Wann trat die konkrete Vergütungsänderung in Kraft und welche Angelegenheit ist Gegenstand der Rechnung?",
    ),
    choice(
      "Zeitliche Anknüpfung",
      "Welche Beauftragung oder Beiordnung ist einschlägig?",
      b(
        "Unbedingter Auftrag",
        c(
          "Auftrag vor Stichtag",
          "War der unbedingte Auftrag zur Erledigung gerade derselben Angelegenheit bereits vor Inkrafttreten erteilt?",
        ),
      ),
      b(
        "Beiordnung oder Bestellung",
        c(
          "Wirksam vor Stichtag",
          "War ohne gleichzeitigen unbedingten Auftrag die Beiordnung oder Bestellung bereits vorher wirksam? Warum greift keine Neurechtsausnahme für eine erstmals später begonnene Angelegenheit?",
        ),
      ),
    ),
  );
  const vv = "Anlage 1";
  rvg(
    vv,
    "Geschäftsgebühr · VV 2300",
    "für die außergerichtliche Vertretung eine Geschäftsgebühr nach VV 2300 entstanden ist",
    "Der Ansatz einer Geschäftsgebühr nach VV 2300 ist mit dem geprüften Satz dargelegt.",
    mandate,
    c(
      "Geschäftsbesorgung",
      "Welches Betreiben des Geschäfts einschließlich der Information oder Mitwirkung bei der Gestaltung eines Vertrags ist von der außergerichtlichen Vertretung umfasst?",
    ),
    c(
      "Einschlägige Position",
      "Weshalb greifen weder die Sondertatbestände VV 2302/2303 noch die Beschränkung auf ein Schreiben einfacher Art nach VV 2301?",
    ),
    c(
      "Gebührensatz",
      "Welcher Satz zwischen 0,5 und 2,5 entspricht § 14? Über 1,3 setzt umfangreiche oder schwierige Tätigkeit voraus. Für Inkasso unbestrittener Forderungen gelten die engeren Grenzen der Anmerkung Abs. 2.",
      "RVG:14",
    ),
  );
  rvg(
    vv,
    "Verfahrensgebühr · VV 3100",
    "die Tätigkeit im gerichtlichen Verfahren die Verfahrensgebühr nach VV 3100 zum vollen Satz auslöst",
    "Der volle Satz der Verfahrensgebühr nach VV 3100 beträgt für den geprüften Gegenstand 1,3.",
    mandate,
    c(
      "Verfahrensauftrag und Tätigkeit",
      "Welches Betreiben des Geschäfts im Verfahren des Teils 3 Abschnitt 1 VV lässt sich dem Prozessauftrag zuordnen?",
    ),
    c(
      "Voller Tatbestand",
      "Weshalb greift weder VV 3102 noch ein Ermäßigungsfall nach VV 3101? Welche Vorbemerkungen betreffen den Gegenstand?",
    ),
  );
  rvg(
    vv,
    "Terminsgebühr · VV 3104",
    "die Terminsgebühr nach VV 3104 zum vollen Satz entstanden ist",
    "Die Voraussetzungen des vollen Gebührensatzes 1,2 nach VV 3104 sind dargelegt.",
    c(
      "Anwendungsbereich",
      "Liegt ein Verfahren nach Teil 3 Abschnitt 1 VV mit entsprechendem anwaltlichem Auftrag vor?",
    ),
    choice(
      "Auslösendes Ereignis",
      "Welcher Sachverhalt soll die Gebühr auslösen?",
      b(
        "Termin oder Besprechung",
        c(
          "Vorbemerkung 3 Abs. 3",
          "Welchen erfassten Termin oder welche Besprechung zur Vermeidung oder Erledigung des Verfahrens hat der Rechtsanwalt mit einem anderen Beteiligten als seinem Auftraggeber wahrgenommen?",
        ),
      ),
      b(
        "Tatbestand ohne Termin",
        c(
          "Gesetzlicher Auslöser",
          "Welcher Fall der Anmerkung zu VV 3104 Abs. 1 ist mit sämtlichen Voraussetzungen erfüllt, etwa eine gesetzlich bezeichnete Entscheidung ohne vorgeschriebene mündliche Verhandlung?",
        ),
      ),
    ),
    c(
      "Keine abweichende Gebühr",
      "Warum greifen weder ein reduzierter Tatbestand, insbesondere VV 3105, noch VV 3106 ein?",
    ),
  );
  rvg(
    vv,
    "Einigungsgebühr · VV 1000 Nr. 1",
    "die Einigung der Parteien eine Einigungsgebühr nach VV 1000 Nr. 1 auslöst",
    "Die Mitwirkung an der Einigung erfüllt die geprüften Voraussetzungen der Einigungsgebühr.",
    c(
      "Streit oder Ungewissheit",
      "Welches Rechtsverhältnis war streitig oder ungewiss und wie wird diese Lage durch den Vertrag beseitigt?",
    ),
    c(
      "Mitwirkung",
      "Wie hat der Anwalt am Abschluss oder an dafür ursächlichen Vertragsverhandlungen mitgewirkt?",
    ),
    c(
      "Gegenstand und Satz",
      "Weshalb handelt es sich weder um ein bloßes Anerkenntnis oder einen Verzicht auf den Hauptanspruch noch um eine reine Zahlungsvereinbarung? Welcher Satz gilt nach Stand des gerichtlichen Verfahrens, etwa nach VV 1003 oder 1004?",
    ),
  );

  const kv = c(
    "Verfahrensgebühr",
    "Welchen Tatbestand der Anlage 1 erfüllt das Verfahren nach Gericht, Instanz und Verlauf?",
    "GKG:Anlage 1",
  );
  gkg(
    "3",
    "Gerichtskosten im Zivilprozess einordnen",
    "der bezeichnete Kostenansatz nach dem GKG auf die gewählte Position gestützt werden kann",
    "Der geprüfte Ansatz ist der bezeichneten GKG-Position zugeordnet. Kostenschuld und Fälligkeit werden gesondert geprüft.",
    c(
      "Verfahren und Gebührenrecht",
      "Fällt die konkrete Angelegenheit in den Anwendungsbereich des GKG und welche Fassung gilt nach dem Übergangsrecht?",
    ),
    choice(
      "Art des Ansatzes",
      "Was soll angesetzt werden?",
      b(
        "Wertgebühr",
        kv,
        c(
          "Streitwert",
          "Welcher Gebührenstreitwert und welcher daraus nach § 34 ermittelte Tabellenbetrag gelten im betreffenden Rechtszug?",
          "GKG:48",
        ),
      ),
      b(
        "Festgebühr oder Auslage",
        c(
          "Gesetzlicher Betrag",
          "Welche konkrete Position des Kostenverzeichnisses trägt den festen Betrag oder die tatsächlich entstandene Auslage und in welcher Höhe?",
        ),
      ),
    ),
  );
  gkg(
    "34",
    "Wertgebühr nach Streitwert bestimmen",
    "die angesetzte Gerichtsgebühr für den festgestellten Streitwert nach der maßgeblichen Tabelle zutreffend berechnet ist",
    "Die angesetzte Wertgebühr entspricht nach den bestätigten Angaben der maßgeblichen Gebührenstufe und dem einschlägigen Satz.",
    c(
      "Gebührenrecht und Kostenposition",
      "Gilt für diesen Rechtszug nach dem Übergangsrecht die gewählte Fassung des GKG und schreibt das Kostenverzeichnis für die konkrete Tätigkeit eine Wertgebühr vor?",
      "GKG:71",
    ),
    c(
      "Maßgebender Streitwert",
      "Ist der für die konkrete Tätigkeit maßgebliche Gebührenstreitwert nach den einschlägigen Wertvorschriften oder einer bindenden Festsetzung bestimmt?",
      "GKG:48",
    ),
    c(
      "Tabellenstufe",
      "Wurde die einfache Gebühr in der maßgeblichen Wertstufe nach Absatz 1 ermittelt, innerhalb der abgedruckten Wertspanne gegebenenfalls durch Ablesen aus Anlage 2?",
      "GKG:Anlage 2",
    ),
    c(
      "Gebührensatz und Betrag",
      "Ergibt die einfache Gebühr multipliziert mit dem nach dem Kostenverzeichnis anwendbaren Satz, unter Beachtung von Mindestbetrag und Rundung nach Absatz 2, den angesetzten Betrag?",
      "GKG:Anlage 1",
    ),
  );
  gkg(
    "6",
    "Fälligkeit der gerichtlichen Verfahrensgebühr",
    "die Verfahrensgebühr nach § 6 fällig ist",
    "Das gesetzliche Fälligkeitsereignis ist für die geprüfte Gebühr eingetreten.",
    kv,
    choice(
      "Fälligkeitsereignis",
      "Welches Ereignis schreibt das Gesetz für dieses Verfahren vor?",
      b(
        "Einreichung",
        c(
          "Erfasstes Verfahren",
          "In welchem in Abs. 1 genannten Verfahren ist die verfahrenseinleitende Erklärung ordnungsgemäß eingereicht oder zu Protokoll abgegeben worden?",
        ),
      ),
      b(
        "Zulassung des Rechtsmittels",
        c(
          "Zulassung",
          "Wann hat das Rechtsmittelgericht das Rechtsmittel zugelassen?",
        ),
      ),
      b(
        "Entscheidung oder gerichtliche Handlung",
        c(
          "Besonderer Tatbestand",
          "Welche vorausgesetzte Entscheidung oder Handlung ist nach Abs. 2 erfolgt?",
        ),
      ),
    ),
  );
  gkg(
    "12",
    "Gerichtskostenvorschuss vor Zustellung",
    "die Zustellung der Klage grundsätzlich von der vorherigen Zahlung abhängt",
    "Für die bezeichnete Zustellung gilt im geprüften Fall die Vorschussregel des § 12 Abs. 1.",
    c(
      "Bürgerliche Rechtsstreitigkeit",
      "Welche Klage soll zugestellt werden und ist eine Gebühr für das Verfahren im Allgemeinen geschuldet?",
    ),
    c(
      "Vorschusshöhe",
      "Welche Verfahrensgebühr ist anhand des maßgeblichen Streitwerts zu entrichten?",
      "GKG:3",
    ),
    c(
      "Ausnahmen",
      "Weshalb greifen weder die Ausnahmen des § 12 Abs. 2 noch die Ausnahmen von der Vorleistungspflicht nach § 14, etwa bei Prozesskostenhilfe, ein?",
    ),
  );
  gkg(
    "22",
    "Kostenschuld des Antragstellers",
    "die Person nach § 22 Abs. 1 die Gerichtskosten des Rechtszugs schuldet",
    "Die Antragstellerhaftung gegenüber der Staatskasse ist für den geprüften Rechtszug dargelegt.",
    c(
      "Erfasster Rechtszug",
      "Welches von Abs. 1 erfasste Verfahren ist betroffen? Welche gesetzliche Ausnahme kommt in Betracht?",
    ),
    c(
      "Antragsteller",
      "Wer hat diesen Rechtszug beantragt? Bei vorangegangenem Mahnverfahren ist die Zuordnung zum Antrag auf Mahn-, Vollstreckungs- oder Europäischen Zahlungsbefehl zu prüfen.",
    ),
    c(
      "Fortbestand",
      "Welche Folgen haben eine etwaige Zurückverweisung oder die Regeln für arbeitsgerichtliche Verfahren nach Abs. 2?",
    ),
  );
  gkg(
    "29",
    "Weitere Kostenschuldner",
    "die Person nach § 29 Gerichtskosten schuldet",
    "Ein gesetzlicher Grund für die Kostenhaftung gegenüber der Staatskasse ist dargelegt.",
    choice(
      "Haftungsgrund",
      "Woraus wird die Kostenschuld hergeleitet?",
      b(
        "Entscheidung",
        c(
          "Kostenauferlegung",
          "Welche gerichtliche oder staatsanwaltschaftliche Entscheidung legt gerade dieser Person die Kosten in welchem Umfang auf?",
        ),
      ),
      b(
        "Übernahme",
        c(
          "Erklärung oder Vergleich",
          "Wann wurden die Kosten vor Gericht oder durch eine dem Gericht mitgeteilte Erklärung bzw. einen Vergleich in welchem Umfang übernommen?",
        ),
      ),
      b(
        "Gesetzliche Haftung",
        c(
          "Haftung für einen anderen",
          "Welche Vorschrift begründet die Haftung gerade für die Kostenschuld des anderen?",
        ),
      ),
      b(
        "Vollstreckung",
        c(
          "Notwendige Vollstreckungskosten",
          "Welche notwendigen Kosten sind für die Zwangsvollstreckung gegen den Vollstreckungsschuldner entstanden?",
        ),
      ),
    ),
  );
  gkg(
    "43",
    "Nebenforderung im Gebührenstreitwert",
    "die Nebenforderung bei der Wertberechnung außer Betracht bleibt",
    "Die zusammen mit der Hauptforderung geltend gemachte Nebenforderung erhöht den Gebührenstreitwert nicht.",
    c(
      "Abhängigkeit vom Hauptanspruch",
      "Welche Früchte, Nutzungen, Zinsen oder Kosten werden lediglich als Nebenforderung zum Hauptanspruch beansprucht?",
    ),
    c(
      "Gemeinsam betroffen",
      "Ist die zugehörige Hauptforderung im betrachteten Verfahrensabschnitt noch Streitgegenstand?",
    ),
  );
  gkg(
    "45",
    "Zusammenrechnung von Klage und Widerklage",
    "die Werte von Klage und Widerklage nach § 45 Abs. 1 Satz 1 zu addieren sind",
    "Die Werte der Ansprüche sind nach der geprüften Einordnung zusammenzurechnen.",
    c(
      "Gemeinsame Verhandlung",
      "Welche Ansprüche werden in Klage und Widerklage in demselben Prozess verhandelt?",
    ),
    c(
      "Verschiedene Gegenstände",
      "Weshalb betrifft die Entscheidung wirtschaftlich verschiedene Gegenstände? Bei demselben Gegenstand ist allein der höhere Wert maßgebend.",
    ),
  );
  gkg(
    "48",
    "Gebührenstreitwert in bürgerlichen Rechtsstreitigkeiten",
    "der Gebührenstreitwert nach § 48 zu bestimmen ist",
    "Der maßgebliche Bewertungsweg ist für den geprüften Streitgegenstand bestimmt.",
    c(
      "Geltungsbereich und Zeitpunkt",
      "Welche zivilrechtlichen Anträge sind für welchen Rechtszug zu bewerten? Sind speziellere Wertregeln und der Zeitpunkt nach § 40 berücksichtigt?",
    ),
    choice(
      "Gegenstand",
      "Wie ist der geltend gemachte Anspruch einzuordnen?",
      b(
        "Vermögensrechtlicher Anspruch",
        c(
          "Wirtschaftlicher Wert",
          "Welcher Wert ergibt sich nach den für Zuständigkeit oder Rechtsmittel geltenden Prozessvorschriften und den kostenrechtlichen Sonderregeln einschließlich anzuwendender Höchstwerte?",
        ),
      ),
      b(
        "Nichtvermögensrechtlicher Anspruch",
        c(
          "Ermessensbewertung",
          "Wie wirken Umfang, Bedeutung und Vermögens- und Einkommensverhältnisse auf den Wert innerhalb der gesetzlichen Grenzen?",
        ),
      ),
      b(
        "Verbindung beider Arten",
        c(
          "Verhältnis der Ansprüche",
          "Ist der vermögensrechtliche Anspruch aus dem nichtvermögensrechtlichen hergeleitet und welcher der beiden hat nach Abs. 3 den höheren Wert?",
        ),
      ),
    ),
  );
  gkg(
    "66",
    "Erinnerung gegen den Kostenansatz",
    "der angegriffene Kostenansatz mit der Erinnerung nach § 66 Abs. 1 überprüft werden kann",
    "Der bezeichnete Kostenansatz kann vor dem zuständigen Gericht mit der Erinnerung überprüft werden.",
    c(
      "Anfechtungsgegenstand",
      "Wendet sich der Einwand gegen den Kostenansatz, etwa Gebührenposition, angewandten Satz oder Rechenfehler? Eine Streitwertfestsetzung kann einen eigenen Rechtsbehelf nach § 68 erfordern.",
    ),
    c(
      "Berechtigung und Zuständigkeit",
      "Wendet sich der Kostenschuldner oder die Staatskasse an das nach § 66 Abs. 1 zuständige Gericht?",
    ),
  );
  gkg(
    vv,
    "Zivilprozess erster Instanz · KV 1210",
    "für das erstinstanzliche Prozessverfahren die unermäßigte Gebühr nach KV 1210 anzusetzen ist",
    "Für den geprüften Gegenstand beträgt die allgemeine Verfahrensgebühr nach KV 1210 das 3,0-Fache der einschlägigen Wertgebühr.",
    c(
      "Ordentliches erstinstanzliches Prozessverfahren",
      "Welches Zivilverfahren vor Amts- oder Landgericht fällt unter Teil 1 Hauptabschnitt 2 Abschnitt 1 des Kostenverzeichnisses?",
    ),
    c(
      "Keine Ermäßigung",
      "Warum ist das gesamte Verfahren nicht in einer nach KV 1211 oder einer sonstigen Spezialregel gebührenermäßigenden Weise beendet worden?",
    ),
    c(
      "Wertgrundlage",
      "Auf welchen für das Verfahren maßgeblichen Gebührenstreitwert und gegebenenfalls welchen angerechneten Gebührenbetrag ist abzustellen?",
      "GKG:48",
    ),
  );
  gkg(
    vv,
    "Ermäßigung bei Verfahrensbeendigung · KV 1211",
    "sich die Gebühr nach KV 1210 gemäß KV 1211 auf 1,0 ermäßigt",
    "Der Gebührensatz für das Verfahren nach KV 1210 ist im geprüften Fall auf 1,0 ermäßigt.",
    c(
      "Gesamtes Verfahren beendet",
      "Wann und mit welchen Prozesshandlungen oder Entscheidungen endete das gesamte unter KV 1210 fallende Verfahren?",
    ),
    choice(
      "Ermäßigungsgrund",
      "Welche Art der Beendigung trägt die Ermäßigung?",
      b(
        "Rücknahme",
        c(
          "Rechtzeitige Beendigung",
          "Ist die Klage innerhalb der für die konkrete Verfahrensart in Nr. 1 bestimmten Grenze zurückgenommen worden oder greift ein gleichgestellter Fall?",
        ),
      ),
      b(
        "Begünstigtes Urteil",
        c(
          "Urteilsart",
          "Liegt eines der in Nr. 2 genau bezeichneten Urteile vor?",
        ),
      ),
      b(
        "Gerichtlicher Vergleich",
        c(
          "Vergleich oder KapMuG-Beschluss",
          "Beendete ein gerichtlicher Vergleich oder ein Beschluss nach § 26 Abs. 3 KapMuG das Verfahren?",
        ),
      ),
      b(
        "Übereinstimmende Erledigung",
        c(
          "Kostenfolge",
          "Erfolgten Erledigungserklärungen nach § 91a ZPO und erging keine Kostenentscheidung oder folgte sie der mitgeteilten Einigung bzw. Kostenübernahme?",
        ),
      ),
    ),
    c(
      "Kein ausschließendes Vorereignis",
      "Sind insbesondere ein anderes vorausgegangenes Urteil, eine Entscheidung über den Sicherungsanordnungsantrag und ein früherer KapMuG-Musterentscheid ausgeschlossen?",
    ),
  );
  gkg(
    vv,
    "Mahnverfahren · KV 1100",
    "für das Mahnverfahren die Gebühr nach KV 1100 anzusetzen ist",
    "Der gesetzliche Gebührensatz für den Mahnantrag beträgt 0,5. In der geprüften aktuellen Fassung gilt ein Mindestbetrag von 38 Euro.",
    c(
      "Mahnantrag",
      "Wurde ein Antrag auf Erlass eines Mahnbescheids oder Europäischen Zahlungsbefehls gestellt?",
    ),
    c(
      "Gebührenwert und Fassung",
      "Welche Hauptforderung bestimmt den Gebührenwert, welche Gesetzesfassung gilt und welcher Betrag folgt aus Wertgebühr und Mindestbetrag?",
    ),
  );

  fam(
    "3",
    "Gerichtsgebühr in Familiensachen",
    "die Gerichtsgebühr nach FamGKG für das bezeichnete familiengerichtliche Verfahren entsteht",
    "Die Grundlage der geprüften familiengerichtlichen Gebührenposition ist dargelegt.",
    c(
      "Familiengerichtliches Verfahren",
      "Welches von § 1 erfasste Verfahren wird in welcher Instanz geführt?",
    ),
    c(
      "Gebührentatbestand",
      "Welche Position der Anlage 1 erfasst die Tätigkeit nach Verfahrensart und Ausgang?",
      "FamGKG:Anlage 1",
    ),
    c(
      "Gebührenhöhe",
      "Sieht die Position eine Festgebühr vor oder welcher Verfahrenswert und Satz sind für eine Wertgebühr nach § 28 maßgeblich?",
    ),
  );
  fam(
    "43",
    "Verfahrenswert einer Ehesache",
    "der Wert der Ehesache nach § 43 bestimmt werden kann",
    "Die gesetzlichen Bemessungsfaktoren der Ehesache sind bestimmt. Den Verfahrenswert setzt das Gericht nach Ermessen fest.",
    c(
      "Ehesache",
      "Welcher familiengerichtliche Antrag ist als Ehesache zu bewerten?",
    ),
    c(
      "Einkommen und Vermögen",
      "Welche Nettoeinkommen erzielten beide Ehegatten in drei Monaten und welche Vermögensverhältnisse sind erheblich?",
    ),
    c(
      "Weitere Umstände und Grenzen",
      "Welchen Einfluss haben Umfang und Bedeutung der Sache auf den Wert innerhalb von mindestens 3.000 und höchstens einer Million Euro?",
    ),
  );
  fam(
    "44",
    "Wert des Scheidungsverbunds",
    "die Werte von Ehesache und Folgesachen im Verbund nach § 44 zu verbinden sind",
    "Die einbezogenen Folgesachen sind im geprüften Umfang bei der Verbundbewertung berücksichtigt.",
    c(
      "Scheidungsverbund",
      "Welche Ehesache und welche Folgesachen bilden ein Verfahren?",
    ),
    c(
      "Wert der Ehesache",
      "Welcher eigenständige Wert ist für die Ehesache zugrunde zu legen?",
      "FamGKG:43",
    ),
    c(
      "Bewertung der Folgesachen",
      "Welche übrigen Werte sind hinzuzurechnen und welche Kindschaftssachen lösen den Zuschlag von je 20 Prozent, höchstens je 5.000 Euro aus? Ist eine Billigkeitsanpassung geboten?",
    ),
  );
  fam(
    "45",
    "Wert einer selbständigen Kindschaftssache",
    "der Regelwert des § 45 für die konkrete Kindschaftssache anzusetzen ist",
    "Für die eingeordnete Kindschaftssache greift der Regelwert von 5.000 Euro.",
    c(
      "Erfasster Gegenstand",
      "Welche Kindschaftssache des Abs. 1 liegt vor, etwa Sorge oder Umgang? Ist sie außerhalb der Verbundbewertung nach § 44 zu bewerten?",
    ),
    c(
      "Einheitlicher Gegenstand",
      "Welche Anträge bilden diese Kindschaftssache, auch wenn mehrere Kinder betroffen sind?",
    ),
    c(
      "Keine Billigkeitskorrektur",
      "Warum machen die besonderen Umstände des Einzelfalls eine Abweichung vom Regelwert nicht erforderlich?",
    ),
  );
  fam(
    "51",
    "Verfahrenswert wiederkehrenden Unterhalts",
    "der Verfahrenswert wiederkehrender Unterhaltsleistungen nach § 51 Abs. 1 und 2 bestimmt werden kann",
    "Der Leistungswert der ersten zwölf Monate und die hinzuzurechnenden fälligen Beträge sind nach dem geprüften Antrag bestimmt.",
    c(
      "Erfasste Familienstreitsache",
      "Welche Unterhaltssache oder sonstige den Unterhalt betreffende Familienstreitsache betrifft wiederkehrende Leistungen?",
    ),
    c(
      "Künftige Leistungen",
      "Welche Beträge sind für die ersten zwölf Monate ab Antrag gefordert und wie ist die Begrenzung durch den Gesamtbetrag zu beachten? Ist die Sonderregel für Mindestunterhalt einschlägig?",
    ),
    c(
      "Bereits fällige Beträge",
      "Welche Rückstände waren beim maßgeblichen Antrag, gegebenenfalls dem gleichgestellten Antrag auf Verfahrenskostenhilfe, fällig und sind hinzuzurechnen?",
    ),
  );
  fam(
    vv,
    "Ehesache erster Rechtszug · KV 1110",
    "die unermäßigte allgemeine Verfahrensgebühr in der Ehesache nach KV 1110 angesetzt wird",
    "Der volle Satz für das Hauptsacheverfahren im ersten Rechtszug beträgt 2,0.",
    c(
      "Hauptsacheverfahren",
      "Handelt es sich um eine Ehesache im ersten Rechtszug einschließlich ihrer erfassten Folgesachen?",
    ),
    c(
      "Regeltatbestand",
      "Weshalb verbleibt es unter Berücksichtigung insbesondere von KV 1111 beim vollen Satz nach KV 1110?",
    ),
    c(
      "Verfahrenswert",
      "Welcher Wert für Ehesache und gegebenenfalls Verbund ist maßgebend?",
      "FamGKG:44",
    ),
  );

  notar(
    "3",
    "Kosten in einer Notarsache zuordnen",
    "die einzelne Notarkostenposition nach dem GNotKG angesetzt werden kann",
    "Die geprüfte Position ist dem notariellen Kostentatbestand zugeordnet.",
    c(
      "Anwendungsbereich",
      "Welche Amtstätigkeit des Notars unterliegt dem GNotKG und welche Gesetzesfassung ist zeitlich einschlägig?",
    ),
    c(
      "Verzeichnistatbestand",
      "Welche Nummer des Kostenverzeichnisses erfasst das konkrete Geschäft einschließlich seiner Vorbemerkungen?",
      "GNotKG:Anlage 1",
    ),
    c(
      "Berechnungsart",
      "Ist ein Festbetrag bestimmt oder nach welchem Geschäftswert, welcher Tabelle, welchem Satz und welchem Mindestbetrag ist die Gebühr zu ermitteln?",
      "GNotKG:34",
    ),
  );
  notar(
    "19",
    "Einforderung der Notarkosten",
    "eine zur Einforderung geeignete notarielle Kostenberechnung mitgeteilt worden ist",
    "Die geprüften formalen Voraussetzungen der Kostenberechnung sind dargelegt.",
    c(
      "Mitteilung",
      "Wurde die Berechnung dem Kostenschuldner durch den Notar oder auf seine Veranlassung in Textform mitgeteilt?",
    ),
    c(
      "Pflichtangaben",
      "Sind Geschäft, KV-Nummern, Geschäftswert bei Wertgebühren, Einzelbeträge und gezahlte Vorschüsse gemäß Abs. 2 angegeben?",
    ),
    c(
      "Weitere Anforderungen",
      "Sind die für dieses Geschäft geltenden weiteren Angaben, etwa zur Kostensumme und den Wertvorschriften, berücksichtigt?",
    ),
  );
  notar(
    "29",
    "Kostenschuld gegenüber dem Notar",
    "die bezeichnete Person Notarkosten nach § 29 schuldet",
    "Die bezeichnete Person ist nach dem geprüften Haftungsgrund Kostenschuldner.",
    choice(
      "Grund der Kostenschuld",
      "Wie ist die Person mit dem Notargeschäft verbunden?",
      b(
        "Auftrag oder Antrag",
        c(
          "Zurechenbare Erklärung",
          "Wann und durch wen wurde für diese Person der Auftrag erteilt oder Antrag gestellt?",
        ),
      ),
      b(
        "Übernahme",
        c(
          "Erklärung gegenüber dem Notar",
          "Welche Erklärung gegenüber dem Notar übernimmt die konkrete Kostenschuld?",
        ),
      ),
      b(
        "Gesetzliche Haftung",
        c(
          "Haftungsnorm",
          "Aufgrund welcher gesetzlichen Vorschrift haftet die Person für die Kostenschuld eines anderen?",
        ),
      ),
    ),
  );
  notar(
    "34",
    "Wertgebühr nach Tabelle A oder B",
    "die ausgewählte Wertgebühr nach der einschlägigen Tabelle ermittelt ist",
    "Der Tabellenbetrag und die gesetzliche Bewertungsgrundlage sind für die ausgewählte Gebührenposition bestimmt.",
    c(
      "Geschäftswert",
      "Welchen Geschäftswert trägt die konkret anzuwendende Wertvorschrift?",
    ),
    c(
      "Tabelle und Satz",
      "Welche Tabelle weist die einschlägige KV-Nummer zu und mit welchem Satz wird ihr Betrag angesetzt?",
    ),
    c(
      "Tabellenstufe",
      "Welche Stufe der Anlage 2 oder Fortschreibung nach Abs. 2 ist für den Wert maßgebend? Welche Mindestbeträge oder andere Sondergrenzen enthält der Tatbestand?",
    ),
  );
  notar(
    "47",
    "Geschäftswert beim Kauf",
    "der Wert des Kaufgegenstands nach § 47 bestimmt ist",
    "Der Geschäftswert des Kaufgegenstands entspricht dem maßgeblichen Wert nach dem Vergleich mit dem Verkehrswert.",
    c(
      "Kaufgegenstand und Kaufpreis",
      "Welche Sache wird zu welchem vereinbarten Preis gekauft?",
    ),
    c(
      "Hinzurechnungen",
      "Welche vorbehaltenen Nutzungen und vom Käufer übernommenen oder ihm infolge der Veräußerung obliegenden Leistungen sind mit welchem Wert hinzuzurechnen?",
    ),
    c(
      "Verkehrswertvergleich",
      "Liegt der Verkehrswert nach § 46 höher als der so ermittelte Wert und ist er deshalb anzusetzen? Welcher Wert ergibt sich insgesamt?",
    ),
  );
  notar(
    "97",
    "Geschäftswert der Beurkundung eines Vertrags",
    "der Wert des zu beurkundenden Rechtsverhältnisses nach § 97 zu bestimmen ist",
    "Für die Beurkundung ist der geprüfte Wert des Rechtsverhältnisses maßgebend.",
    c(
      "Beurkundungsgegenstand",
      "Welches Rechtsverhältnis wird durch die beurkundeten Erklärungen begründet oder geändert und welche Sonderwertvorschriften gelten?",
    ),
    choice(
      "Vertragsgestaltung",
      "Welcher Bewertungsmaßstab ist einschlägig?",
      b(
        "Austausch von Leistungen",
        c(
          "Wertvergleich",
          "Was sind die Leistungen jeder Seite wert? Bei unterschiedlichen Werten ist der höhere Teil maßgebend.",
        ),
      ),
      b(
        "Änderung eines Rechtsverhältnisses",
        c(
          "Änderungsgegenstand",
          "Welches rechtsgeschäftliche Interesse ist von der Änderung betroffen und wie begrenzt der Wert des betroffenen Rechtsverhältnisses den Ansatz?",
        ),
      ),
      b(
        "Anderes Rechtsverhältnis",
        c(
          "Wert des Gegenstands",
          "Welcher Wert ist nach dem Inhalt des Rechtsverhältnisses und etwaigen ergänzenden Wertvorschriften maßgebend?",
        ),
      ),
    ),
  );
  notar(
    vv,
    "Notarielle Beurkundung eines Kaufvertrags · KV 21100",
    "für die Beurkundung eines Kaufvertrags der volle Satz nach KV 21100 zu erheben ist",
    "Die geprüfte Beurkundung fällt unter den Gebührensatz 2,0, mindestens 120 Euro.",
    c(
      "Vollendetes Beurkundungsverfahren",
      "Welchen Kaufvertrag hat der Notar im erteilten Auftrag beurkundet?",
    ),
    c(
      "Regelgebühr",
      "Weshalb gelten keine besondere Gebührenposition und keine Regel über ein vorzeitig beendetes Verfahren?",
    ),
    c(
      "Geschäftswert",
      "Welcher Wert folgt aus Kaufpreis, weiteren Leistungen und Verkehrswert für die Anwendung der Tabelle B?",
      "GNotKG:47",
    ),
  );
  voll(
    "3",
    "Gerichtsvollzieherauftrag abgrenzen",
    "mehrere Amtshandlungen zu demselben Auftrag gehören",
    "Die bezeichneten Amtshandlungen gelten im geprüften Umfang als ein Auftrag.",
    c(
      "Auftrag und Durchführung",
      "Welches Begehren wurde welchem Gerichtsvollzieher übermittelt und welche Amtshandlungen sind zu dessen Durchführung erforderlich?",
    ),
    c(
      "Besondere Auftragsregeln",
      "Warum gehören die Handlungen auch nach den Sonderregeln zu Zustellung, Vollstreckung, mehreren Schuldnern oder Gerichtsvollziehern und wiederholten Handlungen zu demselben Auftrag?",
    ),
  );
  voll(
    "9",
    "Gebühr für eine Gerichtsvollziehertätigkeit",
    "die betreffende Gebühr nach dem Kostenverzeichnis des GvKostG anzusetzen ist",
    "Der Gebührenansatz ist für die bezeichnete Amtshandlung dem richtigen Tatbestand zugeordnet.",
    c(
      "Amtsgeschäft",
      "Welcher konkrete Auftrag und welche erledigte oder gegebenenfalls nicht erledigte Amtshandlung sind Gegenstand des Ansatzes?",
      "GvKostG:3",
    ),
    c(
      "Kostenverzeichnis",
      "Welche Nummer des Kostenverzeichnisses erfasst diese Amtshandlung und welche Besonderheiten beeinflussen den Ansatz?",
      "GvKostG:Anlage",
    ),
  );
  voll(
    "13",
    "Kostenschuld für die Zwangsvollstreckung",
    "der Vollstreckungsschuldner die angesetzten Gerichtsvollzieherkosten nach § 13 schuldet",
    "Der Vollstreckungsschuldner schuldet die konkret erforderlichen Kosten der Zwangsvollstreckung.",
    c(
      "Schuldner und Vollstreckungsbezug",
      "Welche Amtshandlung ist der Vollstreckung gegen die bezeichnete Person zuzuordnen?",
    ),
    c(
      "Notwendige Kosten",
      "Welche nach dem Kostenverzeichnis entstandenen Gebühren und Auslagen waren für die Zwangsvollstreckung notwendig?",
      "GvKostG:9",
    ),
    c(
      "Keine Sonderzuweisung",
      "Weshalb greift keine abweichende gesetzliche Schuldnerzuweisung, etwa für Auslagen nach KV 714 und 715 oder einen vom Gericht erteilten Auftrag?",
    ),
  );
  voll(
    "Anlage",
    "Persönliche Zustellung · KV 100",
    "für die persönliche Zustellung durch den Gerichtsvollzieher KV 100 erfüllt ist",
    "Im geprüften Fall ist die persönliche Zustellung mit der Gebühr von 12 Euro nach dem hinterlegten Kostenverzeichnis anzusetzen.",
    c(
      "Auftrag",
      "Welche Zustellung im Parteibetrieb ist Gegenstand des Auftrags?",
    ),
    c(
      "Art und Durchführung",
      "Ist die persönliche Zustellung durch den Gerichtsvollzieher erfolgt und nach den Vorbemerkungen kostenpflichtig?",
    ),
    c(
      "Abgrenzung",
      "Warum greifen weder der Tatbestand der elektronischen oder sonstigen Zustellung noch eine Regel für die unerledigte Tätigkeit ein?",
    ),
  );
  jveg(
    "1",
    "Anwendungsbereich der Vergütung oder Entschädigung",
    "die herangezogene Person nach dem JVEG vergütet oder entschädigt wird",
    "Die Person und ihre Heranziehung fallen unter die geprüfte Anspruchsgruppe des JVEG.",
    c(
      "Heranziehende Stelle",
      "Welche von § 1 erfasste Stelle zog die Person zu welcher konkreten Aufgabe heran?",
    ),
    choice(
      "Anspruchsgruppe",
      "In welcher Eigenschaft wurde die Person tätig?",
      b(
        "Sachverständiger, Dolmetscher oder Übersetzer",
        c(
          "Vergütungsfähiger Auftrag",
          "Welche Leistung im Sinne von Abs. 1 Satz 1 Nr. 1 wurde durch den Auftrag veranlasst?",
          "JVEG:8",
        ),
      ),
      b(
        "Zeuge oder Dritter",
        c(
          "Entschädigungsfähige Tätigkeit",
          "Welche Heranziehung als Zeuge oder gesetzlich erfasster Dritter begründet eine Entschädigung?",
        ),
      ),
      b(
        "Ehrenamtlicher Richter",
        c(
          "Ehrenamtliche Richtertätigkeit",
          "Für welche von § 1 erfasste Tätigkeit ist eine Entschädigung vorgesehen?",
        ),
      ),
    ),
  );
  jveg(
    "2",
    "Frist zur Geltendmachung",
    "die Vergütung oder Entschädigung rechtzeitig geltend gemacht wurde",
    "Die gesetzliche Frist zur Geltendmachung ist für den geprüften Anspruch gewahrt.",
    c(
      "Anspruch und Fristbeginn",
      "Welches Ereignis nach Abs. 1 löste die Frist für die konkrete Leistung oder Heranziehung aus? Wurde über Frist und Fristbeginn belehrt?",
    ),
    c(
      "Geltendmachung und Empfänger",
      "Wann wurde der Anspruch bei der heranziehenden oder beauftragenden Stelle geltend gemacht?",
    ),
    c(
      "Fristlauf",
      "Wurde die Dreimonatsfrist oder eine rechtmäßig verlängerte Frist eingehalten? Bei Versäumung ist eine Wiedereinsetzung nach Abs. 2 eigenständig zu prüfen.",
    ),
  );
  jveg(
    "8",
    "Vergütung einer Sachverständigenleistung",
    "die durch die Heranziehung veranlassten Sachverständigenleistungen und Aufwendungen vergütungsfähig sind",
    "Die bezeichneten Vergütungsbestandteile sind für den Auftrag dargelegt.",
    c(
      "Sachverständigenauftrag",
      "Durch wen und für welche Aufgabe wurde der Sachverständige nach dem JVEG herangezogen?",
    ),
    c(
      "Honorartatbestand",
      "Welcher Ansatz nach §§ 9 bis 11 gilt für die konkrete Leistung und welche besondere Vergütungsregel ist zu berücksichtigen?",
      "JVEG:9",
    ),
    c(
      "Zeit oder Leistungsumfang",
      "Welcher Zeit- oder Leistungsumfang war erforderlich? Bei Stundenhonorar sind notwendige Reise- und Wartezeiten und die Rundung des Abs. 2 einzubeziehen.",
    ),
    c(
      "Weitere Bestandteile",
      "Welche gesondert erstattungsfähigen Fahrtkosten, Aufwandsentschädigungen oder sonstigen Aufwendungen sind angefallen und belegt?",
    ),
  );
  jveg(
    "9",
    "Stundenhonorar des Sachverständigen",
    "der gewählte Stundensatz für den Sachverständigen nach § 9 zutrifft",
    "Der tarifliche oder nach Ermessen zu bestimmende Stundensatz ist sachlich zugeordnet.",
    c(
      "Zeitvergütung",
      "Ist für die beauftragte Leistung Stundenhonorar vorgesehen und greift keine besondere Leistungsvergütung?",
    ),
    choice(
      "Sachgebiet",
      "Wie ist die beauftragte Leistung zuzuordnen?",
      b(
        "Aufgeführtes Sachgebiet",
        c(
          "Zuordnung laut Heranziehung",
          "Welche Entscheidung über die Heranziehung ordnet die Leistung einem Sachgebiet der Anlage 1 zu und welcher Stundensatz folgt daraus?",
        ),
      ),
      b(
        "Nicht aufgeführtes Sachgebiet",
        c(
          "Übliche Stundensätze",
          "Welche außergerichtlich und außerbehördlich üblichen Stundensätze tragen die Bemessung nach billigem Ermessen innerhalb der gesetzlichen Obergrenze?",
        ),
      ),
    ),
    c(
      "Mehrere Sachgebiete",
      "Ist gegebenenfalls die Regel des Abs. 2 für mehrere Sachgebiete oder Gutachtengegenstände berücksichtigt?",
    ),
  );
  jveg(
    "22",
    "Verdienstausfall eines Zeugen",
    "ein herangezogener Zeuge für tatsächlichen Verdienstausfall entschädigt werden kann",
    "Der nachgewiesene Verdienstausfall ist nach dem gesetzlichen Maßstab im geprüften Umfang entschädigungsfähig.",
    c(
      "Heranziehung und Ausfall",
      "Welche Zeugentätigkeit einschließlich erforderlicher Wege- und Wartezeiten hat welchen tatsächlichen Verdienstausfall verursacht?",
    ),
    c(
      "Zeit und Höchstbetrag",
      "Welche berücksichtigungsfähige Dauer und welcher regelmäßige Bruttoverdienst einschließlich Arbeitgeberanteilen ergeben sich, begrenzt auf höchstens 25 Euro je Stunde?",
    ),
    c(
      "Frist",
      "Wurde der Anspruch fristgerecht geltend gemacht oder eine Wiedereinsetzung gewährt?",
      "JVEG:2",
    ),
  );
  Object.assign((window.KLICK_PFADE ||= {}), laws);
})();
