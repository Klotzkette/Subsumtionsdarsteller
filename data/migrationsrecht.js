// Fachpfade zum Aufenthalts-, Freizügigkeits- und Staatsangehörigkeitsrecht.
// Die amtlichen Einzelnormen mit Fassungsstand sind über den Normkatalog verknüpft.
(() => {
  "use strict";
  const paths = (window.KLICK_PFADE ||= {});
  function entries(law) {
    const catalog = (paths[law] ||= {});
    return (id, title, obersatz, conclusion, ...checks) => {
      const schema = { title, obersatz, conclusion, checks };
      (catalog[id] ||= []).push(schema);
      return schema;
    };
  }
  const a = entries("AufenthG");
  const eu = entries("FreizügG/EU");
  const st = entries("StAG");
  const q = (label, question, ref) =>
    ref ? { label, question, ref } : { label, question };
  const any = (label, question, ...items) => ({ label, question, any: items });
  const choose = (label, question, ...branches) => ({
    label,
    question,
    branches,
  });
  const way = (label, ...checks) => ({ label, checks });
  const all = (label, question, ...items) => ({ label, question, all: items });
  const general = () =>
    q(
      "Allgemeine Erteilungsvoraussetzungen",
      "Sind die für diesen Titel geltenden allgemeinen Voraussetzungen erfüllt, oder ist die einschlägige Ausnahme geprüft und gegebenenfalls zugelassen?",
      "5",
    );
  const bars = () =>
    q(
      "Erteilungs- und Einreisesperren",
      "Steht der Erteilung auch nach Prüfung eines Asylverfahrens, eines Einreise- oder Aufenthaltsverbots und der gesetzlichen Ausnahmen keine Sperre entgegen?",
      "10",
    );
  const familyLife = () =>
    q(
      "Familiäre Gemeinschaft",
      "Soll die familiäre Lebensgemeinschaft in Deutschland hergestellt oder gewahrt werden, und sind Scheinkonstellation und Zwangsehe nach § 27 Abs. 1a ausgeschlossen?",
      "27",
    );
  const familyAdmission = () =>
    q(
      "Nachzug zum konkreten Aufenthaltstitel",
      "Ist der Nachzug zum konkreten Bezugstitel zulässig und ist das Wohnraumerfordernis erfüllt oder gesetzlich entbehrlich? Sind auch die Einschränkungen für humanitäre Titel und mögliche Versagungsgründe nach § 27 Abs. 3 und 3a geklärt?",
      "29",
    );
  const spousesAge = () =>
    any(
      "Alter",
      "Ist die Altersvoraussetzung erfüllt oder ist eine Abweichung im konkreten Fall zugelassen?",
      q(
        "Beide volljährig",
        "Haben beide Ehegatten das 18. Lebensjahr vollendet?",
      ),
      q(
        "Ausnahme vom Mindestalter",
        "Greift bei dieser Nachzugskonstellation eine gesetzliche Ausnahme oder ist die Härtefallabweichung nach § 30 Abs. 2 Satz 1 zugelassen?",
        "30",
      ),
    );
  const spousesLanguage = () =>
    any(
      "Einfache Sprachkenntnisse",
      "Auf welchem Weg ist die Sprachvoraussetzung erfüllt?",
      q(
        "Verständigung auf Deutsch",
        "Kann sich die nachziehende Person auf einfache Art auf Deutsch verständigen?",
      ),
      q(
        "Sprachnachweis entbehrlich",
        "Ist gerade für diese Bezugsperson ein Ausnahmetatbestand einschlägig, etwa Krankheit, Behinderung, qualifizierter Beschäftigungstitel oder unzumutbare Bemühungen vor der Einreise?",
        "30",
      ),
    );

  a(
    "5",
    "Allgemeine Voraussetzungen für einen Aufenthaltstitel",
    "Die allgemeinen Voraussetzungen könnten die Erteilung des gewählten Aufenthaltstitels tragen.",
    "Die geprüften allgemeinen Erteilungsvoraussetzungen stehen dem gewählten Titel nach den Angaben nicht entgegen. Sein besonderer Aufenthaltszweck ist gesondert zu prüfen.",
    q(
      "Anwendungsbereich und Ausnahmen",
      "Sind Titel, Aufenthaltszweck und Erstantrag oder Verlängerung festgelegt, sodass die Abweichungen nach § 5 Abs. 3 und der jeweiligen Spezialnorm bestimmbar sind?",
    ),
    q(
      "Lebensunterhalt",
      "Ist der Lebensunterhalt einschließlich ausreichenden Krankenversicherungsschutzes gesichert, liegt ein anerkannter atypischer Fall vor oder wurde die titelbezogene Ausnahme berücksichtigt?",
      "2",
    ),
    q(
      "Identität und Pass",
      "Sind Identität, gegebenenfalls Staatsangehörigkeit und Passpflicht in dem für diesen Titel verlangten Umfang geklärt oder greift jeweils eine Ausnahme?",
      "3",
    ),
    q(
      "Öffentliche Interessen",
      "Sind Ausweisungsinteresse und bei fehlendem Erteilungsanspruch sonstige Bundesinteressen geprüft, ohne dass sie im konkreten Fall entgegenstehen?",
    ),
    any(
      "Visumverfahren",
      "Welcher Weg trägt § 5 Abs. 2 im konkreten Fall?",
      q(
        "Visum mit richtigen Angaben",
        "Ist die Person mit dem erforderlichen Visum eingereist und hat sie bereits im Visumantrag die für den Titel maßgeblichen Angaben gemacht?",
        "6",
      ),
      q(
        "Beantragung im Inland gestattet",
        "Ist für diese Erteilung keine vorherige Visumeinreise erforderlich oder erlaubt eine besondere Regel die Einholung des Titels im Bundesgebiet?",
        "AufenthV:39",
      ),
      q(
        "Absehen im Einzelfall",
        "Muss von der Visumvoraussetzung abgesehen werden oder wurde eine gesetzlich zulässige Ermessensausnahme ausdrücklich bejaht?",
      ),
    ),
    q(
      "Zwingende Versagung",
      "Steht weder ein von § 5 Abs. 4 erfasstes Ausweisungsinteresse noch eine dort genannte Abschiebungsanordnung entgegen?",
    ),
  );

  a(
    "6",
    "Nationales Visum für einen längeren Aufenthalt",
    "Für den beabsichtigten längeren Aufenthalt könnte ein nationales Visum nach § 6 Abs. 3 zu erteilen sein.",
    "Die Voraussetzungen des beantragten Aufenthaltszwecks tragen nach den Angaben die Prüfung eines nationalen Visums. Maßgeblich bleibt die Rechtsfolge des zugrunde liegenden Titels.",
    q(
      "Längerfristiger Aufenthalt",
      "Soll der Aufenthalt über einen Kurzaufenthalt hinausgehen und ist dafür vor der Einreise ein nationales Visum erforderlich?",
    ),
    q(
      "Zweck und Belege",
      "Ist der konkrete Zweck mit Belegen angegeben, etwa Familiennachzug, Beschäftigung, Ausbildung oder Studium?",
    ),
    q(
      "Materielle Titelprüfung",
      "Sind die für den entsprechenden inländischen Titel geltenden Voraussetzungen und etwaige Ermessensentscheidungen geprüft?",
      "5",
    ),
    q(
      "Visumverfahren",
      "Liegt ein Antrag bei der zuständigen Stelle vor und wurden erforderliche Zustimmungen eingeholt oder greift eine Ausnahme?",
      "AufenthV:31",
    ),
  );

  a(
    "8",
    "Aufenthaltserlaubnis verlängern",
    "Die bestehende Aufenthaltserlaubnis könnte für ihren bisherigen Zweck verlängert werden.",
    "Die geprüften Verlängerungsvoraussetzungen sind erfüllt. Anspruch, Sollentscheidung oder Ermessen sowie Dauer richten sich nach der einschlägigen Zwecknorm und § 8.",
    q(
      "Bestehender Titel und Antrag",
      "Ist der bisherige Aufenthaltszweck bestimmt und wird die Verlängerung dieses Titels beantragt?",
      "81",
    ),
    q(
      "Fortbestehender Zweck",
      "Sind die materiellen Voraussetzungen des bisherigen Zwecks weiterhin erfüllt oder greift eine besondere Fortsetzungsregel?",
    ),
    general(),
    q(
      "Kein entgegenstehender Verlängerungsausschluss",
      "Fehlt ein wirksamer Verlängerungsausschluss nach Abs. 2 oder ist ein atypischer Fall geprüft, in dem dennoch verlängert werden darf?",
    ),
    q(
      "Integrationskurs",
      "Sind eine etwaige Teilnahmepflicht, Erfüllung oder Verletzung, Ausnahmen und die gesetzliche Folge für Entscheidung und Befristung geprüft? Für § 25 Abs. 1 bis 3 gilt Abs. 4.",
      "44a",
    ),
  );

  a(
    "81",
    "Fortgeltung des bisherigen Aufenthaltstitels",
    "Der bisherige Aufenthaltstitel könnte nach § 81 Abs. 4 bis zur Behördenentscheidung fortgelten.",
    "Der bisherige Titel gilt ab seinem Ablauf bis zur Behördenentscheidung als fortbestehend. Die Wirkung der Antragstellung ist nach Abs. 5 zu bescheinigen.",
    q(
      "Vorheriger Titel",
      "Besaß die Person einen Aufenthaltstitel, der kein Visum nach § 6 Abs. 1 war?",
      "6",
    ),
    q(
      "Verlängerung oder neuer Titel",
      "Hat die Person die Verlängerung oder die Erteilung eines anderen Aufenthaltstitels beantragt?",
    ),
    any(
      "Zeitpunkt der Antragstellung",
      "War der Antrag rechtzeitig oder hat die Behörde ausdrücklich eine Fortgeltung angeordnet?",
      q(
        "Vor Ablauf beantragt",
        "Ging der Antrag vor Ablauf des bisherigen Titels ein?",
      ),
      q(
        "Anordnung wegen unbilliger Härte",
        "Hat die Behörde bei verspätetem Antrag die Fortgeltungswirkung zur Vermeidung einer unbilligen Härte angeordnet?",
      ),
    ),
    q(
      "Zwischenzeit",
      "Ist der alte Titel zeitlich abgelaufen und hat die Behörde über den Antrag noch nicht entschieden?",
    ),
  );
  a(
    "81",
    "Erstantrag aus rechtmäßigem titelfreiem Aufenthalt",
    "Der Aufenthalt könnte zwischen Antrag und Entscheidung nach § 81 Abs. 3 Satz 1 als erlaubt gelten.",
    "Bis zur Entscheidung der Ausländerbehörde gilt der Aufenthalt als erlaubt. Eine Erlaubnis zur Erwerbstätigkeit bedarf einer eigenen Grundlage.",
    q(
      "Kein Aufenthaltstitel",
      "Hält sich die Person ohne einen Aufenthaltstitel im Bundesgebiet auf?",
    ),
    q(
      "Rechtmäßiger Aufenthalt bei Antragstellung",
      "War ihr titelfreier Aufenthalt noch rechtmäßig, als sie den Aufenthaltstitel beantragt hat? Bei versäumter Frist ist die gesonderte Folge aus Satz 2 zu prüfen.",
    ),
    q(
      "Entscheidung steht aus",
      "Ist der Antrag bei der Ausländerbehörde noch unbeschieden?",
    ),
  );

  a(
    "28",
    "Familiennachzug zu Deutschen",
    "Zum Zusammenleben mit einem Deutschen könnte eine Aufenthaltserlaubnis nach § 28 Abs. 1 Satz 1 zu erteilen sein.",
    "Die Angaben tragen den geprüften Nachzugstatbestand nach § 28 Abs. 1 Satz 1. Die besondere Regel zum Lebensunterhalt ist für die gewählte Beziehung berücksichtigt.",
    q(
      "Deutsche Bezugsperson",
      "Ist die Bezugsperson deutsch und hat sie ihren gewöhnlichen Aufenthalt im Bundesgebiet? Bei einer Rückkehr nach nachhaltiger Freizügigkeit ist das Unionsrecht ebenfalls zu prüfen.",
      "FreizügG/EU:1",
    ),
    familyLife(),
    choose(
      "Familienbeziehung",
      "Wer zieht zu der deutschen Bezugsperson?",
      way(
        "Ehegatte",
        q(
          "Wirksame Ehe",
          "Besteht eine rechtlich wirksame Ehe zwischen der nachziehenden Person und dem Deutschen?",
        ),
        spousesAge(),
        spousesLanguage(),
        q(
          "Lebensunterhalt beim Ehegattennachzug",
          "Ist der Lebensunterhalt gesichert oder greift das regelmäßige Absehen nach § 28 Abs. 1 Satz 3? Sind atypische Umstände im Einzelfall gewürdigt?",
        ),
      ),
      way(
        "Minderjähriges Kind",
        q(
          "Kindschaft",
          "Ist die nachziehende Person rechtlich Kind des Deutschen?",
          "BGB:1592",
        ),
        q(
          "Alter und Familienstand",
          "Ist das Kind im maßgeblichen Zeitpunkt minderjährig und ledig? Die Lebensunterhaltssicherung ist für diesen Nachzug entbehrlich.",
        ),
      ),
      way(
        "Sorgeberechtigter Elternteil",
        q("Deutsches Kind", "Ist das deutsche Kind minderjährig und ledig?"),
        q(
          "Personensorge",
          "Ist die ausländische Person rechtlich Elternteil und zieht sie zur tatsächlichen Ausübung ihrer Personensorge nach? Die Lebensunterhaltssicherung ist hierfür entbehrlich.",
          "BGB:1626",
        ),
      ),
    ),
    q(
      "Weitere Voraussetzungen",
      "Sind die übrigen allgemeinen und familienbezogenen Erteilungsvoraussetzungen einschließlich Visumverfahren, möglicher Abweichungen und Ausschlussgründe geprüft und erfüllt?",
      "5",
    ),
    bars(),
  );

  a(
    "30",
    "Ehegattennachzug zu ausländischen Personen",
    "Der Ehegatte könnte eine Aufenthaltserlaubnis nach § 30 Abs. 1 beanspruchen.",
    "Nach den Angaben trägt der geprüfte Ehegattennachzug die Erteilung im festgestellten Umfang. Eine gewählte Ermessensausnahme setzt die eigene behördliche Entscheidung voraus.",
    q(
      "Ehe",
      "Besteht eine wirksame Ehe mit der ausländischen Bezugsperson und steht ein weiterer bereits im Bundesgebiet mit ihr zusammenlebender Ehegatte nach Abs. 4 nicht entgegen?",
    ),
    familyLife(),
    q(
      "Aufenthaltsstatus der Bezugsperson",
      "Besitzt die Bezugsperson einen in Abs. 1 Satz 1 Nr. 3 erfassten Titel und erfüllt sie die für diesen Titel verlangten Voraufenthalts-, Ehebestands- oder Prognosemerkmale oder wurde eine zulässige Abweichung nach Abs. 2 gewährt?",
    ),
    spousesAge(),
    spousesLanguage(),
    familyAdmission(),
    general(),
    bars(),
  );

  a(
    "32",
    "Kindernachzug",
    "Ein minderjähriges lediges Kind könnte nach § 32 Abs. 1 bis 3 zu seinen Eltern oder einem sorgeberechtigten Elternteil nachziehen.",
    "Die Angaben tragen den geprüften Kindernachzug. Bei gemeinsamem Sorgerecht und Nachzug zu nur einem Elternteil ist die Erteilung nach Abs. 3 als Sollentscheidung zu beurteilen.",
    q(
      "Alter und Familienstand",
      "Ist das nachziehende Kind im maßgeblichen Zeitpunkt minderjährig und ledig?",
    ),
    familyLife(),
    choose(
      "Personensorge und Bezugstitel",
      "Zu wem soll das Kind ziehen?",
      way(
        "Beide Eltern",
        q(
          "Titel beider Eltern",
          "Besitzen beide Eltern jeweils einen in Abs. 1 genannten Aufenthaltstitel?",
        ),
      ),
      way(
        "Allein sorgeberechtigter Elternteil",
        q(
          "Alleinige Sorge",
          "Ist der aufnehmende Elternteil allein personensorgeberechtigt?",
          "BGB:1626",
        ),
        q(
          "Titel dieses Elternteils",
          "Besitzt dieser Elternteil einen von Abs. 1 erfassten Titel?",
        ),
      ),
      way(
        "Ein Elternteil bei gemeinsamer Sorge",
        q(
          "Titel des aufnehmenden Elternteils",
          "Ist der aufnehmende Elternteil sorgeberechtigt und besitzt er den einschlägigen Titel?",
        ),
        any(
          "Aufenthaltsbestimmung",
          "Wie ist der Zuzug bei geteilter Sorge gedeckt?",
          q(
            "Einverständnis",
            "Hat der andere Elternteil sein Einverständnis mit dem Aufenthalt des Kindes in Deutschland erklärt?",
          ),
          q(
            "Verbindliche Entscheidung",
            "Liegt eine entsprechende rechtsverbindliche Entscheidung der zuständigen Stelle vor?",
          ),
        ),
      ),
    ),
    any(
      "Zuzug ab 16 Jahren",
      "Welche Regel gilt für die zusätzliche Integrationsvoraussetzung?",
      q(
        "Zusatzanforderung entfällt",
        "Ist das Kind unter 16, verlegt es seinen Lebensmittelpunkt zusammen mit den Eltern oder dem allein Sorgeberechtigten, oder greift eine der Ausnahmen des Abs. 2 Satz 2?",
      ),
      q(
        "Deutsch oder Integrationsprognose",
        "Beherrscht das getrennt nachziehende Kind Deutsch oder erscheint seine Einfügung wegen seines bisherigen Bildungswegs und seiner Lebensverhältnisse gewährleistet?",
      ),
    ),
    familyAdmission(),
    general(),
    bars(),
  );

  a(
    "31",
    "Eigenständiges Aufenthaltsrecht nach Trennung",
    "Nach dem Ende der ehelichen Lebensgemeinschaft könnte die Aufenthaltserlaubnis des Ehegatten zunächst für ein Jahr eigenständig verlängert werden.",
    "Die geprüften Voraussetzungen für die einjährige eigenständige Verlängerung liegen vor. Ein späterer Daueraufenthalt hat eigene Voraussetzungen.",
    q(
      "Bisheriger Ehegattentitel",
      "Besitzt die nachziehende Person eine Aufenthaltserlaubnis zum Ehegattennachzug und ist die eheliche Lebensgemeinschaft beendet?",
    ),
    q(
      "Status der Bezugsperson",
      "Sind der bis dahin erforderliche Status der ausländischen Bezugsperson oder beim Nachzug zu Deutschen deren gewöhnlicher Aufenthalt nach § 28 Abs. 3 belegt?",
      "28",
    ),
    any(
      "Eigenständiger Fortsetzungsgrund",
      "Welche Voraussetzung ist erfüllt?",
      q(
        "Drei Jahre Gemeinschaft",
        "Bestand die eheliche Lebensgemeinschaft mindestens drei Jahre rechtmäßig im Bundesgebiet?",
      ),
      q(
        "Blaue Karte EU",
        "War die Bezugsperson Inhaber einer Blauen Karte EU und bestand die Gemeinschaft zuvor mindestens ein Jahr in einem anderen Mitgliedstaat und anschließend mindestens zwei Jahre rechtmäßig in Deutschland?",
      ),
      q(
        "Tod",
        "Starb die Bezugsperson während der ehelichen Lebensgemeinschaft im Bundesgebiet?",
      ),
      q(
        "Besondere Härte",
        "Ist das Absehen von der Mindestdauer erforderlich, etwa wegen häuslicher Gewalt, erheblicher Rückkehrfolgen oder des Wohls eines im Haushalt lebenden Kindes?",
      ),
    ),
    q(
      "Keine Sperre",
      "Sind gesetzliche Verlängerungsausschlüsse und eine mögliche Missbrauchsversagung nach Abs. 2 geprüft, ohne dass sie die Verlängerung hindern?",
    ),
    q(
      "Antrag und übrige Voraussetzungen",
      "Sind die weiteren Verlängerungsvoraussetzungen einschließlich der besonderen Regel zum Sozialleistungsbezug nach Abs. 4 erfüllt?",
      "8",
    ),
  );

  a(
    "36",
    "Familiennachzug bei außergewöhnlicher Härte",
    "Ein sonstiger Familienangehöriger könnte nach § 36 Abs. 2 im Ermessensweg zum Familiennachzug zugelassen werden.",
    "Der Tatbestand für eine Ermessensentscheidung ist nach den Angaben eröffnet. Die Behörde hat insbesondere die tatsächliche familiäre Abhängigkeit und die Alternativen zur Hilfe in Deutschland zu würdigen.",
    q(
      "Sonstiger Familienangehöriger",
      "Ist die Person Familienangehöriger und fällt der konkrete Nachzug unter Abs. 2? Bei deutscher Bezugsperson ist § 28 Abs. 4 einzubeziehen.",
      "28",
    ),
    q(
      "Individuelle Notlage",
      "Ist eine außergewöhnliche, gerade familiär bedingte Härte konkret belegt, etwa eine besondere Abhängigkeit von persönlicher Betreuung? Ein bestimmter Pflegegrad ist dafür keine feste Voraussetzung.",
    ),
    q(
      "Notwendigkeit des Nachzugs",
      "Ist gerade der Nachzug zur Vermeidung dieser Härte erforderlich, nachdem mögliche Betreuung, Pflege und Unterstützung am bisherigen Aufenthaltsort geprüft wurden?",
    ),
    familyLife(),
    q(
      "Weitere Anforderungen",
      "Sind die für diese Familienkonstellation geltenden Anforderungen aus §§ 27 und 29 einschließlich Wohnraum und möglicher Abweichungen erfüllt?",
      "29",
    ),
    general(),
    bars(),
  );
  a(
    "36",
    "Elternnachzug zu Fachkräften",
    "Eltern oder Schwiegereltern einer Fachkraft könnten nach § 36 Abs. 3 eine Aufenthaltserlaubnis erhalten.",
    "Der Tatbestand des § 36 Abs. 3 eröffnet eine Ermessensentscheidung über den Elternnachzug.",
    q(
      "Qualifizierter Aufenthaltstitel",
      "Wurde der Bezugsperson am oder nach dem 1. März 2024 erstmals ein in § 36 Abs. 3 Satz 1 erfasster Titel erteilt?",
    ),
    any(
      "Verwandtschaft",
      "Zu welcher Person besteht die Elternbeziehung?",
      q(
        "Eltern der Fachkraft",
        "Ist die nachziehende Person rechtlich Elternteil der Fachkraft?",
      ),
      q(
        "Eltern des Ehegatten",
        "Ist sie Elternteil des Ehegatten der Fachkraft und hält sich dieser Ehegatte dauerhaft im Bundesgebiet auf?",
      ),
    ),
    q(
      "Gesicherter Lebensunterhalt",
      "Ist der Lebensunterhalt einschließlich ausreichenden Krankenversicherungsschutzes gesichert? Diese Voraussetzung verlangt § 36 Abs. 3 Satz 2 ausdrücklich.",
      "2",
    ),
    familyLife(),
    familyAdmission(),
    general(),
    bars(),
  );

  const job = () =>
    q(
      "Konkretes Arbeitsplatzangebot",
      "Hat ein Arbeitgeber eine konkrete Beschäftigung im Bundesgebiet angeboten?",
      "18",
    );
  const consent = () =>
    any(
      "Zustimmung zur Beschäftigung",
      "Auf welcher Grundlage ist die Beschäftigung zugelassen?",
      q(
        "Zustimmung erteilt",
        "Hat die Bundesagentur für Arbeit der konkreten Beschäftigung zugestimmt?",
        "39",
      ),
      q(
        "Zustimmungsfrei",
        "Sieht Gesetz, Beschäftigungsverordnung oder zwischenstaatliche Vereinbarung Zustimmungsfreiheit vor und steht kein im Einzelfall herangezogener Versagungsgrund entgegen?",
        "40",
      ),
    );
  const license = () =>
    any(
      "Berufszugang",
      "Kann die angebotene Tätigkeit berufsrechtlich ausgeübt werden?",
      q(
        "Kein reglementierter Beruf",
        "Ist für die konkrete berufliche Tätigkeit keine Berufsausübungserlaubnis erforderlich?",
      ),
      q(
        "Erlaubnis erteilt oder zugesagt",
        "Ist die erforderliche Berufsausübungserlaubnis erteilt oder zugesagt, beispielsweise für die Pflegefachperson nach dem Pflegeberufegesetz? Bei der Blauen Karte gilt die gesetzliche Erfüllungsfiktion für Inhaber eines Titels nach § 18b bei gleicher Berufsausübungserlaubnis.",
        "PflBG:2",
      ),
    );
  const pay45 = () =>
    any(
      "Ersterteilung nach Vollendung des 45. Lebensjahres",
      "Wie ist die Vorgabe aus § 18 Abs. 2 Satz 1 Nr. 5 erfüllt?",
      q(
        "Altersregel greift nicht",
        "Liegt keine erstmalige Erteilung eines Titels nach § 18a oder § 18b nach Vollendung des 45. Lebensjahres vor?",
      ),
      q(
        "Mindestgehalt",
        "Beträgt das Gehalt mindestens 55 Prozent der jährlichen Beitragsbemessungsgrenze der allgemeinen Rentenversicherung des maßgeblichen Jahres?",
      ),
      q(
        "Altersversorgung",
        "Ist eine angemessene Altersversorgung nachgewiesen?",
      ),
      q(
        "Behördliche Ausnahme",
        "Wurde von der Anforderung im öffentlichen, insbesondere regionalen, wirtschaftlichen oder arbeitsmarktpolitischen Interesse wirksam abgesehen?",
      ),
    );
  const academic = () =>
    any(
      "Akademischer Abschluss",
      "Welche Qualifikation liegt vor?",
      q(
        "Deutscher Hochschulabschluss",
        "Ist ein deutscher Hochschulabschluss belegt?",
      ),
      q(
        "Ausländischer Hochschulabschluss",
        "Ist der ausländische Hochschulabschluss anerkannt oder einem deutschen Hochschulabschluss vergleichbar?",
        "18",
      ),
    );
  const employment = () => [
    job(),
    q(
      "Qualifizierte Beschäftigung",
      "Erfordert die angebotene Tätigkeit Fertigkeiten, Kenntnisse und Fähigkeiten, die in einem Studium oder einer qualifizierten Berufsausbildung erworben werden?",
      "2",
    ),
    consent(),
    license(),
    q(
      "Tatsächliche Beschäftigung",
      "Versichern Arbeitgeber und ausländische Fachkraft, dass die vereinbarte Beschäftigung tatsächlich ausgeübt werden soll?",
      "18",
    ),
    pay45(),
    general(),
    bars(),
  ];

  a(
    "18a",
    "Fachkraft mit Berufsausbildung",
    "Eine Fachkraft mit Berufsausbildung könnte eine Aufenthaltserlaubnis zur Ausübung einer qualifizierten Beschäftigung beanspruchen.",
    "Die Angaben tragen den Beschäftigungstitel nach § 18a. Ist die Beschäftigung ein reglementierter Pflegeberuf, gilt die Prüfung nur für den festgestellten Umfang des Berufszugangs.",
    any(
      "Berufliche Qualifikation",
      "Wie ist die Fachkraftqualifikation nachgewiesen?",
      q(
        "Inländische Ausbildung",
        "Liegt eine abgeschlossene inländische qualifizierte Berufsausbildung vor?",
        "2",
      ),
      q(
        "Gleichwertige ausländische Qualifikation",
        "Ist die Gleichwertigkeit der ausländischen Berufsqualifikation mit einer inländischen qualifizierten Berufsausbildung festgestellt?",
        "18",
      ),
    ),
    ...employment(),
  );
  a(
    "18b",
    "Fachkraft mit akademischer Ausbildung",
    "Eine Fachkraft mit akademischer Ausbildung könnte eine Aufenthaltserlaubnis zur Ausübung einer qualifizierten Beschäftigung beanspruchen.",
    "Die Angaben tragen den Beschäftigungstitel nach § 18b für die konkret angebotene qualifizierte Tätigkeit.",
    academic(),
    ...employment(),
  );
  a(
    "18g",
    "Blaue Karte EU",
    "Für eine qualifikationsangemessene Beschäftigung könnte eine Blaue Karte EU zu erteilen sein.",
    "Die Voraussetzungen der gewählten Zugangsvariante zur Blauen Karte EU sind nach den Angaben erfüllt. Die Gehaltsschwelle bezieht sich auf das Jahr der Prüfung.",
    job(),
    q(
      "Beschäftigungsdauer",
      "Sieht das konkrete Arbeitsplatzangebot eine Beschäftigungsdauer von mindestens sechs Monaten vor?",
    ),
    q(
      "Angemessene Beschäftigung",
      "Entspricht die inländische Tätigkeit dem Qualifikationsniveau der antragstellenden Person?",
    ),
    choose(
      "Zugang zur Blauen Karte",
      "Auf welcher Grundlage soll die Blaue Karte erstmals erteilt werden?",
      way(
        "Hochschul- oder gleichwertiger tertiärer Abschluss",
        any(
          "Abschluss",
          "Welche abgeschlossene Qualifikation ist nachgewiesen?",
          academic(),
          q(
            "Gleichwertiges tertiäres Bildungsprogramm",
            "Erforderte das abgeschlossene, einem Hochschulabschluss gleichwertige Programm mindestens drei Ausbildungsjahre und entspricht die Qualifikation mindestens der gesetzlich genannten Stufe 6?",
          ),
        ),
        any(
          "Gehalt und Zustimmung",
          "Erfüllt die Beschäftigung den allgemeinen oder den abgesenkten Gehaltszugang?",
          q(
            "Allgemeine Grenze",
            "Erreicht das vereinbarte Jahresgehalt mindestens 50 Prozent der jährlichen Beitragsbemessungsgrenze der allgemeinen Rentenversicherung? Dieser Zugang ist zustimmungsfrei.",
          ),
          all(
            "Abgesenkte Grenze",
            "Sind die Voraussetzungen für das abgesenkte Gehalt gemeinsam belegt?",
            any(
              "Begünstigung",
              "Warum gilt die abgesenkte Grenze?",
              q(
                "Engpassberuf",
                "Gehört der ausgeübte Beruf zu einer der ausdrücklich genannten ISCO-08-Gruppen nach Abs. 1 Satz 2 Nr. 1?",
              ),
              q(
                "Neuer Hochschulabschluss",
                "Liegt der Erwerb des einschlägigen Abschlusses bei Beantragung höchstens drei Jahre zurück?",
              ),
            ),
            q(
              "Gehaltsgrenze erreicht",
              "Beträgt das Jahresgehalt mindestens 45,3 Prozent der jährlichen Beitragsbemessungsgrenze der allgemeinen Rentenversicherung?",
            ),
            q(
              "BA-Zustimmung",
              "Hat die Bundesagentur für Arbeit zugestimmt?",
              "39",
            ),
          ),
        ),
      ),
      way(
        "IT-Berufserfahrung nach Abs. 2",
        q(
          "Zugang außerhalb des Abs. 1",
          "Sind die Voraussetzungen des Abs. 1 nicht erfüllt und gehört die angebotene Beschäftigung zur ISCO-Gruppe 133 oder 25?",
        ),
        q(
          "Erfahrungszeiten",
          "Wurden in den letzten sieben Jahren mindestens drei Jahre einschlägige Berufserfahrung in einer dieser Gruppen erworben?",
        ),
        q(
          "Erfahrungsniveau",
          "Sind die erworbenen Kenntnisse und Fähigkeiten dem verlangten tertiären Abschlussniveau vergleichbar und für diese Stelle erforderlich?",
        ),
        q(
          "Gehalt und Zustimmung",
          "Erreicht das Gehalt mindestens 45,3 Prozent der Jahresbeitragsbemessungsgrenze und hat die Bundesagentur für Arbeit zugestimmt?",
          "39",
        ),
      ),
    ),
    license(),
    q(
      "Durchführung und Ablehnungsgründe",
      "Versichern beide Seiten die tatsächliche Ausübung und steht kein Ablehnungsgrund aus § 19f Abs. 1 oder 2 entgegen?",
      "19f",
    ),
    general(),
    bars(),
  );
  a(
    "16a",
    "Betriebliche Berufsausbildung",
    "Für eine betriebliche Berufsausbildung könnte eine Aufenthaltserlaubnis nach § 16a Abs. 1 zu erteilen sein.",
    "Im geprüften Regelfall soll die Aufenthaltserlaubnis zur betrieblichen Berufsausbildung erteilt werden. Eine atypische Entscheidung erfordert eine Einzelfallprüfung.",
    q(
      "Betrieblicher Ausbildungsplatz",
      "Besteht eine konkrete Vereinbarung über eine betriebliche Berufsausbildung im Bundesgebiet?",
    ),
    any(
      "Zustimmung zur betrieblichen Ausbildung",
      "Auf welcher Grundlage ist die konkrete Ausbildung zugelassen?",
      q(
        "BA-Zustimmung",
        "Hat die Bundesagentur für Arbeit der betrieblichen Ausbildung zugestimmt?",
        "39",
      ),
      q(
        "Zustimmungsfreie Ausbildung",
        "Ist nach der Beschäftigungsverordnung oder einer zwischenstaatlichen Vereinbarung diese Ausbildung ohne BA-Zustimmung zulässig?",
      ),
    ),
    any(
      "Ausbildungssprache",
      "Ist der Sprachnachweis nach Abs. 3 geklärt?",
      q(
        "Nachweis erbracht",
        "Sind ausreichende Kenntnisse der für die qualifizierte Ausbildung erforderlichen deutschen Sprache nachgewiesen?",
      ),
      q(
        "Prüfung oder Vorbereitung",
        "Wurden die erforderlichen Sprachkenntnisse durch die Bildungseinrichtung geprüft, sollen sie durch einen vorbereitenden Deutschsprachkurs erworben werden oder greift die Nachweispflicht für qualifizierte Ausbildungen hier nicht?",
      ),
    ),
    general(),
    bars(),
  );
  a(
    "16b",
    "Aufenthalt zum Vollzeitstudium",
    "Für ein Vollzeitstudium könnte eine Aufenthaltserlaubnis nach § 16b Abs. 1 zu erteilen sein.",
    "Die geprüften Voraussetzungen des Studientitels für das Vollzeitstudium liegen nach den Angaben vor.",
    q(
      "Bildungseinrichtung",
      "Handelt es sich um eine staatliche Hochschule, staatlich anerkannte Hochschule oder vergleichbare Bildungseinrichtung?",
    ),
    q(
      "Zulassung",
      "Hat die Bildungseinrichtung zum konkreten Vollzeitstudium zugelassen?",
    ),
    q(
      "Ausbildungssprache",
      "Sind die erforderlichen Sprachkenntnisse nachgewiesen, bei der Zulassung geprüft oder sollen sie durch die studienvorbereitende Maßnahme erworben werden?",
    ),
    q(
      "Ablehnungsgründe",
      "Stehen die für den Studientitel geltenden Ablehnungsgründe nicht entgegen?",
      "19f",
    ),
    general(),
    bars(),
  );

  a(
    "9",
    "Niederlassungserlaubnis",
    "Nach § 9 Abs. 2 könnte eine unbefristete Niederlassungserlaubnis zu erteilen sein.",
    "Die ausgewählten Angaben tragen die allgemeine Niederlassungserlaubnis nach § 9 Abs. 2. Für Fachkräfte, Schutzberechtigte oder deutsche Familienangehörige bestehen weitere Zugänge.",
    q(
      "Fünf Jahre Aufenthaltserlaubnis",
      "Sind fünf Jahre Besitz einer Aufenthaltserlaubnis erreicht, nachdem anrechenbare Zeiten und Unterbrechungen nach Abs. 4 berücksichtigt wurden?",
    ),
    q(
      "Anwendbarkeit der allgemeinen Regelung",
      "Ist § 9 für den tatsächlichen Voraufenthalt und Aufenthaltszweck anwendbar? Besondere Regelungen für Ausbildung, Studium und humanitäre Titel gehen vor.",
      "26",
    ),
    q(
      "Lebensunterhalt",
      "Ist der Lebensunterhalt gesichert oder ist eine gesetzliche Befreiung wegen Krankheit oder Behinderung festgestellt?",
    ),
    q(
      "Altersvorsorge",
      "Sind 60 Monate Rentenbeiträge oder eine vergleichbare Anwartschaft nachgewiesen, einschließlich anrechenbarer Kinderbetreuungs- oder Pflegezeiten, oder greift eine gesetzliche Ausnahme oder Ehegattenregelung?",
    ),
    q(
      "Öffentliche Sicherheit",
      "Stehen bei Würdigung von Schwere des Verstoßes oder Gefahr, Aufenthaltsdauer und persönlichen Bindungen keine Gründe der öffentlichen Sicherheit oder Ordnung entgegen?",
    ),
    q(
      "Erwerbsberechtigungen",
      "Sind die erforderliche Beschäftigungserlaubnis und sonstigen beruflichen Zulassungen vorhanden oder sind die Anforderungen kraft Gesetzes anderweitig erfüllt?",
    ),
    q(
      "Sprache und Grundkenntnisse",
      "Sind ausreichende Deutschkenntnisse und Grundkenntnisse der Rechts- und Gesellschaftsordnung und Lebensverhältnisse belegt oder greifen im Einzelfall die gesetzlichen Erleichterungen?",
    ),
    q(
      "Ausreichender Wohnraum",
      "Steht für die Person und die mit ihr in häuslicher Gemeinschaft lebenden Familienangehörigen ausreichend Wohnraum zur Verfügung?",
      "2",
    ),
    general(),
    bars(),
  );

  a(
    "25",
    "Aufenthalt bei festgestelltem Abschiebungsverbot",
    "Aufgrund eines nationalen Abschiebungsverbots könnte eine Aufenthaltserlaubnis nach § 25 Abs. 3 zu erteilen sein.",
    "Bei einem nationalen Abschiebungsverbot soll unter den geprüften Voraussetzungen eine Aufenthaltserlaubnis erteilt werden. § 5 Abs. 1 und 2 finden nach § 5 Abs. 3 keine Anwendung.",
    q(
      "Zielstaatsbezogenes Verbot",
      "Ist ein Abschiebungsverbot nach § 60 Abs. 5 oder 7 für den konkreten Zielstaat von der zuständigen Stelle festgestellt?",
      "60",
    ),
    q(
      "Ausreise in einen anderen Staat",
      "Fehlt eine andere zugleich mögliche und zumutbare Ausreisemöglichkeit?",
    ),
    q(
      "Erforderliche Mitwirkung",
      "Fehlt ein wiederholter oder gröblicher Verstoß gegen die entsprechenden Mitwirkungspflichten?",
    ),
    q(
      "Ausschlussgründe",
      "Sind schwere Straftaten, Handlungen gegen die Ziele der Vereinten Nationen, Gefahren für Sicherheit oder Allgemeinheit und sonstige zwingende Versagungsgründe geprüft und im Einzelfall ausgeschlossen?",
    ),
  );
  a(
    "25",
    "Aufenthalt bei dauerhaftem Ausreisehindernis",
    "Bei absehbar fortbestehendem Ausreisehindernis kommt eine Aufenthaltserlaubnis nach § 25 Abs. 5 in Betracht.",
    "Der Tatbestand für eine Ermessensentscheidung ist nach den Angaben erfüllt. Bei seit 18 Monaten ausgesetzter Abschiebung soll die Erlaubnis erteilt werden. Die allgemeinen Voraussetzungen und Abweichungen nach § 5 sind mitzuprüfen.",
    q(
      "Vollziehbare Ausreisepflicht",
      "Ist die Person vollziehbar zur Ausreise verpflichtet?",
      "58",
    ),
    q(
      "Ausreise unmöglich",
      "Ist auch eine freiwillige Ausreise aus rechtlichen oder tatsächlichen Gründen unmöglich? Eine allein an der Abschiebung ansetzende Schwierigkeit reicht hierfür nicht aus.",
    ),
    q(
      "Fortdauer",
      "Ist mit dem Wegfall des Ausreisehindernisses in absehbarer Zeit nicht zu rechnen?",
    ),
    q(
      "Kein Verschulden",
      "Ist das Hindernis unverschuldet und hat die Person insbesondere zumutbare Mitwirkungshandlungen erbracht?",
    ),
    general(),
    bars(),
  );
  a(
    "50",
    "Ausreisepflicht",
    "Es könnte eine Ausreisepflicht nach § 50 Abs. 1 entstanden sein.",
    "Die Angaben tragen eine Ausreisepflicht. Ob und wann sie vollziehbar ist und welche Hindernisse entgegenstehen, ist gesondert zu prüfen.",
    q(
      "Titel erforderlich",
      "Benötigt die Person nach dem für sie geltenden Aufenthaltsregime einen Aufenthaltstitel? Freizügigkeits-, Gestattungs- und sonstige Aufenthaltsrechte sind berücksichtigt.",
      "4",
    ),
    q(
      "Erforderlicher Titel fehlt",
      "Fehlt der erforderliche Aufenthaltstitel oder ist er erloschen, ohne dass der Aufenthalt als erlaubt oder der Titel als fortbestehend gilt?",
      "81",
    ),
    q(
      "Assoziationsrecht",
      "Besteht auch kein Aufenthaltsrecht nach dem Assoziationsabkommen EWG/Türkei?",
    ),
  );
  a(
    "53",
    "Ausweisung im Einzelfall",
    "Eine Ausweisung könnte nach § 53 gerechtfertigt sein.",
    "Die bestätigte individuelle Abwägung trägt die materielle Ausweisung nach dem gewählten Maßstab. Für die Durchsetzung der Ausreisepflicht gelten eigene Voraussetzungen.",
    q(
      "Gefährdung",
      "Gefährdet der weitere Aufenthalt nach konkreten Umständen öffentliche Sicherheit oder Ordnung, die freiheitliche demokratische Grundordnung oder sonstige erhebliche Bundesinteressen?",
    ),
    q(
      "Ausweisungsinteresse",
      "Sind die Tatsachen, die ein Ausweisungsinteresse tragen, festgestellt und ist ihr gesetzliches Gewicht eingeordnet?",
      "54",
    ),
    q(
      "Bleibeinteresse",
      "Sind Aufenthaltsdauer, persönliche und wirtschaftliche Bindungen, familiäre Betreuung, Kindeswohl und die weiteren Bleibeinteressen konkret gewürdigt?",
      "55",
    ),
    q(
      "Besonderer Schutzmaßstab",
      "Ist ein erhöhter Schutzmaßstab nach § 53 Abs. 3 ff. entweder nicht einschlägig oder sind seine zusätzlichen Voraussetzungen ausdrücklich bejaht? Ist das Aufenthaltsgesetz überhaupt anwendbar?",
      "FreizügG/EU:6",
    ),
    q(
      "Abwägung",
      "Überwiegt nach Würdigung aller Umstände einschließlich der Folgen für Angehörige das öffentliche Interesse an der Ausreise?",
    ),
  );
  a(
    "58",
    "Voraussetzungen einer Abschiebung",
    "Die Vollstreckung einer bestehenden Ausreisepflicht könnte nach § 58 Abs. 1 in Betracht kommen.",
    "Der geprüfte Grundtatbestand der Abschiebung ist erfüllt. Beim Sonderfall des Abs. 1 Satz 2 soll die Abschiebung schon vor Fristablauf erfolgen. Zielstaat, besondere Verfahrensvorgaben, aktueller Rechtsschutz und Hindernisse sind vor jedem Vollzug erneut zu beachten.",
    q(
      "Ausreisepflicht vollziehbar",
      "Ist die Ausreisepflicht nach Abs. 2 vollziehbar, auch unter Berücksichtigung anhängiger Rechtsbehelfe?",
      "50",
    ),
    q(
      "Ausreisefrist",
      "Wurde zulässigerweise keine Ausreisefrist gewährt, ist die gesetzte Frist abgelaufen oder sind während ihres Laufs die Voraussetzungen des § 58 Abs. 1 Satz 2 eingetreten?",
      "59",
    ),
    any(
      "Gesetzlicher Anlass",
      "Warum ist der zwangsweise Vollzug erforderlich?",
      q(
        "Freiwillige Ausreise ungesichert",
        "Ist die freiwillige Erfüllung der Ausreisepflicht nicht gesichert?",
      ),
      q(
        "Überwachung erforderlich",
        "Ist die Überwachung der Ausreise aus Gründen der öffentlichen Sicherheit oder Ordnung erforderlich?",
      ),
    ),
    q(
      "Vollzugsvoraussetzungen und Schutz",
      "Sind die für diesen Fall nötige Androhung oder Anordnung, Zielstaatsbeschränkungen und besondere Schutzanforderungen einschließlich der Vorkehrungen bei unbegleiteten Minderjährigen eingehalten?",
      "59",
    ),
    q(
      "Keine aktuellen Hindernisse",
      "Stehen zielstaatsbezogene Verbote, inlandsbezogene Hindernisse, Duldung und gerichtliche Anordnungen dem konkreten Vollzug nicht entgegen?",
      "60a",
    ),
  );
  a(
    "60a",
    "Duldung bei unmöglicher Abschiebung",
    "Die Abschiebung könnte nach § 60a Abs. 2 Satz 1 vorübergehend auszusetzen sein.",
    "Die Abschiebung ist für die Dauer des festgestellten Hindernisses auszusetzen. Die Ausreisepflicht bleibt bestehen. Über die Aussetzung ist eine Bescheinigung auszustellen.",
    q(
      "Vollziehbar ausreisepflichtig",
      "Besteht eine vollziehbare Ausreisepflicht?",
      "58",
    ),
    any(
      "Aktuelles Abschiebungshindernis",
      "Was verhindert die Abschiebung im konkreten Zeitpunkt?",
      q(
        "Tatsächliche Unmöglichkeit",
        "Ist die Abschiebung tatsächlich unmöglich, etwa weil derzeit ein erforderliches Reisedokument trotz Prüfung nicht verfügbar ist?",
      ),
      q(
        "Rechtliche Unmöglichkeit",
        "Ist die Abschiebung im Einzelfall rechtlich ausgeschlossen, etwa wegen familiärer Bindungen oder einer konkret festgestellten Reiseunfähigkeit? Bei gesundheitlichen Gründen sind Abs. 2c und 2d zu beachten.",
      ),
    ),
    q(
      "Kein Aufenthaltstitel",
      "Wird keine Aufenthaltserlaubnis erteilt? Ein mögliches längerfristiges Ausreisehindernis ist zusätzlich nach § 25 Abs. 5 zu prüfen.",
      "25",
    ),
  );

  const unionCitizen = () =>
    q(
      "Persönlicher Anwendungsbereich",
      "Ist die Person Staatsangehörige eines anderen EU-Mitgliedstaats oder sind die Vorschriften auf sie als EWR-Staatsangehörige entsprechend anwendbar?",
      "1",
    );
  const noLoss = () =>
    q(
      "Kein wirksamer Verlust",
      "Steht keine wirksame Feststellung des Nichtbestehens oder Verlusts und kein fortbestehendes Einreiseverbot dem geltend gemachten Recht entgegen?",
      "6",
    );
  eu(
    "2",
    "Freizügigkeit für Erwerbstätige",
    "Für eine Unionsbürgerin oder einen Unionsbürger könnte ein Recht auf Einreise und Aufenthalt aus Erwerbstätigkeit oder deren Fortwirkung folgen.",
    "Die ausgewählte Erwerbs- oder Fortwirkungsvariante trägt das unionsrechtliche Aufenthaltsrecht.",
    unionCitizen(),
    choose(
      "Grund der Freizügigkeit",
      "Welcher Sachverhalt liegt vor?",
      way(
        "Arbeitnehmer",
        q(
          "Tatsächliche Tätigkeit",
          "Wird eine tatsächliche und echte Tätigkeit für eine andere Person nach deren Weisung gegen Vergütung ausgeübt oder eine entsprechende Beschäftigung aufgenommen? Eine rein untergeordnete und unwesentliche Tätigkeit genügt nicht.",
        ),
      ),
      way(
        "Betriebliche Berufsausbildung",
        q(
          "Ausbildung im Bundesgebiet",
          "Hält sich die Person zur Berufsausbildung im Bundesgebiet auf oder will sie eine konkrete Ausbildung aufnehmen?",
        ),
      ),
      way(
        "Selbständige Erwerbstätigkeit",
        q(
          "Niederlassung",
          "Ist die Person zur tatsächlichen Ausübung der selbständigen Erwerbstätigkeit im Bundesgebiet berechtigt und nimmt sie diese auf oder übt sie sie aus?",
        ),
      ),
      way(
        "Fortwirkender Status",
        any(
          "Grund des Fortbestands",
          "Warum bleibt das frühere Erwerbstätigenrecht erhalten?",
          q(
            "Krankheit oder Unfall",
            "Ist die Erwerbsminderung infolge Krankheit oder Unfalls nur vorübergehend?",
          ),
          q(
            "Arbeitslosigkeit oder Betriebsaufgabe nach mehr als einem Jahr",
            "Lag mehr als ein Jahr Tätigkeit vor und ist die unfreiwillige Arbeitslosigkeit durch die zuständige Agentur für Arbeit bestätigt oder die Einstellung der Selbständigkeit durch unbeeinflussbare Umstände belegt?",
          ),
          q(
            "Kürzere Beschäftigung",
            "Ist nach weniger als einem Jahr Beschäftigung die unfreiwillige Arbeitslosigkeit von der Agentur für Arbeit bestätigt und läuft die sechsmonatige Fortwirkung noch?",
          ),
          q(
            "Aufnahme einer Berufsausbildung",
            "Besteht ein Zusammenhang mit der früheren Erwerbstätigkeit oder hat die Person ihren Arbeitsplatz unfreiwillig verloren?",
          ),
        ),
      ),
    ),
    noLoss(),
  );
  eu(
    "2",
    "Arbeitsuche in Deutschland",
    "Das Aufenthaltsrecht könnte auf Arbeitsuche nach § 2 Abs. 2 Nr. 1a beruhen.",
    "Die Angaben erfüllen den geprüften Freizügigkeitstatbestand der Arbeitsuche. Ob zugleich ein sozialrechtlicher Leistungsanspruch besteht, ist eine eigene Frage.",
    unionCitizen(),
    q(
      "Arbeitsuche",
      "Hält sich die Person in Deutschland auf, um tatsächlich eine Beschäftigung zu suchen?",
    ),
    any(
      "Dauer und Einstellungsaussicht",
      "Welcher Zeitraum ist belegt?",
      q(
        "Bis sechs Monate",
        "Beträgt der maßgebliche Zeitraum der Arbeitsuche höchstens sechs Monate?",
      ),
      q(
        "Über sechs Monate",
        "Ist für die weitere Dauer nachweisbar, dass die Person weiterhin Arbeit sucht und begründete Aussicht hat, eingestellt zu werden?",
      ),
    ),
    noLoss(),
  );
  eu(
    "3",
    "Freizügigkeit der Familienangehörigen",
    "Ein Familienangehöriger könnte den freizügigkeitsberechtigten Unionsbürger nach § 3 Abs. 1 begleiten oder ihm nachziehen.",
    "Die festgestellten Voraussetzungen tragen das abgeleitete Aufenthaltsrecht. Für drittstaatsangehörige Familienangehörige dient die Aufenthaltskarte dem Nachweis.",
    q(
      "Freizügigkeitsberechtigte Bezugsperson",
      "Ist die Bezugsperson nach § 2 Abs. 2 Nr. 1 bis 5 freizügigkeitsberechtigt oder ist die Regelung im konkreten grenzüberschreitenden Rückkehrfall entsprechend anwendbar?",
      "2",
    ),
    any(
      "Familienangehöriger",
      "Welche gesetzlich erfasste Beziehung liegt vor?",
      q(
        "Ehe oder eingetragene Lebenspartnerschaft",
        "Ist die Person Ehegatte oder Lebenspartner im Sinne des Gesetzes?",
        "1",
      ),
      q(
        "Absteigende Linie",
        "Ist sie Verwandte in gerader absteigender Linie der Bezugsperson oder ihres Ehe- oder Lebenspartners und noch nicht 21 Jahre alt oder wird ihr Unterhalt gewährt?",
        "1",
      ),
      q(
        "Aufsteigende Linie",
        "Ist sie Verwandte in gerader aufsteigender Linie der Bezugsperson oder ihres Ehe- oder Lebenspartners und wird ihr Unterhalt gewährt?",
        "1",
      ),
    ),
    q(
      "Begleitung oder Nachzug",
      "Begleitet die Person den Unionsbürger nach Deutschland oder zieht sie zu ihm nach?",
    ),
    q(
      "Sonderfall Nichterwerbstätige oder Studium",
      "Greift § 4 nicht ein oder sind ausreichende Existenzmittel und Krankenversicherung vorhanden und gehört die nachziehende Person beim Studium zum engeren Kreis des § 4 Satz 2?",
      "4",
    ),
    noLoss(),
  );
  eu(
    "4",
    "Freizügigkeit ohne Erwerbstätigkeit",
    "Ein nicht erwerbstätiger Unionsbürger könnte nach § 2 Abs. 2 Nr. 5 in Verbindung mit § 4 aufenthaltsberechtigt sein.",
    "Krankenversicherungsschutz und Existenzmittel tragen nach den Angaben den geprüften Freizügigkeitstatbestand.",
    unionCitizen(),
    q(
      "Lebenssituation",
      "Hält sich die Bezugsperson als nicht erwerbstätiger Unionsbürger im Bundesgebiet auf?",
    ),
    q(
      "Krankenversicherungsschutz",
      "Ist ein ausreichender Krankenversicherungsschutz vorhanden?",
    ),
    q(
      "Existenzmittel",
      "Sind die verfügbaren Existenzmittel unter Berücksichtigung der persönlichen und familiären Verhältnisse ausreichend?",
    ),
    noLoss(),
  );
  eu(
    "4a",
    "Daueraufenthaltsrecht",
    "Nach fünf Jahren könnte ein Daueraufenthaltsrecht gemäß § 4a Abs. 1 erworben worden sein.",
    "Der allgemeine Fünfjahreserwerb trägt das Daueraufenthaltsrecht unabhängig vom weiteren Vorliegen der Voraussetzungen des § 2 Abs. 2.",
    choose(
      "Berechtigte Person",
      "Für wen wird das Daueraufenthaltsrecht geprüft?",
      way(
        "Unionsbürger oder EWR-Staatsangehöriger",
        unionCitizen(),
        q(
          "Rechtmäßiger Aufenthalt",
          "War der Aufenthalt während des Erwerbszeitraums unionsrechtlich rechtmäßig, etwa als Arbeitnehmer oder bei nachgewiesenem Krankenversicherungsschutz und ausreichenden Existenzmitteln?",
          "2",
        ),
      ),
      way(
        "Drittstaatsangehöriger Angehöriger",
        q(
          "Gemeinsamer rechtmäßiger Aufenthalt",
          "Hat sich der Familienangehörige fünf Jahre ständig rechtmäßig mit dem Unionsbürger im Bundesgebiet aufgehalten oder erfüllt eine nahestehende Person die besonderen Voraussetzungen einschließlich eines verliehenen Rechts nach § 3a Abs. 1?",
          "3a",
        ),
      ),
    ),
    q(
      "Fünf Jahre und Unterbrechungen",
      "Sind fünf Jahre ständiger rechtmäßiger Aufenthalt erreicht, wobei die unschädlichen Abwesenheiten nach Abs. 6 berücksichtigt sind? Ein vorzeitiger Erwerb folgt besonderen Tatbeständen.",
    ),
    q(
      "Fortbestand",
      "Steht keine Abwesenheit von mehr als zwei aufeinanderfolgenden Jahren aus ihrer Natur nach nicht nur vorübergehendem Grund oder sonstige wirksame Verlustfeststellung entgegen?",
      "6",
    ),
  );

  a(
    "16d",
    "Qualifizierungsmaßnahme zur Berufsanerkennung",
    "Zur Anerkennung eines ausländischen Berufsabschlusses könnte für eine Qualifizierungsmaßnahme eine Aufenthaltserlaubnis nach § 16d Abs. 1 erteilt werden.",
    "Nach den Angaben soll für die konkrete Qualifizierungsmaßnahme einschließlich anschließender Prüfungen eine Aufenthaltserlaubnis erteilt werden. Über die berufliche Anerkennung entscheidet gesondert die zuständige Stelle.",
    q(
      "Feststellung der Anerkennungsstelle",
      "Hat die zuständige Anerkennungsstelle festgestellt, dass zur Gleichwertigkeit oder zum Zugang zu einem reglementierten Beruf Anpassungsmaßnahmen, Ausgleichsmaßnahmen oder weitere Qualifikationen erforderlich sind? Für Pflegefachberufe ist die berufsrechtliche Entscheidung maßgeblich.",
      "PflBG:40",
    ),
    q(
      "Passende Qualifizierungsmaßnahme",
      "Liegt eine konkrete geeignete Maßnahme vor, mit der die festgestellten Unterschiede ausgeglichen oder die Zugangsvoraussetzungen erfüllt werden können?",
    ),
    q(
      "Sprachkenntnisse",
      "Hat die Person der konkreten Maßnahme entsprechende deutsche Sprachkenntnisse, in der Regel mindestens hinreichende Kenntnisse?",
    ),
    q(
      "Betrieblicher Anteil und Zustimmung",
      "Ist die Maßnahme nicht überwiegend betrieblich oder liegt die erforderliche BA-Zustimmung beziehungsweise eine einschlägige Zustimmungsbefreiung vor?",
      "39",
    ),
    general(),
    bars(),
  );
  a(
    "20a",
    "Chancenkarte zur Suche",
    "Für die Suche nach einer Erwerbstätigkeit oder einer Anerkennungsmaßnahme könnte eine Such-Chancenkarte erteilt werden.",
    "Die Tatbestandsmerkmale eröffnen Ermessen über die Such-Chancenkarte für zunächst bis zu ein Jahr. Eigene Beschäftigung und Probebeschäftigung richten sich nach den Grenzen des Abs. 2.",
    q(
      "Suchzweck",
      "Will die Person eine Erwerbstätigkeit oder Maßnahmen zur Anerkennung ihrer ausländischen Berufsqualifikation suchen?",
    ),
    choose(
      "Qualifikationsweg",
      "Wie wird der Zugang belegt?",
      way(
        "Fachkraft",
        q(
          "Fachkraftstatus",
          "Ist die Person nach § 18 Abs. 3 Fachkraft mit Berufsausbildung oder akademischer Ausbildung?",
          "18",
        ),
      ),
      way(
        "Punktesystem",
        q(
          "Qualifikation und Bestätigung",
          "Liegt ein nach Abs. 4 Satz 3 Nr. 1 erfasster ausländischer Berufs- oder Hochschulabschluss oder ein qualifizierender AHK-Abschluss mit der jeweils vorgeschriebenen Bestätigung vor?",
        ),
        any(
          "Sprachkenntnisse",
          "Welcher Sprachnachweis liegt vor?",
          q(
            "Deutsch",
            "Sind mindestens einfache deutsche Sprachkenntnisse nachgewiesen?",
          ),
          q(
            "Englisch",
            "Sind englische Sprachkenntnisse mindestens auf Niveau B2 nachgewiesen?",
          ),
        ),
        q(
          "Punktzahl",
          "Erreicht die Summe der rechtlich anrechenbaren Merkmale die Mindestpunktzahl nach § 20b und der Anlage, ohne unzulässige Doppelzählung?",
          "20b",
        ),
      ),
    ),
    q(
      "Lebensunterhalt",
      "Ist der Lebensunterhalt für den maßgeblichen Zeitraum gesichert?",
      "2",
    ),
    q(
      "Antrag im Inland oder nach früherer Chancenkarte",
      "Wird im Ausland beantragt oder besitzt die bereits im Bundesgebiet befindliche Person einen nach Abs. 4 zugelassenen Titel? Ist bei wiederholter Erteilung die gesetzliche Wartezeit berücksichtigt?",
    ),
    general(),
    bars(),
  );
  const temporaryProtection = a(
    "24",
    "Vorübergehender Schutz",
    "Nach einem Ratsbeschluss über vorübergehenden Schutz könnte die Person eine Aufenthaltserlaubnis nach § 24 Abs. 1 erhalten.",
    "Die Angaben tragen den Titel für die unionsrechtlich festgelegte Dauer des vorübergehenden Schutzes. Eine etwaige Fortgeltung eines bereits erteilten Titels richtet sich nach der für ihn geltenden Regelung.",
    q(
      "Geltender Ratsbeschluss",
      "Besteht am maßgeblichen Tag ein anwendbarer EU-Ratsbeschluss nach der Richtlinie 2001/55/EG, dessen Schutzdauer noch läuft?",
    ),
    choose(
      "Ratsbeschluss und Personenkreis",
      "Für welche Schutzmaßnahme wird der Aufenthalt beantragt?",
      way(
        "Vertriebene aus der Ukraine",
        q(
          "Individueller Personenkreis",
          "Ist die Person nach Art. 2 des Beschlusses (EU) 2022/382 und der in Deutschland geltenden Umsetzung einbezogen? Maßgeblich sind Vertreibung, früherer Aufenthalt, Schutz- oder Daueraufenthaltsstatus, gegebenenfalls Familienbeziehung und Rückkehrmöglichkeit.",
        ),
        q(
          "Zeitlicher Geltungsbereich",
          "Fällt der Fall in den maßgeblichen Schutzzeitraum? Beschluss (EU) 2025/1460 verlängert ihn bis 4. März 2027. Die weitere Verlängerung bis 4. März 2028 durch Art. 1 des Beschlusses (EU) 2026/1912 gilt ab 5. März 2027.",
        ),
        any(
          "Regel ab 5. August 2026",
          "Welcher Zugang trägt bei der Prüfung des Art. 2 des Beschlusses (EU) 2026/1912?",
          q(
            "Früherer Zeitpunkt",
            "Liegt der maßgebliche Entscheidungszeitpunkt vor dem 5. August 2026?",
          ),
          q(
            "Fortlaufender Bestandsschutz",
            "Genoss die Person am oder vor dem 4. August 2026 bereits vorübergehenden Schutz in diesem Mitgliedstaat und hat sie diesen dort seither fortlaufend behalten?",
          ),
          q(
            "Individuelle Prüfung",
            "Sind etwaige militärische Pflichten der Person in der Ukraine unter Beachtung des Unionsrechts und der Grundrechte eingehalten, gegebenenfalls mit dem erforderlichen Nachweis?",
          ),
        ),
      ),
      way(
        "Anderer Ratsbeschluss",
        q(
          "Erfasste Gruppe und Zeitraum",
          "Steht für diesen Fall ein anderer geltender Ratsbeschluss nach der Richtlinie 2001/55/EG fest und umfasst er gerade diese Person im fraglichen Zeitraum?",
        ),
      ),
    ),
    q(
      "Aufnahme in Deutschland",
      "Hat sie ihre Bereitschaft erklärt, in Deutschland aufgenommen zu werden, und ist ein bereits bestehender vorübergehender Schutz in einem anderen Mitgliedstaat bei der Zuständigkeit geklärt?",
    ),
    q(
      "Ausschlussgründe",
      "Greifen weder die Ausschlussgründe des Abs. 2 in Verbindung mit § 60 Abs. 8 noch sonstige zwingende Versagungsgründe? § 5 Abs. 1 und 2 bleiben nach § 5 Abs. 3 außer Anwendung.",
      "60",
    ),
  );
  temporaryProtection.sources = [
    {
      label: "Art. 2 Durchführungsbeschluss (EU) 2022/382",
      url: "https://eur-lex.europa.eu/eli/dec_impl/2022/382/oj/deu",
    },
    {
      label: "Durchführungsbeschluss (EU) 2025/1460",
      url: "https://eur-lex.europa.eu/eli/dec_impl/2025/1460/oj/deu",
    },
    {
      label:
        "Art. 1 bis 3 Durchführungsbeschluss (EU) 2026/1912 in berichtigter Fassung",
      url: "https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX%3A02026D1912-20260804",
    },
  ];
  a(
    "25b",
    "Bleiberecht bei nachhaltiger Integration",
    "Bei nachhaltiger Integration könnte eine Aufenthaltserlaubnis für eine geduldete Person oder eine Person mit dem in der Norm genannten Übergangstitel zu erteilen sein.",
    "Die festgestellten Regelmerkmale sprechen für eine Aufenthaltserlaubnis nach § 25b Abs. 1. Abweichende Integrationsverläufe und der Sonderfall nach Abs. 6 bedürfen einer eigenen Würdigung.",
    q(
      "Vorstatus",
      "Ist die Person geduldet oder Inhaber einer noch gültigen Aufenthaltserlaubnis nach § 104c?",
    ),
    q(
      "Aufenthaltszeit",
      "Sind regelmäßig sechs Jahre ununterbrochener geduldeter, gestatteter oder erlaubter Aufenthalt erreicht, bei häuslicher Gemeinschaft mit einem minderjährigen ledigen Kind vier Jahre?",
    ),
    q(
      "Grundordnung und Grundkenntnisse",
      "Bekennt sich die Person zur freiheitlichen demokratischen Grundordnung und verfügt sie über Grundkenntnisse der Rechts- und Gesellschaftsordnung und Lebensverhältnisse?",
    ),
    q(
      "Unterhalt und Pflege",
      "Sichert die Person ihren Lebensunterhalt überwiegend durch Arbeit oder trägt die individuelle Prognose die künftige Sicherung? Sind unschädliche vorübergehende Leistungsbezüge, etwa bei Pflege naher Angehöriger, oder die Befreiung nach Abs. 3 berücksichtigt?",
    ),
    q(
      "Mündliche Sprache",
      "Sind mündliche Deutschkenntnisse auf Niveau A2 belegt oder greift die krankheits-, behinderungs- oder altersbedingte Ausnahme nach Abs. 3?",
    ),
    q(
      "Schulpflichtige Kinder",
      "Ist der tatsächliche Schulbesuch schulpflichtiger Kinder nachgewiesen oder ist diese Voraussetzung im Fall ohne Bedeutung?",
    ),
    q(
      "Versagung und allgemeine Voraussetzungen",
      "Fehlen die Versagungsgründe des Abs. 2 und sind die verbleibenden allgemeinen Voraussetzungen unter Beachtung der Abweichungen in § 25b und § 5 Abs. 3 erfüllt?",
      "5",
    ),
  );
  a(
    "51",
    "Erlöschen eines Titels nach Ausreise",
    "Ein Aufenthaltstitel könnte infolge einer Ausreise nach § 51 Abs. 1 Nr. 6 oder 7 erloschen sein.",
    "Nach den gewählten Tatsachen greift ein Erlöschensgrund durch Ausreise. Der konkrete Titel und gegebenenfalls bestehende eigenständige Aufenthaltsrechte sind getrennt zu beurteilen.",
    q(
      "Titel und Sonderregime",
      "Unterliegt der bisherige Titel § 51 Abs. 1 Nr. 6 oder 7 und steht keine titelbezogene Sonderregel entgegen, etwa für Daueraufenthalt-EU oder bestimmte Visa?",
    ),
    any(
      "Grund des Erlöschens",
      "Welcher eigenständige Erlöschensgrund ist verwirklicht?",
      q(
        "Nicht vorübergehender Ausreisegrund",
        "Ist die Person aus einem seiner Natur nach nicht vorübergehenden Grund ausgereist?",
      ),
      q(
        "Rückkehrfrist abgelaufen",
        "Ist sie nicht innerhalb der im Einzelfall geltenden gesetzlichen oder von der Ausländerbehörde bestimmten längeren Frist zurückgekehrt? Titelabhängige Fristen, etwa für die Blaue Karte, sind berücksichtigt.",
      ),
    ),
    q(
      "Fortbestandstatbestände",
      "Sind die für frühere Aufenthaltsdauer, Ehe, Wehrpflicht oder Mobilität einschlägigen gesetzlichen Fortbestandsregelungen geprüft und im Einzelfall ausgeschlossen?",
    ),
  );
  a(
    "36",
    "Elternnachzug zum minderjährigen Schutzberechtigten",
    "Nach § 36 Abs. 1 könnte einem Elternteil eines minderjährigen Ausländers eine Aufenthaltserlaubnis zustehen.",
    "Der geprüfte Nachzug zum minderjährigen Kind ist bei den erfassten Schutztiteln ohne Nachweis von Lebensunterhalt und Wohnraum zu bewilligen, sofern die weiteren Erteilungsvoraussetzungen vorliegen.",
    q(
      "Kindschaft und maßgebliches Alter",
      "Ist die antragstellende Person rechtlich Elternteil des Kindes und ist dessen Minderjährigkeit am rechtlich maßgeblichen Zeitpunkt unter Berücksichtigung der unionsrechtlichen Stichtags- und Fristregeln gewahrt?",
    ),
    q(
      "Genannter Titel des Kindes",
      "Besitzt das Kind einen in § 36 Abs. 1 ausdrücklich erfassten Titel? Bei einer bloßen Aufenthaltserlaubnis wegen subsidiären Schutzes ist der gesonderte § 36a mit § 104 Abs. 14 zu prüfen.",
      "36a",
    ),
    q(
      "Kein sorgeberechtigter Elternteil hier",
      "Hält sich im Bundesgebiet noch kein personensorgeberechtigter Elternteil auf?",
    ),
    familyLife(),
    q(
      "Weitere Voraussetzungen",
      "Sind die übrigen allgemeinen und familienbezogenen Voraussetzungen unter Beachtung der Befreiung von § 5 Abs. 1 Nr. 1 und § 29 Abs. 1 Satz 1 Nr. 2 erfüllt?",
      "5",
    ),
    bars(),
  );
  a(
    "36a",
    "Befristete Aussetzung des Nachzugs zu subsidiär Schutzberechtigten",
    "Die zeitliche Übergangsregel des § 104 Abs. 14 könnte dem Nachzug nach § 36a zur subsidiär schutzberechtigten Bezugsperson entgegenstehen.",
    "In der erfassten Konstellation wird der Nachzug nach § 36a während der gesetzlichen Aussetzung nicht gewährt. Die Aufnahmegrundlagen der §§ 22 und 23 bleiben ausdrücklich unberührt.",
    q(
      "Konkreter Nachzugsweg",
      "Wird die Aufnahme nach § 36a zum subsidiär Schutzberechtigten begehrt? Andere Titel und Aufnahmegrundlagen sind eigenständig zuzuordnen.",
    ),
    q(
      "Bezugstitel und Fassung",
      "Liegt der durch § 104 Abs. 14 erfasste subsidiäre Schutztitel vor? Sind Bescheid, Rechtsgrundlage einschließlich der jeweiligen Fassung des § 25 Abs. 2 und spätere Statuswechsel geprüft?",
      "25",
    ),
    q(
      "Aussetzungszeitraum",
      "Fällt der nach dem anzuwendenden Recht maßgebliche Zeitpunkt in die Aussetzung vom 24. Juli 2025 bis einschließlich 23. Juli 2027?",
      "104",
    ),
  );
  a(
    "25",
    "Aufenthalt nach Asylanerkennung oder internationalem Schutz",
    "Eine vorliegende Schutzentscheidung könnte den Anspruch auf eine Aufenthaltserlaubnis nach § 25 Abs. 1 oder 2 begründen.",
    "Die bestehende, für diesen Aufenthaltstitel maßgebliche Schutzentscheidung trägt die Erteilung nach § 25 Abs. 1 oder 2. Vor der Erteilung gilt der Aufenthalt nach den Verweisungen der Norm als erlaubt.",
    any(
      "Schutzentscheidung",
      "Welche wirksame Entscheidung ist für diese Person festgestellt?",
      q("Asylberechtigung", "Ist die Person als Asylberechtigte anerkannt?"),
      q(
        "Flüchtlingseigenschaft",
        "Hat das Bundesamt die Flüchtlingseigenschaft zuerkannt?",
      ),
      q(
        "Subsidiärer Schutz",
        "Hat das Bundesamt subsidiären Schutz zuerkannt?",
      ),
      q(
        "Einheit der Familie",
        "Hat das Bundesamt die nach § 25 Abs. 1 oder 2 erforderliche Familien-Feststellung nach § 26 Abs. 2 oder 3 AsylG in Verbindung mit Art. 23 Abs. 1 der Verordnung (EU) 2024/1347 getroffen?",
        "AsylG:26",
      ),
    ),
    q(
      "Geltender Schutz",
      "Besteht die tragende Entscheidung fort und ist sie dieser Person und der maßgeblichen Rechtsfassung zugeordnet?",
    ),
    q(
      "Relevante Versagungsgründe",
      "Stehen die Ausweisung nach § 53 Abs. 3a und sonstige für diesen Titel geltende zwingende Versagungsgründe der Erteilung nicht entgegen? Von § 5 Abs. 1 und 2 ist nach § 5 Abs. 3 abzusehen.",
      "53",
    ),
  );
  a(
    "62",
    "Richterliche Prüfung der Sicherungshaft",
    "Das zuständige Gericht könnte eine Freiheitsentziehung zur Sicherung der Abschiebung nach § 62 Abs. 3 anordnen.",
    "Die Angaben tragen eine Prüfung der richterlichen Haftanordnung für den begründeten Zeitraum. Die Freiheitsentziehung erfordert einen wirksamen gerichtlichen Beschluss. Bei Wegfall ihrer Voraussetzungen ist sie aufzuheben.",
    q(
      "Gegenstand",
      "Wird Sicherungshaft zur Abschiebung nach § 62 Abs. 3 beantragt und ist der Rechtsweg der Freiheitsentziehungssachen eröffnet? Andere Haftarten haben eigene Voraussetzungen.",
      "FamFG:415",
    ),
    q(
      "Zuständige Behörde und Antrag",
      "Liegt beim zuständigen Gericht ein zulässiger, mit fallbezogenen Tatsachen begründeter Behördenantrag einschließlich Erforderlichkeit, Durchführbarkeit und Dauer vor?",
      "FamFG:417",
    ),
    any(
      "Haftgrund",
      "Welcher gesetzliche Haftgrund ist durch konkrete Tatsachen belegt?",
      q(
        "Fluchtgefahr",
        "Ist Fluchtgefahr unter Berücksichtigung von Gegenbeweisen und den Maßstäben der Abs. 3a und 3b individuell festgestellt?",
      ),
      q(
        "Vollziehbare Ausreisepflicht",
        "Liegt der Fall des Abs. 3 Satz 1 Nr. 2 vor und wurde die gesetzliche Ausnahme bei glaubhaft fehlendem Entziehungswillen geprüft?",
        "58",
      ),
      q(
        "Abschiebungsanordnung",
        "Ist eine Anordnung nach § 58a ergangen, die nicht unmittelbar vollzogen werden kann?",
        "58a",
      ),
      q(
        "Einreise trotz Verbots",
        "Ist die Person entgegen einem Einreise- und Aufenthaltsverbot eingereist und hält sie sich im Bundesgebiet auf?",
        "11",
      ),
    ),
    q(
      "Realisierbare Abschiebung",
      "Ist die Abschiebung bei gebotener Beschleunigung im konkret beantragten Zeitraum tatsächlich und rechtlich durchführbar und steht die Sechsmonatsregel des Abs. 3 Satz 3 einschließlich ihrer eng begrenzten Ausnahme nicht entgegen?",
    ),
    q(
      "Mildere Mittel und Dauer",
      "Ist kein gleich geeignetes milderes Mittel verfügbar, die kürzest mögliche Dauer bestimmt und sind die gesetzlichen Haft- und Anrechnungsgrenzen eingehalten?",
    ),
    q(
      "Persönliche Schutzbelange",
      "Sind Alter, Familienbindungen und Gesundheit konkret gewürdigt und ist das grundsätzliche Verbot der Inhaftnahme Minderjähriger und von Familien mit Minderjährigen berücksichtigt?",
    ),
    q(
      "Anhörung und Vertretung",
      "Hatte die Person wirksames rechtliches Gehör und fand die erforderliche persönliche richterliche Anhörung statt oder ist eine gesetzliche Ausnahme festgestellt? Sind Sprachmittlung und erforderliche Vertretung gewährleistet?",
      "FamFG:420",
    ),
  );
  st(
    "4",
    "Deutsche Staatsangehörigkeit durch Geburt im Inland",
    "Ein im Inland geborenes Kind ausländischer Eltern könnte mit seiner Geburt nach § 4 Abs. 3 deutsch geworden sein.",
    "Die Angaben tragen den Erwerb der deutschen Staatsangehörigkeit durch die Geburt. Die Eintragung im Geburtenregister dokumentiert den Erwerb.",
    q(
      "Geburt im Inland",
      "Ist das Kind in Deutschland geboren und waren seine rechtlichen Eltern bei der Geburt ausländische Staatsangehörige? Bei einem deutschen Elternteil ist Abs. 1 gesondert zu prüfen.",
      "BGB:1592",
    ),
    q(
      "Maßgebliche Fassung",
      "Liegt die Geburt am oder nach dem 1. Januar 2000 und ist die am Geburtstag geltende Fassung bestimmt? Vom 1. Januar 2000 bis zum 26. Juni 2024 galt eine Voraufenthaltszeit von acht Jahren, seit dem 27. Juni 2024 sind es fünf. Für früher Geborene ist dieser Geburtserwerb nicht eröffnet.",
    ),
    q(
      "Rechtmäßiger gewöhnlicher Aufenthalt",
      "Hatte mindestens ein Elternteil bereits am Tag der Geburt während der nach dieser Fassung erforderlichen Zeit rechtmäßig seinen gewöhnlichen Aufenthalt im Inland?",
    ),
    q(
      "Aufenthaltsrecht desselben Elternteils",
      "Verfügte genau dieser Elternteil bei der Geburt über das in der maßgeblichen Fassung geforderte unbefristete oder gleichgestellte Schweizer Aufenthaltsrecht?",
    ),
  );
  st(
    "10",
    "Einbürgerung auf Antrag",
    "Für die antragstellende Person könnte ein Anspruch auf Einbürgerung nach § 10 Abs. 1 StAG bestehen.",
    "Die Angaben tragen die Anspruchseinbürgerung nach § 10 Abs. 1. Die deutsche Staatsangehörigkeit wird bei der Einbürgerung mit Aushändigung der Urkunde erworben.",
    q(
      "Antrag und Vertretung",
      "Liegt ein Antrag der nach § 34 handlungsfähigen oder wirksam gesetzlich vertretenen Person vor?",
      "34",
    ),
    q(
      "Identität und Staatsangehörigkeit",
      "Sind Identität und Staatsangehörigkeit der Person geklärt?",
    ),
    q(
      "Fünf Jahre rechtmäßiger gewöhnlicher Aufenthalt",
      "Ist der gewöhnliche Aufenthalt seit fünf Jahren rechtmäßig im Inland, unter Berücksichtigung maßgeblicher Unterbrechungen oder anrechenbarer Vorzeiten?",
      "12b",
    ),
    q(
      "Aufenthaltsrecht bei Einbürgerung",
      "Liegt im Entscheidungszeitpunkt ein unbefristetes, ein im Gesetz anerkanntes Schweizer Aufenthaltsrecht, eine Blaue Karte EU oder ein anderer nach § 10 Abs. 1 Satz 1 Nr. 2 zugelassener Titel vor?",
    ),
    q(
      "Bekenntnisse und Erklärungen",
      "Sind die persönlich erforderlichen Bekenntnisse und Erklärungen zur freiheitlichen demokratischen Grundordnung, historischen Verantwortung, zum friedlichen Zusammenleben und zum Verbot des Angriffskriegs wirksam und inhaltlich zutreffend abgegeben?",
    ),
    any(
      "Lebensunterhalt",
      "Auf welcher Grundlage ist Nr. 3 erfüllt oder nicht anzuwenden?",
      q(
        "Eigener Lebensunterhalt",
        "Kann die Person sich und ihre unterhaltsberechtigten Angehörigen ohne Leistungen nach SGB II oder SGB XII unterhalten?",
      ),
      q(
        "Vollzeiterwerbstätigkeit",
        "Ist die Person vollzeiterwerbstätig und war sie dies in den letzten 24 Monaten mindestens 20 Monate?",
      ),
      q(
        "Familiäre Gemeinschaft",
        "Lebt sie als Ehe- oder eingetragener Lebenspartner mit einer entsprechend vollzeiterwerbstätigen Person und einem minderjährigen Kind in familiärer Gemeinschaft?",
      ),
      q(
        "Anwerbeabkommen oder Vertragsarbeit",
        "Gehört sie zur gesetzlich bestimmten Gruppe früher angeworbener Arbeitnehmer, Vertragsarbeitnehmer oder im zeitlichen Zusammenhang nachgezogener Ehegatten und hat sie den Leistungsbezug nicht zu vertreten?",
      ),
      q(
        "Übergang für frühere Anträge",
        "Ist bei einem bis zum 23. August 2023 gestellten Antrag die frühere Fassung günstiger und sind deren Voraussetzungen erfüllt?",
        "40a",
      ),
    ),
    q(
      "Straftaten und Maßregeln",
      "Stehen keine beachtliche Verurteilung oder Maßregel entgegen und sind etwaige laufende Ermittlungen sowie die Regeln zur Bagatell- und Gesamtbewertung berücksichtigt?",
      "12a",
    ),
    q(
      "Deutschkenntnisse",
      "Ist das erforderliche Niveau B1 belegt oder sind alters-, krankheits-, behinderungs- oder personenbezogene Erleichterungen oder eine zugelassene Härteausnahme einschlägig?",
    ),
    q(
      "Kenntnisse von Staat und Gesellschaft",
      "Sind Kenntnisse der Rechts- und Gesellschaftsordnung und der Lebensverhältnisse etwa durch einen Einbürgerungstest nachgewiesen oder gilt eine gesetzliche Befreiung?",
    ),
    q(
      "Keine Ausschlussgründe",
      "Wurden die Tatbestände des § 11 geprüft, etwa verfassungsfeindliche Bestrebungen, unrichtige Bekenntnisse, bestimmte Ausweisungsinteressen, Mehrehe oder Missachtung der Gleichberechtigung, ohne dass ein Ausschluss verbleibt?",
      "11",
    ),
  );
})();
