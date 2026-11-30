// Geschlossener Frage-Antwort-Einstieg. Jede Antwort führt zu einer weiteren Frage,
// zu einem Themenkatalog, zur Gesetzesauswahl oder zu einem Prüfziel. Der Baum enthält
// keine Freitextfelder und entscheidet keinen Fall; er wählt nur die passende Prüfung.
(() => {
  "use strict";
  // Prüfziel: Gesetz, Vorschrift, Anfang des Pfadtitels, Satz für die Bestätigung.
  const Z = (law, id, path, satz, more = {}) => ({ ziel: [law, id, path], satz, ...more });
  const katalog = (domain) => ({ katalog: domain });
  const gesetz = (...laws) => ({ gesetz: laws });
  const also = (label, law, id, path) => [label, law, id, path];
  const none = "Nichts davon passt";

  const knoten = {
    start: {
      frage: "Was möchten Sie erreichen?",
      hilfe:
        "Wählen Sie die Antwort, die Ihrem Anliegen am nächsten kommt. Jeder Weg endet bei einer Prüfung, die Sie Merkmal für Merkmal durchklicken.",
      antworten: [
        ["Geld bekommen oder zurückbekommen", "geld"],
        ["Eine Sache, eine Reparatur oder eine andere Leistung bekommen", "leistung"],
        ["Miete und Wohnung: Kaution, Mängel, Kündigung oder Miethöhe", "miete"],
        ["Einen Vertrag, eine Erklärung oder ein Testament angreifen oder beenden", "loesen"],
        ["Mich gegen eine Forderung oder eine Sicherheit verteidigen", "abwehr"],
        ["Eine Erlaubnis oder Pflicht klären: Bank, Zahlungsdienst, KI oder Geldwäsche", "aufsicht"],
        ["Ein Unternehmen ist in der Krise: Insolvenz oder Restrukturierung", "krise"],
        ["Etwas von einer Behörde bekommen oder mich gegen sie wehren", "behoerde"],
        ["Prüfen, ob sich jemand strafbar gemacht hat", "straftat"],
        ["Streit in Gesellschaft, Wohnungseigentum, Arbeit, Familie oder Erbe", "verband"],
        ["Ein Gerichtsverfahren oder Kosten klären", "verfahren"],
        [none + ": Gesetz und Vorschrift selbst wählen", gesetz()],
      ],
    },

    // ------------------------------------------------------------------ Geld
    geld: {
      frage: "Woraus soll sich die Zahlung ergeben?",
      antworten: [
        ["Aus einem Kauf", "geldKauf"],
        ["Aus einem Mietverhältnis", "miete"],
        ["Aus Darlehen, Bürgschaft oder einer anderen Kreditsicherheit", "geldKredit"],
        ["Aus Arbeit, Werkvertrag oder Auftrag", "geldArbeit"],
        ["Von meiner Bank: falsche Abbuchung, Überweisung oder Entgelt", "geldBank"],
        ["Ich habe ohne Grund gezahlt und will das Geld zurück", "geldRueck"],
        ["Schadensersatz, weil mir jemand einen Schaden zugefügt hat", "schaden"],
        ["Unterhalt, Zugewinn, Pflichtteil oder Erbe", "familieErbe"],
        ["Als Gesellschaft oder Insolvenzverwalter: Rückgewähr, Einlage oder Organhaftung", "geldUnternehmen"],
        [none, katalog("bgb")],
      ],
    },
    geldKauf: {
      frage: "Welche Rolle haben Sie bei dem Kauf?",
      antworten: [
        [
          "Ich habe verkauft und will den Kaufpreis",
          Z("BGB", "433", "Kaufpreiszahlung", "Sie wollen als Verkäufer den Kaufpreis verlangen.", {
            auch: [also("Verzugszinsen verlangen", "BGB", "288", "Verzugszinsen")],
          }),
        ],
        ["Ich habe gekauft und die Sache hat einen Mangel", "kaufMangelWer"],
        [
          "Ich habe online, am Telefon oder an der Haustür gekauft und widerrufen",
          Z(
            "BGB",
            "357",
            "Kaufpreis nach Widerruf zurückverlangen",
            "Sie wollen nach einem Widerruf den Kaufpreis zurückverlangen.",
            { frist: "widerruf" },
          ),
        ],
        [none, katalog("bgb")],
      ],
    },
    kaufMangelWer: {
      frage: "Haben Sie als Privatperson bei einem Unternehmen gekauft?",
      hilfe:
        "Davon hängt ab, ob die Sonderregeln für den Verbrauchsgüterkauf gelten, etwa die Beweislastumkehr.",
      antworten: [
        ["Ja, privat bei einem Unternehmen", "kaufMangel", { verbraucher: true }],
        ["Nein, von privat gekauft oder beide Seiten sind Unternehmen", "kaufMangel"],
      ],
    },
    kaufMangel: {
      frage: "Was verlangen Sie wegen des Mangels?",
      hilfe:
        "Grundsätzlich muss der Verkäufer zuerst Gelegenheit zur Nacherfüllung erhalten, bevor Rücktritt, Minderung oder Schadensersatz statt der Leistung in Betracht kommen.",
      antworten: [
        [
          "Reparatur oder Ersatzlieferung",
          Z(
            "BGB",
            "439",
            "Nacherfüllung beim Kauf",
            "Sie wollen wegen eines Mangels der Kaufsache Reparatur oder Ersatzlieferung verlangen.",
            {
              frist: "kaufmangel",
              auch: [
                also("Später zurücktreten und den Kaufpreis zurückverlangen", "BGB", "346", "Kaufpreis nach Mängelrücktritt zurückverlangen"),
                also("Verjährung als Einrede des Verkäufers", "BGB", "214", "Leistungsverweigerung wegen Verjährung"),
              ],
            },
          ),
        ],
        [
          "Kaufpreis zurück gegen Rückgabe der Sache (Rücktritt)",
          Z(
            "BGB",
            "346",
            "Kaufpreis nach Mängelrücktritt zurückverlangen",
            "Sie wollen wegen eines Mangels vom Kauf zurücktreten und den Kaufpreis zurückverlangen.",
            { frist: "kaufmangel" },
          ),
        ],
        [
          "Einen Teil des Kaufpreises zurück (Minderung)",
          Z(
            "BGB",
            "441",
            "Überzahlung nach Kaufpreisminderung zurückverlangen",
            "Sie wollen wegen eines Mangels den Kaufpreis mindern und den zu viel gezahlten Betrag zurückverlangen.",
            { frist: "kaufmangel" },
          ),
        ],
        [
          "Ersatz für einen Folgeschaden, den der Mangel an anderen Sachen oder an mir verursacht hat",
          Z(
            "BGB",
            "280",
            "Schadensersatz neben der Leistung",
            "Sie wollen Ersatz für einen Schaden verlangen, den die mangelhafte Kaufsache verursacht hat.",
            { frist: "kaufmangel" },
          ),
        ],
        [
          "Geld statt Reparatur, weil der Verkäufer den Mangel trotz Frist nicht beseitigt hat",
          Z(
            "BGB",
            "280",
            "Schadensersatz statt der Leistung",
            "Sie wollen wegen des nicht beseitigten Mangels Schadensersatz statt der Leistung verlangen.",
            { frist: "kaufmangel" },
          ),
        ],
        [none, katalog("bgb")],
      ],
    },
    miete: {
      frage: "Worum geht es im Mietverhältnis?",
      hilfe: "Gemeint ist vor allem die Miete von Wohnraum. Für andere Mietverhältnisse gelten teils abweichende Regeln.",
      antworten: [
        [
          "Ich bin Mieter und will meine Kaution zurück",
          Z(
            "BGB",
            "551",
            "Mietkaution nach Mietende zurückverlangen",
            "Sie wollen als Mieter nach dem Auszug Ihre Kaution zurückverlangen.",
            { frist: "mietkaution" },
          ),
        ],
        ["Die Wohnung hat einen Mangel", "mieteMangel"],
        ["Der Vermieter hat gekündigt", "mieteKuendigung"],
        [
          "Der Vermieter verlangt eine höhere Miete",
          Z("BGB", "558", "Zustimmung zur Mieterhöhung", "Sie wollen prüfen, ob der Vermieter die Zustimmung zu einer Mieterhöhung verlangen kann.", { frist: "mieterhoehung" }),
        ],
        [
          "Die Miete war von Anfang an zu hoch (Mietpreisbremse)",
          Z("BGB", "556g", "Zu viel gezahlte Miete zurückverlangen", "Sie wollen als Mieter zu viel gezahlte Miete wegen eines Verstoßes gegen die Mietpreisbremse zurückverlangen."),
        ],
        [
          "Streit um die Betriebskostenabrechnung",
          Z("BGB", "556", "Betriebskostennachzahlung aus der Jahresabrechnung verlangen", "Sie wollen prüfen, ob der Vermieter eine Nachzahlung aus der Betriebskostenabrechnung verlangen kann.", { frist: "betriebskosten" }),
        ],
        [
          "Ich bin Vermieter und verlange Miete",
          Z("BGB", "535", "Mietzahlung", "Sie wollen als Vermieter die Miete verlangen.", {
            auch: [also("Fristlose Kündigung wegen Zahlungsverzugs", "BGB", "543", "Fristlose Kündigung der Wohnung wegen Zahlungsverzugs")],
          }),
        ],
        [
          "Ich bin Vermieter und will die Wohnung zurück",
          Z("BGB", "546", "Rückgabe der Mietsache durch den Mieter", "Sie wollen als Vermieter die Wohnung nach Mietende zurückverlangen.", {
            auch: [
              also("Fristlose Kündigung wegen Zahlungsverzugs", "BGB", "543", "Fristlose Kündigung der Wohnung wegen Zahlungsverzugs"),
              also("Kündigung wegen Eigenbedarfs", "BGB", "573", "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs"),
              also("Entschädigung bei verspäteter Rückgabe", "BGB", "546a", "Nutzungsentschädigung bei Vorenthaltung"),
            ],
          }),
        ],
        [
          "Ich möchte einen Teil der Wohnung untervermieten",
          Z("BGB", "553", "Erlaubnis zur teilweisen Untervermietung", "Sie wollen als Mieter die Erlaubnis zur Untervermietung verlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    mieteMangel: {
      frage: "Was wollen Sie wegen des Mangels der Wohnung erreichen?",
      antworten: [
        [
          "Weniger Miete zahlen, solange der Mangel besteht",
          Z("BGB", "536", "Mietminderung wegen eines Sachmangels", "Sie wollen prüfen, ob die Miete wegen eines Mangels gemindert ist."),
        ],
        [
          "Der Vermieter soll den Mangel beseitigen",
          Z("BGB", "535", "Gebrauchsgewährung", "Sie wollen vom Vermieter verlangen, die Wohnung in vertragsgemäßem Zustand zu erhalten."),
        ],
        [
          "Schadensersatz wegen des Mangels",
          Z("BGB", "536a", "Schadensersatz wegen Mietmangels", "Sie wollen als Mieter Schadensersatz wegen eines Mietmangels verlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    mieteKuendigung: {
      frage: "Worauf stützt der Vermieter die Kündigung?",
      antworten: [
        [
          "Eigenbedarf",
          Z("BGB", "573", "Ordentliche Kündigung der Wohnung wegen Eigenbedarfs", "Sie wollen prüfen, ob eine Eigenbedarfskündigung wirksam ist."),
        ],
        [
          "Mietrückstand, fristlos",
          Z("BGB", "543", "Fristlose Kündigung der Wohnung wegen Zahlungsverzugs", "Sie wollen prüfen, ob eine fristlose Kündigung wegen Zahlungsverzugs wirksam ist."),
        ],
        [
          "Der Vermieter verlangt nach der Kündigung die Räumung",
          Z("BGB", "546", "Rückgabe der Mietsache durch den Mieter", "Sie wollen prüfen, ob der Vermieter die Rückgabe der Wohnung verlangen kann."),
        ],
        [none, gesetz("BGB")],
      ],
    },
    geldKredit: {
      frage: "Worauf stützen Sie die Zahlung?",
      antworten: [
        [
          "Ich habe Geld verliehen und will es zurück",
          Z("BGB", "488", "Rückzahlung des Gelddarlehens", "Sie wollen ein Gelddarlehen zurückverlangen."),
        ],
        [
          "Ich will einen Bürgen in Anspruch nehmen",
          Z("BGB", "765", "Bürgen auf Zahlung in Anspruch nehmen", "Sie wollen einen Bürgen auf Zahlung in Anspruch nehmen.", {
            auch: [also("Sittenwidrigkeit einer Angehörigenbürgschaft", "BGB", "138", "Ehegattenbürgschaft")],
          }),
        ],
        [
          "Ich verlange Zahlung aus einer Garantie",
          Z("BGB", "311", "Garantie – Zahlung beim vereinbarten Garantiefall", "Sie wollen Zahlung aus einer Garantie verlangen."),
        ],
        [
          "Ich weiß nicht genau, welche Sicherheit vereinbart wurde",
          Z("BGB", "311", "Welche Sicherheit wurde vereinbart?", "Sie wollen zuerst klären, welche Kreditsicherheit vereinbart wurde."),
        ],
        [none, katalog("bgb")],
      ],
    },
    geldArbeit: {
      frage: "Welche Vergütung verlangen Sie?",
      antworten: [
        [
          "Lohn für geleistete Arbeit",
          Z("BGB", "611a", "Arbeitsvergütung für geleistete Arbeit", "Sie wollen Vergütung für geleistete Arbeit verlangen."),
        ],
        [
          "Werklohn für ein fertiges Werk, etwa als Handwerker",
          Z("BGB", "631", "Werklohn", "Sie wollen als Unternehmer Werklohn verlangen."),
        ],
        ["Bauen: Abschlag, Sicherheit oder Mängel am Bau", "bau"],
        [
          "Kostenersatz, weil ich einen Werkmangel selbst beseitigt habe",
          Z("BGB", "637", "Aufwendungen für Selbstvornahme ersetzen", "Sie wollen die Kosten einer Selbstvornahme ersetzt verlangen."),
        ],
        [
          "Aufwendungen aus einem Auftrag",
          Z("BGB", "670", "Aufwendungen aus einem Auftrag ersetzen", "Sie wollen Ersatz Ihrer Aufwendungen aus einem Auftrag verlangen."),
        ],
        [
          "Provision als Handelsvertreter",
          Z("HGB", "87a", "Zahlung einer fälligen Handelsvertreterprovision", "Sie wollen als Handelsvertreter Provision verlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    bau: {
      frage: "Worum geht es am Bau?",
      hilfe: "Wählen Sie zwischen Bauvertrag, Bauträgervertrag und Architektenhonorar.",
      antworten: [
        [
          "Ich bin Bauunternehmer oder Handwerker und verlange eine Abschlagszahlung",
          Z("BGB", "632a", "Abschlagszahlung für erbrachte Bauleistungen verlangen", "Sie wollen als Unternehmer eine Abschlagszahlung für erbrachte Bauleistungen verlangen."),
        ],
        [
          "Ich bin Bauunternehmer oder Handwerker und verlange Sicherheit für meinen Werklohn",
          Z("BGB", "650f", "Bauhandwerkersicherung verlangen", "Sie wollen als Unternehmer vom Besteller eine Bauhandwerkersicherung verlangen."),
        ],
        [
          "Ich verlange den Werklohn nach Fertigstellung",
          Z("BGB", "631", "Werklohn", "Sie wollen als Unternehmer Werklohn verlangen."),
        ],
        [
          "Ich bin Bauherr und verlange die Beseitigung von Mängeln",
          Z("BGB", "635", "Nacherfüllung eines Werkes", "Sie wollen als Besteller die Beseitigung von Mängeln am Bauwerk verlangen.", {
            auch: [also("Kostenvorschuss für die Mangelbeseitigung", "BGB", "637", "Vorschuss für die Mangelbeseitigung am Werk")],
          }),
        ],
        [
          "Ich bin Bauherr und will die Mängel auf Kosten des Unternehmers selbst beseitigen lassen",
          Z("BGB", "637", "Vorschuss für die Mangelbeseitigung am Werk", "Sie wollen als Besteller einen Kostenvorschuss für die Mangelbeseitigung verlangen."),
        ],
        [none + ": andere Vorschrift des Werk- und Bauvertragsrechts", gesetz("BGB")],
      ],
    },
    geldBank: {
      frage: "Was ist bei der Bank geschehen?",
      antworten: [
        [
          "Von meinem Konto wurde ohne meine Zustimmung abgebucht oder überwiesen",
          Z("BGB", "675u", "Erstattung einer nicht autorisierten Zahlung", "Sie wollen eine nicht autorisierte Zahlung von Ihrer Bank erstattet verlangen.", {
            auch: [also("Gegenanspruch der Bank bei grober Fahrlässigkeit", "BGB", "675v", "Gesamtschaden bei Betrug oder qualifiziertem Pflichtverstoß")],
          }),
        ],
        [
          "Eine Überweisung ist nicht oder falsch angekommen",
          Z("BGB", "675y", "Erstattung bei ausgebliebener oder fehlerhafter Überweisung", "Sie wollen eine nicht oder fehlerhaft ausgeführte Überweisung erstattet verlangen."),
        ],
        [
          "Ich will eine Lastschrift zurückholen",
          Z("BGB", "675x", "Erstattung einer autorisierten SEPA-Lastschrift", "Sie wollen die Erstattung einer SEPA-Lastschrift verlangen."),
        ],
        [
          "Die Bank hat Entgelte nach einer stillschweigenden Vertragsänderung berechnet",
          Z("BGB", "812", "Bankentgelt nach unwirksamer Zustimmungsfiktion zurückverlangen", "Sie wollen Bankentgelte zurückverlangen, denen Sie nie ausdrücklich zugestimmt haben."),
        ],
        [none, katalog("bgb")],
      ],
    },
    geldRueck: {
      frage: "Warum wollen Sie das Geld zurück?",
      antworten: [
        [
          "Ich habe an meinen Vertragspartner gezahlt, obwohl ich nichts schuldete",
          Z("BGB", "812", "Leistung ohne Rechtsgrund", "Sie wollen eine Zahlung zurückverlangen, für die es keinen Rechtsgrund gab."),
        ],
        [
          "Der Grund für die Zahlung ist später weggefallen",
          Z("BGB", "812", "Späterer Wegfall", "Sie wollen eine Zahlung zurückverlangen, deren Rechtsgrund später weggefallen ist."),
        ],
        [
          "Ich habe wegen einer unwirksamen Klausel im Kleingedruckten gezahlt",
          Z("BGB", "812", "Zahlung aufgrund einer unwirksamen AGB-Klausel zurückfordern", "Sie wollen eine Zahlung zurückverlangen, die auf einer unwirksamen AGB-Klausel beruht."),
        ],
        [
          "Drei Beteiligte: Ich habe auf Anweisung an einen Dritten gezahlt",
          Z("BGB", "812", "Anweisung – Rückforderung im Deckungs- oder Valutaverhältnis", "Sie wollen in einem Dreipersonenverhältnis eine Zahlung zurückverlangen."),
        ],
        [
          "Jemand hat über meine Sache verfügt und den Erlös behalten",
          Z("BGB", "816", "Erlös aus wirksamer Verfügung eines Nichtberechtigten herausgeben", "Sie wollen den Erlös aus der Verfügung eines Nichtberechtigten herausverlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    schaden: {
      frage: "Wodurch ist der Schaden entstanden?",
      antworten: [
        [
          "Mein Vertragspartner hat eine Pflicht verletzt",
          Z("BGB", "280", "Schadensersatz neben der Leistung", "Sie wollen Schadensersatz wegen einer Pflichtverletzung Ihres Vertragspartners verlangen."),
        ],
        [
          "Mein Vertragspartner leistet zu spät",
          Z("BGB", "280", "Verzögerungsschaden", "Sie wollen Ersatz eines Verzögerungsschadens verlangen."),
        ],
        [
          "Jemand hat mich, meine Sache oder ein anderes Recht verletzt",
          Z("BGB", "823", "Verletzung eines absoluten Rechts", "Sie wollen Schadensersatz wegen der Verletzung von Körper, Gesundheit, Eigentum oder eines anderen Rechts verlangen."),
        ],
        [
          "Jemand hat gegen ein Gesetz verstoßen, das mich schützen soll",
          Z("BGB", "823", "Schutzgesetz auswählen", "Sie wollen Schadensersatz wegen der Verletzung eines Schutzgesetzes verlangen."),
        ],
        [
          "Jemand hat mich vorsätzlich und sittenwidrig geschädigt",
          Z("BGB", "826", "Schaden aus vorsätzlicher sittenwidriger Schädigung ersetzen", "Sie wollen Schadensersatz wegen einer vorsätzlichen sittenwidrigen Schädigung verlangen."),
        ],
        [
          "Ein Tier hat den Schaden verursacht",
          Z("BGB", "833", "Tierhalter auf Schadensersatz in Anspruch nehmen", "Sie wollen den Tierhalter auf Schadensersatz in Anspruch nehmen."),
        ],
        ["Ich wurde bei Bewerbung, Einkauf oder Dienstleistung benachteiligt", katalog("agg")],
        [
          "Unlauterer Wettbewerb eines Konkurrenten",
          Z("UWG", "9", "Schadensersatz wegen unlauteren Verhaltens", "Sie wollen Schadensersatz wegen einer unlauteren geschäftlichen Handlung verlangen."),
        ],
        [
          "Kartellverstoß",
          Z("GWB", "33a", "Schadensersatz wegen eines Kartellrechtsverstoßes", "Sie wollen Ersatz eines Kartellschadens verlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    familieErbe: {
      frage: "Welcher Anspruch kommt in Betracht?",
      antworten: [
        [
          "Unterhalt für ein Kind oder einen anderen Verwandten",
          Z("BGB", "1601", "Verwandtenunterhalt dem Grunde nach", "Sie wollen Verwandtenunterhalt verlangen."),
        ],
        [
          "Unterhalt, während die Ehegatten getrennt leben",
          Z("BGB", "1361", "Laufender Trennungsunterhalt", "Sie wollen Trennungsunterhalt verlangen."),
        ],
        [
          "Ausgleich des Zugewinns nach der Ehe",
          Z("BGB", "1378", "Güterrechtliche Ausgleichsforderung", "Sie wollen Zugewinnausgleich verlangen."),
        ],
        [
          "Pflichtteil, weil ich enterbt wurde",
          Z("BGB", "2303", "Ordentlicher Pflichtteilsanspruch", "Sie wollen Ihren Pflichtteil verlangen.", {
            auch: [also("Auskunft über den Nachlass", "BGB", "2314", "Auskunft über den Nachlass")],
          }),
        ],
        [
          "Ein Vermächtnis",
          Z("BGB", "2174", "Leistung des vermachten Gegenstands", "Sie wollen die Erfüllung eines Vermächtnisses verlangen."),
        ],
        [
          "Die Erbschaft von jemandem, der sie zu Unrecht besitzt",
          Z("BGB", "2018", "Erbschaftsanspruch", "Sie wollen die Erbschaft vom Erbschaftsbesitzer herausverlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    geldUnternehmen: {
      frage: "Welcher Anspruch der Gesellschaft oder der Insolvenzmasse ist gemeint?",
      antworten: [
        ["Insolvenzanfechtung: Rückgewähr zur Insolvenzmasse", "kriseAnfechtung"],
        [
          "Erstattung von Zahlungen, die die Geschäftsleitung nach Insolvenzreife geleistet hat",
          Z("InsO", "15b", "Erstattung verbotswidriger Zahlungen", "Sie wollen Erstattung von Zahlungen nach Eintritt der Insolvenzreife verlangen."),
        ],
        [
          "Schadensersatz gegen den Geschäftsführer einer GmbH",
          Z("GmbHG", "43", "Schadensersatz gegen Geschäftsführer", "Die GmbH will ihren Geschäftsführer auf Schadensersatz in Anspruch nehmen."),
        ],
        [
          "Schadensersatz gegen den Vorstand einer AG",
          Z("AktG", "93", "Innenhaftung des Vorstands", "Die AG will ein Vorstandsmitglied auf Schadensersatz in Anspruch nehmen."),
        ],
        [
          "Offene Einlage eines GmbH-Gesellschafters",
          Z("GmbHG", "19", "Einlageforderung der GmbH", "Die GmbH will eine offene Einlage einfordern."),
        ],
        [
          "Verbotene Auszahlung an einen GmbH-Gesellschafter zurück",
          Z("GmbHG", "31", "Erstattung verbotener Zahlung", "Die GmbH will eine verbotene Auszahlung zurückverlangen."),
        ],
        [none, katalog("wirtschaft")],
      ],
    },

    // -------------------------------------------------------------- Leistung
    leistung: {
      frage: "Was wollen Sie bekommen?",
      antworten: [
        [
          "Die gekaufte Sache",
          Z("BGB", "433", "Übergabe und Übereignung", "Sie wollen als Käufer Übergabe und Übereignung der Kaufsache verlangen."),
        ],
        ["Reparatur oder Ersatz für eine mangelhafte Kaufsache", "kaufMangelWer"],
        [
          "Nachbesserung eines mangelhaften Werks, etwa vom Handwerker",
          Z("BGB", "635", "Nacherfüllung eines Werkes", "Sie wollen als Besteller Nacherfüllung eines mangelhaften Werks verlangen."),
        ],
        [
          "Meine Sache von jemandem zurück, der sie besitzt",
          Z("BGB", "985", "Herausgabe des Besitzes", "Sie wollen als Eigentümer Ihre Sache vom Besitzer herausverlangen."),
        ],
        [
          "Die vermietete Wohnung oder Sache nach Mietende zurück",
          Z("BGB", "546", "Rückgabe der Mietsache durch den Mieter", "Sie wollen als Vermieter die Mietsache zurückverlangen."),
        ],
        [
          "Eine Störung meines Eigentums soll aufhören",
          Z("BGB", "1004", "Beseitigung einer Störung", "Sie wollen die Beseitigung einer Eigentumsstörung verlangen.", {
            auch: [also("Künftige Störungen unterlassen", "BGB", "1004", "Unterlassung")],
          }),
        ],
        ["Am Bau: Mängel beseitigen, Abschlag oder Sicherheit", "bau"],
        ["Auskunft oder Einsicht in Unterlagen", "auskunft"],
        [
          "Ein Konkurrent soll unlautere Werbung unterlassen",
          Z("UWG", "8", "Unterlassung einer unlauteren Geschäftspraxis", "Sie wollen die Unterlassung einer unlauteren geschäftlichen Handlung verlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },
    auskunft: {
      frage: "Von wem verlangen Sie Auskunft oder Einsicht?",
      antworten: [
        [
          "Als GmbH-Gesellschafter von der Geschäftsführung",
          Z("GmbHG", "51a", "Auskunft oder Einsicht", "Sie wollen als GmbH-Gesellschafter Auskunft oder Einsicht verlangen."),
        ],
        [
          "Als Pflichtteilsberechtigter vom Erben",
          Z("BGB", "2314", "Auskunft über den Nachlass", "Sie wollen als Pflichtteilsberechtigter Auskunft über den Nachlass verlangen."),
        ],
        [
          "Als Wohnungseigentümer in die Unterlagen der Gemeinschaft",
          Z("WEG", "18", "Einsicht in die Verwaltungsunterlagen verlangen", "Sie wollen als Wohnungseigentümer Einsicht in die Verwaltungsunterlagen verlangen."),
        ],
        [
          "Unter Verwandten über Einkünfte und Vermögen für den Unterhalt",
          Z("BGB", "1605", "Auskunft unter Verwandten", "Sie wollen für den Unterhalt Auskunft über Einkünfte und Vermögen verlangen."),
        ],
        [none, katalog("bgb")],
      ],
    },

    // ------------------------------------------------- Angreifen oder beenden
    loesen: {
      frage: "Was wollen Sie angreifen oder beenden?",
      antworten: [
        [
          "Ich habe mich bei meiner Erklärung geirrt",
          Z("BGB", "119", "Anfechtungsgrund", "Sie wollen Ihre Erklärung wegen eines Irrtums anfechten.", {
            hinweis: "Die Anfechtung muss unverzüglich erfolgen, nachdem Sie den Irrtum erkannt haben (§ 121 Abs. 1 BGB).",
          }),
        ],
        [
          "Ich wurde getäuscht",
          Z("BGB", "123", "Arglistige Täuschung", "Sie wollen Ihre Erklärung wegen arglistiger Täuschung anfechten.", { frist: "anfechtung123" }),
        ],
        [
          "Ich wurde bedroht",
          Z("BGB", "123", "Widerrechtliche Drohung", "Sie wollen Ihre Erklärung wegen widerrechtlicher Drohung anfechten.", { frist: "anfechtung123" }),
        ],
        [
          "Einen Online-, Telefon- oder Haustürkauf widerrufen",
          Z("BGB", "357", "Kaufpreis nach Widerruf zurückverlangen", "Sie wollen einen Verbrauchervertrag widerrufen und den Kaufpreis zurückverlangen.", { frist: "widerruf" }),
        ],
        ["Wegen eines Mangels vom Kauf zurücktreten oder mindern", "kaufMangelWer"],
        [
          "Eine Klausel im Kleingedruckten (AGB) ist unfair",
          Z("BGB", "307", "Gesamtprüfung", "Sie wollen prüfen, ob eine AGB-Klausel unwirksam ist.", {
            auch: [also("Überraschende Klausel", "BGB", "305c", "Überraschende Klausel")],
          }),
        ],
        ["Ein Testament anfechten", "testament"],
        ["Eine Kündigung oder Mieterhöhung im Mietverhältnis", "miete"],
        [
          "Die Kündigung meines Arbeitsverhältnisses angreifen",
          Z("KSchG", "1", "Soziale Rechtfertigung einer Kündigung", "Sie wollen sich gegen die Kündigung Ihres Arbeitsverhältnisses wehren.", {
            frist: "kuendigung",
            auch: [also("Frist für die Kündigungsschutzklage", "KSchG", "4", "")],
          }),
        ],
        [
          "Einen Beschluss der Wohnungseigentümer anfechten",
          Z("WEG", "44", "Wohnungseigentümerbeschluss anfechten", "Sie wollen einen Beschluss der Wohnungseigentümer anfechten.", { frist: "wegBeschluss" }),
        ],
        [
          "Eine Bürgschaft für den Ehepartner oder einen Angehörigen",
          Z("BGB", "138", "Ehegattenbürgschaft", "Sie wollen prüfen, ob eine Angehörigenbürgschaft sittenwidrig und nichtig ist."),
        ],
        [none, katalog("zivilfragen")],
      ],
    },
    testament: {
      frage: "Warum soll das Testament angefochten werden?",
      antworten: [
        [
          "Der Erblasser hat sich geirrt",
          Z("BGB", "2078", "Anfechtbarkeit wegen Irrtums", "Sie wollen ein Testament wegen eines Irrtums des Erblassers anfechten.", { frist: "testament" }),
        ],
        [
          "Der Erblasser wurde bedroht",
          Z("BGB", "2078", "§ 2078 Abs. 2", "Sie wollen ein Testament anfechten, weil der Erblasser widerrechtlich durch Drohung zu der Verfügung bestimmt wurde.", { frist: "testament" }),
        ],
        [
          "Ein Pflichtteilsberechtigter wurde übergangen",
          Z("BGB", "2079", "Übergehung eines Pflichtteilsberechtigten", "Sie wollen ein Testament anfechten, weil ein Pflichtteilsberechtigter übergangen wurde.", { frist: "testament" }),
        ],
        [
          "Ich will keinen Angriff, sondern meinen Pflichtteil",
          Z("BGB", "2303", "Ordentlicher Pflichtteilsanspruch", "Sie wollen Ihren Pflichtteil verlangen."),
        ],
        [none, gesetz("BGB")],
      ],
    },

    // ---------------------------------------------------------------- Abwehr
    abwehr: {
      frage: "Womit wollen Sie sich verteidigen?",
      antworten: [
        [
          "Die Forderung ist verjährt",
          Z("BGB", "214", "Leistungsverweigerung wegen Verjährung", "Sie wollen die Leistung wegen Verjährung verweigern."),
        ],
        [
          "Ich habe schon gezahlt oder geleistet",
          Z("BGB", "362", "Erfüllung gegenüber dem Gläubiger", "Sie wollen einwenden, dass die Forderung durch Erfüllung erloschen ist."),
        ],
        [
          "Ich habe selbst eine Gegenforderung (Aufrechnung)",
          Z("BGB", "387", "", "Sie wollen mit einer eigenen Forderung aufrechnen."),
        ],
        [
          "Der andere hat seine eigene Leistung noch nicht erbracht",
          Z("BGB", "320", "", "Sie wollen die Einrede des nicht erfüllten Vertrags erheben."),
        ],
        ["Der Vertrag ist nicht wirksam zustande gekommen", "abwehrWirksam"],
        [
          "Ich soll als Bürge zahlen",
          Z("BGB", "765", "Bürgschaft – Zahlung und Einreden des Bürgen", "Sie wollen sich als Bürge gegen die Inanspruchnahme verteidigen.", {
            auch: [also("Sittenwidrigkeit einer Angehörigenbürgschaft", "BGB", "138", "Ehegattenbürgschaft")],
          }),
        ],
        [
          "Aus einer Grundschuld soll in mein Grundstück vollstreckt werden",
          Z("BGB", "1147", "Sicherungsgrundschuld – Duldung der Zwangsvollstreckung", "Sie wollen sich gegen die Vollstreckung aus einer Sicherungsgrundschuld verteidigen."),
        ],
        [none, katalog("zivilfragen")],
      ],
    },
    abwehrWirksam: {
      frage: "Woran soll die Wirksamkeit scheitern?",
      antworten: [
        [
          "Jemand hat ohne Vollmacht für mich gehandelt",
          Z("BGB", "177", "Genehmigung des Vertrags", "Sie wollen prüfen, ob ein Vertrag ohne Vertretungsmacht für Sie wirkt.", {
            auch: [
              also("Duldungsvollmacht", "BGB", "164", "Duldungsvollmacht"),
              also("Anscheinsvollmacht", "BGB", "164", "Anscheinsvollmacht"),
            ],
          }),
        ],
        [
          "Die vorgeschriebene Form wurde nicht eingehalten",
          Z("BGB", "125", "Nichtigkeit wegen gesetzlicher Form", "Sie wollen prüfen, ob das Geschäft wegen eines Formmangels nichtig ist."),
        ],
        [
          "Ein Beteiligter war geschäftsunfähig oder minderjährig",
          Z("BGB", "104", "Ausschluss freier Willensbestimmung", "Sie wollen prüfen, ob ein Beteiligter wegen einer krankhaften Störung der Geistestätigkeit geschäftsunfähig war.", {
            auch: [
              also("Kind unter sieben Jahren", "BGB", "104", "Geschäftsunfähigkeit wegen Alters"),
              also("Minderjährige ab sieben Jahren: Einwilligung des gesetzlichen Vertreters", "BGB", "107", "Einwilligungserfordernis"),
              also("Minderjährige ab sieben Jahren: Genehmigung des Vertrags", "BGB", "108", "Wirksamkeit durch Genehmigung"),
            ],
          }),
        ],
        [
          "Das Angebot wurde nie wirksam angenommen oder ist nicht zugegangen",
          Z("BGB", "145", "Bindung an das Angebot", "Sie wollen prüfen, ob ein bindendes Angebot vorlag; Annahme und Zugang stehen als weitere Rechtsfragen bereit.", {
            auch: [
              also("Zugang der Erklärung", "BGB", "130", "Wirksamwerden durch Zugang"),
              also("Rechtzeitige Annahme", "BGB", "147", "Rechtzeitige Annahme"),
              also("Verspätete Annahme", "BGB", "150", "Verspätete Annahme"),
              also("Geänderte Annahme", "BGB", "150", "Geänderte Annahme"),
            ],
          }),
        ],
        [
          "Die Klausel wurde nie Vertragsbestandteil oder ist unwirksam (AGB)",
          Z("BGB", "305", "Einbeziehung bei Vertragsschluss", "Sie wollen prüfen, ob AGB wirksam in den Vertrag einbezogen wurden.", {
            auch: [
              also("Liegt überhaupt eine AGB vor?", "BGB", "305", "Allgemeine Geschäftsbedingungen"),
              also("Inhaltskontrolle der Klausel", "BGB", "307", "Gesamtprüfung"),
            ],
          }),
        ],
        [none, katalog("zivilfragen")],
      ],
    },

    // ---------------------------------------------- Erlaubnis, Aufsicht, KI
    aufsicht: {
      frage: "Um welchen Bereich geht es?",
      antworten: [
        ["Bank- oder Finanzgeschäfte: Brauche ich eine Erlaubnis? (KWG)", "kwg"],
        ["Zahlungsdienste oder E-Geld: Brauche ich eine Erlaubnis? (ZAG)", "zag"],
        ["Künstliche Intelligenz: Einstufung, Pflichten und Konformität (KI-Verordnung)", "ki"],
        ["Geldwäscheprävention: Kundenprüfung und Verdachtsmeldung (GwG)", "gwg"],
        [
          "Wertpapierdienstleistungen (WpIG)",
          Z("WpIG", "15", "Erlaubnispflicht für Wertpapierdienstleistungen", "Sie wollen klären, ob eine Erlaubnis nach dem Wertpapierinstitutsgesetz erforderlich ist."),
        ],
        [none, gesetz("KWG", "ZAG", "KI-VO", "GwG", "WpIG")],
      ],
    },
    kwg: {
      frage: "Was wollen Sie zum Kreditwesengesetz klären?",
      antworten: [
        [
          "Ich nehme Geld von anderen an und verspreche die Rückzahlung",
          Z("KWG", "32", "Normalfall · Gelder mit festem Rückzahlungsversprechen annehmen", "Sie wollen klären, ob die Annahme rückzahlbarer Gelder ein erlaubnispflichtiges Einlagengeschäft ist.", {
            auch: [also("Einschreiten der BaFin bei unerlaubten Geschäften", "KWG", "37", "Einstellungs- oder Abwicklungsanordnung")],
          }),
        ],
        [
          "Ist meine geplante Tätigkeit überhaupt erlaubnispflichtig?",
          Z("KWG", "32", "Erlaubnispflicht für die geplante Tätigkeit", "Sie wollen klären, ob Ihre geplante Tätigkeit eine Erlaubnis nach § 32 KWG erfordert."),
        ],
        [
          "Ist das ein Einlagengeschäft?",
          Z("KWG", "1", "Einlagengeschäft", "Sie wollen klären, ob ein Einlagengeschäft vorliegt."),
        ],
        [
          "Ist das ein Kreditgeschäft?",
          Z("KWG", "1", "Kreditgeschäft", "Sie wollen klären, ob ein Kreditgeschäft vorliegt."),
        ],
        [
          "Gilt eine Ausnahme, weil alles im Konzern bleibt?",
          Z("KWG", "2", "Bankgeschäfte ausschließlich im Konzern", "Sie wollen klären, ob die Konzernausnahme greift."),
        ],
        [
          "Die BaFin will die Erlaubnis wegen fehlender Mittel versagen",
          Z("KWG", "33", "Versagung wegen fehlender Mittel", "Sie wollen prüfen, ob die Erlaubnis wegen unzureichender Mittel versagt werden darf.", {
            auch: [also("Weitere Versagungsgründe am Wortlaut", "KWG", "33", "§ 33 Abs. 1")],
          }),
        ],
        [
          "Die BaFin schreitet wegen unerlaubter Geschäfte ein",
          Z("KWG", "37", "Einstellungs- oder Abwicklungsanordnung", "Sie wollen prüfen, ob die BaFin die Einstellung oder Abwicklung anordnen darf."),
        ],
        ["Eine andere Vorschrift des KWG", gesetz("KWG")],
      ],
    },
    zag: {
      frage: "Was wollen Sie zum Zahlungsdiensteaufsichtsgesetz klären?",
      antworten: [
        [
          "Ich leite Geld für andere an einen Empfänger weiter",
          Z("ZAG", "10", "Normalfall · Geld für einen benannten Empfänger weiterleiten", "Sie wollen klären, ob das Weiterleiten von Geld ein erlaubnispflichtiges Finanztransfergeschäft ist."),
        ],
        [
          "Ist das ein Finanztransfergeschäft?",
          Z("ZAG", "1", "Finanztransfergeschäft", "Sie wollen klären, ob ein Finanztransfergeschäft vorliegt."),
        ],
        [
          "Brauche ich eine Erlaubnis für Zahlungsdienste?",
          Z("ZAG", "10", "Erlaubnis für Zahlungsdienste", "Sie wollen klären, ob Sie eine Erlaubnis für Zahlungsdienste benötigen."),
        ],
        [
          "Gebe ich E-Geld aus?",
          Z("ZAG", "1", "E-Geld", "Sie wollen klären, ob E-Geld ausgegeben wird.", {
            auch: [also("Erlaubnis für das E-Geld-Geschäft", "ZAG", "11", "Erlaubnis für das E-Geld-Geschäft")],
          }),
        ],
        [
          "Bin ich nur technischer Dienstleister?",
          Z("ZAG", "2", "Technischer Dienstleister", "Sie wollen klären, ob die Ausnahme für technische Dienstleister greift."),
        ],
        [
          "Gilt die Ausnahme für begrenzte Netze, etwa Gutscheinkarten?",
          Z("ZAG", "2", "Begrenzte Zahlungsinstrumente", "Sie wollen klären, ob die Ausnahme für begrenzt einsetzbare Zahlungsinstrumente greift."),
        ],
        [
          "Wie muss ich Kundengelder sichern?",
          Z("ZAG", "17", "Kundengelder sichern", "Sie wollen klären, wie Kundengelder zu sichern sind."),
        ],
        ["Eine andere Vorschrift des ZAG", gesetz("ZAG")],
      ],
    },
    ki: {
      frage: "Was wollen Sie zur KI-Verordnung klären?",
      antworten: [
        [
          "Fällt mein System überhaupt unter die KI-Verordnung?",
          Z("KI-VO", "2", "Anwendungsbereich für ein KI-System prüfen", "Sie wollen klären, ob die KI-Verordnung auf Ihr System anwendbar ist."),
        ],
        [
          "Ist mein System ein Hochrisiko-KI-System?",
          Z("KI-VO", "6", "Hochrisiko-KI nach Zweckbestimmung einstufen", "Sie wollen klären, ob Ihr System ein Hochrisiko-KI-System ist.", {
            auch: [also("Geltungsbeginn der Hochrisiko-Regeln", "KI-VO", "113", "Geltungsbeginn der Hochrisiko-Regeln prüfen")],
          }),
        ],
        [
          "Welche Konformitätsbewertung brauche ich?",
          Z("KI-VO", "43", "Konformitätsbewertung", "Sie wollen klären, welches Konformitätsbewertungsverfahren für Ihr Hochrisiko-KI-System gilt.", {
            auch: [
              also("Einstufung als Hochrisiko-KI-System", "KI-VO", "6", "Hochrisiko-KI nach Zweckbestimmung einstufen"),
              also("Geltungsbeginn der Hochrisiko-Regeln", "KI-VO", "113", "Geltungsbeginn der Hochrisiko-Regeln prüfen"),
            ],
          }),
        ],
        [
          "Ab wann gelten die Hochrisiko-Pflichten?",
          Z("KI-VO", "113", "Geltungsbeginn der Hochrisiko-Regeln prüfen", "Sie wollen klären, ab wann die Hochrisiko-Regeln gelten."),
        ],
        [
          "Gilt für mein bestehendes System Übergangsrecht?",
          Z("KI-VO", "111", "Übergangsrecht für bestehende KI-Systeme prüfen", "Sie wollen klären, ob für ein bestehendes System Übergangsrecht gilt."),
        ],
        ["Eine andere Vorschrift der KI-Verordnung", gesetz("KI-VO")],
      ],
    },
    gwg: {
      frage: "Was wollen Sie zur Geldwäscheprävention klären?",
      antworten: [
        [
          "Bin ich überhaupt Verpflichteter?",
          Z("GwG", "2", "Verpflichtetenstatus nach Tätigkeit bestimmen", "Sie wollen klären, ob Sie Verpflichteter nach dem Geldwäschegesetz sind."),
        ],
        [
          "Muss ich meinen Kunden identifizieren und prüfen?",
          Z("GwG", "10", "Kundenprüfung bei einem Geschäft auslösen", "Sie wollen klären, ob Sie Sorgfaltspflichten gegenüber einem Kunden erfüllen müssen."),
        ],
        [
          "Muss ich einen Verdacht melden?",
          Z("GwG", "43", "Verdachtsmeldung an die FIU prüfen", "Sie wollen klären, ob Sie eine Verdachtsmeldung abgeben müssen.", {
            auch: [also("Transaktion nach der Meldung", "GwG", "46", "Transaktion nach erfolgter Meldung")],
          }),
        ],
        [
          "Wer ist wirtschaftlich Berechtigter?",
          Z("GwG", "3", "Wirtschaftlich Berechtigte ermitteln", "Sie wollen den wirtschaftlich Berechtigten bestimmen.", {
            auch: [also("Mitteilung an das Transparenzregister", "GwG", "20", "Mitteilung an das Transparenzregister")],
          }),
        ],
        [
          "Hat sich jemand wegen Geldwäsche strafbar gemacht?",
          Z("StGB", "261", "Vorsätzliche Geldwäsche am Gegenstand", "Sie wollen die Strafbarkeit wegen Geldwäsche prüfen."),
        ],
        ["Eine andere Vorschrift des GwG", gesetz("GwG")],
      ],
    },

    // ------------------------------------------- Insolvenz und Restrukturierung
    krise: {
      frage: "Was wollen Sie in der Krise klären?",
      antworten: [
        [
          "Muss ein Insolvenzantrag gestellt werden?",
          Z("InsO", "15a", "Insolvenzantragspflicht", "Sie wollen klären, ob ein Insolvenzantrag gestellt werden muss.", {
            frist: "insolvenzantrag",
            auch: [
              also("Zahlungsunfähigkeit", "InsO", "17", "Zahlungsunfähigkeit am Stichtag"),
              also("Überschuldung", "InsO", "19", "Überschuldung"),
            ],
          }),
        ],
        [
          "Ist das Unternehmen zahlungsunfähig?",
          Z("InsO", "17", "Zahlungsunfähigkeit am Stichtag", "Sie wollen klären, ob Zahlungsunfähigkeit vorliegt."),
        ],
        [
          "Droht die Zahlungsunfähigkeit erst?",
          Z("InsO", "18", "Drohende Zahlungsunfähigkeit", "Sie wollen klären, ob Zahlungsunfähigkeit droht."),
        ],
        [
          "Ist das Unternehmen überschuldet?",
          Z("InsO", "19", "Überschuldung", "Sie wollen klären, ob Überschuldung vorliegt."),
        ],
        [
          "Das Unternehmen will sich im Insolvenzverfahren selbst sanieren (Eigenverwaltung)",
          Z("InsO", "270a", "Eigenverwaltung", "Sie wollen klären, unter welchen Voraussetzungen das Gericht die Eigenverwaltung anordnet.", {
            auch: [
              also("Eigenantrag auf Eröffnung", "InsO", "13", "Eigenantrag auf Eröffnung"),
              also("Drohende Zahlungsunfähigkeit", "InsO", "18", "Drohende Zahlungsunfähigkeit"),
            ],
          }),
        ],
        ["Sanierung ohne Insolvenzverfahren nach dem StaRUG", "starug"],
        ["Der Insolvenzverwalter verlangt Geld oder Sachen zurück (Anfechtung)", "kriseAnfechtung"],
        ["Ich bin Gläubiger eines insolventen Schuldners", "kriseGlaeubiger"],
        [
          "Haftung der Geschäftsleitung für Zahlungen nach Insolvenzreife",
          Z("InsO", "15b", "Erstattung verbotswidriger Zahlungen", "Sie wollen die Haftung für Zahlungen nach Eintritt der Insolvenzreife prüfen."),
        ],
        ["Eine andere Vorschrift der InsO oder des StaRUG", gesetz("InsO", "StaRUG")],
      ],
    },
    starug: {
      frage: "Was wollen Sie zum Stabilisierungs- und Restrukturierungsrahmen klären?",
      antworten: [
        [
          "Die Krise ist erkannt: Welche Pflichten hat die Geschäftsleitung?",
          Z("StaRUG", "1", "Gegenmaßnahmen bei erkannter Bestandsgefährdung", "Sie wollen die Pflichten der Geschäftsleitung bei erkannter Bestandsgefährdung prüfen."),
        ],
        [
          "Darf das Unternehmen die Instrumente des StaRUG überhaupt nutzen?",
          Z("StaRUG", "30", "Restrukturierungsfähigkeit", "Sie wollen klären, ob der Schuldner restrukturierungsfähig ist.", {
            auch: [also("Einsatz eines gerichtlichen Instruments", "StaRUG", "29", "Einsatz eines gerichtlichen Restrukturierungsinstruments")],
          }),
        ],
        [
          "Das Restrukturierungsvorhaben beim Gericht anzeigen",
          Z("StaRUG", "31", "Anzeige eines Restrukturierungsvorhabens", "Sie wollen das Restrukturierungsvorhaben beim Restrukturierungsgericht anzeigen."),
        ],
        [
          "Vollstreckungen der Gläubiger stoppen (Stabilisierungsanordnung)",
          Z("StaRUG", "51", "Stabilisierungsanordnung", "Sie wollen klären, unter welchen Voraussetzungen das Gericht eine Stabilisierungsanordnung erlässt.", {
            auch: [also("Reichweite der Vollstreckungs- oder Verwertungssperre", "StaRUG", "49", "Vollstreckungs- oder Verwertungssperre")],
          }),
        ],
        [
          "Welche Forderungen kann der Restrukturierungsplan gestalten?",
          Z("StaRUG", "2", "Einbeziehung einer Forderung in den Plan", "Sie wollen klären, ob eine Forderung durch den Plan gestaltet werden kann.", {
            auch: [also("Ausgenommene Forderungen", "StaRUG", "4", "Ausnahme von der Plangestaltung")],
          }),
        ],
        [
          "Hat der Plan die nötigen Mehrheiten?",
          Z("StaRUG", "25", "Planannahme in allen Gruppen", "Sie wollen klären, ob der Restrukturierungsplan angenommen wurde.", {
            auch: [also("Gruppenübergreifende Mehrheitsentscheidung", "StaRUG", "26", "Ersetzung fehlender Gruppenzustimmung")],
          }),
        ],
        [
          "Den Plan vom Gericht bestätigen lassen",
          Z("StaRUG", "60", "Gerichtliche Bestätigung", "Sie wollen klären, ob das Gericht den Restrukturierungsplan bestätigt."),
        ],
        ["Eine andere Vorschrift des StaRUG", gesetz("StaRUG")],
      ],
    },
    kriseAnfechtung: {
      frage: "Welche Leistung des Schuldners soll angefochten werden?",
      antworten: [
        [
          "Der Schuldner wollte seine Gläubiger benachteiligen und der Empfänger wusste das",
          Z("InsO", "143", "Rückgewähr nach Vorsatzanfechtung", "Sie wollen die Rückgewähr nach einer Vorsatzanfechtung prüfen."),
        ],
        [
          "Zahlung auf eine fällige Forderung kurz vor dem Insolvenzantrag",
          Z("InsO", "143", "Rückgewähr nach kongruenter Deckung", "Sie wollen die Rückgewähr einer kongruenten Deckung prüfen."),
        ],
        [
          "Sicherung oder Zahlung, die so nicht geschuldet war",
          Z("InsO", "143", "Rückgewähr nach inkongruenter Deckung", "Sie wollen die Rückgewähr einer inkongruenten Deckung prüfen."),
        ],
        [
          "Schenkung oder andere unentgeltliche Leistung",
          Z("InsO", "143", "Rückgewähr einer unentgeltlichen Leistung", "Sie wollen die Rückgewähr einer unentgeltlichen Leistung prüfen."),
        ],
        [none, gesetz("InsO")],
      ],
    },
    kriseGlaeubiger: {
      frage: "Was wollen Sie als Gläubiger erreichen?",
      antworten: [
        [
          "Meine Forderung zur Insolvenztabelle anmelden",
          Z("InsO", "174", "Forderungsanmeldung", "Sie wollen Ihre Forderung zur Insolvenztabelle anmelden.", {
            auch: [also("Feststellung einer bestrittenen Forderung", "InsO", "179", "Feststellung einer bestrittenen Forderung")],
          }),
        ],
        [
          "Meine Sache gehört nicht zur Insolvenzmasse (Aussonderung)",
          Z("InsO", "47", "Aussonderung", "Sie wollen einen Gegenstand aus der Insolvenzmasse aussondern."),
        ],
        [
          "Ich habe ein Pfandrecht an einem Gegenstand der Masse (Absonderung)",
          Z("InsO", "50", "Absonderung aus einem Pfandgegenstand", "Sie wollen als Pfandgläubiger abgesonderte Befriedigung verlangen.", {
            auch: [
              also("Sicherungsübereignung oder Sicherungsabtretung", "InsO", "51", ""),
              also("Grundschuld oder Hypothek", "InsO", "49", ""),
            ],
          }),
        ],
        [
          "Ich will selbst die Eröffnung des Insolvenzverfahrens beantragen",
          Z("InsO", "14", "Zulässigkeit des Gläubigerantrags", "Sie wollen als Gläubiger einen Insolvenzantrag stellen."),
        ],
        [none, gesetz("InsO")],
      ],
    },

    // --------------------------------------------------------------- Behörde
    behoerde: {
      frage: "Worum geht es gegenüber der Behörde?",
      antworten: [
        ["Einen Bescheid angreifen oder einen Bescheid verlangen (Verwaltungsgericht)", "vg"],
        ["Steuerbescheid oder Steuererstattung", "steuer"],
        ["Rente oder andere Sozialleistung", "sozial"],
        ["Aufenthalt, Visum, Asyl oder Einbürgerung", { seite: "#migration", satz: "Sie wechseln in die Fallauswahl zum Migrationsrecht." }],
        ["Pflegegrad und Pflegeleistungen", { seite: "#pflege", satz: "Sie wechseln in die Fallauswahl zum Pflegerecht." }],
        ["Europäisches Asylsystem (GEAS)", katalog("geas")],
        [
          "Verfassungsbeschwerde",
          Z("BVerfGG", "90", "", "Sie wollen die Zulässigkeit einer Verfassungsbeschwerde prüfen.", {
            auch: [also("Frist der Verfassungsbeschwerde", "BVerfGG", "93", "")],
          }),
        ],
        [
          "Vergabe öffentlicher Aufträge",
          Z("GWB", "160", "", "Sie wollen einen Nachprüfungsantrag bei der Vergabekammer prüfen.", {
            auch: [also("Unterschwellenvergabe", "UVgO", "1", "Anwendungsbereich der Unterschwellenvergabeordnung")],
          }),
        ],
        [
          "Bußgeldbescheid",
          Z("OWiG", "67", "", "Sie wollen den Einspruch gegen einen Bußgeldbescheid prüfen."),
        ],
        [none, katalog("oeffentlich")],
      ],
    },
    vg: {
      frage: "Was wollen Sie vor dem Verwaltungsgericht erreichen?",
      antworten: [
        [
          "Einen belastenden Bescheid aufheben lassen",
          Z("VwGO", "42", "Zulässigkeit der Anfechtungsklage", "Sie wollen einen belastenden Bescheid anfechten.", {
            auch: [also("Eilrechtsschutz gegen die Vollziehung", "VwGO", "80", "Eilrechtsschutz gegen die Vollziehung")],
          }),
        ],
        [
          "Die Behörde soll einen beantragten Bescheid erlassen",
          Z("VwGO", "42", "Zulässigkeit der Verpflichtungsklage", "Sie wollen die Behörde zum Erlass eines Bescheids verpflichten lassen."),
        ],
        [
          "Es ist eilig: Der Bescheid soll vorerst nicht vollzogen werden",
          Z("VwGO", "80", "Eilrechtsschutz gegen die Vollziehung", "Sie wollen Eilrechtsschutz gegen die Vollziehung eines Bescheids."),
        ],
        [
          "Es ist eilig: Ich brauche vorläufig eine Regelung",
          Z("VwGO", "123", "", "Sie wollen eine einstweilige Anordnung des Verwaltungsgerichts."),
        ],
        [
          "Als Dritter gegen die Genehmigung eines anderen vorgehen",
          Z("VwGO", "42", "Normalfall · Eigene Rechte bei der Drittanfechtung", "Sie wollen als Dritter eine fremde Genehmigung anfechten."),
        ],
        [none, gesetz("VwGO", "VwVfG")],
      ],
    },
    steuer: {
      frage: "Was wollen Sie in der Steuersache klären?",
      antworten: [
        [
          "Zu viel gezahlte Steuer zurückverlangen",
          Z("AO", "37", "Erstattung einer rechtsgrundlosen Steuerzahlung", "Sie wollen eine rechtsgrundlos gezahlte Steuer erstattet verlangen."),
        ],
        [
          "Muss ich vor der Klage Einspruch einlegen?",
          Z("FGO", "44", "", "Sie wollen klären, ob vor der Klage ein außergerichtlicher Rechtsbehelf nötig ist."),
        ],
        [
          "Welche Klage ist vor dem Finanzgericht die richtige?",
          Z("FGO", "40", "", "Sie wollen die richtige Klageart vor dem Finanzgericht bestimmen."),
        ],
        [
          "Die Zahlung soll vorerst ausgesetzt werden",
          Z("FGO", "69", "", "Sie wollen die Aussetzung der Vollziehung eines Steuerbescheids erreichen."),
        ],
        [none, gesetz("AO", "FGO")],
      ],
    },
    sozial: {
      frage: "Was wollen Sie in der Sozialsache klären?",
      antworten: [
        [
          "Rente wegen voller Erwerbsminderung: Ich kann praktisch nicht mehr arbeiten",
          Z("SGB VI", "43", "Rente wegen voller Erwerbsminderung", "Sie wollen einen Anspruch auf Rente wegen voller Erwerbsminderung prüfen.", {
            auch: [also("Rente wegen teilweiser Erwerbsminderung", "SGB VI", "43", "Rente wegen teilweiser Erwerbsminderung")],
          }),
        ],
        [
          "Rente wegen teilweiser Erwerbsminderung: Ich kann nur noch eingeschränkt arbeiten",
          Z("SGB VI", "43", "Rente wegen teilweiser Erwerbsminderung", "Sie wollen einen Anspruch auf Rente wegen teilweiser Erwerbsminderung prüfen."),
        ],
        [
          "Welche Klage ist vor dem Sozialgericht die richtige?",
          Z("SGG", "54", "", "Sie wollen die richtige Klageart vor dem Sozialgericht bestimmen."),
        ],
        [
          "Muss ich zuerst Widerspruch einlegen?",
          Z("SGG", "78", "", "Sie wollen klären, ob ein Vorverfahren erforderlich ist."),
        ],
        [
          "Es ist eilig",
          Z("SGG", "86b", "", "Sie wollen Eilrechtsschutz vor dem Sozialgericht."),
        ],
        ["Pflegegrad und Pflegeleistungen", { seite: "#pflege", satz: "Sie wechseln in die Fallauswahl zum Pflegerecht." }],
        [none, gesetz("SGG", "SGB I", "SGB V", "SGB VI", "SGB IX", "SGB X", "SGB XI", "SGB XII")],
      ],
    },

    // -------------------------------------------------------------- Straftat
    straftat: {
      frage: "Was ist geschehen?",
      antworten: [
        ["Jemandem wurde etwas weggenommen oder eine Sache wurde beschädigt", "strafEigentum"],
        ["Jemand wurde verletzt oder getötet", "strafPerson"],
        ["Jemand wurde getäuscht oder um Geld gebracht", "strafVermoegen"],
        ["Jemand wurde genötigt, bedroht oder beleidigt", "strafFreiheit"],
        [
          "Alkohol oder Drogen am Steuer",
          Z("StGB", "316", "Trunkenheit im Verkehr", "Sie wollen die Strafbarkeit wegen Trunkenheit im Verkehr prüfen."),
        ],
        ["Es geht um das Strafverfahren: Anzeige, Anklage oder Hauptverhandlung", "strafVerfahren"],
        [none, gesetz("StGB", "StPO", "OWiG")],
      ],
    },
    strafEigentum: {
      frage: "Wie ist es geschehen?",
      antworten: [
        [
          "Ohne Gewalt weggenommen, auch bei einem Einbruch",
          Z("StGB", "242", "Diebstahl nach Tatsituation", "Sie wollen die Strafbarkeit wegen Diebstahls prüfen, gegebenenfalls mit Einbruch."),
        ],
        [
          "Mit Gewalt oder Drohung weggenommen",
          Z("StGB", "249", "Raub", "Sie wollen die Strafbarkeit wegen Raubes prüfen.", {
            auch: [also("Schwerer Raub", "StGB", "250", "Schwerer Raub")],
          }),
        ],
        [
          "Raub mit Waffe, gefährlichem Werkzeug oder als Bande",
          Z("StGB", "250", "Schwerer Raub", "Sie wollen die Strafbarkeit wegen schweren Raubes prüfen."),
        ],
        [
          "Nach dem Diebstahl Gewalt angewandt, um die Beute zu behalten",
          Z("StGB", "252", "Räuberischer Diebstahl", "Sie wollen die Strafbarkeit wegen räuberischen Diebstahls prüfen."),
        ],
        [
          "Eine anvertraute oder gefundene Sache behalten",
          Z("StGB", "246", "Unterschlagung", "Sie wollen die Strafbarkeit wegen Unterschlagung prüfen."),
        ],
        [
          "Eine Sache beschädigt oder zerstört",
          Z("StGB", "303", "Sachbeschädigung", "Sie wollen die Strafbarkeit wegen Sachbeschädigung prüfen."),
        ],
        [
          "Unbefugt in Wohnung oder Geschäftsräume eingedrungen",
          Z("StGB", "123", "Hausfriedensbruch", "Sie wollen die Strafbarkeit wegen Hausfriedensbruchs prüfen."),
        ],
        [none, gesetz("StGB")],
      ],
    },
    strafPerson: {
      frage: "Was ist der verletzten Person geschehen?",
      antworten: [
        [
          "Sie wurde vorsätzlich verletzt",
          Z("StGB", "223", "Körperverletzung nach Tatbegehung einordnen", "Sie wollen die Strafbarkeit wegen vorsätzlicher Körperverletzung prüfen."),
        ],
        [
          "Sie wurde mit Waffe, Werkzeug oder Gift, gemeinschaftlich oder lebensgefährlich verletzt",
          Z("StGB", "224", "Qualifikation einer vorsätzlichen Körperverletzung", "Sie wollen die Strafbarkeit wegen gefährlicher Körperverletzung prüfen.", {
            auch: [also("Körperverletzung mit Todesfolge", "StGB", "227", "Körperverletzung mit Todesfolge")],
          }),
        ],
        [
          "Sie ist an der Körperverletzung gestorben, ohne dass der Täter töten wollte",
          Z("StGB", "227", "Körperverletzung mit Todesfolge", "Sie wollen die Strafbarkeit wegen Körperverletzung mit Todesfolge prüfen.", {
            auch: [also("Gefährliche Körperverletzung", "StGB", "224", "Qualifikation einer vorsätzlichen Körperverletzung")],
          }),
        ],
        [
          "Sie wurde aus Unachtsamkeit verletzt",
          Z("StGB", "229", "Fahrlässige Körperverletzung", "Sie wollen die Strafbarkeit wegen fahrlässiger Körperverletzung prüfen."),
        ],
        [
          "Sie wurde vorsätzlich getötet",
          Z("StGB", "212", "Vorsätzliche Tötung eines Menschen einordnen", "Sie wollen die Strafbarkeit wegen Totschlags oder Mordes prüfen."),
        ],
        [
          "Sie ist durch Unachtsamkeit ums Leben gekommen",
          Z("StGB", "222", "Fahrlässige Tötung", "Sie wollen die Strafbarkeit wegen fahrlässiger Tötung prüfen."),
        ],
        [
          "Niemand hat ihr geholfen, obwohl Hilfe möglich war",
          Z("StGB", "323c", "Unterlassene Hilfeleistung", "Sie wollen die Strafbarkeit wegen unterlassener Hilfeleistung prüfen."),
        ],
        [none, gesetz("StGB")],
      ],
    },
    strafVermoegen: {
      frage: "Wie wurde das Vermögen geschädigt?",
      antworten: [
        [
          "Durch eine Täuschung, um an Geld oder Ware zu kommen",
          Z("StGB", "263", "Betrug nach Vermögensentscheidung einordnen", "Sie wollen die Strafbarkeit wegen Betrugs prüfen."),
        ],
        [
          "Getankt und weggefahren, ohne zu bezahlen",
          Z("StGB", "263", "Normalfall · Unbezahlte Tankfüllung an der Selbstbedienungstankstelle", "Sie wollen die Strafbarkeit wegen Tankbetrugs prüfen."),
        ],
        [
          "Automat, Karte oder Online-Banking manipuliert",
          Z("StGB", "263a", "Computerbetrug", "Sie wollen die Strafbarkeit wegen Computerbetrugs prüfen."),
        ],
        [
          "Mit Gewalt oder Drohung zu einer Zahlung gezwungen",
          Z("StGB", "253", "Erpressung", "Sie wollen die Strafbarkeit wegen Erpressung prüfen."),
        ],
        [
          "Anvertrautes Vermögen pflichtwidrig geschädigt",
          Z("StGB", "266", "Untreue", "Sie wollen die Strafbarkeit wegen Untreue prüfen."),
        ],
        [
          "Eine Urkunde gefälscht",
          Z("StGB", "267", "Urkundenfälschung", "Sie wollen die Strafbarkeit wegen Urkundenfälschung prüfen."),
        ],
        [
          "Gestohlene Ware angekauft oder weiterverkauft",
          Z("StGB", "259", "Hehlerei", "Sie wollen die Strafbarkeit wegen Hehlerei prüfen."),
        ],
        [
          "Geld aus Straftaten verschleiert",
          Z("StGB", "261", "Vorsätzliche Geldwäsche am Gegenstand", "Sie wollen die Strafbarkeit wegen Geldwäsche prüfen."),
        ],
        [
          "Sozialversicherungsbeiträge der Arbeitnehmer nicht abgeführt",
          Z("StGB", "266a", "Arbeitnehmerbeiträge zur Sozialversicherung vorenthalten", "Sie wollen die Strafbarkeit wegen Vorenthaltens von Arbeitnehmerbeiträgen prüfen."),
        ],
        [
          "In der Krise Bilanz oder Inventar nicht aufgestellt",
          Z("StGB", "283", "Bankrott", "Sie wollen die Strafbarkeit wegen Bankrotts prüfen."),
        ],
        [none, gesetz("StGB")],
      ],
    },
    strafFreiheit: {
      frage: "Was ist geschehen?",
      antworten: [
        [
          "Jemand wurde mit Gewalt oder Drohung zu etwas gezwungen",
          Z("StGB", "240", "Nötigung", "Sie wollen die Strafbarkeit wegen Nötigung prüfen."),
        ],
        [
          "Jemand wurde mit einer Straftat bedroht",
          Z("StGB", "241", "", "Sie wollen die Strafbarkeit wegen Bedrohung prüfen.", {
            auch: [also("Drohung mit einem Verbrechen, etwa einer Tötung", "StGB", "241", "§ 241 Abs. 2")],
          }),
        ],
        [
          "Jemand wurde beleidigt",
          Z("StGB", "185", "Beleidigung", "Sie wollen die Strafbarkeit wegen Beleidigung prüfen."),
        ],
        [none, gesetz("StGB")],
      ],
    },
    strafVerfahren: {
      frage: "In welchem Abschnitt befindet sich das Strafverfahren?",
      antworten: [
        [
          "Anzeige: Müssen Ermittlungen aufgenommen werden?",
          Z("StPO", "152", "Anfangsverdacht und Verfolgungspflicht", "Sie wollen klären, ob ein Anfangsverdacht besteht."),
        ],
        [
          "Die Ermittlungen sind abgeschlossen: Anklage oder Einstellung?",
          Z("StPO", "170", "Anklagereife nach Abschluss der Ermittlungen", "Sie wollen klären, ob Anklage zu erheben ist."),
        ],
        [
          "Anklage ist erhoben: Wird das Hauptverfahren eröffnet?",
          Z("StPO", "203", "", "Sie wollen klären, ob das Hauptverfahren zu eröffnen ist."),
        ],
        [none, gesetz("StPO")],
      ],
    },

    // ------------------------------------------ Gesellschaft, WEG, Arbeit, Familie
    verband: {
      frage: "In welchem Bereich liegt der Streit?",
      antworten: [
        ["GmbH, Aktiengesellschaft, Handelsgeschäft oder Wettbewerb", katalog("wirtschaft")],
        ["Mietverhältnis: Kaution, Mängel, Kündigung oder Miethöhe", "miete"],
        ["Wohnungseigentum und Eigentümergemeinschaft", katalog("weg")],
        ["Benachteiligung bei Bewerbung, Einkauf oder Dienstleistung (AGG)", katalog("agg")],
        [
          "Kündigung des Arbeitsverhältnisses",
          Z("KSchG", "1", "Soziale Rechtfertigung einer Kündigung", "Sie wollen sich gegen die Kündigung Ihres Arbeitsverhältnisses wehren.", {
            frist: "kuendigung",
            auch: [also("Frist für die Kündigungsschutzklage", "KSchG", "4", "")],
          }),
        ],
        ["Unterhalt, Zugewinn, Pflichtteil oder Erbe", "familieErbe"],
        ["Ein Testament anfechten", "testament"],
        [none + ": Gesetz und Vorschrift selbst wählen", gesetz("BGB", "KSchG", "AGG", "WEG", "FamFG", "ArbGG", "HGB", "GmbHG", "AktG")],
      ],
    },

    // ------------------------------------------------------------- Verfahren
    verfahren: {
      frage: "Was wollen Sie zum Verfahren klären?",
      antworten: [
        [
          "Ich will auf Zahlung oder Leistung klagen: Ist die Klage zulässig?",
          Z("ZPO", "253", "Zulässigkeit der Leistungsklage", "Sie wollen die Zulässigkeit einer Leistungsklage prüfen.", {
            auch: [also("Amtsgericht oder Landgericht", "GVG", "23", "")],
          }),
        ],
        [
          "Amtsgericht oder Landgericht: Welches Gericht ist zuständig?",
          Z("GVG", "23", "", "Sie wollen das sachlich zuständige Gericht bestimmen."),
        ],
        ["Ich weiß, um welches Gerichtsverfahren es geht", { seite: "#verfahren", satz: "Sie wechseln zur Auswahl des Verfahrens." }],
        ["Gerichts- und Anwaltskosten berechnen", { seite: "kosten.html", satz: "Sie wechseln zum Kostenrechner." }],
        [none, katalog("verfahren")],
      ],
    },
  };

  // Keep published numeric links valid when adding answers before the last way out.
  function ergaenze(id, ...neu) {
    const answers = knoten[id].antworten;
    const last = answers.pop();
    const lastIndex = answers.length;
    neu.forEach(([label, target], i) => answers.push([label, target, null, lastIndex + 1 + i]));
    answers.push([last[0], last[1], last[2], lastIndex]);
  }
  knoten.kaufMangelWer.antworten.push([none + ": Kaufrecht selbst auswählen", katalog("bgb")]);
  knoten.markendesign = {
    frage: "Was möchten Sie wegen der Marke oder des Designs erreichen?",
    antworten: [
      ["Die Verwendung meiner Marke unterbinden", Z("MarkenG", "14", "Markenverletzung unterbinden", "Sie wollen die weitere Nutzung des Zeichens untersagen lassen.")],
      ["Ersatz wegen der Verwendung meiner Marke", Z("MarkenG", "14", "Schadensersatz wegen Markenverletzung", "Sie wollen Schadensersatz wegen einer Markenverletzung prüfen.")],
      ["Die Nutzung meines eingetragenen Designs unterbinden", Z("DesignG", "42", "Designverletzung unterbinden", "Sie wollen die weitere Nutzung des eingetragenen Designs untersagen lassen.")],
      ["Ersatz für die Verletzung meines Designs", Z("DesignG", "42", "Schadensersatz wegen Designverletzung", "Sie wollen Ersatz des durch die Designverletzung entstandenen Schadens prüfen.")],
      [none + ": Schutz, Auskunft, Schranken oder Nichtigkeit prüfen", katalog("markendesign")],
    ],
  };
  ergaenze("leistung", ["Eine Marke, eine geschäftliche Bezeichnung oder ein Design schützen", "markendesign"]);
  ergaenze("schaden", ["Ein fremder Anbieter nutzt meine Marke oder mein Design", "markendesign"]);
  ergaenze("ki",
    ["Pflichten als Anbieter eines Hochrisiko-Systems", Z("KI-VO", "16", "Anbieterpflicht eines Hochrisiko", "Sie prüfen die Anbieterpflichten für das Hochrisiko-System.")],
    ["Pflichten beim betrieblichen Einsatz eines Hochrisiko-Systems", Z("KI-VO", "26", "Betreiberpflicht beim Einsatz", "Sie prüfen die Pflichten des Betreibers.")],
    ["Muss ich KI-Interaktion oder erzeugte Inhalte kennzeichnen?", Z("KI-VO", "50", "Transparenzpflicht für eine KI-Anwendung", "Sie prüfen die Transparenzpflicht für den konkreten Einsatz.")],
    ["Ich biete ein KI-Modell mit allgemeinem Verwendungszweck an", Z("KI-VO", "53", "Pflichten des Anbieters eines Allzweck", "Sie prüfen die Pflichten für dieses Modell.")]);
  ergaenze("krise",
    ["Einen Schutzschirm für die Planvorbereitung beantragen", Z("InsO", "270d", "Schutzschirm zur Vorbereitung", "Sie prüfen die gesetzlichen Voraussetzungen des Schutzschirms.")],
    ["Die Eigenverwaltung im eröffneten Verfahren beenden", Z("InsO", "272", "Eigenverwaltung im eröffneten Verfahren aufheben", "Sie prüfen die Aufhebung der Eigenverwaltung.")]);
  ergaenze("starug",
    ["Dem Plan fehlt die Zustimmung einer Gruppe", Z("StaRUG", "26", "Fehlende Gruppenzustimmung", "Sie prüfen, ob die Zustimmung der ablehnenden Gruppe ersetzt werden kann.")],
    ["Bestellung eines Restrukturierungsbeauftragten", Z("StaRUG", "73", "Restrukturierungsbeauftragten von Amts wegen", "Sie prüfen die Bestellung von Amts wegen.")],
    ["Sanierungsmoderation beantragen", Z("StaRUG", "94", "Sanierungsmoderation beantragen", "Sie prüfen, ob ein Sanierungsmoderator bestellt werden kann.")]);
  knoten.bau.antworten.at(-1)[1] = katalog("baurecht");
  ergaenze("bau",
    ["Der Bauträger verlangt eine Rate", Z("MaBV", "3", "Bauträgerrate nach Baufortschritt", "Sie möchten prüfen, ob der Bauträger diese Rate entgegennehmen darf.")],
    ["Der Bauträger bietet eine Bürgschaft für die Vorauszahlung", Z("MaBV", "7", "Bauträgervorauszahlung gegen Bürgschaft", "Sie prüfen die vorgeschlagene Sicherheit.")],
    ["Der Vertrag weicht vom gesetzlichen Erwerberschutz ab", Z("MaBV", "12", "Abweichende Bauträgervereinbarung", "Sie prüfen, ob die Parteien von den Schutzvorschriften abweichen dürfen.")],
    ["Architektenhonorar vereinbaren oder berechnen", Z("HOAI", "7", "Honorarvereinbarung und Basishonorarsatz", "Sie möchten den für das Honorar geltenden Maßstab bestimmen.")],
    ["Ein Architekt verlangt seine Schlusszahlung", Z("HOAI", "15", "Fälligkeit des Architektenhonorars", "Sie prüfen die Fälligkeit der Honorarschlussrechnung.")]);
  ergaenze("miete",
    ["Eine Betriebskostenposition einordnen", Z("BetrKV", "2", "Betriebskostenposition einordnen", "Sie prüfen, ob die Kostenart umlagefähig ist.")],
    ["Meinen Heizkostenanteil kürzen", Z("HeizkostenV", "12", "Heizkostenanteil kürzen", "Sie prüfen, ob ein gesetzliches Kürzungsrecht besteht.")],
    ["Eine Mietpreisüberhöhung prüfen", Z("WiStG", "5", "Mietpreisüberhöhung", "Sie prüfen die Voraussetzungen der Mietpreisüberhöhung nach dem Wirtschaftsstrafgesetz.")],
    ["Der Vermieter erhöht nach einer Modernisierung", Z("BGB", "559", "Mieterhöhung nach Modernisierung", "Sie prüfen die Modernisierungsumlage.")],
    ["Der Formularmietvertrag verpflichtet mich zur Renovierung", Z("BGB", "307", "Schönheitsreparaturen in Wohnraum-AGB", "Sie prüfen die Klausel zu Schönheitsreparaturen.")],
    ["Der Vertrag sieht eine Staffelmiete vor", Z("BGB", "557a", "Staffelmiete verlangen", "Sie prüfen die vereinbarte Mietstaffel.")],
    ["Die Miete soll mit dem Preisindex steigen", Z("BGB", "557b", "Indexmiete anpassen", "Sie prüfen die verlangte Änderung der Indexmiete.")],
    ["Balkon, Dachschräge oder andere Wohnfläche anrechnen", Z("WoFlV", "4", "Anrechenbare Wohnfläche", "Sie prüfen die anrechenbare Grundfläche.")]);

  // Fristenhilfen. Jede Zeile nennt Norm, Rechenregel und die Grenzen der Berechnung.
  const fristen = {
    kaufmangel: {
      frage: "Wann wurde Ihnen die Kaufsache übergeben?",
      feld: "Tag der Übergabe (Ablieferung)",
      zeilen: [
        {
          titel: "Zweijährige Grundfrist für Mängelansprüche",
          plus: [2, "jahre"],
          werktag: true,
          text: "Bei einer beweglichen Sache endet die zweijährige Grundfrist für Nacherfüllung und Schadensersatz rechnerisch mit Ablauf des {ende}. Bei Rücktritt und Minderung ist die Verjährung des Leistungs- oder Nacherfüllungsanspruchs nach § 218 zu prüfen.",
          norm: "§ 438 Abs. 1 Nr. 3, Abs. 2, §§ 187 Abs. 1, 188 Abs. 2 BGB",
          vorbehalt:
            "Andere Ergebnisse sind möglich bei den Rechtsmängeln mit 30-jähriger Frist, bei Bauwerken und bestimmten Baustoffen, Arglist, Hemmung, Neubeginn oder einer wirksamen Fristvereinbarung. Beim Verbrauchsgüterkauf ist zusätzlich § 475e zu prüfen.",
        },
        {
          wenn: "verbraucher",
          titel: "Beweislastumkehr beim Verbrauchsgüterkauf",
          plus: [1, "jahre"],
          text: "Fiel der Gefahrübergang auf den eingegebenen Tag, reicht die einjährige Vermutungsfrist rechnerisch bis zum Ablauf des {ende}. Zeigt sich in dieser Zeit der abweichende Zustand, wird ein Mangel bei Gefahrübergang vermutet, soweit die Vermutung mit der Art der Ware und des Zustands vereinbar ist.",
          norm: "§ 477 Abs. 1 Satz 1 BGB",
          vorbehalt:
            "Bei einem lebenden Tier oder einem vor dem 1. Januar 2022 geschlossenen Kaufvertrag gilt regelmäßig die Sechsmonatsfrist. Bei dauerhaft bereitgestellten digitalen Elementen gilt § 477 Abs. 2. Die Vermutung ersetzt keine Prüfung der Verjährung.",
        },
        {
          wenn: "verbraucher",
          titel: "Besondere Fristen beim Verbrauchsgüterkauf",
          text: "Für Verträge ab 1. Januar 2022 gilt: Zeigt sich der Mangel innerhalb der Verjährungsfrist, bleiben ab dem ersten Auftreten mindestens vier Monate. Wurde die Ware zur Nacherfüllung oder Garantieleistung dem Unternehmer oder auf seine Veranlassung einem Dritten übergeben, bleiben für diesen Mangel mindestens zwei Monate nach Rückgabe der nachgebesserten oder ersetzten Ware. Für dauerhaft bereitgestellte digitale Elemente und Aktualisierungen gelten die Mindestfristen der Absätze 1 und 2. Nur bei Verträgen ab 31. Juli 2026 verlängert eine Nachbesserung als Nacherfüllung die ursprüngliche Frist zusätzlich einmalig um zwölf Monate.",
          norm: "§ 475e Abs. 1–5 BGB; Art. 229 §§ 58, 72 EGBGB",
        },
      ],
    },
    mietkaution: {
      frage: "Wann haben Sie die Wohnung zurückgegeben?",
      feld: "Tag der Rückgabe",
      zeilen: [
        {
          titel: "Ersatzansprüche des Vermieters",
          plus: [6, "monate"],
          werktag: true,
          text: "Ansprüche des Vermieters wegen Veränderungen oder Verschlechterungen der Mietsache verjähren sechs Monate nach der Rückgabe, rechnerisch mit Ablauf des {ende}.",
          norm: "§ 548 Abs. 1, §§ 187 Abs. 1, 188 Abs. 2 BGB",
          vorbehalt:
            "Bei einer Barkaution kommt § 215 BGB in Betracht. Nach BGH, 10.07.2024 – VIII ZR 184/23, scheitert die Aufrechnung wegen Beschädigung bei einer typischen Barkautionsabrede nicht allein daran, dass der Vermieter erst nach Verjährung Geldersatz gewählt hat. Hemmung und Neubeginn sind gesondert zu prüfen.",
        },
        {
          titel: "Fälligkeit der Rückzahlung",
          text: "Bei der Barkaution tritt Fälligkeit mit Zugang der abschließenden Abrechnung ein. Ohne Abrechnung sind eine angemessene Prüfungsfrist und der noch bestehende Sicherungsbedarf zu beurteilen. Der Vermieter darf für eine erwartete Betriebskostennachforderung einen angemessenen Teil bis zum Ablauf der Abrechnungsfrist einbehalten.",
          norm: "BGH, 24.07.2019 – VIII ZR 141/17, Rn. 20–26 (Barkaution), 18.01.2006 – VIII ZR 71/05, Rn. 9–12, 15 (Einbehalt); zur verpfändeten Sicherheit 20.07.2016 – VIII ZR 263/14, Leitsätze 1 und 2",
        },
      ],
    },
    mieterhoehung: {
      frage: "Wann ist Ihnen das Erhöhungsverlangen zugegangen?",
      feld: "Tag des Zugangs des Mieterhöhungsverlangens",
      zeilen: [
        {
          titel: "Zustimmungsfrist und Klagefrist",
          text: "Der Mieter hat bis zum Ablauf des zweiten Kalendermonats nach dem Zugang Zeit zuzustimmen. Danach kann der Vermieter innerhalb von drei weiteren Monaten auf Zustimmung klagen. Soweit der Mieter zustimmt, schuldet er die erhöhte Miete mit Beginn des dritten Kalendermonats nach dem Zugang.",
          norm: "§ 558b Abs. 1 und 2 BGB",
        },
        {
          monatsende: 2,
          werktag: true,
          titel: "Ende der Zustimmungsfrist",
          text: "Die Zustimmungsfrist endet rechnerisch mit Ablauf des {ende}.",
          norm: "§ 558b Abs. 2 Satz 1 BGB",
        },
        {
          monatsende: 5,
          titel: "Ende der Klagefrist des Vermieters",
          text: "Die Klage auf Zustimmung muss rechnerisch bis zum Ablauf des {ende} erhoben sein.",
          norm: "§ 558b Abs. 2 Satz 2 BGB",
          werktag: true,
        },
      ],
    },
    betriebskosten: {
      frage: "Wann endete der Abrechnungszeitraum?",
      feld: "Letzter Tag des Abrechnungszeitraums, zum Beispiel der 31. Dezember",
      zeilen: [
        {
          titel: "Abrechnungsfrist des Vermieters",
          plus: [12, "monate"],
          folgetag: true,
          werktag: true,
          text: "Nach der Rechnung über zwölf Monate endet die Abrechnungsfrist mit Ablauf des {ende}. Die Abrechnung muss rechtzeitig zugehen. Bei Verspätung ist eine Nachforderung ausgeschlossen, es sei denn, der Vermieter hat sie nicht zu vertreten.",
          norm: "§ 556 Abs. 3 Satz 2 und 3, §§ 187 Abs. 2, 188 Abs. 2 BGB",
          quelle: ["LG Hamburg, 02.05.2017 – 316 S 77/16, Rn. 105 zur Anwendung des § 193 BGB",
            "https://de.openlegaldata.io/case/lg-hamburg-2017-05-02-316-s-7716"],
          vorbehalt: "Endet der Abrechnungszeitraum mitten im Monat, ist die taggenaue Berechnung umstritten. Das LG Frankfurt (Oder), Urteil vom 20.11.2012 – 16 S 47/12, hat für diesen Fall in den Gründen das Ende des zwölften Kalendermonats befürwortet.",
        },
        {
          titel: "Einwendungsfrist des Mieters",
          text: "Einwendungen sind grundsätzlich bis zum Ablauf des zwölften Monats nach Zugang der formell ordnungsgemäßen Abrechnung mitzuteilen. Taggenaue Frist und Monatsende können bei Zugang mitten im Monat auseinanderfallen. Bei unverschuldet verspäteten Einwendungen greift der Ausschluss nicht.",
          norm: "§ 556 Abs. 3 Satz 5 und 6 BGB",
        },
      ],
    },
    insolvenzantrag: {
      frage: "Wann ist die Insolvenzreife eingetreten?",
      feld: "Tag des Eintritts von Zahlungsunfähigkeit oder Überschuldung",
      zeilen: [
        {
          titel: "Höchstfrist bei Zahlungsunfähigkeit",
          plus: [3, "wochen"],
          text: "Bei Zahlungsunfähigkeit ist der Antrag spätestens drei Wochen nach ihrem Eintritt zu stellen, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 15a Abs. 1 Satz 1 und 2 InsO",
          vorbehalt:
            "Der Antrag ist ohne schuldhaftes Zögern zu stellen. Die Höchstfrist darf nur ausgeschöpft werden, solange eine ernsthafte Aussicht besteht, die Insolvenzreife rechtzeitig zu beseitigen.",
        },
        {
          titel: "Höchstfrist bei Überschuldung",
          plus: [6, "wochen"],
          text: "Bei Überschuldung ist der Antrag spätestens sechs Wochen nach ihrem Eintritt zu stellen, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 15a Abs. 1 Satz 1 und 2 InsO",
          vorbehalt:
            "Der Antrag ist ohne schuldhaftes Zögern zu stellen (§ 15a Abs. 1 Satz 1 InsO); die sechs Wochen sind eine Höchstfrist.",
        },
      ],
    },
    testament: {
      frage: "Wann haben Sie von dem Anfechtungsgrund erfahren?",
      feld: "Tag der Kenntnis vom Anfechtungsgrund",
      zeilen: [
        {
          titel: "Anfechtungsfrist",
          plus: [1, "jahre"],
          werktag: true,
          text: "Die Anfechtung kann nur binnen Jahresfrist ab Kenntnis vom Anfechtungsgrund erfolgen, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 2082 Abs. 1 und 2 BGB",
          vorbehalt:
            "Die Anfechtung ist ausgeschlossen, wenn seit dem Erbfall 30 Jahre verstrichen sind (§ 2082 Abs. 3 BGB). Sie ist gegenüber dem Nachlassgericht zu erklären, soweit § 2081 BGB dies vorsieht.",
        },
      ],
    },
    anfechtung123: {
      frage: "Wann haben Sie die Täuschung entdeckt oder wann endete die Zwangslage?",
      feld: "Tag der Entdeckung oder des Endes der Zwangslage",
      zeilen: [
        {
          titel: "Anfechtungsfrist",
          plus: [1, "jahre"],
          werktag: true,
          text: "Die Anfechtung kann nur binnen Jahresfrist erfolgen, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 124 Abs. 1 und 2 BGB",
          vorbehalt:
            "Die Anfechtung ist ausgeschlossen, wenn seit der Abgabe der Willenserklärung zehn Jahre verstrichen sind (§ 124 Abs. 3 BGB).",
        },
      ],
    },
    widerruf: {
      frage: "Ab wann hatten Sie die Ware und die ordnungsgemäße Widerrufsbelehrung?",
      feld: "Späterer Tag von maßgeblichem Warenerhalt und Belehrung. Fehlt die Belehrung, Datum offenlassen.",
      zeilen: [
        {
          titel: "Widerrufsfrist",
          plus: [14, "tage"],
          werktag: true,
          text: "Die reguläre 14-Tage-Frist für diesen Warenkauf endet ab dem eingegebenen Ereignis rechnerisch mit Ablauf des {ende}, höchstens bis zur gesetzlichen Erlöschensgrenze. Die rechtzeitige Absendung der eindeutigen Widerrufserklärung an den Unternehmer genügt.",
          norm: "§ 355 Abs. 1 und 2, § 356 Abs. 2 Nr. 1, Abs. 3 Satz 1 und Abs. 4 Satz 1 BGB",
          vorbehalt:
            "Beim Warenkauf erlischt das Widerrufsrecht spätestens zwölf Monate und 14 Tage nach dem maßgeblichen Warenerhalt. Eine nachgeholte Belehrung verschiebt diese Grenze nicht.",
        },
        {
          titel: "Maßgeblicher Warenerhalt",
          text: "Es zählt die Übergabe an Sie oder einen von Ihnen benannten Dritten außer dem Frachtführer. Bei einer einheitlichen Bestellung mit getrennten Lieferungen zählt die letzte Ware, bei Teilsendungen das letzte Stück, bei regelmäßiger Lieferung über einen festgelegten Zeitraum die erste Ware. Die reguläre Widerrufsfrist beginnt frühestens mit ordnungsgemäßer Unterrichtung. Auch ohne Belehrung gilt beim Warenkauf die Höchstgrenze von zwölf Monaten und 14 Tagen ab dem maßgeblichen Warenerhalt.",
          norm: "§ 356 Abs. 2–4 BGB, Art. 246a § 1 Abs. 2 Satz 1 Nr. 1 EGBGB",
        },
      ],
    },
    kuendigung: {
      frage: "Wann ist Ihnen die schriftliche Kündigung zugegangen?",
      feld: "Tag des Zugangs der Kündigung",
      zeilen: [
        {
          titel: "Klagefrist",
          plus: [3, "wochen"],
          werktag: true,
          text: "Die Kündigungsschutzklage muss innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung beim Arbeitsgericht erhoben werden, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 4 Satz 1 KSchG",
          vorbehalt:
            "Bedarf die Kündigung der Zustimmung einer Behörde, läuft die Frist erst ab Bekanntgabe der Behördenentscheidung an den Arbeitnehmer (§ 4 Satz 4 KSchG). Wird die Frist versäumt, gilt die Kündigung als von Anfang an rechtswirksam (§ 7 KSchG); eine nachträgliche Zulassung ist nur unter den Voraussetzungen des § 5 KSchG möglich.",
        },
      ],
    },
    wegBeschluss: {
      frage: "Wann wurde der Beschluss gefasst?",
      feld: "Tag der Beschlussfassung",
      zeilen: [
        {
          titel: "Klagefrist",
          plus: [1, "monate"],
          werktag: true,
          text: "Die Anfechtungsklage muss innerhalb eines Monats nach der Beschlussfassung erhoben werden, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 45 Satz 1 WEG",
          vorbehalt: "Bei unverschuldeter Fristversäumung kommt Wiedereinsetzung in Betracht (§ 45 Satz 2 WEG, §§ 233 bis 238 ZPO).",
        },
        {
          titel: "Begründungsfrist",
          plus: [2, "monate"],
          werktag: true,
          text: "Die Klage muss innerhalb zweier Monate nach der Beschlussfassung begründet werden, rechnerisch bis zum Ablauf des {ende}.",
          norm: "§ 45 Satz 1 WEG",
          vorbehalt: "Bei unverschuldeter Fristversäumung kommt Wiedereinsetzung in Betracht (§ 45 Satz 2 WEG, §§ 233 bis 238 ZPO).",
        },
      ],
    },
  };

  for (const id of ["kaufmangel", "mietkaution"]) {
    fristen[id].zeilen[0].quelle = ["§ 193 BGB bei Verjährung · BGH, 06.12.2007 – III ZR 146/07, Leitsatz b",
      "https://recht.nulegal.eu/rechtsprechung/bgh/2007-12-06/iii-zr-146-07"];
  }
  for (const line of fristen.insolvenzantrag.zeilen) {
    line.vorbehalt = "Der Antrag ist ohne schuldhaftes Zögern zu stellen. Ist eine rechtzeitige nachhaltige Beseitigung der Insolvenzreife aussichtslos oder die Sanierung gescheitert, rechtfertigt die Höchstfrist kein weiteres Zuwarten.";
    line.quelle = ["BGH, 09.07.1979 – II ZR 211/76, BGHZ 75, 96, 111 f. zur damaligen Dreiwochenfrist",
      "https://www.anwalt24.de/urteile/bgh/1979-07-09/ii-zr-211_76"];
  }
  window.WEGWEISER = { start: "start", knoten, fristen };
})();
