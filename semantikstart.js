// Entry points select a legal question. They do not decide facts or answer checks.
(() => {
  "use strict";
  const right = (label, law, id, title) => ({
    label,
    law,
    id,
    title,
    kind: "Sachfrage",
  });
  const process = (label, law, id, title) => ({
    label,
    law,
    id,
    title,
    kind: "Verfahrensfrage",
  });
  const targets = {
    price: right(
      "Anspruch auf den Kaufpreis",
      "BGB",
      "433",
      "Kaufpreiszahlung · Abs. 2",
    ),
    deliver: right(
      "Übergabe und Eigentum an der Kaufsache",
      "BGB",
      "433",
      "Übergabe und Übereignung · Abs. 1",
    ),
    repair: right(
      "Reparatur oder Ersatzlieferung",
      "BGB",
      "439",
      "Nacherfüllung beim Kauf · Abs. 1",
    ),
    refund: right(
      "Rückzahlung einer rechtsgrundlosen Leistung",
      "BGB",
      "812",
      "Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1",
    ),
    civilClaim: process(
      "Zulässigkeit der Leistungsklage",
      "ZPO",
      "253",
      "Zulässigkeit der Leistungsklage",
    ),
    civilCourt: process("Ist das Amtsgericht zuständig?", "GVG", "23"),
    wegInspection: right(
      "Einsicht in Rechnungen und Verträge der Gemeinschaft",
      "WEG",
      "18",
      "Einsicht in die Verwaltungsunterlagen verlangen",
    ),
    wegAlteration: right(
      "Gestattung des Einbaus einer Ladestation",
      "WEG",
      "20",
      "Privilegierte bauliche Veränderung verlangen",
    ),
    wegChallenge: process(
      "Beschluss durch Urteil für ungültig erklären lassen",
      "WEG",
      "44",
      "Wohnungseigentümerbeschluss anfechten",
    ),
    wegReplacement: process(
      "Fehlenden notwendigen Beschluss durch Urteil ersetzen lassen",
      "WEG",
      "44",
      "Notwendigen Wohnungseigentümerbeschluss gerichtlich ersetzen",
    ),
    wegCourt: process(
      "Zuständiges Amtsgericht für die Beschlussklage",
      "WEG",
      "43",
      "Zuständiges Gericht für die Beschlussklage bestimmen",
    ),
    aggJobProhibition: right(
      "Fällt die Ablehnung unter das Benachteiligungsverbot bei der Beschäftigung?",
      "AGG",
      "7",
      "Benachteiligungsverbot im Arbeitsverhältnis",
    ),
    aggCivilProhibition: right(
      "Fällt der Vertrag unter das zivilrechtliche Benachteiligungsverbot?",
      "AGG",
      "19",
      "Benachteiligungsverbot im Zivilrechtsverkehr",
    ),
    aggJobCompensation: right(
      "Entschädigung für eine Benachteiligung bei der Bewerbung",
      "AGG",
      "15",
      "Entschädigung wegen Benachteiligung im Arbeitsleben",
    ),
    aggJobDamages: right(
      "Ersatz eines Vermögensschadens bei der Bewerbung",
      "AGG",
      "15",
      "Schadensersatz wegen Benachteiligung im Arbeitsleben",
    ),
    aggJobActionTime: process(
      "Klagefrist für die Entschädigung vor dem Arbeitsgericht",
      "ArbGG",
      "61b",
      "Klagefrist für die arbeitsrechtliche Entschädigung",
    ),
    aggRemoval: right(
      "Fortdauernde Benachteiligung beseitigen",
      "AGG",
      "21",
      "Beseitigung einer Benachteiligung im Zivilrechtsverkehr",
    ),
    aggInjunction: right(
      "Wiederholung einer Benachteiligung verhindern",
      "AGG",
      "21",
      "Unterlassung einer Benachteiligung im Zivilrechtsverkehr",
    ),
    aggCivilDamages: right(
      "Ersatz zusätzlicher Kosten verlangen",
      "AGG",
      "21",
      "Schadensersatz wegen Benachteiligung im Zivilrechtsverkehr",
    ),
    aggCivilCompensation: right(
      "Entschädigung für den immateriellen Schaden verlangen",
      "AGG",
      "21",
      "Entschädigung wegen Benachteiligung im Zivilrechtsverkehr",
    ),
    termination: right(
      "Soziale Rechtfertigung der Kündigung",
      "KSchG",
      "1",
      "Soziale Rechtfertigung einer Kündigung",
    ),
    dismissalTime: process("Frist für die Kündigungsschutzklage", "KSchG", "4"),
    employer: right(
      "Betrieblicher Geltungsbereich des Kündigungsschutzes",
      "KSchG",
      "23",
    ),
    salary: {
      ...right("Pflicht zur Zahlung der vereinbarten Vergütung", "BGB", "611a"),
      paragraph: "2",
    },
    worker: right(
      "Einordnung als Arbeitnehmer",
      "BGB",
      "611a",
      "Arbeitnehmereigenschaft",
    ),
    laborCourt: process("Zuständigkeit des Arbeitsgerichts", "ArbGG", "2"),
    laborTrial: process("Urteilsverfahren beim Arbeitsgericht", "ArbGG", "46"),
    taxRefund: right(
      "Erstattung einer rechtsgrundlosen Steuerzahlung",
      "AO",
      "37",
      "Erstattung einer rechtsgrundlosen Steuerzahlung",
    ),
    taxAction: process("Passende Klage vor dem Finanzgericht", "FGO", "40"),
    taxObjection: process("Vorverfahren vor der Finanzklage", "FGO", "44"),
    taxStay: process(
      "Aussetzung der Vollziehung in der Steuersache",
      "FGO",
      "69",
    ),
    pensionPartial: right(
      "Rente wegen teilweiser Erwerbsminderung",
      "SGB VI",
      "43",
      "Rente wegen teilweiser Erwerbsminderung",
    ),
    pensionFull: right(
      "Rente wegen voller Erwerbsminderung",
      "SGB VI",
      "43",
      "Rente wegen voller Erwerbsminderung",
    ),
    socialClaim: process("Passende Klage vor dem Sozialgericht", "SGG", "54"),
    socialPrior: process("Widerspruchsverfahren im Sozialrecht", "SGG", "78"),
    socialInterim: process("Eilrechtsschutz beim Sozialgericht", "SGG", "86b"),
    officialAct: right(
      "Ist das Schreiben ein verbindlicher Verwaltungsakt?",
      "VwVfG",
      "35",
    ),
    hearing: process("Anhörung durch die Behörde", "VwVfG", "28"),
    challenge: process(
      "Belastenden Bescheid anfechten",
      "VwGO",
      "42",
      "Zulässigkeit der Anfechtungsklage",
    ),
    requireAct: process(
      "Erlass eines beantragten Bescheids verlangen",
      "VwGO",
      "42",
      "Zulässigkeit der Verpflichtungsklage",
    ),
    stayAct: process(
      "Eilrechtsschutz gegen die Vollziehung",
      "VwGO",
      "80",
      "Eilrechtsschutz gegen die Vollziehung",
    ),
    interimAct: process(
      "Einstweilige Anordnung des Verwaltungsgerichts",
      "VwGO",
      "123",
    ),
    belowThreshold: right(
      "Geltung der Unterschwellenvergabeordnung",
      "UVgO",
      "1",
      "Anwendungsbereich der Unterschwellenvergabeordnung",
    ),
    tenderMethod: right(
      "Verfahrensart bei einer Unterschwellenvergabe",
      "UVgO",
      "8",
    ),
    threshold: right("Auftragswert und EU-Schwellenwert", "GWB", "106"),
    tenderReview: process("Antrag bei der Vergabekammer", "GWB", "160"),
    tenderAppeal: process(
      "Sofortige Beschwerde zum Oberlandesgericht",
      "GWB",
      "171",
    ),
    constitutional: process(
      "Zulässigkeit der Verfassungsbeschwerde",
      "BVerfGG",
      "90",
    ),
    constitutionalTime: process(
      "Frist für die Verfassungsbeschwerde",
      "BVerfGG",
      "93",
    ),
    judicialHearing: right(
      "Verletzung rechtlichen Gehörs durch das Gericht",
      "GG",
      "103",
      "Verletzung rechtlichen Gehörs vor Gericht",
    ),
    courtAccess: right(
      "Zugang zu effektivem gerichtlichem Rechtsschutz",
      "GG",
      "19",
      "Gerichtlicher Rechtsschutz gegen öffentliche Gewalt",
    ),
    familySupport: right(
      "Unterhalt zwischen Verwandten",
      "BGB",
      "1601",
      "Verwandtenunterhalt",
    ),
    divorce: right(
      "Voraussetzungen der Scheidung",
      "BGB",
      "1565",
      "Scheidung bei gescheiterter Ehe",
    ),
    familyMatter: process("Einordnung als Familiensache", "FamFG", "111"),
    familyStart: process("Antrag beim Familiengericht", "FamFG", "23"),
    inheritance: right(
      "Übergang des Nachlasses auf den Erben",
      "BGB",
      "1922",
      "Übergang des Nachlasses",
    ),
    childHeir: right(
      "Kind als gesetzlicher Erbe",
      "BGB",
      "1924",
      "Kind des Erblassers als gesetzlicher Erbe",
    ),
    probate: process(
      "Erbschein beantragen und Erbrecht nachweisen",
      "FamFG",
      "352",
    ),
    theft: right(
      "Wegnahme einer fremden beweglichen Sache",
      "StGB",
      "242",
      "Diebstahl · Tatbestand",
    ),
    fraud: right(
      "Vermögensschaden durch Täuschung",
      "StGB",
      "263",
      "Betrug · Tatbestand",
    ),
    investigation: process(
      "Anfangsverdacht und Beginn der Ermittlungen",
      "StPO",
      "152",
      "Anfangsverdacht und Verfolgungspflicht",
    ),
    indictment: process(
      "Anklage nach den Ermittlungen",
      "StPO",
      "170",
      "Anklagereife nach Abschluss der Ermittlungen",
    ),
    trial: process("Eröffnung des Hauptverfahrens", "StPO", "203"),
    prisonReview: process(
      "Gerichtlicher Antrag gegen eine Vollzugsmaßnahme",
      "StVollzG",
      "109",
    ),
    prisonInterim: process(
      "Aussetzung oder einstweiliger Schutz im Vollzug",
      "StVollzG",
      "114",
    ),
    patentAppeal: process(
      "Beschwerde gegen einen Beschluss des Patentamts",
      "PatG",
      "73",
    ),
    patentFees: process(
      "Zahlungsfrist und Folgen im Patentkostenrecht",
      "PatKostG",
      "6",
    ),
    fine: right("Bemessung der Geldbuße", "OWiG", "17"),
    fineObjection: process("Einspruch gegen den Bußgeldbescheid", "OWiG", "67"),
    fineTrial: process(
      "Gerichtliche Hauptverhandlung in der Bußgeldsache",
      "OWiG",
      "71",
    ),
    bankPermit: right(
      "Erlaubnis für Bank- und Finanzdienstleistungen",
      "KWG",
      "32",
    ),
    payments: right("Erlaubnis für Zahlungsdienste", "ZAG", "10"),
    securities: right("Erlaubnis für Wertpapierdienstleistungen", "WpIG", "15"),
    ceaseBank: right("Einstellung unerlaubter Bankgeschäfte", "KWG", "37"),
    amlCheck: right(
      "Kundenprüfung im konkreten Geschäft",
      "GwG",
      "10",
      "Kundenprüfung bei einem Geschäft auslösen",
    ),
    beneficialOwner: right("Wirtschaftlich Berechtigte ermitteln", "GwG", "3"),
    report: right(
      "Anlass einer Verdachtsmeldung prüfen",
      "GwG",
      "43",
      "Verdachtsmeldung an die FIU prüfen",
    ),
    reported: right(
      "Transaktion nach abgegangener Meldung",
      "GwG",
      "46",
      "Transaktion nach erfolgter Meldung",
    ),
    generalPermit: right(
      "Allgemeine Voraussetzungen für den Aufenthaltstitel",
      "AufenthG",
      "5",
    ),
    visa: right(
      "Nationales Visum für längerfristigen Aufenthalt",
      "AufenthG",
      "6",
    ),
    afterSeparation: right(
      "Eigenständiges Aufenthaltsrecht nach Trennung",
      "AufenthG",
      "31",
    ),
    study: right("Aufenthalt zum Studium", "AufenthG", "16b"),
    qualification: right(
      "Aufenthalt für eine Qualifizierungsmaßnahme zur Berufsanerkennung",
      "AufenthG",
      "16d",
    ),
    jobSearch: right("Chancenkarte zur Suche", "AufenthG", "20a"),
    temporaryProtection: right(
      "Vorübergehender Schutz nach EU-Aufnahmeentscheidung",
      "AufenthG",
      "24",
    ),
    integratedStay: right(
      "Bleiberecht bei nachhaltiger Integration",
      "AufenthG",
      "25b",
    ),
    removal: right("Ausweisung im Einzelfall", "AufenthG", "53"),
    citizenshipAtBirth: right(
      "Staatsangehörigkeit bei Geburt in Deutschland",
      "StAG",
      "4",
      "Deutsche Staatsangehörigkeit durch Geburt im Inland",
    ),
    joinGerman: right("Nachzug zur deutschen Bezugsperson", "AufenthG", "28"),
    joinSpouse: right("Nachzug zum ausländischen Ehegatten", "AufenthG", "30"),
    joinChild: right("Nachzug eines Kindes", "AufenthG", "32"),
    joinHardship: right(
      "Nachzug wegen außergewöhnlicher Härte",
      "AufenthG",
      "36",
      "Familiennachzug bei außergewöhnlicher Härte",
    ),
    euMovement: right("Freizügigkeit als Erwerbstätiger", "FreizügG/EU", "2"),
    euFamily: right(
      "Freizügigkeit eines Familienangehörigen",
      "FreizügG/EU",
      "3",
    ),
    euPermanent: right("Daueraufenthaltsrecht", "FreizügG/EU", "4a"),
    training: right(
      "Aufenthalt für die betriebliche Ausbildung",
      "AufenthG",
      "16a",
    ),
    skilledTrade: right(
      "Beschäftigung als Fachkraft mit Berufsausbildung",
      "AufenthG",
      "18a",
    ),
    academicWork: right(
      "Beschäftigung als akademische Fachkraft",
      "AufenthG",
      "18b",
    ),
    blueCard: right("Blaue Karte EU", "AufenthG", "18g"),
    extendStay: right("Aufenthaltserlaubnis verlängern", "AufenthG", "8"),
    pendingStay: right(
      "Fortgeltung des bisherigen Aufenthaltstitels",
      "AufenthG",
      "81",
    ),
    permanentStay: right("Niederlassungserlaubnis", "AufenthG", "9"),
    leave: right("Besteht eine Ausreisepflicht?", "AufenthG", "50"),
    tolerate: right(
      "Vorübergehende Aussetzung der Abschiebung",
      "AufenthG",
      "60a",
    ),
    humanitarianStay: right(
      "Aufenthalt bei festgestelltem Abschiebungsverbot",
      "AufenthG",
      "25",
    ),
    citizenship: right("Einbürgerung auf Antrag", "StAG", "10"),
    aiRisk: right(
      "Einsatz als Hochrisiko-KI einstufen",
      "KI-VO",
      "6",
      "Hochrisiko-KI nach Zweckbestimmung einstufen",
    ),
    aiTiming: right(
      "Geltungsbeginn für Hochrisiko-KI bestimmen",
      "KI-VO",
      "113",
      "Geltungsbeginn der Hochrisiko-Regeln prüfen",
    ),
    aiExisting: right(
      "Übergang für ein bestehendes KI-System prüfen",
      "KI-VO",
      "111",
      "Übergangsrecht für bestehende KI-Systeme prüfen",
    ),
    aiAsylum: right(
      "Einsatz durch die Asylbehörde einordnen",
      "KI-VO",
      "Anhang III",
      "Hochrisiko-KI im Asylverfahren einstufen",
    ),
    geasLodging: process(
      "Verfahrensrecht nach Einreichung bestimmen",
      "AsylVfVO",
      "79",
      "Zuerkennungsverfahren zeitlich zuordnen",
    ),
    geasRegistration: process(
      "Zuständigkeitsregeln nach Registrierung bestimmen",
      "AMMVO",
      "84",
      "Zuständigkeitskriterien nach Registrierung bestimmen",
    ),
    geasScreening: process(
      "Überprüfung an der Außengrenze prüfen",
      "ScreeningVO",
      "5",
      "Überprüfung an der Außengrenze einordnen",
    ),
    geasVulnerability: process(
      "Besonderen Schutzbedarf bei der Überprüfung erkennen",
      "ScreeningVO",
      "12",
      "Besonderen Schutzbedarf bei der Überprüfung feststellen",
    ),
    geasReception: right(
      "Materielle Aufnahmeleistungen prüfen",
      "AufnahmeRL",
      "19",
      "Materielle Aufnahmeleistungen ab Antragstellung prüfen",
    ),
    asylumRules: process(
      "Welches Verfahrensrecht gilt für diesen Antrag?",
      "AsylG",
      "87e",
    ),
    asylumApply: process("Antrag auf Schutz einreichen", "AsylG", "14"),
    protection: right(
      "Flüchtlingseigenschaft oder subsidiären Schutz prüfen",
      "AsylG",
      "3",
    ),
    refugeeStatus: right(
      "Flüchtlingseigenschaft nach der Anerkennungsverordnung",
      "AnerkennungsVO",
      "13",
    ),
    subsidiaryStatus: right(
      "Subsidiärer Schutz nach der Anerkennungsverordnung",
      "AnerkennungsVO",
      "18",
    ),
    domesticProtection: right(
      "Nationales Abschiebungsverbot im Asylverfahren",
      "AsylG",
      "23",
    ),
    asylumClaim: process("Klage gegen den Asylbescheid", "AsylG", "74"),
    asylumInterim: process(
      "Eilantrag gegen die Vollziehung einer Ablehnung",
      "AsylG",
      "36",
    ),
    transferInterim: process(
      "Überstellung und Eilrechtsschutz",
      "AsylG",
      "34a",
    ),
    asylumBenefits: right("Persönliche Leistungsberechtigung", "AsylbLG", "1"),
    asylumHealth: right(
      "Leistungen bei Krankheit, Schwangerschaft und Geburt",
      "AsylbLG",
      "4",
    ),
    asylumOther: right(
      "Sonstige Leistungen bei besonderem Bedarf",
      "AsylbLG",
      "6",
    ),
    asylumLongStay: right(
      "Analogleistungen nach längerem Aufenthalt",
      "AsylbLG",
      "2",
    ),
    counseling: right("Pflegeberatung und Versorgungsplan", "SGB XI", "7a"),
    careSupportPay: right(
      "Pflegeunterstützungsgeld bei akutem Pflegebedarf",
      "SGB XI",
      "44a",
    ),
    careHomeAllowance: right(
      "Leistungszuschlag im Pflegeheim",
      "SGB XI",
      "43c",
    ),
    careNeed: right("Pflegebedürftigkeit", "SGB XI", "14"),
    careGrade: right("Pflegegrad anhand des Gutachtens prüfen", "SGB XI", "15"),
    careApplication: right("Antrag und Vorversicherungszeit", "SGB XI", "33"),
    careAssessment: process("Begutachtung des Pflegebedarfs", "SGB XI", "18"),
    cashCare: right("Pflegegeld für selbst beschaffte Hilfe", "SGB XI", "37"),
    homeCare: right("Häusliche Pflegesachleistung", "SGB XI", "36"),
    combinedCare: right(
      "Pflegegeld und Sachleistung kombinieren",
      "SGB XI",
      "38",
    ),
    careEquipment: right("Pflegehilfsmittel", "SGB XI", "40"),
    relief: right("Entlastungsbetrag für Aufwendungen", "SGB XI", "45b"),
    substituteCare: right("Verhinderungspflege", "SGB XI", "39"),
    shortCare: right("Kurzzeitpflege", "SGB XI", "42"),
    careBudget: right("Gemeinsamen Jahresbetrag prüfen", "SGB XI", "42a"),
    inpatientCare: right(
      "Leistungen bei vollstationärer Pflege",
      "SGB XI",
      "43",
    ),
    medicalHomeCare: right(
      "Häusliche Krankenpflege durch die Krankenkasse",
      "SGB V",
      "37",
    ),
    socialCare: right(
      "Hilfe zur Pflege durch den Sozialhilfeträger",
      "SGB XII",
      "61",
    ),
    privateCare: right(
      "Private Pflegepflichtversicherung einordnen",
      "SGB XI",
      "23",
    ),
    privateCareCourt: process(
      "Sozialrechtsweg für die Pflegepflichtversicherung",
      "SGG",
      "51",
    ),
    privateCareClaim: {
      ...process(
        "Leistungsklage bei einem Anspruch ohne Verwaltungsakt",
        "SGG",
        "54",
      ),
      paragraph: "5",
    },
    careObjection: process(
      "Widerspruch gegen den Pflegekassenbescheid",
      "SGG",
      "84",
      "Widerspruch gegen den Pflegekassenbescheid",
    ),
    careContract: right("Wohn- und Betreuungsvertrag einordnen", "WBVG", "1"),
    carePrice: right(
      "Entgelterhöhung im Wohn- und Betreuungsvertrag",
      "WBVG",
      "9",
    ),
    acuteCareLeave: right(
      "Kurzfristige Arbeitsverhinderung im Pflegefall",
      "PflegeZG",
      "2",
    ),
    careLeave: right("Pflegezeit für nahe Angehörige", "PflegeZG", "3"),
    familyCareLeave: right(
      "Familienpflegezeit durch Teilzeitarbeit",
      "FPfZG",
      "2",
    ),
    representation: right(
      "Betreuung, Vorsorgevollmacht und andere Hilfen",
      "BGB",
      "1814",
      "Betreuung bei Pflegebedarf prüfen",
    ),
    recognitionThird: right(
      "Pflegeabschluss aus einem Drittstaat anerkennen",
      "PflBG",
      "40",
    ),
    recognitionEU: right(
      "Pflegeabschluss aus EU, EWR oder Schweiz anerkennen",
      "PflBG",
      "41",
    ),
    professionalTitle: right(
      "Erlaubnis für die Berufsbezeichnung",
      "PflBG",
      "2",
    ),
    amlFine: right("Bußgeldtatbestand nach dem Geldwäschegesetz", "GwG", "56"),
  };

  const proceedings = {
    zivil: { label: "Zivilprozess", targets: ["civilClaim", "civilCourt"] },
    arb: {
      label: "Arbeitsgerichtliches Verfahren",
      targets: ["laborCourt", "laborTrial"],
    },
    fg: {
      label: "Finanzgerichtliches Verfahren",
      targets: ["taxAction", "taxObjection", "taxStay"],
    },
    sg: {
      label: "Sozialgerichtliches Verfahren",
      targets: ["socialClaim", "socialPrior", "socialInterim"],
    },
    vg: {
      label: "Verwaltungsgerichtliches Verfahren",
      targets: ["challenge", "requireAct", "stayAct", "interimAct"],
    },
    vergabe: {
      label: "Vergabenachprüfung oder Vergabebeschwerde",
      targets: ["tenderReview", "tenderAppeal", "threshold"],
    },
    bverfg: {
      label: "Verfassungsbeschwerde",
      targets: ["constitutional", "constitutionalTime"],
    },
    familie: {
      label: "Familiengerichtliches Verfahren",
      targets: ["familyMatter", "familyStart"],
    },
    nachlass: {
      label: "Nachlassverfahren beim Amtsgericht",
      targets: ["probate"],
    },
    straf: {
      label: "Strafverfahren",
      targets: ["investigation", "indictment", "trial"],
    },
    vollzug: {
      label: "Gerichtliche Entscheidung im Strafvollzug",
      targets: ["prisonReview", "prisonInterim"],
    },
    patent: {
      label: "Beschwerde in Patentsachen vor dem Bundespatentgericht",
      targets: ["patentAppeal", "patentFees"],
    },
    owi: {
      label: "Gerichtliches Bußgeldverfahren",
      targets: ["fineObjection", "fineTrial"],
    },
  };

  // A supplied fact narrows only the list of relevant legal questions. Cases
  // before an administrative body are distinct from subsequent court cases.
  const record = (id, label, procedure, targetKeys, options = {}) => ({
    id,
    label,
    procedure,
    targets: targetKeys,
    ...options,
  });
  const topicLabels = {
    migration: "Migration, Aufenthalt und Asyl",
    pflege: "Pflege, Pflegegrad und Angehörige",
    "ai-act": "KI-Verordnung und Hochrisiko-KI",
    geas: "Gemeinsames Europäisches Asylsystem (GEAS)",
  };
  const laterVg = {
    feeNote:
      "Gerichtskosten betreffen ein Verfahren vor dem Verwaltungsgericht. Für den Antrag bei einer Behörde oder Auslandsvertretung können eigene Gebühren anfallen.",
  };
  const asylumCourt = {
    feeNote:
      "Im Streit nach dem Asylgesetz ist die Gerichtskostenfreiheit nach § 83b AsylG zu prüfen. Im Kostenrechner den einschlägigen Befreiungstatbestand ausdrücklich auswählen. Eigene Anwaltskosten sind gesondert zu beurteilen.",
  };
  const socialCourt = {
    feeNote:
      "Für eine gerichtliche Auseinandersetzung bestimmt sich die Kostenfreiheit nach der Stellung der Beteiligten (§§ 183, 197a SGG). Die Auswahl eines Leistungsantrags bestätigt noch kein Gerichtsverfahren.",
  };
  const migrationAndCareCases = [
    {
      topics: ["migration"],
      label: "Aufenthalt, Familie und Freizügigkeit",
      cases: [
        record(
          "migration-nachzug",
          "Ein Ehegatte oder ein Kind möchte zur Familie nach Deutschland ziehen.",
          "vg",
          ["joinGerman", "joinSpouse", "joinChild", "euFamily", "requireAct"],
          laterVg,
        ),
        record(
          "migration-visum",
          "Für einen längeren Aufenthalt muss die Einreise vorbereitet werden.",
          "vg",
          ["visa", "generalPermit", "requireAct"],
          laterVg,
        ),
        record(
          "migration-trennung",
          "Eheleute haben sich getrennt. Der Aufenthalt des nachgezogenen Ehegatten ist offen.",
          "vg",
          ["afterSeparation", "extendStay", "pendingStay"],
          laterVg,
        ),
        record(
          "migration-freizuegigkeit",
          "Eine Person beruft sich auf Freizügigkeit in der EU.",
          "vg",
          ["euMovement", "euFamily", "euPermanent"],
          laterVg,
        ),
        record(
          "migration-titel",
          "Der Aufenthaltstitel läuft aus oder ein unbefristeter Aufenthalt wird angestrebt.",
          "vg",
          ["extendStay", "pendingStay", "permanentStay", "requireAct"],
          laterVg,
        ),
        record(
          "migration-einbuergerung",
          "Es geht um Einbürgerung oder die Staatsangehörigkeit eines in Deutschland geborenen Kindes.",
          "vg",
          ["citizenship", "citizenshipAtBirth", "requireAct"],
          laterVg,
        ),
        record(
          "migration-ausreise",
          "Eine Person soll ausreisen oder kann derzeit nicht abgeschoben werden.",
          "vg",
          [
            "leave",
            "removal",
            "tolerate",
            "humanitarianStay",
            "stayAct",
            "interimAct",
          ],
          laterVg,
        ),
      ],
    },
    {
      topics: ["migration"],
      label: "Ausbildung, Studium und Arbeit",
      cases: [
        record(
          "migration-ausbildung",
          "Eine betriebliche Berufsausbildung ist geplant.",
          "vg",
          ["training", "requireAct"],
          laterVg,
        ),
        record(
          "migration-studium",
          "Eine Person möchte zum Studium nach Deutschland kommen.",
          "vg",
          ["study", "visa", "generalPermit"],
          laterVg,
        ),
        record(
          "migration-suche",
          "Eine Person möchte in Deutschland eine qualifizierte Beschäftigung suchen.",
          "vg",
          ["jobSearch", "skilledTrade", "academicWork"],
          laterVg,
        ),
        record(
          "migration-fachkraft",
          "Eine Fachkraft hat ein Arbeitsplatzangebot.",
          "vg",
          ["skilledTrade", "academicWork", "blueCard", "requireAct"],
          laterVg,
        ),
      ],
    },
    {
      topics: ["migration"],
      label: "Asylantrag, Schutz und Rechtsschutz",
      cases: [
        record(
          "migration-gruppenschutz",
          "Eine vertriebene Person fragt nach vorübergehendem Schutz aufgrund einer EU-Aufnahmeentscheidung.",
          "vg",
          ["temporaryProtection", "generalPermit", "requireAct"],
          laterVg,
        ),
        record(
          "asylg-antrag",
          "Eine Person sucht Schutz oder hat bereits einen Asylantrag gestellt.",
          "vg",
          ["asylumRules", "asylumApply", "protection"],
          asylumCourt,
        ),
        record(
          "asylg-schutz",
          "Wegen Verfolgung oder ernsthaften Schadens wird internationaler Schutz benötigt.",
          "vg",
          [
            "asylumRules",
            "protection",
            "refugeeStatus",
            "subsidiaryStatus",
            "domesticProtection",
            "asylumClaim",
          ],
          asylumCourt,
        ),
        record(
          "asylg-bescheid",
          "Ein ablehnender Asylbescheid wurde zugestellt.",
          "vg",
          ["asylumRules", "asylumClaim", "asylumInterim", "protection"],
          asylumCourt,
        ),
        record(
          "asylg-ueberstellung",
          "Die Überstellung in einen anderen Staat ist angeordnet.",
          "vg",
          ["asylumRules", "transferInterim", "asylumClaim"],
          asylumCourt,
        ),
      ],
    },
    {
      topics: ["migration"],
      label: "Leistungen nach dem Asylbewerberleistungsgesetz",
      cases: [
        record(
          "asylblg-antrag",
          "Es geht um Unterstützung für den Lebensunterhalt oder einen besonderen Bedarf.",
          "sg",
          ["asylumBenefits", "asylumLongStay", "asylumOther", "socialClaim"],
          socialCourt,
        ),
        record(
          "asylblg-gesundheit",
          "Medizinische Hilfe oder eine Leistung bei Schwangerschaft wird benötigt.",
          "sg",
          ["asylumHealth", "asylumOther", "asylumBenefits", "socialInterim"],
          socialCourt,
        ),
        record(
          "asylblg-bescheid",
          "Ein Bescheid über Leistungen nach dem AsylbLG wird angegriffen.",
          "sg",
          ["socialPrior", "socialClaim", "socialInterim", "asylumBenefits"],
          socialCourt,
        ),
      ],
    },
    {
      topics: ["pflege"],
      label: "Pflegegrad, Antrag und Bescheid",
      cases: [
        record(
          "pflege-antrag",
          "Bei der gesetzlichen Pflegekasse ist ein erster Antrag oder eine Höherstufung geplant.",
          "sg",
          [
            "careNeed",
            "careApplication",
            "careAssessment",
            "careGrade",
            "counseling",
          ],
          socialCourt,
        ),
        record(
          "pflege-bescheid",
          "Die gesetzliche Pflegekasse hat einen Pflegegrad abgelehnt oder zu niedrig festgesetzt.",
          "sg",
          ["careGrade", "careObjection", "socialClaim", "socialInterim"],
          socialCourt,
        ),
        record(
          "pflege-privat",
          "Die private Pflegepflichtversicherung lehnt eine Leistung ab.",
          "sg",
          ["privateCare", "privateCareCourt", "privateCareClaim"],
          {
            feeNote:
              "Streit über Leistungen der privaten Pflegepflichtversicherung gehört nach § 51 Abs. 1 Nr. 2 SGG vor das Sozialgericht. Bei den Gerichtskosten die Beteiligtenstellung nach §§ 183, 197a SGG wählen. Für private Zusatzversicherungen ist der Vertrag gesondert einzuordnen.",
          },
        ),
      ],
    },
    {
      topics: ["pflege"],
      label: "Pflege zu Hause, Vertretung der Pflegeperson und Heim",
      cases: [
        record(
          "pflege-zuhause",
          "Angehörige oder ein Pflegedienst übernehmen die häusliche Pflege.",
          "sg",
          ["cashCare", "homeCare", "combinedCare", "relief", "careEquipment"],
          socialCourt,
        ),
        record(
          "pflege-vertretung",
          "Die Pflegeperson fällt aus oder die Versorgung zu Hause ist vorübergehend unmöglich.",
          "sg",
          ["substituteCare", "shortCare", "careBudget"],
          socialCourt,
        ),
        record(
          "pflege-stationaer",
          "Die Person zieht ins Pflegeheim oder kann die ungedeckten Kosten nicht tragen.",
          "sg",
          ["inpatientCare", "careHomeAllowance", "socialCare", "socialClaim"],
          socialCourt,
        ),
        record(
          "pflege-krankenpflege",
          "Zu Hause werden ärztlich verordnete Pflegeleistungen benötigt.",
          "sg",
          ["medicalHomeCare", "careNeed", "homeCare", "socialClaim"],
          socialCourt,
        ),
      ],
    },
    {
      topics: ["pflege"],
      label: "Pflegende Angehörige, Vertretung und Heimvertrag",
      cases: [
        record(
          "pflege-arbeitszeit",
          "Ich muss die Arbeit wegen der Pflege eines Angehörigen unterbrechen oder reduzieren.",
          "arb",
          ["acuteCareLeave", "careLeave", "familyCareLeave", "laborCourt"],
        ),
        record(
          "pflege-unterstuetzungsgeld",
          "Wegen einer akuten Pflegesituation sind Einkünfte aus Arbeit ausgefallen.",
          "sg",
          ["careSupportPay", "socialClaim"],
          socialCourt,
        ),
        record(
          "pflege-heimvertrag",
          "Das Pflegeheim ändert das Entgelt oder der Vertrag soll geprüft werden.",
          "zivil",
          ["careContract", "carePrice", "civilClaim"],
        ),
        record(
          "pflege-betreuung",
          "Die betroffene Person braucht Unterstützung bei rechtlichen Entscheidungen.",
          null,
          ["representation"],
          {
            feeNote:
              "Für eine gerichtliche Betreuung ist das Betreuungsgericht zuständig. Die Gebühren richten sich nach dem GNotKG. Für diesen Fall ist kein Betreuungskostentarif hinterlegt.",
          },
        ),
      ],
    },
    {
      topics: ["migration", "pflege"],
      label: "Pflege und Aufenthalt über Grenzen hinweg",
      cases: [
        record(
          "migration-pflege-familie",
          "Wegen der Pflege eines Angehörigen wird ein Nachzug in die Familie erwogen.",
          "vg",
          ["joinHardship", "joinGerman", "euFamily", "requireAct"],
          laterVg,
        ),
        record(
          "migration-pflege-bleiberecht",
          "Eine langjährig geduldete Person pflegt Angehörige und möchte bleiben.",
          "vg",
          ["integratedStay", "tolerate", "requireAct"],
          laterVg,
        ),
        record(
          "asylblg-pflege",
          "Bei einer nach dem AsylbLG leistungsberechtigten Person entsteht Pflegebedarf.",
          "sg",
          ["asylumOther", "asylumLongStay", "asylumHealth", "socialInterim"],
          socialCourt,
        ),
        record(
          "migration-pflege-qualifikation",
          "Eine Pflegekraft möchte mit einem ausländischen Abschluss in Deutschland arbeiten.",
          "vg",
          [
            "recognitionThird",
            "recognitionEU",
            "professionalTitle",
            "qualification",
            "skilledTrade",
            "requireAct",
          ],
          {
            feeNote:
              "Berufszulassung und ein erforderlicher Aufenthaltstitel sind eigene Entscheidungen. Die Gerichtskosten beziehen sich auf das konkret angegriffene Verfahren.",
          },
        ),
      ],
    },
  ];
  const examples = [
    ...migrationAndCareCases,
    {
      label: "Einstufung und Geltungsbeginn",
      topics: ["ai-act"],
      cases: [
        record(
          "ai-act-hochrisiko-frist",
          "Ein Unternehmen führt Software zur Vorauswahl von Bewerbungen ein. Ab wann gelten die Hochrisiko-Pflichten?",
          null,
          ["aiTiming", "aiRisk", "aiExisting"],
          {
            feeNote:
              "Für die Einstufung und den Geltungsbeginn ist kein Gerichtsverfahren angegeben.",
          },
        ),
      ],
    },
    {
      label: "Zeitlicher Übergang und Zuständigkeit",
      topics: ["geas", "migration"],
      cases: [
        record(
          "geas-stichtag",
          "Mein Schutzantrag wurde am 11. Juni 2026 registriert und am 12. Juni 2026 eingereicht. Welches Recht gilt?",
          null,
          ["geasLodging", "geasRegistration", "asylumRules"],
          {
            feeNote:
              "Der Stichtag betrifft das Verfahren über den Schutzantrag. Für eine Kostenprüfung ist die konkrete gerichtliche Streitigkeit zu bestimmen.",
          },
        ),
        record(
          "geas-aussengrenze",
          "Nach dem Überschreiten einer Außengrenze soll ich überprüft werden. Welche Regeln gelten?",
          null,
          ["geasScreening", "geasVulnerability"],
        ),
        record(
          "geas-aufnahmebedarf",
          "Ich habe Schutz beantragt und brauche wegen meiner Gesundheit eine geeignete Unterkunft. Welche Aufnahmebedingungen gelten?",
          null,
          ["geasReception", "asylumBenefits"],
          {
            feeNote:
              "Für einen Streit über Unterbringung oder Leistungen zuerst die nationale Rechtsgrundlage prüfen. Bei AsylbLG-Leistungen kommt der Sozialrechtsweg in Betracht.",
          },
        ),
        record(
          "geas-asylbescheid",
          "Das Bundesamt hat meinen Schutzantrag abgelehnt. Ich möchte den Bescheid vor dem Verwaltungsgericht anfechten.",
          "vg",
          ["asylumClaim", "asylumInterim", "geasLodging"],
          asylumCourt,
        ),
      ],
    },
    {
      label: "KI im Asylverfahren",
      topics: ["ai-act", "geas"],
      cases: [
        record(
          "ai-act-asylverfahren",
          "Eine Asylbehörde will Software zur Bewertung von Angaben eines Antragstellers einsetzen. Welche KI-Regeln greifen?",
          null,
          ["aiAsylum", "aiTiming", "geasLodging"],
          {
            feeNote:
              "Für den geplanten Einsatz ist kein gerichtliches Verfahren angegeben. Eine spätere Klage gegen einen Asylbescheid und Rechtsschutz gegen eine Aufsichtsmaßnahme haben unterschiedliche Kostenregeln.",
          },
        ),
      ],
    },
    {
      label: "Wohnungseigentum und Eigentümergemeinschaft",
      cases: [
        record(
          "weg-beschluss",
          "Die Gemeinschaft hat eine Sanierung beschlossen. Ich halte die Einladung zur Versammlung für fehlerhaft.",
          "zivil",
          ["wegChallenge", "wegCourt"],
        ),
        record(
          "weg-einsicht",
          "Als Wohnungseigentümer möchte ich Rechnungen und Verträge der Gemeinschaft einsehen. Die Verwaltung lehnt ab.",
          "zivil",
          ["wegInspection", "civilClaim"],
          {
            feeNote:
              "Über die Klage eines Wohnungseigentümers gegen die Gemeinschaft auf Einsicht entscheidet das Amtsgericht am Ort des Grundstücks (§ 43 Abs. 2 Nr. 2 WEG, § 23 Nr. 2 Buchst. c GVG).",
          },
        ),
        record(
          "weg-ladestation",
          "Ich möchte an meinem Stellplatz eine Ladestation anbringen. Die Gemeinschaft verweigert den beantragten Beschluss.",
          "zivil",
          ["wegAlteration", "wegReplacement", "wegCourt"],
        ),
      ],
    },
    {
      label: "Benachteiligung bei Bewerbung, Einkauf oder Dienstleistung",
      cases: [
        record(
          "agg-bewerbung",
          "Ein privates Unternehmen hat meine Bewerbung abgelehnt. Die Absage nimmt auf mein Alter Bezug.",
          "arb",
          [
            "aggJobCompensation",
            "aggJobDamages",
            "aggJobProhibition",
            "laborCourt",
            "aggJobActionTime",
          ],
        ),
        record(
          "agg-zugang",
          "Ein Fitnessstudio lehnt meine Mitgliedschaft ab. Ich vermute einen Zusammenhang mit meiner Behinderung.",
          "zivil",
          [
            "aggRemoval",
            "aggInjunction",
            "aggCivilCompensation",
            "aggCivilProhibition",
            "civilClaim",
          ],
        ),
        record(
          "agg-hotel",
          "Ein Hotel verweigert mir wegen meiner ethnischen Herkunft ein Zimmer. Die Ersatzbuchung kostet mehr.",
          "zivil",
          ["aggCivilDamages", "aggCivilCompensation", "aggCivilProhibition", "civilClaim"],
        ),
      ],
    },
    {
      label: "Kauf, Zahlung oder Rückzahlung",
      cases: [
        record("kaufpreis", "Der Verkäufer wartet auf das Geld.", "zivil", [
          "price",
          "civilClaim",
          "civilCourt",
        ]),
        record(
          "kaufgegenstand",
          "Die gekaufte Sache fehlt oder hat einen Mangel.",
          "zivil",
          ["deliver", "repair", "civilClaim"],
        ),
        record(
          "zahlung",
          "Eine Zahlung soll vom Empfänger zurückgefordert werden.",
          "zivil",
          ["refund", "civilClaim"],
        ),
      ],
    },
    {
      label: "Arbeitsplatz, Kündigung oder Lohn",
      cases: [
        record(
          "kuendigung",
          "Eine Kündigung des Arbeitsverhältnisses liegt vor.",
          "arb",
          [
            "termination",
            "employer",
            "dismissalTime",
            "laborCourt",
            "laborTrial",
          ],
        ),
        record(
          "lohn",
          "Der Arbeitgeber zahlt die vereinbarte Vergütung nicht.",
          "arb",
          ["salary", "worker", "laborCourt", "laborTrial"],
        ),
      ],
    },
    {
      label: "Steuerbescheid oder Steuererstattung",
      cases: [
        record(
          "steuererstattung",
          "Eine Steuerzahlung soll mangels Rechtsgrund zurückerstattet werden.",
          "fg",
          ["taxRefund", "taxAction", "taxObjection"],
        ),
        record(
          "steuerbescheid",
          "Ich möchte eine Entscheidung des Finanzamts angreifen.",
          "fg",
          ["taxAction", "taxObjection", "taxStay"],
        ),
      ],
    },
    {
      label: "Sozialleistungen oder Rente",
      cases: [
        record(
          "rentenantrag",
          "Es geht um eine Rente wegen Erwerbsminderung.",
          "sg",
          ["pensionPartial", "pensionFull", "socialClaim", "socialInterim"],
        ),
        record(
          "sozialbescheid",
          "Ein anderer Sozialbescheid soll überprüft werden.",
          "sg",
          ["socialClaim", "socialPrior", "socialInterim"],
        ),
      ],
    },
    {
      label: "Bescheid oder Untätigkeit einer Behörde",
      cases: [
        record(
          "behoerdenanordnung",
          "Die Behörde hat eine belastende Anordnung erlassen.",
          "vg",
          ["officialAct", "hearing", "challenge", "stayAct"],
        ),
        record(
          "erlaubnisantrag",
          "Eine beantragte Entscheidung wird abgelehnt oder bleibt aus.",
          "vg",
          ["requireAct", "interimAct"],
        ),
      ],
    },
    {
      label: "Öffentliche Auftragsvergabe",
      cases: [
        record(
          "unterschwelle",
          "Ein Liefer- oder Dienstleistungsauftrag unterhalb der EU-Schwelle steht zur Vergabe.",
          "vergabe",
          ["belowThreshold", "tenderMethod", "threshold"],
          {
            feeNote:
              "Bei Unterschwellenvergaben hängen Rechtsschutz und mögliche Kosten vom konkreten Verfahren und Landesrecht ab.",
          },
        ),
        record(
          "vergabekammer",
          "Ein Bieter erwägt einen Antrag bei der Vergabekammer.",
          "vergabe",
          ["threshold", "tenderReview", "tenderAppeal"],
          {
            feeNote:
              "Die Vergabekammer erhebt Verwaltungsgebühren. Gerichtskosten können bei der Beschwerde vor dem Oberlandesgericht entstehen.",
          },
        ),
        record(
          "vergabebeschwerde",
          "Eine Entscheidung der Vergabekammer soll vor das Oberlandesgericht.",
          "vergabe",
          ["tenderAppeal", "tenderReview"],
        ),
      ],
    },
    {
      label: "Grundrechte und Verfassungsbeschwerde",
      cases: [
        record(
          "grundrechtsschutz",
          "Gegen staatliches Handeln wird verfassungsgerichtlicher Rechtsschutz erwogen.",
          "bverfg",
          ["constitutional", "constitutionalTime", "courtAccess"],
        ),
        record(
          "rechtlichesgehoer",
          "Das Gericht soll entscheidendes Vorbringen übergangen haben.",
          "bverfg",
          ["judicialHearing", "constitutional", "constitutionalTime"],
        ),
      ],
    },
    {
      label: "Unterhalt, Scheidung oder Erbschaft",
      cases: [
        record("unterhalt", "Ein Verwandter verlangt Unterhalt.", "familie", [
          "familySupport",
          "familyMatter",
          "familyStart",
        ]),
        record(
          "scheidung",
          "Ein Ehegatte möchte die Scheidung beantragen.",
          "familie",
          ["divorce", "familyMatter", "familyStart"],
        ),
        record(
          "erbschein",
          "Nach einem Todesfall sind die Erbfolge oder der Erbschein zu klären.",
          "nachlass",
          ["inheritance", "childHeir", "probate"],
        ),
      ],
    },
    {
      label: "Straftat, Anzeige oder Anklage",
      cases: [
        record(
          "diebstahl",
          "Eine Person soll eine fremde Sache weggenommen haben.",
          "straf",
          ["theft", "investigation", "indictment"],
        ),
        record(
          "betrug",
          "Eine Person soll durch falsche Angaben Geld erlangt haben.",
          "straf",
          ["fraud", "investigation", "indictment"],
        ),
        record(
          "vollzugsmassnahme",
          "Eine Maßnahme im Strafvollzug soll gerichtlich überprüft werden.",
          "vollzug",
          ["prisonReview", "prisonInterim"],
        ),
        record(
          "anklage",
          "Nach Ermittlungen steht eine Anklage oder Hauptverhandlung im Raum.",
          "straf",
          ["indictment", "trial"],
        ),
      ],
    },
    {
      label: "Bußgeld oder Ordnungswidrigkeit",
      cases: [
        record(
          "bussgeldbescheid",
          "Ein Bußgeldbescheid ist zugegangen.",
          "owi",
          ["fineObjection", "fine", "fineTrial"],
        ),
        record(
          "bussgeldgericht",
          "Nach einem Einspruch liegt die Sache beim Gericht.",
          "owi",
          ["fineTrial", "fine"],
        ),
      ],
    },
    {
      label: "Bankgeschäfte, Zahlungsdienste oder Finanzaufsicht",
      cases: [
        record(
          "finanzerlaubnis",
          "Ein Unternehmen möchte eine Finanzdienstleistung anbieten.",
          "vg",
          ["bankPermit", "payments", "securities", "requireAct"],
          {
            feeNote:
              "Der Kostenbereich betrifft ein mögliches gerichtliches Verfahren über die Erlaubnis.",
          },
        ),
        record(
          "finanzaufsicht",
          "Die Aufsicht will laufende Bankgeschäfte untersagen.",
          "vg",
          ["ceaseBank", "officialAct", "challenge", "stayAct"],
        ),
      ],
    },
    {
      label: "Kundenprüfung, Geldwäscheverdacht oder Aufsicht nach dem GwG",
      cases: [
        record(
          "kundenpruefung",
          "Es geht um die Kundenprüfung oder die Person hinter einer Gesellschaft.",
          "vg",
          ["amlCheck", "beneficialOwner"],
          {
            feeNote:
              "Gerichtskosten lassen sich für einen konkreten Rechtsstreit einordnen. Bei einer reinen Kundenprüfung ist noch kein Gerichtsverfahren benannt.",
            clarifyCourt: true,
          },
        ),
        record(
          "verdachtsmeldung",
          "Bei einer Transaktion stellt sich die Frage nach einer Meldung an die FIU.",
          "vg",
          ["report", "reported"],
          {
            feeNote:
              "Eine Meldung an die FIU ist kein Gerichtsverfahren. Wählen Sie für eine Kostenprüfung das tatsächlich betroffene Verfahren.",
            clarifyCourt: true,
          },
        ),
        record(
          "gwgbussgeld",
          "Wegen einer Pflichtverletzung nach dem GwG wurde ein Bußgeld verhängt.",
          "owi",
          ["amlFine", "fineObjection", "fineTrial"],
        ),
      ],
    },
  ];

  const scopes = {
    civil: "Zivil- und Wirtschaftsrecht",
    public: "Öffentliches Recht und Aufsicht",
    criminal: "Strafrecht und Strafverfahren",
    aml: "Geldwäscheprävention",
  };
  const modes = {
    law: "Rechtsfrage prüfen",
    costs: "Nur Gerichtskosten",
    both: "Rechtsfrage und Gerichtskosten",
  };
  const model = () => window.KlickModell;

  function resolve(key) {
    const t = targets[key];
    const paths = model().paths(t.law, t.id);
    let index;
    if (t.title) index = paths.findIndex((p) => p.title === t.title);
    else if (t.paragraph) {
      const loc = "§ " + t.id + " Abs. " + t.paragraph + " " + t.law;
      index = paths.findIndex((p) => p.sourceLabel === loc);
    } else index = model().defaultIndex(t.law, t.id);
    if (!paths[index])
      throw new Error(
        "Prüfziel fehlt: " + t.law + " " + t.id + " · " + t.label,
      );
    return {
      label: t.label,
      law: t.law,
      id: t.id,
      variant: index,
      scope: model().scope(t.law),
    };
  }

  function result(context, mode, key, court) {
    if (!Object.hasOwn(modes, mode) || !context.targets.includes(key))
      throw new Error("Ungültiges Startziel");
    const procedure = court || context.procedure;
    if (procedure !== null && !Object.hasOwn(proceedings, procedure))
      throw new Error("Unbekanntes Verfahren");
    return {
      ...resolve(key),
      mode,
      procedure,
      topic: context.id,
      topicLabel: context.label,
      feeNote: context.feeNote || "",
      companions: context.targets.filter((k) => k !== key).map(resolve),
    };
  }

  const mounts = new WeakMap();
  function mount(container, options) {
    let session = mounts.get(container);
    if (session) {
      session.options = options;
      return session.api;
    }
    session = { options, stack: [{ screen: "home" }] };
    mounts.set(container, session);
    const doc = container.ownerDocument;
    const el = (tag, cls, text) => {
      const item = doc.createElement(tag);
      if (cls) item.className = cls;
      if (text) item.textContent = text;
      return item;
    };
    const button = (text, action, className = "semantik-choice") => {
      const b = el("button", className, text);
      b.type = "button";
      b.addEventListener("click", action);
      return b;
    };

    function show(page) {
      session.stack.push(page);
      render(true);
    }
    function reset(focus = false) {
      session.stack = [{ screen: "home" }];
      render(focus);
    }
    function openTopic(topic, focus = false) {
      if (!Object.hasOwn(topicLabels, topic)) return false;
      session.stack = [{ screen: "home" }, { screen: "examples", topic }];
      render(focus);
      return true;
    }
    function finish(payload) {
      reset();
      session.options.onOpen(payload);
    }
    function chooseMode(context, mode, court) {
      if (mode !== "law" && context.clarifyCourt && !court) {
        show({ screen: "clarifyCourt", context, mode });
      } else if (mode === "costs" || context.targets.length === 1) {
        finish(result(context, mode, context.targets[0], court));
      } else show({ screen: "target", context, mode, court });
    }

    function render(focus = false) {
      const page = session.stack.at(-1);
      const box = el("section", "semantikstart");
      const title = el("h1", "semantik-title");
      title.tabIndex = -1;
      const list = el("div", "semantik-options");
      const prompts = {
        home: "Einstieg wählen", examples: "Situation wählen", facts: "Sachverhalt auswählen",
        proceedings: "Verfahren wählen", mode: "Prüfziel wählen", clarifyCourt: "Verfahren wählen",
        target: "Rechtsfrage wählen", norm: "Gesetz wählen",
      };
      const pointer = el("p", "auswahl-zeiger", prompts[page.screen]);
      list.append(pointer);
      let subtitle;
      if (page.screen === "home") {
        title.textContent = "Womit möchten Sie beginnen?";
        list.append(
          button("Ich kenne den Sachverhalt", () =>
            show({ screen: "examples" }),
          ),
          button("Ich kenne das Verfahren", () =>
            show({ screen: "proceedings" }),
          ),
          button("Ich kenne das Gesetz oder die Norm", () =>
            show({ screen: "norm" }),
          ),
          button("Ich möchte nur Gerichtskosten berechnen", () =>
            show({ screen: "proceedings", mode: "costs" }),
          ),
        );
        for (const [topic, label] of Object.entries(topicLabels))
          list.append(button(label, () => openTopic(topic, true)));
        const further = el("details", "semantik-areas");
        further.append(
          el("summary", "", "Geführter Einstieg nach Rechtsbereich"),
        );
        for (const [scope, name] of Object.entries(scopes)) {
          const a = el("a", "semantik-link", name);
          a.href = "#start-" + scope;
          if (session.options.onGuide)
            a.addEventListener("click", (event) => {
              if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                event.button > 0
              )
                return;
              event.preventDefault();
              session.options.onGuide(scope);
            });
          further.append(a);
        }
        box.append(title, list, further);
      } else if (page.screen === "examples") {
        title.textContent =
          topicLabels[page.topic] || "Worum geht es in Ihrem Fall?";
        if (!page.topic)
          for (const [topic, label] of Object.entries(topicLabels))
            list.append(
              button(label, () => show({ screen: "examples", topic })),
            );
        const groups = page.topic
          ? examples.filter((group) => group.topics?.includes(page.topic))
          : examples.filter((group) => !group.topics);
        for (const group of groups)
          list.append(
            button(group.label, () => show({ screen: "facts", group })),
          );
      } else if (page.screen === "facts") {
        title.textContent = "Was ist konkret passiert?";
        subtitle = page.group.label;
        for (const context of page.group.cases)
          list.append(
            button(context.label, () => show({ screen: "mode", context })),
          );
      } else if (page.screen === "proceedings") {
        title.textContent =
          page.mode === "costs"
            ? "Für welches Verfahren möchten Sie Gerichtskosten prüfen?"
            : "Welches Verfahren ist gemeint?";
        for (const [procedure, entry] of Object.entries(proceedings)) {
          const context = { ...entry, procedure, id: "verfahren-" + procedure };
          list.append(
            button(entry.label, () =>
              page.mode === "costs"
                ? chooseMode(context, "costs")
                : show({ screen: "mode", context }),
            ),
          );
        }
      } else if (page.screen === "mode") {
        title.textContent = "Was möchten Sie für diesen Fall klären?";
        subtitle = page.context.label;
        if (page.context.feeNote)
          box.append(el("p", "semantik-note", page.context.feeNote));
        for (const [mode, name] of Object.entries(modes))
          list.append(button(name, () => chooseMode(page.context, mode)));
      } else if (page.screen === "clarifyCourt") {
        title.textContent =
          "Für welches Verfahren möchten Sie Gerichtskosten prüfen?";
        subtitle = page.context.label;
        for (const [court, label] of [
          [
            "vg",
            "Verwaltungsgerichtliches Verfahren gegen eine Aufsichtsmaßnahme",
          ],
          ["owi", "Gerichtliches Bußgeldverfahren"],
        ]) {
          list.append(
            button(label, () => chooseMode(page.context, page.mode, court)),
          );
        }
        list.append(
          button("Kein Gerichtsverfahren angegeben · Rechtsfrage prüfen", () =>
            chooseMode(page.context, "law"),
          ),
        );
      } else if (page.screen === "target") {
        title.textContent = "Welche Rechtsfrage steht im Vordergrund?";
        subtitle = [page.context.label, modes[page.mode]];
        for (const kind of ["Sachfrage", "Verfahrensfrage"]) {
          const filtered = page.context.targets.filter(
            (k) => targets[k].kind === kind,
          );
          if (!filtered.length) continue;
          const section = el("div", "semantik-targets");
          section.append(
            el(
              "h2",
              "semantik-subhead",
              kind === "Sachfrage"
                ? "Materielles Recht"
                : "Verfahren und Rechtsschutz",
            ),
          );
          for (const key of filtered) {
            const t = targets[key];
            section.append(
              button(t.label + " · " + model().citation(t.law, t.id), () =>
                finish(result(page.context, page.mode, key, page.court)),
              ),
            );
          }
          list.append(section);
        }
      } else if (page.screen === "norm") {
        title.textContent = "Welche Vorschrift möchten Sie öffnen?";
        const lawLabel = el("label", "semantik-field", "Gesetz");
        const lawSelect = el("select");
        const normLabel = el("label", "semantik-field", "Vorschrift");
        const normSelect = el("select");
        const option = (value, label) => {
          const o = el("option", "", label);
          o.value = value;
          return o;
        };
        lawSelect.append(option("", "Gesetz auswählen"));
        for (const [law, entry] of Object.entries(model().laws))
          lawSelect.append(option(law, law + " · " + entry.title));
        normSelect.append(option("", "Vorschrift auswählen"));
        normSelect.disabled = true;
        lawLabel.append(lawSelect);
        normLabel.append(normSelect);
        const open = button(
          "Vorschrift öffnen",
          () => {
            const law = lawSelect.value,
              id = normSelect.value;
            if (!model().lookup(law, id)) return;
            finish({
              law,
              id,
              variant: model().defaultIndex(law, id),
              scope: model().scope(law),
              mode: "law",
              procedure: null,
              topic: null,
              companions: [],
            });
          },
          "semantik-open",
        );
        open.disabled = true;
        function markNext() {
          const current = !lawSelect.value ? lawSelect : !normSelect.value ? normSelect : open;
          for (const control of [lawSelect, normSelect, open])
            control.ariaCurrent = control === current ? "step" : "false";
          pointer.textContent = current === lawSelect ? "Gesetz wählen" :
            current === normSelect ? "Vorschrift wählen" : "Vorschrift öffnen";
        }
        function showNorms() {
          const entry = model().laws[lawSelect.value];
          normSelect.replaceChildren(option("", "Vorschrift auswählen"));
          normSelect.disabled = !entry;
          open.disabled = true;
          if (entry)
            for (const n of entry.norms) {
              const name =
                n.title && n.title !== "Ohne amtliche Überschrift"
                  ? " · " + n.title
                  : "";
              normSelect.append(
                option(n.id, model().citation(lawSelect.value, n.id) + name),
              );
            }
        }
        lawSelect.addEventListener("change", () => {
          page.lawSelection = lawSelect.value;
          page.normSelection = "";
          showNorms();
          markNext();
        });
        normSelect.addEventListener("change", () => {
          page.normSelection = normSelect.value;
          open.disabled = !normSelect.value;
          markNext();
        });
        if (page.lawSelection) {
          lawSelect.value = page.lawSelection;
          showNorms();
          normSelect.value = page.normSelection || "";
          open.disabled = !normSelect.value;
        }
        markNext();
        list.append(lawLabel, normLabel, open);
      }
      if (page.screen !== "home") {
        box.prepend(title);
        if (subtitle) {
          const previous = el("p", "semantik-context auswahl-gewaehlt");
          for (const label of [].concat(subtitle)) previous.append(el("span", "", label));
          box.prepend(previous);
        }
        box.append(
          list,
          button(
            "Zurück",
            () => {
              session.stack.pop();
              if (session.stack.length === 1 && session.options.onHome?.()) return;
              render(true);
            },
            "semantik-back",
          ),
        );
      }
      container.replaceChildren(box);
      if (focus) title.focus({ preventScroll: true });
    }
    session.api = {
      reset,
      openTopic,
      openScreen(screen) {
        if (!["examples", "proceedings", "norm"].includes(screen))
          return reset();
        session.stack = [{ screen: "home" }, { screen }];
        render();
      },
      resumeFrom(element) {
        const other = mounts.get(element);
        if (other) {
          session.stack = other.stack.map((page) => ({ ...page }));
          render();
        }
      },
    };
    reset();
    return session.api;
  }
  window.SemantikStart = {
    mount,
    reset: (element) => mounts.get(element)?.api.reset(true),
    proceedings,
    topicLabels,
    examples,
    targets,
    resolve,
    result,
  };
})();
