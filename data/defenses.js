// Jedes Merkmal ist positiv formuliert in Bezug auf den Erfolg der Gegenprüfung.
window.BGB_DEFENSES = (() => {
  const merkmal = (label, question, ref) => ({ label, question, ref });

  return [
    {
      id: "362",
      title: "Erfüllung (§ 362 BGB)",
      obersatz: "Die geltend gemachte Forderung könnte durch Bewirken der geschuldeten Leistung erloschen sein.",
      conclusion: "Die Forderung ist in Höhe der ihr zugeordneten Leistung durch Erfüllung erloschen.",
      checks: [
        merkmal("Geschuldete Leistung bewirkt", "Welchen geschuldeten Erfolg hat die Leistung wann und in welchem Umfang herbeigeführt?", "362"),
        merkmal("Wirksamer Leistungsempfang", "Hat der Gläubiger die Leistung wirksam empfangen oder wirkt die Leistung an einen Dritten gegenüber dem Gläubiger?", "362"),
        merkmal("Zuordnung zur Forderung", "Welcher Teil der Leistung entfällt auf die eingeklagte Forderung? Bei mehreren Schulden sind Tilgungsbestimmung und gesetzliche Tilgungsreihenfolge zu prüfen.", "366")
      ]
    },
    {
      id: "387",
      title: "Aufrechnung (§§ 387 ff. BGB)",
      obersatz: "Die geltend gemachte Forderung könnte durch Aufrechnung mit einer Gegenforderung ganz oder teilweise erloschen sein.",
      conclusion: "Beide Forderungen gelten rückwirkend ab Eintritt der Aufrechnungslage als erloschen, soweit sie sich decken.",
      checks: [
        merkmal("Gegenseitigkeit", "Welche Gegenforderung steht dem Aufrechnenden gegen den Inhaber der Hauptforderung zu? Greift eine gesetzliche Ausnahme, etwa bei Abtretung?", "387"),
        merkmal("Gleichartigkeit", "Sind die geschuldeten Leistungen ihrem Gegenstand nach gleichartig?", "387"),
        merkmal("Durchsetzbare Gegenforderung", "Kann der Aufrechnende die fällige Gegenforderung durchsetzen? Bei Verjährung ist die Sonderregel des § 215 zu prüfen.", "390"),
        merkmal("Erfüllbare Hauptforderung", "Kann der Aufrechnende die ihm obliegende Leistung bereits bewirken?", "387"),
        merkmal("Wirksame Aufrechnungserklärung", "Mit welcher Erklärung gegenüber dem anderen Teil wurde die Gegenforderung zur Aufrechnung gestellt?", "388"),
        merkmal("Aufrechnung zulässig", "Ist die Aufrechnung nach Gesetz und Vertrag zulässig, insbesondere mit Blick auf §§ 393 und 394?", "393")
      ]
    },
    {
      id: "397",
      title: "Erlass (§ 397 Abs. 1 BGB)",
      obersatz: "Die Forderung könnte durch einen Erlassvertrag zwischen Gläubiger und Schuldner erloschen sein.",
      conclusion: "Die Forderung ist in dem vom Erlassvertrag erfassten Umfang erloschen.",
      checks: [
        merkmal("Einigung über den Erlass", "Aus welchen Erklärungen beider Seiten ergibt sich eine Einigung über die endgültige Aufhebung der Schuld?", "397"),
        merkmal("Wirksamkeit und Reichweite", "Ist die Einigung wirksam und erfasst sie gerade den geltend gemachten Anspruch im behaupteten Umfang?", "397")
      ]
    },
    {
      id: "142",
      title: "Anfechtung (§ 142 Abs. 1 BGB)",
      obersatz: "Die Grundlage des geltend gemachten Anspruchs könnte durch wirksame Anfechtung rückwirkend entfallen sein.",
      conclusion: "Das angefochtene Rechtsgeschäft gilt grundsätzlich von Anfang an als nichtig. Ansprüche auf Rückabwicklung oder Ersatz eines Vertrauensschadens sind gesondert zu prüfen.",
      checks: [
        merkmal("Anfechtbare Erklärung", "Auf welcher anfechtbaren Willenserklärung beruht die geltend gemachte Rechtsfolge?", "142"),
        merkmal("Anfechtungsgrund", "Welche konkreten Tatsachen tragen einen beachtlichen und für die Erklärung ursächlichen Irrtum, eine unrichtige Übermittlung, eine arglistige Täuschung oder eine widerrechtliche Drohung?", "119"),
        merkmal("Anfechtung erklärt", "Hat der Anfechtungsberechtigte gegenüber dem richtigen Anfechtungsgegner hinreichend deutlich erklärt, das Geschäft wegen des Mangels nicht gelten lassen zu wollen?", "143"),
        merkmal("Frist gewahrt", "Welche Frist gilt für den Anfechtungsgrund und wann begann sie? Prüfe §§ 121 oder 124 einschließlich der Höchstfristen.", "121"),
        merkmal("Anfechtung weiterhin zulässig", "Durfte der Berechtigte noch anfechten, insbesondere ohne wirksame Bestätigung des anfechtbaren Geschäfts?", "144")
      ]
    },
    {
      id: "275",
      title: "Unmöglichkeit (§ 275 Abs. 1 BGB)",
      obersatz: "Der Anspruch auf die geschuldete Leistung könnte wegen Unmöglichkeit ganz oder teilweise ausgeschlossen sein.",
      conclusion: "Der primäre Leistungsanspruch ist im Umfang der Unmöglichkeit ausgeschlossen. Gegenleistung, Ersatzansprüche und Rücktritt richten sich nach den jeweils anwendbaren Vorschriften.",
      checks: [
        merkmal("Geschuldete Leistung bestimmt", "Was schuldet der Schuldner nach Inhalt und Umfang, gegebenenfalls nach Konkretisierung einer Gattungsschuld?", "243"),
        merkmal("Erfüllung unmöglich", "Welche Tatsachen zeigen, dass der Schuldner oder jedermann den geschuldeten Erfolg ganz oder teilweise nicht mehr herbeiführen kann?", "275"),
        merkmal("Maßgeblicher Zeitraum", "Trägt das Hindernis den behaupteten Leistungsausschluss für den maßgeblichen Zeitraum und Umfang?", "275")
      ]
    },
    {
      id: "323",
      title: "Rücktritt wegen Leistungsstörung (§ 323 BGB)",
      obersatz: "Die gegnerische Partei könnte wegen einer Leistungsstörung wirksam vom gegenseitigen Vertrag zurückgetreten sein.",
      conclusion: "Die ursprünglichen Leistungspflichten entfallen im Umfang des Rücktritts. Empfangene Leistungen sind nach den Rücktrittsvorschriften zurückzugewähren.",
      checks: [
        merkmal("Gegenseitiger Vertrag", "Welche vertraglichen Pflichten stehen im Gegenseitigkeitsverhältnis?", "323"),
        merkmal("Rücktrittsrelevante Leistungsstörung", "Welche fällige Leistung blieb aus oder entsprach nicht dem Vertrag? Sind die Voraussetzungen eines vorzeitigen Rücktritts gegeben?", "323"),
        merkmal("Frist oder Ausnahme", "Ist eine angemessene Frist erfolglos abgelaufen, genügt eine Abmahnung oder greift ein Grund für die Entbehrlichkeit?", "323"),
        merkmal("Umfang und Zulässigkeit", "Erlauben Art und Gewicht der Störung den behaupteten Rücktrittsumfang? Greifen Ausschlüsse, etwa aus § 323 Abs. 5 oder 6 oder § 218, ein?", "323"),
        merkmal("Rücktritt erklärt", "Hat der Berechtigte den Rücktritt gegenüber dem anderen Teil wirksam erklärt?", "349")
      ]
    },
    {
      id: "214",
      title: "Einrede der Verjährung (§ 214 Abs. 1 BGB)",
      obersatz: "Der Schuldner könnte nach Eintritt der Verjährung berechtigt sein, die Leistung zu verweigern.",
      conclusion: "Der Anspruch besteht fort. Der Schuldner kann seine Erfüllung im Umfang der erhobenen Verjährungseinrede verweigern.",
      checks: [
        merkmal("Verjährungsfrist bestimmt", "Welche Verjährungsfrist gilt für genau diesen Anspruch? Besondere Fristen können der regelmäßigen Frist vorgehen.", "195"),
        merkmal("Fristbeginn bestimmt", "Wann begann die einschlägige Frist? Bei regelmäßiger Verjährung sind insbesondere Entstehung, Kenntnis oder grob fahrlässige Unkenntnis und gegebenenfalls Höchstfristen zu prüfen.", "199"),
        merkmal("Verjährung eingetreten", "War die Frist unter Berücksichtigung von Hemmung, Ablaufhemmung und Neubeginn im maßgeblichen Zeitpunkt abgelaufen?", "209"),
        merkmal("Einrede wirksam geltend gemacht", "Hat sich der Schuldner auf Verjährung berufen, und ist ihm die Berufung darauf im konkreten Fall gestattet?", "214")
      ]
    },
    {
      id: "320",
      title: "Einrede des nicht erfüllten Vertrags (§ 320 BGB)",
      obersatz: "Der Schuldner könnte die verlangte Leistung bis zur Bewirkung der Gegenleistung verweigern dürfen.",
      conclusion: "Der Schuldner darf die Leistung im zulässigen Umfang bis zur Gegenleistung verweigern. Im Prozess führt die Einrede grundsätzlich zur Verurteilung Zug um Zug (§ 322 Abs. 1 BGB).",
      checks: [
        merkmal("Gegenseitige Leistungspflichten", "Stehen die eingeklagte Leistung und die ausstehende Gegenleistung in einem vertraglichen Austauschverhältnis?", "320"),
        merkmal("Gegenleistung steht aus", "Ist die Gegenleistung fällig und durchsetzbar und im relevanten Umfang noch unbewirkt?", "320"),
        merkmal("Keine Vorleistungspflicht", "Ist der Schuldner berechtigt, die Gegenleistung bereits vor oder zugleich mit seiner Leistung zu verlangen?", "320"),
        merkmal("Umfang und Geltendmachung", "Macht der Schuldner die Einrede geltend und ist der Umfang der Verweigerung auch bei teilweiser Gegenleistung mit Treu und Glauben vereinbar?", "320")
      ]
    },
    {
      id: "273",
      title: "Zurückbehaltungsrecht (§ 273 Abs. 1 BGB)",
      obersatz: "Der Schuldner könnte die Leistung wegen eines Gegenanspruchs aus demselben rechtlichen Verhältnis vorläufig verweigern dürfen.",
      conclusion: "Das Zurückbehaltungsrecht hemmt die Durchsetzbarkeit der Forderung. Bei einer Leistungsklage erfolgt die Verurteilung grundsätzlich Zug um Zug gegen die geschuldete Gegenleistung (§ 274 Abs. 1 BGB).",
      checks: [
        merkmal("Fälliger Gegenanspruch", "Welche fällige und durchsetzbare Forderung steht dem Schuldner gegen den Gläubiger zu? Bei Verjährung ist § 215 zu berücksichtigen.", "273"),
        merkmal("Zusammenhang der Forderungen", "Welche Umstände begründen den erforderlichen Zusammenhang beider Forderungen aus demselben rechtlichen Verhältnis?", "273"),
        merkmal("Ausübung zulässig", "Ist das Zurückbehaltungsrecht nach Vertrag, Gesetz und Treu und Glauben zulässig und noch nicht durch ausreichende Sicherheitsleistung abgewendet?", "273"),
        merkmal("Recht ausgeübt", "Woraus ergibt sich, dass der Schuldner die Leistung gerade wegen dieses Gegenanspruchs zurückhält?", "274")
      ]
    },
    {
      id: "986",
      title: "Recht zum Besitz (§ 986 BGB)",
      obersatz: "Ein gegenüber dem Herausgabegläubiger wirksames Recht zum Besitz könnte dem Herausgabeverlangen entgegenstehen.",
      conclusion: "Das vorgetragene Besitzrecht berechtigt im geprüften Umfang zur Verweigerung der Herausgabe. Bei einer unbefugten Überlassung richtet sich das Herausgabeziel nach § 986 Abs. 1 Satz 2 BGB.",
      checks: [
        merkmal("Eigenes oder abgeleitetes Besitzrecht", "Welches eigene oder vom mittelbaren Besitzer abgeleitete Recht besteht gegenüber dem Eigentümer? Bei entsprechender Anwendung ist der jeweils anspruchsberechtigte Rechtsinhaber maßgeblich.", "986"),
        merkmal("Fortbestand und Umfang", "Besteht die Besitzberechtigung für die betroffene Sache im maßgeblichen Zeitpunkt fort? Bei abgeleitetem Besitzrecht ist die Reichweite der Überlassungsbefugnis zu berücksichtigen.", "986")
      ]
    },
    {
      id: "1004",
      title: "Duldungspflicht (§ 1004 Abs. 2 BGB)",
      obersatz: "Eine Duldungspflicht des betroffenen Rechtsinhabers könnte den Anspruch auf Beseitigung oder Unterlassung ausschließen.",
      conclusion: "Der Abwehranspruch ist in dem Umfang ausgeschlossen, in dem der Rechtsinhaber die Beeinträchtigung dulden muss.",
      checks: [
        merkmal("Grund der Duldung", "Auf welche Vorschrift, welches wirksame dingliche oder schuldrechtliche Recht oder welche sonstige Verpflichtung stützt der Störer die Duldung?", "1004"),
        merkmal("Konkrete Beeinträchtigung erfasst", "Weshalb deckt die fortbestehende Duldungspflicht genau Art, Intensität, Ort und Dauer der angegriffenen Beeinträchtigung?", "1004")
      ]
    },
    {
      id: "676b",
      scope: "zahlung",
      title: "Ausschluss nach verspäteter Anzeige (§ 676b BGB)",
      obersatz: "Ansprüche oder Einwendungen des Zahlungsdienstnutzers könnten wegen einer verspäteten Anzeige ausgeschlossen sein.",
      conclusion: "Der geprüfte Anspruch oder die Einwendung ist nach der einschlägigen Ausschlussregel des § 676b BGB ausgeschlossen.",
      checks: [
        merkmal("Erfasster Vorgang", "Welchen nicht autorisierten oder fehlerhaft ausgeführten Vorgang und welchen konkreten Anspruch betrifft die Ausschlussregel?", "676b"),
        merkmal("Beginn der Ausschlussfrist", "An welchem Tag erfolgte die Belastung? Wann und mit welchem Inhalt unterrichtete der Dienstleister den Nutzer gemäß den in § 676b Abs. 2 oder 4 genannten Informationspflichten?", "676b"),
        merkmal("Ablauf ohne rechtzeitige Anzeige", "Wann lief die Frist von 13 Monaten ab? Blieb die Anzeige gegenüber dem richtigen Dienstleister bis dahin aus? Welche Anzeige trägt der Nutzer vor?", "676b"),
        merkmal("Reichweite des Ausschlusses", "Erfasst der Ausschluss den Anspruch auch unter Berücksichtigung der Sonderregeln für andere Ansprüche und Zahlungsauslösedienste nach Abs. 3 bis 5?", "676b")
      ]
    },
    {
      id: "zahl387",
      scope: "zahlung",
      title: "Aufrechnung mit einem Ersatzanspruch (§§ 387, 675v BGB)",
      obersatz: "Eine erklärte Aufrechnung des Zahlungsdienstleisters mit einem Ersatzanspruch könnte die Erstattungsforderung ganz oder teilweise zum Erlöschen bringen.",
      conclusion: "Die Forderungen gelten im Umfang ihrer Deckung nach § 389 BGB als erloschen.",
      checks: [
        merkmal("Selbständiger Ersatzanspruch", "Welchen Schaden kann der Dienstleister nach § 675v verlangen? Haftungsgrenzen, Ausschlüsse und die Nachweisregel des § 675w sind einzubeziehen.", "675v"),
        merkmal("Aufrechnungslage und Zulässigkeit", "Bestanden gleichartige, gegenseitige Forderungen? War die Gegenforderung durchsetzbar, die Hauptforderung erfüllbar und die Aufrechnung auch unter den Zahlungsdiensteregeln im konkreten Zeitpunkt zulässig?", "387"),
        merkmal("Wirksame Aufrechnungserklärung", "Wann und gegenüber wem erklärte der Dienstleister die Aufrechnung und in welcher Höhe decken sich die Forderungen?", "388")
      ]
    },
    {
      id: "818",
      title: "Wegfall der Bereicherung (§ 818 Abs. 3 BGB)",
      obersatz: "Die bereicherungsrechtliche Pflicht zur Herausgabe oder zum Wertersatz könnte wegen Wegfalls der Bereicherung ausgeschlossen sein.",
      conclusion: "Die Pflicht zur Herausgabe oder zum Wertersatz ist ausgeschlossen, soweit beim Empfänger keine Bereicherung mehr vorhanden ist und er sich auf den Wegfall berufen kann.",
      checks: [
        merkmal("Bereicherung weggefallen", "Welche konkrete Vermögenseinbuße beruht auf dem Erlangten und wann ist sie eingetreten?", "818"),
        merkmal("Verbleibende Vorteile berücksichtigt", "Welcher Betrag verbleibt nach Berücksichtigung von Ersatzgegenständen, Nutzungen und ersparten Aufwendungen als tatsächlicher Wegfall?", "818"),
        merkmal("Berufung auf Entreicherung zulässig", "Erlauben die Haftungsregeln dem Empfänger die Berufung auf Entreicherung, insbesondere mit Blick auf Rechtshängigkeit und Kenntnis des fehlenden Rechtsgrundes?", "819")
      ]
    }
  ];
})();

