// Ergänzende Prüfpfade für Besitz, Eigentum, Unterhalt, Sorge und Erbfolge.
(() => {
  "use strict";

  const check = (label, question, ref) => ({ label, question, ref });
  const path = (title, obersatz, conclusion, ...checks) => ({ title, obersatz, conclusion, checks });
  const either = (label, question, ...any) => ({ label, question, any });

  function besitzschutz() {
    return [
      check("Eigener Besitz", "Welche tatsächliche Sachherrschaft hatte der Anspruchsteller vor der Störung? Mittelbarer Besitz kann nach § 869 genügen.", "854"),
      check("Verbotene Eigenmacht", "Wie wurde die Besitzausübung ohne den Willen des Besitzers und ohne gesetzliche Gestattung beeinträchtigt?", "858"),
      check("Verantwortlichkeit des Störers", "Welche Handlung oder welcher Zustand lässt sich dem in Anspruch Genommenen als Störer zurechnen?", "862"),
      check("Kein Ausschluss nach Abs. 2", "Bleibt der Anspruch unter Berücksichtigung der Fehlerhaftigkeit des Besitzes gegenüber dem Störer oder seinem Rechtsvorgänger und des Zeitpunkts des Besitzerwerbs bestehen?", "858"),
      check("Anspruch besteht fort", "Ist der Anspruch unter Berücksichtigung der Jahresfrist, einer rechtzeitigen Klage und eines etwaigen rechtskräftigen Urteils erhalten?", "864")
    ];
  }

  const entziehung = check("Unfreiwilliger Besitzverlust", "Hat der Eigentümer oder, bei nur mittelbarem Besitz des Eigentümers, sein unmittelbarer Besitzer den Besitz ohne seinen Willen verloren?", "935");
  const erbe = check("Erbfall", "Wann ist der Erblasser verstorben?", "1922");

  Object.assign(window.BGB_SCHEMAS, {
    "858": [
      path("Verbotene Eigenmacht · Abs. 1",
        "Im Verhalten des Betroffenen könnte verbotene Eigenmacht gegenüber dem Besitzer liegen.",
        "Die dargelegte Besitzbeeinträchtigung erfüllt die Merkmale verbotener Eigenmacht.",
        check("Bestehender Besitz", "Wer übte vor dem Eingriff tatsächliche Sachherrschaft aus?", "854"),
        either("Art des Eingriffs", "Wie wurde der Besitz beeinträchtigt?",
          check("Besitzentziehung", "Verlor der bisherige Besitzer seine Sachherrschaft durch den Eingriff?"),
          check("Besitzstörung", "Wie wurde die Ausübung der Sachherrschaft bei fortbestehendem Besitz beeinträchtigt?")),
        check("Fehlender Wille des Besitzers", "Geschah der Eingriff ohne den Willen des Besitzers?", "858"),
        check("Keine gesetzliche Gestattung", "Welche Umstände sprechen dafür, dass der Eingriff ohne gesetzliche Gestattung erfolgte? Ein bloßer Herausgabeanspruch gestattet regelmäßig keine Besitzentziehung.", "859"))
    ],
    "862": [
      path("Beseitigung der Besitzstörung",
        "Der Besitzer könnte vom Störer die Beseitigung der Besitzstörung verlangen.",
        "Der Vortrag trägt den Anspruch auf Beseitigung der fortdauernden Störung.",
        ...besitzschutz(), check("Störung dauert an", "Welche konkrete Beeinträchtigung besteht noch und lässt sich durch die verlangte Maßnahme beseitigen?", "862")),
      path("Unterlassung weiterer Störungen",
        "Der Besitzer könnte vom Störer Unterlassung weiterer Besitzstörungen verlangen.",
        "Der Vortrag trägt den Anspruch auf Unterlassung der zu besorgenden Störungen.",
        ...besitzschutz(), check("Weitere Störungen zu besorgen", "Welche Umstände tragen nach dem erfolgten Eingriff die Besorgnis weiterer gleichartiger Störungen?", "862"))
    ],
    "935": [
      path("Ausschluss des gutgläubigen Erwerbs",
        "Ein Eigentumserwerb vom Nichtberechtigten könnte am Abhandenkommen der Sache scheitern.",
        "Das Abhandenkommen schließt den geprüften Erwerb nach §§ 932 bis 934 BGB aus.",
        check("Erwerbstatbestand", "Steht ein Erwerb vom Nichtberechtigten nach §§ 932 bis 934 an einer beweglichen Sache in Frage?", "932"),
        entziehung,
        check("Keine Ausnahme", "Greift keine Ausnahme für Geld, Inhaberpapiere, öffentliche Versteigerung oder eine Versteigerung nach § 979 Abs. 1a?", "935"))
    ],
    "937": [
      path("Ersitzung einer beweglichen Sache",
        "Der Eigenbesitzer könnte Eigentum an der beweglichen Sache durch Ersitzung erworben haben.",
        "Die dargelegten Umstände tragen den Eigentumserwerb durch Ersitzung.",
        check("Bewegliche Sache im Eigenbesitz", "Welche bewegliche Sache hatte der Erwerber als ihm gehörend in Besitz?", "872"),
        check("Zehnjährige Besitzzeit", "War die erforderliche Zeit des Eigenbesitzes unter Berücksichtigung von Anrechnung, Hemmung und Unterbrechung erfüllt?", "943"),
        check("Guter Glaube bei Erwerb", "War dem Erwerber beim Erwerb des Eigenbesitzes weder bekannt noch grob fahrlässig unbekannt, dass er kein Eigentümer war?", "937"),
        check("Keine spätere Kenntnis", "Blieb ihm vor Ablauf der Ersitzungszeit unbekannt, dass ihm das Eigentum nicht zustand?", "937"))
    ],
    "946": [
      path("Verbindung mit einem Grundstück",
        "Das Eigentum am Grundstück könnte sich auf die damit verbundene Sache erstrecken.",
        "Das Grundstückseigentum erstreckt sich auf die verbundene Sache.",
        check("Bewegliche Sache und Grundstück", "Welche zuvor bewegliche Sache wurde mit welchem Grundstück verbunden und wer ist Eigentümer des Grundstücks?", "946"),
        check("Wesentlicher Bestandteil", "Welche Art und Dauer der Verbindung machen die Sache zum wesentlichen Bestandteil des Grundstücks?", "94"),
        check("Kein Scheinbestandteil", "Warum steht § 95 der Bestandteilseigenschaft nicht entgegen? Untersuche insbesondere, ob die Verbindung dauerhaft sein sollte.", "95"))
    ],
    "986": [
      path("Eigenes Recht zum Besitz · Abs. 1 Satz 1",
        "Der Besitzer könnte die Herausgabe wegen eines eigenen Besitzrechts gegenüber dem Eigentümer verweigern.",
        "Der Besitzer darf die Herausgabe im Umfang seines eigenen Besitzrechts verweigern.",
        check("Besitz an der verlangten Sache", "Besitzt der Anspruchsgegner gerade die vom Eigentümer herausverlangte Sache?", "985"),
        check("Eigenes Recht gegenüber dem Eigentümer", "Welches dingliche oder schuldrechtliche Rechtsverhältnis berechtigt den Besitzer gegenüber diesem Eigentümer zum Besitz?", "986"),
        check("Fortbestand und Reichweite", "Deckt das fortbestehende Recht die konkrete Nutzung und den maßgeblichen Zeitraum?", "986")),
      path("Abgeleitetes Recht zum Besitz · Abs. 1",
        "Der unmittelbare Besitzer könnte sich gegenüber dem Eigentümer auf ein vom mittelbaren Besitzer abgeleitetes Besitzrecht berufen.",
        "Das abgeleitete Besitzrecht berechtigt im geprüften Umfang zur Verweigerung der Herausgabe an den Eigentümer.",
        check("Besitzmittlung", "Durch welches Verhältnis vermittelt der unmittelbare Besitzer einem anderen den Besitz?", "868"),
        check("Besitzrecht des mittelbaren Besitzers", "Welches fortbestehende Recht zum Besitz hat der mittelbare Besitzer gegenüber dem Eigentümer?", "986"),
        check("Ableitung und Befugnis zur Überlassung", "Leitet der unmittelbare Besitzer hieraus sein Recht ab und durfte der mittelbare Besitzer ihm den Besitz überlassen? Bei fehlender Befugnis ist das Herausgabeziel nach Satz 2 zu bestimmen.", "986")),
      path("Einwendungen bei Abtretung · Abs. 2",
        "Der Besitzer könnte dem neuen Eigentümer eine Einwendung gegen den abgetretenen Herausgabeanspruch entgegensetzen.",
        "Die geprüfte Einwendung wirkt gegenüber dem neuen Eigentümer im Umfang ihrer Wirkung gegen den abgetretenen Anspruch.",
        check("Veräußerung durch Abtretung", "Wurde die Sache nach § 931 durch Abtretung des Herausgabeanspruchs an den neuen Eigentümer veräußert?", "931"),
        check("Einwendung gegen den Herausgabeanspruch", "Welche konkrete Einwendung steht dem Besitzer gegen den abgetretenen Anspruch zu und welche Wirkung hat sie?", "986"))
    ],
    "1602": [
      path("Bedürftigkeit · Abs. 1",
        "Der Unterhalt begehrende Verwandte könnte außerstande sein, sich selbst zu unterhalten.",
        "Nach dem Vortrag ist ein ungedeckter Unterhaltsbedarf in dem geprüften Umfang dargelegt.",
        check("Bedarf", "Welcher angemessene Lebensbedarf ergibt sich nach der Lebensstellung des Berechtigten?", "1610"),
        check("Verfügbare Eigenmittel", "Welche Einkünfte, verwertbaren Vermögenswerte und zumutbar erzielbaren Einkünfte sind in dieser Unterhaltsbeziehung anzurechnen?", "1602"),
        check("Unterdeckung", "Welcher Teil des Bedarfs verbleibt nach Anrechnung der maßgeblichen Eigenmittel?", "1602")),
      path("Minderjähriges Kind gegenüber Eltern · Abs. 2",
        "Das minderjährige Kind könnte trotz eigenen Vermögens von seinen Eltern Unterhalt verlangen.",
        "Soweit die maßgeblichen Einkünfte den Unterhalt nicht decken, steht eigenes Vermögen dem Anspruch nach § 1602 Abs. 2 grundsätzlich nicht entgegen.",
        check("Kind und Elternteil", "Ist der Berechtigte ein minderjähriges Kind des in Anspruch genommenen Elternteils?", "1601"),
        check("Ungedeckter Bedarf", "In welcher Höhe decken Einkünfte aus dem Vermögen und der Ertrag der Arbeit den Unterhalt des Kindes nicht?", "1602"))
    ],
    "1603": [
      path("Allgemeine Leistungsfähigkeit · Abs. 1",
        "Der in Anspruch genommene Verwandte könnte leistungsfähig sein.",
        "Der Unterhaltspflichtige kann Unterhalt im geprüften Umfang aus seinen verfügbaren Mitteln gewähren.",
        check("Unterhaltsrelevante Mittel", "Welche Einkünfte und gegebenenfalls einzusetzenden Vermögenswerte stehen zur Verfügung?", "1603"),
        check("Sonstige Verpflichtungen", "Welche berücksichtigungsfähigen Verpflichtungen mindern die verfügbaren Mittel und welcher Rang kommt konkurrierenden Berechtigten zu?", "1609"),
        check("Eigener angemessener Unterhalt", "Welcher Betrag kann ohne Gefährdung des eigenen angemessenen Unterhalts geleistet werden?", "1603")),
      path("Gesteigerte Pflicht der Eltern · Abs. 2",
        "Ein Elternteil könnte zum gleichmäßigen Einsatz aller verfügbaren Mittel für sich und sein Kind verpflichtet sein.",
        "Der gesteigerte Maßstab des § 1603 Abs. 2 gilt für die Verteilung der verfügbaren Mittel.",
        check("Unzureichende allgemeine Leistungsfähigkeit", "Befindet sich der in Anspruch genommene Elternteil in der in Absatz 1 bezeichneten Lage?", "1603"),
        either("Begünstigtes Kind", "Welcher Personengruppe gehört das Kind an?",
          check("Minderjähriges Kind", "Ist das Kind minderjährig?", "2"),
          check("Privilegiertes volljähriges Kind", "Ist das Kind unverheiratet, unter 21, in allgemeiner Schulausbildung und lebt es im Haushalt mindestens eines Elternteils?", "1603")),
        check("Keine Ausnahme nach Satz 3", "Fehlt ein anderer unterhaltspflichtiger Verwandter, der den Unterhalt decken kann, und lässt sich der Unterhalt nicht aus dem Stamm des Kindesvermögens bestreiten?", "1603"))
    ],
    "1626": [
      path("Inhaberschaft und Umfang der Sorge · Abs. 1",
        "Der Elternteil könnte für die betreffende Angelegenheit personensorge- oder vermögenssorgeberechtigt sein.",
        "Die geprüfte Angelegenheit liegt innerhalb der elterlichen Sorge dieses Elternteils.",
        check("Minderjähriges Kind", "Betrifft die Angelegenheit ein minderjähriges Kind des Elternteils?", "2"),
        check("Zuordnung der Sorge", "Woraus ergibt sich die aktuelle Sorgeberechtigung dieses Elternteils? Berücksichtige § 1626a und familiengerichtliche Entscheidungen.", "1626a"),
        check("Erfasste Angelegenheit", "Betrifft die Entscheidung Personen- oder Vermögenssorge und ist der betreffende Teil der Sorge dem Elternteil verblieben?", "1631")),
      path("Beteiligung des Kindes · Abs. 2",
        "Bei der Ausübung der Sorge könnten die Eltern das Kind nach Maßgabe seines Entwicklungsstands einbezogen haben.",
        "Der Vortrag trägt eine am Entwicklungsstand des Kindes orientierte Beteiligung.",
        check("Wachsende Selbständigkeit", "Wie wurden Fähigkeit und Bedürfnis des Kindes zu eigenverantwortlichem Handeln in der konkreten Frage berücksichtigt?", "1626"),
        check("Besprechung und Einvernehmen", "Welche Besprechung war nach seinem Entwicklungsstand angezeigt und wie haben die Eltern sich um Einvernehmen bemüht?", "1626"))
    ],
    "1626a": [
      path("Gemeinsame Sorge · Abs. 1",
        "Den bei Geburt des Kindes unverheirateten Eltern könnte die Sorge gemeinsam zustehen.",
        "Der Vortrag trägt die gemeinsame elterliche Sorge im geprüften Umfang.",
        check("Eltern bei Geburt unverheiratet", "Waren die rechtlichen Eltern bei Geburt des Kindes nicht miteinander verheiratet?", "1626a"),
        either("Grund gemeinsamer Sorge", "Wodurch ist gemeinsame Sorge begründet worden?",
          check("Sorgeerklärungen", "Haben beide Eltern wirksame Sorgeerklärungen in vorgeschriebener Form abgegeben?", "1626d"),
          check("Spätere Eheschließung", "Haben die Eltern einander nach der Geburt geheiratet?", "1626a"),
          check("Gerichtliche Übertragung", "In welchem Umfang hat das Familiengericht beiden Eltern die Sorge gemeinsam übertragen?", "1626a")),
        check("Fortbestand", "Deckt die gegenwärtige Sorgerechtslage nach späteren Entscheidungen noch die streitige Angelegenheit?", "1671"))
    ],
    "1923": [
      path("Erbfähigkeit einer natürlichen Person",
        "Die als Erbe berufene Person könnte zur Zeit des Erbfalls erbfähig gewesen sein.",
        "Die natürliche Person erfüllt die zeitlichen Voraussetzungen der Erbfähigkeit.",
        erbe,
        either("Leben zur Zeit des Erbfalls", "Auf welcher Grundlage ist die zeitliche Voraussetzung erfüllt?",
          check("Bereits geboren", "Lebte die bereits geborene Person beim Tod des Erblassers?", "1923"),
          check("Bereits gezeugt", "War das später lebend geborene Kind beim Erbfall bereits gezeugt?", "1923")))
    ],
    "1931": [
      path("Gesetzlicher Ehegattenerbteil",
        "Der überlebende Ehegatte könnte in der ermittelten Quote als gesetzlicher Erbe berufen sein.",
        "Der Vortrag trägt das gesetzliche Ehegattenerbrecht in der anhand von Verwandtenerbfolge und Güterstand ermittelten Quote.",
        check("Überlebender Ehegatte", "Bestand im Zeitpunkt des Erbfalls eine wirksame Ehe mit dem Erblasser?", "1922"),
        check("Gesetzliche Erbfolge greift", "Kommt für den betrachteten Nachlassanteil die gesetzliche Erbfolge zum Zuge?", "1937"),
        check("Kein Ausschluss", "Ist das gesetzliche Erbrecht erhalten, insbesondere unter Berücksichtigung von § 1933, eines Erbverzichts und einer Ausschlagung?", "1933"),
        either("Grundquote", "Welche Gruppe bestimmt den gesetzlichen Anteil vor güterrechtlicher Anpassung?",
          check("Neben Verwandten erster Ordnung", "Sind Abkömmlinge als gesetzliche Erben berufen? Die Grundquote des Ehegatten beträgt ein Viertel.", "1924"),
          check("Neben zweiter Ordnung oder Großeltern", "Sind Verwandte zweiter Ordnung oder Großeltern berufen? Grundquote ist die Hälfte. Beim Zusammentreffen mit Großeltern ist der zusätzliche Anteil nach § 1931 Abs. 1 Satz 2 zu prüfen.", "1931"),
          check("Keine der genannten Gruppen", "Fehlen Erben der ersten und zweiten Ordnung sowie Großeltern, sodass der Ehegatte allein erbt?", "1931")),
        check("Güterstand und Endquote", "Ergibt sich bei Zugewinngemeinschaft die Erhöhung nach § 1371 oder bei Gütertrennung die Gleichteilung nach Absatz 4? Welche endgültige Quote folgt?", "1371"))
    ],
    "1933": [
      path("Ausschluss des Ehegattenerbrechts",
        "Das Erbrecht des überlebenden Ehegatten und sein Recht auf den Voraus könnten ausgeschlossen sein.",
        "Das gesetzliche Ehegattenerbrecht und das Recht auf den Voraus sind nach dem vorgetragenen Sachverhalt ausgeschlossen.",
        erbe,
        either("Familiensache beim Erbfall", "Welche Alternative war beim Tod des Erblassers erfüllt?",
          check("Scheidung", "Lagen die Scheidungsvoraussetzungen vor und hatte der Erblasser die Scheidung beantragt oder ihr zugestimmt?", "1565"),
          check("Aufhebung", "War der Erblasser berechtigt, die Aufhebung der Ehe zu beantragen, und hatte er diesen Antrag gestellt?", "1313")))
    ],
    "1953": [
      path("Wirkung der Ausschlagung",
        "Die Erbschaft könnte infolge einer wirksamen Ausschlagung rückwirkend einem anderen Erben angefallen sein.",
        "Der Anfall an den Ausschlagenden gilt als nicht erfolgt. Die nachrückende Person erbt mit Wirkung ab dem Erbfall.",
        erbe,
        check("Ausschlagungsrecht", "War der Ausschlagende berufen und zur Ausschlagung noch berechtigt, insbesondere vor Annahme der Erbschaft?", "1943"),
        check("Wirksame Erklärung", "Wurde die Ausschlagung in der vorgeschriebenen Form gegenüber dem zuständigen Nachlassgericht erklärt?", "1945"),
        check("Frist gewahrt", "Wann begann die maßgebliche Ausschlagungsfrist und wann ging die Erklärung rechtzeitig ein?", "1944"),
        check("Nachrückende Person", "Wer wäre nach Verfügung von Todes wegen oder gesetzlicher Erbfolge berufen, wenn der Ausschlagende beim Erbfall nicht gelebt hätte?", "1953"))
    ]
  });
})();
