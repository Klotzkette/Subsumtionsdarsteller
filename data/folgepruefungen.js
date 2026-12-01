// Named paths and fact labels bind each link to the particular question that supports it.
(() => {
  "use strict";
  const rules = [];
  const path = (law, id, title) => ({law, id, title});
  const fact = (key, label, status = "yes") => ({key, label, status});
  const yes = {result: "yes"};
  function link(id, source, when, target, label, note) {
    rules.push({id, source, when, target, label, note});
  }

  const liability = path("BGB", "823", "Verletzung eines absoluten Rechts · Abs. 1");
  const injury = ["Schadensersatz wegen der Verletzung prüfen", "Check a civil claim for the injury"];
  const injuryNote = [
    "Wurde ein Mensch verletzt, kann er Ersatz für einen daraus entstandenen Schaden verlangen. Die zivilrechtliche Prüfung klärt insbesondere Zurechnung, Rechtswidrigkeit und Verschulden.",
    "If someone was injured, they may claim compensation for the resulting loss. The civil assessment checks responsibility for the injury, unlawfulness, and fault."
  ];
  link("verletzung-haftung", path("StGB", "223", "Vorsätzliche Körperverletzung · Tatbestand"),
    fact("p1", "Körperverletzungserfolg"), liability, injury, injuryNote);
  link("verletzungsvariante-haftung", path("StGB", "223", "Körperverletzung nach Tatbegehung einordnen"),
    fact("p0.0", "Verletzung einer anderen Person"), liability, injury, injuryNote);
  link("sachschaden-haftung", path("StGB", "303", "Sachbeschädigung · Abs. 1"),
    fact("p1", "Taterfolg"), liability,
    ["Ersatz für die beschädigte Sache prüfen", "Check a claim for property damage"],
    ["Wurde fremdes Eigentum beschädigt oder zerstört, kann der Eigentümer Ersatz für seinen Schaden verlangen. Das Verschulden ist auch unter dem Gesichtspunkt der Fahrlässigkeit zu prüfen.",
      "If someone else’s property was damaged or destroyed, the owner may claim damages. The civil assessment also considers negligence."]);
  link("haftung-herstellungskosten", liability, yes, path("BGB", "249", "Herstellungskosten in Geld"),
    ["Kosten der Wiederherstellung bestimmen", "Assess the cost of restoration"],
    ["Geht es um die Verletzung eines Menschen oder die Beschädigung einer Sache, kann der Geschädigte den zur Herstellung erforderlichen Geldbetrag verlangen.",
      "For personal injury or property damage, the injured party may claim the money reasonably needed to restore the position before the harm."]);
  const returnProperty = path("BGB", "985", "Herausgabe des Besitzes");
  const returnLabel = ["Herausgabe an den Eigentümer prüfen", "Check the owner’s claim to recover the item"];
  const returnNote = [
    "Ist die Sache noch im Besitz einer anderen Person, kann der heutige Eigentümer Herausgabe verlangen. Zu klären bleibt, wer die Sache besitzt und ob ein Recht zum Besitz besteht.",
    "If someone else still possesses the item, its current owner may seek its return. Check who possesses it now and whether that person has a right to keep it."
  ];
  link("wegnahme-herausgabe", path("StGB", "242", "Diebstahl · Tatbestand"), fact("p1", "Wegnahme"),
    returnProperty, returnLabel, returnNote);
  link("gewahrsamswechsel-herausgabe", path("StGB", "242", "Diebstahl nach Tatsituation einordnen"),
    fact("p0.2", "Gewahrsamswechsel"), returnProperty, returnLabel, returnNote);
  link("kleinsache-herausgabe", path("StGB", "242", "Normalfall · Zur Ansicht überlassene Kleinsache"),
    fact("p2", "Gewahrsamswechsel"), returnProperty, returnLabel, returnNote);

  const deceit = path("BGB", "123", "Arglistige Täuschung");
  const fraud = path("StGB", "263", "Betrug · Tatbestand");
  link("taeuschung-betrug", deceit, {all: [fact("p1", "Arglist"), fact("p2", "Ursächlicher Irrtum")]}, fraud,
    ["Prüfen, ob ein Betrug vorliegt", "Check for criminal fraud"],
    ["Hat die getäuschte Person über Vermögen verfügt, sind auch der Vermögensschaden und die Absicht rechtswidriger Bereicherung zu prüfen.",
      "If the deception led someone to dispose of property, check for financial loss and intent to obtain an unlawful financial benefit."]);
  link("betrug-anfechtung", fraud, {all: [fact("p0", "Täuschung über Tatsachen"), fact("p1", "Irrtum")]}, deceit,
    ["Anfechtung einer Erklärung prüfen", "Check whether a declaration can be avoided"],
    ["Hat der Irrtum dazu geführt, dass die getäuschte Person etwa einen Vertrag geschlossen hat, kommt die Anfechtung ihrer Erklärung wegen arglistiger Täuschung in Betracht.",
      "If the mistake led the person to enter into a contract or make another legal declaration, check whether deliberate deception gives them grounds to avoid it."]);

  const credit = path("KWG", "1", "Kreditgeschäft · Abs. 1 Satz 2 Nr. 2");
  const permit = path("KWG", "32", "Erlaubnispflicht für die geplante Tätigkeit");
  link("darlehen-kreditgeschaeft", path("BGB", "488", "Rückzahlung des Gelddarlehens"),
    fact("p1", "Valutierung"), credit,
    ["Kreditgeschäft des Darlehensgebers einordnen", "Check the lender’s activity under banking law"],
    ["Gewährt ein Unternehmen Gelddarlehen, stellt sich für den Kreditgeber zusätzlich die aufsichtsrechtliche Frage nach der Art seines Geschäfts. Die Erlaubnispflicht hat weitere Voraussetzungen.",
      "If a business grants cash loans, the lender’s activity can also fall under German banking law. A license requirement depends on additional facts."]);
  const businessLicense = ["Braucht der Betreiber eine Erlaubnis?", "Does the operator need a banking license?"];
  const bankingNote = ["Für ein im Inland betriebenes Geschäft sind unter anderem Gewerbsmäßigkeit oder Geschäftsumfang und die gesetzlichen Ausnahmen zu prüfen.",
    "For an activity carried on in Germany, check whether it is conducted commercially or on the required scale and whether any statutory exception applies."];
  link("kredit-banklizenz", credit, yes, permit, businessLicense, bankingNote);
  link("einlage-banklizenz", path("KWG", "1", "Einlagengeschäft · Abs. 1 Satz 2 Nr. 1"),
    yes, permit, businessLicense, bankingNote);
  const bankingOrder = path("KWG", "37", "Einstellungs- oder Abwicklungsanordnung · Abs. 1 Nr. 1");
  link("banklizenz-aufsicht", permit, yes, bankingOrder,
    ["Eingreifen der BaFin prüfen", "Check whether BaFin can intervene"],
    ["Wird das Geschäft bereits ohne die erforderliche Erlaubnis betrieben, kann die BaFin die Einstellung oder Abwicklung anordnen. Der tatsächliche Betrieb und das Ermessen sind eigens zu prüfen.",
      "If operations have begun without the required license, BaFin may order them to stop or be wound down. Check actual operation and the authority’s discretion."]);
  link("bankbetrieb-strafvorschrift", bankingOrder,
    {all: [fact("p0", "Geschäft wird betrieben"), fact("p1.b0.0", "Erlaubnispflicht und Lücke")]},
    path("KWG", "54", "§ 54 Abs. 1 · Gesetzliche Regelung"),
    ["Strafvorschrift für unerlaubte Bankgeschäfte prüfen", "Check the criminal provision for unlicensed banking"],
    ["§ 54 Abs. 1 Nr. 3 KWG erfasst den Betrieb von Bankgeschäften oder Finanzdienstleistungen ohne die erforderliche Erlaubnis. Für die handelnde Person sind auch die subjektiven Voraussetzungen zu klären. Absatz 5 regelt Fahrlässigkeit.",
      "Section 54(1) no. 3 KWG covers banking operations and financial services without the required license. Check the individual’s state of mind. Subsection (5) covers negligence."]);
  link("einlagengeschaeft-anlegerersatz", path("KWG", "32", "Normalfall · Gelder mit festem Rückzahlungsversprechen annehmen"),
    yes, path("BGB", "823", "Schutzgesetz auswählen und Schadensersatz prüfen"),
    ["Schadensersatz wegen einer verlorenen Einlage prüfen", "Check compensation for a lost deposit"],
    ["Hat ein Anleger Geld bei einem Anbieter ohne die nötige Erlaubnis verloren, wählen Sie im Schutzgesetzkatalog § 32 Abs. 1 Satz 1 KWG. Zu prüfen sind insbesondere die persönliche Verantwortlichkeit und der Zusammenhang zwischen Verstoß und Verlust.",
      "If a depositor lost money placed with an unlicensed provider, select section 32(1), first sentence, KWG in the protective-statute list. Check personal responsibility and the link between the violation and the loss."]);

  const paymentPermit = path("ZAG", "10", "Erlaubnis für Zahlungsdienste");
  const paymentOrder = path("ZAG", "7", "Einstellen oder Abwickeln unerlaubter Geschäfte");
  const providerLicense = ["Erlaubnis des Zahlungsdienstleisters prüfen", "Check whether the payment provider needs a license"];
  const providerNote = ["Bietet der Dienstleister die Leistung im Inland an, sind die Art des Zahlungsdienstes, der Anbieterstatus und mögliche Ausnahmen für die Erlaubnispflicht entscheidend.",
    "If the provider offers the service in Germany, the type of service, the provider’s status, and statutory exceptions matter for licensing."];
  link("zahlungsvertrag-aufsicht", path("BGB", "675f", "Autorisierten Zahlungsauftrag ausführen"),
    fact("p0", "Vertrag über den Zahlungsdienst"), paymentPermit, providerLicense, providerNote);
  link("zahlungsdienstvertrag-erlaubnis", path("BGB", "675f", "Pflicht zur Ausführung von Zahlungsvorgängen"),
    fact("p0", "Vertragsart"), paymentPermit, providerLicense, providerNote);
  link("finanztransfer-erlaubnis", path("ZAG", "1", "Finanztransfergeschäft"), yes, paymentPermit,
    ["Erlaubnispflicht für die Geldweiterleitung prüfen", "Check whether money remittance requires a license"],
    ["Für ein Finanztransfergeschäft im Inland ist zu prüfen, ob der Anbieter eine Erlaubnis nach § 10 ZAG benötigt.",
      "For a money remittance service in Germany, check whether the provider needs a license under section 10 ZAG."]);
  link("zahlungserlaubnis-einstellung", paymentPermit, yes, paymentOrder,
    ["Maßnahmen bei fehlender Erlaubnis prüfen", "Check supervisory action for unlicensed payment services"],
    ["Erbringt der Anbieter den Dienst bereits ohne die erforderliche Erlaubnis, kommen eine Einstellung oder Abwicklung durch die BaFin in Betracht.",
      "If the provider is already offering the service without the required license, BaFin may order it to stop or wind down operations."]);
  link("zahlungsdienst-strafvorschrift", paymentOrder, fact("p0.b0.0", "Erlaubnis fehlt"),
    path("ZAG", "63", "§ 63 Abs. 1 · Gesetzliche Regelung"),
    ["Strafvorschrift für unerlaubte Zahlungsdienste prüfen", "Check the criminal provision for unlicensed payment services"],
    ["Für tatsächlich ohne Erlaubnis erbrachte Zahlungsdienste ist § 63 Abs. 1 Nr. 4 ZAG einschlägig. Die persönliche Verantwortlichkeit und Vorsatz oder Fahrlässigkeit nach Absatz 3 sind gesondert zu prüfen.",
      "Section 63(1) no. 4 ZAG covers payment services actually provided without a required license. Assess personal responsibility and intent or negligence under subsection (3) separately."]);
  link("egeld-ruecktausch", path("ZAG", "1", "E-Geld · Abs. 2"), yes,
    path("ZAG", "33", "Rücktausch von E-Geld zum Nennwert"),
    ["Rücktausch von E-Geld prüfen", "Check redemption of electronic money"],
    ["Verlangt der Inhaber den Rücktausch vom Emittenten, sind der Nennwert und die Bedingungen des Rücktauschs zu prüfen.",
      "If the holder asks the issuer to redeem electronic money, check its face value and the terms of redemption."]);

  const report = path("GwG", "43", "Verdachtsmeldung an die FIU prüfen");
  const afterReport = path("GwG", "46", "Transaktion nach erfolgter Meldung");
  link("geldwaesche-meldepflicht", path("StGB", "261", "Vorsätzliche Geldwäsche am Gegenstand · Abs. 1"),
    fact("p0", "Gegenstand aus rechtswidriger Tat"), report,
    ["Meldepflicht gegenüber der FIU prüfen", "Check the duty to report to the FIU"],
    ["Für einen Verpflichteten nach dem GwG können schon konkrete Hinweise auf eine strafbare Herkunft im Zusammenhang mit seinem Geschäft eine Meldung auslösen. Geprüft werden der Geschäftsbezug, die Tatsachen und gesetzliche Ausnahmen.",
      "For an entity subject to the GwG, specific indications of criminal origin linked to its business can trigger a report. Check the business connection, the facts, and statutory exceptions."]);
  const reportAction = ["Darf die gemeldete Transaktion ausgeführt werden?", "Can the reported transaction go ahead?"];
  const reportNote = [
    "Ist über genau diese Transaktion tatsächlich eine Meldung nach § 43 Abs. 1 GwG abgegangen, prüfen Sie Zustimmung oder Fristablauf und mögliche Untersagungen.",
    "Once a report under section 43(1) GwG has actually been sent about this particular transaction, check for consent, expiration of the waiting period, and any order blocking it."
  ];
  link("meldung-transaktion", report, yes, afterReport, reportAction, reportNote);
  link("bankmeldung-transaktion", path("GwG", "43", "Normalfall · Meldepflicht einer Bank bei möglicher strafbarer Herkunft"),
    yes, afterReport, reportAction, reportNote);

  const avoidOrder = path("VwGO", "42", "Zulässigkeit der Anfechtungsklage");
  const challenge = ["Gegen den Bescheid vorgehen", "Check how to challenge the order"];
  const challengeNote = ["Ist die belastende Anordnung gegenüber dem Betroffenen ergangen und soll sie aufgehoben werden, prüfen Sie Klagebefugnis, Frist und die weiteren Voraussetzungen.",
    "If the authority has issued an adverse order and the affected person wants it set aside, check standing, the deadline, and the other requirements."];
  link("bankanordnung-klage", bankingOrder, yes, avoidOrder, challenge, challengeNote);
  link("zahlungsanordnung-klage", paymentOrder, yes, avoidOrder, challenge, challengeNote);
  link("anfechtung-vollziehung", avoidOrder, fact("p0", "Statthaftigkeit"),
    path("VwGO", "80", "Eilrechtsschutz gegen die Vollziehung"),
    ["Vollziehung vorläufig stoppen", "Check whether enforcement can be stayed"],
    ["Soll der Bescheid schon vor der Entscheidung vollzogen werden, klären Sie, ob der Rechtsbehelf aufschiebende Wirkung hat und ein Antrag nach § 80 Abs. 5 VwGO in Betracht kommt.",
      "If enforcement is due before a decision on the challenge, check whether the challenge suspends enforcement and whether an application under section 80(5) VwGO is available."]);
  link("amtshaftung-landgericht", path("GG", "34", "Amtshaftung für Aufsichtsmaßnahmen"), yes,
    path("GVG", "71", "Sachliche Zuständigkeit des Landgerichts"),
    ["Zuständiges Zivilgericht für die Amtshaftung prüfen", "Check which civil court hears the government liability claim"],
    ["Für den Anspruch aus § 839 BGB und Art. 34 GG steht der ordentliche Rechtsweg offen. Prüfen Sie die besondere Zuständigkeit des Landgerichts nach § 71 Abs. 2 Nr. 2 GVG.",
      "Claims under section 839 BGB and Article 34 GG go to the ordinary courts. Check the regional court’s special jurisdiction under section 71(2) no. 2 GVG."]);

  const dutyToFile = path("InsO", "15a", "Insolvenzantragspflicht");
  const filing = ["Wer muss einen Insolvenzantrag stellen?", "Who must file for insolvency?"];
  const filingNote = ["Bei einem von § 15a InsO erfassten Schuldner sind die verantwortliche Person, der Eintritt des Eröffnungsgrunds und der Zeitpunkt des Antrags gesondert zu prüfen.",
    "For debtors covered by section 15a InsO, check who must file, when the ground for insolvency arose, and when the petition must be filed."];
  link("zahlungsunfaehigkeit-antrag", path("InsO", "17", "Zahlungsunfähigkeit am Stichtag"), yes, dutyToFile, filing, filingNote);
  link("ueberschuldung-antrag", path("InsO", "19", "Überschuldung"), yes, dutyToFile, filing, filingNote);
  link("insolvenzreife-zahlung", dutyToFile, yes, path("InsO", "15b", "Erstattung verbotswidriger Zahlungen"),
    ["Zahlungen nach Eintritt der Insolvenzreife prüfen", "Check payments made after insolvency began"],
    ["Hat die verantwortliche Person danach noch Zahlungen veranlasst, ist zu prüfen, ob sie mit der Sorgfalt eines ordentlichen Geschäftsleiters vereinbar waren und ob Erstattung geschuldet ist.",
      "If the responsible person authorized payments afterward, check whether a prudent manager could have made them and whether reimbursement is owed."]);

  const defectiveClause = path("BGB", "307", "Gesamtprüfung · Unwirksamkeit einer einbezogenen Klausel");
  link("klausel-restvertrag", defectiveClause, yes, path("BGB", "306", "Restvertrag und gesetzlicher Ersatz"),
    ["Was gilt im Vertrag ohne diese Klausel?", "What terms apply without this clause?"],
    ["Entfällt eine unwirksame AGB-Klausel, bestimmt § 306 BGB die Folgen für den übrigen Vertrag und den gesetzlichen Ersatz.",
      "If a standard term is ineffective, section 306 BGB governs the rest of the contract and the statutory terms that replace it."]);
  link("klausel-zahlung-zurueck", defectiveClause, yes,
    path("BGB", "812", "Zahlung aufgrund einer unwirksamen AGB-Klausel zurückfordern"),
    ["Unter der Klausel gezahltes Geld zurückverlangen", "Check recovery of money paid under the clause"],
    ["Ist aufgrund der unwirksamen Klausel bereits Geld geflossen, sind der Rechtsgrund der Zahlung und mögliche Rückforderungssperren zu prüfen.",
      "If money has already changed hands under the ineffective term, check the legal basis for payment and any bars to recovery."]);
  link("mangel-nacherfuellung", path("BGB", "434", "Sachmangel beim Kauf · Abs. 1 bis 4"), yes,
    path("BGB", "439", "Nacherfüllung beim Kauf · Abs. 1"),
    ["Reparatur oder Ersatzlieferung prüfen", "Check a claim for repair or replacement"],
    ["Verlangt der Käufer Abhilfe wegen des Mangels, führen § 437 Nr. 1 und § 439 BGB zur Prüfung der Nacherfüllung.",
      "If the buyer wants the defect remedied, sections 437 no. 1 and 439 BGB govern the claim for repair or replacement."]);
  link("pflegebegutachtung-pflegegrad", path("SGB XI", "18", "Begutachtung nach einem Pflegeantrag"), yes,
    path("SGB XI", "15", "Pflegegrad anhand des Gutachtens prüfen"),
    ["Pflegegrad anhand des Gutachtens einordnen", "Assess the care grade using the evaluation"],
    ["Sobald die Bewertungen im Gutachten vorliegen, lässt sich die Zuordnung zum Pflegegrad nach § 15 SGB XI prüfen.",
      "Once the evaluation findings are available, use them to assess the care grade under section 15 SGB XI."]);

  const paymentRefund = path("BGB", "675u", "Erstattung einer nicht autorisierten Zahlung");
  link("zahlung-ohne-zustimmung", path("BGB", "675f", "Autorisierten Zahlungsauftrag ausführen"),
    fact("p1", "Zustimmung des Zahlers", "no"), paymentRefund,
    ["Erstattung einer ausgeführten Zahlung prüfen", "Check reimbursement of an executed payment"],
    ["Hat die Bank die Zahlung trotzdem ausgeführt, kommt ein Erstattungsanspruch in Betracht. Ob der konkrete Zahlungsvorgang wirksam autorisiert war, wird dort geprüft.",
      "If the bank went ahead with the payment, the payer may be entitled to reimbursement. Check whether this particular transaction had valid authorization."]);
  link("zahlung-gegenanspruch", paymentRefund, fact("p2", "Fehlende Autorisierung"),
    path("BGB", "675v", "Ersatz bis 50 Euro · Abs. 1"),
    ["Gegenanspruch bei Missbrauch des Zahlungsinstruments prüfen", "Check the provider’s claim for misuse of a payment instrument"],
    ["Wurde etwa eine verlorene oder gestohlene Karte missbraucht, kann der Dienstleister unter den Voraussetzungen des § 675v BGB selbst Ersatz verlangen. Die Ausnahmen sind gesondert zu prüfen.",
      "If a lost or stolen card was misused, the provider may have its own claim under section 675v BGB. Check the statutory exceptions."]);
  link("automatisierter-vorgang-computerbetrug", path("StGB", "263", "Betrug nach Vermögensentscheidung einordnen"),
    {key: "p0", label: "Weg der Vermögensminderung", branch: "Automatisierter Vorgang"},
    path("StGB", "263a", "Computerbetrug · automatisierter Vermögensschaden"),
    ["Computerbetrug gesondert prüfen", "Check for computer fraud"],
    ["Hat ein Datenverarbeitungsvorgang das Vermögen unmittelbar gemindert, klären Sie die gesetzliche Form der Einwirkung, den Schaden und die Absicht rechtswidriger Bereicherung.",
      "If automated data processing directly caused the loss, check the statutory form of interference, financial loss, and intent to obtain an unlawful financial benefit."]);
  link("asyl-eilantrag-klage", path("AsylG", "36", "Eilrechtsschutz bei Ablehnung des Asylantrags"),
    {all: [fact("p0", "Neues Zuerkennungsverfahren"), fact("p1", "Erfasster Bescheid")]},
    path("AsylG", "74", "Klage gegen den Asylbescheid"),
    ["Klagefrist für den Asylbescheid prüfen", "Check the deadline to challenge the asylum decision"],
    ["Neben dem Eilantrag hat die Klage gegen den Bescheid eine eigene Frist. Geprüft werden die angegriffene Entscheidung, ihre Zustellung und die dafür geltende Frist.",
      "The main challenge to the decision has its own deadline alongside the urgent application. Check the decision being challenged, service, and the applicable filing period."]);
  link("benachteiligung-arbeitsgericht", path("AGG", "15", "Entschädigung wegen Benachteiligung im Arbeitsleben"),
    {all: [fact("p0", "Beteiligte im Arbeitsleben"), fact("p1", "Bezug zum Arbeitsverhältnis")]},
    path("ArbGG", "2", "Arbeitsrechtsweg für eine Individualstreitigkeit"),
    ["Zuständigkeit des Arbeitsgerichts prüfen", "Check whether the labor court has jurisdiction"],
    ["Soll eine Entschädigung wegen einer Benachteiligung bei der Bewerbung oder im Arbeitsverhältnis eingeklagt werden, prüfen Sie den Rechtsweg anhand der Beteiligten und des Streitgegenstands.",
      "For a compensation claim based on discrimination in hiring or employment, check jurisdiction by looking at the parties and the subject of the dispute."]);
  link("weg-beschluss-klagefristen", path("WEG", "44", "Wohnungseigentümerbeschluss anfechten"),
    fact("p1", "Bestimmter Eigentümerbeschluss"), path("WEG", "45", "Fristen der Beschlussanfechtung prüfen"),
    ["Fristen für Klage und Begründung prüfen", "Check the deadlines for filing and stating the grounds"],
    ["Für die Anfechtung eines Eigentümerbeschlusses regelt § 45 WEG gesonderte Fristen für die Erhebung und die Begründung der Klage.",
      "Section 45 WEG sets separate deadlines for filing a challenge to a condominium owners’ resolution and for stating the grounds."]);
  link("markenverletzung-auskunft", path("MarkenG", "14", "Schadensersatz wegen Markenverletzung"),
    yes, path("MarkenG", "19", "Herkunft und Vertriebsweg erfahren"),
    ["Auskunft über Herkunft und Vertriebsweg verlangen", "Check the right to information about origin and distribution"],
    ["Wer Herkunft oder Vertriebswege rechtsverletzender Waren oder Dienstleistungen ermitteln will, kann die Voraussetzungen eines Auskunftsanspruchs nach § 19 MarkenG prüfen.",
      "To trace the origin or distribution of infringing goods or services, check the right to information under section 19 MarkenG."]);
  const defaultInPayment = path("BGB", "286", "Schuldnerverzug");
  link("kaufpreis-verzug", path("BGB", "433", "Kaufpreiszahlung · Abs. 2"), yes, defaultInPayment,
    ["Ist der Käufer mit der Zahlung in Verzug?", "Is the buyer in default on payment?"],
    ["Steht der fällige Kaufpreis noch aus, prüfen Sie, ob eine Mahnung oder ein anderer Verzugsauslöser vorliegt und ob der Käufer die Verzögerung zu vertreten hat.",
      "If the price is due and still unpaid, check whether a demand for payment or another event triggered default and whether the buyer is responsible for the delay."]);
  link("verzug-zinsen", defaultInPayment, yes, path("BGB", "288", "Verzugszinsen"),
    ["Zinsen für die verspätete Zahlung prüfen", "Check interest on the late payment"],
    ["Ist die geschuldete Leistung eine Geldzahlung, prüfen Sie den Verzugszeitraum und den für die Forderung geltenden Zinssatz.",
      "If the obligation is to pay money, check the period of default and the interest rate that applies to the claim."]);

  const request = path("StPO", "158", "Wirksame Anbringung eines Strafantrags");
  link("sachbeschaedigung-strafantrag", path("StGB", "303", "Sachbeschädigung · Abs. 1"), yes, request,
    ["Strafantrag wegen der Sachbeschädigung prüfen", "Check a request to prosecute the property damage"],
    ["Nach § 303c StGB läuft die Strafverfolgung grundsätzlich auf Antrag. Hält die Strafverfolgungsbehörde ein Einschreiten wegen besonderen öffentlichen Interesses für geboten, kann sie von Amts wegen vorgehen.",
      "Under section 303c StGB, prosecution generally requires a request. The authorities may proceed on their own if they find that a special public interest warrants prosecution."]);
  link("koerperverletzung-strafantrag", path("StGB", "223", "Körperverletzung nach Tatbegehung einordnen"),
    {all: [fact("p0", "Vorsätzliche Körperverletzung · Grundtatbestand"), {key: "p1", label: "Tatbegehung", branch: "Nur die Verletzung"}]},
    request, ["Strafantrag wegen einfacher Körperverletzung prüfen", "Check a request to prosecute bodily injury under section 223"],
    ["Wird die vorsätzliche Körperverletzung nach § 223 StGB verfolgt, ist nach § 230 Abs. 1 grundsätzlich ein Strafantrag erforderlich. Die Behörde kann von Amts wegen vorgehen, wenn sie dies wegen besonderen öffentlichen Interesses für geboten hält.",
      "Under section 230(1) StGB, prosecution for intentional bodily injury under section 223 generally requires a request. The authorities may act on their own if they find that a special public interest warrants prosecution."]);
  window.FOLGEPRUEFUNGEN = rules;
})();
