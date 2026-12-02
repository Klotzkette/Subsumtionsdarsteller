// Display wording for the assessment. The original model questions also appear in
// the expandable explanation. Exact keys prevent applying a paraphrase to another test.
(() => {
  "use strict";
  const questions = [
    [
      "Welcher körperliche Gegenstand gehört zumindest auch einer anderen Person?",
      "Gehörte die Sache ganz oder teilweise jemand anderem als der Person, die gehandelt hat?",
      "Did someone other than the person who acted own all or part of the item?",
      "Lea hat sich ein Fahrrad von Ben geliehen. Ben ist Eigentümer geblieben. Für Lea ist das Fahrrad eine fremde Sache.",
      "Lea borrowed a bicycle from Ben. Ben still owns it. From Lea’s perspective, the bicycle belongs to someone else."
    ],
    [
      "Welche nicht nur unerhebliche Beeinträchtigung der Substanz oder bestimmungsgemäßen Brauchbarkeit ist festgestellt?",
      "War die Sache mehr als nur geringfügig beschädigt oder in ihrer Nutzung für den vorgesehenen Zweck mehr als nur geringfügig eingeschränkt?",
      "Was the item more than slightly damaged, or was its usefulness for its intended purpose more than slightly impaired?",
      "Nach einem Schlag ist die Felge so verbogen, dass sich das Rad nicht mehr drehen kann. Das Fahrrad lässt sich erst nach einer Reparatur wieder fahren.",
      "A blow bent the rim so badly that the wheel can no longer turn. The bicycle needs a repair before it can be ridden again."
    ],
    [
      "Wodurch ist die bestimmungsgemäße Brauchbarkeit vollständig aufgehoben worden?",
      "War die Sache für ihren vorgesehenen Zweck überhaupt nicht mehr zu gebrauchen?",
      "Was the item completely unusable for its intended purpose?"
    ],
    [
      "Wodurch hat das Verhalten den Erfolg verursacht? Welches rechtlich missbilligte Risiko hat sich gerade im Erfolg verwirklicht?",
      "Hat das Verhalten die Folge verursacht, und hat sich darin gerade die rechtlich unzulässige Gefahr dieses Verhaltens verwirklicht?",
      "Did the conduct cause the outcome, and did that outcome result from the legally prohibited risk the conduct created?"
    ],
    [
      "Welche Tatsachen belegen Wissen und Wollen hinsichtlich der objektiven Tatbestandsmerkmale bei der Tat?",
      "Wusste die Person, was sie tat, und wollte sie die Tat so begehen oder nahm sie diese zumindest billigend in Kauf?",
      "Was the person aware of the facts of the offense and did they intend to commit it or at least accept that it might happen?"
    ],
    [
      "Welches nach § 823 Abs. 1 BGB geschützte Rechtsgut oder sonstige absolute Recht des Anspruchstellers wurde beeinträchtigt?",
      "Wurde ein geschütztes Recht dieser Person verletzt, etwa ihr Eigentum, ihre Gesundheit oder ihre Freiheit?",
      "Was one of this person’s protected rights harmed, such as their property, health, or liberty?"
    ],
    [
      "Welche Handlung oder welches pflichtwidrige Unterlassen verursachte die Verletzung in rechtlich zurechenbarer Weise?",
      "Hat die andere Person die Verletzung verursacht, und ist ihr diese rechtlich zuzurechnen? Auch ein Unterlassen zählt, wenn sie hätte handeln müssen.",
      "Can the injury legally be attributed to the other person because of something they did or failed to do despite a duty to act?"
    ],
    [
      "Woraus folgt die Rechtswidrigkeit des Eingriffs unter Berücksichtigung etwaiger Rechtfertigungsgründe und einer gegebenenfalls gebotenen Interessenabwägung?",
      "War der Eingriff rechtswidrig, auch wenn man mögliche Rechtfertigungen und eine nötige Abwägung der Interessen berücksichtigt?",
      "Was the interference unlawful after considering any justification and any required balancing of interests?"
    ],
    [
      "Welche Tatsachen tragen Vorsatz oder Fahrlässigkeit und die deliktsrechtliche Verantwortlichkeit der handelnden Person?",
      "Hat die Person vorsätzlich oder fahrlässig gehandelt und kann sie dafür rechtlich verantwortlich gemacht werden?",
      "Did the person act intentionally or negligently, and can they be held legally responsible?"
    ],
    [
      "Welcher konkrete Schaden ist durch die Rechtsgutsverletzung zurechenbar entstanden?",
      "Ist durch diese Verletzung ein konkreter Schaden entstanden, der ihr rechtlich zugerechnet werden kann?",
      "Did the injury cause a specific loss that can legally be attributed to it?"
    ],
    [
      "Wer hat wem den Kauf so bestimmt oder bestimmbar angeboten, dass ein einfaches Einverständnis genügt? Welche Parteien, welcher Kaufgegenstand und welcher Kaufpreis ergeben sich aus der Erklärung?",
      "Hat eine Seite der anderen einen Kauf angeboten, bei dem ein einfaches Ja genügte? Dafür muss erkennbar sein, wer was zu welchem Preis kaufen soll.",
      "Did one side offer a deal the other could accept just by saying yes? The offer must make it possible to tell who is buying what and at what price.",
      "„Ich verkaufe dir dieses Fahrrad für 200 Euro“, sagt Mira zu Tom. Er kann ihr Angebot mit einem einfachen Ja annehmen.",
      "Mira tells Tom, “I’ll sell you this bicycle for 200 euros.” Tom can accept this offer simply by saying yes."
    ],
    [
      "Wer hat das Angebot rechtzeitig und inhaltlich übereinstimmend angenommen? Ist die Erklärung wirksam geworden oder war ihr Zugang entbehrlich?",
      "Hat die andere Seite rechtzeitig zu genau diesem Angebot Ja gesagt? Die Annahme muss zugegangen sein, außer wenn das Gesetz darauf verzichtet.",
      "Did the other side accept this exact offer in time? The acceptance must have reached the person who made the offer unless the law dispenses with that requirement.",
      "Mira bietet Tom im Gespräch ihr Fahrrad für 200 Euro an. Tom antwortet sofort, dass er es für 200 Euro kauft. Er nimmt ihr Angebot unverändert an.",
      "In a conversation, Mira offers to sell Tom her bicycle for 200 euros. Tom immediately agrees to buy it for 200 euros. He accepts her terms."
    ],
    [
      "Hat die Person selbst erklärt oder eine bereits festgelegte Erklärung durch einen Boten richtig übermitteln lassen?",
      "Hat die Person selbst erklärt, was sie wollte, oder hat ein Bote ihre Erklärung richtig weitergegeben?",
      "Did the person make the statement themselves, or did a messenger accurately pass it on for them?"
    ],
    [
      "Hat sie das in ihrem Namen geschlossene Geschäft nachträglich wirksam genehmigt?",
      "Hat die Person dem Geschäft, das jemand in ihrem Namen abgeschlossen hat, später wirksam zugestimmt?",
      "Did the person later give legally effective approval to the transaction someone made in their name?"
    ],
    [
      "Welcher wirksame Kaufvertrag verbindet die Beteiligten?",
      "Gibt es zwischen Käufer und Verkäufer einen wirksamen Kaufvertrag?",
      "Do the buyer and seller have a valid sales contract?"
    ],
    [
      "Welche Beseitigung des Mangels verlangt der Käufer?",
      "Verlangt der Käufer, dass der Verkäufer den Mangel behebt?",
      "Is the buyer asking the seller to fix the defect?"
    ],
    [
      "Welche mangelfreie Sache verlangt der Käufer als Nachlieferung?",
      "Verlangt der Käufer eine mangelfreie Ersatzsache?",
      "Is the buyer asking for a replacement item that is free of defects?"
    ],
    [
      "Welche Zustimmung zu dieser Zahlung bestreitet der Zahler? Welche Freigabe oder Vertretung behauptet der Dienstleister? Bei bestrittener Autorisierung ist § 675w zu prüfen. Die technische Aufzeichnung allein belegt die Zustimmung nicht notwendigerweise.",
      "Wurde die Zahlung ohne Zustimmung des Zahlers ausgeführt? Prüfen Sie auch, ob jemand wirksam für ihn zugestimmt hat.",
      "Was the payment made without the payer’s consent? Consider whether someone with authority consented on the payer’s behalf.",
      "Auf Leas Konto erscheint eine Zahlung, die sie nie freigegeben hat. Auch eine von ihr bevollmächtigte Person hat der Zahlung nicht zugestimmt.",
      "A payment appears on Lea’s account. She never approved it, and nobody authorized to act on her behalf approved it either."
    ],
    [
      "Stand die bewegliche Sache im Zeitpunkt der Wegnahme mindestens im Miteigentum einer anderen Person?",
      "Gehörte die bewegliche Sache bei der Wegnahme ganz oder teilweise jemand anderem?",
      "When the movable item was taken, did someone else own all or part of it?"
    ],
    [
      "Hatte eine andere Person tatsächliche Sachherrschaft über die Sache?",
      "Hatte jemand anderes die Sache tatsächlich unter seiner Kontrolle?",
      "Did someone else have actual control over the item?"
    ],
    [
      "Soll das konkrete Geschäft im Inland betrieben oder die Dienstleistung hier erbracht werden?",
      "Soll dieses Geschäft in Deutschland betrieben oder diese Dienstleistung hier erbracht werden?",
      "Will this business be conducted or this service provided in Germany?"
    ],
    [
      "War der Inhalt vor Vertragsschluss für eine Vielzahl von Verträgen festgelegt? Eine Mehrfachverwendungsabsicht kann auch bei einem Dritten vorliegen.",
      "War die Regel schon vorher für viele Verträge formuliert? Auch ein Dritter kann sie für den wiederholten Gebrauch entworfen haben.",
      "Was the term drafted in advance for use in multiple contracts? Someone other than the parties may have drafted it for repeated use."
    ],
    [
      "Blieb der betreffende Regelungsinhalt vorgegeben, ohne dass der Verwender seinen Kern ernsthaft zur Disposition gestellt und dem Gegenüber reale Einflussnahme ermöglicht hat?",
      "Blieb der Inhalt im Kern vorgegeben, ohne dass die andere Seite ihn bei echten Verhandlungen beeinflussen konnte?",
      "Was the substance of the term fixed in advance without giving the other party a real opportunity to influence it in negotiations?"
    ],
    [
      "Behält die Klausel für den Streitpunkt nach Abgleich mit wirksamen individuellen Vereinbarungen einen eigenen Anwendungsbereich?",
      "Bleibt für die Klausel an diesem Punkt noch etwas zu regeln, wenn man berücksichtigt, was die Parteien im Einzelfall wirksam vereinbart haben?",
      "After taking into account any effective individual agreement, is there still something for the standard term to govern on this issue?"
    ],
    [
      "Welchen konkreten vermögenswerten Vorteil hat der Anspruchsgegner erhalten, etwa Eigentum, Besitz oder die Befreiung von einer Verbindlichkeit?",
      "Hat die andere Seite etwas von wirtschaftlichem Wert erhalten, etwa Geld, den Besitz einer Sache oder die Befreiung von einer Schuld?",
      "Did the other side receive something of economic value, such as money, possession of an item, or release from a debt?"
    ],
    [
      "Wer hat das Vermögen des Empfängers bewusst und zweckgerichtet vermehrt? Wessen Leistung lag nach dem aus Empfängersicht erkennbaren Zweck vor?",
      "Hat die Person, die jetzt etwas zurückverlangt, der anderen Seite den Vorteil bewusst für einen bestimmten Zweck verschafft? Maßgeblich ist, wie der Empfänger den Zweck verstehen durfte.",
      "Did the person now seeking a return deliberately confer the benefit on the other side for a particular purpose? Consider how the recipient could reasonably understand that purpose."
    ],
    [
      "Weshalb fehlte von Anfang an ein Rechtsgrund für das Behaltendürfen? Welche Vereinbarung, Verbindlichkeit oder gesetzliche Grundlage kam für den konkreten Leistungszweck in Betracht?",
      "Gab es von Anfang an keinen rechtlichen Grund, aus dem der Empfänger das Geleistete für diesen Zweck behalten durfte, etwa einen Vertrag oder eine bestehende Schuld?",
      "From the outset, was there no contract, debt, or other legal basis entitling the recipient to keep what was provided for this purpose?"
    ],
    [
      "Aus welchem Erwerbsvorgang oder welcher Eigentumsvermutung ergibt sich das heutige Eigentum des Anspruchstellers an der konkreten Sache?",
      "Gehört die konkrete Sache heute der Person, die sie herausverlangt? Berücksichtigen Sie auch eine anwendbare gesetzliche Eigentumsvermutung.",
      "Does the person asking for the item own it now? Take any applicable statutory presumption of ownership into account."
    ],
    [
      "Welche Tatsachen belegen unmittelbaren oder mittelbaren Besitz des Anspruchsgegners an derselben Sache?",
      "Besitzt die andere Seite genau diese Sache selbst? Auch mittelbarer Besitz zählt, etwa wenn sie die Sache einem Mieter überlassen hat, der ihr den Besitz vermittelt.",
      "Does the other side possess this very item, either directly or indirectly through someone holding it on its behalf?"
    ],
    [
      "Welches vertragliche, vorvertragliche oder gesetzliche Schuldverhältnis bestand zwischen den Beteiligten?",
      "Bestand zwischen den Beteiligten eine rechtliche Beziehung mit Pflichten, etwa aus einem Vertrag, aus Vertragsverhandlungen oder kraft Gesetzes?",
      "Was there a legal relationship imposing duties between the parties, for example under a contract, in contract negotiations, or by operation of law?"
    ],
    [
      "Welche Pflicht aus dem Schuldverhältnis bestand konkret, und wodurch wich das Verhalten des Schuldners davon ab?",
      "Hat die verpflichtete Person anders gehandelt, als sie nach dieser rechtlichen Beziehung hätte handeln müssen?",
      "Did the person who owed the duty act differently from what this legal relationship required?"
    ],
    [
      "Welcher ersatzfähige Schaden entstand gerade durch die Pflichtverletzung? Wie unterscheidet sich die tatsächliche Lage von der Lage bei pflichtgemäßem Verhalten?",
      "Hat gerade die Pflichtverletzung einen ersatzfähigen Schaden verursacht? Vergleichen Sie die tatsächliche Lage mit der Lage, die bei pflichtgemäßem Verhalten bestünde.",
      "Did this breach cause a compensable loss? Compare the actual situation with what would have happened if the duty had been fulfilled."
    ],
    [
      "Hat die Täuschung bei dieser Person eine Fehlvorstellung hervorgerufen oder aufrechterhalten?",
      "Hat die getäuschte Person deshalb etwas Falsches für wahr gehalten oder weiter daran geglaubt?",
      "Did the deception lead the person to believe something false or cause them to keep believing it?"
    ],
    [
      "Sollte der Vorteil die unmittelbare Kehrseite des Vermögensschadens sein?",
      "Sollte gerade das, was die andere Seite wirtschaftlich verlor, der handelnden Person oder einem Dritten zugutekommen?",
      "Was the benefit that the person sought for themselves or someone else meant to come directly from the other side’s financial loss?"
    ],
    [
      "Ist gegen einen wirksamen Verwaltungsakt ein grundsätzlich suspensiv wirkender Widerspruch oder eine Anfechtungsklage erhoben?",
      "Wurde gegen einen wirksamen Verwaltungsakt Widerspruch eingelegt oder Anfechtungsklage erhoben? Es muss ein Rechtsbehelf sein, der grundsätzlich aufschiebende Wirkung hat.",
      "Was an administrative objection or an action to set aside an effective administrative act filed? The type of challenge must generally suspend the act’s enforceability."
    ],
    [
      "Welche Tätigkeit und welche Nummer des § 2 Abs. 1 machen die Person oder Organisation im konkreten Fall zum Verpflichteten?",
      "Übt die Person oder Organisation im konkreten Fall eine Tätigkeit aus, für die § 2 Abs. 1 GwG sie zur verpflichteten Person oder Stelle macht?",
      "In this case, does the person or organization perform an activity that makes it an obliged entity under section 2(1) of the German Money Laundering Act?"
    ],
    [
      "Welche Tatsachen zeigen, dass diese Offenlegung nach § 11 Abs. 6 Satz 3 unterblieben ist?",
      "Hat der Vertragspartner die vorgeschriebene Angabe dazu unterlassen, ob er für einen wirtschaftlich Berechtigten handelt?",
      "Did the contracting party fail to disclose, as required, whether it was acting for a beneficial owner?"
    ]
  ];
  globalThis.Alltagsfragen = new Map(questions.map(([original, de]) => [original, de]));
  const examples = questions.filter(([, , , example]) => example);
  globalThis.MerkmalBeispiele = new Map(examples.map(([original, , , example]) => [original, example]));
  Object.assign(globalThis.SPRACHE_EN ||= {},
    Object.fromEntries(examples.map(([, , , de, en]) => [de, en])),
    Object.fromEntries(questions.map(([, de, en]) => [de, en])), {
      "Noch unbeantwortet": "Not answered yet",
      "Frage wählen": "Choose a question",
      "Einwand auswählen": "Choose a defense",
      "Geschütztes Rechtsgut oder Recht": "Protected interest or right",
      "Zurechenbares Verhalten": "Conduct giving rise to liability",
      "Ersatzfähiger Folgeschaden": "Compensable loss arising from the injury",
      "Verschulden und Verantwortlichkeit": "Fault and legal responsibility",
      "Schritt für Schritt": "One step at a time",
      "Alle Fragen": "All questions",
      "Was wird hier geprüft? (Obersatz)": "What issue are we deciding?",
      "Was wird hier geprüft? (Obersatz und Gesetzestext)": "What issue are we deciding under this provision?",
      "Welche Frage möchten Sie klären?": "Which question would you like to answer?",
      "Was bedeutet das genau?": "What does this mean?",
      "Rechtliche Erläuterung": "Legal explanation",
      "Was wird zu diesem Punkt vorgetragen?": "What does this side say about this point?",
      "Was sagt die andere Seite dazu?": "How does the other side respond?",
      "Was steht dazu fest?": "What has been established?",
      "Geht es um Tatsachen oder um Recht?": "Is this a question of fact or law?",
      "Wer trägt die Beweislast, wenn die Tatsache ungeklärt bleibt?": "Who bears the burden of proof if this fact remains unresolved?",
      "Was wird für diesen Fall angenommen?": "What is assumed for this case?",
      "Trifft das auf Ihren Fall zu?": "Does this apply in your case?",
      "Fallannahme": "Case assumption",
      "Prüfpunkt": "Assessment step",
      "Beispiel": "Example",
      "Die gewählte Variante bestimmt die weiteren Fragen oder das Ergebnis dieses Zweigs.": "The option you choose determines the next questions or the result of this branch.",
      "Die Beteiligten schildern diesen Punkt unterschiedlich.": "The parties give different accounts of this point.",
      "Dieser Punkt muss für den gewählten Prüfweg vorliegen.": "This assessment requires this element.",
      "Dieser Punkt ist erfüllt. Weitere Voraussetzungen werden gesondert geprüft.": "This element is met. Other requirements are assessed separately.",
      "Dem gewählten Prüfweg fehlt eine Voraussetzung.": "A requirement for this assessment is missing.",
      "Alle Teile dieser Gruppe müssen vorliegen.": "Every part of this group is required.",
      "Dieser Teil der Gruppe ist erfüllt.": "This part of the group is met.",
      "Der Gruppe fehlt ein notwendiger Teil.": "A required part of this group is missing.",
      "Für diese Gruppe reicht eine der Alternativen.": "Any one of the alternatives is enough for this group.",
      "Diese Alternative genügt für den gemeinsamen Prüfpunkt.": "This alternative satisfies the group.",
      "Eine andere Alternative kann den gemeinsamen Prüfpunkt noch erfüllen.": "The group can still be met through another alternative.",
      "Hier entscheiden Sie, ob diese Fallvariante zu Ihrem Fall passt.": "Your answer determines whether this version of the case fits the facts.",
      "Prüfen Sie die weiteren Fragen dieser Variante.": "Continue with the remaining questions for this version of the case.",
      "Diese Fallvariante passt nicht. Wählen Sie gegebenenfalls eine andere.": "This version of the case does not fit. Consider another version.",
      "Dieser Punkt gehört zur ausgewählten Variante.": "This element is required for the selected branch.",
      "Dieser Punkt der ausgewählten Variante ist erfüllt.": "This element of the selected branch is met.",
      "Der ausgewählten Variante fehlt eine Voraussetzung.": "A requirement for the selected branch is missing.",
      "Hier prüfen Sie eine Voraussetzung des Einwands.": "This is a requirement for the defense.",
      "Dieser Punkt spricht für den geprüften Einwand.": "This element of the defense is met.",
      "Dem geprüften Einwand fehlt diese Voraussetzung.": "The defense is missing this requirement.",
      "Dieser Punkt bleibt offen.": "This element remains unresolved.",
      "Diese Angaben stehen fest": "Confirm these facts",
      "Beide Seiten bestätigen, dass Käufer und Verkäufer selbst einen wirksamen Kaufvertrag geschlossen haben.": "Both sides agree that the buyer and seller personally entered into a valid sales contract.",
      "„Streitig“ als Antwort anbieten": "Include “Disputed” as an answer",
      "Was spricht gegen den Anspruch?": "Could a defense defeat or limit the claim?",
      "Beruft sich die Gegenseite auf einen Einwand?": "Is the other side raising a defense?",
      "Welche Einwendungen oder Einreden bringt sie vor?": "Which defenses is the other side raising?",
      "Für diesen Einwand sind keine Fragen hinterlegt. Seine Wirkung auf den Anspruch bleibt offen.": "This assessment has no questions for this defense. Its effect on the claim is still open.",
      "Nach Ihren Angaben passt die gewählte Fallvariante hier nicht.": "Based on your answers, this version of the case does not fit.",
      "Nach Ihren Antworten fehlt mindestens eine notwendige Voraussetzung.": "Your answers indicate that at least one required condition is missing.",
      "Für das Ergebnis ist noch mindestens eine Frage offen.": "At least one question that affects the result is still open.",
      "Ein entscheidender Punkt ist streitig": "A point that affects the result is disputed",
      "Das Ergebnis hängt davon ab, wie der streitige Punkt geklärt wird.": "The result depends on how the disputed point is resolved.",
      "Die Voraussetzungen sind erfüllt. Prüfen Sie noch, ob die Gegenseite einen Einwand erhebt und ob er greift.": "The requirements are met. Check whether the other side raises a defense and whether it applies.",
      "Mindestens ein Einwand ist noch zu prüfen.": "At least one defense still needs to be assessed.",
      "Ein Einwand ist streitig": "A defense is disputed",
      "Es ist noch zu klären, was in Bezug auf den Einwand tatsächlich passiert ist.": "The facts behind the defense still need to be established.",
      "Ein Einwand greift nach Ihren Angaben": "A defense applies based on your answers",
      "Die geprüften Voraussetzungen sind erfüllt": "The requirements assessed here are met",
      "Nach Ihren Angaben ist diese Vorschrift auf den Fall anwendbar.": "Based on your answers, this provision applies to the case.",
      "Die Klickprüfung beginnt mit den Angaben zum Fall. In der Relation kommt hinzu, was die Gegenseite einwendet und welche Tatsachen sich belegen lassen. Deshalb kann das Ergebnis hier noch offen sein.": "The assessment starts with the facts entered. Case analysis also considers the other side’s response and what can be proved. Its result may still be open.",
      "Wer verlangt was? (Schlüssigkeit)": "Does the claimant’s account support the claim?",
      "Angenommen, die Angaben der klagenden Seite stimmen. Reichen sie aus, um den Anspruch zu begründen?": "Assume the claimant’s account is true. Do those facts establish the claim?",
      "Was hält die Gegenseite entgegen? (Erheblichkeit)": "Could the other side’s response change the result?",
      "Bestreitet die Gegenseite eine Tatsache, auf die es ankommt? Oder bringt sie eigene Tatsachen vor, die das Ergebnis ändern könnten?": "Does the other side dispute a fact that matters? Or does it offer facts of its own that could change the result?",
      "Wie antwortet die klagende Seite? (Replik)": "How does the claimant reply?",
      "Welche Angaben der Gegenseite erkennt die klagende Seite an? Welche bestreitet sie, und was hält sie ihnen entgegen?": "Which of the other side’s statements does the claimant accept? Which does the claimant dispute, and what is the response?"
    });
})();
