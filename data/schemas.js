// Redaktionelle Prüfpfade. Jedes Merkmal auf einer Ebene ist erforderlich.
// Die Kinder einer any-Gruppe sind selbständige Alternativen.
(() => {
  "use strict";

  function check(label, question, ref, refVariant) {
    const node = { label, question };
    if (ref) node.ref = ref;
    if (refVariant !== undefined) node.refVariant = refVariant;
    return node;
  }

  function alternatives(label, question, any) {
    return { label, question, any };
  }

  function path(title, obersatz, conclusion, checks) {
    return { title, obersatz, conclusion, checks };
  }

  function declarationBy(party) {
    return alternatives(
      "Zurechnung auf der " + party,
      "Auf welchem Weg wirkt die Erklärung für die Person auf der " + party + "?",
      [
        check("Eigene Erklärung", "Hat die Person selbst erklärt oder eine bereits festgelegte Erklärung durch einen Boten richtig übermitteln lassen?"),
        check("Wirksame Stellvertretung", "Hat ein anderer zulässigerweise eine eigene Erklärung in ihrem Namen und mit Vertretungsmacht oder zurechenbarem Rechtsschein abgegeben?", "164"),
        check("Genehmigter Vertrag", "Hat sie das in ihrem Namen geschlossene Geschäft nachträglich wirksam genehmigt?", "177")
      ]
    );
  }

  function purchaseAgreement() {
    return [
      check("Angebot", "Wer hat wem den Kauf so bestimmt oder bestimmbar angeboten, dass ein einfaches Einverständnis genügt? Welche Parteien, welcher Kaufgegenstand und welcher Kaufpreis ergeben sich aus der Erklärung?", "145"),
      check("Annahme", "Wer hat das Angebot rechtzeitig und inhaltlich übereinstimmend angenommen? Ist die Erklärung wirksam geworden oder war ihr Zugang entbehrlich?", "147"),
      declarationBy("Verkäuferseite"),
      declarationBy("Käuferseite")
    ];
  }

  function outwardAuthority() {
    return [
      check("Eigene Willenserklärung", "Welche Entscheidung hat die handelnde Person selbst getroffen? Bei einer bloßen Übermittlung richtet sich die Zurechnung nach den Regeln für Boten."),
      check("Handeln für den Vertretenen", "War bei der Erklärung ausdrücklich oder aus den Umständen erkennbar, für wen sie wirken sollte? Greift eine anerkannte Ausnahme vom Offenheitsgrundsatz?", "164"),
      check("Vertretungsfähiges Geschäft", "Lässt das konkrete Geschäft eine Erklärung durch einen Vertreter zu?")
    ];
  }

  function authorityOptions() {
    return alternatives("Grund der Vertretungsmacht", "Welcher Grund deckt das konkrete Geschäft gegenüber diesem Dritten?", [
      check("Vollmacht", "Hat der Vertretene wirksam Vollmacht erteilt und bestand sie für dieses Geschäft bei der Erklärung fort?", "167"),
      check("Gesetzliche Vertretungsmacht", "Welche gesetzliche oder organschaftliche Vertretungsregel erfasst die Person und das Geschäft?"),
      check("Gesetzlicher Rechtsschein", "Woraus ergibt sich der fortwirkende Vertrauensschutz gegenüber dem Dritten nach §§ 170–173 BGB?", "170"),
      check("Duldungsvollmacht", "Kannte und duldete der Vertretene das Auftreten in seinem Namen, und durfte der Geschäftspartner dieses Verhalten als Bevollmächtigung verstehen und darauf vertrauen?", "164", 1),
      check("Anscheinsvollmacht", "Hätte der Vertretene ein Auftreten von gewisser Dauer oder Häufigkeit erkennen und verhindern können, und schloss der gutgläubige Dritte gerade im Vertrauen darauf ab?", "164", 2)
    ]);
  }

  const obtained = () => check("Etwas erlangt", "Welchen konkreten vermögenswerten Vorteil hat der Anspruchsgegner erhalten, etwa Eigentum, Besitz oder die Befreiung von einer Verbindlichkeit?");
  const performance = () => check("Durch Leistung", "Wer hat das Vermögen des Empfängers bewusst und zweckgerichtet vermehrt? Wessen Leistung lag nach dem aus Empfängersicht erkennbaren Zweck vor?");
  const obligation = () => check("Schuldverhältnis", "Welches vertragliche, vorvertragliche oder gesetzliche Schuldverhältnis bestand zwischen den Beteiligten?", "311");
  const breach = () => check("Pflichtverletzung", "Welche Pflicht aus dem Schuldverhältnis bestand konkret, und wodurch wich das Verhalten des Schuldners davon ab?", "241");
  const loss = () => check("Schaden und Kausalität", "Welcher ersatzfähige Schaden entstand gerade durch die Pflichtverletzung? Wie unterscheidet sich die tatsächliche Lage von der Lage bei pflichtgemäßem Verhalten?", "249");
  const liability = () => check("Vertretenmüssen", "Ist das gesetzlich vermutete Vertretenmüssen nach dem berücksichtigten Vortrag gegeben? Der Schuldner trägt die Entlastungslast. Welche Tatsachen tragen eine Entlastung oder eine Zurechnung?", "276");
  const term = () => alternatives("Frist zur Leistung oder Nacherfüllung", "Ist die Fristvoraussetzung erfüllt?", [
    check("Frist erfolglos abgelaufen", "Hat der Gläubiger nach Fälligkeit eine angemessene Frist gesetzt und lief sie erfolglos ab?"),
    check("Frist entbehrlich", "Welche Tatsachen tragen eine endgültige und ernsthafte Leistungsverweigerung oder besondere Umstände nach § 281 II BGB?"),
    check("Abmahnung statt Frist", "Kam eine Frist nach Art der Pflichtverletzung nicht in Betracht und blieb die dann erforderliche Abmahnung erfolglos (§ 281 III BGB)?")
  ]);

  window.BGB_SCHEMAS = {
    "119": [
      path("Anfechtungsgrund · Abs. 1", "Der Erklärende könnte sich bei Abgabe seiner Willenserklärung in einem nach § 119 Abs. 1 BGB beachtlichen Irrtum befunden haben.", "Der Vortrag trägt einen Anfechtungsgrund aus § 119 Abs. 1 BGB.", [
        alternatives("Art des Irrtums", "Welche Abweichung zwischen Wille und Erklärung bestand bei ihrer Abgabe?", [
          check("Inhaltsirrtum", "Hat der Erklärende die gewählte Erklärung bewusst verwendet und sich über ihre Bedeutung geirrt?"),
          check("Erklärungsirrtum", "Weicht das tatsächlich verwendete Erklärungszeichen vom gewollten ab, etwa durch Verschreiben oder Versprechen?")
        ]),
        check("Erheblichkeit", "Hätte der Erklärende die Erklärung bei Kenntnis der Sachlage und verständiger Würdigung des Falles unterlassen?")
      ])
    ],
    "130": [
      path("Wirksamwerden durch Zugang · Abs. 1", "Die einem Abwesenden gegenüber abzugebende Willenserklärung könnte nach § 130 Abs. 1 BGB wirksam geworden sein.", "Nach den Angaben ist die Erklärung dem Abwesenden gegenüber wirksam geworden.", [
        check("Abgabe", "Hat der Erklärende die empfangsbedürftige Erklärung willentlich so auf den Weg gebracht, dass er unter normalen Umständen mit dem Zugang rechnen durfte?"),
        check("Zugang", "Wann gelangte die Erklärung in den Machtbereich des Empfängers und wann konnte er unter gewöhnlichen Umständen davon Kenntnis nehmen?"),
        check("Kein rechtzeitiger Widerruf", "Erfolgte der Zugang, ohne dass dem Empfänger vorher oder gleichzeitig ein Widerruf zuging?")
      ])
    ],
    "149": [
      path("Als rechtzeitig geltende Annahme", "Die verspätet eingegangene Annahme könnte nach § 149 Satz 2 BGB als rechtzeitig gelten.", "Die Annahme gilt nach den geprüften Umständen als rechtzeitig.", [
        check("Übermittlungsverzögerung", "Ist die Annahme verspätet zugegangen, obwohl sie so abgesandt war, dass sie bei regelmäßiger Beförderung rechtzeitig eingegangen wäre?"),
        check("Erkennbarkeit", "Musste der Antragende dies etwa anhand des Absendezeitpunkts und des Beförderungsweges erkennen?"),
        check("Verzögerte Anzeige", "Hat der Antragende die Absendung der erforderlichen Verspätungsanzeige verzögert, ohne den Annehmenden schon vorher von der Verspätung benachrichtigt zu haben?")
      ])
    ],
    "170": [
      path("Fortwirkung der Außenvollmacht", "Der Vertretene könnte sich gegenüber dem Dritten nach §§ 170, 173 BGB weiterhin an der erteilten Außenvollmacht festhalten lassen müssen.", "Der Vortrag trägt den Fortbestand der Vertretungsmacht gegenüber diesem Dritten.", [
        check("Außenvollmacht", "Hat der Vollmachtgeber dem konkreten Dritten gegenüber ursprünglich wirksam Vollmacht erteilt?", "167"),
        check("Erlöschen im Innenverhältnis", "Welches Ereignis beendete die ursprünglich bestehende Vollmacht?", "168"),
        check("Keine Erlöschensanzeige", "Handelte der Vertreter im Umfang der früheren Vollmacht, bevor der Vollmachtgeber dem Dritten das Erlöschen anzeigte?"),
        check("Gutgläubigkeit", "Kannte der Dritte das Erlöschen bei Vornahme des Rechtsgeschäfts weder, noch musste er es kennen?", "173")
      ])
    ],
    "311": [
      path("Vorvertragliches Schuldverhältnis · Abs. 2", "Zwischen den Beteiligten könnte bereits vor Vertragsschluss ein Schuldverhältnis mit Pflichten nach § 241 Abs. 2 BGB entstanden sein.", "Nach den geprüften Angaben bestand ein vorvertragliches Schuldverhältnis mit Rücksichtnahmepflichten.", [
        alternatives("Geschäftlicher Kontakt", "Welche Beziehung bestand zwischen den Beteiligten?", [
          check("Vertragsverhandlungen", "Haben die Beteiligten Verhandlungen über einen möglichen Vertrag aufgenommen?"),
          check("Vertragsanbahnung", "Hat der eine Teil dem anderen im Hinblick auf eine etwaige rechtsgeschäftliche Beziehung die Möglichkeit zur Einwirkung auf seine Rechte, Rechtsgüter oder Interessen gewährt oder diese anvertraut?"),
          check("Ähnlicher geschäftlicher Kontakt", "Welche vergleichbare geschäftliche Beziehung begründete eine besondere Einwirkungs- oder Vertrauenslage?")
        ])
      ])
    ],
    "434": [
      path("Sachmangel beim Kauf · Abs. 1 bis 4", "Die Kaufsache könnte bei Gefahrübergang von den Anforderungen nach § 434 Abs. 1 bis 4 BGB abgewichen sein.", "Nach den geprüften Voraussetzungen liegt ein Sachmangel vor.", [
        check("Kaufsache", "Welche Sache wurde aufgrund welchen Kaufvertrags geschuldet?", "433"),
        alternatives("Mangelmerkmal", "Von welcher im konkreten Fall verbindlichen Anforderung wich die Sache ab?", [
          check("Subjektive Anforderungen", "Welche vereinbarte Beschaffenheit, vertraglich vorausgesetzte Verwendung oder welches vereinbarte Zubehör bzw. welche vereinbarte Anleitung fehlte (§ 434 Abs. 2 BGB)?"),
          check("Objektive Anforderungen", "Welche objektive Anforderung nach § 434 Abs. 3 BGB war bei Berücksichtigung zulässiger Abweichungsvereinbarungen verletzt?"),
          check("Montageanforderungen", "Welche nach § 434 Abs. 4 BGB dem Verkäufer zurechenbare unsachgemäße Montage liegt vor?")
        ]),
        check("Bei Gefahrübergang", "Lag die Abweichung bereits bei Gefahrübergang vor? Welche Tatsachen oder gesetzlichen Vermutungen tragen das?", "446")
      ])
    ],
    "439": [
      path("Nacherfüllung beim Kauf · Abs. 1", "Der Käufer könnte vom Verkäufer Nacherfüllung aus §§ 437 Nr. 1, 439 Abs. 1 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen des Nacherfüllungsverlangens.", [
        check("Kaufvertrag", "Welcher wirksame Kaufvertrag verbindet die Beteiligten?", "433"),
        alternatives("Mangel der Kaufsache", "Auf welchen Mangel wird das Verlangen gestützt?", [
          check("Sachmangel", "Welche Abweichung nach § 434 BGB lag bei Gefahrübergang vor?", "434"),
          check("Andere Sache", "Hat der Verkäufer eine andere als die vertraglich geschuldete Sache geliefert (§ 434 Abs. 5 BGB)?", "434"),
          check("Rechtsmangel", "Welche Rechte können Dritte an der Kaufsache gegen den Käufer geltend machen? Welches tatsächlich nicht bestehende Recht ist im Grundbuch eingetragen?", "435")
        ]),
        alternatives("Gewählte Art der Nacherfüllung", "Welche Art der Nacherfüllung macht der Käufer geltend?", [
          check("Nachbesserung", "Welche Beseitigung des Mangels verlangt der Käufer?"),
          check("Ersatzlieferung", "Welche mangelfreie Sache verlangt der Käufer als Nachlieferung?")
        ])
      ])
    ],
    "535": [
      path("Mietzahlung · Abs. 2", "Der Vermieter könnte vom Mieter Zahlung der vereinbarten Miete aus § 535 Abs. 2 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen der Mietzahlungsforderung.", [
        check("Mietvertrag", "Haben sich die Beteiligten wirksam über die entgeltliche Überlassung einer bestimmten oder bestimmbaren Mietsache geeinigt?", "145"),
        check("Zeitraum und Betrag", "Für welchen vom Mietverhältnis erfassten Zeitraum ist welcher Betrag nach dem Vertrag geschuldet?")
      ]),
      path("Gebrauchsgewährung · Abs. 1", "Der Mieter könnte während der Mietzeit die Gewährung des vertragsgemäßen Gebrauchs aus § 535 Abs. 1 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen der Gebrauchsgewährung.", [
        check("Mietvertrag", "Welcher wirksame Mietvertrag besteht zwischen den Beteiligten?", "145"),
        check("Umfang des Gebrauchs", "Welche Nutzung welcher Sache ist während des geltend gemachten Zeitabschnitts vereinbart?")
      ])
    ],
    "631": [
      path("Werklohn · Abs. 1", "Der Unternehmer könnte vom Besteller Zahlung der Werkvergütung aus § 631 Abs. 1 BGB verlangen.", "Die geprüften Voraussetzungen der fälligen Werklohnforderung sind dargelegt.", [
        check("Werkvertrag", "Ist zwischen den Beteiligten ein Vertrag über die entgeltliche Herstellung eines konkreten Erfolgs zustande gekommen?"),
        check("Geschuldete Vergütung", "Welche Vergütung haben die Parteien vereinbart oder ergibt sich aus § 632 BGB?", "632"),
        alternatives("Fälligkeit", "Wodurch wurde die Werklohnforderung fällig?", [
          check("Abnahme", "Hat der Besteller das Werk abgenommen oder gilt es wirksam als abgenommen?", "640"),
          check("Vollendung statt Abnahme", "Ist die Abnahme nach der Beschaffenheit des Werkes ausgeschlossen und das Werk vollendet?", "646"),
          check("Besondere Fälligkeitsregel", "Welche einschlägige Vereinbarung oder gesetzliche Sonderregel begründet die Fälligkeit im konkreten Umfang?", "641")
        ])
      ])
    ],
    "823": [
      path("Verletzung eines absoluten Rechts · Abs. 1", "Der Verletzte könnte Schadensersatz aus § 823 Abs. 1 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen der Haftung nach § 823 Abs. 1 BGB.", [
        check("Geschütztes Rechtsgut oder Recht", "Welches nach § 823 Abs. 1 BGB geschützte Rechtsgut oder sonstige absolute Recht des Anspruchstellers wurde beeinträchtigt?"),
        check("Zurechenbares Verhalten", "Welche Handlung oder welches pflichtwidrige Unterlassen verursachte die Verletzung in rechtlich zurechenbarer Weise?"),
        check("Rechtswidrigkeit", "Woraus folgt die Rechtswidrigkeit des Eingriffs unter Berücksichtigung etwaiger Rechtfertigungsgründe und einer gegebenenfalls gebotenen Interessenabwägung?"),
        check("Verschulden und Verantwortlichkeit", "Welche Tatsachen tragen Vorsatz oder Fahrlässigkeit und die deliktsrechtliche Verantwortlichkeit der handelnden Person?", "276"),
        check("Ersatzfähiger Folgeschaden", "Welcher konkrete Schaden ist durch die Rechtsgutsverletzung zurechenbar entstanden?", "249")
      ]),
      path("Verstoß gegen ein Schutzgesetz · Abs. 2", "Der Geschädigte könnte Ersatz aus § 823 Abs. 2 BGB in Verbindung mit einem Schutzgesetz verlangen.", "Die geprüften Voraussetzungen der Schutzgesetzhaftung sind dargelegt.", [
        check("Schutzgesetz", "Welche Rechtsnorm bezweckt zumindest auch den Schutz einzelner Personen, und erfasst ihr Schutzbereich diese Person und diesen Schaden?"),
        check("Schuldhafter Verstoß", "Welche objektiven und subjektiven Umstände erfüllen den Verbotstatbestand? Handelte der Gegner rechtswidrig und schuldhaft im Sinne von § 823 Abs. 2 BGB?"),
        check("Schadenszusammenhang", "Welchen konkreten Schaden hat der Verstoß innerhalb des Schutzzwecks des Gesetzes verursacht?", "249")
      ])
    ],
    "929": [
      path("Übereignung durch Übergabe · Satz 1", "Der Erwerber könnte das Eigentum an der beweglichen Sache durch Einigung und Übergabe gemäß § 929 Satz 1 BGB erworben haben.", "Der Vortrag trägt den Eigentumserwerb durch Einigung und Übergabe.", [
        check("Bestimmte bewegliche Sache", "Welcher einzelne bewegliche körperliche Gegenstand soll übereignet worden sein?", "90"),
        check("Dingliche Einigung", "Haben sich Veräußerer und Erwerber wirksam gerade über den Übergang des Eigentums an dieser Sache geeinigt?"),
        check("Übergabe", "Hat der Veräußerer auf seine Veranlassung jeden Besitz aufgegeben und der Erwerber Besitz erlangt?", "854"),
        check("Einigsein bei Übergabe", "Bestand die dingliche Einigung bei der Übergabe noch? Ist eine vereinbarte aufschiebende Bedingung eingetreten?", "158"),
        alternatives("Berechtigung oder gutgläubiger Erwerb", "Woraus ergibt sich die Wirksamkeit der Verfügung?", [
          check("Verfügungsbefugter Eigentümer", "War der Veräußerer Eigentümer und durfte er über die Sache verfügen?"),
          check("Wirksame Verfügung eines Nichtberechtigten", "Hat der Berechtigte zugestimmt oder ist die Verfügung nachträglich nach § 185 Abs. 2 BGB wirksam geworden?", "185"),
          check("Gutgläubiger Erwerb", "Liegen die Voraussetzungen eines gutgläubigen Erwerbs vom Nichtberechtigten einschließlich der Prüfung des Abhandenkommens nach § 935 BGB vor?", "932")
        ])
      ]),
      path("Erwerber hat bereits Besitz · Satz 2", "Der Erwerber könnte nach § 929 Satz 2 BGB aufgrund dinglicher Einigung Eigentum erworben haben.", "Der Vortrag trägt den Eigentumserwerb bei bereits bestehendem Besitz.", [
        check("Bestehender Besitz", "Hatte der Erwerber im Zeitpunkt der Einigung bereits Besitz an der bestimmten beweglichen Sache?", "854"),
        check("Wirksame dingliche Einigung", "Haben sich Veräußerer und Erwerber wirksam auf den Eigentumsübergang geeinigt und sind vereinbarte Bedingungen eingetreten?", "158"),
        alternatives("Berechtigung oder gutgläubiger Erwerb", "Welcher Erwerbstatbestand greift?", [
          check("Verfügungsbefugnis", "War der Veräußerer verfügungsbefugter Eigentümer oder war seine Verfügung nach § 185 BGB wirksam?", "185"),
          check("Gutgläubiger Erwerb bei Vorbesitz", "Liegen die Voraussetzungen der §§ 932, 935 BGB vor und hatte der Erwerber den Besitz vom Veräußerer erlangt?", "932")
        ])
      ])
    ],
    "985": [
      path("Herausgabe des Besitzes", "Der Eigentümer könnte vom Besitzer Herausgabe der Sache aus § 985 BGB verlangen.", "Der Vortrag trägt den Herausgabeanspruch nach § 985 BGB unter Berücksichtigung des geprüften Besitzrechts.", [
        check("Gegenwärtiges Eigentum", "Aus welchem Erwerbsvorgang oder welcher Eigentumsvermutung ergibt sich das heutige Eigentum des Anspruchstellers an der konkreten Sache?", "1006"),
        check("Gegenwärtiger Besitz", "Welche Tatsachen belegen unmittelbaren oder mittelbaren Besitz des Anspruchsgegners an derselben Sache?", "854"),
        check("Kein Recht zum Besitz", "Ergibt die Prüfung, dass der Besitzer die Herausgabe nicht aufgrund eines eigenen oder abgeleiteten Besitzrechts verweigern darf? Welche Tatsachen trägt er dazu vor?", "986")
      ])
    ],
    "1004": [
      path("Beseitigung einer Störung · Abs. 1 Satz 1", "Der Eigentümer könnte vom Störer Beseitigung der Eigentumsbeeinträchtigung aus § 1004 Abs. 1 Satz 1 BGB verlangen.", "Der Vortrag trägt den Beseitigungsanspruch hinsichtlich der geprüften Beeinträchtigung.", [
        check("Eigentum", "Wem gehört die betroffene Sache im Zeitpunkt der Prüfung?"),
        check("Fortdauernde Beeinträchtigung", "Welche konkrete Störung des Eigentums besteht weiterhin und beeinträchtigt das Eigentum in anderer Weise als durch Entziehung oder Vorenthaltung des Besitzes?"),
        check("Störereigenschaft", "Durch welches Verhalten oder durch welchen ihm zurechenbaren Zustand ist der Anspruchsgegner für die Beeinträchtigung verantwortlich?"),
        check("Keine Duldungspflicht", "Ergibt die Prüfung, dass den Eigentümer weder gesetzlich noch vertraglich eine Duldungspflicht trifft? Welche Tatsachen stützen eine solche Pflicht?", "906")
      ]),
      path("Unterlassung · Abs. 1 Satz 2", "Der Eigentümer könnte vom Störer Unterlassung einer drohenden Eigentumsbeeinträchtigung aus § 1004 Abs. 1 Satz 2 BGB verlangen.", "Der Vortrag trägt den Unterlassungsanspruch hinsichtlich der konkret drohenden Beeinträchtigung.", [
        check("Eigentum", "Wem gehört die betroffene Sache?"),
        check("Zurechenbare Eigentumsstörung", "Welche konkrete Eigentumsbeeinträchtigung droht durch ein Verhalten oder einen dem Gegner zurechenbaren Zustand?"),
        alternatives("Begehungsgefahr", "Wodurch ist die künftige Beeinträchtigung zu besorgen?", [
          check("Wiederholungsgefahr", "Ist eine gleichartige Beeinträchtigung bereits eingetreten und besteht die dadurch indizierte Wiederholungsgefahr fort?"),
          check("Erstbegehungsgefahr", "Welche konkreten Umstände lassen eine erstmalige Beeinträchtigung ernstlich und unmittelbar befürchten?")
        ]),
        check("Keine Duldungspflicht", "Ergibt die Prüfung, dass hinsichtlich der drohenden Störung keine Duldungspflicht besteht?", "906")
      ])
    ],
    "1601": [
      path("Verwandtenunterhalt", "Die unterhaltsuchende Person könnte von ihrem Verwandten Unterhalt nach §§ 1601 ff. BGB verlangen.", "Der Vortrag trägt einen Unterhaltsanspruch im dargelegten Umfang und Zeitraum.", [
        check("Verwandtschaft in gerader Linie", "Stammt eine der Personen von der anderen ab? Welche rechtliche Abstammungsbeziehung steht fest?", "1589"),
        check("Ungedeckter Bedarf", "Welcher Bedarf folgt aus der Lebensstellung und in welchem Umfang kann die berechtigte Person ihren Unterhalt selbst bestreiten? Sind die Sonderregeln für minderjährige Kinder berücksichtigt?", "1602"),
        check("Leistungsfähigkeit", "In welchem Umfang kann der Verpflichtete Unterhalt leisten? Greift eine gesteigerte Unterhaltspflicht gegenüber minderjährigen oder gleichgestellten Kindern?", "1603"),
        check("Haftung im verlangten Umfang", "Welche Unterhaltspflicht trifft gerade den Gegner unter Berücksichtigung von Haftungsreihenfolge, weiteren Verpflichteten, Betreuung und dem Rang konkurrierender Berechtigter?", "1606"),
        check("Höhe und Zeitraum", "Welche Unterhaltshöhe folgt für den geltend gemachten Zeitraum aus dem Bedarf und den anzurechnenden Leistungen? Sind bei Rückständen die Voraussetzungen des § 1613 BGB erfüllt?", "1610")
      ])
    ],
    "1922": [
      path("Übergang des Nachlasses", "Das Vermögen des Erblassers könnte mit dessen Tod nach § 1922 Abs. 1 BGB als Ganzes auf den oder die Erben übergegangen sein.", "Der Vortrag trägt den Übergang der geprüften Nachlassposition auf den oder die benannten Erben.", [
        check("Erbfall", "Welche Person ist wann verstorben und welches Erbrecht gilt für ihren Nachlass?"),
        alternatives("Erbenberufung", "Woraus folgt die Erbenstellung der betreffenden Person?", [
          check("Verfügung von Todes wegen", "Welche wirksame letztwillige Verfügung oder welcher Erbvertrag setzt die betreffende Person als Erben ein?", "1937"),
          check("Gesetzliche Erbfolge", "Welche gesetzliche Berufungsregel, etwa für Verwandte, überlebende Ehegatten oder den Staat, erfasst diese Person?", "1924")
        ]),
        check("Erbenstellung im Erbfall", "War die Person erbfähig und ist ihr Erbanfall bestehen geblieben? Zu prüfen sind insbesondere Erbverzicht, Ausschlagung und Erbunwürdigkeit.", "1923"),
        check("Vererbliche Rechtsposition", "Gehörte die untersuchte Rechtsposition dem Erblasser und konnte sie auf den oder die Erben übergehen?")
      ])
    ],
    "1967": [
      path("Haftung des Erben", "Der Nachlassgläubiger könnte den Erben für eine Nachlassverbindlichkeit nach § 1967 BGB in Anspruch nehmen.", "Der Vortrag trägt die Haftung des Erben für die bezeichnete Nachlassverbindlichkeit dem Grunde nach.", [
        check("Erbenstellung", "Auf welcher Grundlage ist der Anspruchsgegner Erbe geworden und geblieben?", "1922"),
        alternatives("Nachlassverbindlichkeit", "Welcher Schuldgrund verbindet die Forderung mit dem Nachlass?", [
          check("Schuld des Erblassers", "Welche begründete, vererbliche Verbindlichkeit traf den Erblasser bereits zu Lebzeiten?"),
          check("Schuld aus dem Erbfall", "Welche Verbindlichkeit trifft den Erben als solchen, etwa aus Pflichtteil, Vermächtnis oder Auflage?")
        ]),
        check("Forderungsinhaberschaft", "Warum steht die konkrete Forderung gerade dem Anspruchsteller in der geltend gemachten Höhe zu?")
      ])
    ],
    "2303": [
      path("Ordentlicher Pflichtteilsanspruch", "Dem von der Erbfolge ausgeschlossenen Angehörigen könnte gegen den Erben der Pflichtteil nach § 2303 BGB zustehen.", "Der Vortrag trägt einen Geldanspruch auf die Hälfte des Wertes des gesetzlichen Erbteils in der ermittelten Höhe.", [
        check("Erbfall und Erbe", "Wann trat der Erbfall ein und weshalb haftet der Anspruchsgegner als Erbe?", "1922"),
        alternatives("Pflichtteilsberechtigte Person", "Woraus folgt die Pflichtteilsberechtigung im konkreten Erbfall?", [
          check("Abkömmling", "Ist der Anspruchsteller Abkömmling und wird seine Pflichtteilsberechtigung durch keinen näheren Abkömmling nach § 2309 BGB ausgeschlossen?", "2309"),
          check("Elternteil", "Ist der Anspruchsteller Elternteil und schließt kein vorrangiger Abkömmling seine Pflichtteilsberechtigung nach § 2309 BGB aus?", "2309"),
          check("Ehegatte oder Lebenspartner", "Bestand eine pflichtteilsberechtigende Ehe oder eingetragene Lebenspartnerschaft? Sind Ausschlussgründe und das anwendbare Güterrecht berücksichtigt?", "1933")
        ]),
        check("Ausschluss von der Erbfolge", "Welche wirksame Verfügung von Todes wegen schließt die berechtigte Person von der ihr sonst zustehenden gesetzlichen Erbfolge aus?"),
        check("Fortbestehende Berechtigung", "Besteht die Berechtigung unter Berücksichtigung eines etwaigen Verzichts, einer wirksamen Entziehung oder Pflichtteilsunwürdigkeit fort?", "2333"),
        check("Pflichtteilsbetrag", "Welcher gesetzliche Erbteil und welcher Wert des maßgeblichen Nettonachlasses ergeben nach Halbierung der Erbquote den geltend gemachten Betrag? Sind Anrechnung und Ausgleichung berücksichtigt?", "2311")
      ])
    ],
    "433": [
      path("Kaufpreiszahlung · Abs. 2", "Der Verkäufer könnte vom Käufer Zahlung des vereinbarten Kaufpreises aus § 433 Abs. 2 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen der Kaufpreisforderung.", purchaseAgreement()),
      path("Übergabe und Übereignung · Abs. 1", "Der Käufer könnte vom Verkäufer Übergabe und Übereignung der Kaufsache aus § 433 Abs. 1 Satz 1 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen der Pflicht zur Übergabe und Eigentumsverschaffung.", purchaseAgreement()),
      path("Abnahme · Abs. 2", "Der Verkäufer könnte vom Käufer Abnahme der Kaufsache aus § 433 Abs. 2 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen der kaufvertraglichen Abnahmepflicht.", purchaseAgreement())
    ],
    "145": [
      path("Bindung an das Angebot", "Der Erklärende könnte an seinen Antrag auf Abschluss eines Vertrags nach § 145 BGB gebunden sein.", "Die Voraussetzungen einer Bindung an den Antrag sind dargelegt.", [
        check("Rechtsbindungswille", "Durfte der Adressat die Erklärung nach den Umständen als verbindliches Angebot verstehen?", "133"),
        check("Bestimmbarer Vertragsinhalt", "Sind Parteien und wesentliche Vertragsbestandteile bestimmt oder zumindest bestimmbar?"),
        check("Wirksame Erklärung", "Ist die auf Vertragsschluss gerichtete Erklärung wirksam geworden? Bei Abwesenden kommt es regelmäßig auf den Zugang an.", "130"),
        check("Bindung im maßgeblichen Zeitpunkt", "Blieb die Bindung bestehen? Zu prüfen sind ein erklärter Bindungsausschluss, Ablehnung und Ablauf der Annahmefrist.", "146")
      ])
    ],
    "146": [
      path("Erlöschen des Antrags", "Der Antrag könnte nach § 146 BGB erloschen sein.", "Der Vortrag trägt das Erlöschen des Antrags.", [
        check("Antrag", "Gab es ein wirksames Angebot zum Vertragsschluss?", "145"),
        alternatives("Erlöschensgrund", "Wodurch erlosch das Angebot?", [
          check("Ablehnung", "Ist dem Antragenden eine wirksame Ablehnung zugegangen?"),
          check("Keine rechtzeitige Annahme", "Lief die maßgebliche Annahmefrist ab, ohne dass eine Annahme rechtzeitig wurde oder nach § 149 BGB als rechtzeitig gilt?", "147")
        ])
      ])
    ],
    "147": [
      path("Rechtzeitige Annahme", "Die Annahmeerklärung könnte innerhalb der nach §§ 147 ff. BGB maßgeblichen Frist erfolgt sein.", "Die Annahme ist nach dem eingegebenen Vortrag als rechtzeitig zu behandeln.", [
        check("Noch annahmefähiger Antrag", "Lag ein wirksamer, vor der Annahme nicht abgelehnter Antrag vor?", "145"),
        check("Übereinstimmende Annahme", "Drückt die Erklärung vorbehaltloses Einverständnis mit dem vorgeschlagenen Inhalt aus?", "150"),
        alternatives("Maßgebliche Annahmefrist", "Unter welchen Umständen erfolgte die Annahme rechtzeitig?", [
          check("Anwesende", "Wurde das Angebot gegenüber einem Anwesenden, auch am Telefon, sofort angenommen (§ 147 I BGB)?"),
          check("Abwesende", "Ging die Annahme bis zu dem Zeitpunkt ein, bis zu dem der Antragende unter regelmäßigen Umständen eine Antwort erwarten durfte (§ 147 II BGB)?"),
          check("Bestimmte Frist", "Hat der Antragende eine Frist bestimmt und wurde sie eingehalten?", "148"),
          check("Verspätete Übermittlung", "Greift die Sonderregel für eine erkennbar rechtzeitig abgesandte und verspätet zugegangene Annahme?", "149"),
          check("Annahme ohne Zugang", "War die Erklärung gegenüber dem Antragenden entbehrlich und wurde der Annahmewille rechtzeitig nach außen betätigt?", "151")
        ])
      ])
    ],
    "148": [
      path("Bestimmte Annahmefrist", "Der Empfänger könnte den Antrag innerhalb der nach § 148 BGB bestimmten Frist angenommen haben.", "Die vom Antragenden bestimmte Annahmefrist ist nach dem Vortrag gewahrt.", [
        check("Fristbestimmung", "Welche Frist hat der Antragende für die Annahme seines Angebots gesetzt?"),
        check("Annahme innerhalb der Frist", "Wann begann und endete die Frist, und wann wurde die Annahme wirksam?", "130")
      ])
    ],
    "150": [
      path("Geänderte Annahme · Abs. 2", "Die Antwort könnte nach § 150 Abs. 2 BGB als Ablehnung verbunden mit einem neuen Antrag gelten.", "Die Antwort ist nach den geprüften Merkmalen eine Ablehnung mit neuem Antrag.", [
        check("Ursprüngliches Angebot", "Welche konkrete Vertragsfassung wurde angeboten?", "145"),
        check("Annahme mit Änderungen", "Macht der Erklärende sein Einverständnis von einer Erweiterung, Einschränkung oder sonstigen Änderung abhängig? Welche Formulierung belegt dies?")
      ]),
      path("Verspätete Annahme · Abs. 1", "Die Annahme könnte wegen Verspätung nach § 150 Abs. 1 BGB als neuer Antrag gelten.", "Die verspätete Annahme ist nach dem Vortrag als neuer Antrag einzuordnen.", [
        check("Annahme des Angebots", "Hat der Empfänger sein vorbehaltloses Einverständnis mit dem Angebot erklärt?", "145"),
        check("Verspätung", "Ging die Annahme nach Ablauf der maßgeblichen Frist ein, ohne nach § 149 BGB als rechtzeitig zu gelten?", "147")
      ])
    ],
    "151": [
      path("Annahme ohne Erklärung gegenüber dem Antragenden", "Ein Vertrag könnte nach § 151 Satz 1 BGB durch Annahme ohne Erklärung gegenüber dem Antragenden zustande gekommen sein.", "Der Vortrag trägt den Vertragsschluss auf diesem Weg.", [
        check("Angebot", "Welches hinreichend bestimmte Vertragsangebot lag vor?", "145"),
        alternatives("Erklärung gegenüber dem Antragenden entbehrlich", "Warum bedurfte es keiner Erklärung gegenüber dem Antragenden?", [
          check("Verkehrssitte", "War nach der Verkehrssitte eine Annahmeerklärung gegenüber dem Antragenden nicht zu erwarten?"),
          check("Verzicht", "Hat der Antragende auf die Erklärung ihm gegenüber verzichtet?")
        ]),
        check("Rechtzeitige Annahmehandlung", "Welche nach außen erkennbare Handlung betätigte den Annahmewillen, solange der Antrag nach § 151 Satz 2 BGB noch bestand?")
      ])
    ],
    "164": [
      path("Unmittelbare Wirkung der Stellvertretung", "Die Erklärung des Handelnden könnte nach § 164 Abs. 1 BGB unmittelbar für und gegen den Vertretenen wirken.", "Die Erklärung ist nach dem eingegebenen Vortrag dem Vertretenen zuzurechnen.", [
        ...outwardAuthority(),
        authorityOptions()
      ]),
      path("Duldungsvollmacht", "Der Vertretene könnte sich nach den Grundsätzen der Duldungsvollmacht so behandeln lassen müssen, als habe er Vollmacht erteilt.", "Die geprüften Umstände tragen die Zurechnung über eine Duldungsvollmacht.", [
        check("Auftreten als Vertreter", "Bei welchen Gelegenheiten ist der Handelnde gegenüber Dritten im Namen des Vertretenen aufgetreten?"),
        check("Kenntnis und Dulden", "Kannte der Vertretene dieses Auftreten und hat er es trotz einer Möglichkeit zum Einschreiten bewusst geschehen lassen?"),
        check("Schutzwürdiges Vertrauen", "Weshalb durfte der Geschäftspartner das ihm bekannte Dulden nach Treu und Glauben als Bevollmächtigung für gerade dieses Geschäft verstehen?"),
        check("Kausalität", "Hat der Geschäftspartner gerade im Vertrauen auf diesen Rechtsschein abgeschlossen?")
      ]),
      path("Anscheinsvollmacht", "Der Vertretene könnte aufgrund schuldhaft gesetzten Rechtsscheins nach den Grundsätzen der Anscheinsvollmacht gebunden sein.", "Die geprüften Umstände tragen die Zurechnung über eine Anscheinsvollmacht.", [
        check("Rechtsschein einer Bevollmächtigung", "Welche nach außen hervorgetretenen Umstände, insbesondere Dauer und Häufigkeit des Auftretens, ließen eine Bevollmächtigung für dieses Geschäft annehmen?"),
        check("Erkennbarkeit und Vermeidbarkeit", "Hätte der Vertretene das ihm unbekannte Auftreten bei pflichtgemäßer Sorgfalt erkennen und verhindern können?"),
        check("Schutzwürdiges Vertrauen", "Welche Rechtsscheintatsachen kannte der Geschäftspartner, und weshalb durfte er auf eine bestehende Vollmacht schließen?"),
        check("Kausalität", "Hat der Geschäftspartner aufgrund dieses Vertrauens das konkrete Geschäft abgeschlossen?")
      ])
    ],
    "167": [
      path("Erteilung einer Vollmacht", "Der Vertretene könnte dem Handelnden nach § 167 Abs. 1 BGB Vollmacht für das konkrete Geschäft erteilt haben.", "Die Vollmachtserteilung für das bezeichnete Geschäft ist dargelegt.", [
        check("Bevollmächtigung", "Aus welchen ausdrücklichen oder schlüssigen Erklärungen folgt der Wille, Vertretungsmacht einzuräumen?"),
        alternatives("Empfänger der Erklärung", "Wem gegenüber wurde die Vollmacht wirksam erklärt?", [
          check("Innenvollmacht", "Ist die Erklärung dem zu Bevollmächtigenden gegenüber wirksam geworden?"),
          check("Außenvollmacht", "Ist die Erklärung dem Dritten gegenüber wirksam geworden, dem gegenüber die Vertretung stattfinden sollte?")
        ]),
        check("Umfang und Form", "Erfasst der ausgelegte Inhalt der Vollmacht dieses Geschäft und sind gegebenenfalls besondere Formanforderungen gewahrt? § 167 Abs. 2 BGB sieht grundsätzlich Formfreiheit vor.")
      ])
    ],
    "177": [
      path("Genehmigung des Vertrags · Abs. 1", "Der ohne Vertretungsmacht geschlossene Vertrag könnte durch Genehmigung des Vertretenen nach § 177 Abs. 1 BGB wirksam geworden sein.", "Die Wirksamkeit aufgrund nachträglicher Genehmigung ist nach den geprüften Merkmalen dargelegt.", [
        check("Vertrag in fremdem Namen", "Hat jemand als Vertreter einen Vertrag für den Vertretenen geschlossen?", "164"),
        check("Fehlende Vertretungsmacht", "Fehlte bei Vertragsschluss die erforderliche Vertretungsmacht einschließlich einer Bindung aus Rechtsschein?", "167"),
        check("Wirksame Genehmigung", "Hat der Vertretene den konkreten Vertrag ausdrücklich oder schlüssig genehmigt? Nach einer Aufforderung gemäß § 177 Abs. 2 BGB muss die Erklärung binnen zwei Wochen gegenüber dem anderen Teil erfolgen.", "184"),
        check("Genehmigungsfähiger Vertrag", "War der Vertrag bei der Genehmigung noch schwebend unwirksam, insbesondere ohne endgültige Verweigerung oder wirksamen Widerruf des anderen Teils?", "178")
      ])
    ],
    "280": [
      path("Schadensersatz neben der Leistung · Abs. 1", "Der Gläubiger könnte Ersatz eines durch die Pflichtverletzung verursachten Begleitschadens aus § 280 Abs. 1 BGB verlangen.", "Die geprüften Voraussetzungen eines Schadensersatzanspruchs neben der Leistung sind dargelegt.", [
        obligation(), breach(), loss(), liability(),
        check("Schadensart", "Bleibt dieser Schaden auch bei nachgeholter ordnungsgemäßer Leistung bestehen und beruht er auf einer anderen Pflichtverletzung als der bloßen Verzögerung?")
      ]),
      path("Verzögerungsschaden · Abs. 1 und 2", "Der Gläubiger könnte Ersatz des Verzögerungsschadens aus §§ 280 Abs. 1 und 2, 286 BGB verlangen.", "Der Vortrag trägt die geprüften Voraussetzungen eines Anspruchs auf Ersatz des Verzögerungsschadens.", [
        obligation(),
        check("Schuldnerverzug", "Befand sich der Schuldner während des maßgeblichen Zeitraums mit einer fälligen und durchsetzbaren Leistungspflicht in Verzug?", "286"),
        check("Verzögerungsbedingter Schaden", "Welcher ersatzfähige Schaden entstand gerade durch die Verspätung ab Verzugseintritt?", "249")
      ]),
      path("Schadensersatz statt der Leistung · § 281", "Der Gläubiger könnte wegen ausbleibender oder mangelhafter Leistung Schadensersatz statt der Leistung aus §§ 280 Abs. 1 und 3, 281 BGB verlangen.", "Die geprüften Voraussetzungen des Schadensersatzes statt der Leistung sind dargelegt.", [
        obligation(),
        check("Fällige, durchsetzbare Leistung", "Welche Leistung war fällig und durchsetzbar und wurde nicht oder nicht wie geschuldet erbracht?"),
        term(), liability(), loss(),
        check("Umfang des Ersatzverlangens", "Deckt § 281 Abs. 1 BGB den verlangten Umfang? Bei Schadensersatz statt der ganzen Leistung sind bei Teilleistung das fehlende Interesse und bei Schlechtleistung die Erheblichkeit zu prüfen.", "281")
      ])
    ],
    "286": [
      path("Schuldnerverzug", "Der Schuldner könnte mit seiner Leistung nach § 286 BGB in Verzug geraten sein.", "Nach den Angaben sind die geprüften Voraussetzungen des Verzugs erfüllt.", [
        check("Fällige und durchsetzbare Forderung", "Welche Leistung konnte der Gläubiger zu welchem Zeitpunkt verlangen?", "271"),
        check("Ausbleiben der möglichen Leistung", "Welche geschuldete und noch mögliche Leistung blieb trotz Fälligkeit aus?"),
        alternatives("Verzugsauslöser", "Welche Tatsache löste den Verzug aus?", [
          check("Mahnung", "Hat der Gläubiger nach Fälligkeit eindeutig zur Leistung aufgefordert oder eine der Mahnung gleichstehende Maßnahme ergriffen (§ 286 Abs. 1 BGB)?"),
          check("Entbehrlichkeit", "Welcher Tatbestand des § 286 Abs. 2 BGB macht die Mahnung entbehrlich, etwa ein kalendermäßig bestimmter Leistungstermin?"),
          check("30-Tage-Regel", "Liegen bei einer Entgeltforderung Fälligkeit, Zugang der Rechnung und Ablauf der 30 Tage vor? Bei Verbrauchern ist grundsätzlich ein besonderer Hinweis erforderlich (§ 286 Abs. 3 BGB).")
        ]),
        check("Verantwortlichkeit", "Hat der Schuldner den Grund der Verzögerung zu vertreten? Eine Entlastung ist nach § 286 Abs. 4 BGB vom Schuldner darzulegen.", "276")
      ])
    ],
    "812": [
      path("Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1", "Der Leistende könnte vom Empfänger Herausgabe des Erlangten aus § 812 Abs. 1 Satz 1 Alt. 1 BGB verlangen.", "Der Vortrag trägt den Grundtatbestand der Leistungskondiktion. Der Umfang richtet sich nach §§ 818 ff. BGB.", [
        obtained(), performance(),
        check("Ohne rechtlichen Grund", "Weshalb fehlte von Anfang an ein Rechtsgrund für das Behaltendürfen? Welche Vereinbarung, Verbindlichkeit oder gesetzliche Grundlage kam für den konkreten Leistungszweck in Betracht?")
      ]),
      path("Eingriffskondiktion · Abs. 1 S. 1 Alt. 2", "Der Betroffene könnte Herausgabe eines durch Eingriff erlangten Vorteils aus § 812 Abs. 1 Satz 1 Alt. 2 BGB verlangen.", "Die geprüften Voraussetzungen einer Eingriffskondiktion sind dargelegt.", [
        obtained(),
        check("Eingriff in fremde Rechtsposition", "Durch welchen Eingriff wurde ein Vorteil gezogen, dessen Nutzung dem Anspruchsteller nach dem Zuweisungsgehalt seines Rechts zusteht?"),
        check("Auf Kosten des Anspruchstellers", "Wie hängen die Nutzung seiner Rechtsposition und die konkrete Bereicherung zusammen?"),
        check("In sonstiger Weise", "Warum ist der Erwerb keiner vorrangigen Leistungsbeziehung zuzuordnen? Wie verlaufen bei mehreren Beteiligten die Leistungsbeziehungen?"),
        check("Ohne rechtlichen Grund", "Welche Umstände zeigen, dass dem Empfänger kein Recht zum Behalten dieses Vorteils zusteht?")
      ]),
      path("Späterer Wegfall · Abs. 1 S. 2 Alt. 1", "Der Leistende könnte wegen späteren Wegfalls des Rechtsgrundes Herausgabe nach § 812 Abs. 1 Satz 2 Alt. 1 BGB verlangen.", "Die geprüften Voraussetzungen des späteren Wegfalls des Rechtsgrundes sind dargelegt.", [
        obtained(), performance(),
        check("Anfänglicher Rechtsgrund", "Auf welcher zunächst wirksamen Grundlage wurde geleistet?"),
        check("Späterer Wegfall", "Welches nachträgliche Ereignis beseitigte den Rechtsgrund für das Behaltendürfen? Welchen Raum lässt ein spezielles Rückabwicklungsregime?")
      ]),
      path("Verfehlter Zweck · Abs. 1 S. 2 Alt. 2", "Der Leistende könnte wegen Nichteintritts des bezweckten Erfolgs Herausgabe nach § 812 Abs. 1 Satz 2 Alt. 2 BGB verlangen.", "Die geprüften Voraussetzungen der Zweckverfehlung sind dargelegt.", [
        obtained(), performance(),
        check("Zweckabrede", "Welchen über die Leistung selbst hinausgehenden, nicht als Gegenleistung geschuldeten Erfolg haben die Beteiligten übereinstimmend zum Zweck der Leistung gemacht?"),
        check("Ausbleiben des Erfolgs", "Welche Tatsachen zeigen, dass dieser vereinbarte Erfolg endgültig ausblieb?")
      ])
    ]
  };
})();
