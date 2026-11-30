// Fallprüfungen zu Mehrpersonenverhältnissen, Kreditsicherheiten und Drittschutz.
(() => {
  "use strict";
  const registry = ((window.KLICK_PFADE ||= {}).BGB ||= {});
  const groups = [];
  function group(label) {
    const items = [];
    groups.push({ label, items });
    return items;
  }
  function entry(items, id, label, basis, claim, obersatz, conclusion, checks) {
    (registry[id] ||= []).push({
      title: label,
      obersatz,
      conclusion,
      checks,
      ergaenzung: true,
    });
    items.push({ law: "BGB", id, label, basis, path: label, claim });
  }
  function existing(items, id, path, label, basis, claim) {
    items.push({ law: "BGB", id, path, label, basis, claim });
  }
  const fact = (label, question, ref, rechtsprechung) => ({
    label,
    question,
    ...(ref ? { ref } : {}),
    ...(rechtsprechung ? { rechtsprechung } : {}),
  });
  const all = (label, ...children) => ({ label, all: children });
  const any = (label, ...children) => ({ label, any: children });
  const choose = (label, question, ...branches) => ({
    label,
    question,
    branches,
  });
  const way = (label, conclusion, ...checks) => ({
    label,
    checks,
    ...(conclusion ? { conclusion } : {}),
  });
  function bgh(datum, az, doc, fundstelle, herkunft) {
    const url = doc.startsWith("KORE")
      ? "https://www.rechtsprechung-im-internet.de/jportal/?quelle=jlink&docid=" +
        doc +
        "&psml=bsjrsprod.psml&doc.part=L"
      : doc;
    return {
      gericht: "BGH",
      datum,
      az,
      url,
      fundstelle,
      ...(herkunft ? { herkunft } : {}),
    };
  }
  const bank = bgh(
    "2015-06-16",
    "XI ZR 243/13",
    "KORE301052015",
    "BGHZ 205, 377, Rn. 17–24",
  );
  const instruction = bgh(
    "2018-01-31",
    "VIII ZR 39/17",
    "KORE308262018",
    "Rn. 30–37",
    "richterrecht",
  );
  const spouse = bgh(
    "2002-05-14",
    "XI ZR 50/01",
    "https://www.anwalt24.de/urteile/bgh/2002-05-14/xi-zr-50_01",
    "BGHZ 151, 34, Leitsätze 1 und 2 sowie Entscheidungsgründe II",
    "richterrecht",
  );
  const limit = bgh(
    "2013-02-19",
    "XI ZR 82/11",
    "KORE310662013",
    "Leitsatz, Rn. 9–11",
    "richterrecht",
  );
  const forfeiture = bgh(
    "2017-07-20",
    "III ZR 545/16",
    "KORE313712017",
    "Rn. 27",
    "richterrecht",
  );
  const collateral = bgh(
    "2009-06-16",
    "XI ZR 539/07",
    "https://www.anwalt24.de/urteile/bgh/2009-06-16/xi-zr-539_07",
    "Leitsätze a und c",
    "richterrecht",
  );
  const landCharge = bgh(
    "2022-06-02",
    "V ZR 132/21",
    "KORE307062022",
    "Rn. 10, 13–16",
  );
  const protection = bgh(
    "2024-12-20",
    "V ZR 41/23",
    "KORE702022025",
    "Rn. 35–37",
    "richterrecht",
  );
  const loyalty = bgh(
    "2009-01-16",
    "V ZR 133/08",
    "https://www.anwalt24.de/urteile/bgh/2009-01-16/v-zr-133_08",
    "BGHZ 179, 238, Leitsätze a und b, Rn. 17–22",
  );
  const statute = bgh(
    "2023-07-20",
    "III ZR 267/20",
    "KORE301032023",
    "Rn. 20–24",
  );
  const enrichment = group("Bereicherung im Dreipersonenverhältnis");
  const amount = () =>
    fact(
      "Herausgabeumfang",
      "Besteht die Bereicherung im geltend gemachten Umfang als Gegenstand, Nutzungen oder Wertersatz fort oder greift eine verschärfte Haftung nach §§ 818 Abs. 4, 819 BGB?",
      "818",
    );
  const paymentBar = () =>
    fact(
      "Rückforderung zulässig",
      "Bleibt die Leistung im geprüften Verhältnis rückforderbar, insbesondere nach Prüfung von § 814 und gegebenenfalls § 817 Satz 2?",
      "814",
    );
  const purpose = () =>
    fact(
      "Leistungszweck zurechenbar",
      "Lassen sich die beiden Tilgungszwecke anhand der Erklärungen und der erkennbaren Umstände den jeweiligen Beteiligten zurechnen? Bei einer echten Unklarheit zählt die verständige Sicht des Empfängers.",
      "812",
      instruction,
    );
  const noBasis = () =>
    fact(
      "Rechtsgrund fehlt",
      "Fehlt bei der Zuwendung gerade in der gewählten Leistungsbeziehung ein wirksamer Rechtsgrund?",
      "812",
    );
  entry(
    enrichment,
    "812",
    "Anweisung – Rückforderung im Deckungs- oder Valutaverhältnis",
    "§ 812 Abs. 1 Satz 1 Alt. 1, §§ 814, 818 BGB",
    true,
    "Bei einer wirksamen Anweisung könnte der Leistende vom Empfänger in der fehlerhaften Leistungsbeziehung Herausgabe verlangen.",
    "Der geprüfte Leistungsanspruch richtet sich gegen den Empfänger der im gewählten Verhältnis erbrachten Leistung.",
    [
      fact(
        "Drei Beteiligte und wirksame Anweisung",
        "Hat A den B wirksam angewiesen, dem C einen bestimmten Vermögenswert zuzuwenden, und hat B die Anweisung ausgeführt?",
        "812",
        bank,
      ),
      purpose(),
      choose(
        "Wer verlangt von wem zurück?",
        "In welchem Verhältnis wird der Anspruch geltend gemacht?",
        way(
          "B gegen A · Deckung",
          "B kann von A die rechtsgrundlos erbrachte Deckungsleistung im festgestellten Umfang herausverlangen.",
          fact(
            "B leistet an A",
            "Diente die Ausführung der Erfüllung einer vermeintlichen Pflicht des B gegenüber A und erhielt A dadurch einen Vermögensvorteil?",
            "812",
            bank,
          ),
          noBasis(),
        ),
        way(
          "A gegen C · Valuta",
          "A kann von C die rechtsgrundlos erbrachte Valutaleistung im festgestellten Umfang herausverlangen.",
          fact(
            "A leistet an C",
            "Erhielt C die Zuwendung als Leistung des A auf dessen vermeintliche Verpflichtung?",
            "812",
            bank,
          ),
          noBasis(),
        ),
      ),
      paymentBar(),
      amount(),
    ],
  );
  entry(
    enrichment,
    "812",
    "Fehlende oder widerrufene Anweisung – Rückgriff gegen den Empfänger",
    "§ 812 Abs. 1 Satz 1 Alt. 2, § 818 BGB; bei Zahlungsdiensten §§ 675j, 675p, 675u BGB",
    true,
    "Der Zuwendende B könnte unmittelbar vom Empfänger C herausverlangen, was C ohne zurechenbare Leistung des A auf Kosten des B erlangt hat.",
    "B kann den Empfänger im festgestellten Umfang aus Nichtleistungskondiktion in Anspruch nehmen.",
    [
      fact(
        "Empfänger erhielt einen Vermögensvorteil",
        "Ist der Vorteil aus dem Vermögen des Zuwendenden beim konkret in Anspruch genommenen Empfänger angekommen?",
        "812",
      ),
      choose(
        "Wie kam die Zuwendung zustande?",
        "Ist Zahlungsdiensterecht einschlägig oder geht es um eine andere Anweisung?",
        way(
          "Zahlungsdienst · Autorisierung fehlte von Anfang an",
          "B kann den Empfänger im festgestellten Umfang aus Nichtleistungskondiktion in Anspruch nehmen. Eine Kontoberichtigung zugunsten des Zahlers ist nach § 675u BGB gesondert zu prüfen.",
          fact(
            "Kein autorisierter Zahlungsvorgang",
            "Hat der Zahler der konkreten Zahlung weder selbst noch durch einen Bevollmächtigten wirksam zugestimmt und liegt auch keine wirksame vereinbarte nachträgliche Genehmigung vor?",
            "675j",
            bank,
          ),
        ),
        way(
          "Zahlungsdienst · Auftrag wirksam widerrufen",
          "B kann den Empfänger im festgestellten Umfang aus Nichtleistungskondiktion in Anspruch nehmen. Eine Kontoberichtigung zugunsten des Zahlers ist nach § 675u BGB gesondert zu prüfen.",
          fact(
            "Ursprünglicher Auftrag",
            "Lag zunächst ein vom Zahler autorisierter Auftrag vor? Fehlte die Zustimmung von Anfang an, wählen Sie stattdessen den Zweig „Zahlungsdienst · Autorisierung fehlte von Anfang an“.",
            "675j",
          ),
          any(
            "Rechtzeitige oder vereinbarte Aufhebung",
            fact(
              "Rechtzeitig widerrufen",
              "War der Widerruf nach den für diesen Auftrag einschlägigen Zugangsvoraussetzungen und Fristen rechtzeitig wirksam?",
              "675p",
            ),
            fact(
              "Spätere Aufhebung vereinbart",
              "Lag vor Vollendung eine wirksame Vereinbarung über die Nichtausführung mit den nach § 675p Abs. 4 erforderlichen Zustimmungen vor?",
              "675p",
              bank,
            ),
          ),
        ),
        way(
          "Andere Zuwendung · keine zurechenbare Anweisung",
          null,
          fact(
            "Wirksame Anweisung des A fehlt",
            "Fehlt eine wirksame Anweisung? Bei einer zunächst veranlassten Zuwendung nach Widerruf sind die Veranlassung und eine etwaige Kenntnis des C gesondert zu würdigen.",
            "812",
            instruction,
          ),
          fact(
            "Keine zurechenbare Leistung",
            "Tragen die Umstände außerhalb des Zahlungsdiensterechts auch nach Prüfung eines von A gesetzten Rechtsscheins keine Leistungszurechnung an A?",
            "812",
            instruction,
          ),
        ),
      ),
      fact(
        "Kein Behaltensgrund im Verhältnis zu B",
        "Fehlen eine eigene Leistung des B an C und ein selbständiger Behaltensgrund gegenüber B? Eine Forderung des C gegen A genügt hierfür allein nicht.",
        "812",
        bank,
      ),
      amount(),
    ],
  );
  entry(
    enrichment,
    "812",
    "Leistungskette – Rückabwicklung über den Vertragspartner",
    "§ 812 Abs. 1 Satz 1 Alt. 1, §§ 814, 818 BGB",
    true,
    "In der Leistungskette A–B–C könnte der Anspruchsteller seine eigene rechtsgrundlose Leistung von seinem unmittelbaren Leistungsempfänger zurückverlangen.",
    "Der ausgewählte Leistungsempfänger schuldet Herausgabe im ermittelten Umfang. Ein zusätzlicher Fehler auf der anderen Stufe begründet für sich keinen Durchgriff von A gegen C.",
    [
      fact(
        "Jeweils eigener Leistungszweck",
        "Gab es zwei eigenständige, den Beteiligten zurechenbare Zuwendungszwecke zwischen A und B sowie zwischen B und C, etwa bei einer abgekürzten Lieferung?",
        "812",
        instruction,
      ),
      choose(
        "Welche Leistung wird zurückverlangt?",
        "Wessen Vermögen wurde durch wessen zweckgerichtete Zuwendung vermehrt?",
        way(
          "A verlangt von B zurück",
          null,
          fact(
            "B erhielt die Leistung des A",
            "Sollte A gegenüber B erfüllen, auch wenn der Gegenstand auf dessen Geheiß unmittelbar an C ging?",
            "812",
          ),
        ),
        way(
          "B verlangt von C zurück",
          null,
          fact(
            "C erhielt die Leistung des B",
            "Sollte die Zuwendung gegenüber C als Erfüllung durch B wirken?",
            "812",
          ),
        ),
      ),
      noBasis(),
      paymentBar(),
      amount(),
    ],
  );
  existing(
    enrichment,
    "816",
    "Erlös aus wirksamer Verfügung eines Nichtberechtigten herausgeben",
    "Weiterveräußerung durch einen Nichtberechtigten – Erlös",
    "§ 816 Abs. 1 Satz 1 BGB",
    true,
  );
  entry(
    enrichment,
    "816",
    "Unentgeltliche Verfügung – Herausgabe vom unmittelbaren Erwerber",
    "§ 816 Abs. 1 Satz 2 i. V. m. §§ 816 Abs. 1 Satz 1, 818 BGB",
    true,
    "Der Berechtigte könnte vom unmittelbar Begünstigten Herausgabe des durch die wirksame unentgeltliche Verfügung erlangten Vorteils verlangen.",
    "Der Begünstigte schuldet dem Berechtigten Herausgabe des unmittelbar erlangten Vorteils im geprüften Umfang.",
    [
      fact(
        "Verfügung über fremdes Recht",
        "War der Anspruchsteller Rechtsinhaber und verfügte ein anderer im eigenen Namen ohne Verfügungsberechtigung über sein Recht?",
        "185",
      ),
      any(
        "Gegen den Berechtigten wirksam",
        fact(
          "Wirksamer Erwerb kraft Gesetzes",
          "War der Erwerb etwa kraft Gutglaubensschutzes wirksam, bei beweglichen Sachen unter Berücksichtigung des § 935?",
          "932",
        ),
        fact(
          "Verfügung genehmigt",
          "Hat der Berechtigte die Verfügung wirksam genehmigt?",
          "185",
        ),
      ),
      fact(
        "Ohne Gegenleistung",
        "War die Verfügung nach der maßgeblichen Zuwendungsabrede unentgeltlich?",
      ),
      fact(
        "Vorteil unmittelbar erlangt",
        "Erhielt der in Anspruch genommene Dritte den Rechtsvorteil unmittelbar durch diese Verfügung?",
        "816",
      ),
      amount(),
    ],
  );
  existing(
    enrichment,
    "816",
    "Leistung an einen Nichtberechtigten herausgeben",
    "Befreiende Leistung an den Nichtberechtigten",
    "§ 816 Abs. 2 BGB",
    true,
  );
  const surety = group("Ehegattenbürgschaft und Inanspruchnahme");
  entry(
    surety,
    "138",
    "Ehegattenbürgschaft – Sittenwidrigkeit bei Vertragsschluss",
    "§ 138 Abs. 1 i. V. m. § 765 BGB",
    false,
    "Die wirtschaftlich krass überfordernde Bürgschaft eines dem Hauptschuldner nahestehenden Ehegatten könnte bei Vertragsschluss sittenwidrig und deshalb nichtig sein.",
    "Die Bürgschaft ist nach den geprüften Umständen gemäß § 138 Abs. 1 BGB nichtig. Der Gläubiger kann aus ihr keine Zahlung verlangen.",
    [
      fact(
        "Bürgschaft für fremden Kredit",
        "Hat der Ehegatte für einen fremden Kredit gebürgt? Ein eigenes Darlehen mit gleichberechtigter Entscheidung über die Mittelverwendung ist gesondert einzuordnen.",
        "765",
      ),
      all(
        "Krasse finanzielle Überforderung bei Übernahme",
        fact(
          "Vermögen deckt die Bürgenschuld nicht",
          "Reicht das bei Vertragsschluss vorhandene pfändbare, realisierbare Vermögen des Bürgen nicht aus, um die Bürgenschuld abzudecken? Dingliche Belastungen sind wertmindernd zu berücksichtigen. Ein verbleibender Vermögenswert ist von der Bürgenschuld abzuziehen; für den Restbetrag entscheidet das folgende Merkmal.",
          "138",
          spouse,
        ),
        fact(
          "Laufende Zinsen dauerhaft untragbar",
          "War nach realistischer Prognose bei Vertragsschluss im Sicherungsfall selbst die laufende Zinslast des maßgeblichen Haftungsbetrags aus dem pfändbaren Teil des Einkommens auf Dauer voraussichtlich nicht tragbar? Erfasst die Haftung für Nebenforderungen nur die Höchstbürgschaftssumme, ist diese für die Zinslast maßgeblich.",
          "138",
          limit,
        ),
        fact(
          "Keine ausreichende Begrenzung des Risikos",
          "Fehlt eine rechtlich gesicherte Begrenzung auf einen zumutbaren Ausfall? Weitere Sicherheiten zählen nur, soweit sie die tatsächliche Haftung entsprechend begrenzen.",
          "767",
          collateral,
        ),
      ),
      fact(
        "Persönliche Verbundenheit",
        "Bestand bei Vertragsschluss eine enge emotionale Bindung zum Hauptschuldner, die die Übernahme der Haftung erklären kann?",
        "138",
        spouse,
      ),
      fact(
        "Vermutung der Ausnutzung nicht widerlegt",
        "Tragen Verbundenheit und Überforderung nach Würdigung der Gegenindizien die widerlegliche Vermutung, dass die Bürgschaft aus emotionaler Verbundenheit übernommen und dies vom Gläubiger in anstößiger Weise ausgenutzt wurde? Ein eigenes unmittelbares wirtschaftliches Interesse kann dagegen sprechen; bloße Vorteile aus der Ehe reichen regelmäßig nicht. Die Vermutung kann auch widerlegt sein, wenn der Gläubiger die krasse Überforderung trotz sorgfältiger Prüfung nicht kannte; Wertangaben des Bürgen in einer Selbstauskunft, die die Überforderung nicht erkennen lassen, genügen dafür nicht ohne Weiteres.",
        "138",
        spouse,
      ),
      fact(
        "Gläubigerinteresse rechtfertigt den Umfang nicht",
        "Fehlt eine besondere, tragfähige Rechtfertigung der konkreten Haftung? Der Wunsch, Vermögensverschiebungen vorzubeugen, rechtfertigt grundsätzlich nur eine ausdrücklich entsprechend beschränkte Haftung.",
        "138",
        spouse,
      ),
    ],
  );
  entry(
    surety,
    "242",
    "Bürgschaft – treuwidrige Inanspruchnahme im Einzelfall",
    "§ 242 i. V. m. §§ 765, 767 BGB",
    false,
    "Der Bürge könnte einer Forderung aus einer wirksamen Bürgschaft entgegenhalten, dass der Gläubiger sein Recht im konkreten Fall treuwidrig ausübt.",
    "Der Gläubiger kann die Forderung im Umfang des festgestellten Rechtsmissbrauchs nicht durchsetzen. Die Wirksamkeit bei Vertragsschluss ist gesondert nach § 138 BGB zu beurteilen.",
    [
      fact(
        "Wirksame und an sich durchsetzbare Bürgschaft",
        "Trägt die Bürgschaft die konkrete Inanspruchnahme nach Umfang, Fälligkeit und ihren Bedingungen? Eine Überschreitung des vereinbarten Sicherungszwecks ist bereits bei der Auslegung zu prüfen.",
        "765",
      ),
      any(
        "Besonderer Vertrauenstatbestand",
        all(
          "Widersprüchliches Verhalten",
          fact(
            "Vertrauen vom Gläubiger geschaffen",
            "Hat der Gläubiger durch sein konkretes Verhalten berechtigtes Vertrauen darauf geschaffen, die Bürgschaft in dieser Situation nicht geltend zu machen?",
            "242",
          ),
          fact(
            "Vertrauen betätigt",
            "Hat sich der Bürge hierauf nachvollziehbar eingerichtet und würde die gegenläufige Rechtsausübung seine schutzwürdigen Belange unzumutbar beeinträchtigen?",
            "242",
          ),
        ),
        all(
          "Verwirkung",
          fact(
            "Zeitmoment",
            "Ist seit der Möglichkeit der Geltendmachung eine nach den Umständen erhebliche Zeit verstrichen?",
            "242",
            forfeiture,
          ),
          fact(
            "Umstandsmoment",
            "Durfte der Bürge wegen zusätzlicher Umstände auf das Ausbleiben der Inanspruchnahme vertrauen und hat er sich schutzwürdig darauf eingerichtet?",
            "242",
            forfeiture,
          ),
        ),
      ),
      fact(
        "Abwägung im Zeitpunkt der Inanspruchnahme",
        "Überwiegt das schutzwürdige Vertrauen bei Würdigung beider Seiten? Allein spätere Einkommensverluste, eine Trennung oder die Zeitdauer tragen diesen Einwand nicht.",
        "242",
      ),
    ],
  );
  const securities = group("Kreditsicherheiten und Akzessorietät");
  entry(
    securities,
    "311",
    "Welche Sicherheit wurde vereinbart?",
    "§§ 133, 157, 311 Abs. 1, 765, 1113, 1191, 1204, 929, 930 BGB",
    false,
    "Aus Sicherungsabrede und Bestellung könnte sich ergeben, welches Recht den Gläubiger schützt und ob sein Bestand der Forderung folgt.",
    "Art und Bindung der bestellten Sicherheit ergeben sich aus dem gewählten und bestätigten Zweig.",
    [
      choose(
        "Was hat der Sicherungsgeber versprochen oder übertragen?",
        "Welche persönliche oder dingliche Sicherheit ergeben Auslegung und Bestellung?",
        way(
          "Einstehen für eine fremde Schuld",
          "Bürgschaft. Die persönliche Haftung folgt grundsätzlich dem Bestand der verbürgten Forderung (§ 767 BGB).",
          fact(
            "Haftung abhängig von der Hauptschuld",
            "Soll der Sicherungsgeber dem Gläubiger persönlich für die Erfüllung einer bestimmbaren fremden Verbindlichkeit einstehen?",
            "765",
          ),
        ),
        way(
          "Grundstück haftet für eine bestimmte Forderung",
          "Hypothek. Forderung und Hypothek sind grundsätzlich gemeinsam zu übertragen (§§ 1153, 1154 BGB). Bei fehlender Forderung sind §§ 1163, 1177 BGB zu prüfen.",
          fact(
            "Forderungsgebundenes Grundpfandrecht",
            "Wurde das Grundstück zur Befriedigung wegen einer bestimmten, gegebenenfalls künftigen oder bedingten Forderung mit einer Hypothek belastet?",
            "1113",
          ),
        ),
        way(
          "Bewegliche Sache als Pfand",
          "Pfandrecht. Es folgt grundsätzlich der Forderung und erlischt mit ihr (§§ 1250, 1252 BGB).",
          fact(
            "Forderungsgebundenes Pfandrecht",
            "Wurde ein wirksames Pfandrecht an einer beweglichen Sache zur Sicherung einer bestimmten, gegebenenfalls künftigen oder bedingten Forderung bestellt?",
            "1204",
          ),
        ),
        way(
          "Grundschuld mit Sicherungsvertrag",
          "Sicherungsgrundschuld. Das dingliche Recht besteht unabhängig von der Forderung. Der Sicherungsvertrag bestimmt, wann der Gläubiger verwerten darf und wann Rückgewähr geschuldet ist.",
          fact(
            "Grundschuld und Sicherungszweck",
            "Bestehen ein wirksam bestelltes Grundpfandrecht ohne Forderungsabhängigkeit und eine schuldrechtliche Sicherungsabrede?",
            "1192",
            landCharge,
          ),
        ),
        way(
          "Eigentum an einer beweglichen Sache zur Sicherheit",
          "Sicherungseigentum. Die dingliche Position und die vertraglichen Voraussetzungen für Verwertung oder Rückübertragung sind getrennt zu prüfen.",
          fact(
            "Übereignung zu Sicherungszwecken",
            "Wurde das Eigentum etwa durch Einigung und Besitzkonstitut auf den Gläubiger übertragen und der Sicherungszweck vereinbart?",
            "930",
          ),
        ),
        way(
          "Selbständiges Zahlungsversprechen für ein Risiko",
          "Eigenständiger Garantievertrag. Anspruch und Umfang folgen aus dem versprochenen Garantiefall.",
          fact(
            "Selbständige Garantie",
            "Soll der Garant ein bestimmtes Risiko unabhängig vom rechtlichen Bestand einer fremden Forderung tragen? Wortlaut, Zweck und wirtschaftliche Funktion sprechen für eine selbständige Garantie.",
            "311",
          ),
        ),
      ),
    ],
  );
  entry(
    securities,
    "765",
    "Bürgschaft – Zahlung und Einreden des Bürgen",
    "§§ 765 Abs. 1, 766, 767, 768, 770, 771, 773 BGB",
    true,
    "Der Gläubiger könnte aus der Bürgschaft Zahlung für die fällige Schuld eines Dritten verlangen.",
    "Der Bürge schuldet Zahlung bis zur festgestellten Haftungsgrenze. Befriedigt er den Gläubiger, ist der Forderungsübergang nach § 774 BGB gesondert zu prüfen.",
    [
      fact(
        "Wirksam eingegangene Bürgschaft",
        "Hat der Bürge durch eine formwirksame Erklärung oder unter einer gesetzlichen Ausnahme eine bestimmbare fremde Forderung gesichert? Eine mögliche Sittenwidrigkeit ist bei Übernahme zu beurteilen.",
        "766",
      ),
      fact(
        "Fällige Hauptschuld im verbürgten Umfang",
        "Besteht die Hauptforderung noch und ist sie in der verlangten Höhe fällig? Erfasst die Bürgschaft Höhe und Entstehungsgrund ohne unzulässige spätere Erweiterung?",
        "767",
      ),
      fact(
        "Einreden berücksichtigt",
        "Greift im verlangten Umfang keine erhobene Einrede des Hauptschuldners oder des Bürgen selbst, insbesondere nach §§ 768 und 770?",
        "768",
      ),
      any(
        "Keine durchgreifende Einrede der Vorausklage",
        fact(
          "Nicht erhoben oder ausgeschlossen",
          "Wurde die Vorausklage nicht eingewandt oder ist sie gesetzlich oder durch wirksame selbstschuldnerische Bürgschaft ausgeschlossen?",
          "773",
        ),
        fact(
          "Zwangsvollstreckung versucht",
          "Wurde die erforderliche Zwangsvollstreckung gegen den Hauptschuldner bereits ohne Erfolg versucht?",
          "771",
        ),
      ),
    ],
  );
  existing(
    securities,
    "1147",
    "Duldung der Zwangsvollstreckung",
    "Hypothek – Duldung der Zwangsvollstreckung",
    "§§ 1113, 1137, 1147 BGB",
    true,
  );
  existing(
    securities,
    "1228",
    "Berechtigung zum Pfandverkauf",
    "Pfandrecht – Eintritt der Pfandreife",
    "§§ 1204, 1228 BGB",
    false,
  );
  entry(
    securities,
    "1147",
    "Sicherungsgrundschuld – Duldung der Zwangsvollstreckung",
    "§§ 1191, 1192 Abs. 1 und 1a, 1193, 1147 BGB",
    true,
    "Der Grundschuldgläubiger könnte vom Eigentümer Duldung der Zwangsvollstreckung in das belastete Grundstück verlangen.",
    "Der Eigentümer hat die Zwangsvollstreckung im geprüften Umfang zu dulden. Eine persönliche Zahlungspflicht setzt eine eigene Anspruchsgrundlage voraus.",
    [
      fact(
        "Grundschuld des Gläubigers",
        "Steht dem Anspruchsteller eine wirksam eingetragene und gegebenenfalls wirksam übertragene Grundschuld am Grundstück des Gegners zu?",
        "1191",
      ),
      fact(
        "Kapital fällig",
        "Ist das geltend gemachte Grundschuldkapital nach § 1193 Abs. 1 fällig, im Normalfall nach wirksamer Kündigung und sechs Monaten? Bei Altbestellungen das Übergangsrecht prüfen.",
        "1193",
      ),
      fact(
        "Sicherungsfall eingetreten",
        "Ist der Gläubiger nach dem anwendbaren Sicherungsvertrag für die konkrete gesicherte Verbindlichkeit bereits zur Verwertung berechtigt?",
        "1192",
        landCharge,
      ),
      fact(
        "Keine durchgreifende Einrede",
        "Bleibt die Verwertung nach Prüfung dinglicher Einreden und der Einreden aus dem Sicherungsvertrag möglich, bei Abtretung auch nach § 1192 Abs. 1a?",
        "1192",
      ),
    ],
  );
  entry(
    securities,
    "311",
    "Sicherungsgrundschuld – Rückgewähr nach Wegfall des Sicherungszwecks",
    "Sicherungsvertrag i. V. m. §§ 311 Abs. 1, 241 Abs. 1, 1191 BGB",
    true,
    "Der Sicherungsgeber könnte nach der Sicherungsabrede die Rückgewähr der Grundschuld vom Sicherungsnehmer verlangen.",
    "Der Sicherungsnehmer schuldet Rückgewähr in der vereinbarten oder nach der Abrede wählbaren Form, etwa durch Übertragung, Aufhebung oder Verzicht.",
    [
      fact(
        "Anspruch aus der Sicherungsabrede",
        "Ist der Anspruchsteller aus dem Sicherungsvertrag zur Rückgewähr berechtigt und der Anspruchsgegner daraus verpflichtet?",
        "311",
      ),
      choose(
        "Wie weit reicht der Sicherungszweck?",
        "Sichert die Grundschuld nur die einzelne Forderung oder weitere gegenwärtige und künftige Forderungen?",
        way(
          "Enger Sicherungszweck",
          null,
          fact(
            "Sicherungszweck endgültig erledigt",
            "Ist die allein gesicherte Verbindlichkeit endgültig erledigt oder steht ihr eine dauerhafte Einwendung gegenüber, sodass der Sicherungszweck entfallen ist?",
            "1191",
            landCharge,
          ),
        ),
        way(
          "Weiter Sicherungszweck",
          null,
          fact(
            "Gesicherte Forderungen erledigt",
            "Sind alle von der weiten Sicherungsabrede erfassten Forderungen in dem Umfang endgültig erledigt, in dem Rückgewähr verlangt wird, sodass die Grundschuld insoweit nicht mehr valutiert ist?",
            "1191",
          ),
          fact(
            "Revalutierung endgültig ausgeschlossen",
            "Ist auch eine spätere Inanspruchnahme für weitere Forderungen endgültig ausgeschlossen, etwa durch Beendigung der Geschäftsbeziehung oder Einschränkung der Sicherungsabrede?",
            "1191",
            landCharge,
          ),
        ),
      ),
      fact(
        "Form und Umfang gedeckt",
        "Entspricht die verlangte Form der Abrede und ist bei einer Teilfreigabe der entsprechende Teil dauerhaft nicht mehr zur Sicherung erforderlich?",
        "1191",
        landCharge,
      ),
    ],
  );
  entry(
    securities,
    "985",
    "Sicherungseigentum – Herausgabe im Verwertungsfall",
    "§§ 985, 986 i. V. m. §§ 929 Satz 1, 930 BGB und Sicherungsabrede",
    true,
    "Der Sicherungseigentümer könnte von dem unmittelbaren Besitzer Herausgabe der konkret bezeichneten Sache zur Verwertung verlangen.",
    "Der Besitzer schuldet Herausgabe der Sache an den Sicherungseigentümer. Die weitere Verwertung und Abrechnung richten sich nach der Sicherungsabrede.",
    [
      fact(
        "Eigentum übertragen",
        "Haben sich die Berechtigten über die Übereignung der im Vertrag bestimmt bezeichneten Sache geeinigt und die Übergabe wirksam durch ein Besitzmittlungsverhältnis ersetzt? Bei Sachgesamtheiten muss für jeden, der die Parteiabreden kennt, anhand einfacher äußerer Abgrenzungskriterien ohne Weiteres ersichtlich sein, welche Sachen erfasst sind.",
        "930",
      ),
      fact(
        "Eigentum besteht fort",
        "Ist das Sicherungseigentum weder auflösend bedingt zurückgefallen noch rechtsgeschäftlich zurückübertragen oder anderweitig verloren gegangen?",
        "929",
      ),
      fact(
        "Besitz des Anspruchsgegners",
        "Hat der Anspruchsgegner die Sache im unmittelbaren Besitz?",
        "854",
      ),
      fact(
        "Besitzrecht beendet",
        "Ist der vereinbarte Verwertungsfall eingetreten und ist ein eigenes oder abgeleitetes Besitzrecht gegenüber dem Sicherungseigentümer entfallen?",
        "986",
      ),
    ],
  );
  entry(
    securities,
    "311",
    "Garantie – Zahlung beim vereinbarten Garantiefall",
    "Garantievertrag i. V. m. §§ 311 Abs. 1, 241 Abs. 1, 133, 157 BGB",
    true,
    "Der aus einem selbständigen Garantievertrag Begünstigte könnte die versprochene Zahlung vom Garanten verlangen.",
    "Der Garant schuldet die vereinbarte Zahlung im Umfang des festgestellten Garantiefalls.",
    [
      fact(
        "Eigenständiges Risiko übernommen",
        "Ergeben Wortlaut, Zweck und Interessenlage ein selbständiges Garantieversprechen für einen bestimmten Erfolg oder Schaden?",
        "157",
      ),
      fact(
        "Person und Begünstigung",
        "Hat der Anspruchsteller nach der wirksamen Garantie einen eigenen Anspruch gegen den Garanten?",
        "311",
      ),
      fact(
        "Garantiefall",
        "Ist gerade das nach der übernommenen Risikoverteilung garantierte Ereignis eingetreten und sind etwaige Nachweis- oder Anforderungsbedingungen erfüllt?",
        "241",
      ),
      fact(
        "Zahlung durchsetzbar",
        "Liegt die Forderung innerhalb vereinbarter Laufzeit und Haftungshöhe, greift kein Einwand aus dem Garantieverhältnis und ist die Inanspruchnahme nicht rechtsmissbräuchlich (§ 242 BGB)? Bei einer Garantie auf erstes Anfordern greift der Missbrauchseinwand nur, wenn offensichtlich oder liquide beweisbar ist, dass der materielle Garantiefall nicht eingetreten ist.",
        "242",
      ),
    ],
  );
  const thirdParty = group(
    "Treuepflicht, Drittschutz und eigener Leistungsanspruch",
  );
  entry(
    thirdParty,
    "241",
    "Drittbetroffenheit – Leistungsrecht, Vertragsschutz oder Schutzgesetz?",
    "§§ 328 Abs. 1 und 2, 241 Abs. 2, 280 Abs. 1, 823 Abs. 2 BGB",
    false,
    "Bei einem Schaden oder Leistungsbegehren eines Dritten ist zu klären, woraus sein eigenes Recht folgen könnte.",
    "Die gewählte Grundlage bestimmt die weitere Prüfung.",
    [
      choose(
        "Was verlangt der Dritte?",
        "Auf welche Beziehung zwischen Drittem und in Anspruch genommener Person soll das Begehren gestützt werden?",
        way(
          "Die vertragliche Leistung selbst",
          "Eine eigene Forderung des Dritten ist nach § 328 Abs. 1 BGB zu prüfen. Absatz 2 leitet die Auslegung des vereinbarten Rechts.",
          fact(
            "Eigenes Forderungsrecht",
            "Ist nach ausdrücklicher Bestimmung oder nach den Umständen, besonders nach dem Zweck des Vertrags, dem Dritten ein eigenes Recht auf die Leistung eingeräumt?",
            "328",
          ),
        ),
        way(
          "Ersatz wegen Verletzung einer Vertragsschutzpflicht",
          "Zu prüfen ist ein eigener Schadensersatzanspruch aus § 280 Abs. 1 BGB nach den Grundsätzen des Vertrags mit Schutzwirkung für Dritte.",
          fact(
            "Berührung mit der Vertragsleistung",
            "Sollte der Dritte bestimmungsgemäß in den Gefahrenbereich der Leistung zwischen den Vertragsparteien geraten?",
            "241",
            protection,
          ),
        ),
        way(
          "Ersatz wegen Verletzung einer gesetzlichen Schutznorm",
          "Ein vertraglicher Bezug ist entbehrlich. Der Anspruch hängt von den konkreten Voraussetzungen des § 823 Abs. 2 BGB und des verletzten Schutzgesetzes ab.",
          fact(
            "Gesetz mit Individualschutz",
            "Soll die konkret verletzte Norm Personen wie den Betroffenen gerade vor der Art von Schaden schützen, die er geltend macht?",
            "823",
            statute,
          ),
        ),
      ),
    ],
  );
  const liable = () =>
    fact(
      "Pflichtverletzung zu vertreten",
      "Hat der Schuldner die Pflichtverletzung nach dem maßgeblichen Haftungsmaßstab zu vertreten, gegebenenfalls unter Zurechnung eines Erfüllungsgehilfen? Die gesetzliche Entlastungsmöglichkeit nach § 280 Abs. 1 Satz 2 ist zu berücksichtigen.",
      "278",
    );
  const damages = () =>
    fact(
      "Zurechenbarer Schaden",
      "Ist gerade aus dieser Pflichtverletzung ein im Schutzbereich liegender Schaden entstanden und in der geltend gemachten Höhe ersatzfähig?",
      "249",
    );
  entry(
    thirdParty,
    "280",
    "Vertragliche Rücksichtnahme – Schadensersatz des Vertragspartners",
    "§ 280 Abs. 1 i. V. m. §§ 241 Abs. 2, 242 BGB",
    true,
    "Ein Vertragspartner könnte wegen einer Verletzung vertraglicher Rücksichtnahme- oder Treuepflichten Ersatz seines dadurch verursachten Schadens verlangen.",
    "Der Schuldner hat den zurechenbaren Schaden neben der Leistung zu ersetzen. Bei einem Begehren auf Ersatz statt der Leistung sind zusätzlich §§ 280 Abs. 3, 282 BGB zu prüfen.",
    [
      fact(
        "Schuldverhältnis der Beteiligten",
        "Waren Anspruchsteller und Anspruchsgegner im Zeitpunkt der Pflichtverletzung durch den betreffenden Vertrag verbunden?",
        "311",
      ),
      choose(
        "Welche Rücksicht war geschuldet?",
        "Welches durch die konkrete Vertragsbeziehung geschützte Interesse ist betroffen?",
        way(
          "Integrität bei der Vertragsdurchführung",
          null,
          fact(
            "Schutzmaßnahme unterlassen",
            "Hat der Schuldner eine nach Vertrag, Gefahrenlage und Zumutbarkeit geschuldete Maßnahme zum Schutz von Rechten, Rechtsgütern oder Interessen des anderen unterlassen?",
            "241",
          ),
        ),
        way(
          "Vertragszweck oder geschuldeter Erfolg gefährdet",
          null,
          fact(
            "Vertragszweck beeinträchtigt",
            "Hat der Schuldner durch sein Verhalten die Durchführung des Vertrags oder den dem anderen zustehenden Erfolg entgegen einer konkreten Treuepflicht vereitelt oder gefährdet?",
            "242",
          ),
        ),
        way(
          "Unberechtigte Forderung oder Gestaltung",
          null,
          fact(
            "Ohne vertragliches Recht gehandelt",
            "Hat der Vertragspartner eine nicht geschuldete Leistung verlangt oder ein nicht bestehendes Gestaltungsrecht ausgeübt? Ob er seinen Rechtsstandpunkt bei sorgfältiger Prüfung für plausibel halten durfte, betrifft das Vertretenmüssen.",
            "241",
            loyalty,
          ),
        ),
      ),
      liable(),
      damages(),
    ],
  );
  entry(
    thirdParty,
    "280",
    "Vertrag mit Schutzwirkung für Dritte – Schadensersatz",
    "§ 280 Abs. 1 i. V. m. §§ 241 Abs. 2, 133, 157 BGB",
    true,
    "Der Dritte könnte aus dem Vertrag zwischen Gläubiger und Schuldner Ersatz eines Schadens verlangen, wenn er in dessen Schutzbereich einbezogen war und eine ihn schützende Pflicht verletzt wurde.",
    "Der einbezogene Dritte kann Ersatz seines eigenen zurechenbaren Schadens verlangen. Ein eigener Anspruch auf die vertragliche Hauptleistung bedarf einer gesonderten Einräumung nach § 328 BGB.",
    [
      fact(
        "Vertrag zwischen anderen Personen",
        "Bestand ein Vertrag zwischen Gläubiger und Schuldner, dessen Schutzbereich nach Vertragszweck und ergänzender Auslegung bestimmt werden kann?",
        "157",
        protection,
      ),
      all(
        "Einbeziehung des Dritten",
        fact(
          "Leistungsnähe",
          "Kam der Dritte bestimmungsgemäß mit der Leistung in Berührung und war er vergleichbaren Gefahren wie der Gläubiger ausgesetzt? Ein nur zufälliger oder mittelbarer Kontakt reicht regelmäßig nicht aus.",
          "241",
          protection,
        ),
        fact(
          "Einbeziehungsinteresse",
          "Hatte der Gläubiger nach dem Inhalt des Vertrags ein berechtigtes Interesse daran, den Dritten zu schützen?",
          "157",
          protection,
        ),
        fact(
          "Erkennbarkeit und Zumutbarkeit",
          "Waren der betroffene Personenkreis, seine Leistungsnähe und das Schutzinteresse für den Schuldner erkennbar und das zusätzliche Haftungsrisiko für ihn zumutbar?",
          "157",
          protection,
        ),
        fact(
          "Schutzbedürftigkeit",
          "Fehlt dem Dritten ein eigener, inhaltlich gleichwertiger vertraglicher Ersatzanspruch? Das bloße Bestehen allgemeiner deliktischer Ansprüche schließt seine Schutzbedürftigkeit nicht aus.",
          "241",
          protection,
        ),
      ),
      fact(
        "Einbezogene Pflicht verletzt",
        "Hat der Schuldner eine gerade zugunsten dieses Dritten bestehende vertragliche Pflicht verletzt?",
        "241",
      ),
      liable(),
      damages(),
    ],
  );
  entry(
    thirdParty,
    "328",
    "Echter Vertrag zugunsten Dritter – Leistung an den Dritten",
    "§ 328 Abs. 1 und 2 i. V. m. § 334 BGB und der vereinbarten Leistung",
    true,
    "Der begünstigte Dritte könnte die vereinbarte Leistung aus eigenem Recht unmittelbar vom Versprechenden verlangen.",
    "Der Dritte kann die fällige Leistung unmittelbar vom Versprechenden verlangen. Inhalt, Zeitpunkt und Abänderbarkeit bestimmen sich nach dem Deckungsvertrag.",
    [
      fact(
        "Wirksamer Vertrag zugunsten eines Dritten",
        "Haben Versprechender und Versprechensempfänger eine bestimmbare Leistung an einen bestimmten oder bestimmbaren Dritten vereinbart?",
        "328",
      ),
      any(
        "Eigenes unmittelbares Forderungsrecht",
        fact(
          "Ausdrücklich eingeräumt",
          "Gibt die Vereinbarung dem Dritten ausdrücklich das Recht, selbst Erfüllung zu verlangen?",
          "328",
        ),
        fact(
          "Aus Zweck und Umständen erkennbar",
          "Ergibt sich das eigene Recht gemäß § 328 Abs. 2 aus Zweck und Umständen des Vertrags? Eine bloße Zahlstelle oder Empfangsermächtigung reicht nicht.",
          "328",
        ),
      ),
      fact(
        "Recht entstanden und fällig",
        "Sind die für Entstehung und Fälligkeit vorgesehenen Bedingungen erfüllt, und besteht das Recht auch nach Prüfung eines vorbehaltenen Widerrufs oder einer Zurückweisung fort?",
        "333",
      ),
      fact(
        "Einwendungen aus dem Vertrag",
        "Kann der Anspruch ohne eine durchgreifende Einwendung des Versprechenden aus dem Deckungsvertrag nach § 334 durchgesetzt werden?",
        "334",
      ),
    ],
  );
  existing(
    thirdParty,
    "823",
    "Verstoß gegen ein Schutzgesetz · Abs. 2",
    "Schutzgesetzverletzung – deliktischen Anspruch prüfen",
    "§ 823 Abs. 2 BGB i. V. m. dem konkreten Schutzgesetz",
    true,
  );
  window.NORMALFAELLE_ZIVIL = groups;
})();
