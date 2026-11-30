// Pflegeleistungen, Rechtsschutz, Angehörigenpflege und Wohnverträge.
// Normtexte, Anlagen und amtliche Links sind über den jeweiligen Katalogeintrag erreichbar.
(() => {
  "use strict";
  const paths = (window.KLICK_PFADE ||= {});
  const point = (label, question, ref) =>
    ref ? { label, question, ref } : { label, question };
  const any = (label, question, ...alternatives) => ({
    label,
    question,
    any: alternatives,
  });
  const choose = (label, question, ...branches) => ({
    label,
    question,
    branches,
  });
  const branch = (label, ...checks) => ({ label, checks });
  const outcome = (label, value, note) => ({ label, outcome: value, note });
  const profiles = {
    "SGB XI:23": "pflege-privat",
    "SGB XI:18": "pflegekasse",
    "SGB XI:18c": "pflegekasse",
    "SGB XII:61": "hilfe-pflege",
    "SGB X:25": "pflege-widerspruch",
    "SGG:84": "pflege-widerspruch",
    "BGB:1814": "betreuung",
  };
  function add(law, id, title, obersatz, conclusion, ...checks) {
    const book = (paths[law] ||= {});
    const path = { title, obersatz, conclusion, checks };
    if (law === "BGB" || law === "SGG") path.ergaenzung = true;
    const profile = profiles[law + ":" + id];
    if (profile) path.relationsprofil = profile;
    (book[id] ||= []).push(path);
  }
  const xi = (...args) => add("SGB XI", ...args);
  const grade2 = () =>
    point(
      "Pflegegrad 2 bis 5",
      "Ist für den beanspruchten Zeitraum mindestens Pflegegrad 2 festgestellt oder nach den gesetzlichen Kriterien nachgewiesen?",
      "SGB XI:15",
    );
  const home = () =>
    point(
      "Häusliche Versorgung",
      "Wird die Person in ihrer eigenen Wohnung oder in einem anderen geeigneten häuslichen Umfeld versorgt?",
      "SGB XI:36",
    );
  const application = () =>
    point(
      "Leistungsanspruch in der sozialen Pflegeversicherung",
      "Ist die Person bei der Pflegekasse leistungsberechtigt und ist die Leistung mit Wirkung für den verlangten Zeitraum beantragt? Sind Vorversicherungszeit und ein etwaiges Ruhen geprüft?",
      "SGB XI:33",
    );
  const relative = () =>
    point(
      "Naher Angehöriger",
      "Gehört die zu versorgende Person zum gesetzlichen Angehörigenkreis, etwa als Elternteil, Kind, Geschwister oder Partner?",
      "PflegeZG:7",
    );
  const degreeRanges = [
    ["12,5 bis unter 27 Punkte", 1],
    ["27 bis unter 47,5 Punkte", 2],
    ["47,5 bis unter 70 Punkte", 3],
    ["70 bis unter 90 Punkte", 4],
    ["90 bis 100 Punkte", 5],
  ];
  function rangeSelection(infant) {
    const ranges = infant
      ? [...degreeRanges.slice(0, 3), ["70 bis 100 Punkte", 4]]
      : degreeRanges;
    return choose(
      "Gewichtete Gesamtpunkte",
      "Welchen Gesamtwert trägt das geprüfte Gutachten?",
      outcome(
        "Unter 12,5 Punkte",
        "no",
        "Die reguläre Punkteschwelle für einen Pflegegrad wird nicht erreicht.",
      ),
      ...ranges.map(([range, grade]) => {
        const label = "Pflegegrad " + (infant ? grade + 1 : grade);
        return outcome(
          range + " · " + label,
          "yes",
          "Der gewählte Punktebereich entspricht " + label + ".",
        );
      }),
    );
  }
  xi(
    "14",
    "Pflegebedürftigkeit feststellen",
    "Erfüllt die Person den Begriff der Pflegebedürftigkeit nach § 14 SGB XI?",
    "Die Angaben tragen die Pflegebedürftigkeit nach § 14 SGB XI. Welche Leistung zusteht, hängt vom Pflegegrad und von der Versorgung ab.",
    point(
      "Gesundheitliche Beeinträchtigung",
      "Kann die Person eine körperliche, kognitive oder psychische Beeinträchtigung oder gesundheitlich bedingte Anforderungen im Alltag nicht selbständig ausgleichen?",
    ),
    any(
      "Hilfebedarf im Alltag",
      "In welchem gesetzlich erfassten Bereich ist Hilfe durch einen anderen Menschen nötig?",
      point(
        "Mobilität",
        "Benötigt die Person etwa beim Positionswechsel, Umsetzen oder Treppensteigen Hilfe?",
      ),
      point(
        "Kognition und Kommunikation",
        "Braucht sie Unterstützung bei der Orientierung, beim Verstehen oder Mitteilen?",
      ),
      point(
        "Verhalten und psychische Problemlagen",
        "Erfordern etwa nächtliche Unruhe oder Ängste wiederholt personelle Unterstützung?",
      ),
      point(
        "Selbstversorgung",
        "Benötigt sie Hilfe etwa beim Waschen, Ankleiden, Essen oder Toilettengang?",
      ),
      point(
        "Krankheits- oder therapiebedingte Anforderungen",
        "Muss eine andere Person bei der Bewältigung der gesundheitlich erforderlichen Maßnahmen helfen?",
      ),
      point(
        "Alltagsgestaltung und soziale Kontakte",
        "Benötigt sie personelle Unterstützung, um den Tagesablauf oder soziale Kontakte zu gestalten?",
      ),
    ),
    choose(
      "Dauer des Hilfebedarfs",
      "Welche Prognose trägt der festgestellte Verlauf?",
      branch(
        "Mindestens sechs Monate",
        point(
          "Dauerprognose",
          "Wird der Hilfebedarf, gerechnet ab seinem Eintritt, voraussichtlich mindestens sechs Monate bestehen?",
        ),
      ),
      {
        label: "Verkürzte verbleibende Lebensspanne",
        source: [
          "GKV-Spitzenverband · Leistungsrecht des SGB XI, 2. April 2026",
          "https://www.gkv-spitzenverband.de/media/dokumente/pflegeversicherung/richtlinien-vereinbarungen-formulare/empfehlungen-zum-leistungsrecht/2026-04-02-gemeinsames-rundschreiben-zu-den-leistungsrechtlichen-vorschriften-des-sgb-xi.pdf",
        ],
        checks: [
          point(
            "Fortbestehender Bedarf",
            "Ist nur deshalb eine kürzere Dauer zu erwarten, weil die verbleibende Lebensspanne nach der vorliegenden Prognose weniger als sechs Monate beträgt?",
          ),
        ],
      },
    ),
    point(
      "Gesetzliche Schwere",
      "Erreichen die Beeinträchtigungen nach dem altersgerechten Begutachtungsmaßstab mindestens die Schwere eines Pflegegrades?",
      "SGB XI:15",
    ),
  );
  xi(
    "15",
    "Pflegegrad anhand des Gutachtens prüfen",
    "Welchem Pflegegrad lässt sich der festgestellte Hilfebedarf nach § 15 SGB XI zuordnen?",
    "Die gewählte Pflegegradstufe ergibt sich aus dem bestätigten Bewertungsweg. Sie beschreibt die Einstufung für den geprüften Zeitraum.",
    point(
      "Bewertungsgrundlage",
      "Liegen nachvollziehbare Feststellungen zu Beeinträchtigungen, Hilfe durch andere und deren voraussichtlicher Dauer vor?",
      "SGB XI:14",
    ),
    choose(
      "Bewertungsweg",
      "Welche Person und welche Einstufung werden geprüft?",
      branch(
        "Regelbewertung ab einem Alter über 18 Monate",
        point(
          "Altersgerechte Bewertung",
          "Ist die Person älter als 18 Monate und wurde bei einem Kind nur der Mehrbedarf gegenüber altersentsprechend entwickelten Kindern bewertet?",
        ),
        point(
          "Punkte und Gewichtung",
          "Sind Einzelpunkte nach Anlagen 1 und 2 in gewichtete Punkte überführt? Mobilität zählt 10 %, der höhere Wert aus Modulen 2 und 3 zählt einmal mit 15 %, Selbstversorgung 40 %, krankheitsbedingte Anforderungen 20 % und Alltagsgestaltung 15 %.",
        ),
        rangeSelection(false),
      ),
      branch(
        "Kind bis einschließlich 18 Monate",
        point(
          "Kindgerechtes Gutachten",
          "Berücksichtigt das Gutachten die altersbezogenen Besonderheiten des Begutachtungsinstruments und die gegenüber einem altersentsprechend entwickelten Kind zusätzlichen Beeinträchtigungen?",
        ),
        rangeSelection(true),
      ),
      branch(
        "Besondere Bedarfskonstellation für Pflegegrad 5",
        point(
          "Pflegefachliche Voraussetzungen",
          "Ist die in den Begutachtungs-Richtlinien konkretisierte besondere Bedarfskonstellation mit spezifischem außergewöhnlich hohem Hilfebedarf festgestellt?",
          "SGB XI:17",
        ),
        point(
          "Pflegefachliche Zuordnung",
          "Wurde die Zuordnung zu Pflegegrad 5 aus diesem Grund auch bei weniger als 90 Punkten pflegefachlich begründet?",
        ),
      ),
    ),
  );
  xi(
    "18",
    "Begutachtung nach einem Pflegeantrag",
    "Muss die gesetzliche Pflegekasse für den Antrag eine Begutachtung zur Pflegebedürftigkeit veranlassen?",
    "Die Pflegekasse muss die Begutachtung veranlassen. Das Gutachten bildet die Grundlage für ihre eigene Entscheidung über den Antrag.",
    point(
      "Antrag bei der Pflegekasse",
      "Ist bei der zuständigen gesetzlichen Pflegekasse ein Erst- oder Änderungsantrag eingegangen, für den Pflegebedürftigkeit oder Pflegegrad festzustellen sind?",
      "SGB XI:33",
    ),
    point(
      "Begutachtung erforderlich",
      "Ist die Frage entscheidungserheblich und bedarf es einer neuen Feststellung durch den Medizinischen Dienst oder eine unabhängige Gutachterperson?",
      "SGB XI:18a",
    ),
  );
  xi(
    "18c",
    "Pflegebescheid und Gutachten prüfen",
    "Hat die Pflegekasse über den Antrag rechtzeitig und nachvollziehbar entschieden?",
    "Entscheidungszeitpunkt, Bescheid und Behandlung des Gutachtens entsprechen im geprüften Umfang § 18c SGB XI.",
    point(
      "Fristverlauf",
      "Sind Antragseingang, gesetzliche Unterbrechungen oder Fristhemmungen und das Fristende im Einzelfall festgestellt?",
    ),
    choose(
      "Anwendbare Entscheidungsfrist",
      "Welche Fristregel gilt?",
      branch(
        "Regelfall",
        point(
          "Schriftliche Entscheidung",
          "Wurde die Entscheidung innerhalb der maßgeblichen Frist von 25 Arbeitstagen schriftlich mitgeteilt?",
        ),
      ),
      branch(
        "Verkürzte Begutachtungsfrist",
        point(
          "Eilfall",
          "Liegt ein Fall des § 18a Abs. 5 oder 6 vor und wurde nach Eingang der Empfehlung unverzüglich schriftlich entschieden?",
          "SGB XI:18a",
        ),
      ),
    ),
    point(
      "Gutachten und Erläuterung",
      "Wurde das Ergebnis verständlich erläutert und das Gutachten mitübersandt, soweit die betroffene Person der Übersendung nicht widersprochen hat?",
    ),
  );
  xi(
    "33",
    "Antrag und Vorversicherungszeit",
    "Sind Antrag und Vorversicherung für Leistungen der sozialen Pflegeversicherung gegeben?",
    "Antrag, Leistungsbeginn und Vorversicherungszeit tragen die Prüfung der beantragten Leistung.",
    point(
      "Versicherung",
      "Ist die Person im maßgeblichen Zeitraum Mitglied der sozialen Pflegeversicherung oder dort familienversichert?",
      "SGB XI:25",
    ),
    point(
      "Antragszeitpunkt",
      "Sind Eingang des Antrags und Beginn der materiellen Voraussetzungen ermittelt? Bei späterer Antragstellung als im Eintrittsmonat ist der Beginn des Antragsmonats zu beachten.",
    ),
    any(
      "Vorversicherung",
      "Welcher Weg erfüllt die zweijährige Vorversicherungszeit in den zehn Jahren vor dem Antrag?",
      point(
        "Eigene Versicherungszeiten",
        "Erreichen Mitgliedschaft, Familienversicherung und rechtlich anrechenbare Zeiten zusammen mindestens zwei Jahre? Sind etwa anrechenbare Zeiten aus privater Pflegeversicherung oder grenzüberschreitender Versicherung berücksichtigt?",
      ),
      point(
        "Versichertes Kind",
        "Ist die antragstellende Person ein versichertes Kind und erfüllt ein Elternteil die Vorversicherungszeit?",
      ),
    ),
  );
  xi(
    "23",
    "Private Pflegepflichtversicherung",
    "Handelt es sich beim geltend gemachten Leistungsbegehren um private Pflegepflichtversicherung nach § 23 SGB XI?",
    "Die Leistung ist nach dem privaten Pflegepflichtvertrag und den gesetzlichen Gleichwertigkeitsvorgaben zu prüfen. Für den Streit über diesen Vertrag ist grundsätzlich die Sozialgerichtsbarkeit zuständig.",
    point(
      "Pflichtversicherung",
      "Bezieht sich die Forderung auf den zur Erfüllung der Pflegeversicherungspflicht abgeschlossenen Vertrag, gegebenenfalls auf die anteilige beihilfekonforme Versicherung?",
    ),
    point(
      "Vertragsleistung",
      "Wird eine tarifliche Leistung für die versicherte Person verlangt? Für gesetzliche Sachleistungen ist bei der privaten Pflichtversicherung eine der Höhe nach gleiche Kostenerstattung vorgesehen.",
      "SGB XI:110",
    ),
    point(
      "Leistungsgegner",
      "Richtet sich die Forderung gegen das private Versicherungsunternehmen? Ein gesonderter Beihilfeanspruch richtet sich gegen die Beihilfestelle.",
      "SGG:51",
    ),
  );
  xi(
    "36",
    "Häusliche Pflegesachleistung",
    "Können die beantragten ambulanten Pflegeleistungen durch die soziale Pflegeversicherung als Sachleistung übernommen werden?",
    "Die Pflegekasse schuldet häusliche Pflegehilfe im geprüften Umfang bis zur maßgeblichen Leistungsgrenze.",
    application(),
    grade2(),
    home(),
    any(
      "Häusliche Pflegehilfe",
      "Welche erforderliche Leistung soll erbracht werden?",
      point(
        "Körperbezogene Pflege",
        "Übernimmt die Pflegekraft beispielsweise Körperpflege, Unterstützung beim Ankleiden oder bei der Mobilität?",
      ),
      point(
        "Pflegerische Betreuung",
        "Unterstützt sie etwa bei Orientierung, Alltagsgestaltung oder sozialen Kontakten?",
      ),
      point(
        "Haushaltsführung",
        "Übernimmt sie die erforderlichen Hilfen bei der Haushaltsführung?",
      ),
    ),
    point(
      "Leistungserbringer und Umfang",
      "Soll die Leistung durch einen gesetzlich zugelassenen oder vertraglich berechtigten Leistungserbringer im noch verfügbaren Umfang erbracht werden?",
      "SGB XI:77",
    ),
  );
  xi(
    "37",
    "Pflegegeld bei selbst beschaffter Pflege",
    "Kann die pflegebedürftige Person für ihre selbst organisierte häusliche Versorgung Pflegegeld verlangen?",
    "Die Voraussetzungen des Pflegegelds sind im geprüften Umfang gegeben. Berechtigt ist die pflegebedürftige Person. Der Monatsbetrag richtet sich nach Pflegegrad, Bezugszeit und etwaigen Kürzungen.",
    application(),
    grade2(),
    home(),
    point(
      "Pflege selbst sichergestellt",
      "Hat die pflegebedürftige Person die erforderliche Pflege, Betreuung und Hilfe bei der Haushaltsführung in geeigneter Weise selbst organisiert, etwa mit Angehörigen?",
    ),
    point(
      "Pflegegeld gewählt",
      "Wird für den geprüften Anteil Pflegegeld anstelle der ambulanten Sachleistung verlangt? Bei teilweiser Sachleistung ist das anteilige Pflegegeld zu prüfen.",
      "SGB XI:38",
    ),
  );
  xi(
    "38",
    "Pflegegeld und Sachleistung kombinieren",
    "Kann neben der nur teilweise genutzten Pflegesachleistung anteiliges Pflegegeld verlangt werden?",
    "Zum bestätigten Sachleistungsanteil tritt anteiliges Pflegegeld. Werden etwa 40 % des Sachleistungs-Höchstbetrags verbraucht, verbleiben 60 % des einschlägigen Pflegegelds.",
    application(),
    grade2(),
    point(
      "Teilweise Pflegesachleistung",
      "Ist der in diesem Monat ausgeschöpfte Anteil am einschlägigen Sachleistungs-Höchstbetrag größer als null und kleiner als 100 Prozent?",
      "SGB XI:36",
    ),
    point(
      "Restliche Pflege gesichert",
      "Ist die übrige erforderliche häusliche Pflege durch die selbst organisierte Versorgung sichergestellt?",
      "SGB XI:37",
    ),
    point(
      "Bindung an die Wahl",
      "Deckt die wirksame Wahl des Leistungsverhältnisses diesen Zeitraum unter Berücksichtigung der sechsmonatigen Bindung?",
    ),
  );
  xi(
    "39",
    "Verhinderungspflege bei Ausfall der Pflegeperson",
    "Sind die Aufwendungen für eine notwendige Ersatzpflege nach der für 2026 geltenden Regelung erstattungsfähig?",
    "Die nachgewiesenen Aufwendungen für Ersatzpflege können innerhalb der bestätigten Zeit- und Betragsgrenzen erstattet werden.",
    grade2(),
    home(),
    point(
      "Pflegeperson fällt aus",
      "Ist die Person, die üblicherweise häuslich pflegt, wegen Urlaub, Krankheit oder aus einem anderen Grund vorübergehend verhindert?",
    ),
    point(
      "Notwendige Ersatzpflege",
      "Wurde die erforderliche Vertretung tatsächlich durchgeführt und sind ihre Kosten nachgewiesen?",
    ),
    choose(
      "Wer hat die Ersatzpflege übernommen?",
      "Welcher Aufwendungsrahmen gilt?",
      branch(
        "Keine nahe oder im Haushalt lebende Ersatzperson",
        point(
          "Persönliche Beziehung",
          "Ist die Ersatzperson weder bis zum zweiten Grad verwandt oder verschwägert noch mit der pflegebedürftigen Person in häuslicher Gemeinschaft?",
        ),
      ),
      branch(
        "Nahe oder im Haushalt lebende Ersatzperson",
        point(
          "Vergütungsrahmen",
          "Ist bei erwerbsmäßiger Ersatzpflege der Jahresbetrag eingehalten, sonst regelmäßig der Pflegegeldbetrag für bis zu zwei Monate zuzüglich nachgewiesener notwendiger Aufwendungen innerhalb des Jahresbetrags?",
          "SGB XI:37",
        ),
      ),
    ),
    point(
      "Erstattungsantrag und Zeit",
      "Ist der Antrag mit Kostennachweis bis Ende des auf die Ersatzpflege folgenden Kalenderjahrs gestellt und sind Umfang und Zeitgrenze von grundsätzlich acht Wochen im Kalenderjahr eingehalten?",
    ),
    point(
      "Gemeinsames Budget",
      "Besteht für diese Ausgaben noch ein Rest des gemeinsamen Jahresbetrags?",
      "SGB XI:42a",
    ),
  );
  xi(
    "42",
    "Kurzzeitpflege bei einer Versorgungslücke",
    "Kommt vorübergehende vollstationäre Kurzzeitpflege nach § 42 SGB XI in Betracht?",
    "Die pflegebedingten Aufwendungen der bestätigten Kurzzeitpflege sind bis zur verbleibenden gesetzlichen Grenze übernahmefähig.",
    application(),
    grade2(),
    any(
      "Vorübergehender Bedarf",
      "Warum ist vorübergehend eine stationäre Versorgung nötig?",
      point(
        "Nach stationärer Behandlung",
        "Muss nach einer stationären Behandlung eine begrenzte Übergangszeit überbrückt werden?",
      ),
      point(
        "Krise oder sonstige Unterbrechung",
        "Besteht eine andere vorübergehende Versorgungslücke in der häuslichen Pflege?",
      ),
    ),
    point(
      "Häusliche und teilstationäre Versorgung reichen nicht",
      "Kann die häusliche Pflege zeitweise nicht ausreichend erbracht werden und reicht auch teilstationäre Pflege nicht aus?",
    ),
    point(
      "Geeignete Einrichtung",
      "Ist die Einrichtung zur Kurzzeitpflege zugelassen oder greift im konkreten Einzelfall die Ausnahme für andere geeignete Einrichtungen nach Absatz 3?",
    ),
    point(
      "Zeit und Restbetrag",
      "Liegt die beanspruchte Leistung innerhalb der acht Wochen im Kalenderjahr und des verbleibenden gemeinsamen Jahresbetrags?",
      "SGB XI:42a",
    ),
  );
  xi(
    "42a",
    "Gemeinsamen Jahresbetrag prüfen",
    "Bleibt für die beantragte Ersatz- oder Kurzzeitpflege im Kalenderjahr ein Rest des gemeinsamen Jahresbetrags?",
    "Die bestätigten Aufwendungen sind in Höhe des verfügbaren Rests des gemeinsamen Jahresbetrags gedeckt.",
    point(
      "Zeitraum seit Einführung",
      "Geht es um Leistungen nach dem 30. Juni 2025 im geprüften Kalenderjahr? Im Einführungsjahr sind bereits anzurechnende Leistungen des ersten Halbjahrs einzubeziehen.",
    ),
    grade2(),
    any(
      "Qualifizierte Leistung",
      "Welche Leistung erfüllt für sich die gesetzlichen Voraussetzungen?",
      point(
        "Verhinderungspflege",
        "Sind die Voraussetzungen der notwendigen Ersatzpflege erfüllt?",
        "SGB XI:39",
      ),
      point(
        "Kurzzeitpflege",
        "Sind die Voraussetzungen der vorübergehenden stationären Pflege erfüllt?",
        "SGB XI:42",
      ),
    ),
    point(
      "Verfügbares Guthaben",
      "Bleibt nach Abzug aller in diesem Kalenderjahr für beide Leistungsarten bereits verbrauchten Beträge ein positiver Rest von den insgesamt 3.539 Euro? Ist der hier geltend gemachte Teil innerhalb dieses Rests?",
    ),
  );
  xi(
    "40",
    "Pflegehilfsmittel",
    "Besteht ein Anspruch auf Versorgung mit dem beantragten Pflegehilfsmittel?",
    "Das Pflegehilfsmittel ist im notwendigen Umfang der Pflegeversicherung zugeordnet. Bei technischen Mitteln kommt vorrangig eine leihweise Überlassung in Betracht.",
    application(),
    point(
      "Pflegebedürftigkeit",
      "Ist Pflegebedürftigkeit festgestellt und wird das Mittel für die Versorgung der pflegebedürftigen Person benötigt?",
      "SGB XI:14",
    ),
    any(
      "Pflegezweck",
      "Welchen Zweck erfüllt das konkrete Hilfsmittel?",
      point(
        "Pflege erleichtern",
        "Erleichtert das Mittel die notwendige Pflege, etwa beim Lagern?",
      ),
      point(
        "Beschwerden lindern",
        "Lindert es konkrete Beschwerden der pflegebedürftigen Person?",
      ),
      point(
        "Selbständigkeit",
        "Ermöglicht es eine selbständigere Lebensführung?",
      ),
    ),
    point(
      "Zuständigkeit und Notwendigkeit",
      "Ist die beantragte Ausstattung für diesen Zweck notwendig und weder von der Krankenversicherung oder einem anderen Träger noch als reguläre Ausstattung der Einrichtung zu stellen?",
      "SGB V:33",
    ),
  );
  xi(
    "43",
    "Vollstationäre Pflege",
    "Welche Leistung kommt für die auf Dauer gewählte vollstationäre Pflege in Betracht?",
    "Die bestätigte stationäre Leistungsstufe ist auf die berücksichtigungsfähigen Aufwendungen anzuwenden. Ein verbleibender Eigenanteil ist gesondert zu prüfen.",
    application(),
    point(
      "Stationäre Versorgung",
      "Lebt die pflegebedürftige Person zur vollstationären Pflege in einer hierfür zugelassenen Pflegeeinrichtung?",
      "SGB XI:72",
    ),
    choose(
      "Pflegegrad und Leistungsart",
      "Welcher festgestellte Pflegegrad liegt vor?",
      branch("Pflegegrad 2 bis 5 · pauschaler Leistungsbetrag", grade2()),
      branch(
        "Pflegegrad 1 · monatlicher Zuschuss",
        point(
          "Pflegegrad 1",
          "Ist Pflegegrad 1 für den maßgeblichen Monat nachgewiesen und wurde vollstationäre Pflege gewählt?",
          "SGB XI:15",
        ),
      ),
    ),
  );
  xi(
    "45b",
    "Entlastungsbetrag für Aufwendungen",
    "Kann die pflegebedürftige Person Aufwendungen aus ihrem Entlastungsbetrag erstattet erhalten?",
    "Die belegte Eigenbelastung ist bis zur Höhe des verfügbaren Entlastungsbetrags erstattungsfähig.",
    home(),
    point(
      "Pflegegrad",
      "Ist im Leistungszeitraum mindestens Pflegegrad 1 festgestellt?",
      "SGB XI:15",
    ),
    any(
      "Begünstigte Leistung",
      "Für welche tatsächlich in Anspruch genommene Leistung entstanden die Aufwendungen?",
      point(
        "Tages- oder Nachtpflege",
        "Hängen sie mit Leistungen der Tages- oder Nachtpflege zusammen?",
        "SGB XI:41",
      ),
      point(
        "Kurzzeitpflege",
        "Hängen sie mit Leistungen der Kurzzeitpflege zusammen?",
        "SGB XI:42",
      ),
      point(
        "Ambulanter Pflegedienst",
        "Erbrachte ein Pflegedienst nach § 36 die Leistung und fällt sie bei Pflegegrad 2 bis 5 außerhalb des Bereichs der Selbstversorgung?",
        "SGB XI:36",
      ),
      point(
        "Unterstützung im Alltag",
        "Ist das in Anspruch genommene Angebot nach Landesrecht anerkannt?",
        "SGB XI:45a",
      ),
    ),
    point(
      "Belege und Eigenbelastung",
      "Sind die eigene Belastung und die Art der Leistung für den Erstattungsantrag belegt? Der Entlastungsbetrag entsteht bei erfüllten Voraussetzungen ohne Vorabantrag.",
    ),
    point(
      "Verfügbarer Betrag",
      "Bleibt der verlangte Teil im Guthaben aus bis zu 131 Euro je Monat einschließlich noch nutzbarer Vorjahresreste im folgenden Kalenderhalbjahr?",
    ),
  );
  xi(
    "41",
    "Tages- oder Nachtpflege",
    "Benötigt die pflegebedürftige Person ergänzend teilstationäre Pflege?",
    "Der Anspruch auf teilstationäre Tages- oder Nachtpflege umfasst im geprüften Umfang auch die notwendige Beförderung.",
    application(),
    grade2(),
    any(
      "Bedarf an teilstationärer Pflege",
      "Warum soll die Einrichtung zeitweise übernehmen?",
      point(
        "Häusliche Pflege reicht nicht",
        "Kann die häusliche Pflege im erforderlichen Umfang sonst nicht sichergestellt werden?",
      ),
      point(
        "Ergänzung oder Stärkung",
        "Ist die Tages- oder Nachtpflege zur Ergänzung oder Stärkung der häuslichen Pflege erforderlich?",
      ),
    ),
    point(
      "Einrichtung und Umfang",
      "Erbringt eine zugelassene teilstationäre Einrichtung die beanspruchte Leistung innerhalb des gesetzlichen Leistungsbetrags?",
      "SGB XI:72",
    ),
  );
  xi(
    "43c",
    "Zuschlag zum pflegebedingten Eigenanteil",
    "Welchen Zuschlag kann eine dauerhaft vollstationär gepflegte Person zu ihrem pflegebedingten Eigenanteil beanspruchen?",
    "Die bestätigte Stufe gilt für den zu zahlenden Eigenanteil an den pflegebedingten Aufwendungen. Unterkunft, Verpflegung und Investitionskosten sind gesonderte Kostenpositionen.",
    grade2(),
    point(
      "Leistungen nach § 43",
      "Bezieht die Person vollstationäre Pflegeleistungen nach § 43 und trifft sie ein Eigenanteil an den pflegebedingten Aufwendungen?",
      "SGB XI:43",
    ),
    choose(
      "Bezugsdauer in Monaten",
      "Welche anrechenbare Bezugsdauer ist für den Abrechnungsmonat nachgewiesen? Angebrochene Bezugsmonate zählen mit.",
      outcome(
        "Bis einschließlich 12 Monate",
        "yes",
        "Der Zuschlag beträgt 15 % des pflegebedingten Eigenanteils.",
      ),
      outcome(
        "Mehr als 12 bis einschließlich 24 Monate",
        "yes",
        "Der Zuschlag beträgt 30 % des pflegebedingten Eigenanteils.",
      ),
      outcome(
        "Mehr als 24 bis einschließlich 36 Monate",
        "yes",
        "Der Zuschlag beträgt 50 % des pflegebedingten Eigenanteils.",
      ),
      outcome(
        "Mehr als 36 Monate",
        "yes",
        "Der Zuschlag beträgt 75 % des pflegebedingten Eigenanteils.",
      ),
    ),
  );
  xi(
    "40",
    "Wohnumfeld für häusliche Pflege verbessern",
    "Kommt ein Zuschuss für die Anpassung der Wohnung nach § 40 Abs. 4 SGB XI in Betracht?",
    "Die bestätigten Angaben eröffnen die Prüfung eines subsidiären Zuschusses. Über Förderung und Höhe entscheidet die Pflegekasse nach Maßgabe von § 40 Abs. 4 SGB XI.",
    point(
      "Pflegebedarf und Wohnung",
      "Ist die betroffene Person pflegebedürftig und betrifft die geplante Veränderung ihr individuelles Wohnumfeld?",
      "SGB XI:14",
    ),
    any(
      "Wirkung auf die Versorgung",
      "Welche konkrete Wirkung hätte die Maßnahme?",
      point(
        "Pflege ermöglichen",
        "Könnte die Person durch die Anpassung erstmals zu Hause gepflegt werden?",
      ),
      point(
        "Pflege erleichtern",
        "Würde die Anpassung die häusliche Pflege erheblich erleichtern?",
      ),
      point(
        "Selbständigkeit wiederherstellen",
        "Würde die Anpassung für die Person eine möglichst selbständige Lebensführung wiederherstellen?",
      ),
    ),
    point(
      "Kosten und Nachrang",
      "Sind konkrete Kosten, vorrangige Ansprüche, bisherige Zuschüsse für dieselbe Maßnahme und bei mehreren Berechtigten die gemeinsame Obergrenze geklärt?",
    ),
  );
  add(
    "SGB XII",
    "61",
    "Hilfe zur Pflege bei ungedecktem Bedarf",
    "Muss der Sozialhilfeträger den verbleibenden Pflegebedarf nach dem Siebten Kapitel des SGB XII decken?",
    "Für den bestätigten ungedeckten Pflegebedarf kommt Hilfe zur Pflege in der geprüften Leistungsform und im individuell verbleibenden Umfang in Betracht.",
    point(
      "Leistungsberechtigung",
      "Ist die Person im konkreten Aufenthalts- und Leistungskontext dem SGB XII zugeordnet? Bei Ausländerinnen und Ausländern sind § 23 SGB XII und ggf. das AsylbLG zu beachten.",
      "SGB XII:23",
    ),
    point(
      "Bedarf und Pflegegrad",
      "Erfüllt die Person den Pflegebegriff des § 61a SGB XII und ist der relevante Pflegegrad ermittelt? Eine bindende Feststellung der Pflegekasse ist nach § 62a zu berücksichtigen.",
      "SGB XII:61a",
    ),
    point(
      "Leistungsform",
      "Gehört die benötigte Hilfe zum Katalog für den festgestellten Pflegegrad? Für Pflegegrad 1 gilt der eigene begrenzte Leistungskatalog.",
      "SGB XII:63",
    ),
    point(
      "Ungedeckter Umfang",
      "Bleiben tatsächliche notwendige Kosten nach Koordination mit gleichartigen Leistungen anderer Träger, insbesondere der Pflegeversicherung, ungedeckt?",
      "SGB XII:63b",
    ),
    point(
      "Zumutbare Eigenmittel",
      "Sind die Mittel der betroffenen Person und der gesetzlich einzubeziehenden Angehörigen unter Wahrung der Einkommens- und Vermögensgrenzen unzureichend? Bei Ehe oder Lebenspartnerschaft zählen nicht getrennt lebende Partner, bei unverheirateten Minderjährigen auch die Eltern.",
      "SGB XII:19",
    ),
    point(
      "Bekanntwerden des Bedarfs",
      "Ist dem Träger oder einer nach § 18 gleichgestellten Stelle der aktuelle Hilfebedarf für den geprüften Zeitraum bekannt geworden?",
      "SGB XII:18",
    ),
  );
  add(
    "SGB V",
    "37",
    "Häusliche Krankenpflege",
    "Muss die gesetzliche Krankenkasse für die beantragte häusliche Krankenpflege einstehen?",
    "Die gewählte Form der häuslichen Krankenpflege ist nach den bestätigten Voraussetzungen dem Grunde nach eröffnet. Art, verordneter Umfang und Genehmigung bestimmen die konkrete Versorgung.",
    point(
      "Versicherung und Ort",
      "Ist die Person gesetzlich krankenversichert und soll eine geeignete Kraft die Leistung im Haushalt, bei der Familie oder an einem sonst geeigneten Ort erbringen?",
    ),
    choose(
      "Zweck der Versorgung",
      "Welche gesetzliche Leistungsform wird beansprucht?",
      branch(
        "Krankenhausbehandlung ersetzen oder verkürzen",
        point(
          "Stationäre Behandlung",
          "Wäre Krankenhausbehandlung geboten, ist sie aber nicht ausführbar oder wird sie durch häusliche Krankenpflege vermieden oder verkürzt?",
        ),
        point(
          "Dauer",
          "Liegt der Zeitraum innerhalb von vier Wochen je Krankheitsfall oder ist ein begründeter längerer Ausnahmefall auf der gesetzlich erforderlichen Grundlage bewilligt?",
        ),
      ),
      branch(
        "Ziel der ärztlichen Behandlung sichern",
        point(
          "Behandlungspflege",
          "Ist die konkrete Behandlungspflege zur Sicherung des Ziels der ärztlichen Behandlung erforderlich und besteht für diesen Bedarf kein ausschließender Anspruch auf außerklinische Intensivpflege?",
          "SGB V:37c",
        ),
      ),
      branch(
        "Unterstützung bei schwerer oder akut verschlimmerter Krankheit",
        point(
          "Versorgungslücke",
          "Sind wegen schwerer oder akut verschlimmerter Krankheit Grundpflege und hauswirtschaftliche Versorgung erforderlich?",
        ),
        point(
          "Pflegegrad und Dauer",
          "Liegt kein Pflegegrad 2 bis 5 vor und ist der im Einzelfall zulässige Zeitraum nach Absatz 1a eingehalten?",
          "SGB XI:15",
        ),
      ),
    ),
    point(
      "Hilfe im Haushalt und weitere Ausschlüsse",
      "Kann keine im Haushalt lebende Person die erforderliche Versorgung in diesem Umfang übernehmen, und greift für den geprüften Zeitraum kein besonderer Leistungsausschluss, etwa nach Absatz 3a?",
    ),
  );
  add(
    "PflegeZG",
    "2",
    "Kurzzeitige Arbeitsverhinderung im akuten Pflegefall",
    "Darf die beschäftigte Person der Arbeit zur Organisation oder Sicherstellung der Pflege fernbleiben?",
    "Die beschäftigte Person darf für die erforderliche Zeit, längstens zehn Arbeitstage, fernbleiben. Für eine Zahlung kommen Entgeltfortzahlung aus besonderem Grund oder Pflegeunterstützungsgeld in Betracht.",
    point(
      "Beschäftigte Person",
      "Gehört die betroffene Person zu den Beschäftigten nach § 7 Abs. 1 PflegeZG?",
      "PflegeZG:7",
    ),
    relative(),
    point(
      "Akute Pflegesituation",
      "Ist die Pflegesituation akut aufgetreten und ist die Angehörige oder der Angehörige pflegebedürftig oder voraussichtlich pflegebedürftig im Sinne des Gesetzes?",
      "PflegeZG:7",
    ),
    point(
      "Fernbleiben erforderlich",
      "Muss die Person gerade in dieser Zeit der Arbeit fernbleiben, um Pflege bedarfsgerecht zu organisieren oder die Versorgung sicherzustellen? Betrifft das Begehren höchstens zehn Arbeitstage?",
    ),
  );
  xi(
    "44a",
    "Pflegeunterstützungsgeld für Angehörige",
    "Kann die beschäftigte Person für den Verdienstausfall bei kurzfristiger Arbeitsverhinderung Pflegeunterstützungsgeld verlangen?",
    "Der zuständige Versicherungsträger beziehungsweise das Versicherungsunternehmen des pflegebedürftigen Angehörigen hat den bestätigten Verdienstausfall nach den gesetzlichen Bemessungsregeln auszugleichen.",
    point(
      "Kurzfristige Arbeitsverhinderung",
      "Sind die Voraussetzungen für die Arbeitsverhinderung wegen eines akuten Pflegefalls erfüllt?",
      "PflegeZG:2",
    ),
    point(
      "Verdienstausfall",
      "Entgeht Arbeitsentgelt und besteht für den Zeitraum weder ein Anspruch auf Entgeltfortzahlung noch auf das gesetzlich bezeichnete Kinderkranken- oder Kinderverletztengeld?",
    ),
    point(
      "Antrag und Bescheinigung",
      "Ist der Antrag unverzüglich unter Vorlage einer ärztlichen Bescheinigung oder der Bescheinigung einer Pflegefachperson bei der Pflegeversicherung des Angehörigen gestellt?",
    ),
    point(
      "Tage noch verfügbar",
      "Sind von den bis zu zehn Arbeitstagen im Kalenderjahr für diesen Angehörigen noch Tage übrig, auch unter Einbeziehung weiterer Beschäftigter?",
    ),
  );
  add(
    "PflegeZG",
    "3",
    "Pflegezeit für nahe Angehörige",
    "Kann die beschäftigte Person vom Arbeitgeber eine vollständige oder teilweise Freistellung als Pflegezeit verlangen?",
    "Der gesetzliche Freistellungsanspruch besteht im bestätigten Zeitraum. Die konkrete Verteilung bei Teilfreistellung ist nach § 3 Abs. 4 zu regeln.",
    relative(),
    point(
      "Beschäftigungsverhältnis und Arbeitgebergröße",
      "Ist die Person beschäftigt und hat der Arbeitgeber in der Regel mehr als 15 Beschäftigte?",
    ),
    any(
      "Pflege oder Betreuung",
      "Welches Angehörigenverhältnis wird tatsächlich gelebt?",
      point(
        "Pflege zu Hause",
        "Pflegt die beschäftigte Person die pflegebedürftige Angehörige oder den Angehörigen in häuslicher Umgebung?",
      ),
      point(
        "Betreuung eines Minderjährigen",
        "Betreut sie einen minderjährigen pflegebedürftigen nahen Angehörigen in häuslicher oder außerhäuslicher Umgebung?",
      ),
    ),
    point(
      "Nachweis",
      "Ist die Pflegebedürftigkeit durch die Pflegekasse, den Medizinischen Dienst oder einen entsprechenden privaten Nachweis belegt?",
    ),
    point(
      "Ankündigung in Textform",
      "Sind Dauer, Umfang und bei Teilfreistellung die gewünschte Verteilung rechtzeitig in Textform angekündigt? Regulär gelten zehn Arbeitstage, beim Anschluss an Familienpflegezeit die dafür vorgesehene besondere Frist.",
    ),
    point(
      "Dauer",
      "Bleibt der Antrag innerhalb der Pflegezeit von höchstens sechs Monaten und zusammen mit Familienpflegezeit innerhalb von 24 Monaten je Angehörigem?",
      "PflegeZG:4",
    ),
  );
  add(
    "FPfZG",
    "2",
    "Familienpflegezeit bei Teilzeitarbeit",
    "Kann die beschäftigte Person ihre Arbeitszeit zur Angehörigenpflege im Rahmen der Familienpflegezeit vermindern?",
    "Die gesetzliche Familienpflegezeit ist für den bestätigten Zeitraum eröffnet. Über Verringerung und Verteilung der Arbeitszeit ist nach § 2a eine Vereinbarung zu treffen.",
    relative(),
    point(
      "Beschäftigtenzahl",
      "Ist die Person beschäftigt und hat ihr Arbeitgeber regelmäßig mehr als 25 Beschäftigte, ohne die zur Berufsbildung Beschäftigten mitzuzählen?",
    ),
    any(
      "Versorgung des Angehörigen",
      "Welche Versorgung übernimmt die beschäftigte Person?",
      point(
        "Pflege in häuslicher Umgebung",
        "Pflegt sie den pflegebedürftigen nahen Angehörigen zu Hause?",
      ),
      point(
        "Minderjähriges Familienmitglied",
        "Betreut sie einen minderjährigen pflegebedürftigen nahen Angehörigen zu Hause oder außer Haus?",
      ),
    ),
    point(
      "Mindestarbeitszeit",
      "Bleiben mindestens 15 Wochenstunden, bei unterschiedlicher Verteilung im Durchschnitt eines Zeitraums von bis zu einem Jahr?",
    ),
    point(
      "Gesamtdauer",
      "Bleibt die Gesamtdauer für denselben Angehörigen einschließlich vorangegangener Pflegezeiten bei höchstens 24 Monaten?",
    ),
    point(
      "Ankündigung und Nachweis",
      "Sind die Pflegebedürftigkeit nachgewiesen und Beginn, Dauer, Umfang und Verteilung rechtzeitig in Textform angekündigt? Regulär gelten acht Wochen, beim unmittelbaren Anschluss an Pflegezeit grundsätzlich drei Monate.",
      "FPfZG:2a",
    ),
  );
  add(
    "WBVG",
    "1",
    "Wohn- und Betreuungsvertrag einordnen",
    "Unterliegt die konkrete Vereinbarung dem Wohn- und Betreuungsvertragsgesetz?",
    "Die Vereinbarung ist im bestätigten Umfang nach dem Wohn- und Betreuungsvertragsgesetz zu beurteilen.",
    point(
      "Vertragsparteien",
      "Handeln auf der einen Seite ein volljähriger Verbraucher und auf der anderen Seite ein Unternehmer?",
    ),
    point(
      "Qualifizierte Pflege oder Betreuung",
      "Werden Pflege- oder Betreuungsleistungen zur Bewältigung eines alters-, pflege- oder behinderungsbedingten Hilfebedarfs geschuldet oder vorgehalten? Bloße Vermittlung, Hauswirtschaft oder Hausnotruf allein genügen nicht.",
    ),
    choose(
      "Vertragliche Verknüpfung",
      "Wie hängen Wohnraum und Pflege zusammen?",
      branch(
        "Ein Vertrag",
        point(
          "Gemeinsame Leistungsverpflichtung",
          "Umfasst der Vertrag sowohl Wohnraumüberlassung als auch die qualifizierten Pflege- oder Betreuungsleistungen?",
        ),
      ),
      branch(
        "Mehrere Verträge",
        point(
          "Abhängigkeit",
          "Hängt die Fortsetzung oder der Abschluss des Wohnvertrags rechtlich oder tatsächlich in einer der Formen des § 1 Abs. 2 vom Pflegevertrag ab?",
        ),
        point(
          "Verbundene Anbieter",
          "Ist der Unternehmer derselbe oder sind die verschiedenen Unternehmer rechtlich oder wirtschaftlich miteinander verbunden?",
        ),
      ),
    ),
    point(
      "Einrichtung",
      "Liegt keiner der in § 2 bezeichneten Ausnahmetatbestände vor, etwa für Krankenhaus- oder Rehabilitationsleistungen?",
      "WBVG:2",
    ),
  );
  add(
    "WBVG",
    "9",
    "Entgelterhöhung im Wohn- und Betreuungsvertrag",
    "Kann der Unternehmer nach § 9 WBVG die Zustimmung zur bezeichneten Entgelterhöhung verlangen?",
    "Das Erhöhungsverlangen erfüllt die geprüften Voraussetzungen. Eine Zahlungspflicht in neuer Höhe setzt die erforderliche Vertragsänderung voraus.",
    point(
      "Anwendbarer Vertrag",
      "Fällt das Vertragsverhältnis in den Anwendungsbereich des WBVG?",
      "WBVG:1",
    ),
    point(
      "Geänderte Berechnungsgrundlage",
      "Hat sich die bisherige Berechnungsgrundlage verändert und ist die Begründung der betroffenen Kostenpositionen belegt? Sind bei Investitionsaufwendungen betriebliche Notwendigkeit und fehlende Deckung durch öffentliche Förderung nachgewiesen?",
    ),
    point(
      "Angemessenheit",
      "Sind neues Entgelt und Erhöhung angemessen, soweit nicht die Sonderregel für die nach § 7 Abs. 2 Satz 2 bis 4 bestimmten Entgelte eingreift?",
      "WBVG:7",
    ),
    point(
      "Schriftliches Verlangen",
      "Nennt das Schreiben Beginn, betroffene Positionen und Umlagemaßstab und stellt es bisherige und neue Entgeltbestandteile gegenüber?",
    ),
    point(
      "Überprüfbarkeit und Zeit",
      "Hatte der Verbraucher rechtzeitig Gelegenheit zur Einsicht in die Kalkulationsunterlagen und wird die Zahlung frühestens vier Wochen nach Zugang des hinreichend begründeten Verlangens beansprucht?",
    ),
  );
  add(
    "SGG",
    "84",
    "Widerspruch gegen den Pflegekassenbescheid",
    "Ist gegen den Bescheid der gesetzlichen Pflegekasse form- und fristgerecht Widerspruch erhoben?",
    "Der Widerspruch wahrt nach den bestätigten Angaben Form und Frist. Ob ein höherer Pflegegrad oder eine Leistung zu gewähren ist, bedarf der gesonderten Sachprüfung.",
    point(
      "Anfechtbarer Bescheid",
      "Wendet sich die betroffene Person gegen eine sie belastende Entscheidung der gesetzlichen Pflegekasse, beispielsweise die Ablehnung eines höheren Pflegegrads? Ein Gutachten allein ist keine Entscheidung der Kasse.",
      "SGB XI:18c",
    ),
    point(
      "Statthaftes Vorverfahren",
      "Ist ein Widerspruchsverfahren gegen diesen Verwaltungsakt vorgesehen und greift keine Ausnahme vom Vorverfahren?",
      "SGG:78",
    ),
    point(
      "Form und Eingang",
      "Ging eine als Widerspruch erkennbare Erklärung schriftlich, in zugelassener elektronischer beziehungsweise schriftformersetzender Form oder zur Niederschrift bei einer nach § 84 erfassten Stelle ein?",
    ),
    choose(
      "Fristmaßstab",
      "Nach welcher Regel wurde die Frist gewahrt?",
      branch(
        "Ordnungsgemäße Belehrung",
        point(
          "Regelfrist",
          "Ging der Widerspruch binnen eines Monats ab Bekanntgabe ein, bei Bekanntgabe im Ausland binnen drei Monaten? Sind Bekanntgabe und Fristende im Einzelfall geprüft?",
        ),
      ),
      branch(
        "Fehlende oder fehlerhafte Belehrung",
        point(
          "Sonderregel",
          "Ist der Widerspruch nach der grundsätzlich einjährigen Frist des § 66 Abs. 2 oder einer dort geregelten Ausnahme rechtzeitig?",
          "SGG:66",
        ),
      ),
      branch(
        "Versäumte Frist",
        point(
          "Wiedereinsetzung",
          "Sind die Voraussetzungen der Wiedereinsetzung einschließlich Nachholung der versäumten Handlung erfüllt?",
          "SGG:67",
        ),
      ),
    ),
  );
  add(
    "SGG",
    "51",
    "Sozialrechtsweg bei Pflegepflichtversicherung",
    "Gehört der Streit über die beanspruchte Pflegeversicherungsleistung vor die Sozialgerichte?",
    "Der Rechtsweg zu den Sozialgerichten ist für diesen Leistungsstreit eröffnet. Die Klageart und ein etwa erforderliches Vorverfahren richten sich nach dem Rechtsverhältnis.",
    choose(
      "Leistungsgegner",
      "Gegen wen richtet sich das Begehren?",
      branch(
        "Gesetzliche Pflegekasse",
        point(
          "Soziale Pflegeversicherung",
          "Geht es unmittelbar um eine Leistung der sozialen Pflegeversicherung? Bei einem ablehnenden Bescheid ist das Vorverfahren zu prüfen.",
          "SGG:78",
        ),
      ),
      branch(
        "Privater Pflegepflichtversicherer",
        point(
          "Pflichtvertrag",
          "Betrifft der Streit den privaten Pflegepflichtvertrag nach dem SGB XI und weder eine reine Zusatzpolice noch einen Beihilfebescheid? Für diesen privatrechtlichen Zahlungsanspruch eröffnet § 51 Abs. 2 Satz 2 in Verbindung mit Satz 1 SGG den Sozialrechtsweg. Eine Leistungsklage kommt ohne Widerspruchsverfahren gegen einen Verwaltungsakt in Betracht.",
          "SGB XI:23",
        ),
      ),
    ),
  );
  add(
    "BGB",
    "1814",
    "Betreuung bei Pflegebedarf prüfen",
    "Darf das Betreuungsgericht für die betroffene volljährige Person einen Betreuer für konkrete rechtliche Angelegenheiten bestellen?",
    "Für die bestätigten rechtlichen Angelegenheiten sind die Voraussetzungen einer Betreuerbestellung gegeben. Der Aufgabenkreis ist nach § 1815 BGB festzulegen.",
    point(
      "Rechtlicher Handlungsbedarf",
      "Kann der volljährige Mensch infolge Krankheit oder Behinderung bestimmte rechtliche Angelegenheiten nicht selbst besorgen, etwa gegenüber der Pflegekasse? Bedarf an praktischer Pflege allein genügt nicht.",
    ),
    point(
      "Keine gleich geeignete Vertretung oder Hilfe",
      "Reichen eine wirksame, geeignete Vollmacht und andere Unterstützungsmöglichkeiten für die konkret offenen Angelegenheiten nicht aus?",
      "BGB:1820",
    ),
    point(
      "Freier Wille",
      "Steht der freie Wille der betroffenen Person der Bestellung nicht entgegen?",
    ),
    point(
      "Körperliche Einschränkung",
      "Ist bei ausschließlich körperlich bedingtem Unvermögen der erforderliche eigene Antrag gestellt oder kann die betroffene Person ihren Willen nicht kundtun?",
    ),
  );
  add(
    "BGB",
    "1358",
    "Ehegatte schließt einen eiligen Pflegevertrag",
    "Darf ein Ehegatte den anderen nach § 1358 BGB beim Abschluss eines Vertrags über eine eilige Pflegemaßnahme vertreten?",
    "Für die bestätigte eilige Pflegemaßnahme besteht das zeitlich begrenzte gesetzliche Ehegattenvertretungsrecht.",
    point(
      "Gesundheitssorge",
      "Kann der vertretene Ehegatte wegen Bewusstlosigkeit oder Krankheit seine Angelegenheiten der Gesundheitssorge rechtlich nicht selbst besorgen?",
    ),
    point(
      "Eilige Maßnahme",
      "Betrifft der konkrete Vertrag eine eilige Pflegemaßnahme im Sinne von § 1358 Abs. 1 Nr. 2?",
    ),
    point(
      "Keine entgegenstehende Anordnung",
      "Leben die Ehegatten nicht getrennt, ist keine Ablehnung oder einschlägige Vollmacht bekannt und besteht für diese Angelegenheit keine Betreuung?",
    ),
    point(
      "Dokumentation und Zeitraum",
      "Liegen ärztliche Bestätigung und die erforderlichen Erklärungen vor, bestehen die Voraussetzungen fort und sind seit dem ärztlich festgestellten Zeitpunkt höchstens sechs Monate vergangen?",
    ),
  );
  xi(
    "7a",
    "Pflegeberatung und Versorgungsplan",
    "Hat die betroffene Person Anspruch auf individuelle Pflegeberatung durch ihre Pflegekasse?",
    "Die Person hat Anspruch auf individuelle Pflegeberatung. Dazu gehören die Bedarfsermittlung und ein mit den Beteiligten abzustimmender Versorgungsplan.",
    any(
      "Zugang zur Pflegeberatung",
      "Wie ist die Pflegeversicherung bereits einbezogen?",
      point(
        "Leistungen werden bezogen",
        "Erhält die versicherte Person bereits Leistungen der Pflegeversicherung?",
      ),
      point(
        "Antrag mit Beratungsbedarf",
        "Hat sie einen Antrag auf Leistungen gestellt und ist ein Hilfe- und Beratungsbedarf erkennbar?",
      ),
    ),
    point(
      "Beratungsgegenstand",
      "Geht es um individuelle Hilfestellung bei Auswahl, Abstimmung oder Inanspruchnahme von Sozialleistungen und anderen Hilfen im Zusammenhang mit ihrem Pflege-, Betreuungs- oder Versorgungsbedarf?",
    ),
  );
  add(
    "SGB IX",
    "103",
    "Häusliche Pflege und Eingliederungshilfe zusammenführen",
    "Umfasst die Eingliederungshilfe im konkreten Fall außerhalb einer besonderen Wohnform auch Leistungen der häuslichen Hilfe zur Pflege?",
    "Die geprüfte häusliche Leistung ist nach § 103 Abs. 2 SGB IX in die Eingliederungshilfe einbezogen. Leistungen der Pflegeversicherung sind gesondert zu koordinieren.",
    point(
      "Versorgung außerhalb der benannten Einrichtungen",
      "Erhält die Person Eingliederungshilfe außerhalb der Einrichtungen und Räumlichkeiten nach § 43a in Verbindung mit § 71 Abs. 4 SGB XI?",
      "SGB XI:43a",
    ),
    point(
      "Leistungsart",
      "Ist die benötigte Hilfe eine der in § 103 Abs. 2 genannten Leistungen der häuslichen Hilfe zur Pflege oder eine dort einbezogene vorübergehende teilstationäre Hilfe oder Kurzzeitpflege?",
      "SGB XII:63",
    ),
    point(
      "Leistungsbeginn",
      "Hat die Person bereits vor Erreichen der Altersgrenze für die Regelaltersrente Leistungen der Eingliederungshilfe erhalten?",
    ),
    point(
      "Teilhabeziel",
      "Können die Teilhabeziele nach Maßgabe des Gesamtplans weiter erreicht werden?",
      "SGB IX:121",
    ),
  );
  add(
    "SGB X",
    "25",
    "Akteneinsicht im Widerspruch gegen den Pflegebescheid",
    "Kann die betroffene Person für ihren Widerspruch bei der gesetzlichen Pflegekasse Einsicht in die bezeichneten Unterlagen erhalten?",
    "Die Pflegekasse hat die Einsicht im geprüften Umfang zu gestatten. Bei Gesundheitsdaten kann die gesetzlich vorgesehene Vermittlung des Inhalts in Betracht kommen.",
    point(
      "Beteiligung",
      "Ist die Person Beteiligte des laufenden Widerspruchsverfahrens oder ist ihre Vertretungsmacht nachgewiesen?",
      "SGG:84",
    ),
    point(
      "Verfahrensakte",
      "Handelt es sich um die Akten des Verfahrens, deren Kenntnis zur Geltendmachung oder Verteidigung rechtlicher Interessen erforderlich ist, etwa die Begutachtungsunterlagen?",
      "SGB XI:18b",
    ),
    point(
      "Umfang der Einsicht",
      "Betreffen die verlangten Teile weder ausgenommene Entscheidungsentwürfe und unmittelbare Vorarbeiten noch Informationen, die wegen berechtigter Geheimhaltungsinteressen von Beteiligten oder Dritten zurückzuhalten sind?",
    ),
  );
  add(
    "PflBG",
    "4",
    "Vorbehaltene Aufgaben der Pflegefachperson",
    "Darf der Arbeitgeber der bezeichneten Person diese Aufgabe der beruflichen Pflegeprozessverantwortung übertragen?",
    "Die Durchführung der vorbehaltenen Aufgabe ist nach § 4 PflBG mit dem geprüften Berufsberechtigungsstatus vereinbar.",
    any(
      "Beruflich ausgeübte Vorbehaltsaufgabe",
      "Welche eigenverantwortliche Aufgabe soll die Person übernehmen?",
      point(
        "Pflegebedarf und Planung",
        "Soll sie den individuellen Pflegebedarf erheben und feststellen oder die Pflege planen?",
      ),
      point(
        "Pflegeprozess steuern",
        "Soll sie den Pflegeprozess organisieren, gestalten oder steuern?",
      ),
      point(
        "Pflegequalität beurteilen",
        "Soll sie die Qualität der Pflege analysieren, evaluieren, sichern oder entwickeln?",
      ),
    ),
    point(
      "Wirksame Berufsberechtigung",
      "Hat die Person für diese Aufgabe eine wirksame einschlägige Berufserlaubnis, einschließlich einer rechtlich gleichgestellten bisherigen Berechtigung? Eine ruhende Erlaubnis berechtigt nicht zur Durchführung.",
      "PflBG:1",
    ),
  );
})();
