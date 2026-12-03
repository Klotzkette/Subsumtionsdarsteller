// The examples and their variations are fictional. Intake asks about the user's own facts.
(() => {
  "use strict";
  const fact = (key, label, labelEn, de, en, value = "yes") => ({key, label, labelEn, de, en, value});
  const ask = (key, de, en) => ({key, text: [de, en]});

  (window.NORMALFALL_BEISPIELE ||= []).push(
    {
      law: "StGB", id: "242", title: "Diebstahl · Tatbestand", basis: "§ 242 Abs. 1 StGB",
      label: ["Das Handy vom Café-Tisch", "A phone taken from a café table"],
      question: ["Ist die Mitnahme des Handys Diebstahl?", "Does taking the phone amount to theft?"],
      story: ["Nora sitzt im Café, ihr Handy liegt vor ihr. Leon kennt Nora und weiß, dass es ihr gehört. Gegen ihren Willen nimmt er es mit nach Hause. Er will es als eigenes Handy behalten und weiß, dass ihm das Gerät nicht zusteht.",
        "Nora is sitting at a café with her phone in front of her. Leon knows Nora and knows the phone belongs to her. Against her wishes he takes it home. He intends to keep it as his own and knows he has no right to it."],
      facts: [
        fact("p0", "Fremde bewegliche Sache", "Movable property belonging to another", "Das Handy gehört Nora und lässt sich mitnehmen.", "The phone belongs to Nora and can be moved."),
        fact("p1", "Wegnahme", "Taking from another’s control", "Nora hat das Gerät bei sich. Ohne ihre Zustimmung bringt Leon es in seinen alleinigen Zugriff.", "Nora has the device with her. Without her consent, Leon takes sole control of it."),
        fact("p2", "Vorsatz zur Tatzeit", "Intent when taking it", "Leon weiß, wem das Handy gehört. Er entzieht es Nora bewusst.", "Leon knows who owns the phone and deliberately takes control of it away from Nora."),
        fact("p3", "Zueignungsabsicht", "Intent to take it as his own", "Leon will das Gerät selbst nutzen und Nora dauerhaft davon ausschließen.", "Leon intends to use the device as his own and permanently deprive Nora of it."),
        fact("p4", "Rechtswidrigkeit der erstrebten Zueignung", "No right to take ownership", "Leon hat keinen Anspruch auf genau dieses Handy und weiß das.", "Leon has no enforceable claim to ownership of this particular phone and knows it."),
      ],
      result: ["Die Tatsachen erfüllen die Merkmale des vollendeten Diebstahls. Leon hat Noras Handy weggenommen, um es als eigenes zu behalten.", "The facts establish the elements of completed theft. Leon took Nora’s phone intending to keep it as his own."],
      change: {answers: {p2: "no", p3: "no", p4: "no"}, question: ["Was wäre, wenn Leon die beiden gleichen Handys ehrlich verwechselt?", "What if Leon genuinely mixes up two identical phones?"], result: ["Hält Leon Noras Handy für sein eigenes, fehlt ihm bei der Mitnahme der Vorsatz zum Diebstahl (§ 16 Abs. 1 StGB).", "If Leon believes Nora’s phone is his own, he lacks the intent required for theft when he takes it (section 16(1) StGB)."]},
      intake: {area: "strafrecht", situation: ["Jemand hat eine fremde Sache mitgenommen.", "Someone took property belonging to someone else."], questions: [
        ask("p0", "Lässt sich die Sache bewegen und gehört sie ganz oder teilweise jemand anderem als der Person, die sie mitnahm?", "Can the item be moved, and does it belong wholly or partly to someone other than the person who took it?"),
        ask("p1", "Hat die Person die Sache der Kontrolle eines anderen entzogen und ohne dessen Einverständnis in die eigene oder fremde Kontrolle gebracht?", "Did the person take the item out of someone’s control and put it under their own or someone else’s control without permission?"),
      ]},
    },
    {
      law: "StGB", id: "16", title: "Tatbestandsirrtum nach Abs. 1", basis: "§ 16 Abs. 1, § 242 Abs. 1 StGB",
      label: ["Zwei gleiche Koffer am Bahnhof", "Two identical suitcases at the station"],
      question: ["Was bedeutet die Verwechslung für den Diebstahlsvorsatz?", "What does the mix-up mean for intent to steal?"],
      story: ["Eva und Luis stellen zwei gleiche Koffer nebeneinander. Eva nimmt beim Aufbruch den Koffer von Luis. Sie ist überzeugt, es sei ihr eigener. Erst zu Hause liest sie seinen Namen und ruft ihn an.",
        "Eva and Luis set two identical suitcases side by side. When Eva leaves, she takes Luis’s suitcase, convinced that it is hers. At home she notices his name and calls him."],
      facts: [
        fact("p0", "Gesetzliches Merkmal", "Fact required by the offense", "Für Diebstahl muss die mitgenommene Sache für Eva fremd sein. Der Koffer gehört Luis.", "Theft requires property belonging to someone else. The suitcase belongs to Luis."),
        fact("p1", "Fehlende Kenntnis bei Begehung", "Unaware of that fact at the time", "Beim Mitnehmen glaubt Eva tatsächlich, ihr eigener Koffer stehe vor ihr.", "When Eva takes the suitcase, she genuinely believes it is her own."),
      ],
      result: ["Eva weiß bei der Mitnahme nichts vom fremden Eigentum. Für diese Mitnahme fehlt ihr der Vorsatz zum Diebstahl.", "When she takes the suitcase, Eva does not know it belongs to someone else. She lacks the intent required for theft at that point."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn Eva weiß, dass es Luis’ Koffer ist?", "What if Eva knows it is Luis’s suitcase?"], result: ["Dann irrt Eva nicht über das Eigentum. Ob Diebstahl vorliegt, hängt auch von den übrigen Merkmalen ab, darunter ihre Absicht bei der Mitnahme.", "Eva is no longer mistaken about ownership. Theft still depends on the other elements, including what she intended when she took it."]},
      intake: {area: "strafrecht", situation: ["Ich habe einen Gegenstand verwechselt.", "I mistook someone else’s property for my own."], questions: [
        ask("p1", "War der Person beim Handeln ein für den Tatbestand erforderlicher Umstand unbekannt, etwa dass die Sache einem anderen gehörte?", "When the person acted, were they unaware of a fact the offense requires, such as the item belonging to someone else?"),
      ]},
    },
    {
      law: "StGB", id: "19", title: "Schuldunfähigkeit eines Kindes", basis: "§ 19 StGB",
      label: ["Der Geburtstag nach dem Vorfall", "A birthday after the incident"],
      question: ["Kann Amir für die Tat mit 13 strafrechtlich verantwortlich sein?", "Can Amir be held criminally responsible for an act committed at 13?"],
      story: ["Am 2. Dezember hat Amir absichtlich eine fremde Scheibe beschädigt. Sein vierzehnter Geburtstag ist am 5. Dezember. Die Polizei erfährt erst eine Woche später von dem Vorfall.",
        "On December 2 Amir intentionally damages a window that belongs to someone else. His fourteenth birthday is December 5. The police learn of the incident a week later."],
      facts: [
        fact("p0", "Tatzeit", "Time of the act", "Amir beschädigt die Scheibe am 2. Dezember. Der Tag der späteren Meldung ändert den Tatzeitpunkt nicht.", "Amir damages the window on December 2. Reporting it later does not change the date of the act."),
        fact("p1", "Alter", "Age", "Als Amir die Scheibe beschädigt, ist er noch 13 Jahre alt.", "Amir is still 13 when he damages the window."),
      ],
      result: ["Amir ist bei dieser Tat nach § 19 StGB schuldunfähig. Dass er bei der Meldung schon 14 ist, ändert daran nichts.", "Amir is below the age of criminal responsibility for this act under section 19 StGB. Turning 14 before the report does not change that."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn Amir beim Vorfall schon 14 war?", "What if Amir was already 14 when it happened?"], result: ["Dann scheidet § 19 StGB aus. Ob Amir für die Tat strafrechtlich verantwortlich ist, bleibt gesondert zu prüfen.", "Section 19 StGB then does not apply. Whether Amir is criminally responsible for the act requires a separate assessment."]},
      intake: {area: "strafrecht", situation: ["Ein Kind soll eine Straftat begangen haben.", "A child is accused of committing an offense."], questions: [
        ask("p0", "Steht fest, wann die Person gehandelt hat?", "Has the time of the act been established?"),
        ask("p1", "War die Person beim Vorfall jünger als 14?", "Was the person under 14 when it happened?"),
      ]},
    },
    {
      law: "StPO", id: "52", title: "Zeugnisverweigerungsrecht von Angehörigen", basis: "§ 52 Abs. 1 Nr. 2 StPO",
      label: ["Als Zeugin im Verfahren gegen den Ehemann", "Called as a witness in a spouse’s case"],
      question: ["Darf Ida das Zeugnis verweigern?", "May Ida decline to testify?"],
      story: ["Das Strafgericht lädt die erwachsene Ida als Zeugin. Beschuldigt wird ihr Ehemann. Vor der Befragung will Ida wissen, ob sie in dieser Sache aussagen muss.",
        "The criminal court summons Ida, an adult, as a witness. Her husband is the accused. Before questioning, Ida wants to know whether she has to testify in this case."],
      facts: [
        fact("p0", "Zeugenstellung", "Role as a witness", "Das Gericht will Ida als Zeugin über eine andere Person hören.", "The court wants Ida to testify as a witness about someone else."),
        fact("p1", "Gesetzliche Nähebeziehung", "Qualifying family relationship", "Ida ist mit dem Beschuldigten verheiratet. Ehegatten sind in § 52 Abs. 1 Nr. 2 genannt.", "Ida is married to the accused. Section 52(1) no. 2 covers spouses."),
      ],
      result: ["Ida darf das Zeugnis insgesamt verweigern. Das Gericht muss sie vor der Vernehmung über dieses Recht belehren (§ 52 Abs. 3 StPO).", "Ida may decline to testify altogether. The court must inform her of this right before questioning (section 52(3) StPO)."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn der Beschuldigte nur Idas Nachbar ist?", "What if the accused is simply Ida’s neighbor?"], result: ["Ohne eine der in § 52 Abs. 1 genannten Beziehungen gibt die Nachbarschaft Ida kein Recht, das Zeugnis als Angehörige zu verweigern.", "If none of the relationships listed in section 52(1) applies, being neighbors gives Ida no family-based right to decline to testify."]},
      intake: {area: "strafrecht", situation: ["Ich soll als Zeuge gegen einen Angehörigen aussagen.", "I have been called to testify in a family member’s criminal case."], questions: [
        ask("p0", "Sollen Sie in einem Strafverfahren als Zeugin oder Zeuge über eine andere beschuldigte Person aussagen?", "Are you being asked to testify as a witness in criminal proceedings about another person who is accused?"),
      ]},
    },
    {
      law: "StPO", id: "410", title: "Einspruch gegen einen Strafbefehl", basis: "§ 410 StPO",
      label: ["Ein Strafbefehl im gelben Umschlag", "A penal order served by mail"],
      question: ["Hat Lina wirksam und rechtzeitig Einspruch eingelegt?", "Did Lina file her objection in the required form and on time?"],
      story: ["Ein Strafbefehl des Amtsgerichts wird Lina persönlich zugestellt. Vier Tage später nimmt die Geschäftsstelle desselben Gerichts ihren Einspruch gegen den gesamten Strafbefehl zu Protokoll.",
        "A local court’s penal order is formally served on Lina in person. Four days later, the clerk’s office of that court records her objection to the entire order."],
      facts: [
        fact("p0", "Strafbefehl und Zustellung", "Penal order and service", "Der Strafbefehl wurde Lina wirksam zugestellt. Der Zustelltag ist dokumentiert.", "The penal order was validly served on Lina. The date of service is documented."),
        fact("p1", "Zuständiges Gericht und Form", "Correct court and form", "Die Geschäftsstelle des erlassenden Amtsgerichts nimmt den Einspruch ordnungsgemäß zu Protokoll.", "The clerk’s office of the court that issued the order formally records the objection."),
        fact("p2", "Zweiwochenfrist und Reichweite", "Two-week deadline and scope", "Lina widerspricht dem gesamten Strafbefehl vier Tage nach der Zustellung.", "Lina challenges the entire order four days after service."),
      ],
      result: ["Linas Einspruch gegen den gesamten Strafbefehl wahrt Form und Frist. Die Schuldfrage ist damit noch offen.", "Lina’s objection to the entire penal order meets the filing and timing requirements. Guilt remains to be determined."],
      change: {answers: {p2: "no"}, question: ["Was wäre, wenn Lina erst drei Monate nach der Zustellung Einspruch einlegt?", "What if Lina waits three months after service to file?"], result: ["Dann ist die Zweiwochenfrist abgelaufen. Ohne Wiedereinsetzung steht der unangefochten gebliebene Strafbefehl einem rechtskräftigen Urteil gleich.", "The two-week deadline has passed. Unless the missed deadline is restored, the unchallenged order has the effect of a final judgment."]},
      intake: {area: "strafrecht", situation: ["Ich habe einen Strafbefehl bekommen.", "I received a penal order."], questions: [
        ask("p0", "Wurde Ihnen der Strafbefehl des Gerichts wirksam zugestellt?", "Was the court’s penal order validly served on you?"),
      ]},
    },
    {
      law: "ZPO", id: "688", title: "Zugang zum Mahnverfahren", basis: "§ 688 ZPO",
      label: ["Eine offene Reparaturrechnung über 180 Euro", "An unpaid €180 repair bill"],
      question: ["Kann die Werkstatt für die offene Rechnung einen Mahnbescheid beantragen?", "Can the repair shop apply for a payment order for this bill?"],
      story: ["Eine Werkstatt hat ein Fahrrad repariert und zurückgegeben. Vom Kunden fehlen noch die vereinbarten und fälligen 180 Euro. Seine Wohnanschrift in Deutschland ist bekannt. Die Werkstatt will den Rechnungsbetrag gerichtlich geltend machen.",
        "A repair shop fixed a bicycle and returned it to the customer. The agreed €180 is due and unpaid. The customer’s residential address in Germany is known. The shop wants to collect the invoice through the court."],
      facts: [
        fact("p0", "Bestimmte Geldsumme", "Specific sum in euros", "Die Werkstatt verlangt genau 180 Euro.", "The shop is seeking exactly €180."),
        fact("p1", "Kein Ausschluss", "No statutory exclusion", "Die Reparatur ist erledigt, es gibt keinen Kreditvertrag und eine öffentliche Zustellung ist nicht nötig.", "The repair is complete, no credit agreement is involved, and service by public notice is unnecessary."),
        fact("p2", "Auslandszustellung", "Place of service", "Der Mahnbescheid kann an der bekannten deutschen Anschrift zugestellt werden.", "The payment order can be served at the customer’s known address in Germany."),
      ],
      result: ["Die Werkstatt kann für die 180 Euro das gerichtliche Mahnverfahren wählen. Ein Mahnbescheid entscheidet noch nicht, ob die Forderung begründet ist.", "The shop can use the German payment-order procedure to pursue the €180. A payment order does not decide whether the claim is valid."],
      change: {answers: {p0: "no"}, question: ["Was wäre, wenn die Werkstatt nur ihr verliehenes Ersatzrad zurückhaben will?", "What if the shop only wants its loaner bicycle back?"], result: ["Die Herausgabe eines Fahrrads ist keine Zahlung einer bestimmten Geldsumme. Dieses Begehren lässt sich nicht im Mahnverfahren verfolgen.", "A request for the return of a bicycle does not seek a specific sum of money. That request cannot be pursued through the payment-order procedure."]},
      intake: {area: "gericht", situation: ["Eine fällige Rechnung ist offen. Ich möchte zum Mahngericht.", "An invoice is overdue. I want to apply for a court payment order."], questions: [
        ask("p0", "Verlangen Sie die Zahlung eines bestimmten Betrags in Euro?", "Are you seeking payment of a specific amount in euros?"),
      ]},
    },
    {
      law: "ZPO", id: "694", title: "Widerspruch im Mahnverfahren", basis: "§ 694 ZPO",
      label: ["Ein Mahnbescheid trotz bezahlter Rechnung", "A court payment order for a bill already paid"],
      question: ["Was bewirkt Maliks Widerspruch?", "What does Malik’s objection do?"],
      story: ["Ein Mahngericht stellt Malik einen Mahnbescheid über eine bereits bezahlte Rechnung zu. Malik widerspricht dem gesamten Betrag auf dem unterschriebenen Formular. Es geht zwei Tage später beim Mahngericht ein. Ein Vollstreckungsbescheid ist noch nicht verfügt.",
        "A court serves Malik with a payment order for a bill he has already paid. He signs the objection form and disputes the full amount. The issuing court receives it two days later. No enforcement order has yet been directed."],
      facts: [
        fact("p0", "Mahnbescheid", "Court payment order", "Malik ist der im Mahnbescheid benannte Antragsgegner. Er widerspricht diesem gerichtlichen Bescheid.", "Malik is the respondent named in the payment order and objects to that court order."),
        fact("p1", "Erklärung und Umfang", "Statement and scope", "Das unterschriebene Formular geht beim erlassenden Gericht ein. Es erfasst die ganze Forderung.", "The issuing court receives the signed form. It covers the whole claim."),
        fact("p2", "Zeitpunkt", "Timing", "Beim Eingang ist noch kein Vollstreckungsbescheid verfügt.", "When the court receives the objection, an enforcement order has not yet been directed."),
      ],
      result: ["Für die bestrittene Forderung kann auf dieser Grundlage kein Vollstreckungsbescheid ergehen. Ob Malik zahlen muss, kann in einem anschließenden Streitverfahren geprüft werden.", "An enforcement order cannot be issued on this basis for the disputed claim. Whether Malik owes the money can be decided in subsequent contested proceedings."],
      change: {answers: {p2: "no"}, question: ["Was wäre, wenn der Vollstreckungsbescheid schon verfügt war, als das Gericht Maliks Widerspruch erhielt?", "What if the court had already directed an enforcement order when it received Malik’s objection?"], result: ["Der verspätete Widerspruch wird als Einspruch gegen den Vollstreckungsbescheid behandelt (§ 694 Abs. 2 ZPO). Ob dieser Einspruch zulässig ist, wird gesondert geprüft.", "The late objection is treated as an objection to the enforcement order (section 694(2) ZPO). Whether that objection is admissible requires a separate assessment."]},
      intake: {area: "gericht", situation: ["Ich will einem gerichtlichen Mahnbescheid widersprechen.", "I want to object to a court payment order."], questions: [
        ask("p0", "Richtet sich Ihr Widerspruch gegen einen Mahnbescheid des Gerichts, in dem Sie als Antragsgegner genannt sind?", "Are you objecting to a court payment order that names you as the respondent?"),
        ask("p2", "War beim Eingang Ihres Widerspruchs beim Gericht noch kein Vollstreckungsbescheid verfügt?", "At the time the court received your objection, had it yet to direct an enforcement order?"),
      ]},
    },
    {
      law: "ZPO", id: "114", title: "Prozesskostenhilfe", basis: "§§ 114, 115, 117 ZPO",
      label: ["Kein Geld für den Prozess um die Kaution", "Unable to fund a case over a rental deposit"],
      question: ["Kommt Prozesskostenhilfe für Lisas Klage in Betracht?", "Does Lisa qualify for legal aid for her lawsuit?"],
      story: ["Lisa will ihre fällige Mietkaution von 900 Euro zurück. Der Vermieter hat schriftlich bestätigt, dass er ihr den Betrag schuldet, zahlt aber trotz Aufforderung nicht. Lisa beantragt mit allen Unterlagen Prozesskostenhilfe. Sie hat kein einsetzbares Einkommen oder Vermögen, keinen Kostenvorschussanspruch und keine Versicherung, die zahlt. Die Forderung ist einbringlich.",
        "Lisa wants her €900 rental deposit back. The landlord has confirmed in writing that the money is due but has ignored her demand. Lisa applies for legal aid with all supporting documents. She has no disposable income or assets for the case, no right to a cost advance, and no insurance to cover it. The debt is collectible."],
      facts: [
        fact("p0", "Antrag und Nachweise", "Application and documentation", "Lisa schildert den Fall, legt die Bestätigung vor und reicht die Erklärung zu ihren wirtschaftlichen Verhältnissen samt Belegen ein.", "Lisa explains the case, supplies the landlord’s acknowledgment, and submits the financial declaration with supporting documents."),
        fact("p1", "Bedürftigkeit", "Financial eligibility", "Nach den gesetzlichen Abzügen hat Lisa weder Einkommen noch Vermögen, das sie für den Prozess einsetzen kann.", "After the statutory allowances, Lisa has no income or assets available to fund the proceedings."),
        fact("p2", "Erfolgsaussicht", "Reasonable prospects of success", "Die Rückzahlung ist fällig, der Vermieter bestätigt seine Schuld schriftlich und hat noch nicht gezahlt.", "Repayment is due, the landlord has acknowledged the debt in writing, and it remains unpaid."),
        fact("p3", "Keine Mutwilligkeit", "Reasonable decision to litigate", "Trotz Zahlungsaufforderung hält der Vermieter das Geld zurück. Eine Person mit eigenen Mitteln würde die einbringlichen 900 Euro unter diesen Umständen ebenfalls verfolgen.", "The landlord still withholds payment after a demand. Someone paying their own costs would also pursue the collectible €900 in these circumstances."),
      ],
      result: ["Lisas Antrag erfüllt im Beispiel die Voraussetzungen der Prozesskostenhilfe. Die Entscheidung über die Kautionsforderung selbst folgt im Prozess.", "On these facts Lisa meets the requirements for legal aid. The deposit claim itself will be decided in the lawsuit."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn Lisa sämtliche Prozesskosten problemlos selbst bezahlen kann?", "What if Lisa can comfortably pay all litigation costs herself?"], result: ["Kann Lisa die Kosten nach den gesetzlichen Maßstäben vollständig selbst tragen, fehlt die wirtschaftliche Voraussetzung für Prozesskostenhilfe.", "If Lisa can pay all costs under the statutory financial test, she does not meet the financial requirement for legal aid."]},
      intake: {area: "gericht", situation: ["Ich kann die Kosten eines Zivilprozesses kaum bezahlen.", "I am struggling to afford a civil lawsuit."], questions: [
        ask("p0", "Haben Sie beim Gericht Prozesskostenhilfe beantragt, den Fall beschrieben und die Erklärung zu Ihren persönlichen und wirtschaftlichen Verhältnissen mit den erforderlichen Belegen eingereicht?", "Have you applied to the court for legal aid, described your case, and submitted the statement of your personal and financial circumstances with the required documents?"),
      ]},
    },
    {
      law: "GVG", id: "13", title: "Ordentlicher Rechtsweg in einer bürgerlichen Rechtsstreitigkeit", basis: "§ 13 GVG",
      label: ["Zwei Nachbarn streiten über ein privates Darlehen", "A dispute over a personal loan between neighbors"],
      question: ["Gehört der Streit vor die ordentlichen Gerichte?", "Does this dispute belong in the ordinary courts?"],
      story: ["Jana hat ihrem Nachbarn privat Geld geliehen. Die Rückzahlung war für den 1. Juni vereinbart. Er zahlt nicht. Beide handeln als Privatpersonen. Mit ihrer Arbeit oder einer Behörde hat der Fall nichts zu tun.",
        "Jana lent money privately to a neighbor. Repayment was agreed for June 1, but he has not paid. Both are acting as private individuals. The transaction has no connection to their employment or to a public authority."],
      facts: [
        fact("p0", "Bürgerliche Rechtsstreitigkeit", "Private-law dispute", "Janas Forderung stammt aus dem privaten Darlehensvertrag mit ihrem Nachbarn.", "Jana’s claim arises from her private loan agreement with her neighbor."),
        fact("p1", "Sonderzuweisung", "No assignment elsewhere", "Für diesen privaten Darlehensstreit ist weder ein anderer Gerichtszweig noch eine Verwaltungsbehörde besonders zuständig.", "No special rule assigns this private loan dispute to another branch of the courts or an administrative authority."),
      ],
      result: ["Jana kann ihren Rückzahlungsanspruch vor den ordentlichen Gerichten verfolgen. Welches Gericht örtlich und sachlich zuständig ist, wird gesondert bestimmt.", "Jana can pursue repayment in the ordinary courts. Which particular court has local and subject-matter jurisdiction is a separate question."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn Jana vom Arbeitgeber ausstehenden Lohn einklagt?", "What if Jana sues her employer for unpaid wages instead?"], result: ["Für den Lohnstreit zwischen Arbeitnehmerin und Arbeitgeber sind die Gerichte für Arbeitssachen zuständig (§ 2 Abs. 1 Nr. 3 Buchst. a ArbGG).", "A wage dispute between employee and employer belongs in the labor courts (section 2(1) no. 3(a) ArbGG)."]},
      intake: {area: "gericht", situation: ["Ich möchte wissen, ob mein Streit vor ein Zivilgericht gehört.", "I want to know whether my dispute belongs in civil court."], questions: [
        ask("p0", "Leiten Sie Ihre Forderung aus einem privatrechtlichen Verhältnis her, etwa aus einem Kauf, einem Darlehen oder einem Mietvertrag?", "Does your claim arise from a private-law relationship such as a sale, a loan, or a lease?"),
      ]},
    },
    {
      law: "RVG", id: "10", title: "Mitgeteilte anwaltliche Kostenberechnung", basis: "§ 10 Abs. 1 und 2 RVG",
      label: ["Die Kostenrechnung der Anwältin per E-Mail", "A lawyer’s itemized bill by email"],
      question: ["Erfüllt die Rechnung die Anforderungen an die Mitteilung?", "Does the bill meet the requirements for communicating legal fees?"],
      story: ["Nach Abschluss des Mandats mailt die Anwältin ihrem Mandanten selbst die Rechnung. Das speicherbare PDF nennt ihren Namen, den Gegenstandswert, die Vorschüsse und jede Gebühr und Auslage mit Betrag und Bezeichnung. Die jeweils angewandten Nummern des Vergütungsverzeichnisses stehen daneben.",
        "After the engagement ends, the lawyer herself emails her client the bill. The downloadable PDF identifies her, states the value of the matter and advances paid, and itemizes each fee and expense with its amount and description. Each applicable fee-schedule number is listed."],
      facts: [
        fact("p0", "Mitteilung in Textform", "Bill communicated in text form", "Der Mandant erhält die lesbare, speicherbare Rechnung direkt von seiner darin bezeichneten Anwältin.", "The client receives the readable, storable bill directly from the lawyer identified in it."),
        fact("p1", "Pflichtangaben", "Required details", "Beträge, Bezeichnungen, Vorschüsse, angewandte VV-Nummern und der für die Wertgebühren maßgebliche Gegenstandswert sind aufgeführt.", "The amounts, descriptions, advances, applicable fee-schedule numbers, and value used for value-based fees are all stated."),
      ],
      result: ["Die Anwältin hat die nach § 10 RVG erforderliche Berechnung mitgeteilt. Ob die einzelnen Gebühren in der verlangten Höhe entstanden sind, ist eine eigene Prüfung.", "The lawyer has communicated the bill required by section 10 RVG. Whether each amount charged was earned requires a separate review."],
      change: {answers: {p0: "no"}, question: ["Was wäre, wenn die Anwältin die gesamte Aufstellung nur am Telefon vorliest?", "What if the lawyer only reads the itemized bill over the phone?"], result: ["Eine mündliche Mitteilung erfüllt die Textform nicht. Die Anwältin kann die Vergütung nach § 10 Abs. 1 RVG erst aufgrund einer in Textform mitgeteilten Berechnung fordern.", "An oral statement does not satisfy text form. Under section 10(1) RVG the lawyer can demand payment only on the basis of a bill communicated in text form."]},
      intake: {area: "gericht", situation: ["Ich möchte meine Anwaltsrechnung prüfen.", "I want to check my lawyer’s bill."], questions: [
        ask("p0", "Haben Sie eine lesbare, dauerhaft speicherbare Abrechnung erhalten, die den Anwalt erkennen lässt und von ihm oder auf seine Veranlassung kam?", "Did you receive a readable bill you can keep that identifies the lawyer and was sent by the lawyer or at their request?"),
      ]},
    },
    {
      law: "GKG", id: "22", title: "Kostenschuld des Antragstellers", basis: "§ 22 Abs. 1 und 2 GKG",
      label: ["Gerichtskosten für die eigene Klage", "Court fees for bringing a claim"],
      question: ["Schuldet Finn der Staatskasse die Gerichtskosten, weil er die Klage erhoben hat?", "Does Finn owe court costs to the state because he filed the claim?"],
      story: ["Finn reicht beim Amtsgericht unmittelbar eine gewöhnliche Zivilklage auf Kaufpreiszahlung ein. Ein Mahnverfahren ging nicht voraus. Das Gericht entscheidet erstmals über den Streit. Es gibt keine Kostenbefreiung.",
        "Finn files an ordinary civil lawsuit directly in local court for payment of a purchase price. There was no prior payment-order proceeding. This is the first hearing of the dispute, and no cost exemption applies."],
      facts: [
        fact("p0", "Erfasster Rechtszug", "Proceeding covered by the rule", "Es geht um eine neue, gewöhnliche erstinstanzliche Zivilsache. Die gesetzlichen Ausnahmen für besondere Verfahren greifen nicht.", "This is a new, ordinary first-instance civil case. The statutory exceptions for special proceedings do not apply."),
        fact("p1", "Antragsteller", "Party who initiated the proceeding", "Finn hat die Klage selbst als Kläger eingereicht. Es gibt kein vorausgegangenes Mahnverfahren.", "Finn initiated the lawsuit as claimant. There was no prior payment-order proceeding."),
        fact("p2", "Fortbestand", "Continued cost liability", "Das Verfahren gehört weder vor das Arbeitsgericht noch wurde es von einer höheren Instanz zurückverwiesen.", "The case is not in labor court and has not been remanded by a higher court."),
      ],
      result: ["Finn schuldet der Staatskasse als Kläger die Kosten dieses Rechtszugs. Wer die Kosten im Verhältnis der Parteien am Ende tragen muss, bestimmt die Kostenentscheidung.", "As claimant, Finn owes the costs of this instance to the state. The court’s costs ruling determines who bears them as between the parties."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn die andere Partei klagt und Finn nur der Beklagte ist?", "What if the other party files and Finn is only the defendant?"], result: ["Dann schuldet Finn die Kosten dieses Rechtszugs nicht als Antragsteller nach § 22 Abs. 1 Satz 1 GKG. Eine spätere Kostenentscheidung kann eine eigene Haftung begründen.", "Finn does not then owe fees as the initiating party under section 22(1), first sentence GKG. A subsequent costs ruling may create a separate basis for liability."]},
      intake: {area: "gericht", situation: ["Das Gericht verlangt von mir als Kläger Gerichtskosten.", "The court is charging me fees as the claimant."], questions: [
        ask("p1", "Nach einem Mahnverfahren zählt der maßgebliche Antrag auf Mahn-, Vollstreckungs- oder Europäischen Zahlungsbefehl. Haben Sie den betreffenden Rechtszug selbst beantragt?", "If a payment-order procedure came first, consider the relevant application for a payment order, enforcement order, or European payment order. Did you initiate the proceeding in question?"),
      ]},
    },
    {
      law: "ArbGG", id: "2", title: "Arbeitsrechtsweg für eine Individualstreitigkeit", basis: "§ 2 Abs. 1 Nr. 3 Buchst. a ArbGG",
      label: ["Das letzte Monatsgehalt fehlt", "The last paycheck is missing"],
      question: ["Vor welchem Gericht kann Emil seinen Lohn einklagen?", "Which court can hear Emil’s wage claim?"],
      story: ["Emil arbeitet angestellt in einer Bäckerei. Für den vollständig gearbeiteten Oktober überweist seine Arbeitgeberin den vereinbarten Monatslohn nicht. Emil will genau diesen Lohn einklagen.",
        "Emil is an employee at a bakery. He works the full month of October, but his employer does not pay his agreed monthly wages. He wants to sue for those wages."],
      facts: [
        fact("p0", "Beteiligte", "Employee and employer", "Emil ist Arbeitnehmer und verlangt Zahlung von seiner Arbeitgeberin.", "Emil is an employee seeking payment from his employer."),
        fact("p1-choice", "Gegenstand des Streits", "Kind of dispute", "Emil wählt den Anspruch aus dem Arbeitsverhältnis.", "Emil selects the claim arising under his employment relationship.", 0),
        fact("p1.b0.0", "Arbeitsvertraglicher Bezug", "Connection to the employment agreement", "Der Arbeitsvertrag verpflichtet die Bäckerei, Emil für seine geleistete Arbeit zu bezahlen.", "The employment agreement requires the bakery to pay Emil for his work."),
      ],
      result: ["Für den Lohnstreit ist das Arbeitsgericht zuständig. Dort wird gesondert geprüft, ob Emil die verlangte Zahlung zusteht.", "The labor court has jurisdiction over the wage dispute. It will decide separately whether Emil is entitled to payment."],
      change: {answers: {p0: "no", "p1.b0.0": "no"}, question: ["Was wäre, wenn Emil als unabhängiger Lieferant den Kaufpreis für Mehl verlangt?", "What if Emil is an independent supplier suing for the price of flour?"], result: ["Dann verkauft Emil auf eigene Rechnung, ohne Arbeitnehmer oder arbeitnehmerähnlich zu sein. Dieser gewöhnliche Kaufpreisstreit gehört vor die ordentlichen Gerichte (§ 13 GVG).", "Emil is then selling on his own account and is neither an employee nor a person legally treated as similar to one. This ordinary sales dispute belongs in the ordinary courts (section 13 GVG)."]},
      intake: {area: "gericht", situation: ["Ich möchte meinen Arbeitgeber wegen meines Lohns verklagen.", "I want to sue my employer over unpaid wages."], questions: [
        ask("p0", "Stehen sich hier Arbeitnehmer und Arbeitgeber gegenüber, einschließlich der Personen, die § 5 ArbGG für diesen Zweck wie Arbeitnehmer behandelt?", "Is the dispute between employer and employee, including anyone treated as an employee for this purpose under section 5 ArbGG?"),
      ]},
    },
    {
      law: "SGG", id: "54", title: "Klageart vor dem Sozialgericht", basis: "§§ 51, 54 Abs. 1 SGG",
      label: ["Die Rentenversicherung fordert Geld zurück", "The pension insurer is demanding repayment"],
      question: ["Mit welcher Klage kann Esra die Rückforderung angreifen?", "What kind of action can Esra bring to challenge the repayment demand?"],
      story: ["Die gesetzliche Rentenversicherung fordert mit Bescheid von Esra 600 Euro zurück. Ihr Widerspruch bleibt erfolglos. Sie meint, sie schulde die 600 Euro nicht. Ihr Ziel ist allein die Aufhebung des Bescheids.",
        "The statutory pension insurer issues an order requiring Esra to repay €600 and rejects her administrative objection. She says she does not owe the money. Her sole aim is to have the order set aside."],
      facts: [
        fact("p0", "Sozialrechtsweg", "Jurisdiction of the social courts", "Esra streitet mit dem gesetzlichen Rentenversicherungsträger über einen Bescheid aus der Rentenversicherung.", "The dispute concerns an order under the statutory pension insurance system."),
        fact("p1-choice", "Klageziel", "Remedy sought", "Esra wählt die Aufhebung des Rückforderungsbescheids.", "Esra selects the remedy of setting the repayment order aside.", 0),
        fact("p1.b0.0", "Anfechtung", "Action to set aside the order", "Der Bescheid verpflichtet Esra selbst zur Rückzahlung. Sie macht geltend, dass ihr die Rente in der gezahlten Höhe zustand.", "The order requires Esra personally to repay money. She maintains she was entitled to the pension she received."),
      ],
      result: ["Für Esras Ziel passt die Anfechtungsklage vor dem Sozialgericht. Ob die Rentenversicherung das Geld zurückverlangen darf, ist die nächste Prüfung.", "An action in social court to set aside the order fits Esra’s goal. Whether the pension insurer is entitled to repayment is a separate issue."],
      change: {answers: {"p1.b0.0": "no"}, question: ["Was wäre, wenn Esra erstmals eine höhere Rente verlangt?", "What if Esra is seeking a higher pension for the first time?"], result: ["Möchte Esra eine höhere Leistung erhalten und gibt es gar keinen belastenden Rückforderungsbescheid, erreicht sie ihr Ziel nicht mit dessen Aufhebung. Dafür muss zunächst der Antrag auf die höhere Rente geprüft werden.", "If Esra wants a higher benefit and there is no repayment order against her, setting such an order aside cannot help her. Her application for the higher pension must be considered first."]},
      intake: {area: "gericht", situation: ["Ich will einen belastenden Sozialbescheid beim Gericht anfechten.", "I want to challenge a social benefits order in court."], questions: [
        ask("p0", "Gehört der konkrete Streit vor die Sozialgerichte, etwa weil er Leistungen der gesetzlichen Renten-, Kranken- oder Pflegeversicherung betrifft?", "Does this dispute belong in the social courts, for example because it concerns benefits under statutory pension, health, or long-term care insurance?"),
      ]},
    },
    {
      law: "BVerfGG", id: "90", title: "Individualverfassungsbeschwerde", basis: "§ 90 BVerfGG, Art. 103 Abs. 1 GG",
      label: ["Das Gericht hat mich nicht gehört", "The court never heard my side"],
      question: ["Kommt für Ruth eine Verfassungsbeschwerde gegen die Entscheidung in Betracht?", "Can Ruth bring a constitutional complaint against the court ruling?"],
      story: ["Ein deutsches Gericht stützt eine Entscheidung gegen Ruth auf eine neue Stellungnahme, die ihr vorher nicht mitgeteilt wurde. Ruth hätte deren entscheidenden Inhalt konkret widerlegen können. Alle zulässigen Rechtsmittel und ihre Anhörungsrüge bleiben erfolglos. Es gibt keinen weiteren zumutbaren Weg zur Abhilfe.",
        "A German court rules against Ruth based on a new submission it did not disclose to her beforehand. Ruth could have specifically rebutted the decisive point. All available appeals and her motion to remedy the denial of a hearing have failed. No further reasonable remedy is available."],
      facts: [
        fact("p0", "Beschwerdefähigkeit", "Capacity to bring a complaint", "Als beteiligte natürliche Person kann Ruth das Recht auf rechtliches Gehör geltend machen.", "As an individual who was a party to the case, Ruth may invoke the right to be heard."),
        fact("p1", "Akt öffentlicher Gewalt", "Act of public authority", "Ruth wendet sich gegen die sie belastende Entscheidung eines deutschen Gerichts.", "Ruth challenges a decision of a German court that operates against her."),
        fact("p2", "Eigene mögliche Rechtsverletzung", "Possible infringement of Ruth’s own right", "Ruth hatte vor der Entscheidung keine Gelegenheit, sich zu dem tragenden neuen Vortrag zu äußern. Sie selbst ist durch die Entscheidung unmittelbar und gegenwärtig betroffen.", "Ruth had no opportunity to respond to the decisive new submission before the ruling. She herself is directly and presently affected."),
        fact("p3", "Rechtswegerschöpfung und Subsidiarität", "Ordinary remedies and other avenues exhausted", "Ruth hat auch die Anhörungsrüge erhoben. Andere zumutbare Möglichkeiten fachgerichtlicher Abhilfe bestehen nicht mehr.", "Ruth sought relief for the denial of a hearing in the original court as well. No other reasonable avenue for relief through the ordinary courts remains."),
      ],
      result: ["Für Ruth kommt nach § 90 BVerfGG eine Verfassungsbeschwerde wegen möglicher Verletzung rechtlichen Gehörs in Betracht. Form, Frist, Begründung und Annahme der Beschwerde sind gesondert zu prüfen.", "Under section 90 BVerfGG Ruth may bring a constitutional complaint alleging denial of the right to be heard. Filing requirements, timing, substantiation, and acceptance for decision are examined separately."],
      change: {answers: {p3: "no"}, question: ["Was wäre, wenn Ruth noch ein zumutbares Rechtsmittel einlegen kann?", "What if Ruth can still pursue a reasonable appeal?"], result: ["Kann Ruth die Verletzung noch mit einem zulässigen Rechtsmittel beheben lassen und greift keine Ausnahme, muss sie diesen Weg zunächst nutzen.", "If an available appeal can still remedy the violation and no exception applies, Ruth must use that remedy first."]},
      intake: {area: "gericht", situation: ["Ich erwäge eine Verfassungsbeschwerde gegen eine Entscheidung.", "I am considering a constitutional complaint against a decision."], questions: [
        ask("p1", "Greifen Sie ein konkretes Handeln oder Unterlassen deutscher öffentlicher Gewalt an, etwa eine Entscheidung eines deutschen Gerichts?", "Are you challenging a specific act or omission of a German public authority, such as a decision by a German court?"),
      ]},
    },
  );
})();
