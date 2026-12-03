// Each row connects one stipulated fact in a teaching case to a key in the
// existing assessment. Label pairs also guard against reordered model paths.
(() => {
  "use strict";
  const fact = (key, label, labelEn, de, en, value = "yes") => ({key, label, labelEn, de, en, value});
  window.NORMALFALL_BEISPIELE = [
    {
      law: "BGB", id: "433", title: "Kaufpreiszahlung · Abs. 2", basis: "§ 433 Abs. 2 BGB",
      intake: {area: "zivil", situation: ["Ich habe etwas verkauft und warte auf mein Geld.", "I sold something and am waiting to be paid."], questions: [
        {key: "p0", text: ["Gab es ein Angebot, bei dem schon feststand oder bestimmbar war, wer was zu welchem Preis kaufen sollte?", "Was there an offer from which the buyer, seller, item, and price could all be determined?"]},
        {key: "p1", text: ["Wurde das Angebot rechtzeitig und ohne Änderung angenommen, und ist die Annahme wirksam geworden?", "Was the offer accepted on time and without changes, and did that acceptance take effect?"]},
      ]},
      label: ["Ein Fahrrad für 120 Euro", "A bicycle for €120"],
      question: ["Kann Lea den Kaufpreis verlangen?", "Can Lea demand the purchase price?"],
      story: ["Lea bietet Tom ihr Fahrrad für 120 Euro an. Tom sagt sofort zu. Beide sind erwachsen und sprechen persönlich miteinander. Lea übergibt das Fahrrad. Die 120 Euro sind heute fällig und noch offen. Tom erhebt keine Einwände.",
        "Lea offers Tom her bicycle for €120. Tom agrees immediately. Both are adults and speak in person. Lea hands over the bicycle. The €120 is due today and remains unpaid. Tom raises no defenses."],
      facts: [
        fact("p0", "Angebot", "Offer", "Lea nennt den Käufer, das Fahrrad und den Preis. Tom kann den Vertrag mit einem einfachen Ja schließen.", "Lea identifies the buyer, the bicycle, and the price. All Tom needs to do to complete the agreement is say yes."),
        fact("p1", "Annahme", "Acceptance", "Tom sagt sofort und ohne Änderung zu. Lea hört seine Antwort.", "Tom immediately accepts those terms without changes. Lea hears him."),
        {...fact("p2.0", "Eigene Erklärung", "Seller’s own statement", "Lea macht das Angebot für sich selbst.", "Lea makes the offer on her own behalf."), displayDe: "Eigene Erklärung der Verkäuferin"},
        {...fact("p3.0", "Eigene Erklärung", "Buyer’s own statement", "Tom erklärt selbst, dass er das Fahrrad kauft.", "Tom personally agrees to buy the bicycle."), displayDe: "Eigene Erklärung des Käufers"},
      ],
      result: ["Tom schuldet Lea die vereinbarten 120 Euro. Der Kaufpreis ist fällig, Lea hat geliefert und der Anspruch besteht noch.", "Tom owes Lea the agreed €120. Payment is due, Lea has delivered the bicycle, and the claim remains outstanding."],
      change: { answers: {p1: "no"}, question: ["Was wäre, wenn Tom nur 100 Euro bietet?", "What if Tom offers only €100?"], result: ["Lea lehnt Toms Gegenangebot ab. Es gibt keinen Kaufvertrag über 120 Euro. Aus diesem Angebot kann Lea den Preis nicht verlangen (§ 150 Abs. 2 BGB).", "Lea rejects Tom’s counteroffer. No contract for €120 has been formed, so Lea cannot demand that price on the strength of her offer (section 150(2) BGB)."] },
    },
    {
      law: "BGB", id: "985", title: "Herausgabe des Besitzes", basis: "§§ 985, 986 BGB",
      intake: {area: "zivil", situation: ["Jemand behält eine Sache, die ich zurückhaben möchte.", "Someone is keeping an item I want back."], questions: [
        {key: "p0", text: ["Gehört die Sache heute Ihnen?", "Do you own the item now?"]},
        {key: "p1", text: ["Hat die andere Person die Sache selbst oder besitzt sie jemand auf Zeit für sie, etwa als Mieter, Entleiher oder Verwahrer?", "Does the other person possess the item directly, or does someone hold it temporarily for them, such as a renter, borrower, or custodian?"]},
      ]},
      label: ["Die ausgeliehene Kamera", "The borrowed camera"],
      question: ["Muss Ben die Kamera zurückgeben?", "Must Ben return the camera?"],
      story: ["Nora hat eine Kamera vom Eigentümer gekauft und übereignet bekommen. Sie leiht sie Ben bis Sonntag. Am Montag hat Ben die Kamera noch. Eine Verlängerung oder ein anderes Recht zum Behalten gibt es nicht.",
        "Nora bought a camera from its owner, who transferred ownership to her. She lends it to Ben through Sunday. On Monday Ben still has it. There has been no extension, and Ben has no other right to keep it."],
      facts: [
        fact("p0", "Gegenwärtiges Eigentum", "Current ownership", "Nora hat Eigentum erworben. Die Leihe übertrug nur den Besitz auf Ben.", "Nora acquired ownership. The loan gave Ben possession only."),
        fact("p1", "Gegenwärtiger Besitz", "Current possession", "Ben hat genau diese Kamera noch bei sich.", "Ben still holds this particular camera."),
        fact("p2", "Kein Recht zum Besitz", "No right to possession", "Die vereinbarte Leihzeit ist vorbei. Ben hat kein anderes eigenes oder abgeleitetes Besitzrecht.", "The agreed loan period has ended. Ben has no other right, personal or derived from someone else, to keep the camera."),
      ],
      result: ["Nora kann als Eigentümerin von Ben die Herausgabe der Kamera verlangen. Sein Besitzrecht aus der Leihe ist abgelaufen.", "As owner, Nora can require Ben to return the camera. His right to possession under the loan has expired."],
      change: { answers: {p2: "no"}, question: ["Was wäre, wenn die Leihe bis Freitag verlängert wurde?", "What if the loan was extended through Friday?"], result: ["Am Montag berechtigt die verlängerte Leihe Ben noch zum Besitz. Er kann die Herausgabe an diesem Tag nach § 986 Abs. 1 Satz 1 BGB verweigern.", "On Monday the extended loan still entitles Ben to possession. He may refuse to return the camera that day under section 986(1), sentence 1 BGB."] },
    },
    {
      law: "BGB", id: "812", title: "Leistung ohne Rechtsgrund · Abs. 1 S. 1 Alt. 1", basis: "§ 812 Abs. 1 Satz 1 Alt. 1 BGB",
      intake: {area: "zahlung", situation: ["Ich habe eine Rechnung zweimal bezahlt.", "I paid the same bill twice."], questions: [
        {key: "p0", text: ["Hat der Empfänger durch die zweite Zahlung tatsächlich Geld oder einen anderen geldwerten Vorteil erhalten?", "Did the recipient actually receive money or another financial benefit from the second payment?"]},
        {key: "p2", text: ["Fehlte für die zweite Zahlung von Anfang an ein rechtlicher Grund, etwa weil die einzige Schuld schon bezahlt war?", "Was there no legal basis for the second payment from the outset, for example because the only debt had already been paid?"]},
      ]},
      label: ["Die Rechnung zweimal bezahlt", "The invoice paid twice"],
      question: ["Kann Mila die zweite Zahlung zurückverlangen?", "Can Mila recover the second payment?"],
      story: ["Mila überweist für eine Reparatur 80 Euro an den Betrieb. Obwohl die Rechnung damit bezahlt ist, überweist sie versehentlich noch einmal 80 Euro mit derselben Rechnungsnummer. Der Betrieb hat beide Gutschriften noch. Weitere Schulden oder Einwände gibt es nicht.",
        "Mila sends a repair shop €80 to pay an invoice. Having forgotten that she paid it, she sends another €80 with the same invoice number. The shop still holds both payments. There are no other debts or defenses."],
      facts: [
        fact("p0", "Etwas erlangt", "Benefit received", "Das Konto des Betriebs wird ein zweites Mal mit 80 Euro gutgeschrieben.", "The shop receives a second €80 credit to its account."),
        fact("p1", "Durch Leistung", "Payment by the claimant", "Mila veranlasst die zweite Überweisung selbst. Die Rechnungsnummer zeigt, welche Forderung sie erfüllen will.", "Mila initiates the second transfer. The invoice number identifies the debt she meant to pay."),
        fact("p2", "Ohne rechtlichen Grund", "No legal basis", "Die erste Zahlung hat die einzige Forderung bereits erfüllt. Für die zweite Zahlung fehlt eine Schuld.", "The first payment discharged the only debt. There is no debt supporting the second payment."),
      ],
      result: ["Der Betrieb muss die irrtümlich ein zweites Mal gezahlten 80 Euro herausgeben. Er hat die Gutschrift noch.", "The shop must return the duplicate €80 payment. It still has the benefit of the credit."],
      change: { answers: {p2: "no"}, question: ["Was wäre, wenn die erste Überweisung scheiterte?", "What if the first transfer failed?"], result: ["Erhielt der Betrieb das Geld nur einmal, erfüllt die zweite Überweisung die offene Rechnung. Diese Zahlung hat einen Rechtsgrund.", "If the shop received the money only once, the second transfer pays the outstanding invoice. That payment has a legal basis."] },
    },
    {
      law: "BGB", id: "307", title: "Gesamtprüfung · Unwirksamkeit einer einbezogenen Klausel", basis: "§ 309 Nr. 3, §§ 305–307 BGB",
      intake: {area: "zivil", situation: ["Im Kleingedruckten steht eine Klausel, die mir schadet.", "There is a term in the fine print that works against me."], questions: [
        {key: "p2", text: ["Sind die Bedingungen mit der beanstandeten Klausel Bestandteil Ihres Vertrags geworden?", "Did the terms containing the disputed clause become part of your contract?"]},
      ]},
      label: ["Ein Laden verbietet jede Aufrechnung", "A store bans all setoffs"],
      question: ["Gilt das Aufrechnungsverbot im Formular?", "Does the standard-form ban on setoff apply?"],
      story: ["Eva kauft in einem Möbelgeschäft einen Schreibtisch für ihre Wohnung. Vor der Unterschrift weist der Verkäufer auf die für alle Verkäufe vorgedruckten Bedingungen hin und händigt sie Eva aus. Eva liest sie und stimmt zu. Unter „Zahlung“ steht gut sichtbar „Jede Aufrechnung ist ausgeschlossen“. Es gibt keine Sonderabrede. Eva hat selbst eine fällige Geldforderung gegen den Laden, die dieser anerkennt.",
        "Eva buys a desk for her home at a furniture store. Before she signs, the salesperson points out the preprinted terms the store uses for all sales and gives her a copy. She reads and accepts them. Under “Payment,” a clearly visible clause says “All setoffs are prohibited.” There is no separate agreement. Eva has a monetary claim against the store that is due and undisputed."],
      facts: [
        fact("p0", "Vertragstyp und Vertragsparteien", "Contract and parties", "Ein Unternehmer verkauft an eine Verbraucherin. Die Klauselverbote des § 309 BGB gelten unmittelbar.", "A business sells to a consumer. The prohibitions in section 309 BGB apply directly."),
        fact("p1", "Gestellte Vertragsbedingung", "Standard term supplied by the store", "Der Laden gibt dieselben vorgedruckten Zahlungsbedingungen bei seinen Verkäufen vor.", "The store uses the same preprinted payment terms for its sales."),
        fact("p2", "Einbeziehung", "Incorporation", "Der Laden weist vor dem Abschluss auf die Bedingungen hin, übergibt sie und erhält Evas Zustimmung.", "Before the sale is concluded, the store draws Eva’s attention to the terms, supplies them, and obtains her agreement."),
        fact("p3", "Individuelle Vereinbarung", "Individual agreement", "Die Beteiligten haben zur Aufrechnung nichts Abweichendes ausgehandelt.", "The parties have not individually agreed on different setoff terms."),
        fact("p4", "Überraschung und Auslegung", "Placement and meaning", "Das Verbot steht deutlich im Abschnitt zur Zahlung. Sein Wortlaut erfasst auch unbestrittene Gegenforderungen.", "The prohibition appears prominently under payment. Its wording includes undisputed counterclaims."),
        fact("p5.0", "§ 309 · Verbot ohne Wertungsmöglichkeit", "Prohibited clause under section 309", "Die Klausel weicht von der gesetzlichen Aufrechnung ab und schließt selbst unbestrittene Forderungen aus. Genau das untersagt § 309 Nr. 3 BGB.", "The clause departs from the statutory setoff rules by excluding even undisputed claims. Section 309 no. 3 BGB prohibits that restriction."),
        fact("p6", "Reichweite der Unwirksamkeit", "Effect on the contract", "Das Aufrechnungsverbot steht als eigenständige Bestimmung im Vertrag. Kaufgegenstand und Preis bleiben vereinbart.", "The ban is a separate provision. The parties’ agreement on the desk and its price remains in place."),
      ],
      result: ["Der Laden kann die Aufrechnung nicht mit dieser unwirksamen Klausel abwehren. Der Kaufvertrag bleibt im Beispiel wirksam. Ob die Forderungen erlöschen, richtet sich nach den gesetzlichen Voraussetzungen der Aufrechnung (§§ 387 ff. BGB).", "The store cannot rely on the invalid clause to prevent setoff. The sale remains effective in this example. Whether the claims are discharged depends on the statutory requirements for setoff (sections 387 et seq. BGB)."],
      change: { answers: {p2: "no"}, question: ["Was wäre, wenn Eva die Bedingungen erst mit der Rechnung erhält?", "What if Eva first sees the terms with the invoice?"], result: ["Ohne vorherigen Hinweis und ohne spätere Zustimmung ist die Klausel hier schon nicht Vertragsbestandteil geworden. Die Inhaltskontrolle einer einbezogenen Klausel ist dann entbehrlich.", "With no advance notice or later agreement, the clause never became part of this contract. There is no incorporated term to review."] },
    },
    {
      law: "BGB", id: "675u", title: "Erstattung einer nicht autorisierten Zahlung", basis: "§ 675u BGB",
      intake: {area: "zahlung", situation: ["Auf meinem Konto steht eine Zahlung, die ich nicht freigegeben habe.", "There is a payment on my account that I did not approve."], questions: [
        {key: "p2", text: ["Fehlt jede Zustimmung zu genau dieser Zahlung, auch durch einen Bevollmächtigten oder durch eine spätere Genehmigung?", "Was this specific payment made without any consent, including approval by an authorized representative or consent given afterward?"]},
      ]},
      label: ["90 Euro ohne Freigabe abgebucht", "A €90 debit without authorization"],
      question: ["Muss die Bank das Zahlungskonto berichtigen?", "Must the bank restore the account balance?"],
      story: ["Miras deutsche Bank belastet ihr privates Zahlungskonto mit einer Überweisung von 90 Euro auf ein anderes deutsches Konto. Mira meldet das noch am selben Tag. Die Bank bestätigt, dass weder Mira noch ein Bevollmächtigter diese Zahlung freigegeben hat. Einen Betrugsverdacht oder Gegenanspruch macht die Bank nicht geltend.",
        "Mira’s German bank debits her personal payment account for a €90 transfer to another German account. She reports it the same day. The bank confirms that neither Mira nor an authorized representative approved the transfer. It alleges no fraud and asserts no counterclaim."],
      facts: [
        fact("p0", "Anwendbares Zahlungsdiensterecht", "Applicable payment services law", "Mira nutzt als Verbraucherin ihr Zahlungskonto für Euro-Überweisungen bei einer deutschen Bank. Beide Banken sitzen in Deutschland.", "Mira uses a consumer payment account with a German bank for euro transfers. Both banks are in Germany."),
        fact("p1", "Zahlungsvorgang und Anspruchsgegner", "Transaction and responsible provider", "Miras kontoführende Bank hat die 90 Euro abgebucht. An sie richtet sich die Erstattung.", "The bank servicing Mira’s account debited the €90. It is the provider responsible for the refund."),
        fact("p2", "Fehlende Autorisierung", "No authorization", "Es fehlt jede vorherige oder nachträgliche Zustimmung zu genau dieser Zahlung. Die Bank bestätigt dies.", "There was no consent to this specific payment, either in advance or afterward. The bank confirms this."),
      ],
      result: ["Die Bank muss Mira die 90 Euro unverzüglich erstatten und den Kontostand wiederherstellen, der ohne die Belastung bestünde.", "The bank must refund the €90 without delay and restore Mira’s account to the balance it would have had without the debit."],
      change: { answers: {p2: "no"}, question: ["Was wäre, wenn Mira genau diese Überweisung freigegeben hat?", "What if Mira approved this very transfer?"], result: ["Dann ist die Überweisung autorisiert. § 675u BGB gibt Mira für diese Belastung keinen Erstattungsanspruch.", "The transfer was authorized. Section 675u BGB gives Mira no refund claim for this debit."] },
    },
    {
      law: "StGB", id: "303", title: "Sachbeschädigung · Abs. 1", basis: "§ 303 Abs. 1 StGB",
      intake: {area: "strafrecht", situation: ["Jemand hat meine Sache beschädigt.", "Someone damaged my property."], questions: [
        {key: "p0", text: ["Gehörte der körperliche Gegenstand bei der Beschädigung zumindest teilweise einer anderen Person als der handelnden Person?", "At the time of the damage, did the physical item belong at least partly to someone other than the person who acted?"]},
      ]},
      label: ["Der bleibende Kratzer im Tisch", "A lasting scratch in a table"],
      question: ["Erfüllt der Kratzer den Tatbestand der Sachbeschädigung?", "Does scratching the table meet the elements of property damage?"],
      story: ["Alex weiß, dass der Holztisch allein Jo gehört. Ohne Erlaubnis ritzt Alex absichtlich eine tiefe Linie hinein. Das Holz muss fachgerecht abgeschliffen werden, damit die Linie verschwindet. Ein Rechtfertigungsgrund ist nicht ersichtlich.",
        "Alex knows the wooden table belongs solely to Jo. Without permission, Alex deliberately scratches a deep line into it. Removing the line requires professional sanding. The facts indicate no justification."],
      facts: [
        fact("p0", "Fremde Sache", "Property belonging to another", "Der Holztisch ist ein körperlicher Gegenstand und gehört Jo.", "The table is a physical object owned by Jo."),
        fact("p1.0", "Beschädigung", "Damage", "Der tiefe Kratzer greift in das Holz ein und erfordert eine Reparatur. Dass der Tisch noch benutzbar ist, steht der Beschädigung nicht entgegen.", "The deep scratch affects the wood itself and requires repair. The table can be damaged even though it remains usable."),
        fact("p2", "Kausalität und objektive Zurechnung", "Causation and attribution", "Gerade Alex’ absichtliches Einritzen hat den tiefen Kratzer verursacht.", "The deep scratch is the direct result of Alex deliberately scoring the wood."),
        fact("p3", "Vorsatz zur Tatzeit", "Intent at the time", "Alex kennt das fremde Eigentum und will den Tisch beschädigen.", "Alex knows the table belongs to someone else and intends to damage it."),
      ],
      result: ["Alex erfüllt die geprüften Merkmale der vorsätzlichen Sachbeschädigung. Die Alternative „Zerstörung“ kann offenbleiben. Schuld und Voraussetzungen der Strafverfolgung sind eigene Fragen.", "The stated facts establish the elements of intentional property damage. The destruction alternative need not be decided. Culpability and the conditions for prosecution are separate issues."],
      change: { answers: {p3: "no"}, question: ["Was wäre, wenn Alex den Tisch für den eigenen hielt?", "What if Alex genuinely thought the table was their own?"], result: ["Kennt Alex das fremde Eigentum bei der Tat nicht, fehlt der Vorsatz für dieses Merkmal (§ 16 Abs. 1 Satz 1 StGB). Eine vorsätzliche Sachbeschädigung scheidet hier aus.", "If Alex was unaware that someone else owned the table, intent does not cover that element (section 16(1), sentence 1 StGB). This rules out intentional property damage here."] },
    },
    {
      law: "KWG", id: "35", title: "Erlöschen wegen Nichtgebrauchs", basis: "§ 35 Abs. 1 Satz 1 KWG",
      intake: {area: "aufsicht", situation: ["Wir haben eine Erlaubnis für Bankgeschäfte, aber noch nicht angefangen.", "We have a banking license but have not started operating."], questions: [
        {key: "p0", text: ["Wurde die Erlaubnis für dieses konkrete Geschäft tatsächlich erteilt?", "Was a license actually granted for this specific activity?"]},
        {key: "p1", text: ["Ist seit der Erteilung dieser Erlaubnis bereits ein volles Jahr vergangen?", "Has a full year passed since that license was granted?"]},
      ]},
      label: ["Die ungenutzte Bankerlaubnis", "The unused banking license"],
      question: ["Besteht die Erlaubnis 14 Monate nach der Erteilung noch?", "Is the license still in effect 14 months after it was granted?"],
      story: ["Ein Unternehmen erhielt vor 14 Monaten wirksam eine Erlaubnis für ein bestimmtes Bankgeschäft. Das Vorhaben blieb in der Planung. Das Unternehmen hat bis heute kein Geschäft der erlaubten Art aufgenommen.", "A company was validly granted a license for a specific banking activity 14 months ago. The project never left the planning stage. The company has yet to conduct any business covered by the license."],
      facts: [
        fact("p0", "Erlaubnis erteilt", "License granted", "Dem Unternehmen wurde die Erlaubnis für das konkrete Bankgeschäft erteilt.", "The company was granted a license for the specific banking activity."),
        fact("p1", "Jahresfrist", "One-year period", "Nach 14 Monaten ist das erste Jahr seit der Erteilung vollständig abgelaufen.", "After 14 months, a full year has elapsed since the grant."),
        fact("p2", "Kein Gebrauch", "License unused", "Im gesamten ersten Jahr betrieb das Unternehmen kein einziges Geschäft der erlaubten Art.", "The company carried out none of the licensed business during the entire first year."),
      ],
      result: ["Die Erlaubnis erlosch mit Ablauf des ersten Jahres nach ihrer Erteilung. Das Unternehmen kann sich für den geplanten Start nicht mehr auf sie stützen.", "The license expired at the end of the first year after it was granted. The company can no longer rely on it to begin the activity."],
      change: { answers: {p2: "no"}, question: ["Was wäre, wenn das Bankgeschäft im achten Monat begonnen hätte?", "What if the banking activity began in month eight?"], result: ["Dann wurde innerhalb des ersten Jahres von der Erlaubnis Gebrauch gemacht. Dieser Erlöschensgrund greift nicht.", "The company used the license within the first year. This ground for expiration does not apply."] },
    },
    {
      law: "GwG", id: "43", title: "Verdachtsmeldung an die FIU prüfen", basis: "§ 43 Abs. 1 Nr. 1 GwG",
      intake: {area: "geldwaesche", situation: ["Bei einer Transaktion ist uns etwas Verdächtiges aufgefallen.", "We noticed something suspicious about a transaction."], questions: [
        {key: "p0", text: ["Gehören Sie in dieser Tätigkeit zu den nach § 2 GwG verpflichteten Personen oder Unternehmen, etwa als Kreditinstitut?", "In this capacity, are you a person or business covered by section 2 of Germany’s Money Laundering Act, such as a credit institution?"]},
      ]},
      label: ["Eine Gutschrift mit konkretem Betrugshinweis", "A credit linked to a specific fraud report"],
      question: ["Muss die Bank den Sachverhalt melden?", "Must the bank report these facts?"],
      story: ["Eine deutsche Bank führt ein Kundenkonto, auf dem 700 Euro eingehen. Die Polizei teilt ihr mit, dass die geschädigte Person genau diese Überweisung nach einer Täuschung veranlasst hat. Betrag, Empfängerkonto und Buchungsreferenz stimmen überein.", "A German bank services a customer account that receives €700. Police tell the bank that a victim was deceived into making this particular transfer. The amount, receiving account, and transaction reference all match."],
      facts: [
        fact("p0", "Verpflichteteneigenschaft", "Entity subject to the duty", "Die Bank führt das Konto als inländisches Kreditinstitut (§ 2 Abs. 1 Nr. 1 GwG).", "The bank services the account as a German credit institution (section 2(1) no. 1 GwG)."),
        fact("p1-choice", "Meldegrund", "Selected reporting ground", "Hier geht es um die mögliche strafbare Herkunft des gutgeschriebenen Geldes.", "The applicable branch is the possible criminal origin of the credited funds.", 0),
        fact("p1.b0.0", "Vermögensgegenstand und Bezug", "Asset linked to the transaction", "Die Gutschrift über 700 Euro gehört zur konkreten Transaktion auf dem Kundenkonto.", "The €700 credit is the asset involved in the transaction on the customer’s account."),
        fact("p1.b0.1", "Tatsachen zur Herkunft", "Facts indicating criminal origin", "Die Mitteilung zu genau dieser Überweisung liefert einen konkreten Hinweis auf einen Betrug als Herkunftstat.", "Information identifying this specific transfer indicates that fraud may be the source of the funds."),
        fact("p2", "Reichweite der Meldepflicht", "Scope of the reporting duty", "Die Bank erfährt davon bei der Kontoführung. Die Ausnahme für bestimmte Tätigkeiten der Rechtsberatung oder Prozessvertretung gilt für sie hier nicht.", "The bank learned this information while servicing the account. The exception for certain legal advice or legal representation does not apply to the bank here."),
      ],
      result: ["Die Bank muss den Sachverhalt unabhängig von der Höhe des Betrags unverzüglich der Zentralstelle für Finanztransaktionsuntersuchungen (FIU) melden. Für die Meldung genügt der konkrete Hinweis auf die mögliche strafbare Herkunft.", "The bank must promptly report these facts to Germany’s Financial Intelligence Unit (FIU), regardless of the amount. The specific indication of possible criminal origin is sufficient to trigger reporting."],
      change: { answers: {p0: "no"}, question: ["Was gilt für eine Privatperson, die davon hört?", "What about a private individual who hears about the transfer?"], result: ["Wer davon ausschließlich privat erfährt und keine Tätigkeit als Verpflichteter ausübt, hat aus § 43 Abs. 1 GwG keine eigene Meldepflicht. Die Pflicht der Bank bleibt bestehen.", "Someone who hears about this purely in a private capacity and acts in no regulated role has no reporting duty of their own under section 43(1) GwG. The bank’s duty remains in place."] },
    },
  ];
})();