// Die Auswahl bestimmt nur, welche Gegenprüfung zum bezeichneten Begehren passt.
window.gegenrechteFuer = (() => {
  const herausgabe = new Set(["985", "986", "1007"]);
  const abwehr = new Set(["1004", "1027"]);
  const bereicherung = new Set(["812", "813", "816", "817", "818", "822", "988", "2021"]);
  return function gegenrechteFuer(law, id, schema = {}) {
    const norm = String(id);
    const bgb = law === "BGB";
    const titel = schema?.title || "";
    const obersatz = schema?.obersatz || "";
    if (law === "WEG" || law === "AGG") {
      if (!window.Fallrelation?.isClaim(schema, law, norm)) return [];
      // § 49 GKG and the WEG challenge periods concern the proceedings. A BGB
      // defense fits only the performance actually sought by the chosen path.
      let ids = [];
      if (law === "WEG" && norm === "28") ids = ["362", "397", "214"];
      if (law === "WEG" && norm === "18" && /Einsicht|Berichtigung/.test(titel)) ids = ["362"];
      if (law === "AGG" && (norm === "15" || /Schadensersatz|Entschädigung/.test(titel)))
        ids = ["362", "387", "397", "214"];
      if (law === "AGG" && norm === "21" && /^Beseitigung/.test(titel)) ids = ["362"];
      return window.BGB_DEFENSES.filter(defense => ids.includes(defense.id));
    }
    // Verweise in einem untergeordneten Merkmal können einen bloßen Nebenpunkt
    // betreffen. Eine Verweisung auf Ebene des Begehrens ist aussagekräftiger.
    const begehren = titel + " " + obersatz;
    const bgbBezug = bgb || /\bBGB\b/.test(begehren);
    const herausgabeAusEigentum = /herausgabe|herausverlangen/i.test(begehren)
      && /§{1,2}\s*985\b/.test(begehren);
    const abwehrNach1004 = /unterlassung|beseitigung|abwehr/i.test(begehren)
      && /§{1,2}\s*(?:\d+[a-z]?(?:\s+(?:Abs\.?|Satz|S\.|Nr\.?)\s*\d+)*\s*,\s*)*1004\b/i.test(begehren);
    const kondiktion = /leistungs?kondiktion|nichtleistungskondiktion|eingriffskondiktion|bereicherungsrechtlich.{0,22}(?:herausgabe|rückforder|rückzahl|ausgleich|ersatz)/i.test(begehren)
      || (/(?:herausgabe|herausverlangen|rückforder|zurückverlangen|rückzahl|wertersatz|vergütung)/i.test(begehren)
        && /(?:§{1,2}\s*(?:812|818)\b|nach (?:den )?(?:vorschriften (?:über|der) (?:die )?(?:herausgabe einer )?(?:ungerechtfertigten )?bereicherung|bereicherungsrecht))/i.test(begehren));
    const nachEigentumsrecht = bgb && ["1065", "1227"].includes(norm);
    // Diese Normen verweisen nur für bestimmte Rechtsfolgen auf das
    // Bereicherungsrecht. Beim Widerruf allein (§ 531 I) greift § 818 III nicht.
    const verwieseneRueckgewaehr = bgb && ["527", "528", "531", "684", "852", "951"].includes(norm)
      && /(?:herausgabe|herausverlangen|herauszugeben|rückgewähr|rückforder|zurückforder|rückzahl|vergütung|ersatz des erlangten)/i.test(begehren);
    const zahlungsdienst = bgb && /^(?:675[c-z]|676[a-c]?)$/.test(norm);
    return window.BGB_DEFENSES.filter(defense => {
      switch (defense.id) {
        case "986": return (bgb && herausgabe.has(norm)) || (bgbBezug && herausgabeAusEigentum)
          || (nachEigentumsrecht && /herausgabe|herausverlangen/i.test(begehren));
        case "1004": return (bgb && abwehr.has(norm)) || (bgbBezug && abwehrNach1004)
          || (nachEigentumsrecht && /unterlassung|beseitigung/i.test(begehren));
        case "818": return (bgb && bereicherung.has(norm)) || (bgbBezug && kondiktion) || verwieseneRueckgewaehr;
        default: return defense.scope === "zahlung" ? zahlungsdienst : !defense.scope;
      }
    });
  };
})();
