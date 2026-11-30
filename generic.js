/* Wortlautgebundene Prüfungen und ergänzende Einzelschemata. */
(() => {
  "use strict";

  function check(label, question, ref) {
    return ref ? { label, question, ref } : { label, question };
  }

  function schema(title, obersatz, conclusion, checks) {
    return { title, obersatz, conclusion, checks };
  }

  // Die Bezeichnung der Variante begrenzt den geprüften Lebenssachverhalt.
  const studies = {
    "1": [
      schema("Beginn der Rechtsfähigkeit", "Der Mensch könnte nach § 1 BGB rechtsfähig geworden sein.", "Die Rechtsfähigkeit ist nach § 1 BGB eingetreten.", [
        check("Vollendete Geburt", "War die Geburt des Menschen zum maßgeblichen Zeitpunkt vollendet?"),
      ]),
    ],
    "2": [
      schema("Eintritt der Volljährigkeit", "Die Person könnte nach § 2 BGB volljährig sein.", "Die Person ist nach § 2 BGB volljährig.", [
        check("Lebensalter", "Hatte die Person am maßgeblichen Tag das 18. Lebensjahr vollendet?"),
      ]),
    ],
    "13": [
      schema("Verbrauchereigenschaft", "Die handelnde Person könnte bei diesem Rechtsgeschäft Verbraucher nach § 13 BGB sein.", "Die Person handelt bei diesem Rechtsgeschäft als Verbraucher.", [
        check("Natürliche Person", "Hat ein Mensch das Rechtsgeschäft im eigenen Namen oder durch einen Vertreter abgeschlossen?"),
        check("Zweck des Geschäfts", "Diente das Rechtsgeschäft überwiegend Zwecken außerhalb der gewerblichen und der selbständigen beruflichen Tätigkeit der Person? Welche Umstände beim Abschluss belegen das?"),
      ]),
    ],
    "90": [
      schema("Sacheigenschaft", "Der Gegenstand könnte eine Sache im Sinne des § 90 BGB sein.", "Der Gegenstand ist eine Sache im Sinne des § 90 BGB.", [
        check("Körperlicher Gegenstand", "Ist der Gegenstand körperlich und räumlich abgrenzbar?"),
        check("Abgrenzung zu Tieren", "Handelt es sich um einen anderen Gegenstand als ein Tier im Sinne von § 90a BGB?", "90a"),
      ]),
    ],
    "214": [
      schema("Leistungsverweigerung wegen Verjährung", "Der Schuldner könnte die verlangte Leistung nach § 214 Abs. 1 BGB verweigern.", "Der Schuldner kann die Leistung wegen Verjährung verweigern.", [
        check("Verjährter Anspruch", "War die für den Anspruch geltende Verjährungsfrist unter Berücksichtigung von Beginn, Hemmung und Neubeginn abgelaufen?", "194"),
        check("Einrede erhoben", "Hat sich der Schuldner gegenüber dem Gläubiger auf Verjährung berufen?"),
        check("Berufung zulässig", "Kann der Schuldner die Einrede im konkreten Fall wirksam ausüben, auch unter Berücksichtigung eines Verzichts oder treuwidrigen Verhaltens?", "242"),
      ]),
    ],
    "362": [
      schema("Erfüllung gegenüber dem Gläubiger", "Der Anspruch könnte nach § 362 Abs. 1 BGB durch Erfüllung erloschen sein.", "Der Anspruch ist im Umfang der bewirkten Leistung erloschen.", [
        check("Geschuldete Leistung", "Welche Leistung schuldete der Schuldner und deckt sich der bewirkte Erfolg mit dieser Leistung?"),
        check("Empfangszuständigkeit", "Wurde die Leistung an den für den Empfang zuständigen Gläubiger bewirkt?"),
        check("Zuordnung", "Ist die Leistung der geprüften Schuld zuzuordnen, bei mehreren Schulden nach der maßgeblichen Tilgungsreihenfolge?", "366"),
      ]),
    ],
    "535": [
      schema("Mietzahlung", "Der Vermieter könnte gegen den Mieter aus § 535 Abs. 2 BGB Anspruch auf Zahlung der vereinbarten Miete haben.", "Der Mietzahlungsanspruch ist dem Grunde nach entstanden.", [
        check("Mietvertrag", "Haben sich die Parteien wirksam über die zeitweise Gebrauchsüberlassung einer bestimmten Mietsache gegen Miete geeinigt?", "145"),
        check("Mietzeitraum", "War der geltend gemachte Zeitraum vom Mietverhältnis umfasst?"),
        check("Miethöhe", "Lässt sich die für diesen Zeitraum vereinbarte Miete beziffern?"),
      ]),
    ],
    "611a": [
      schema("Arbeitnehmereigenschaft", "Das Vertragsverhältnis könnte nach § 611a Abs. 1 BGB als Arbeitsvertrag einzuordnen sein.", "Das Vertragsverhältnis ist anhand der angegebenen Gesamtumstände als Arbeitsvertrag einzuordnen.", [
        check("Vertragliche Dienste", "Verpflichtete sich eine Person durch Vertrag zur Leistung von Arbeit im Dienste der anderen?"),
        check("Persönliche Abhängigkeit", "Überwiegen nach der Art der Tätigkeit die Umstände, die für weisungsgebundene, fremdbestimmte Arbeit in persönlicher Abhängigkeit sprechen? Welche Rolle spielen Inhalt, Durchführung, Zeit und Ort?"),
        check("Tatsächliche Durchführung", "Trägt die tatsächliche Durchführung des Vertrags diese Einordnung in der Gesamtbetrachtung?"),
      ]),
    ],
    "631": [
      schema("Werklohn", "Der Unternehmer könnte vom Besteller die vereinbarte Vergütung nach § 631 Abs. 1 BGB verlangen.", "Ein Werklohnanspruch ist dem Grunde nach entstanden. Die Fälligkeit richtet sich insbesondere nach § 641 BGB.", [
        check("Herstellung eines Werkes", "Haben sich die Parteien wirksam auf einen bestimmten, vom Unternehmer geschuldeten Erfolg geeinigt?", "145"),
        check("Vergütung", "Ist eine Vergütung vereinbart oder gilt sie nach den Umständen als stillschweigend vereinbart?", "632"),
      ]),
    ],
    "823": [
      schema("Schadensersatz bei eigenem Handeln", "Die verletzte Person könnte gegen den Handelnden einen Schadensersatzanspruch aus § 823 Abs. 1 BGB haben.", "Die Voraussetzungen einer Haftung aus § 823 Abs. 1 BGB sind für den erfassten Schaden erfüllt.", [
        check("Geschütztes Recht", "Wurde Leben, Körper, Gesundheit, Freiheit, Eigentum oder ein sonstiges absolutes Recht der anspruchstellenden Person verletzt?"),
        check("Handlung und Zurechnung", "Hat die in Anspruch genommene Person die Rechtsverletzung durch ihr eigenes Verhalten zurechenbar verursacht? Bei mittelbarer Verletzung kommt es auf die verletzte Verkehrspflicht an."),
        check("Rechtswidrigkeit", "Ist die Verletzung im konkreten Fall rechtswidrig, auch nach Prüfung von Rechtfertigungsgründen oder einer gebotenen Interessenabwägung?"),
        check("Verschulden", "Ist dem Handelnden wegen der Verletzung Vorsatz oder Fahrlässigkeit vorzuwerfen und war er verantwortlich?", "276"),
        check("Schaden und Zurechnung", "Ist aus der Verletzung ein nach Art und Höhe ersatzfähiger Schaden im Schutzbereich der Norm entstanden?", "249"),
      ]),
      schema("Schutzgesetzverletzung", "Ein Schadensersatzanspruch könnte sich aus § 823 Abs. 2 BGB in Verbindung mit einem Schutzgesetz ergeben.", "Die Haftung aus der geprüften Schutzgesetzverletzung ist dem Grunde nach begründet.", [
        check("Schutzgesetz", "Welche konkrete Norm schützt zumindest auch diese Personengruppe vor der eingetretenen Art von Schädigung?"),
        check("Gesetzesverstoß", "Hat die in Anspruch genommene Person den Tatbestand des Schutzgesetzes verwirklicht und rechtswidrig gehandelt?"),
        check("Verschulden", "Ist das für die Haftung erforderliche Verschulden gegeben, auch nach § 823 Abs. 2 Satz 2 BGB?"),
        check("Schaden", "Hat der Verstoß einen zurechenbaren Schaden im Schutzbereich der Norm verursacht?", "249"),
      ]),
    ],
    "854": [
      schema("Unmittelbarer Besitzerwerb", "Die Person könnte unmittelbaren Besitz nach § 854 Abs. 1 BGB erworben haben.", "Die Person hat unmittelbaren Besitz nach § 854 Abs. 1 BGB erworben.", [
        check("Sache", "An welcher konkreten Sache soll Besitz erworben worden sein?", "90"),
        check("Tatsächliche Gewalt", "Erlangte die Person nach der Verkehrsauffassung eine von einem Besitzwillen getragene tatsächliche Herrschaft über die Sache?"),
        check("Eigene Sachherrschaft", "Ist diese Herrschaft der Person selbst zuzuordnen? Bei einem Besitzdiener ist § 855 BGB zu beachten.", "855"),
      ]),
    ],
    "861": [
      schema("Wiedereinräumung des Besitzes", "Der frühere Besitzer könnte nach § 861 Abs. 1 BGB Wiedereinräumung des Besitzes verlangen.", "Die Voraussetzungen des Anspruchs auf Wiedereinräumung des Besitzes liegen vor.", [
        check("Früherer Besitz", "War die anspruchstellende Person Besitzer der Sache?", "854"),
        check("Besitzentziehung", "Hat sie den Besitz ohne ihren Willen durch eine gesetzlich nicht gestattete Handlung verloren?", "858"),
        check("Fehlerhafter Besitz des Gegners", "Besitzt der Anspruchsgegner der früheren Person gegenüber fehlerhaft, gegebenenfalls als Besitznachfolger nach § 858 Abs. 2 BGB?", "858"),
        check("Ausschluss und Erlöschen", "Besteht der Anspruch nach Prüfung des Ausschlusses in § 861 Abs. 2 und der Erlöschensgründe des § 864 BGB fort?", "864"),
      ]),
    ],
    "873": [
      schema("Rechtsänderung am Grundstück", "Das Grundstücksrecht könnte nach § 873 Abs. 1 BGB durch Einigung und Eintragung übergegangen oder geändert worden sein.", "Die Voraussetzungen der bezeichneten Rechtsänderung sind nach dem gewählten Erwerbstatbestand erfüllt.", [
        check("Dingliche Einigung", "Haben sich die Beteiligten wirksam über die konkrete Rechtsänderung geeinigt und bestand die Einigung bei Eintragung fort? Für Grundstückseigentum ist § 925 BGB zu prüfen.", "925"),
        check("Eintragung", "Ist gerade diese Rechtsänderung im Grundbuch eingetragen?"),
        check("Verfügungsbefugnis oder Erwerbsschutz", "War der Verfügende berechtigt, lag eine wirksame Verfügungsermächtigung vor oder greift ein gesondert geprüfter Erwerbsschutz?", "892"),
      ]),
    ],
    "894": [
      schema("Grundbuchberichtigung", "Die betroffene Person könnte vom Buchberechtigten nach § 894 BGB Zustimmung zur Grundbuchberichtigung verlangen.", "Der Anspruch auf Zustimmung zur bezeichneten Berichtigung ist dem Grunde nach begründet.", [
        check("Unrichtigkeit des Grundbuchs", "Weicht der Grundbuchinhalt hinsichtlich eines Rechts an dem Grundstück, eines Rechts daran oder einer Verfügungsbeschränkung von der wirklichen Rechtslage ab?"),
        check("Betroffenheit", "Ist das Recht des Anspruchstellers dadurch nicht oder unrichtig eingetragen oder durch die Eintragung einer nicht bestehenden Belastung oder Beschränkung beeinträchtigt?"),
        check("Richtiger Gegner", "Würde das vom Grundbuch ausgewiesene Recht des Gegners durch die verlangte Berichtigung betroffen?"),
      ]),
    ],
    "929": [
      schema("Übereignung durch Einigung und Übergabe", "Der Erwerber könnte das Eigentum an der beweglichen Sache nach § 929 Satz 1 BGB erworben haben.", "Das Eigentum ist nach dem geprüften Übereignungstatbestand übergegangen.", [
        check("Bewegliche Sache", "Bezieht sich die Verfügung auf eine bestimmte bewegliche Sache?", "90"),
        check("Dingliche Einigung", "Haben sich Veräußerer und Erwerber wirksam gerade über den Eigentumsübergang geeinigt?"),
        check("Übergabe", "Hat der Erwerber auf Veranlassung des Veräußerers Besitz erlangt, ohne dass beim Veräußerer Besitz verblieben ist?", "854"),
        check("Fortbestand der Einigung", "Bestand die dingliche Einigung im Zeitpunkt der Übergabe fort?"),
        check("Berechtigung oder Erwerbsschutz", "War die Verfügung durch den Berechtigten gedeckt oder sind die gesondert geprüften Voraussetzungen des gutgläubigen Erwerbs erfüllt?", "932"),
      ]),
      schema("Erwerber bereits im Besitz", "Der Erwerber könnte nach § 929 Satz 2 BGB ohne erneute Übergabe Eigentum erworben haben.", "Das Eigentum ist nach dem geprüften Erwerbstatbestand übergegangen.", [
        check("Bewegliche Sache im Besitz", "War der Erwerber im Zeitpunkt der Einigung bereits im Besitz der konkreten beweglichen Sache?", "854"),
        check("Dingliche Einigung", "Haben sich die Parteien wirksam über den Eigentumsübergang geeinigt?"),
        check("Berechtigung oder Erwerbsschutz", "War die Verfügung gedeckt oder liegen bei einem Nichtberechtigten auch die besonderen Voraussetzungen des § 932 Abs. 1 Satz 2 BGB vor?", "932"),
      ]),
    ],
    "932": [
      schema("Gutgläubiger Erwerb bei Übergabe", "Der Erwerber könnte trotz fehlenden Eigentums des Veräußerers nach §§ 929 Satz 1, 932 BGB Eigentum erworben haben.", "Der gutgläubige Erwerb ist nach den geprüften Voraussetzungen erfolgt.", [
        check("Verkehrsgeschäft", "Liegt eine rechtsgeschäftliche Veräußerung zwischen wirtschaftlich verschiedenen Personen vor?"),
        check("Übereignungstatbestand", "Sind dingliche Einigung und Übergabe nach § 929 Satz 1 BGB gegeben?", "929"),
        check("Guter Glaube", "War dem Erwerber beim maßgeblichen Erwerbszeitpunkt unbekannt und auch nicht infolge grober Fahrlässigkeit unbekannt, dass die Sache dem Veräußerer nicht gehörte?"),
        check("Kein Ausschluss nach § 935", "Ist die Sache nicht nach § 935 Abs. 1 BGB abhandengekommen oder greift eine der Ausnahmen in Absatz 2?", "935"),
      ]),
    ],
    "985": [
      schema("Herausgabe einer Sache", "Der Eigentümer könnte vom Besitzer nach § 985 BGB Herausgabe der Sache verlangen.", "Eigentum und Besitz tragen den Herausgabeanspruch aus § 985 BGB. Ein geltend gemachtes Recht zum Besitz ist nach § 986 BGB zu prüfen.", [
        check("Eigentum", "Ist die anspruchstellende Person zum maßgeblichen Zeitpunkt Eigentümer der konkreten Sache? Wie hat sie das Eigentum erlangt und behalten?"),
        check("Besitz", "Hat der Anspruchsgegner gegenwärtig unmittelbaren oder mittelbaren Besitz an dieser Sache?", "854"),
      ]),
    ],
    "1004": [
      schema("Beseitigung der Eigentumsbeeinträchtigung", "Der Eigentümer könnte vom Störer nach § 1004 Abs. 1 Satz 1 BGB Beseitigung der Beeinträchtigung verlangen.", "Der Vortrag trägt einen Beseitigungsanspruch. Eine geltend gemachte Duldungspflicht ist nach § 1004 Abs. 2 BGB zu prüfen.", [
        check("Eigentum", "Steht die betroffene Sache im Eigentum des Anspruchstellers?"),
        check("Fortdauernde Beeinträchtigung", "Besteht gegenwärtig eine Beeinträchtigung des Eigentums in anderer Weise als durch Entziehung oder Vorenthaltung des Besitzes?", "985"),
        check("Störer", "Kann die Beeinträchtigung dem Anspruchsgegner als Handlungs- oder Zustandsstörer zugerechnet werden?"),
      ]),
      schema("Unterlassung weiterer Störungen", "Der Eigentümer könnte vom Störer nach § 1004 Abs. 1 Satz 2 BGB Unterlassung weiterer Störungen verlangen.", "Der Vortrag trägt einen Unterlassungsanspruch. Eine geltend gemachte Duldungspflicht ist nach § 1004 Abs. 2 BGB zu prüfen.", [
        check("Eigentum", "Ist die anspruchstellende Person Eigentümer der betroffenen Sache?"),
        check("Eigentumsstörung", "Hat der Gegner als Störer zurechenbar das Eigentum anders als durch Besitzentzug oder Vorenthaltung beeinträchtigt?"),
        check("Wiederholungsgefahr", "Begründen die Tatsachen die Besorgnis weiterer Störungen?"),
      ]),
    ],
    "1565": [
      schema("Scheidung bei gescheiterter Ehe", "Die Ehe könnte auf Antrag nach §§ 1564, 1565 BGB geschieden werden.", "Nach den erfassten Umständen liegen die materiellen Scheidungsvoraussetzungen vor. Über die Scheidung entscheidet das Gericht.", [
        check("Ehe und Antrag", "Besteht die Ehe und hat mindestens ein Ehegatte die Scheidung beantragt?", "1564"),
        check("Scheitern der Ehe", "Besteht die Lebensgemeinschaft nicht mehr und ist ihre Wiederherstellung nicht zu erwarten, gegebenenfalls aufgrund einer Vermutung nach § 1566 BGB?", "1566"),
        check("Trennungszeit oder Härte", "Leben die Ehegatten mindestens ein Jahr getrennt oder wären bei kürzerer Trennung die besonderen Härtevoraussetzungen des § 1565 Abs. 2 BGB erfüllt?", "1567"),
        check("Härteklausel", "Ist die Scheidung auch nach Prüfung der besonderen Umstände des § 1568 BGB zulässig?", "1568"),
      ]),
    ],
    "1601": [
      schema("Verwandtenunterhalt dem Grunde nach", "Die unterhaltsbedürftige Person könnte gegen einen Verwandten in gerader Linie einen Unterhaltsanspruch nach §§ 1601 ff. BGB haben.", "Nach den erfassten Umständen besteht eine Unterhaltspflicht dem Grunde nach. Die konkrete Unterhaltshöhe ist gesondert zu bestimmen.", [
        check("Verwandtschaft in gerader Linie", "Stammt eine der Personen von der anderen ab, gegebenenfalls aufgrund rechtlich begründeter Elternschaft?", "1589"),
        check("Bedürftigkeit", "Ist der Unterhaltsberechtigte nach § 1602 BGB bedürftig, unter Berücksichtigung der besonderen Regeln für Minderjährige?", "1602"),
        check("Leistungsfähigkeit", "Ist der Verpflichtete nach den Maßstäben des § 1603 BGB leistungsfähig, gegebenenfalls unter gesteigerter Verpflichtung?", "1603"),
        check("Haftungs- und Rangverhältnisse", "Entfällt nach Maßgabe konkurrierender Berechtigter, vorrangiger Verpflichteter und einer etwaigen Haftungsteilung ein Unterhaltsanteil auf den Anspruchsgegner?", "1606"),
        check("Umfang einer Beschränkung", "Verbleibt ein Anspruch auch nach Prüfung einer etwa einschlägigen Beschränkung oder eines Wegfalls nach § 1611 BGB?", "1611"),
      ]),
    ],
    "1922": [
      schema("Übergang des Nachlasses", "Die bezeichnete vermögensrechtliche Position könnte nach § 1922 Abs. 1 BGB auf den Erben übergegangen sein.", "Die bezeichnete Position ist im Wege der Gesamtrechtsnachfolge übergegangen.", [
        check("Erbfall", "Ist der Erblasser verstorben?"),
        check("Zugehörigkeit zum Nachlass", "Gehörte die bezeichnete Position dem Erblasser und war sie vererblich?"),
        check("Erbenstellung", "Ist die betreffende Person wirksam durch Verfügung von Todes wegen oder kraft Gesetzes zum Erben berufen und ist die Berufung bestehen geblieben?", "1942"),
      ]),
    ],
    "1924": [
      schema("Kind des Erblassers als gesetzlicher Erbe", "Ein Kind des Erblassers könnte nach § 1924 BGB in erster Ordnung zur gesetzlichen Erbfolge berufen sein.", "Das Kind ist nach dem geprüften Sachverhalt gesetzlicher Erbe erster Ordnung. Sein Anteil hängt von den weiteren Berechtigten ab.", [
        check("Anwendbarkeit gesetzlicher Erbfolge", "Ist hinsichtlich des betroffenen Nachlassanteils Raum für gesetzliche Erbfolge?"),
        check("Abstammung", "Ist die Person rechtlich Kind des Erblassers?"),
        check("Erbfähigkeit", "Ist sie nach § 1923 BGB erbfähig?", "1923"),
        check("Berufung geblieben", "Ist die Berufung bestehen geblieben, insbesondere unter Berücksichtigung eines Erbverzichts oder einer Ausschlagung?", "1953"),
      ]),
    ],
    "2247": [
      schema("Form des eigenhändigen Testaments", "Die Erklärung könnte die Form eines eigenhändigen Testaments nach § 2247 BGB erfüllen.", "Die geprüften Anforderungen an die eigenhändige Testamentsform sind erfüllt.", [
        check("Eigenhändige Niederschrift", "Hat der Erblasser den als letztwillige Verfügung gemeinten Text vollständig von eigener Hand geschrieben?"),
        check("Eigenhändige Unterschrift", "Hat er die Erklärung eigenhändig so unterzeichnet, dass Urheberschaft und Abschluss der Erklärung feststehen?"),
        check("Zulässigkeit dieser Form", "Durfte der Erblasser diese Form nach § 2247 Abs. 4 BGB benutzen, war er also volljährig und des Lesens des Geschriebenen kundig?"),
        check("Zeit und Ort bei Zweifeln", "Sind etwaige Gültigkeitszweifel wegen fehlender Zeit- oder Ortsangaben nach Maßgabe des § 2247 Abs. 5 BGB ausgeräumt?"),
      ]),
    ],
    "2303": [
      schema("Pflichtteil eines ausgeschlossenen Abkömmlings", "Der Abkömmling könnte vom Erben nach § 2303 Abs. 1 BGB seinen Pflichtteil verlangen.", "Für den Abkömmling ergibt sich dem Grunde nach ein Pflichtteilsanspruch in Höhe der Hälfte des Wertes seines gesetzlichen Erbteils.", [
        check("Erbfall und Abkömmling", "Ist der Erblasser verstorben und ist die anspruchstellende Person sein rechtlicher Abkömmling?", "1924"),
        check("Gesetzliches Erbrecht", "Wäre der Abkömmling bei gesetzlicher Erbfolge zum Zuge gekommen, auch unter Berücksichtigung näherer Abkömmlinge und § 2309 BGB?", "2309"),
        check("Ausschluss durch Verfügung", "Hat der Erblasser den Abkömmling durch wirksame Verfügung von Todes wegen von der Erbfolge ausgeschlossen?", "1938"),
        check("Pflichtteilsrecht geblieben", "Ist das Pflichtteilsrecht erhalten geblieben, insbesondere ohne wirksamen Verzicht, wirksame Entziehung oder Pflichtteilsunwürdigkeit?", "2333"),
        check("Erbe als Anspruchsgegner", "Ist der Anspruchsgegner Erbe des Erblassers?", "1922"),
      ]),
    ],
  };

  function paragraphs(text) {
    const starts = [...text.matchAll(/^\s*\((\d+[a-z]?)\)\s*/gm)];
    if (!starts.length) return [{ number: "", text }];
    const parts = [];
    const preamble = text.slice(0, starts[0].index).trim();
    for (const [i, match] of starts.entries()) {
      const end = starts[i + 1]?.index ?? text.length;
      const paragraph = text.slice(match.index + match[0].length, end).trim();
      parts.push({ number: match[1], text: preamble ? preamble + "\n" + paragraph : paragraph });
    }
    return parts;
  }

  // Keep conditions in their statutory context. Only extract the antecedent
  // when one unambiguous conditional sentence supplies an explicit boundary.
  function expressCondition(text) {
    const singleSentence = text.trim().match(/^([^.!?;]+)[.!?]?$/u);
    if (!singleSentence) return "";
    const sentence = singleSentence[1];
    const ifThen = sentence.match(/^([^,]+),\s+so\s+\S/u);
    if (ifThen) return ifThen[1];
    const leading = sentence.match(/^((?:Wer|Wenn|Soweit|Sofern|Hat|Ist|Wird|Sind|Haben|Werden)\s+[^,]+),\s+(?:ist|hat|kann|muss|wird|darf)\s+/u);
    if (leading) return leading[1];
    const trailing = sentence.match(/^[^,]+,\s+((?:wenn|soweit|sofern|solange|sobald|falls)\s+[^,]+)$/u);
    return trailing?.[1] || "";
  }

  function worksheet(norm, part) {
    const sourceLabel = "§ " + norm.id + (part.number ? " Abs. " + part.number : "") + " BGB";
    const topic = norm.title || "Gesetzliche Regelung";
    const condition = expressCondition(part.text);
    // A shared statutory citation can name its external source only once
    // at the end of a list. Leave all such references unlinked.
    const external = /(?:Artikel|Art\.|Verordnung|[\p{L}-]*(?:gesetz|ordnung|gesetzbuch|gesetzbuche|übereinkommen|richtlinie)[\p{L}-]*)\b/iu.test(part.text) || /\b[A-ZÄÖÜ]{2,}(?:G|O|VO)\b/u.test(part.text);
    const references = [...part.text.matchAll(/§{1,2}\s*(\d+[a-z]?)/gu)]
      .map(match => match[1])
      .filter(id => id !== String(norm.id));
    const anchor = external ? undefined : references.find(id =>
      window.BGB_NORMS?.some(candidate => candidate.id === id)
    );
    const checks = [
      check("Anwendungsbereich", "Erfasst " + sourceLabel + " die beteiligten Personen und den geschilderten Vorgang („" + topic + "“)?"),
      check("Tatbestandsmerkmale", condition
        ? "Verwirklichen die konkreten Tatsachen die gesetzliche Voraussetzung „" + condition + "“? Ordnen Sie jedem Merkmal den Parteivortrag zu."
        : "Welche Voraussetzungen nennt die gewählte Regelung, welche gehören zusammen und welche gelten alternativ? Trägt der Sachverhalt die erforderliche Merkmalskombination?"),
    ];
    if (references.length) {
      checks.push(check("Gesetzliche Verweisung", "Sind die für Ihre Fallgestaltung einschlägigen Verweisungen im Wortlaut in der dort bestimmten Weise berücksichtigt?", anchor));
    }
    checks.push(check("Rechtsfolge im Fall", "Ergibt sich die von Ihnen bezeichnete Rechtsfolge nach Wortlaut und Reichweite dieser Regelung, einschließlich einschlägiger Ausnahmen?"));
    return {
      ...schema(
        part.number ? "Absatz " + part.number + " · Wortlautprüfung" : "Prüfung am Wortlaut",
        "Zu prüfen ist, ob sich die für den Fall geltend gemachte Rechtsfolge aus " + sourceLabel + " („" + topic + "“) ergibt.",
        "Nach der eigenen Subsumtion greift die bezeichnete Rechtsfolge aus " + sourceLabel + " ein.",
        checks
      ),
      isWorksheet: true,
      sourceLabel,
      sourceText: part.text,
    };
  }

  window.normParagraphs = paragraphs;
  window.genericSchema = norm => {
    const sources = paragraphs(String(norm.text || "").trim());
    const authored = Object.hasOwn(studies, norm.id) ? studies[norm.id] : [];
    return [...authored, ...sources.map(part => worksheet(norm, part))];
  };
})();
