// Direktwahl materieller Strafnormen. Eine bejahte Fallweiche bestimmt nur
// die geprüfte Tatbestandsvariante; Verfahren und Strafzumessung bleiben eigene Prüfziele.
(() => {
  "use strict";
  const book = (window.KLICK_PFADE.StGB ||= {});
  const fact = (label, question, id) => ({
    label,
    question,
    ...(id ? { ref: "StGB:" + id } : {}),
  });
  const all = (label, ...checks) => ({ label, all: checks });
  const any = (label, ...checks) => ({ label, any: checks });
  const branch = (label, ...checks) => ({ label, checks });
  const choose = (label, question, branches, id) => ({
    label,
    question,
    branches,
    ...(id ? { ref: "StGB:" + id } : {}),
  });
  const result = (label, conclusion) => ({ label, outcome: "yes", conclusion });
  const assess = (label, question, yes, no, id) =>
    choose(
      label,
      question,
      [
        typeof yes === "string" ? result("Ja", yes) : branch("Ja", yes),
        typeof no === "string" ? result("Nein", no) : branch("Nein", no),
      ],
      id,
    );
  function add(id, title, obersatz, conclusion, checks, options = {}) {
    (book[id] ||= []).push({
      title,
      obersatz,
      conclusion,
      checks,
      ergaenzung: true,
      ...(options.base
        ? { grundergebnis: { index: 0, text: options.base } }
        : {}),
      ...(options.standardpfad ? { standardpfad: true } : {}),
    });
  }
  const theft =
    "Der Tatbestand des vollendeten Diebstahls nach § 242 Abs. 1 StGB ist erfüllt.";
  const burglary =
    "Die Angaben tragen einen Wohnungseinbruchdiebstahl nach § 242 Abs. 1, § 244 Abs. 1 Nr. 3 StGB.";
  const privateHome =
    "Die Angaben tragen einen Wohnungseinbruchdiebstahl in eine dauerhaft genutzte Privatwohnung nach § 242 Abs. 1, § 244 Abs. 1 Nr. 3 und Abs. 4 StGB.";
  const basicTheft = all(
    "Diebstahl · Grundtatbestand",
    fact(
      "Fremde bewegliche Sache",
      "Stand die bewegliche Sache im Zeitpunkt der Wegnahme mindestens im Miteigentum einer anderen Person?",
    ),
    fact(
      "Fremder Gewahrsam",
      "Hatte eine andere Person tatsächliche Sachherrschaft über die Sache?",
    ),
    fact(
      "Gewahrsamswechsel",
      "Wurde gegen oder ohne den Willen des bisherigen Inhabers neuer Gewahrsam begründet?",
    ),
    fact(
      "Vorsatz bei der Wegnahme",
      "Umfasste der Vorsatz die fremde bewegliche Sache und den Gewahrsamswechsel?",
      "15",
    ),
    fact(
      "Aneignungsabsicht",
      "Wollte die Person die Sache oder den in ihr verkörperten Wert sich oder einem Dritten wenigstens vorübergehend aneignen?",
    ),
    fact(
      "Enteignungsvorsatz",
      "Nahm sie dabei zumindest in Kauf, den Eigentümer dauerhaft aus seiner Position zu verdrängen?",
    ),
    fact(
      "Rechtswidrigkeit der erstrebten Zueignung",
      "War die erstrebte Zueignung rechtswidrig, insbesondere mangels fälligen, einredefreien Anspruchs auf Übereignung gerade dieser Sache, und war dies vom Vorsatz umfasst?",
    ),
  );
  const seriousTheft =
    "Der Tatbestand des § 242 Abs. 1 StGB ist erfüllt. Die Gesamtwürdigung trägt einen besonders schweren Fall nach § 243 Abs. 1 Satz 1 und Satz 2 Nr. 1 StGB. § 243 regelt die Strafzumessung.";
  const valueCheck = assess(
    "Geringwertige Sache",
    "Bezieht sich die Tat nach der Prüfung von Wert und Tätervorstellung auf eine geringwertige Sache im Sinne von § 243 Abs. 2 StGB?",
    theft +
      " § 243 Abs. 2 StGB schließt den untersuchten besonders schweren Fall aus.",
    assess(
      "Gesamtwürdigung",
      "Trägt das erfüllte Regelbeispiel nach Würdigung aller Umstände die Annahme eines besonders schweren Falles?",
      seriousTheft,
      theft +
        " Die Indizwirkung des Regelbeispiels ist nach der Gesamtwürdigung entkräftet.",
      "243",
    ),
    "243",
  );
  const roomCheck = assess(
    "Art des Zugangs zum Raum",
    "Lag zur Ausführung dieses Diebstahls eine der in § 243 Abs. 1 Satz 2 Nr. 1 StGB bezeichneten Begehungsweisen in Bezug auf den umschlossenen Raum vor und war sie vom Vorsatz umfasst?",
    valueCheck,
    theft +
      " Das geprüfte Raum-Regelbeispiel nach § 243 Abs. 1 Satz 2 Nr. 1 StGB greift nach den Angaben nicht.",
    "243",
  );
  const dwellingCheck = assess(
    "Art des Zugangs zur Wohnung",
    "Bezogen sich die Begehungsweise und der Vorsatz zur Ausführung dieses Diebstahls auf die Wohnung im Sinne von § 244 Abs. 1 Nr. 3 StGB?",
    assess(
      "Dauerhaft genutzte Privatwohnung",
      "Diente die betroffene Wohnung dauerhaft privaten Wohnzwecken und umfasste der Vorsatz diesen Umstand?",
      privateHome,
      burglary,
      "244",
    ),
    roomCheck,
    "244",
  );
  const organised = assess(
    "Bandenbezug",
    "Gehörte die Person einer Bande aus mindestens drei Personen an, die sich zur fortgesetzten Begehung von Raub oder Diebstahl verbunden hatten?",
    assess(
      "Mitwirkung eines weiteren Mitglieds",
      "Wirkte mindestens ein anderes Bandenmitglied bei diesem Diebstahl mit und umfasste der Vorsatz die Bandentat?",
      assess(
        "Zusätzliche gesetzliche Tatmodalität",
        "Ist außerdem eine Tatmodalität des § 243 Abs. 1 Satz 2 oder des § 244 Abs. 1 Nr. 1 oder 3 verwirklicht und vom Vorsatz umfasst?",
        "Die Angaben tragen den Tatbestand des schweren Bandendiebstahls nach § 242 Abs. 1, § 244a Abs. 1 StGB.",
        "Die Angaben tragen den Bandendiebstahl nach § 242 Abs. 1, § 244 Abs. 1 Nr. 2 StGB.",
        "244a",
      ),
      theft +
        " Die Mitwirkung eines weiteren Bandenmitglieds ist für die geprüfte Tat verneint.",
      "244",
    ),
    theft + " Die geprüfte Bandenqualifikation greift nach den Angaben nicht.",
    "244",
  );
  const theftTitle = "Diebstahl nach Tatsituation einordnen";
  add(
    "242",
    theftTitle,
    "Welcher Tatbestand oder Strafzumessungsgrund erfasst die vollendete Wegnahme? Bei mehreren Besonderheiten kann jede im selben Baum geprüft werden.",
    theft,
    [
      basicTheft,
      choose(
        "Tatsituation",
        "Welcher zusätzliche Umstand soll für die Wegnahme geprüft werden?",
        [
          result("Nur die Wegnahme", theft),
          branch("Geschäftsraum oder anderer umschlossener Raum", roomCheck),
          branch("Wohnung", dwellingCheck),
          branch("Zusammenwirken von Bandenmitgliedern", organised),
          branch(
            "Mitgeführter Gegenstand",
            choose(
              "Art des Gegenstands",
              "Welche Art von Gegenstand wird für diesen Diebstahl geprüft?",
              [
                branch(
                  "Waffe oder anderes gefährliches Werkzeug",
                  assess(
                    "Beisichführen",
                    "Führte die Person oder ein anderer Beteiligter bei der Tat einen Gegenstand im Sinne von § 244 Abs. 1 Nr. 1 Buchst. a bei sich und war dies vom Vorsatz der geprüften Person umfasst?",
                    "Die Angaben tragen § 242 Abs. 1 in Verbindung mit § 244 Abs. 1 Nr. 1 Buchst. a StGB.",
                    theft +
                      " Das geprüfte Merkmal des Buchstaben a ist verneint.",
                    "244",
                  ),
                ),
                branch(
                  "Sonstiges Werkzeug oder Mittel",
                  assess(
                    "Beisichführen und Verwendungsabsicht",
                    "Sind das Beisichführen durch die Person oder einen anderen Beteiligten, die besondere Verwendungsabsicht nach Buchstabe b und der darauf bezogene Vorsatz der geprüften Person gegeben?",
                    "Die Angaben tragen § 242 Abs. 1 in Verbindung mit § 244 Abs. 1 Nr. 1 Buchst. b StGB.",
                    theft +
                      " Das geprüfte Merkmal des Buchstaben b ist verneint.",
                    "244",
                  ),
                ),
                result(
                  "Keiner der beiden Fälle",
                  theft +
                    " Die geprüfte Qualifikation nach § 244 Abs. 1 Nr. 1 greift nicht.",
                ),
              ],
              "244",
            ),
          ),
        ],
      ),
    ],
    { base: theft, standardpfad: true },
  );
  const attemptTitle = "Diebstahl bei unvollendeter Wegnahme";
  add(
    "242",
    attemptTitle,
    "Tragen Tatentschluss und unmittelbares Ansetzen den Versuch eines Diebstahls, und erstreckt sich der Tatentschluss auf einen Wohnungseinbruch?",
    "Die Voraussetzungen des geprüften Versuchs sind erfüllt.",
    [
      all(
        "Versuch des Diebstahls",
        fact(
          "Fehlende Vollendung",
          "Ist der beabsichtigte Diebstahl im geprüften Fall nicht vollendet?",
          "242",
        ),
        fact(
          "Tatentschluss zur Wegnahme",
          "War die Person zur Wegnahme einer nach ihrer Vorstellung fremden beweglichen Sache entschlossen?",
          "22",
        ),
        fact(
          "Tatentschluss zur rechtswidrigen Zueignung",
          "Handelte sie mit Aneignungsabsicht und Enteignungsvorsatz und umfasste ihr Vorsatz die Rechtswidrigkeit der erstrebten Zueignung?",
        ),
        fact(
          "Unmittelbares Ansetzen",
          "Hat sie nach ihrer Vorstellung von der Tat unmittelbar zur Verwirklichung des Tatbestands angesetzt?",
          "22",
        ),
      ),
      assess(
        "Beabsichtigter Wohnungseinbruch",
        "Erstreckte sich der Tatentschluss auf eine Begehungsweise des § 244 Abs. 1 Nr. 3 in Bezug auf eine Wohnung, und ist zum qualifizierten Delikt unmittelbar angesetzt worden?",
        assess(
          "Beabsichtigte Tat in einer Privatwohnung",
          "Umfasste der Tatentschluss eine nach der Vorstellung der Person dauerhaft genutzte Privatwohnung?",
          "Die Angaben tragen den Versuch eines Wohnungseinbruchdiebstahls nach § 242 Abs. 1, § 244 Abs. 1 Nr. 3, Abs. 4, §§ 22, 23 Abs. 1 StGB. Ein Rücktritt ist gesondert nach § 24 StGB zu prüfen.",
          "Die Angaben tragen den Versuch nach § 242 Abs. 1, § 244 Abs. 1 Nr. 3, Abs. 2, §§ 22, 23 Abs. 1 StGB. Ein Rücktritt ist gesondert nach § 24 StGB zu prüfen.",
          "244",
        ),
        "Die Angaben tragen den Versuch eines Diebstahls nach § 242 Abs. 1 und 2, §§ 22, 23 Abs. 1 StGB. Ein Rücktritt ist gesondert nach § 24 StGB zu prüfen.",
        "244",
      ),
    ],
  );
  const injuryTitle = "Körperverletzung nach Tatbegehung einordnen";
  const injury =
    "Der Tatbestand der vorsätzlichen Körperverletzung nach § 223 Abs. 1 StGB ist erfüllt.";
  const injuryBase = all(
    "Vorsätzliche Körperverletzung · Grundtatbestand",
    any(
      "Verletzung einer anderen Person",
      fact(
        "Körperliche Misshandlung",
        "Wurde das körperliche Wohlbefinden oder die körperliche Unversehrtheit einer anderen Person durch eine üble, unangemessene Behandlung mehr als unerheblich beeinträchtigt?",
      ),
      fact(
        "Gesundheitsschädigung",
        "Wurde bei einer anderen Person ein krankhafter Zustand hervorgerufen oder gesteigert?",
      ),
    ),
    fact(
      "Ursache und Zurechnung",
      "Hat das Verhalten den Erfolg verursacht und hat sich darin gerade das rechtlich missbilligte Risiko dieses Verhaltens verwirklicht?",
    ),
    fact(
      "Verletzungsvorsatz",
      "Umfasste der Vorsatz der Person zur Tatzeit eine solche Körperverletzung?",
      "15",
    ),
  );
  const injVariants = [
    [
      "Stoffliche Einwirkung",
      1,
      "Sind die Merkmale der Beibringung eines gesundheitsschädlichen Stoffes nach Nr. 1 einschließlich des darauf bezogenen Vorsatzes erfüllt?",
    ],
    [
      "Tatmittel",
      2,
      "Ist die Körperverletzung mittels eines qualifizierten Tatmittels im Sinne der Nr. 2 begangen worden und war dies vom Vorsatz umfasst?",
    ],
    [
      "Überfall",
      3,
      "Ist der festgestellte Überfall als hinterlistig im Sinne der Nr. 3 zu bewerten und war dies vom Vorsatz umfasst?",
    ],
    [
      "Mehrere Beteiligte",
      4,
      "Ist die Verletzung mit einem anderen Beteiligten gemeinschaftlich im Sinne der Nr. 4 begangen worden und war dies vom Vorsatz umfasst?",
    ],
    [
      "Gefährdung des Lebens",
      5,
      "War die Behandlung unter den Umständen des Falls zur Gefährdung des Lebens geeignet und umfasste der Vorsatz die dafür maßgeblichen Umstände?",
    ],
  ];
  add(
    "223",
    injuryTitle,
    "Welche Vorschrift erfasst die vorsätzliche Körperverletzung in der untersuchten Begehungsform?",
    injury,
    [
      injuryBase,
      choose(
        "Tatbegehung",
        "Welcher Umstand soll zusätzlich zum Grundtatbestand geprüft werden?",
        [
          result("Nur die Verletzung", injury),
          ...injVariants.map(([label, n, prompt]) =>
            branch(
              label,
              assess(
                "Besondere Begehungsweise",
                prompt,
                "Die Angaben tragen eine gefährliche Körperverletzung nach § 223 Abs. 1, § 224 Abs. 1 Nr. " +
                  n +
                  " StGB.",
                injury +
                  " Das untersuchte Merkmal des § 224 Abs. 1 Nr. " +
                  n +
                  " ist verneint.",
                "224",
              ),
            ),
          ),
        ],
      ),
    ],
    { base: injury, standardpfad: true },
  );
  const fraudTitle = "Betrug nach Vermögensentscheidung einordnen";
  const fraud =
    "Die Angaben tragen den Tatbestand des vollendeten Betrugs nach § 263 Abs. 1 StGB.";
  const computerFraud =
    "Die Angaben tragen den Tatbestand des vollendeten Computerbetrugs nach § 263a Abs. 1 StGB.";
  const assetIntent = all(
    "Vorsatz und Bereicherungsabsicht",
    fact(
      "Tatbestandsvorsatz",
      "Umfasste der Vorsatz die objektiven Merkmale einschließlich des Vermögensschadens?",
      "15",
    ),
    fact(
      "Erstrebter Vorteil",
      "Wollte die Person sich oder einem Dritten einen Vermögensvorteil verschaffen?",
    ),
    fact(
      "Stoffgleichheit",
      "Sollte der Vorteil die unmittelbare Kehrseite des Vermögensschadens sein?",
    ),
    fact(
      "Rechtswidrigkeit des Vorteils",
      "War der erstrebte Vorteil rechtswidrig und umfasste der Vorsatz diesen Umstand?",
    ),
  );
  const humanFraud = all(
    "Menschliche Vermögensverfügung",
    fact(
      "Täuschung über Tatsachen",
      "Wurde eine andere Person über eine überprüfbare Tatsache getäuscht? Bei einem Unterlassen muss eine Aufklärungspflicht bestehen.",
    ),
    fact(
      "Täuschungsbedingter Irrtum",
      "Hat die Täuschung bei dieser Person eine Fehlvorstellung hervorgerufen oder aufrechterhalten?",
    ),
    fact(
      "Irrtumsbedingte Verfügung",
      "Hat sie aufgrund des Irrtums durch Handeln, Dulden oder Unterlassen unmittelbar über eigenes oder ihr zurechenbares fremdes Vermögen verfügt?",
    ),
    fact(
      "Vermögensschaden",
      "Verbleibt als unmittelbare Folge der Verfügung nach wirtschaftlichem Vergleich ein messbarer Vermögensnachteil?",
    ),
  );
  const digitalFraud = all(
    "Unmittelbare automatisierte Vermögensminderung",
    fact(
      "Tatbestandsmäßige Einwirkung",
      "Hat die Person eine der vier tatbestandlichen Handlungsalternativen des § 263a Abs. 1 verwirklicht?",
      "263a",
    ),
    fact(
      "Beeinflusstes Verarbeitungsergebnis",
      "Hat diese Einwirkung das Ergebnis des Datenverarbeitungsvorgangs beeinflusst?",
    ),
    fact(
      "Unmittelbarer Vermögensschaden",
      "Hat der Vorgang selbst das Vermögen eines anderen unmittelbar und wirtschaftlich messbar vermindert?",
    ),
  );
  add(
    "263",
    fraudTitle,
    "Die Person könnte den Tatbestand des Betrugs nach § 263 Abs. 1 StGB oder, bei einem automatisierten Vorgang, des Computerbetrugs nach § 263a Abs. 1 StGB verwirklicht haben.",
    "Die Angaben tragen den gewählten Vermögenstatbestand.",
    [
      choose(
        "Weg der Vermögensminderung",
        "Was bewirkte die Vermögensminderung unmittelbar?",
        [
          {
            label: "Verfügung einer Person",
            checks: [humanFraud],
            conclusion: fraud,
          },
          {
            label: "Automatisierter Vorgang",
            checks: [digitalFraud],
            conclusion: computerFraud,
          },
        ],
      ),
      assetIntent,
    ],
    { standardpfad: true },
  );
  add(
    "263a",
    "Computerbetrug · automatisierter Vermögensschaden",
    "Sind die Voraussetzungen eines vollendeten Computerbetrugs erfüllt?",
    computerFraud,
    [digitalFraud, assetIntent],
  );
  add(
    "266",
    "Untreue · Missbrauch oder Treubruch",
    "Hat die Person durch Verletzung einer Vermögensbetreuungspflicht fremdes Vermögen geschädigt?",
    "Die Angaben tragen den Tatbestand der Untreue nach § 266 Abs. 1 StGB.",
    [
      fact(
        "Vermögensbetreuungspflicht",
        "Hatte die Person eine eigenverantwortliche Pflicht von einigem Gewicht zur Wahrnehmung fremder Vermögensinteressen als wesentliche Aufgabe?",
      ),
      any(
        "Pflichtwidriges Verhalten",
        fact(
          "Missbrauch",
          "Hat sie eine nach außen bestehende Verfügungs- oder Verpflichtungsbefugnis wirksam ausgeübt und dabei die Grenzen des rechtlichen Dürfens im Innenverhältnis überschritten?",
        ),
        fact(
          "Treubruch",
          "Hat sie die ihr durch Gesetz, behördlichen Auftrag, Rechtsgeschäft oder Treueverhältnis obliegende Vermögensbetreuungspflicht verletzt?",
        ),
      ),
      fact(
        "Vermögensnachteil",
        "Hat die Pflichtverletzung beim betreuten Vermögen einen eigenständig feststellbaren wirtschaftlichen Nachteil verursacht?",
      ),
      fact(
        "Vorsatz",
        "War der Vorsatz auf die besonderen Pflichten, ihre Verletzung und den Vermögensnachteil bezogen?",
        "15",
      ),
    ],
  );
  add(
    "283",
    "Bankrott · versäumte Bilanz oder Inventar",
    "Sind durch die verspätete oder unterlassene Aufstellung von Bilanz oder Inventar die Voraussetzungen des § 283 Abs. 1 Nr. 7 Buchst. b und Abs. 6 StGB erfüllt?",
    "Die Angaben tragen den geprüften Bankrotttatbestand und die objektive Bedingung der Strafbarkeit nach § 283 Abs. 1 Nr. 7 Buchst. b, Abs. 6 StGB.",
    [
      fact(
        "Pflichtiger Schuldner",
        "Trifft die handelsrechtliche Aufstellungspflicht den Schuldner und ist sie der handelnden Person bei einer Vertretung nach § 14 StGB zuzurechnen?",
        "14",
      ),
      fact(
        "Krise",
        "Lag im maßgeblichen Zeitpunkt Überschuldung, drohende Zahlungsunfähigkeit oder eingetretene Zahlungsunfähigkeit vor?",
      ),
      fact(
        "Fällige Aufstellung",
        "War die vorgeschriebene Aufstellungsfrist abgelaufen, ohne dass die geschuldete Bilanz oder das Inventar aufgestellt war?",
      ),
      fact(
        "Handlungsmöglichkeit",
        "War die fristgerechte Aufstellung der verantwortlichen Person tatsächlich und rechtlich möglich?",
      ),
      fact(
        "Vorsatz",
        "Umfasste ihr Vorsatz die Krise und die unterlassene Pflichterfüllung?",
        "15",
      ),
      fact(
        "Objektive Bedingung des Absatzes 6",
        "Hat der Schuldner seine Zahlungen eingestellt, wurde das Insolvenzverfahren über sein Vermögen eröffnet oder der Eröffnungsantrag mangels Masse abgewiesen? Besteht der erforderliche Zusammenhang zur Bankrotthandlung?",
      ),
    ],
  );
  add(
    "123",
    "Hausfriedensbruch · Eindringen oder Verweilen",
    "Sind die Merkmale des Hausfriedensbruchs erfüllt?",
    "Die Angaben tragen den Tatbestand des § 123 Abs. 1 StGB. Für die Verfolgung ist nach Abs. 2 ein Strafantrag erforderlich.",
    [
      fact(
        "Geschützter Bereich",
        "War der Ort eine fremde Wohnung, ein fremder Geschäftsraum, fremdes befriedetes Besitztum oder ein abgeschlossener Raum für öffentlichen Dienst oder Verkehr?",
      ),
      any(
        "Verletzung des Hausrechts",
        fact(
          "Widerrechtliches Eindringen",
          "Ist die Person gegen den Willen des Hausrechtsinhabers widerrechtlich in den geschützten Bereich eingedrungen?",
        ),
        fact(
          "Unbefugtes Verweilen",
          "Verweilte die Person dort ohne Befugnis und entfernte sie sich trotz Aufforderung des Berechtigten nicht?",
        ),
      ),
      fact(
        "Vorsatz",
        "Umfasste der Vorsatz den geschützten Bereich und die Umstände der gewählten Tatvariante?",
        "15",
      ),
    ],
  );
  add(
    "267",
    "Urkundenfälschung · Echtheit der Urkunde",
    "Erfüllt der Umgang mit der Urkunde eine Begehungsform der Urkundenfälschung?",
    "Die Angaben tragen den Tatbestand des § 267 Abs. 1 StGB.",
    [
      fact(
        "Urkunde",
        "Liegt eine verkörperte menschliche Erklärung mit Beweisfunktion und erkennbarem Aussteller vor?",
      ),
      any(
        "Handlungsalternative",
        fact(
          "Unechte Urkunde",
          "Hat die Person eine Urkunde hergestellt, deren wirklicher und scheinbarer Aussteller auseinanderfallen?",
        ),
        fact(
          "Verfälschte echte Urkunde",
          "Hat sie den Erklärungsinhalt einer echten Urkunde unbefugt so verändert, dass die Erklärung nun dem ursprünglichen Aussteller zugerechnet erscheint?",
        ),
        fact(
          "Gebrauch",
          "Hat sie eine unechte oder verfälschte Urkunde so zugänglich gemacht, dass der zu Täuschende sie wahrnehmen konnte?",
        ),
      ),
      fact(
        "Vorsatz",
        "Umfasste der Vorsatz die Merkmale der gewählten Handlungsalternative?",
        "15",
      ),
      fact(
        "Täuschung im Rechtsverkehr",
        "Handelte die Person zur Täuschung über die Echtheit im Rechtsverkehr?",
      ),
    ],
  );
  add(
    "240",
    "Nötigung · Mittel, Erfolg und Verwerflichkeit",
    "Sind Tatbestand und besondere Rechtswidrigkeitsprüfung der vollendeten Nötigung erfüllt?",
    "Die Angaben tragen § 240 Abs. 1 StGB und die Verwerflichkeitsprüfung nach Abs. 2.",
    [
      fact(
        "Nötigungsmittel",
        "Liegt Gewalt oder eine Drohung mit einem empfindlichen Übel im Sinne von § 240 Abs. 1 vor?",
      ),
      fact(
        "Nötigungserfolg",
        "Wurde ein anderer Mensch dadurch zu einer Handlung, Duldung oder Unterlassung genötigt?",
      ),
      fact(
        "Vorsatz",
        "War der Vorsatz auf Mittel, Wirkung und Erfolg bezogen?",
        "15",
      ),
      fact(
        "Verwerfliche Verbindung",
        "Ist die Anwendung des Mittels zum angestrebten Zweck nach der Gesamtwürdigung als verwerflich zu beurteilen?",
      ),
    ],
  );
  add(
    "323c",
    "Unterlassene Hilfeleistung · zumutbare Hilfe",
    "Hat die Person eine bei Unglücksfall, gemeiner Gefahr oder Not erforderliche Hilfe unterlassen?",
    "Die Angaben tragen den Tatbestand der unterlassenen Hilfeleistung nach § 323c Abs. 1 StGB.",
    [
      fact(
        "Hilfslage",
        "Lag ein Unglücksfall, eine gemeine Gefahr oder eine gemeine Not vor?",
      ),
      fact(
        "Erforderliche Hilfe",
        "War eine Unterstützung durch die Person aus damaliger Sicht zur Abwendung oder Milderung der Gefahr erforderlich?",
      ),
      fact(
        "Möglichkeit und Zumutbarkeit",
        "Konnte sie die erforderliche Hilfe leisten und war dies ihr den Umständen nach zumutbar?",
      ),
      fact(
        "Vorsätzlich unterlassen",
        "Blieb die erforderliche Hilfe trotz Vorsatzes hinsichtlich dieser Umstände aus?",
        "15",
      ),
    ],
  );
  add(
    "316",
    "Trunkenheit im Verkehr · Fahruntüchtigkeit",
    "Liegen die Voraussetzungen der Trunkenheit im Verkehr nach § 316 StGB vor?",
    "Die Angaben tragen die gewählte Tatbestandsvariante des § 316 StGB.",
    [
      fact(
        "Führen eines Fahrzeugs",
        "Hat die Person im Verkehr ein Fahrzeug geführt?",
      ),
      fact(
        "Fahruntüchtigkeit",
        "War sie infolge des Genusses alkoholischer Getränke oder anderer berauschender Mittel zu diesem Zeitpunkt außerstande, das Fahrzeug sicher zu führen?",
      ),
      fact(
        "Gesetzlicher Vorrang",
        "Ist geklärt, dass dieselbe Tat nicht bereits nach § 315a oder § 315c StGB mit Strafe bedroht ist?",
      ),
      choose(
        "Kenntnis der Fahruntüchtigkeit",
        "Wie ist das Führen des Fahrzeugs trotz der festgestellten Fahruntüchtigkeit einzuordnen?",
        [
          result(
            "Vorsätzlich",
            "Die Angaben tragen den Vorsatztatbestand nach § 316 Abs. 1 StGB.",
          ),
          {
            label: "Fahrlässig",
            checks: [
              fact(
                "Individuelle Sorgfaltspflicht",
                "War die Fahruntüchtigkeit für diese Person bei pflichtgemäßer Sorgfalt erkennbar und die Fahrt vermeidbar?",
              ),
            ],
            conclusion:
              "Die Angaben tragen die fahrlässige Begehung nach § 316 Abs. 2 i. V. m. Abs. 1 StGB.",
          },
          {
            label: "Weder vorsätzlich noch fahrlässig",
            outcome: "no",
            note: "Das erforderliche subjektive Merkmal des § 316 StGB fehlt.",
          },
        ],
      ),
    ],
  );
  add(
    "249",
    "Raub · Wegnahme unter qualifizierter Nötigung",
    "Liegt ein vollendeter Raub nach § 249 Abs. 1 StGB vor?",
    "Die Angaben tragen den Tatbestand des Raubes nach § 249 Abs. 1 StGB.",
    [
      basicTheft,
      fact(
        "Qualifiziertes Nötigungsmittel",
        "Wurde gegenüber einer Person Gewalt angewandt oder mit gegenwärtiger Gefahr für Leib oder Leben gedroht?",
      ),
      fact(
        "Bezug zur Wegnahme",
        "Diente die qualifizierte Nötigung nach der Vorstellung der Person der Ermöglichung der Wegnahme und bestand der erforderliche räumlich-zeitliche Zusammenhang?",
      ),
      fact(
        "Vorsatz zur Nötigung",
        "Waren die Umstände des Nötigungsmittels vom Vorsatz der Person umfasst?",
        "15",
      ),
    ],
  );
  add(
    "252",
    "Räuberischer Diebstahl · Besitz am Diebesgut",
    "Hat die auf frischer Diebstahlstat betroffene Person einen räuberischen Diebstahl begangen?",
    "Die Angaben tragen den Tatbestand des räuberischen Diebstahls nach § 252 StGB.",
    [
      basicTheft,
      fact(
        "Auf frischer Tat betroffen",
        "Wurde die Person in engem räumlichen und zeitlichen Zusammenhang mit dem Diebstahl auf frischer Tat betroffen?",
      ),
      fact(
        "Qualifizierte Nötigung",
        "Hat sie nach der Wegnahme vorsätzlich Gewalt gegen eine Person verübt oder mit gegenwärtiger Gefahr für Leib oder Leben gedroht?",
      ),
      fact(
        "Besitzerhaltungsabsicht",
        "Wollte sie sich dadurch im Besitz des gestohlenen Gutes erhalten?",
      ),
    ],
  );
  add(
    "253",
    "Erpressung · Vermögensnachteil durch Nötigung",
    "Sind die Merkmale der vollendeten Erpressung einschließlich der Verwerflichkeitsprüfung erfüllt?",
    "Die Angaben tragen die geprüfte Form der Erpressung.",
    [
      fact(
        "Nötigung",
        "Wurde ein anderer Mensch durch Gewalt oder Drohung mit einem empfindlichen Übel zu einer Handlung, Duldung oder Unterlassung genötigt?",
      ),
      fact(
        "Vermögensnachteil",
        "Hat dieses Verhalten zu einem zurechenbaren wirtschaftlichen Schaden beim Betroffenen oder bei einem anderen geführt? Soweit es auf eine Vermögensverfügung ankommt, ist deren Vorliegen zu klären.",
      ),
      assetIntent,
      fact(
        "Verwerflichkeit",
        "Ist die Anwendung des Nötigungsmittels zum angestrebten Zweck als verwerflich anzusehen?",
      ),
      assess(
        "Qualifiziertes Nötigungsmittel",
        "Umfasste das vorsätzliche Nötigungsmittel Gewalt gegen eine Person oder eine Drohung mit gegenwärtiger Gefahr für Leib oder Leben?",
        "Die Angaben tragen die räuberische Erpressung nach §§ 253, 255 StGB. Eine Abgrenzung zu § 249 StGB richtet sich nach den Umständen des Falls.",
        "Die Angaben tragen die Erpressung nach § 253 Abs. 1 und 2 StGB.",
        "255",
      ),
    ],
  );
  add(
    "259",
    "Hehlerei · Gegenstand aus einer fremden Vortat",
    "Ist eine aus der Vortat eines anderen stammende Sache Gegenstand einer vollendeten Hehlerei?",
    "Die Angaben tragen den Tatbestand der Hehlerei nach § 259 Abs. 1 StGB.",
    [
      fact(
        "Sache aus fremder Vortat",
        "Hat ein anderer gerade diese Sache durch Diebstahl oder eine andere gegen fremdes Vermögen gerichtete rechtswidrige Tat erlangt?",
      ),
      fact(
        "Fortdauernde rechtswidrige Besitzlage",
        "Bestand die durch die Vortat geschaffene rechtswidrige Vermögenslage bei der Anschlusstat fort?",
      ),
      any(
        "Eigenständige Anschlusshandlung",
        fact(
          "Ankauf oder Verschaffen",
          "Hat die Person sich oder einem Dritten im Einvernehmen mit dem Vorbesitzer eine selbständige Verfügungsmacht über die Sache verschafft?",
        ),
        fact(
          "Absetzen oder Absatzhilfe",
          "Hat sie die Sache im Einvernehmen mit dem Vorbesitzer für diesen erfolgreich wirtschaftlich verwertet oder an einem erfolgreichen Absatz mitgewirkt?",
        ),
      ),
      fact(
        "Vorsatz und Bereicherungsabsicht",
        "Umfasste der Vorsatz die deliktische Herkunft und die Anschlussmerkmale und wollte die Person sich oder einen Dritten bereichern?",
      ),
    ],
  );
  add(
    "266a",
    "Arbeitnehmerbeiträge zur Sozialversicherung vorenthalten",
    "Wurden als Arbeitgeber fällige Arbeitnehmerbeiträge im Sinne von § 266a Abs. 1 StGB vorenthalten?",
    "Die Angaben tragen den Tatbestand des § 266a Abs. 1 StGB.",
    [
      fact(
        "Arbeitgeberstellung",
        "Bestand ein sozialversicherungspflichtiges Beschäftigungsverhältnis und trifft die handelnde Person die Arbeitgeberpflicht unmittelbar oder über § 14 StGB?",
        "14",
      ),
      fact(
        "Fällige Beiträge",
        "Waren Arbeitnehmerbeiträge zur Sozialversicherung einschließlich der Arbeitsförderung an die zuständige Einzugsstelle fällig? Die Fälligkeit hängt hier nicht von der tatsächlichen Lohnzahlung ab.",
      ),
      fact(
        "Unterbliebene Abführung",
        "Blieben die geschuldeten Arbeitnehmeranteile bei Fälligkeit ganz oder teilweise unbezahlt?",
      ),
      fact(
        "Handlungsmöglichkeit",
        "Konnte die Beitragspflicht erfüllt werden, unter Berücksichtigung der erforderlichen und möglichen Vorsorge für die Fälligkeit?",
      ),
      fact(
        "Vorsatz",
        "Umfasste der Vorsatz die Arbeitgeberstellung, die daraus folgende Beitragspflicht und das Vorenthalten der fälligen Arbeitnehmerbeiträge?",
        "15",
      ),
    ],
  );
  add(
    "212",
    "Vorsätzliche Tötung eines Menschen einordnen",
    "Liegt eine vorsätzliche Tötung eines anderen Menschen vor, und ist ein Mordmerkmal verwirklicht?",
    "Die Angaben tragen den geprüften vorsätzlichen Tötungstatbestand.",
    [
      all(
        "Vorsätzliche Tötung",
        fact("Tod eines anderen Menschen", "Ist ein anderer Mensch gestorben?"),
        fact(
          "Kausalität und Zurechnung",
          "Ist der Tod durch das Verhalten der Person verursacht und ihr objektiv zurechenbar?",
        ),
        fact(
          "Tötungsvorsatz",
          "Erfasste der Vorsatz bei der Tat den Tod des anderen Menschen mindestens in Form bedingten Vorsatzes?",
          "15",
        ),
      ),
      assess(
        "Verlangen des getöteten Menschen",
        "Ist die Person gerade durch das ausdrückliche und ernstliche Verlangen des Getöteten zur Tat bestimmt worden?",
        "Die Angaben tragen den Tatbestand der Tötung auf Verlangen nach § 216 Abs. 1 StGB.",
        assess(
          "Gesetzliches Mordmerkmal",
          "Ist mindestens ein Mordmerkmal nach § 211 Abs. 2 StGB mit seinen objektiven und subjektiven Voraussetzungen bei der geprüften Person erfüllt?",
          "Die Angaben tragen den Tatbestand des Mordes nach § 211 StGB.",
          "Die Angaben tragen den Tatbestand des Totschlags nach § 212 Abs. 1 StGB.",
          "211",
        ),
        "216",
      ),
    ],
    {
      base: "Die Angaben tragen die vorsätzliche Tötung eines anderen Menschen. Die genaue Einordnung ist noch offen.",
    },
  );
  add(
    "222",
    "Fahrlässige Tötung",
    "Ist der Tod eines anderen Menschen auf ein fahrlässiges Verhalten zurückzuführen?",
    "Die Angaben tragen die geprüften Voraussetzungen der fahrlässigen Tötung nach § 222 StGB.",
    [
      fact(
        "Tod eines anderen Menschen",
        "Ist durch das Verhalten der Person der Tod eines anderen Menschen verursacht worden?",
      ),
      fact(
        "Objektive Sorgfaltspflichtverletzung",
        "Hat das Verhalten das in dieser Situation gebotene Maß an Sorgfalt verletzt?",
      ),
      fact(
        "Pflichtwidrigkeitszusammenhang",
        "War der Verlauf in seinen wesentlichen Zügen objektiv vorhersehbar, verwirklichte sich die von der Pflicht erfasste Gefahr und wäre der Tod bei pflichtgemäßem Verhalten vermeidbar gewesen?",
      ),
      fact(
        "Individuelle Vorhersehbarkeit und Vermeidbarkeit",
        "Konnte die Person den Verlauf nach ihren Fähigkeiten vorhersehen und die Sorgfaltspflicht erfüllen?",
      ),
    ],
  );
  add(
    "185",
    "Beleidigung · Ehrverletzung durch Werturteil",
    "Stellt die geprüfte Äußerung eine rechtswidrige Beleidigung durch ein Werturteil dar?",
    "Die Angaben tragen im geprüften Äußerungsfall eine rechtswidrige Beleidigung nach § 185 StGB. Die Verfolgungsvoraussetzungen richten sich nach § 194 StGB.",
    [
      fact(
        "Betroffene Person",
        "Bezieht sich die Äußerung auf eine bestimmbare Person?",
      ),
      fact(
        "Kundgabe der Missachtung",
        "Bringt das nach seinem Gesamtkontext ausgelegte Werturteil eine Missachtung der Person zum Ausdruck, die diese oder ein Dritter wahrgenommen hat?",
      ),
      fact(
        "Vorsatz",
        "War die Kundgabe des ehrverletzenden Sinngehalts vom Vorsatz umfasst?",
        "15",
      ),
      fact(
        "Meinungsfreiheit und berechtigte Interessen",
        "Trägt die verfassungsrechtlich gebotene Würdigung des konkreten Falls unter Berücksichtigung von Art. 5 Abs. 1 GG die Rechtswidrigkeit der Äußerung? Wurde § 193 StGB berücksichtigt?",
        "193",
      ),
    ],
  );
  const item = (id, label, basis, path) => ({
    law: "StGB",
    id,
    label,
    basis,
    path,
  });
  window.GRUNDLAGEN_STRAF = [
    {
      label: "Eigentum und Hausrecht",
      items: [
        item("242", "Diebstahl und Einbruch", "§ 242 Abs. 1 StGB", theftTitle),
        item(
          "242",
          "Versuchter Diebstahl",
          "§ 242 Abs. 2, §§ 22, 23 Abs. 1 StGB",
          attemptTitle,
        ),
        item(
          "249",
          "Raub",
          "§ 249 Abs. 1 StGB",
          "Raub · Wegnahme unter qualifizierter Nötigung",
        ),
        item(
          "252",
          "Räuberischer Diebstahl",
          "§ 252 StGB",
          "Räuberischer Diebstahl · Besitz am Diebesgut",
        ),
        item(
          "246",
          "Unterschlagung",
          "§ 246 Abs. 1 StGB",
          "Unterschlagung · Tatbestand",
        ),
        item(
          "303",
          "Sachbeschädigung",
          "§ 303 Abs. 1 StGB",
          "Sachbeschädigung · Abs. 1",
        ),
        item(
          "123",
          "Hausfriedensbruch",
          "§ 123 Abs. 1 StGB",
          "Hausfriedensbruch · Eindringen oder Verweilen",
        ),
      ],
    },
    {
      label: "Vermögen und Wirtschaftsverkehr",
      items: [
        item("263", "Betrug", "§ 263 Abs. 1 StGB", fraudTitle),
        item(
          "263a",
          "Computerbetrug",
          "§ 263a Abs. 1 StGB",
          "Computerbetrug · automatisierter Vermögensschaden",
        ),
        item(
          "253",
          "Erpressung",
          "§ 253 StGB",
          "Erpressung · Vermögensnachteil durch Nötigung",
        ),
        item(
          "259",
          "Hehlerei",
          "§ 259 Abs. 1 StGB",
          "Hehlerei · Gegenstand aus einer fremden Vortat",
        ),
        item(
          "266a",
          "Vorenthalten von Arbeitnehmerbeiträgen",
          "§ 266a Abs. 1 StGB",
          "Arbeitnehmerbeiträge zur Sozialversicherung vorenthalten",
        ),
        item(
          "266",
          "Untreue",
          "§ 266 Abs. 1 StGB",
          "Untreue · Missbrauch oder Treubruch",
        ),
        item(
          "283",
          "Bankrott bei versäumter Bilanz oder Inventar",
          "§ 283 Abs. 1 Nr. 7 Buchst. b, Abs. 6 StGB",
          "Bankrott · versäumte Bilanz oder Inventar",
        ),
        item(
          "261",
          "Geldwäsche",
          "§ 261 Abs. 1 StGB",
          "Vorsätzliche Geldwäsche am Gegenstand",
        ),
        item(
          "267",
          "Urkundenfälschung",
          "§ 267 Abs. 1 StGB",
          "Urkundenfälschung · Echtheit der Urkunde",
        ),
      ],
    },
    {
      label: "Person und persönliche Freiheit",
      items: [
        item(
          "212",
          "Vorsätzliche Tötung",
          "§§ 212, 211 StGB",
          "Vorsätzliche Tötung eines Menschen einordnen",
        ),
        item("222", "Fahrlässige Tötung", "§ 222 StGB", "Fahrlässige Tötung"),
        item(
          "185",
          "Beleidigung",
          "§ 185 StGB",
          "Beleidigung · Ehrverletzung durch Werturteil",
        ),
        item(
          "223",
          "Vorsätzliche Körperverletzung",
          "§ 223 Abs. 1 StGB",
          injuryTitle,
        ),
        item(
          "229",
          "Fahrlässige Körperverletzung",
          "§ 229 StGB",
          "Fahrlässige Körperverletzung · Tatbestand",
        ),
        item(
          "240",
          "Nötigung",
          "§ 240 Abs. 1 und 2 StGB",
          "Nötigung · Mittel, Erfolg und Verwerflichkeit",
        ),
        item(
          "323c",
          "Unterlassene Hilfeleistung",
          "§ 323c Abs. 1 StGB",
          "Unterlassene Hilfeleistung · zumutbare Hilfe",
        ),
      ],
    },
    {
      label: "Verkehr",
      items: [
        item(
          "316",
          "Trunkenheit im Verkehr",
          "§ 316 StGB",
          "Trunkenheit im Verkehr · Fahruntüchtigkeit",
        ),
      ],
    },
  ];
})();
