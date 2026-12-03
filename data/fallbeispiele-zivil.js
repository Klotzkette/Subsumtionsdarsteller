// Fixed teaching facts stay separate from the questions about the reader's own case.
(() => {
  "use strict";
  const fact = (key, label, labelEn, de, en, value = "yes") => ({ key, label, labelEn, de, en, value });
  const ask = (key, de, en) => ({ key, text: [de, en] });
  (window.NORMALFALL_BEISPIELE ||= []).push(
    {
      law: "BGB", id: "164", title: "Unmittelbare Wirkung der Stellvertretung", basis: "§§ 164 Abs. 1, 167 BGB",
      label: ["Ein Schreibtisch im Auftrag der Chefin", "A desk ordered for the boss"],
      question: ["Für wen hat Ben den Schreibtisch gekauft?", "Who bought the desk through Ben?"],
      story: ["Dora betreibt ein Büro. Sie erlaubt Ben, in ihrem Namen einen Schreibtisch bis 500 Euro zu kaufen. Beim Händler sucht Ben einen für 400 Euro aus. Er nennt Dora als Käuferin. Der Händler stimmt zu.",
        "Dora runs an office. She authorizes Ben to buy a desk for up to €500 in her name. Ben picks one for €400 and tells the dealer that Dora is the buyer. The dealer agrees."],
      facts: [
        fact("p0", "Eigene Willenserklärung", "The agent makes the decision", "Ben entscheidet selbst, welches Angebot er annimmt.", "Ben decides for himself which offer to accept."),
        fact("p1", "Handeln für den Vertretenen", "The principal is identified", "Ben sagt dem Händler, dass er für Dora kauft.", "Ben tells the dealer that he is buying for Dora."),
        fact("p2", "Vertretungsfähiges Geschäft", "An agent can make this deal", "Ein Schreibtischkauf kann durch einen Vertreter abgeschlossen werden.", "An agent can enter into a contract to buy a desk."),
        fact("p3.0", "Vollmacht", "Authority granted", "Doras Erlaubnis gilt beim Kauf noch. Der Preis liegt unter ihrem Limit.", "Dora’s permission is still in effect. The price is within her limit.")
      ],
      result: ["Der Kaufvertrag kommt unmittelbar zwischen Dora und dem Händler zustande.", "The sale is directly between Dora and the dealer."],
      change: { answers: {p1: "no"}, question: ["Was wäre, wenn Ben ausdrücklich für sich selbst kauft?", "What if Ben explicitly buys the desk for himself?"], result: ["Steht im Vertrag allein Ben als Käufer und kauft er erkennbar für sich, bindet seine Erklärung Dora hier nicht.", "If Ben alone is named as the buyer and clearly buys for himself, his statement does not bind Dora."] },
      intake: { area: "zivil", situation: ["Jemand hat in meinem Namen einen Vertrag geschlossen", "Someone signed a deal in my name"], questions: [
        ask("p0", "Hat die Person selbst entschieden, was sie erklärt, statt nur eine fertige Nachricht weiterzugeben?", "Did the person decide what to say rather than simply relay a message?"),
        ask("p3.0", "Hatte die Person beim Abschluss noch eine wirksame Vollmacht, die genau dieses Geschäft abdeckte?", "At the time of the deal, did the person still have valid authorization covering this transaction?")
      ] }
    },
    {
      law: "BGB", id: "439", title: "Nacherfüllung beim Kauf · Abs. 1", basis: "§§ 434, 437 Nr. 1, 439 BGB",
      label: ["Die neue Leselampe flackert", "The new reading lamp flickers"],
      question: ["Kann Alva vom Laden eine Reparatur verlangen?", "Can Alva require the store to repair the lamp?"],
      story: ["Alva kauft im Laden eine neue Leselampe. Schon bei der Übergabe ist ein Kontakt defekt. Die Lampe flackert. Am nächsten Tag bringt Alva sie zum Laden und bittet um Reparatur. Der Kontakt lässt sich schnell und günstig ersetzen.",
        "Alva buys a new reading lamp at a store. A faulty contact makes the light flicker from the moment the store hands it over. She brings it back the next day and asks for a repair. Replacing the contact is quick and inexpensive."],
      facts: [
        fact("p0", "Kaufvertrag", "Sales contract", "Alva und der Laden haben sich über die Lampe und den Preis geeinigt.", "Alva and the store agreed on the lamp and its price."),
        fact("p1.0", "Sachmangel", "Defect at delivery", "Die Lampe leuchtet wegen des schon bei Übergabe defekten Kontakts nicht zuverlässig.", "A contact that was already faulty at delivery prevents the lamp from working reliably."),
        fact("p2.0", "Nachbesserung", "Repair chosen", "Alva verlangt, dass der Laden den defekten Kontakt repariert.", "Alva asks the store to fix the faulty contact.")
      ],
      result: ["Alva kann die Reparatur vom Verkäufer verlangen. Sie hat ihm die Lampe dafür bereits zur Verfügung gestellt.", "Alva can require the seller to repair the lamp. She has already made it available for that purpose."],
      change: { answers: {p0: "no"}, question: ["Was wäre, wenn der Laden ihr die Lampe geschenkt hätte?", "What if the store gave her the lamp as a gift?"], result: ["Bei einer reinen Schenkung fehlt zwischen Alva und dem Laden der Kaufvertrag. Der kaufrechtliche Reparaturanspruch aus § 439 BGB greift hier nicht.", "A gift does not create a sales contract between Alva and the store. The sales-law repair claim under section 439 BGB does not apply."] },
      intake: { area: "zivil", situation: ["Etwas Gekauftes ist kaputt oder wurde falsch geliefert", "Something I bought is defective or I received the wrong item"], questions: [
        ask("p0", "Besteht ein wirksamer Kaufvertrag zwischen Käufer und Verkäufer?", "Is there a valid sales contract between the buyer and the seller?"),
        ask("p2.0", "Verlangt der Käufer, dass der Verkäufer den Fehler behebt?", "Is the buyer asking the seller to fix the defect?")
      ] }
    },
    {
      law: "BGB", id: "305b", title: "Vorrang der Individualabrede", basis: "§ 305b BGB",
      label: ["Gratislieferung trotz Versandpauschale", "Free delivery despite a printed fee"],
      question: ["Darf der Laden die gedruckte Lieferpauschale berechnen?", "Can the store charge the printed delivery fee?"],
      story: ["Beim Sofakauf vereinbaren Ela und die Ladeninhaberin nach einem Gespräch ausdrücklich eine kostenlose Lieferung. In den wirksam einbezogenen, für alle Käufe vorgedruckten Bedingungen stehen 40 Euro für jede Lieferung.",
        "When Ela buys a sofa, she discusses delivery with the store owner. They specifically agree to free delivery for this sale. The store’s standard terms, incorporated into the contract, list €40 for every delivery."],
      facts: [
        fact("p0", "Wirksame Individualabrede", "Agreement for this sale", "Beide vereinbaren die Gratislieferung gerade für Elas Bestellung.", "Both parties agree to free delivery specifically for Ela’s order."),
        fact("p1", "Kollision", "Conflicting terms", "Für dieselbe Lieferung verlangt das Formular 40 Euro.", "The printed terms charge €40 for that same delivery.")
      ],
      result: ["Die persönliche Vereinbarung geht vor. Für diese Lieferung schuldet Ela die 40 Euro nicht.", "The individual agreement controls. Ela does not owe the €40 for this delivery."],
      change: { answers: {p1: "no"}, question: ["Was wäre, wenn die 40 Euro nur für den Aufbau gelten?", "What if the €40 applies only to assembly?"], result: ["Gratislieferung und ein Entgelt für einen gesondert bestellten Aufbau können nebeneinander gelten. Für den Aufbau verdrängt die Lieferabrede keine Klausel.", "Free delivery and a fee for separately ordered assembly can coexist. The delivery agreement does not override the assembly term."] },
      intake: { area: "zivil", situation: ["Das Kleingedruckte widerspricht unserer Absprache", "The fine print contradicts what we agreed"], questions: [
        ask("p0", "Haben beide Seiten für diesen Vertrag wirksam eine persönliche Vereinbarung getroffen?", "Did both sides reach a valid individual agreement for this contract?"),
        ask("p1", "Regeln das Kleingedruckte und die persönliche Vereinbarung denselben Punkt widersprüchlich?", "Do the standard terms and the individual agreement conflict on the same point?")
      ] }
    },
    {
      law: "BGB", id: "536", title: "Mietminderung wegen eines Sachmangels · Abs. 1", basis: "§§ 535, 536 Abs. 1, 536b, 536c BGB",
      label: ["Die Heizung fällt im Januar aus", "The heat goes out in January"],
      question: ["Schuldet Finn für die kalten Tage die volle Miete?", "Does Finn owe full rent for the cold days?"],
      story: ["Finn hat eine beheizbare Wohnung gemietet. Im Januar fällt die zuvor funktionierende Heizung wegen eines Defekts für vier Tage aus. Finn meldet den Ausfall sofort. Die Zimmer bleiben trotz geschlossener Fenster bei 12 °C. Danach funktioniert die Heizung wieder.",
        "Finn rents an apartment with heating. The previously working heater breaks down for four days in January. Finn reports it immediately. With the windows closed, the rooms stay at 12 °C (54 °F). The heat then comes back on."],
      facts: [
        fact("p0", "Mietverhältnis", "Rental agreement", "Finn hat die Wohnung zum Wohnen gemietet.", "Finn has rented the apartment as his home."),
        fact("p1", "Abweichung vom vertragsgemäßen Zustand", "Home significantly impaired", "Bei 12 °C lassen sich die Wohnräume im Winter nur eingeschränkt nutzen.", "Living spaces at 12 °C are materially harder to use in winter."),
        fact("p2", "Zeitraum und Ausmaß", "Duration and extent", "Vier Tage lang sind die Wohnräume deutlich zu kalt. Es handelt sich um einen Heizungsschaden.", "The apartment is unusually cold for four days because the heating system broke down."),
        fact("p3", "Mängelrechte erhalten", "Tenant retained the right", "Der Defekt tritt erst während der Mietzeit auf und Finn zeigt ihn sofort an.", "The heater breaks during the tenancy and Finn reports it immediately.")
      ],
      result: ["Für die vier beeinträchtigten Tage ist die Miete angemessen herabgesetzt. Die Höhe hängt davon ab, wie stark die Wohnung in dieser Zeit nutzbar war.", "The rent is reduced by an appropriate amount for the four affected days. The amount depends on how much the cold impaired use of the apartment."],
      change: { answers: {p1: "no", p2: "no"}, question: ["Was wäre, wenn nur die Kontrollleuchte ausfällt?", "What if only the indicator light goes out?"], result: ["Heizt die Anlage durchgehend normal und beeinträchtigt das defekte Lämpchen den Gebrauch allenfalls unerheblich, fällt die Miete aus diesem Grund nicht niedriger aus.", "If the heat works normally throughout and the failed indicator has at most a trivial effect on use, it does not reduce the rent."] },
      intake: { area: "wohnen", situation: ["Meine Mietwohnung hat einen Mangel", "There is a problem with my rented home"], questions: [
        ask("p0", "Besteht für die betroffenen Räume ein wirksamer Mietvertrag?", "Is there a valid rental agreement covering these rooms?"),
        ask("p1", "War die vereinbarte Nutzung bei der Übergabe oder später wegen eines Mangels mehr als nur geringfügig eingeschränkt?", "At delivery or later, did a defect interfere with the agreed use by more than a trivial amount?")
      ] }
    },
    {
      law: "BGB", id: "632a", title: "Abschlagszahlung für erbrachte Bauleistungen verlangen", basis: "§ 632a Abs. 1 BGB",
      label: ["Die erste Rechnung für das neue Lagerdach", "A first bill for roof work"],
      question: ["Kann der Dachdecker schon 8.000 Euro verlangen?", "Can the roofer already ask for €8,000?"],
      story: ["Ein Lagerbetrieb beauftragt einen Dachdecker, sein Hallendach zu erneuern. Der Dachdecker hat den vereinbarten ersten Abschnitt mangelfrei fertiggestellt. Laut Vertrag ist diese Arbeit 8.000 Euro wert. Er schickt eine nach Mengen und Preisen aufgeschlüsselte Rechnung. Bislang wurde nichts gezahlt.",
        "A warehouse business hires a roofer to replace its roof. The roofer finishes the first agreed section without defects. The work done is worth €8,000 under the contract. The roofer sends an invoice itemizing quantities and prices. No payments have been made."],
      facts: [
        fact("p0", "Werkvertrag", "Contract for completed work", "Der Dachdecker schuldet dem Betrieb das erneuerte Dach.", "The roofer has contracted to deliver a renewed roof."),
        fact("p1-choice", "Art des Vertrags", "Business construction contract", "Der Lagerbetrieb und der Dachdecker handeln geschäftlich. Verkauft wird kein Grundstück.", "Both parties act as businesses. There is no sale of land.", 0),
        fact("p2", "Erbrachte und geschuldete Leistung", "Agreed work performed", "Der erste Dachabschnitt ist Teil des Auftrags und bereits fertig.", "The first roof section is part of the order and is complete."),
        fact("p3", "Höhe nach dem Wert der Leistung", "Amount matches work done", "Der Wert des Abschnitts beträgt 8.000 Euro. Frühere Abschläge gibt es keine.", "The section is worth €8,000. There are no earlier progress payments."),
        fact("p4", "Prüfbare Aufstellung", "Itemized statement", "Die Mengen und Vertragspreise lassen sich in der Rechnung direkt vergleichen.", "The invoice lets the client check quantities and contract prices."),
        fact("p5-choice", "Vertragsgemäße Leistung", "Work conforms to the contract", "Der Abschnitt entspricht der Vereinbarung und ist mangelfrei.", "The work matches the agreement and has no defects.", 0)
      ],
      result: ["Der Dachdecker kann für diesen fertiggestellten Abschnitt einen Abschlag von 8.000 Euro verlangen.", "The roofer can request a progress payment of €8,000 for this completed section."],
      change: { answers: {p4: "no"}, question: ["Was wäre, wenn nur „Abschlag 8.000 Euro“ auf dem Zettel steht?", "What if the note only says “progress payment €8,000”?"], result: ["Fehlt auch sonst eine prüfbare Aufstellung, fehlt der gesetzlich verlangte Nachweis. Der Dachdecker kann ihn nachreichen.", "If there is no other itemized statement that can be checked, the statutory documentation is missing. The roofer can supply it later."] },
      intake: { area: "wohnen", situation: ["Der Handwerksbetrieb verlangt Geld vor Abschluss der Arbeiten", "The contractor wants payment before the work is finished"], questions: [
        ask("p0", "Besteht ein wirksamer Vertrag, in dem der Betrieb einen bestimmten Erfolg schuldet, etwa ein neues Dach oder eine fachgerechte Reparatur?", "Is there a valid contract requiring the business to deliver a specific result, such as a new roof or a properly completed repair?"),
        ask("p4", "Liegt eine Aufstellung vor, mit der sich die abgerechneten Arbeiten schnell und sicher prüfen lassen?", "Is there an itemized statement that lets the client check the billed work promptly and reliably?")
      ] }
    },
    {
      law: "WEG", id: "18", title: "Einsicht in die Verwaltungsunterlagen verlangen", basis: "§ 18 Abs. 4 WEG",
      label: ["Die Rechnung für die neue Haustür", "The invoice for the building’s front door"],
      question: ["Darf Eigentümerin Ina die Rechnung ansehen?", "Can Ina inspect the invoice as a unit owner?"],
      story: ["Ina besitzt eine Wohnung im Haus. Die Gemeinschaft hat die Haustür erneuern lassen. Die Rechnung liegt in ihren Unterlagen. Ina bittet die Gemeinschaft um einen Termin zur Einsicht. Ihr wird jede Einsicht verweigert.",
        "Ina owns a unit in the building. The unit owners’ association had the front door replaced and has the invoice on file. Ina asks the association for an appointment to inspect it. The association refuses to let her see it."],
      facts: [
        fact("p0", "Eigentümer verlangt Leistung von der Gemeinschaft", "Owner asks the association", "Ina gehört der Gemeinschaft als Wohnungseigentümerin an und wendet sich an sie.", "Ina is a unit owner and directs her request to the association."),
        fact("p1", "Vorhandene Verwaltungsunterlagen", "Existing association records", "Die Rechnung für die gemeinsame Haustür wird von der Gemeinschaft aufbewahrt.", "The association keeps the invoice for the shared front door."),
        fact("p2", "Einsicht begehrt", "Inspection requested", "Ina möchte die vorhandene Rechnung ansehen.", "Ina wants to inspect the existing invoice."),
        fact("p3", "Einsicht noch ausstehend", "Inspection still outstanding", "Die Gemeinschaft hat Ina weder Einsicht noch einen Termin angeboten.", "The association has neither shown Ina the invoice nor offered an appointment.")
      ],
      result: ["Ina kann von der Gemeinschaft Gelegenheit zur Einsicht in die Rechnung verlangen.", "Ina can require the association to let her inspect the invoice."],
      change: { answers: {p3: "no"}, question: ["Was wäre, wenn Ina die Rechnung bereits vollständig eingesehen hat?", "What if Ina has already inspected the entire invoice?"], result: ["Wurde genau dieses Einsichtsverlangen erfüllt und verlangt Ina nichts Weiteres, steht die verlangte Einsicht nicht mehr aus.", "If that inspection request has been fulfilled and Ina is asking for nothing further, the requested inspection is no longer outstanding."] },
      intake: { area: "wohnen", situation: ["Ich will als Wohnungseigentümer Unterlagen der Gemeinschaft sehen", "As a unit owner, I want to inspect the association’s records"], questions: [
        ask("p0", "Gehört die Person, die Einsicht verlangt, zur Gemeinschaft der Wohnungseigentümer und wendet sie sich an diese Gemeinschaft?", "Is the person requesting inspection a unit owner who is addressing the request to that owners’ association?"),
        ask("p1", "Sind die gewünschten Unterlagen bereits vorhanden und betreffen sie die Verwaltung der Gemeinschaft?", "Do the requested records already exist and concern the management of the association?")
      ] }
    },
    {
      law: "BGB", id: "765", title: "Bürgen auf Zahlung in Anspruch nehmen", basis: "§§ 765–767, 773 Abs. 1 Nr. 1 BGB",
      label: ["Eine Bürgschaft für 600 Euro", "A personal guarantee for €600"],
      question: ["Kann die Gläubigerin das Geld von Uli verlangen?", "Can the creditor demand the money from Uli?"],
      story: ["Jo schuldet einer Lieferantin aus einer bestimmten Rechnung 600 Euro. Uli bürgt dafür selbstschuldnerisch. Uli unterschreibt die Erklärung eigenhändig und gibt der Lieferantin das Original. Sie nimmt die Bürgschaft an. Die Rechnung ist fällig und unbezahlt. Weitere Einreden bestehen hier nicht.",
        "Jo owes a supplier €600 on a specific invoice. Uli guarantees the debt and expressly waives the right to make the supplier seek enforcement against Jo first. Uli signs the guarantee by hand and gives the original to the supplier, who accepts it. The invoice is due and unpaid. There are no other defenses here."],
      facts: [
        fact("p0", "Bürgschaftsvertrag", "Guarantee agreement", "Uli und die Lieferantin vereinbaren eine Bürgschaft für genau diese Rechnung.", "Uli and the supplier agree on a guarantee for this specific invoice."),
        fact("p1", "Form", "Written declaration", "Die Lieferantin erhält Ulis eigenhändig unterschriebene Bürgschaftserklärung im Original.", "The supplier receives the original guarantee declaration signed by Uli."),
        fact("p2", "Gesicherte Verbindlichkeit", "Underlying debt due", "Jo schuldet die 600 Euro noch. Die Zahlungsfrist ist abgelaufen.", "Jo still owes the €600 and the payment deadline has passed.")
      ],
      result: ["Die Lieferantin kann die fälligen 600 Euro von Uli verlangen. Wegen der selbstschuldnerischen Bürgschaft muss sie nicht zuerst gegen Jo vollstrecken.", "The supplier can demand the €600 from Uli. Under this guarantee she need not first try to enforce the debt against Jo."],
      change: { answers: {p2: "no"}, question: ["Was wäre, wenn Jo die Rechnung schon bezahlt hätte?", "What if Jo had already paid the invoice?"], result: ["Bei vollständiger Zahlung ist die Hauptforderung erloschen. Weil die Bürgschaft von ihr abhängt, schuldet Uli aus ihr ebenfalls nichts mehr.", "Full payment extinguishes the underlying debt. Because the guarantee depends on that debt, Uli no longer owes payment on the guarantee."] },
      intake: { area: "zivil", situation: ["Ich soll als Bürge für jemand anderen zahlen", "I am being asked to pay someone else’s debt as guarantor"], questions: [
        ask("p2", "Besteht die abgesicherte Schuld in der verlangten Höhe noch und ist sie jetzt fällig?", "Is the guaranteed debt still outstanding in the amount claimed, and is it due now?")
      ] }
    },
    {
      law: "BGB", id: "929", title: "Übereignung durch Übergabe · Satz 1", basis: "§ 929 Satz 1 BGB",
      label: ["Die geschenkte Gitarre", "The guitar given as a gift"],
      question: ["Gehört die Gitarre jetzt Robin?", "Does Robin own the guitar now?"],
      story: ["Kim gehört eine Gitarre. Kim sagt zu Robin „Diese Gitarre soll dir gehören“, Robin nimmt das Geschenk an und bekommt die Gitarre sofort mit. Beide sind erwachsen. Es gibt keine Bedingungen oder Verfügungsbeschränkungen.",
        "Kim owns a guitar. Kim tells Robin, “I want you to own this guitar.” Robin accepts the gift and immediately takes the guitar home. Both are adults. There are no conditions or restrictions on the transfer."],
      facts: [
        fact("p0", "Bestimmte bewegliche Sache", "Identified movable item", "Kim zeigt auf genau die Gitarre, die übergeben wird.", "Kim identifies the specific guitar being handed over."),
        fact("p1", "Dingliche Einigung", "Agreement to transfer ownership", "Kim will Robin das Eigentum geben und Robin nimmt es an.", "Kim agrees to give Robin ownership, and Robin accepts."),
        fact("p2", "Übergabe", "Delivery", "Robin nimmt die Gitarre mit. Kim behält keinen Besitz daran.", "Robin takes the guitar. Kim gives up all possession."),
        fact("p3", "Einigsein bei Übergabe", "Agreement in effect at delivery", "Bei der Übergabe wollen beide den sofortigen Eigentumswechsel.", "At delivery both parties still intend ownership to pass immediately."),
        fact("p4.0", "Verfügungsbefugter Eigentümer", "Owner entitled to transfer", "Die Gitarre gehört Kim. Kim darf frei darüber verfügen.", "Kim owns the guitar and is free to transfer it.")
      ],
      result: ["Mit der Übergabe wird Robin Eigentümer der Gitarre.", "Robin becomes the owner when the guitar is handed over."],
      change: { answers: {p1: "no", p3: "no"}, question: ["Was wäre, wenn beide nur eine Leihe fürs Wochenende vereinbaren?", "What if they only agree on a loan for the weekend?"], result: ["Robin bekommt die Gitarre zum Spielen und soll sie zurückgeben. Eine Einigung über den Eigentumswechsel fehlt. Kim bleibt Eigentümer.", "Robin gets the guitar to play and must return it. There is no agreement to transfer ownership, so Kim remains the owner."] },
      intake: { area: "zivil", situation: ["Mir wurde eine Sache übergeben. Wem gehört sie?", "Someone handed me an item. Who owns it?"], questions: [
        ask("p1", "Haben sich beide Seiten wirksam darauf geeinigt, dass das Eigentum an genau diesem Gegenstand wechselt?", "Did both sides validly agree to transfer ownership of this particular item?"),
        ask("p2", "Hat die abgebende Person jeden Besitz aufgegeben und der anderen Person den Besitz verschafft?", "Did the transferor give up all possession and put the other person in possession?")
      ] }
    },
    {
      law: "BGB", id: "1601", title: "Verwandtenunterhalt dem Grunde nach", basis: "§§ 1601–1603, 1606 Abs. 3, 1611 Abs. 2 BGB",
      label: ["Unterhalt für ein Schulkind", "Support for a schoolchild"],
      question: ["Muss Linus’ Vater Geld zum Unterhalt beitragen?", "Must Linus’s father contribute money for his support?"],
      story: ["Linus ist zehn. Er lebt bei seiner Mutter, die ihn betreut. Er hat kein eigenes Einkommen oder Vermögen. Sein rechtlicher Vater lebt getrennt und verdient genug, um zum Unterhalt beizutragen. Weitere Unterhaltspflichten bestehen nicht.",
        "Linus is ten. He lives with his mother, who cares for him. He has no income or assets. His legal father lives elsewhere and earns enough to help support him. There are no other support obligations."],
      facts: [
        fact("p0", "Verwandtschaft in gerader Linie", "Direct-line relationship", "Der in Anspruch genommene Mann ist Linus’ rechtlicher Vater.", "The person being asked to pay is Linus’s legal father."),
        fact("p1", "Bedürftigkeit", "Child needs support", "Linus kann seinen Lebensbedarf als zehnjähriger Schüler ohne eigenes Einkommen oder Vermögen nicht selbst decken.", "At ten and with no income or assets, Linus cannot meet his own living expenses."),
        fact("p2", "Leistungsfähigkeit", "Parent can afford a contribution", "Der Vater kann nach Deckung seines eigenen Unterhalts zum Bedarf seines Kindes beitragen.", "After meeting his own needs, the father has enough to help support his child."),
        fact("p3", "Haftungs- und Rangverhältnisse", "Share of support", "Die Mutter leistet ihren Beitrag durch Betreuung. Es gibt keine anderen Unterhaltsberechtigten.", "The mother contributes by caring for Linus. There are no competing support claims."),
        fact("p4", "Umfang einer Beschränkung", "No reduction on these grounds", "Die Beschränkung nach § 1611 Abs. 1 gilt für den Unterhalt eines minderjährigen Kindes durch seine Eltern nicht.", "The reduction under section 1611(1) does not apply to a parent’s support of a minor child.")
      ],
      result: ["Linus hat dem Grunde nach einen Anspruch auf Barunterhalt gegen seinen Vater. Die konkrete monatliche Höhe ist eine eigene Prüfung.", "Linus is entitled in principle to financial support from his father. The monthly amount requires a separate calculation."],
      change: { answers: {p0: "no"}, question: ["Was wäre, wenn das Kind Geld vom unverheirateten Partner der Mutter verlangt?", "What if the child asks the mother’s unmarried partner to pay?"], result: ["Hat der Partner Linus nicht adoptiert und ist er auch sonst nicht mit ihm verwandt, fehlt die gerade Verwandtschaft. Allein aus der Partnerschaft folgt diese Unterhaltspflicht nicht.", "If the partner has not adopted Linus and is otherwise unrelated to him, there is no direct-line relationship. The partnership alone does not create this support obligation."] },
      intake: { area: "familie", situation: ["Ein Elternteil soll für das Kind Unterhalt zahlen", "A parent is being asked to pay child support"], questions: [
        ask("p0", "Ist eine der beiden Personen ein rechtlicher Elternteil, Großelternteil oder sonstiger direkter Vorfahr der anderen?", "Is either person the other’s legal parent, grandparent, or other direct ancestor?")
      ] }
    },
    {
      law: "BGB", id: "1566", title: "Unwiderlegbare Vermutung des Scheiterns", basis: "§§ 1566 Abs. 1, 1567 BGB",
      label: ["Seit vierzehn Monaten getrennt", "Separated for fourteen months"],
      question: ["Braucht das Familiengericht weitere Gründe für das Scheitern der Ehe?", "Does the family court need more reasons to establish marital breakdown?"],
      story: ["Evi und Alex leben seit vierzehn Monaten in eigenen Wohnungen, führen getrennte Haushalte und wollen ihre Ehe nicht fortsetzen. Evi beantragt die Scheidung. Alex stimmt im Verfahren zu.",
        "Evi and Alex have lived in separate homes and maintained separate households for fourteen months. Neither wants to resume the marriage. Evi files for divorce and Alex consents in the proceedings."],
      facts: [
        fact("p0", "Getrenntleben", "Marital separation", "Die häusliche Gemeinschaft ist aufgehoben. Beide lehnen die Fortsetzung der ehelichen Lebensgemeinschaft ab.", "They no longer share a domestic life and both intend the separation to continue."),
        fact("p1.0", "Ein Jahr und Einvernehmen", "One year and consent", "Mehr als ein Jahr ist abgelaufen. Evi beantragt die Scheidung und Alex stimmt zu.", "More than a year has passed. Evi files and Alex consents.")
      ],
      result: ["Das Scheitern der Ehe wird unwiderlegbar vermutet. Die Scheidung selbst erfolgt durch das Familiengericht.", "German law conclusively presumes the marriage has broken down. The divorce itself requires a family court decision."],
      change: { answers: {p0: "no", "p1.0": "no"}, question: ["Was wäre, wenn beide weiter als Ehepaar zusammenleben?", "What if they are still living together as a married couple?"], result: ["Besteht ihre eheliche Lebensgemeinschaft weiter und lehnt keiner sie ab, leben sie nicht getrennt. Die Vermutung des § 1566 BGB greift hier nicht.", "If married life continues and neither spouse rejects it, there is no legal separation. Section 1566 BGB does not supply a presumption of breakdown."] },
      intake: { area: "familie", situation: ["Wir leben getrennt und denken an Scheidung", "We have separated and are considering divorce"], questions: [
        ask("p0", "Ist die gemeinsame Haushaltsführung als Ehepaar beendet und will mindestens eine Person die eheliche Lebensgemeinschaft erkennbar nicht wieder aufnehmen?", "Has the shared marital household ended, with at least one spouse clearly unwilling to resume married life together?"),
        ask("p1.0", "Ist das Trennungsjahr abgelaufen und sind sich beide vor Gericht einig (beide beantragen die Scheidung oder die andere Person stimmt dem Antrag zu)?", "Have the spouses been separated for at least one year, and do they agree in court to the divorce (both file, or the other spouse consents to the petition)?")
      ] }
    },
    {
      law: "BGB", id: "2303", title: "Pflichtteil eines ausgeschlossenen Abkömmlings", basis: "§§ 1924, 2303 Abs. 1 BGB",
      label: ["Im Testament steht nur die Freundin", "A will naming only a friend"],
      question: ["Kann Tochter Mira trotzdem Geld von der Erbin verlangen?", "Can Mira still claim money from the heir as the decedent’s daughter?"],
      story: ["Miras verwitwete Mutter stirbt. Mira ist ihr einziges Kind. Im wirksamen Testament hat die Mutter ihre langjährige Freundin Noa als Alleinerbin eingesetzt. Nach Abzug aller Schulden bleiben 20.000 Euro. Mira hat auf nichts verzichtet. Es gab weder eine Pflichtteilsentziehung noch einen Unwürdigkeitsgrund oder frühere anzurechnende Zuwendungen.",
        "Mira’s widowed mother dies. Mira is her only child. In a valid will the mother names her longtime friend Noa as sole heir. After debts, the estate is worth €20,000. Mira signed no waiver. There was no deprivation of the compulsory share, disqualification, or prior gift to count against it."],
      facts: [
        fact("p0", "Erbfall und Abkömmling", "Death and legal descent", "Miras Mutter ist verstorben. Mira ist ihre Tochter.", "Mira’s mother has died. Mira is her legal daughter."),
        fact("p1", "Gesetzliches Erbrecht", "Inheritance without a will", "Als einziges Kind der verwitweten Mutter wäre Mira ohne Testament alleinige Erbin.", "As the widow’s only child, Mira would have been sole heir without a will."),
        fact("p2", "Ausschluss durch Verfügung", "Excluded by a will", "Das wirksame Testament setzt nur Noa als Erbin ein und schließt damit Mira aus.", "The valid will names only Noa and thereby excludes Mira."),
        fact("p3", "Pflichtteilsrecht geblieben", "Right to compulsory share intact", "Es bestehen weder ein Verzicht noch eine Entziehung oder Unwürdigkeit.", "There is no waiver, deprivation, or disqualification."),
        fact("p4", "Erbe als Anspruchsgegner", "Claim against the heir", "Mira wendet sich an Noa, die Alleinerbin.", "Mira directs her claim to Noa, the sole heir.")
      ],
      result: ["Mira kann von Noa 10.000 Euro verlangen. Ihr gesetzlicher Erbteil wäre der ganze Nachlass gewesen. Der Pflichtteil beträgt die Hälfte seines Wertes.", "Mira can claim €10,000 from Noa. Without the will she would have inherited the entire estate. Her compulsory share is half the value of that inheritance."],
      change: { answers: {p3: "no"}, question: ["Was wäre, wenn Mira wirksam auf den Pflichtteil verzichtet hätte?", "What if Mira validly waived her compulsory share?"], result: ["Hat Mira zu Lebzeiten mit ihrer Mutter einen wirksamen notariellen Pflichtteilsverzicht vereinbart, kann sie die 10.000 Euro aus diesem Anspruch nicht verlangen.", "If Mira and her mother entered into a valid notarized waiver of the compulsory share while her mother was alive, Mira cannot claim the €10,000 on this basis."] },
      intake: { area: "familie", situation: ["Ich komme im Testament meiner Familie nicht vor", "I was left out of a family member’s will"], questions: [
        ask("p0", "Ist die Person verstorben und ist die anspruchstellende Person ihr Kind, Enkelkind oder ein weiterer rechtlicher Abkömmling?", "Has the person died, and is the claimant their child, grandchild, or other legal descendant?"),
        ask("p4", "Ist die Person, von der Zahlung verlangt wird, Erbe der verstorbenen Person?", "Is the person being asked to pay an heir of the deceased?")
      ] }
    },
    {
      law: "MaBV", id: "7", title: "Bauträgervorauszahlung gegen Bürgschaft", basis: "§§ 2, 7 MaBV, § 1 AbschlagsV, §§ 650m Abs. 2, 650u, 650v BGB",
      label: ["Die erste Rate vor dem ersten Spatenstich", "The first payment before construction starts"],
      question: ["Darf der Bauträger die vereinbarten 20.000 Euro schon verlangen?", "Can the developer already demand the agreed €20,000?"],
      story: ["Nele kauft für sich ein zu errichtendes Haus mit Grundstück für 300.000 Euro. Im notariellen Vertrag ist die erste Rate von 20.000 Euro für heute gegen Sicherung durch eine Bank individuell vereinbart. Vor der Zahlung erhält sie die Bürgschaftsurkunde. Die zugelassene Bank sichert sämtliche möglichen Rückzahlungsansprüche und verzichtet auf eine vorherige Vollstreckung gegen den Bauträger. Eine zweite Bankgarantie über 15.000 Euro sichert die rechtzeitige Fertigstellung ohne wesentliche Mängel.",
        "Nele buys a plot and a house to be built on it for her own use for €300,000. The notarized contract individually provides for a first payment of €20,000 today against bank security. She receives the guarantee document before paying. An eligible bank covers all potential repayment claims and waives prior enforcement against the developer. A separate €15,000 bank guarantee secures timely completion without substantial defects."],
      facts: [
        fact("p0", "Bauträgervertrag", "Developer contract", "Der Bauträger muss das Haus errichten und Nele das Grundstück übereignen.", "The developer must build the house and transfer ownership of the land to Nele."),
        fact("p1", "Abweichende Abschlagsabrede", "Agreed installment", "Beide haben wirksam eine heute gegen Bankbürgschaft fällige Rate von 20.000 Euro vereinbart.", "The parties validly agreed on a €20,000 installment due today against a bank guarantee."),
        fact("p2", "Sicherungsumfang", "Scope of guarantee", "Die Bürgschaft sichert sämtliche etwaigen Ansprüche auf Rückzahlung oder Auszahlung der eingesetzten Gelder, auch wenn Nele das Grundstück nicht erhält.", "The guarantee covers all potential claims for repayment or disbursement of Nele’s funds, including if title never passes."),
        fact("p3", "Zugelassener Bürge", "Eligible bank and waiver", "Es bürgt eine in Deutschland dafür zugelassene Bank. Sie verlangt keine vorherige Vollstreckung gegen den Bauträger.", "The bank is authorized in Germany to provide the guarantee. It waives any requirement for prior enforcement against the developer."),
        fact("p4", "Urkunde vor Zahlung", "Document before payment", "Nele hat vor jeder Zahlung die Urkunde erhalten, mit der sie die Bank direkt in Anspruch nehmen kann.", "Before paying anything, Nele receives the document she needs to claim directly against the bank."),
        fact("p5", "Sicherungsdauer", "Duration of the guarantee", "Die Rückzahlungssicherheit bleibt bestehen, bis sowohl die Voraussetzungen des § 3 Abs. 1 MaBV erfüllt sind als auch das ganze Haus fertig ist. Ein Austausch ist nicht vorgesehen.", "The repayment security remains in place until both the conditions of section 3(1) MaBV are met and the entire house is complete. No substitution is planned."),
        fact("p6-choice", "Fertigstellungssicherheit", "Consumer’s completion security", "Nele kauft für private Zwecke und ist Verbraucherin.", "Nele is buying for her own private use as a consumer.", 1),
        fact("p6.b1.0", "Fünf Prozent und etwaige weitere Sicherheit", "Five percent completion security", "Die gesonderte Sicherheit beträgt 15.000 Euro, also fünf Prozent des Gesamtpreises. Den Preis haben die Parteien nicht erhöht.", "The separate security is €15,000, five percent of the total price. There has been no price increase.")
      ],
      result: ["Der Bauträger darf die vereinbarten 20.000 Euro jetzt verlangen. Die Rückzahlungsbürgschaft und die zusätzliche Fertigstellungssicherheit für Nele sind gestellt.", "The developer can demand the agreed €20,000 now. The repayment guarantee and Nele’s separate completion security are in place."],
      change: { answers: {p4: "no"}, question: ["Was wäre, wenn Nele die Urkunde erst nach der Zahlung bekommen soll?", "What if Nele is to receive the guarantee document only after she pays?"], result: ["Ein Versprechen, das Dokument später auszuhändigen, genügt nicht. Der Bauträger darf die Vorauszahlung auf diesem Weg so noch nicht entgegennehmen.", "A promise to hand over the document later is insufficient. The developer cannot yet collect the advance payment under this arrangement."] },
      intake: { area: "wohnen", situation: ["Für den Neubau soll ich schon gegen eine Bürgschaft zahlen", "I am being asked to pay the developer in advance against a guarantee"], questions: [
        ask("p4", "Haben Sie die Urkunde, mit der Sie den Bürgen direkt in Anspruch nehmen können, vor der Zahlung erhalten?", "Before paying, did you receive the document that lets you make a claim directly against the guarantor?")
      ] }
    },
    {
      law: "HOAI", id: "7", title: "Honorarvereinbarung und Basishonorarsatz", basis: "§§ 3, 6, 7 Abs. 1, 34 HOAI",
      label: ["Das Architektenhonorar war nur mündlich besprochen", "The architect’s fee was only discussed verbally"],
      question: ["Welcher Satz gilt für die beauftragte Gebäudeplanung?", "Which rate applies to the commissioned building design?"],
      story: ["Eine Schreinerei beauftragt im Jahr 2026 eine Architektin verbindlich mit der Entwurfsplanung für ein neues Werkstattgebäude. Beide sind sich über die Leistungen und deren Vergütungspflicht einig. Ein höheres Honorar besprechen sie nur am Telefon. Die Höhe halten sie weder in einer E-Mail noch sonst in Textform fest.",
        "In 2026 a carpentry business hires an architect to prepare the design for a new workshop. They agree on the services and that they must be paid for. They discuss a higher fee only over the phone. The amount is never agreed by email or in any other text form."],
      facts: [
        fact("p0", "Vertrag ab 2021", "Contract from 2021 onward", "Der Vertrag wird 2026 geschlossen.", "The contract is made in 2026."),
        fact("p1", "Entgeltlicher Auftrag", "Paid commission", "Die Schreinerei erteilt den Planungsauftrag und die Architektin nimmt ihn gegen Vergütung an.", "The business commissions the design and the architect accepts the paid engagement."),
        fact("p2", "Grundleistungen", "Basic services", "Die beauftragten Arbeiten sind Grundleistungen der Entwurfsplanung für Gebäude.", "The commissioned work consists of basic building design services under the fee regulation."),
        fact("p3-choice", "Honorarmaßstab", "No fee agreement in text form", "Die Honorarhöhe ist nur mündlich besprochen. Eine Vereinbarung in Textform fehlt.", "The parties discussed the fee amount orally only. They made no fee agreement in text form.", 0)
      ],
      result: ["Für die beauftragten Grundleistungen gilt der jeweilige Basishonorarsatz nach den Grundlagen des § 6 HOAI. Wann das Honorar fällig wird, ist gesondert zu prüfen.", "For the commissioned basic services, the applicable base fee rate is determined under section 6 HOAI. When payment falls due is a separate question."],
      change: { answers: {p1: "no"}, question: ["Was wäre, wenn die Schreinerei nur nach einem Angebot gefragt hätte?", "What if the business had only asked for a quote?"], result: ["Bleibt es bei einer unverbindlichen Anfrage ohne Auftrag und ohne erbrachte Planungsleistungen, entsteht für diese Planung kein vertraglicher Honoraranspruch. Der Basishonorarsatz begründet für sich allein keinen Auftrag.", "If there is only a nonbinding inquiry, no commission, and no design work performed, there is no contractual fee claim for that work. The base fee rate does not itself create an engagement."] },
      intake: { area: "wohnen", situation: ["Wir haben mit dem Architekturbüro über das Honorar gesprochen", "We discussed fees with an architectural firm"], questions: [
        ask("p0", "Wurde der Vertrag nach dem 31. Dezember 2020 geschlossen?", "Was the contract entered into after December 31, 2020?"),
        ask("p1", "Wurde das Büro verbindlich mit den konkreten Planungs- oder Überwachungsleistungen gegen Honorar beauftragt?", "Was there a binding paid engagement for the particular planning or supervision services?")
      ] }
    }
  );
})();
