// Display wording for the assessment. The original model questions also appear in
// the expandable explanation. Exact keys prevent applying a paraphrase to another test.
(() => {
  "use strict";
  const questions = [
    [
      "Wer hat wem den Kauf so bestimmt oder bestimmbar angeboten, dass ein einfaches Einverständnis genügt? Welche Parteien, welcher Kaufgegenstand und welcher Kaufpreis ergeben sich aus der Erklärung?",
      "Hat eine Seite der anderen einen Kauf angeboten, bei dem ein einfaches Ja genügte? Dafür muss erkennbar sein, wer was zu welchem Preis kaufen soll.",
      "Did one side offer a deal the other could accept just by saying yes? The offer must make it possible to tell who is buying what and at what price."
    ],
    [
      "Wer hat das Angebot rechtzeitig und inhaltlich übereinstimmend angenommen? Ist die Erklärung wirksam geworden oder war ihr Zugang entbehrlich?",
      "Hat die andere Seite rechtzeitig zu genau diesem Angebot Ja gesagt? Die Annahme muss zugegangen sein, außer wenn das Gesetz darauf verzichtet.",
      "Did the other side accept this exact offer in time? The acceptance must have reached the person who made the offer unless the law dispenses with that requirement."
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
      "Was the payment made without the payer’s consent? Consider whether someone with authority consented on the payer’s behalf."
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
    ]
  ];
  globalThis.Alltagsfragen = new Map(questions.map(([original, de]) => [original, de]));
  Object.assign(globalThis.SPRACHE_EN ||= {},
    Object.fromEntries(questions.map(([, de, en]) => [de, en])), {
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
