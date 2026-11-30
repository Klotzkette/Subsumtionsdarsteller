// Eigenständige Prüfziele im Allgemeinen Teil. Die Merkmale jeder Variante gelten kumulativ.
(() => {
  "use strict";
  const book = {};
  function add(id, title, issue, result, ...features) {
    const checks = features.map(([label, question, ref]) => ref ? {label, question, ref} : {label, question});
    (book[id] ||= []).push({title, obersatz: issue, conclusion: result, checks});
  }
  add("7", "Begründung eines Wohnsitzes", "Am betreffenden Ort könnte ein Wohnsitz nach § 7 Abs. 1 BGB entstanden sein.", "Der Wohnsitz wurde am angegebenen Ort begründet.",
    ["Tatsächliche Niederlassung", "Welche Wohnung oder Unterkunft hat die Person tatsächlich zum Lebensmittelpunkt gemacht?"],
    ["Wille zur Dauer", "Welche objektiven Umstände belegen die gewollte ständige Niederlassung?"]);
  add("8", "Wohnsitzbegründung mit Zustimmung", "Der nicht voll Geschäftsfähige könnte mit Zustimmung des gesetzlichen Vertreters einen Wohnsitz begründet haben.", "Die Wohnsitzbegründung ist nach dem Vortrag wirksam.",
    ["Beschränkung", "Ist die Person geschäftsunfähig oder beschränkt geschäftsfähig?", "104"],
    ["Niederlassung", "Wo und wann hat sich die Person dauerhaft niedergelassen?", "7"],
    ["Einverständnis", "Wer durfte gesetzlich vertreten und in welcher Weise hat diese Person die Niederlassung gebilligt?"]);
  add("12", "Beseitigung einer Namensanmaßung", "Der Namensträger könnte vom unbefugten Verwender Beseitigung der Beeinträchtigung nach § 12 Satz 1 BGB verlangen.", "Der Vortrag trägt den Beseitigungsanspruch wegen unbefugter Namensverwendung.",
    ["Namensrecht", "Welcher Name steht dem Betroffenen zu?"],
    ["Unbefugter Namensgebrauch", "Wie gebraucht der Gegner diesen Namen als eigene Bezeichnung oder so, dass eine Zuordnungsverwirrung entsteht?"],
    ["Verletztes Interesse", "Welche schutzwürdigen Interessen des Namensträgers beeinträchtigt die fortbestehende Zuordnungsverwirrung?"]);
  add("14", "Unternehmer beim konkreten Geschäft", "Der Handelnde könnte bei diesem Rechtsgeschäft Unternehmer nach § 14 BGB sein.", "Das Geschäft ist der unternehmerischen Tätigkeit der bezeichneten Person zuzuordnen.",
    ["Rechtsträger", "Handelt eine natürliche Person, juristische Person oder rechtsfähige Personengesellschaft?"],
    ["Tätigkeit", "Welche gewerbliche oder selbständige berufliche Tätigkeit übt der Handelnde aus?"],
    ["Bezug zum Geschäft", "Wie hängt der Zweck des konkreten Geschäfts mit dieser Tätigkeit zusammen?"]);
  add("21", "Rechtsfähigkeit eines nicht wirtschaftlichen Vereins", "Der Verein könnte durch Eintragung nach § 21 BGB Rechtsfähigkeit erlangt haben.", "Der nicht wirtschaftliche Verein ist nach den Angaben rechtsfähig.",
    ["Vereinszweck", "Zeigen Satzung und tatsächliche Tätigkeit, dass der Zweck nicht auf einen wirtschaftlichen Geschäftsbetrieb gerichtet ist?"],
    ["Eintragung", "Wann wurde der Verein beim zuständigen Amtsgericht in das Vereinsregister eingetragen?", "55"]);
  add("26", "Gesetzliche Vertretung des Vereins", "Das Handeln des Vorstands könnte den Verein nach § 26 BGB binden.", "Der Vorstand hat den Verein im geprüften Geschäft wirksam vertreten.",
    ["Vorstandsamt", "Waren die Handelnden zum maßgeblichen Zeitpunkt wirksam bestellte Vorstandsmitglieder?", "27"],
    ["Vertretungsregel", "Welche Zahl und Kombination von Vorstandsmitgliedern musste nach Gesetz und Satzung für den Verein handeln?"],
    ["Außengrenzen", "War das Handeln vom Umfang der Vertretungsmacht unter Berücksichtigung einer gegenüber Dritten wirksamen Satzungsregel gedeckt?", "70"]);
  add("31", "Haftung des Vereins für Organverhalten", "Der Verein könnte nach § 31 BGB für die schädigende Handlung einer Leitungsperson verantwortlich sein.", "Die schadensersatzpflichtige Handlung ist dem Verein zuzurechnen.",
    ["Repräsentant", "Handelte der Vorstand, ein Vorstandsmitglied oder ein anderer verfassungsmäßig berufener Vertreter?"],
    ["Aufgabenbezug", "In Ausführung welcher übertragenen Verrichtung geschah die Handlung?"],
    ["Haftungstatbestand", "Welche zum Schadensersatz verpflichtende Handlung hat die Person gegenüber dem Dritten begangen?", "823"]);
  add("90a", "Anwendung von Sachvorschriften auf ein Tier", "Eine für Sachen geltende Vorschrift könnte auf das betroffene Tier entsprechend anwendbar sein.", "Die bezeichnete Sachvorschrift ist auf das Tier entsprechend anwendbar.",
    ["Tier", "Welches lebende Tier ist von der Rechtsfrage betroffen?"],
    ["Sachvorschrift", "Welche auf Sachen bezogene Rechtsnorm kommt für die konkrete Frage in Betracht?"],
    ["Sonderrecht", "Bleibt die entsprechende Anwendung mit den einschlägigen besonderen Vorschriften zum Schutz von Tieren vereinbar?"]);
  add("91", "Vertretbarkeit einer Sache", "Der Gegenstand könnte eine vertretbare Sache im Sinne des § 91 BGB sein.", "Die bezeichnete Sache ist nach der Verkehrsanschauung vertretbar.",
    ["Bewegliche Sache", "Welcher bewegliche körperliche Gegenstand ist Gegenstand des Geschäfts?", "90"],
    ["Verkehrsanschauung", "Pflegt der Verkehr solche Gegenstände nach Zahl, Maß oder Gewicht zu bestimmen?"]);
  add("93", "Wesentlicher Bestandteil", "Der Gegenstand könnte wesentlicher Bestandteil einer einheitlichen Sache sein.", "Der Bestandteil kann nach § 93 BGB kein Gegenstand besonderer Rechte sein.",
    ["Einheitliche Sache", "Welche Teile bilden nach der Verkehrsanschauung eine Sache?"],
    ["Folgen einer Trennung", "Würde die Trennung einen Teil zerstören oder in seinem Wesen verändern? Welche Folgen hätte sie für die weitere Verwendung?"]);
  add("94", "Bestandteil eines Gebäudes", "Der Gegenstand könnte wesentlicher Bestandteil des Gebäudes nach § 94 Abs. 2 BGB sein.", "Der zur Herstellung eingefügte Gegenstand ist wesentlicher Gebäudebestandteil.",
    ["Einfügung", "Wann und wie wurde der Gegenstand in das Gebäude eingefügt?"],
    ["Herstellungszweck", "Diente er nach der Verkehrsanschauung der Herstellung oder Fertigstellung des Gebäudes?"],
    ["Dauer", "Erfolgte die Einfügung über einen nur vorübergehenden Zweck hinaus?", "95"]);
  add("95", "Scheinbestandteil eines Grundstücks", "Die verbundene Sache könnte nach § 95 Abs. 1 Satz 1 BGB sachenrechtlich selbständig geblieben sein.", "Die Sache ist trotz der Verbindung kein Bestandteil des Grundstücks geworden.",
    ["Verbindung", "Welche Sache wurde wie mit dem Grund und Boden verbunden?", "94"],
    ["Vorübergehender Zweck", "Welche bei der Verbindung nach außen erkennbaren Umstände belegen, dass gerade die spätere Lösung der Verbindung beabsichtigt war?"]);
  add("97", "Zubehör einer Hauptsache", "Die bewegliche Sache könnte Zubehör der Hauptsache nach § 97 BGB sein.", "Die Sache ist nach den geprüften Umständen Zubehör.",
    ["Selbständige bewegliche Sache", "Ist der betreffende Gegenstand beweglich und gegenüber der Hauptsache rechtlich selbständig?", "93"],
    ["Wirtschaftliche Zweckbeziehung", "Welchem wirtschaftlichen Zweck der Hauptsache soll er auf Dauer dienen?"],
    ["Räumliche Beziehung", "Besteht die zweckentsprechende räumliche Zuordnung oder ist eine Trennung lediglich vorübergehend?"],
    ["Verkehrsanschauung", "Wird ein solcher Gegenstand im Verkehr als Zubehör der Hauptsache angesehen?"]);
  add("104", "Geschäftsunfähigkeit wegen Alters", "Die erklärende Person könnte wegen ihres Alters nach § 104 Nr. 1 BGB geschäftsunfähig gewesen sein.", "Die Person war bei Abgabe der Erklärung altersbedingt geschäftsunfähig.",
    ["Geburt", "Wann wurde die Person geboren?"],
    ["Zeitpunkt der Erklärung", "War das siebente Lebensjahr bei Abgabe der konkreten Erklärung noch nicht vollendet?", "187"]);
  add("104", "Ausschluss freier Willensbestimmung", "Die Person könnte nach § 104 Nr. 2 BGB geschäftsunfähig gewesen sein.", "Die Voraussetzungen der krankheitsbedingten Geschäftsunfähigkeit liegen nach dem Vortrag vor.",
    ["Krankhafte Störung", "Welche krankhafte Störung der Geistestätigkeit bestand im maßgeblichen Zeitpunkt?"],
    ["Freie Willensbestimmung", "Welche konkreten Auswirkungen schlossen die freie Willensbestimmung aus?"],
    ["Natur des Zustands", "Welche Umstände belegen, dass der Zustand seiner Natur nach über eine vorübergehende Störung hinausging?"]);
  add("105", "Nichtigkeit der Erklärung eines Geschäftsunfähigen", "Die abgegebene Willenserklärung könnte nach § 105 Abs. 1 BGB nichtig sein.", "Die Willenserklärung des Geschäftsunfähigen ist nichtig.",
    ["Eigene Willenserklärung", "Welche eigene rechtsgeschäftliche Erklärung gab die Person ab?", "133"],
    ["Geschäftsunfähigkeit", "Bestand bei Abgabe Geschäftsunfähigkeit nach § 104 BGB?", "104"]);
  add("105", "Bewusstlosigkeit oder vorübergehende Störung", "Die Erklärung könnte nach § 105 Abs. 2 BGB wegen des Zustands im Abgabezeitpunkt nichtig sein.", "Der vorgetragene Zustand führt nach § 105 Abs. 2 BGB zur Nichtigkeit der Erklärung.",
    ["Konkrete Erklärung", "Welches Verhalten wird als Willenserklärung in Anspruch genommen?"],
    ["Zustand bei der Abgabe", "Welche Tatsachen belegen in genau diesem Zeitpunkt Bewusstlosigkeit oder eine vorübergehende Störung der Geistestätigkeit, die freie Willensbestimmung ausschloss?"]);
  add("105a", "Bewirktes Alltagsgeschäft", "Der Vertrag eines volljährigen Geschäftsunfähigen könnte hinsichtlich der bewirkten Leistungen als wirksam gelten.", "Für die bewirkte Leistung und vereinbarte Gegenleistung greift die Wirksamkeitsfiktion.",
    ["Volljähriger Geschäftsunfähiger", "War der Handelnde bei Vertragsschluss volljährig und geschäftsunfähig?", "104"],
    ["Alltag und Geringwertigkeit", "Welchem alltäglichen Zweck diente das Geschäft und weshalb konnte es mit geringwertigen Mitteln bewirkt werden?"],
    ["Leistungen bewirkt", "Sind Leistung und vereinbarte Gegenleistung tatsächlich vollständig erbracht?"],
    ["Gefahrenlage", "Blieb das Geschäft für die Person und das Vermögen des Handelnden ohne erhebliche Gefahr?"]);
  add("106", "Beschränkte Geschäftsfähigkeit", "Die Geschäftsfähigkeit der Person könnte nach § 106 BGB beschränkt gewesen sein.", "Für die Person gelten die Regeln der beschränkten Geschäftsfähigkeit.",
    ["Altersgrenzen", "War sie bei Vornahme des Geschäfts mindestens sieben, aber noch keine achtzehn Jahre alt?", "2"],
    ["Geschäftsfähigkeit", "Bestand trotz des Lebensalters grundsätzlich die Fähigkeit zur freien Willensbestimmung?", "104"]);
  add("107", "Einwilligungserfordernis", "Die Erklärung des Minderjährigen könnte die Einwilligung seines gesetzlichen Vertreters erfordern.", "Für diese Erklärung ist die Zustimmung des gesetzlichen Vertreters erforderlich.",
    ["Beschränkt geschäftsfähiger Minderjähriger", "War der Erklärende bei Abgabe beschränkt geschäftsfähig?", "106"],
    ["Rechtlicher Nachteil", "Welche unmittelbare rechtliche Belastung entsteht dem Minderjährigen durch das konkret geprüfte Verpflichtungs- oder Verfügungsgeschäft?"],
    ["Eigenständige Befugnis", "Liegt das Geschäft außerhalb einer besonderen Ermächtigung zu Erwerbsgeschäft oder Arbeit?", "112"]);
  add("108", "Wirksamkeit durch Genehmigung", "Der zunächst ohne Einwilligung geschlossene Vertrag könnte nach § 108 BGB genehmigt worden sein.", "Die Genehmigung lässt den Vertrag im geprüften Umfang wirksam werden.",
    ["Vertrag ohne erforderliche Einwilligung", "Welchen zustimmungsbedürftigen Vertrag hat der beschränkt Geschäftsfähige ohne vorheriges Einverständnis geschlossen?", "107"],
    ["Fortbestehender Schwebezustand", "Blieb der Vertrag bis zur Genehmigung ohne endgültige Verweigerung oder wirksamen Widerruf?", "109"],
    ["Zuständige Person", "Billigte der zuständige gesetzliche Vertreter oder der inzwischen unbeschränkt Geschäftsfähige den konkreten Vertrag?"],
    ["Erklärung und Zeitpunkt", "Wurde die Genehmigung dem richtigen Empfänger erklärt und nach einer Aufforderung an den Vertreter innerhalb von zwei Wochen gegenüber dem anderen Teil abgegeben?", "182"]);
  add("109", "Widerruf durch den Vertragspartner", "Der andere Teil könnte den mit einem Minderjährigen geschlossenen Vertrag wirksam widerrufen haben.", "Der rechtzeitige Widerruf beendet den Schwebezustand.",
    ["Schwebend unwirksamer Vertrag", "War die erforderliche Genehmigung bei Zugang des Widerrufs noch offen?", "108"],
    ["Schutzwürdigkeit", "War die Minderjährigkeit unbekannt oder hatte der Minderjährige bei fehlender Kenntnis der Gegenseite vom Einwilligungsmangel die Einwilligung wahrheitswidrig behauptet?"],
    ["Widerruf erklärt", "Wann und wem gegenüber hat der andere Teil seinen Widerruf erklärt?"]);
  add("110", "Leistung mit überlassenen Mitteln", "Der vom Minderjährigen geschlossene Vertrag könnte nach § 110 BGB von Anfang an wirksam sein.", "Das vollständige Bewirken mit den überlassenen Mitteln trägt die Wirksamkeit von Anfang an.",
    ["Vertrag eines Minderjährigen", "Welchen Vertrag schloss der beschränkt Geschäftsfähige ohne Zustimmung?", "106"],
    ["Mittel überlassen", "Hat der gesetzliche Vertreter die Mittel selbst oder über einen Dritten mit seiner Zustimmung überlassen?"],
    ["Zweck der Überlassung", "Waren die Mittel für das Geschäft oder zur freien Verfügung überlassen?"],
    ["Vollständiges Bewirken", "Wann und wodurch hat der Minderjährige seine gesamte vertragsmäßige Leistung mit gerade diesen Mitteln bewirkt?"]);
  add("111", "Einseitiges Geschäft ohne Einwilligung", "Ein einseitiges Geschäft des Minderjährigen könnte nach § 111 Satz 1 BGB unwirksam sein.", "Das einseitige Geschäft ist wegen der fehlenden erforderlichen Einwilligung unwirksam.",
    ["Einseitiges Geschäft", "Durch welche Erklärung wollte der Minderjährige die Rechtsfolge selbständig herbeiführen?"],
    ["Einwilligung erforderlich", "Warum bedurfte das Geschäft der Einwilligung des gesetzlichen Vertreters?", "107"],
    ["Fehlende Einwilligung", "War bis zur Vornahme des Geschäfts keine wirksame Einwilligung erteilt?"]);
  add("112", "Selbständiges Erwerbsgeschäft", "Der Minderjährige könnte für das Geschäft aufgrund einer Ermächtigung nach § 112 BGB unbeschränkt geschäftsfähig sein.", "Die sachlich begrenzte Ermächtigung erfasst das Geschäft.",
    ["Ermächtigung", "Hat der gesetzliche Vertreter mit Genehmigung des Familiengerichts den selbständigen Betrieb dieses Erwerbsgeschäfts gestattet?"],
    ["Betriebsbezug", "Wodurch gehört das Geschäft zu den Rechtsgeschäften, die der Betrieb mit sich bringt?"],
    ["Grenzen", "Bestand die Ermächtigung noch und konnte der Vertreter das Geschäft seinerseits ohne familiengerichtliche Genehmigung vornehmen?"]);
  add("113", "Gestattetes Arbeits- oder Dienstverhältnis", "Der Minderjährige könnte für dieses Geschäft nach § 113 Abs. 1 BGB unbeschränkt geschäftsfähig sein.", "Die wirksame Ermächtigung umfasst das konkret geprüfte Geschäft.",
    ["Wirksame Ermächtigung", "Welche fortbestehende Ermächtigung des Vertreters oder ersetzende Entscheidung des Familiengerichts liegt vor?"],
    ["Gegenstand", "Betrifft das Rechtsgeschäft die Eingehung, Aufhebung oder Pflichterfüllung eines gestatteten Dienst- oder Arbeitsverhältnisses?"],
    ["Genehmigungsfreiheit", "Gehört der Vertrag zu den Geschäften, die der Vertreter ohne Genehmigung des Familiengerichts schließen könnte?"]);
  add("116", "Bekannter geheimer Vorbehalt", "Die empfangsbedürftige Erklärung könnte nach § 116 Satz 2 BGB nichtig sein.", "Der dem Empfänger bekannte Vorbehalt führt zur Nichtigkeit der Erklärung.",
    ["Geheimer Vorbehalt", "Wollte der Erklärende entgegen seiner äußerlich abgegebenen Erklärung die erklärte Rechtsfolge insgeheim nicht?"],
    ["Kenntnis des Empfängers", "Woher kannte der Empfänger bei der Erklärung genau diesen Vorbehalt?"]);
  add("117", "Scheingeschäft", "Die Erklärung könnte als Scheingeschäft nach § 117 Abs. 1 BGB nichtig sein.", "Das einverständlich nur zum Schein Erklärte ist nichtig.",
    ["Erklärung gegenüber einem anderen", "Welches Geschäft haben die Parteien nach außen erklärt?"],
    ["Einverständlicher Schein", "Woraus ergibt sich, dass beide Beteiligte gerade dessen Rechtsfolgen nicht eintreten lassen wollten?"]);
  add("118", "Scherzerklärung", "Die Erklärung könnte wegen fehlender Ernstlichkeit nach § 118 BGB nichtig sein.", "Die Voraussetzungen der Nichtigkeit wegen des erkennbar gemeinten Scherzes sind dargelegt.",
    ["Fehlende Ernstlichkeit", "Welche erklärte Rechtsfolge wollte die Person tatsächlich nicht?"],
    ["Erwartung des Erklärenden", "Aufgrund welcher Umstände erwartete sie bei Abgabe, der Mangel der Ernstlichkeit werde vom Empfänger erkannt?"]);
  add("120", "Unrichtige Übermittlung", "Der Erklärende könnte seine Erklärung nach § 120 BGB wegen eines Übermittlungsfehlers anfechten.", "Der Vortrag trägt einen Anfechtungsgrund wegen falscher Übermittlung.",
    ["Übermittlungsperson oder Einrichtung", "Welchen bereits festgelegten Inhalt hatte der Erklärende zur Weitergabe bestimmt?"],
    ["Inhaltliche Abweichung", "Was erhielt der Empfänger stattdessen und wodurch entstand der Übermittlungsfehler?"],
    ["Erheblichkeit", "Wäre eine Erklärung des übermittelten Inhalts bei Kenntnis der Sachlage und verständiger Würdigung unterblieben?", "119"]);
  add("121", "Rechtzeitige Irrtumsanfechtung", "Die auf §§ 119 oder 120 BGB gestützte Anfechtung könnte rechtzeitig erfolgt sein.", "Die Anfechtung wahrt nach dem Vortrag die zeitlichen Grenzen des § 121 BGB.",
    ["Kenntnis", "An welchem Tag erlangte der Anfechtungsberechtigte Kenntnis von den Umständen seines Irrtums?", "119"],
    ["Unverzüglich", "Wurde ohne schuldhaftes Zögern angefochten oder gegenüber einem Abwesenden unverzüglich abgesendet?", "143"],
    ["Zehnjahresgrenze", "Erfolgte die Anfechtung vor Ablauf von zehn Jahren seit Abgabe der Willenserklärung?"]);
  add("122", "Vertrauensschaden", "Der Erklärungsempfänger oder Dritte könnte Ersatz seines Vertrauensschadens aus § 122 BGB verlangen.", "Der ersatzfähige Vertrauensschaden ist auf das Interesse an der Gültigkeit begrenzt.",
    ["Erklärungsmangel", "Ist die Erklärung nach § 118 nichtig oder nach §§ 119, 120 BGB wirksam angefochten?", "142"],
    ["Geschützter Anspruchsteller", "War der Anspruchsteller bei einer empfangsbedürftigen Erklärung der Empfänger oder durfte er bei einer anderen Erklärung als Dritter vertrauen?"],
    ["Schutzwürdigkeit", "Kannte der Betroffene den Nichtigkeits- oder Anfechtungsgrund weder noch musste er ihn kennen?"],
    ["Vertrauensschaden und Kappung", "Welche nachteilige Vermögensdisposition beruht auf dem Vertrauen in die Gültigkeit, und wie hoch ist das positive Interesse als Obergrenze?", "249"]);
  add("123", "Arglistige Täuschung", "Der Erklärende könnte seine Willenserklärung wegen arglistiger Täuschung anfechten.", "Die geprüften Umstände tragen den Anfechtungsgrund der arglistigen Täuschung.",
    ["Täuschungsverhalten", "Welche Tatsachen wurden falsch dargestellt oder trotz bestehender Offenbarungspflicht verschwiegen?"],
    ["Arglist", "Welche Umstände zeigen zumindest bedingten Vorsatz bezüglich Irrtum und Einfluss auf die Erklärung?"],
    ["Ursächlicher Irrtum", "Welchen Irrtum hat die Täuschung hervorgerufen oder unterhalten und wie hat er die Erklärung beeinflusst?"],
    ["Zurechnung bei Dritttäuschung", "Ist das Verhalten der Gegenseite zuzurechnen oder sind bei Täuschung durch einen Dritten die Kenntnisvoraussetzungen des Abs. 2 erfüllt?"]);
  add("123", "Widerrechtliche Drohung", "Die Willenserklärung könnte wegen widerrechtlicher Drohung anfechtbar sein.", "Der Vortrag trägt den Anfechtungsgrund der widerrechtlichen Drohung.",
    ["Ankündigung eines Übels", "Welches künftige Übel wurde als vom Willen des Drohenden abhängig in Aussicht gestellt?"],
    ["Widerrechtlichkeit", "Warum war das Mittel, der verfolgte Zweck oder die Verbindung zwischen Mittel und Zweck widerrechtlich?"],
    ["Ursächliche Zwangslage", "Hat die Drohung den Erklärenden zur Abgabe der konkreten Erklärung bestimmt?"]);
  add("124", "Jahresfrist bei Täuschung oder Drohung", "Die Anfechtung könnte innerhalb der Fristen des § 124 BGB erklärt worden sein.", "Die zeitlichen Voraussetzungen der Anfechtung nach § 123 BGB sind gewahrt.",
    ["Fristbeginn", "Wann wurde die Täuschung entdeckt oder wann endete die durch die Drohung begründete Zwangslage?", "123"],
    ["Jahresfrist", "Wurde binnen eines Jahres angefochten, unter Berücksichtigung der entsprechend anwendbaren §§ 206, 210 und 211 BGB?", "188"],
    ["Absolute Grenze", "War seit Abgabe der Erklärung noch keine Frist von zehn Jahren verstrichen?"]);
  add("125", "Nichtigkeit wegen gesetzlicher Form", "Das Rechtsgeschäft könnte wegen Verstoßes gegen die gesetzlich vorgeschriebene Form nichtig sein.", "Der ungeheilte gesetzliche Formmangel führt zur Nichtigkeit.",
    ["Formgebot", "Welche Vorschrift verlangt für das konkrete Geschäft welche Form?"],
    ["Formmangel", "Welches zwingende Formerfordernis wurde bei Vornahme des Geschäfts verfehlt?"],
    ["Rechtsfolge", "Greift die Nichtigkeitsfolge unter Berücksichtigung besonderer Rechtsfolgen und etwaiger Heilungstatbestände?"]);
  add("126", "Eigenhändig unterzeichnete Urkunde", "Die vorgeschriebene Schriftform könnte durch Unterzeichnung einer Urkunde nach § 126 Abs. 1 und 2 BGB gewahrt sein.", "Die Urkunde wahrt die gesetzliche Schriftform.",
    ["Vollständige Urkunde", "Deckt die Urkunde alle formbedürftigen Bestandteile der Erklärung ab?"],
    ["Unterschrift", "Hat der Aussteller die Urkunde durch eigenhändige Namensunterschrift oder notariell beglaubigtes Handzeichen abgeschlossen?"],
    ["Vertragsurkunden", "Bei einem Vertrag: Unterzeichneten die Parteien dieselbe oder jeweils die für die andere Partei bestimmte gleichlautende Urkunde?"]);
  add("126a", "Elektronischer Schriftformersatz", "Die elektronische Form könnte die gesetzliche Schriftform ersetzen.", "Der Schriftformersatz durch qualifizierte elektronische Signatur ist dargelegt.",
    ["Ersetzung zulässig", "Lässt die für das konkrete Geschäft geltende Vorschrift elektronische Form zu?", "126"],
    ["Name und Signatur", "Sind der Name des Ausstellers und seine qualifizierte elektronische Signatur dem elektronischen Dokument zugeordnet?"],
    ["Beiderseitige Signierung", "Bei einem Vertrag: Haben beide Parteien jeweils ein gleichlautendes Dokument auf diese Weise signiert?"]);
  add("126b", "Textform", "Die Erklärung könnte die Anforderungen an die Textform wahren.", "Die Textform ist nach den Angaben gewahrt.",
    ["Lesbarkeit und Person", "Ist die Erklärung lesbar und nennt sie den Erklärenden?"],
    ["Dauerhafter Datenträger", "Kann der Empfänger die an ihn persönlich gerichtete Erklärung für einen angemessenen Zeitraum aufbewahren oder speichern?"],
    ["Unveränderte Wiedergabe", "Ermöglicht das Medium die unveränderte Wiedergabe des gespeicherten Inhalts?"]);
  add("133", "Inhalt einer Willenserklärung", "Die Erklärung könnte bei Auslegung nach § 133 BGB den geltend gemachten Inhalt haben.", "Der vorgetragene Erklärungsinhalt ist durch die geprüften Auslegungsumstände getragen.",
    ["Wortlaut und Kontext", "Welche Erklärung haben die Beteiligten in welcher Situation abgegeben oder empfangen?"],
    ["Erkennbarer Wille", "Welche Begleitumstände belegen den wirklichen Willen und bei einer empfangsbedürftigen Erklärung dessen Erkennbarkeit für den Empfänger?", "157"]);
  add("134", "Verstoß gegen ein Verbotsgesetz", "Das Rechtsgeschäft könnte wegen Gesetzesverstoßes nach § 134 BGB nichtig sein.", "Der konkrete Gesetzesverstoß führt nach dem Zweck des Verbots zur Nichtigkeit.",
    ["Verbotsgesetz", "Welches Gesetz verbietet den Abschluss, Inhalt oder angestrebten Erfolg dieses Geschäfts?"],
    ["Tatbestand", "Welche Tatsachen erfüllen die objektiven und gegebenenfalls subjektiven Voraussetzungen des Verbots?"],
    ["Nichtigkeitsfolge", "Warum erfordert der Schutzzweck gerade die Unwirksamkeit des Geschäfts?"]);
  add("138", "Sittenwidrigkeit · Abs. 1", "Das Geschäft könnte wegen Sittenwidrigkeit nach § 138 Abs. 1 BGB nichtig sein.", "Die vorgetragenen Umstände tragen die Nichtigkeit aufgrund der Gesamtwürdigung.",
    ["Gesamtcharakter", "Warum verletzt das Geschäft nach Inhalt, Beweggrund und Zweck bei Vornahme die maßgebliche rechtliche Wertordnung?"],
    ["Persönliche Umstände", "Welche Tatsachen belegen die für die betreffende Fallgruppe erforderlichen subjektiven Voraussetzungen, etwa eine verwerfliche Gesinnung?"]);
  add("138", "Wucher · Abs. 2", "Das Geschäft könnte nach § 138 Abs. 2 BGB wegen Wuchers nichtig sein.", "Der Vortrag trägt die Voraussetzungen eines wucherischen Geschäfts.",
    ["Missverhältnis", "Welchen Wert haben Leistung und versprochener oder gewährter Vermögensvorteil, und warum ist das Missverhältnis auffällig?"],
    ["Schwächelage", "Welche Zwangslage, Unerfahrenheit, erhebliche Willensschwäche oder welcher Mangel an Urteilsvermögen lag vor?"],
    ["Ausbeutung", "Woran zeigt sich die bewusste Ausnutzung gerade dieser Schwäche zur Erlangung des Vorteils?"]);
  add("139", "Gesamtnichtigkeit", "Die Nichtigkeit eines Teils könnte zur Nichtigkeit des ganzen Rechtsgeschäfts führen.", "Der Vortrag trägt die Gesamtnichtigkeit.",
    ["Einheitliches Rechtsgeschäft", "Warum bilden die Vereinbarungen nach dem erkennbaren Parteiwillen eine rechtliche Einheit?"],
    ["Nichtiger Teil", "Welcher abgrenzbare Bestandteil ist aus welchem Grund unwirksam?"],
    ["Hypothetischer Wille", "Ergibt die Auslegung, dass eine isolierte Geltung des Restgeschäfts nicht anzunehmen ist?"]);
  add("142", "Rückwirkende Nichtigkeit", "Das Geschäft könnte infolge wirksamer Anfechtung nach § 142 Abs. 1 BGB von Anfang an nichtig sein.", "Die wirksame Anfechtung beseitigt das Geschäft im geprüften Umfang rückwirkend.",
    ["Anfechtungsgrund", "Welche Tatsachen begründen einen einschlägigen Irrtum, eine Täuschung oder eine Drohung?", "119"],
    ["Anfechtung erklärt", "Hat der Berechtigte gegenüber dem richtigen Gegner den Willen zur Beseitigung des Geschäfts erklärt?", "143"],
    ["Frist", "Hat der Berechtigte die für diesen Anfechtungsgrund geltende Anfechtungsfrist gewahrt?", "121"],
    ["Kein Ausschluss", "War die Anfechtung noch zulässig, insbesondere nach dem Verhalten des Berechtigten seit Kenntnis des Mangels?", "144"]);
  add("143", "Erklärung der Anfechtung", "Der Berechtigte könnte seine Erklärung wirksam gegenüber dem Anfechtungsgegner angefochten haben.", "Die Anfechtungserklärung ist dem richtigen Gegner wirksam zugegangen.",
    ["Beseitigungswille", "Lässt die Äußerung erkennen, dass der Berechtigte gerade wegen des Willensmangels die Bindung beseitigen möchte?"],
    ["Anfechtungsgegner", "Wer ist nach Abs. 2–4 für das konkrete Vertrags- oder einseitige Rechtsgeschäft der richtige Adressat?"],
    ["Zugang", "Wann wurde die Erklärung dem richtigen Anfechtungsgegner gegenüber wirksam?", "130"]);
  add("144", "Bestätigung des anfechtbaren Geschäfts", "Die Anfechtung könnte durch Bestätigung ausgeschlossen sein.", "Die Bestätigung schließt die Anfechtung durch den Berechtigten aus.",
    ["Anfechtbares Geschäft", "Welcher Anfechtungsgrund stand dem Handelnden zu?", "119"],
    ["Bewusstes Festhalten", "Welche Erklärung oder Handlung zeigt in Kenntnis der Anfechtbarkeit den eindeutigen Willen, das Geschäft gelten zu lassen?"]);
  add("158", "Aufschiebende Bedingung", "Die vereinbarte Rechtswirkung könnte mit Eintritt einer aufschiebenden Bedingung entstanden sein.", "Die vereinbarte Wirkung trat mit dem festgestellten Bedingungseintritt ein.",
    ["Bedingungsabrede", "Welche Rechtsfolge haben die Parteien vom Eintritt eines zukünftigen ungewissen Ereignisses abhängig gemacht?"],
    ["Bedingungseintritt", "Welcher Sachverhalt verwirklicht das vereinbarte Ereignis zu welchem Zeitpunkt?"]);
  add("158", "Auflösende Bedingung", "Die Wirkung des Geschäfts könnte mit Eintritt einer auflösenden Bedingung geendet haben.", "Der frühere Rechtszustand trat mit dem festgestellten Zeitpunkt wieder ein.",
    ["Auflösende Bedingung", "Welches ungewisse Ereignis soll nach dem Rechtsgeschäft die bereits eingetretene Wirkung beenden?"],
    ["Eintritt", "Welche Tatsachen belegen den Eintritt dieses Ereignisses?"]);
  add("168", "Widerruf der Vollmacht", "Die Vollmacht könnte durch Widerruf nach § 168 BGB erloschen sein.", "Der Widerruf hat die Vollmacht zum geprüften Zeitpunkt beendet. Eine Fortwirkung gegenüber Dritten bedarf gesonderter Prüfung.",
    ["Erteilte Vollmacht", "Wann und in welchem Umfang wurde Vertretungsmacht eingeräumt?", "167"],
    ["Widerruflichkeit", "Lässt das zugrunde liegende Rechtsverhältnis einen Widerruf zu?"],
    ["Wirksamer Widerruf", "Hat der Berechtigte dem Bevollmächtigten oder dem Dritten gegenüber wirksam den Widerruf erklärt?"]);
  add("171", "Vertretungsmacht durch Kundgabe", "Der Handelnde könnte aufgrund einer Kundgabe des Vertretenen gegenüber dem Dritten vertretungsbefugt sein.", "Die Kundgabe begründet gegenüber diesem Dritten Vertretungsbefugnis für das geprüfte Geschäft.",
    ["Kundgabe", "Was hat der Vertretene dem Geschäftspartner besonders mitgeteilt oder öffentlich über die Bevollmächtigung bekannt gemacht?"],
    ["Geschützter Adressat und Umfang", "Erfasst diese Kundgabe den Dritten und das vorgenommene Geschäft?"],
    ["Fortbestand und Vertrauen", "Blieb die Kundgabe ohne gleichartigen Widerruf und der Dritte bei einem Erlöschen ohne Kenntnis oder fahrlässige Unkenntnis?", "173"]);
  add("172", "Rechtsschein einer Vollmachtsurkunde", "Der Geschäftspartner könnte sich auf die vorgelegte Vollmachtsurkunde berufen.", "Der Rechtsschein der Urkunde erfasst den Geschäftspartner und das bezeichnete Geschäft.",
    ["Aushändigung", "Hat der Vollmachtgeber dem Vertreter die konkrete Urkunde ausgehändigt?"],
    ["Vorlage und Umfang", "Hat der Vertreter dem Geschäftspartner die erforderliche Urkunde für das erfasste Geschäft vorgelegt?"],
    ["Fortdauer", "War die Urkunde weder zurückgegeben noch für kraftlos erklärt und der Geschäftspartner im Sinne von § 173 BGB geschützt?", "173"]);
  add("174", "Zurückweisung ohne Vollmachtsurkunde", "Das einseitige Rechtsgeschäft könnte nach § 174 Satz 1 BGB unwirksam sein.", "Die unverzügliche Zurückweisung wegen fehlender Urkunde führt zur Unwirksamkeit.",
    ["Einseitiges Geschäft", "Welche empfangsbedürftige einseitige Erklärung gab ein rechtsgeschäftlich Bevollmächtigter ab?"],
    ["Keine Vorlage oder Mitteilung", "Unterblieb die erforderliche Urkundenvorlage, ohne dass der Vollmachtgeber die Gegenseite von der Bevollmächtigung in Kenntnis gesetzt hatte?"],
    ["Unverzügliche Zurückweisung", "Wann und mit welcher Begründung wies der Empfänger die Erklärung gerade wegen der fehlenden Urkunde zurück?"]);
  add("179", "Haftung bei bekannter Vollmachtlosigkeit", "Der Vertragspartner könnte vom Vertreter nach § 179 Abs. 1 BGB Erfüllung oder Schadensersatz verlangen.", "Der Vortrag trägt das Wahlrecht zwischen Erfüllung und Schadensersatz.",
    ["Vertrag ohne Vertretungsmacht", "Welchen sonst wirksamen Vertrag hat die Person als Vertreter ohne nachgewiesene Vertretungsmacht abgeschlossen?", "164"],
    ["Genehmigung verweigert", "Wie wurde die Genehmigung ausdrücklich oder kraft gesetzlicher Fiktion verweigert?", "177"],
    ["Kenntnis des Vertreters", "Kannte der Handelnde den Mangel seiner Vertretungsmacht bei Vertragsschluss?"],
    ["Schutzwürdigkeit", "War der Mangel für den Gegner weder bekannt noch fahrlässig unbekannt und war der Vertreter voll geschäftsfähig oder handelte mit Zustimmung seines gesetzlichen Vertreters?"]);
  add("181", "Insichgeschäft oder Mehrvertretung", "Das Geschäft könnte den Beschränkungen des § 181 BGB unterliegen.", "Der Vertreter konnte dieses Geschäft aufgrund des Verbots nicht allein wirksam vornehmen.",
    ["Personenidentität", "Handelte dieselbe Person auf einer Seite für den Vertretenen und auf der anderen im eigenen Namen oder für einen Dritten?"],
    ["Fehlende Befreiung", "Fehlte eine anwendbare Gestattung oder sonstige Ausnahme vom Verbot?"],
    ["Geschäftszweck", "Ging das Geschäft über die ausschließliche Erfüllung einer bestehenden Verbindlichkeit hinaus?"]);
  add("185", "Verfügung mit Einwilligung", "Die Verfügung eines Nichtberechtigten könnte durch vorherige Einwilligung des Berechtigten wirksam sein.", "Die Verfügung ist im Umfang der Einwilligung wirksam.",
    ["Verfügung eines Nichtberechtigten", "Wer hat im eigenen Namen welches fremde Recht übertragen, belastet, geändert oder aufgehoben?"],
    ["Einwilligung des Berechtigten", "Hat der Berechtigte der konkreten Verfügung vorab wirksam zugestimmt und bestand die Zustimmung noch?", "183"]);
  add("227", "Rechtfertigung durch Notwehr", "Die Handlung könnte als Notwehr nach § 227 BGB gerechtfertigt sein.", "Die geprüfte Verteidigung gegen den Angriff ist gerechtfertigt.",
    ["Gegenwärtiger rechtswidriger Angriff", "Welches Rechtsgut welchen Menschen war konkret und unmittelbar bedroht oder wurde noch verletzt? Weshalb war der Angriff rechtswidrig?"],
    ["Erforderliche Verteidigung", "Welches zur sofortigen Abwehr geeignete und unter gleich wirksamen Mitteln mildeste Mittel wurde gegen den Angreifer eingesetzt?"],
    ["Verteidigungswille und Grenzen", "Diente die Handlung der Abwehr und hielt sie die rechtlichen Grenzen der Verteidigung ein?"]);
  add("228", "Defensiver Notstand", "Die Beschädigung oder Zerstörung einer fremden Sache könnte nach § 228 Satz 1 BGB gerechtfertigt sein.", "Der Eingriff in die gefährdende Sache war nach den geprüften Umständen gerechtfertigt.",
    ["Gefahr durch die Sache", "Welche konkrete Gefahr drohte der Person oder einem anderen gerade durch die betroffene fremde Sache?"],
    ["Erforderlichkeit und Abwehrzweck", "Weshalb war die zur Gefahrenabwehr vorgenommene Beschädigung oder Zerstörung erforderlich?"],
    ["Verhältnis", "Steht der eingetretene Sachschaden in angemessenem Verhältnis zur Gefahr?"]);
  window.BGB_BOOKS ||= {};
  window.BGB_BOOKS[1] = book;
})();
