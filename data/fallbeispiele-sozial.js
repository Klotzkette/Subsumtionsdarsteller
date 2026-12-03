// The intake asks about the user's own facts. The names and answers below
// belong only to the worked examples.
(() => {
  "use strict";
  const fact = (key, label, labelEn, de, en) => ({key, label, labelEn, de, en, value: "yes"});
  const ask = (key, de, en) => ({key, text: [de, en]});

  (window.NORMALFALL_BEISPIELE ||= []).push(
    {
      law: "AufenthG", id: "81", title: "Fortgeltung des bisherigen Aufenthaltstitels", basis: "§ 81 Abs. 4 AufenthG",
      label: ["Die Aufenthaltserlaubnis ist abgelaufen", "The residence permit card has expired"],
      question: ["Gilt Ninas bisheriger Aufenthaltstitel weiter?", "Does Nina’s existing residence permit remain in effect?"],
      story: ["Ninas deutsche Aufenthaltserlaubnis zum Studium gilt bis zum 30. September. Ihr Verlängerungsantrag geht am 15. September bei der Ausländerbehörde ein. Am 5. Oktober wartet Nina noch auf die Entscheidung.",
        "Nina’s German residence permit for study is valid through September 30. The immigration authority receives her renewal application on September 15. On October 5, Nina is still waiting for a decision."],
      facts: [
        fact("p0", "Vorheriger Titel", "Previous permit", "Nina hatte eine Aufenthaltserlaubnis zum Studium.", "Nina held a residence permit for study."),
        fact("p1", "Verlängerung oder neuer Titel", "Application for renewal or another permit", "Nina hat die Verlängerung ihrer Aufenthaltserlaubnis beantragt.", "Nina applied to renew her residence permit."),
        fact("p2.0", "Vor Ablauf beantragt", "Application before expiration", "Der Antrag ist am 15. September und damit vor Ablauf der Aufenthaltserlaubnis eingegangen.", "The authority received the application on September 15, before the permit expired."),
        fact("p3", "Zwischenzeit", "Waiting for a decision", "Der 30. September ist vorbei. Die Behörde hat noch nicht entschieden.", "September 30 has passed. The authority has yet to decide.")
      ],
      result: ["Bis zur Entscheidung über den Antrag gilt Ninas bisheriger Titel mit seinen bisherigen Bedingungen fort.", "Until the authority decides the application, Nina’s previous permit remains in effect on its existing terms."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn Nina nur nach den Öffnungszeiten gefragt hätte?", "What if Nina had only asked about office hours?"], result: ["Eine Frage nach den Öffnungszeiten enthält hier keinen Antrag. Ohne einen Antrag auf Verlängerung oder einen anderen Titel greift diese Fortgeltungsregel nicht.", "An inquiry about office hours is not an application. Without an application for renewal or another permit, this continuation rule does not apply."]},
      intake: {area: "migration", situation: ["Mein Aufenthaltstitel läuft ab und ich warte auf einen Bescheid.", "My residence permit is expiring and I’m waiting for a decision."], questions: [
        ask("p1", "Haben Sie die Verlängerung oder einen anderen Aufenthaltstitel beantragt?", "Did you apply to renew your permit or get a different residence permit?"),
        ask("p2.0", "Ist Ihr Antrag vor Ablauf des bisherigen Titels bei der Behörde eingegangen?", "Did the authority receive your application before your existing permit expired?"),
        ask("p3", "Ist der bisherige Titel inzwischen abgelaufen und die Entscheidung noch offen?", "Has your previous permit expired while you are still waiting for a decision?")
      ]}
    },
    {
      law: "AufenthG", id: "16b", title: "Aufenthalt zum Vollzeitstudium", basis: "§ 16b Abs. 1 AufenthG",
      label: ["Ein Studienplatz in Bremen", "A place at a university in Bremen"],
      question: ["Kann Jo für das Studium eine Aufenthaltserlaubnis erhalten?", "Can Jo get a residence permit to attend this program?"],
      story: ["Jo kommt mit einem nationalen Studienvisum nach Deutschland. Eine staatliche Universität hat Jo verbindlich zum Vollzeitstudium zugelassen. Jos gesonderter Sprachnachweis genügt für den Studiengang. Pass, Finanzierung und Krankenversicherung sind nachgewiesen. Die Behörde hat die übrigen Voraussetzungen geprüft und keine Erteilungshindernisse festgestellt.",
        "Jo enters Germany on a national student visa. A public university has admitted Jo to a full-time program. Jo’s separate language certificate meets the program requirements. Jo has provided a passport and proof of funding and health insurance. The authority checked the other requirements and found no bar to issuing the permit."],
      facts: [
        fact("p0", "Bildungseinrichtung", "Eligible institution", "Die Zulassung kommt von einer staatlichen Universität.", "A public university issued the admission letter."),
        fact("p1", "Zulassung", "Admission", "Die Zulassung gilt für einen konkreten Studienplatz in Vollzeit.", "The offer is for a place in a specific full-time program."),
        fact("p2", "Ausbildungssprache", "Language of instruction", "Jos Sprachzertifikat belegt die für den Studiengang erforderlichen Kenntnisse.", "Jo’s certificate establishes the language skills required for the program."),
        fact("p3", "Ablehnungsgründe", "Grounds for denial", "Die Behörde hat die besonderen Ablehnungsgründe für den Studientitel geprüft. Keiner trifft auf Jo zu.", "The authority checked the specific grounds for denying a student permit. None applies to Jo."),
        fact("p4", "Allgemeine Erteilungsvoraussetzungen", "General requirements", "Jo hat das passende Visum und erfüllt auch die übrigen allgemeinen Anforderungen für den Titel.", "Jo has the appropriate visa and meets the other general requirements for the permit."),
        fact("p5", "Erteilungs- und Einreisesperren", "Bars on entry or issuance", "Für Jo besteht keine Sperre, die der Erteilung entgegensteht.", "Jo is not subject to a bar that prevents issuance.")
      ],
      result: ["Jo ist für das Studium eine Aufenthaltserlaubnis nach § 16b Abs. 1 AufenthG zu erteilen.", "Jo is entitled to a residence permit for study under section 16b(1) AufenthG."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn Jo nur den Eingang der Bewerbung bestätigt bekommen hätte?", "What if the university had only acknowledged Jo’s application?"], result: ["Eine Eingangsbestätigung gibt Jo noch keinen Studienplatz. Für den geprüften Weg über die Zulassung zum Vollzeitstudium fehlt diese Voraussetzung.", "An acknowledgment of the application does not give Jo a place. This route to a permit requires admission to the full-time program."]},
      intake: {area: "migration", situation: ["Ich möchte für ein Vollzeitstudium in Deutschland bleiben.", "I want to stay in Germany to attend a full-time program."], questions: [
        ask("p0", "Ist Ihre Bildungseinrichtung eine staatliche oder staatlich anerkannte Hochschule oder eine vergleichbare Einrichtung?", "Is your school a public or state-recognized university, or a comparable institution?"),
        ask("p1", "Haben Sie die Zulassung zu einem bestimmten Vollzeitstudium erhalten?", "Have you been admitted to a specific full-time program?")
      ]}
    },
    {
      law: "StAG", id: "4", title: "Deutsche Staatsangehörigkeit durch Geburt im Inland", basis: "§ 4 Abs. 3 StAG",
      label: ["Ein Neugeborenes in Leipzig", "A baby born in Leipzig"],
      question: ["Erwirbt das Kind bei der Geburt die deutsche Staatsangehörigkeit?", "Does the baby acquire German citizenship at birth?"],
      story: ["Ein Kind kommt im August 2026 in Leipzig zur Welt. Beide rechtlichen Eltern haben ausschließlich die kanadische Staatsangehörigkeit. Die Mutter lebt seit sieben Jahren rechtmäßig und dauerhaft in Deutschland und hat eine Niederlassungserlaubnis. Der Vater ist erst vor einem Jahr zugezogen.",
        "A baby is born in Leipzig in August 2026. Both legal parents hold only Canadian citizenship. The mother has lawfully made her home in Germany for seven years and holds a permanent settlement permit. The father moved to Germany one year ago."],
      facts: [
        fact("p0", "Geburt im Inland", "Birth in Germany", "Das Kind wurde in Deutschland geboren. Beide Eltern haben eine ausländische Staatsangehörigkeit und keine deutsche.", "The child was born in Germany. Both parents are foreign nationals and neither is German."),
        fact("p1", "Maßgebliche Fassung", "Law at the time of birth", "Für die Geburt im August 2026 gilt die Voraufenthaltszeit von fünf Jahren.", "For a birth in August 2026, the required period of prior residence is five years."),
        fact("p2", "Rechtmäßiger gewöhnlicher Aufenthalt", "Lawful habitual residence", "Die Mutter hatte bei der Geburt seit sieben Jahren rechtmäßig ihren Lebensmittelpunkt in Deutschland.", "At the time of birth, the mother had lawfully made Germany her home for seven years."),
        fact("p3", "Aufenthaltsrecht desselben Elternteils", "Same parent’s residence status", "Die Mutter hat auch das erforderliche unbefristete Aufenthaltsrecht.", "That same parent also holds the required permanent residence status.")
      ],
      result: ["Das Kind erwirbt die deutsche Staatsangehörigkeit mit der Geburt. Die Mutter erfüllt beide Voraussetzungen.", "The child acquires German citizenship at birth. The mother meets both requirements."],
      change: {answers: {p2: "no"}, question: ["Was wäre, wenn beide Eltern erst seit vier Jahren hier lebten?", "What if both parents had lived here for only four years?"], result: ["Dann erreicht bei der Geburt kein Elternteil die erforderlichen fünf Jahre. Das Kind erwirbt auf diesem Weg keine deutsche Staatsangehörigkeit.", "Neither parent would have completed the required five years at the time of birth. The child would not acquire German citizenship through this route."]},
      intake: {area: "migration", situation: ["Unser Kind ist in Deutschland geboren. Welche Staatsangehörigkeit hat es?", "Our child was born in Germany. Did they acquire German citizenship?"], questions: [
        ask("p0", "Wurde das Kind in Deutschland geboren und waren beide rechtlichen Eltern damals ausschließlich ausländische Staatsangehörige?", "Was the child born in Germany, and did both legal parents hold only foreign citizenship at the time?")
      ]}
    },
    {
      law: "AsylG", id: "14", title: "Asylantrag einreichen", basis: "§ 14 Abs. 1 AsylG, Art. 26 und 28 AsylVfVO",
      label: ["Der erste Termin beim Bundesamt", "The first appointment at the Federal Office"],
      question: ["Hat Nour den Asylantrag persönlich bei der richtigen Stelle eingereicht?", "Did Nour lodge the asylum application in person at the correct office?"],
      story: ["Nour ist erwachsen und bittet im August 2026 in Deutschland um Schutz vor Verfolgung. Nach der Registrierung wird Nour einer Aufnahmeeinrichtung zugewiesen. Es liegt kein gesetzlicher Sonderfall für die Einreichung vor. Nour erscheint in der zugehörigen Außenstelle des Bundesamts für Migration und Flüchtlinge und reicht dort den Antrag persönlich ein.",
        "Nour is an adult and asks for protection from persecution in Germany in August 2026. After registration, Nour is assigned to a reception center. No special filing rule applies. Nour goes to the branch of the Federal Office for Migration and Refugees serving that center and lodges the application in person."],
      facts: [
        fact("p0", "Schutzwunsch", "Request for protection", "Nour hat erkennbar um Schutz vor Verfolgung gebeten.", "Nour has clearly asked for protection from persecution."),
        {...fact("p1-choice", "Form der Einreichung", "Method of filing", "Nour reicht den ersten Antrag im regulären persönlichen Verfahren ein.", "Nour uses the ordinary in-person procedure for a first application."), value: 0},
        fact("p1.b0.0", "Zuständige Außenstelle", "Correct branch office", "Der Aufnahmeeinrichtung ist diese Außenstelle zugeordnet. Eine andere wurde für Nour nicht bestimmt.", "This branch serves the assigned reception center. No other branch was designated for Nour."),
        fact("p1.b0.1", "Persönliche Einreichung", "Filing in person", "Nour hat den Antrag selbst beim Termin in der Außenstelle eingereicht.", "Nour lodged the application personally at the branch appointment.")
      ],
      result: ["Der Asylantrag ist im geprüften Regelfall bei der zuständigen Stelle eingereicht. Ob Nour Schutz erhält, wird im weiteren Verfahren geprüft.", "Nour has lodged the application at the responsible branch under the ordinary procedure. The merits of the protection claim will be examined later."],
      change: {answers: {"p1.b0.1": "no"}, question: ["Was wäre, wenn Nour bisher nur den Termin vereinbart hätte?", "What if Nour had only scheduled the appointment?"], result: ["Das Schutzgesuch ist bereits geäußert. Der vereinbarte Termin allein erfüllt im regulären Fall noch nicht die persönliche Einreichung bei der Außenstelle.", "Nour has already requested protection. Booking the appointment alone does not complete formal in-person filing under the ordinary procedure."]},
      intake: {area: "migration", situation: ["Ich möchte in Deutschland zum ersten Mal Asyl beantragen.", "I want to apply for asylum in Germany for the first time."], questions: [
        ask("p0", "Hat die Person erkennbar zum Ausdruck gebracht, dass sie um internationalen Schutz bittet?", "Has the person made clear that they are asking for international protection?")
      ]}
    },
    {
      law: "AsylG", id: "29", title: "Bereits Schutz in einem anderen Mitgliedstaat", basis: "§ 29 Nr. 2 AsylG, Art. 38 Abs. 1 Buchst. c AsylVfVO",
      label: ["Schon in einem anderen EU-Staat als Flüchtling anerkannt", "Already recognized as a refugee in another EU country"],
      question: ["Darf das Bundesamt den neuen Antrag wegen des bestehenden Schutzes als unzulässig ablehnen?", "May the Federal Office reject the new application as inadmissible because protection already exists?"],
      story: ["Mara reicht im September 2026 in Deutschland einen Schutzantrag ein. Frankreich bestätigt, dass es Mara als Flüchtling anerkannt hat, der Status fortbesteht und Mara zurückkehren darf. Nach der persönlichen Anhörung sind Rückkehr und Lebensbedingungen einschließlich Maras individueller Situation geprüft. Eine ernsthafte Gefahr unmenschlicher oder erniedrigender Behandlung besteht hier nicht.",
        "Mara lodges an application for international protection in Germany in September 2026. France confirms that it recognized Mara as a refugee, that the status remains in effect, and that Mara may return. After a personal interview, the authority assesses conditions on return and Mara’s individual circumstances. In this example, there is no real risk of inhuman or degrading treatment."],
      facts: [
        fact("p0", "Neues Zuerkennungsverfahren", "New asylum procedure", "Mara hat den Antrag nach dem 12. Juni 2026 eingereicht.", "Mara lodged the application after June 12, 2026."),
        fact("p1", "Identität und anderer Mitgliedstaat", "Protection granted to the same person", "Die französische Entscheidung betrifft Mara persönlich und gewährt internationalen Schutz.", "The French decision identifies Mara and grants international protection."),
        fact("p2", "Status fortbestehend", "Status still valid", "Frankreich bestätigt den aktuellen Schutzstatus. Maras Rückkehr ist rechtlich möglich.", "France confirms the status remains valid. Mara is legally able to return."),
        fact("p3", "Grundrechtliche Schranke", "Fundamental rights on return", "Die Prüfung der Lebensbedingungen und des persönlichen Hilfebedarfs ergibt für Mara keine ernsthafte Gefahr einer Art. 4 GRCh widersprechenden Behandlung.", "The assessment of conditions and individual needs identifies no real risk to Mara of treatment contrary to Article 4 of the EU Charter."),
        fact("p4", "Verfahrensgarantien", "Procedural safeguards", "Mara konnte sich zu einer Rückkehr äußern. Die Behörde hat die Angaben geprüft und die erforderlichen Verfahrensschritte eingehalten.", "Mara could address the prospect of return. The authority considered Mara’s statements and completed the required process.")
      ],
      result: ["Der fortbestehende Schutz in Frankreich trägt die Unzulässigkeitsentscheidung. Über eine Rückführung wird damit noch nicht entschieden.", "Existing protection in France supports a finding of inadmissibility. That finding does not itself decide removal."],
      change: {answers: {p1: "no", p2: "no"}, question: ["Was wäre, wenn Frankreich nur einen früheren Antrag registriert hätte?", "What if France had only registered an earlier application?"], result: ["Eine Registrierung allein ist keine Schutzgewährung. Auf bereits gewährten internationalen Schutz kann das Bundesamt die Ablehnung dann nicht stützen. Welcher Staat zuständig ist, ist gesondert zu prüfen.", "Registration alone does not grant protection. The Federal Office could not rely on an existing grant to reject the application. Responsibility for examining it is a separate question."]},
      intake: {area: "migration", situation: ["Ich habe in einem anderen EU-Land Schutz erhalten und in Deutschland Asyl beantragt.", "I received protection in another EU country and applied for asylum in Germany."], questions: [
        ask("p0", "Wurde der Schutzantrag in Deutschland am oder nach dem 12. Juni 2026 eingereicht?", "Was the protection application in Germany lodged on or after June 12, 2026?"),
        ask("p1", "Gibt es einen Bescheid oder eine Bestätigung, dass ein anderer EU-Staat genau dieser Person Flüchtlingsschutz oder subsidiären Schutz gewährt hat?", "Is there a decision or confirmation that another EU country granted this same person refugee status or subsidiary protection?")
      ]}
    },
    {
      law: "SGB XI", id: "18", title: "Begutachtung nach einem Pflegeantrag", basis: "§ 18 Abs. 1 SGB XI",
      label: ["Der erste Antrag auf einen Pflegegrad", "The first application for a long-term care grade"],
      question: ["Muss die Pflegekasse eine Begutachtung veranlassen?", "Must the long-term care fund arrange an assessment?"],
      story: ["Eli braucht nach einer Erkrankung im Alltag dauerhaft Hilfe. Die zuständige gesetzliche Pflegekasse bestätigt den Eingang des ersten Leistungsantrags. Der Pflegegrad ist noch nie festgestellt worden. Für die Entscheidung muss Elis Selbständigkeit begutachtet werden.",
        "After an illness, Eli needs ongoing help with daily activities. Eli’s statutory long-term care insurance fund confirms receipt of the first application for benefits. No care grade has been determined before. Deciding the application requires an assessment of Eli’s independence."],
      facts: [
        fact("p0", "Antrag bei der Pflegekasse", "Application received", "Die zuständige Pflegekasse hat den Antrag erhalten. Für die beantragten Leistungen ist der Pflegegrad erheblich.", "The responsible fund received the application. The care grade matters for the benefits requested."),
        fact("p1", "Begutachtung erforderlich", "Assessment needed", "Der bisher unbekannte Pflegegrad lässt sich hier nur durch eine Begutachtung feststellen.", "An assessment is needed here to establish Eli’s care grade for the first time.")
      ],
      result: ["Die Pflegekasse beauftragt den Medizinischen Dienst oder eine andere unabhängige Gutachterperson mit der Prüfung. Welcher Pflegegrad sich ergibt, ist noch offen.", "The fund commissions the Medical Service or another independent assessor to conduct the assessment. The care grade is still to be determined."],
      change: {answers: {p0: "no"}, question: ["Was wäre, wenn Eli sich nur nach einer Beratung erkundigt hätte?", "What if Eli had only asked about counseling?"], result: ["Eine reine Bitte um Auskunft enthält hier keinen Leistungsantrag. Das beschriebene Verfahren zur Feststellung des Pflegegrads wird dadurch noch nicht ausgelöst.", "In this example, a request for information is not a benefits application. It does not yet trigger this care-grade assessment procedure."]},
      intake: {area: "pflege", situation: ["Ich habe Pflegeleistungen beantragt. Wer stellt meinen Pflegegrad fest?", "I applied for long-term care benefits. Who will assess my care needs?"], questions: [
        ask("p0", "Hat die zuständige gesetzliche Pflegekasse Ihren ersten Antrag oder Änderungsantrag erhalten, für den sie Pflegebedarf oder Pflegegrad klären muss?", "Has your statutory long-term care fund received an initial or change application that requires it to determine care needs or the care grade?")
      ]}
    },
    {
      law: "SGB XI", id: "37", title: "Pflegegeld bei selbst beschaffter Pflege", basis: "§ 37 Abs. 1 SGB XI",
      label: ["Pflege zu Hause durch die Familie", "Family care at home"],
      question: ["Kann Elsa Pflegegeld für ihre häusliche Pflege bekommen?", "Can Elsa receive a cash benefit for care at home?"],
      story: ["Elsa ist seit Jahren gesetzlich pflegeversichert und hat Pflegegrad 3. Sie beantragt ab diesem Monat Pflegegeld. Ihre Familie stellt die benötigte Pflege, Betreuung und Haushaltshilfe zu Hause zuverlässig sicher. Elsa nutzt keine Pflegesachleistungen. Die Kasse bestätigt die übrigen Anspruchsvoraussetzungen.",
        "Elsa has had statutory long-term care coverage for years and has care grade 3. She applies for the cash benefit starting this month. Her family reliably provides the personal care, supervision, and household help she needs at home. Elsa does not use benefits in kind. The fund confirms the remaining eligibility requirements."],
      facts: [
        fact("p0", "Leistungsanspruch in der sozialen Pflegeversicherung", "Eligibility under statutory long-term care insurance", "Elsas Vorversicherungszeit ist erfüllt. Der Antrag erfasst den laufenden Monat und der Leistungsanspruch ruht nicht.", "Elsa meets the prior-insurance condition. Her application covers this month and her eligibility is not suspended."),
        fact("p1", "Pflegegrad 2 bis 5", "Care grade 2 through 5", "Für den beantragten Zeitraum ist Pflegegrad 3 festgestellt.", "Care grade 3 has been established for the period claimed."),
        fact("p2", "Häusliche Versorgung", "Care at home", "Elsa lebt in ihrer Wohnung und wird dort versorgt.", "Elsa lives and receives care in her own home."),
        fact("p3", "Pflege selbst sichergestellt", "Suitable care arranged", "Mit Hilfe ihrer Familie hat Elsa alle erforderlichen Hilfen in geeigneter Weise organisiert.", "With her family’s help, Elsa has arranged suitable support for all her care needs."),
        fact("p4", "Pflegegeld gewählt", "Cash benefit chosen", "Elsa beantragt das Pflegegeld anstelle der ambulanten Sachleistung.", "Elsa requests the cash benefit in place of home care benefits in kind.")
      ],
      result: ["Elsa kann das für Pflegegrad 3 vorgesehene Pflegegeld von ihrer Pflegekasse verlangen.", "Elsa is entitled to the cash benefit payable for care grade 3 from her long-term care fund."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn für Elsa nur Pflegegrad 1 festgestellt und zutreffend wäre?", "What if care grade 1 were the correct grade for Elsa?"], result: ["Pflegegeld nach § 37 Abs. 1 setzt mindestens Pflegegrad 2 voraus. Mit Pflegegrad 1 steht Elsa diese Leistung nicht zu.", "Section 37(1) requires care grade 2 or higher. Elsa would not qualify for this cash benefit with grade 1."]},
      intake: {area: "pflege", situation: ["Meine Familie übernimmt die Pflege. Kann ich Pflegegeld bekommen?", "My family provides my care. Can I get a cash benefit?"], questions: [
        ask("p2", "Findet die Pflege in Ihrer Wohnung oder einer anderen geeigneten häuslichen Umgebung statt?", "Do you receive care in your home or another suitable home setting?"),
        ask("p3", "Haben Sie die nötige Pflege, Betreuung und Hilfe im Haushalt verlässlich selbst organisiert, etwa mit Angehörigen?", "Have you arranged suitable personal care, supervision, and household help yourself, for example with family?")
      ]}
    },
    {
      law: "SGB X", id: "25", title: "Akteneinsicht im Widerspruch gegen den Pflegebescheid", basis: "§ 25 SGB X",
      label: ["Das Gutachten zum eigenen Pflegebescheid lesen", "Reading the assessment behind a care decision"],
      question: ["Muss die Pflegekasse Lene das Gutachten einsehen lassen?", "Must the long-term care fund let Lene inspect the assessment?"],
      story: ["Lene hat gegen den eigenen Pflegebescheid Widerspruch eingelegt. Um zu erklären, welche Hilfe beim Ankleiden fehlt, möchte sie das fertige Gutachten in ihrer Verfahrensakte lesen. Es enthält keine schutzbedürftigen Angaben Dritter. Eine medizinisch begründete Vermittlung des Inhalts ist nicht erforderlich.",
        "Lene has challenged her own care decision. To explain the help she needs getting dressed, she asks to inspect the final assessment in her case file. It contains no confidential information about others. There is no medical reason to have someone explain the contents to her."],
      facts: [
        fact("p0", "Beteiligung", "Party to the proceeding", "Lene führt das Widerspruchsverfahren in eigener Sache.", "Lene is the person pursuing the objection."),
        fact("p1", "Verfahrensakte", "Relevant case records", "Das Gutachten gehört zu ihrem Verfahren. Lene braucht es, um ihren Widerspruch konkret zu begründen.", "The assessment is part of her case. She needs it to explain the specific grounds of her objection."),
        fact("p2", "Umfang der Einsicht", "Scope of inspection", "Lene verlangt ein fertiges Gutachten. Weder ein ausgeschlossener Entwurf noch ein Geheimhaltungsinteresse steht entgegen.", "Lene requests the final assessment. Neither the exclusion for drafts nor a confidentiality interest applies.")
      ],
      result: ["Lene kann im laufenden Widerspruchsverfahren Einsicht in dieses Gutachten verlangen.", "Lene is entitled to inspect this assessment in the pending objection proceeding."],
      change: {answers: {p0: "no"}, question: ["Was wäre, wenn eine unbeteiligte Nachbarin ohne Vollmacht dieselbe Akte lesen wollte?", "What if an uninvolved neighbor asked to see the file without authorization?"], result: ["Die Nachbarin ist weder Beteiligte noch Vertreterin. Aus dem Akteneinsichtsrecht der Beteiligten kann sie die Einsicht nicht verlangen.", "The neighbor is neither a party nor a representative. She cannot claim access under the right granted to parties."]},
      intake: {area: "pflege", situation: ["Ich will das Gutachten hinter dem Pflegebescheid lesen.", "I want to read the assessment behind a long-term care decision."], questions: [
        ask("p0", "Sind Sie am laufenden Widerspruchsverfahren als betroffene Person beteiligt oder vertreten Sie eine beteiligte Person mit nachgewiesener Vollmacht?", "Are you a party to the pending objection or representing a party with documented authority?")
      ]}
    },
    {
      law: "PflegeZG", id: "2", title: "Kurzzeitige Arbeitsverhinderung im akuten Pflegefall", basis: "§ 2 PflegeZG",
      label: ["Zwei Arbeitstage für die Pflege des Vaters", "Two workdays to arrange care for a parent"],
      question: ["Darf Sam der Arbeit fernbleiben, um die Versorgung zu organisieren?", "Can Sam take time away from work to arrange care?"],
      story: ["Sams pflegebedürftiger Vater wird unerwartet aus dem Krankenhaus entlassen. Sein bisheriger Pflegedienst kann kurzfristig nicht übernehmen. Sam ist angestellt und braucht zwei Arbeitstage, um die Versorgungslücke zu schließen. Eine andere Person kann das in dieser Zeit nicht tun. Sam teilt dem Arbeitgeber sofort Grund und Dauer mit.",
        "Sam’s father needs long-term care and is unexpectedly discharged from the hospital. His usual care service cannot cover the next few days. Sam is an employee and needs two workdays to arrange coverage. Nobody else can do this in time. Sam promptly tells the employer why and for how long Sam will be away."],
      facts: [
        fact("p0", "Beschäftigte Person", "Covered worker", "Sam arbeitet als Arbeitnehmer in einem Betrieb.", "Sam is an employee of a business."),
        fact("p1", "Naher Angehöriger", "Close relative", "Der eigene Vater gehört zum gesetzlichen Kreis der nahen Angehörigen.", "A parent falls within the statutory definition of a close relative."),
        fact("p2", "Akute Pflegesituation", "Acute care situation", "Die Versorgung des pflegebedürftigen Vaters fällt nach der unerwarteten Entlassung kurzfristig aus.", "A gap in the father’s care has suddenly arisen after his unexpected discharge."),
        fact("p3", "Fernbleiben erforderlich", "Absence necessary", "Ohne Sams zwei Arbeitstage lässt sich die Lücke nicht schließen. Die Abwesenheit liegt innerhalb von zehn Arbeitstagen.", "Sam needs both days to secure care. The absence is within the ten-workday limit.")
      ],
      result: ["Sam darf für die erforderlichen zwei Arbeitstage fernbleiben. Ob in dieser Zeit Lohn oder Pflegeunterstützungsgeld gezahlt wird, ist gesondert zu prüfen.", "Sam may be absent for the two workdays needed. Pay or eligibility for a care support allowance is a separate question."],
      change: {answers: {p3: "no"}, question: ["Was wäre, wenn die Versorgung bereits lückenlos organisiert wäre und Sam nur einen Besuch plante?", "What if care were already fully arranged and Sam just wanted to visit?"], result: ["Für den Besuch ist ein Fernbleiben zur Organisation oder Sicherstellung der Pflege nicht erforderlich. Dieser Freistellungsgrund greift dann nicht.", "A social visit does not require time away to arrange or secure care. This ground for time off would not apply."]},
      intake: {area: "arbeit", situation: ["Ich muss kurzfristig von der Arbeit weg, um Pflege zu organisieren.", "I need time away from work at short notice to arrange care."], questions: [
        ask("p2", "Ist bei einer pflegebedürftigen oder voraussichtlich pflegebedürftigen Person plötzlich eine Pflegesituation aufgetreten?", "Has an urgent care situation arisen for someone who needs or is expected to need long-term care?"),
        ask("p3", "Müssen Sie dafür der Arbeit fernbleiben, um Pflege zu organisieren oder sicherzustellen, und geht es um höchstens zehn Arbeitstage?", "Do you need time away from work to arrange or provide that care, for no more than ten workdays?")
      ]}
    },
    {
      law: "AGG", id: "13", title: "Beschwerde über eine Benachteiligung", basis: "§§ 1, 6, 13 AGG",
      label: ["Bei der Weiterbildung wegen des Alters übergangen", "Passed over for training because of age"],
      question: ["Kann Ria die betriebliche Beschwerdestelle einschalten?", "Can Ria bring a complaint to the workplace complaints office?"],
      story: ["Ria arbeitet als Angestellte. Ihr Teamleiter sagt ihr, sie sei für die neue Weiterbildung zu alt. Ria empfindet das als Benachteiligung wegen ihres Alters und möchte sich bei der zuständigen Stelle im Betrieb beschweren.",
        "Ria is an employee. Her supervisor tells her she is too old for a new training program. Ria feels disadvantaged because of her age and wants to complain to the designated office at work."],
      facts: [
        fact("p0", "Beschäftigte Person", "Covered worker", "Als Angestellte gehört Ria zum geschützten Beschäftigtenkreis.", "As an employee, Ria is within the protected group."),
        fact("p1", "Empfundene Benachteiligung", "Perceived discrimination", "Ria fühlt sich durch ihren Vorgesetzten im Zusammenhang mit der Arbeit wegen ihres Alters benachteiligt.", "Ria believes her supervisor treated her unfairly at work because of her age.")
      ],
      result: ["Ria darf sich beschweren. Die zuständige Stelle muss die Beschwerde prüfen und Ria das Ergebnis mitteilen. Einen Beweis der Benachteiligung braucht sie für die Beschwerde noch nicht.", "Ria may complain. The designated office must investigate and tell Ria the outcome. She does not need to prove discrimination before making the complaint."],
      change: {answers: {p1: "no"}, question: ["Was wäre, wenn es Ria allein um einen privaten Streit über einen Gartenzaun ginge?", "What if Ria’s only concern were a private dispute about a garden fence?"], result: ["Im geänderten Fall fehlt jeder Zusammenhang mit der Arbeit und mit einem geschützten Grund. § 13 AGG gibt dafür kein betriebliches Beschwerderecht.", "The changed facts have no connection with work or a protected ground. Section 13 AGG does not provide a workplace complaint right for that dispute."]},
      intake: {area: "arbeit", situation: ["Ich fühle mich bei der Arbeit diskriminiert und möchte mich beschweren.", "I feel discriminated against at work and want to complain."], questions: [
        ask("p1", "Fühlen Sie sich bei der Arbeit durch Vorgesetzte, Beschäftigte, den Arbeitgeber oder Dritte wegen ethnischer Herkunft oder rassistischer Zuschreibung, Geschlecht, Religion oder Weltanschauung, Behinderung, Alter oder sexueller Identität benachteiligt?", "At work, do you feel your employer, a supervisor, a coworker, or someone else treated you unfairly because of race or ethnic origin, sex, religion or belief, disability, age, or sexual identity?")
      ]}
    },
    {
      law: "KSchG", id: "4", title: "Frist für die Kündigungsschutzklage", basis: "§ 4 KSchG",
      label: ["Zehn Tage nach der Kündigung zum Arbeitsgericht", "Going to labor court ten days after notice"],
      question: ["Hat Emre die Frist für diese Kündigungsschutzklage gewahrt?", "Did Emre meet the deadline to challenge this dismissal?"],
      story: ["Emre erhält persönlich die unterschriebene schriftliche Kündigung. Eine behördliche Zustimmung ist nicht erforderlich. Zehn Kalendertage später erhebt er beim zuständigen Arbeitsgericht ordnungsgemäß Klage gegen genau diese Kündigung. Die Klage wird dem Arbeitgeber demnächst zugestellt.",
        "Emre receives the signed written notice of dismissal in person. No government approval is required. Ten calendar days later he properly files a claim challenging that specific dismissal in the competent labor court. The court serves the employer shortly afterward."],
      facts: [
        fact("p0", "Kündigung und Fristbeginn", "Notice and start of the period", "Der Zugangstag steht fest. Für Emres Kündigung gilt kein Zustimmungsvorbehalt.", "The date of receipt is established. This dismissal does not require government approval."),
        fact("p1", "Klagegegenstand", "Dismissal challenged", "Emre beantragt die Feststellung, dass sein Arbeitsverhältnis durch die konkret bezeichnete Kündigung nicht aufgelöst ist.", "Emre asks the court to determine that the identified dismissal did not end his employment."),
        fact("p2", "Drei Wochen", "Three-week deadline", "Die Klage geht nach zehn Kalendertagen ein und wird demnächst zugestellt.", "The court receives the claim ten calendar days later and serves it shortly afterward.")
      ],
      result: ["Emres Klage wahrt die Dreiwochenfrist. Ob die Kündigung wirksam war, entscheidet sich nach den Gründen und Umständen der Kündigung.", "Emre’s claim meets the three-week deadline. The validity of the dismissal depends on its grounds and circumstances."],
      change: {answers: {p2: "no"}, question: ["Was wäre, wenn die Klage erst sechs Wochen nach Zugang einginge?", "What if the court received the claim six weeks after notice?"], result: ["Dann ist die reguläre Dreiwochenfrist versäumt. Ob eine verspätete Klage nach § 5 KSchG zugelassen werden kann, braucht eine eigene Prüfung.", "The regular three-week deadline would have passed. Admission of a late claim under section 5 KSchG requires a separate assessment."]},
      intake: {area: "arbeit", situation: ["Ich will gegen meine Kündigung vorgehen. Ist meine Klage rechtzeitig?", "I want to challenge my dismissal. Was my claim filed on time?"], questions: [
        ask("p1", "Greift Ihre Klage genau diese Kündigung an oder bei einer Änderungskündigung die geänderten Arbeitsbedingungen?", "Does your claim challenge this particular dismissal or, for a dismissal with an offer of changed terms, the changes to your working conditions?")
      ]}
    },
    {
      law: "AsylG", id: "71", title: "Erneuter Antrag nach abgeschlossenem Asylverfahren", basis: "§ 71 AsylG, Art. 55 AsylVfVO",
      label: ["Neue Tatsachen nach einer endgültigen Asylentscheidung", "New facts after a final asylum decision"],
      question: ["Muss das Bundesamt Leos neuen Antrag inhaltlich prüfen?", "Must the Federal Office examine the merits of Leo’s new application?"],
      story: ["Leos früherer Schutzantrag wurde endgültig abgelehnt. Monate später lassen die Behörden im Herkunftsland erstmals wegen seiner politischen Beiträge ein Strafverfahren mit drohender schwerer Verfolgung gegen ihn einleiten. Neue, überprüfte Unterlagen machen eine Anerkennung erheblich wahrscheinlicher. Im November 2026 reicht Leo in Deutschland ordnungsgemäß einen weiteren Antrag ein. Die Vorprüfung ergibt keinen weiteren Unzulässigkeitsgrund.",
        "Leo’s earlier protection application was finally denied. Months later, the authorities in his country of origin bring charges over his political writing for the first time, placing him at risk of serious persecution. New, verified documents make recognition significantly more likely. In November 2026, Leo properly lodges another application in Germany. The preliminary examination identifies no other ground of inadmissibility."],
      facts: [
        fact("p0", "Neues Verfahren", "Applicable procedure", "Für Leos im November 2026 eingereichten Folgeantrag gilt die Asylverfahrensverordnung.", "The EU Asylum Procedure Regulation applies to Leo’s subsequent application lodged in November 2026."),
        fact("p1", "Endgültige Erstentscheidung", "Final earlier decision", "Schon bevor Leo erneut Schutz beantragt, ist sein früheres Verfahren endgültig abgeschlossen.", "The earlier proceeding was already final when Leo applied again."),
        fact("p2", "Neue Umstände", "Material new facts", "Erst das spätere Verfahren im Herkunftsland belegt eine neue persönliche Gefahr. Die geprüften Unterlagen erhöhen die Wahrscheinlichkeit einer Anerkennung erheblich.", "The later proceedings in Leo’s country of origin establish a new personal risk. The verified documents significantly increase the likelihood of recognition."),
        fact("p3", "Früheres Vorbringen und Ausnahmen", "Could these facts have been raised earlier?", "Das Ereignis lag erst nach der Erstentscheidung. Leo konnte es im früheren Verfahren nicht vorbringen.", "The event occurred only after the first decision. Leo could not have raised it in the earlier proceeding."),
        fact("p4", "Kein anderer Unzulässigkeitsgrund", "No other ground of inadmissibility", "Die Vorprüfung ergibt keinen weiteren Grund nach Art. 38 Abs. 1 der Verordnung.", "The preliminary examination identifies no other ground under Article 38(1) of the Regulation.")
      ],
      result: ["Der Folgeantrag wird auf seine Begründetheit geprüft. Ob Leo Schutz erhält, entscheidet das Bundesamt nach dieser Prüfung.", "The authority must examine the merits of the subsequent application. Whether Leo qualifies for protection is decided in that examination."],
      change: {answers: {p2: "no"}, question: ["Was wäre, wenn Leo nur die bereits geprüften Angaben wiederholte?", "What if Leo simply repeated the facts already examined?"], result: ["Ohne neue Umstände im Sinne des Art. 55 Abs. 3 ist der Folgeantrag nach Art. 55 Abs. 7 und Art. 38 Abs. 2 AsylVfVO als unzulässig abzulehnen.", "Without new elements within Article 55(3), the subsequent application must be rejected as inadmissible under Articles 55(7) and 38(2) of the Asylum Procedure Regulation."]},
      intake: {area: "migration", situation: ["Mein Asylverfahren ist abgeschlossen. Jetzt gibt es neue Informationen.", "My asylum case is over and I have new information."], questions: [
        ask("p1", "War über Ihren früheren Schutzantrag bereits endgültig entschieden, als Sie den weiteren Antrag stellten?", "Had a final decision been made on your earlier protection application when you filed the next one?")
      ]}
    },
    {
      law: "SGB XI", id: "40", title: "Pflegehilfsmittel", basis: "§ 40 Abs. 1 und 3 SGB XI",
      label: ["Ein Pflegebett für zu Hause", "A care bed for home use"],
      question: ["Kann Deniz von der Pflegekasse die Versorgung mit einem Pflegebett verlangen?", "Can Deniz ask the long-term care fund to provide a care bed?"],
      story: ["Deniz wird mit festgestelltem Pflegegrad 4 zu Hause versorgt. Für sicheres Umlagern braucht die Pflegeperson ein höhenverstellbares Pflegebett. Die beantragte einfache Ausführung genügt und ist erforderlich. Die gesetzliche Pflegeversicherung bestätigt die Versicherungszeiten. Der Anspruch ruht nicht. Krankenversicherung und andere Leistungsträger sind in diesem Fall nicht zuständig.",
        "Deniz has care grade 4 and receives care at home. The caregiver needs a height-adjustable bed to reposition Deniz safely. The basic model requested is both necessary and sufficient. The statutory long-term care fund confirms the insurance history. Benefits are not suspended. Health insurance and other providers have no duty to supply the bed in this case."],
      facts: [
        fact("p0", "Leistungsanspruch in der sozialen Pflegeversicherung", "Eligibility under statutory long-term care insurance", "Deniz hat das Hilfsmittel für die jetzige Versorgung beantragt. Die versicherungsrechtlichen Voraussetzungen sind erfüllt.", "Deniz has applied for the equipment for current care. The insurance conditions are met."),
        fact("p1", "Pflegebedürftigkeit", "Established care needs", "Der Pflegegrad steht fest. Das Bett wird für die Versorgung von Deniz benötigt.", "The care grade is established. The bed is needed to provide care for Deniz."),
        fact("p2.0", "Pflege erleichtern", "Making care easier", "Das höhenverstellbare Bett ermöglicht der Pflegeperson das sichere Umlagern.", "The adjustable height lets the caregiver reposition Deniz safely."),
        fact("p3", "Zuständigkeit und Notwendigkeit", "Necessity and responsible insurer", "Die einfache Ausführung ist nötig. Zu Hause gibt es keine Einrichtung, die sie bereitstellen muss, und kein anderer Träger ist zuständig.", "The basic model is necessary. No facility is responsible for furnishing equipment at home, and no other insurer must supply it.")
      ],
      result: ["Deniz hat Anspruch auf Versorgung mit dem erforderlichen Pflegebett. Technische Pflegehilfsmittel sollen in geeigneten Fällen vorrangig leihweise überlassen werden.", "Deniz is entitled to the necessary care bed. When appropriate, technical care aids should generally be supplied on loan."],
      change: {answers: {p3: "no"}, question: ["Was wäre, wenn die Krankenkasse das Bett als Hilfsmittel wegen Krankheit leisten müsste?", "What if health insurance had to supply the bed as a medical aid for an illness?"], result: ["Dann ist für dieses Bett die Krankenkasse zuständig. Der Anspruch gegen die Pflegekasse aus § 40 Abs. 1 greift insoweit nicht.", "Health insurance would be responsible for this bed. Section 40(1) would not provide a claim against the long-term care fund for it."]},
      intake: {area: "pflege", situation: ["Ich brauche zu Hause ein Hilfsmittel für die Pflege.", "I need equipment to help with care at home."], questions: [
        ask("p1", "Steht die Pflegebedürftigkeit fest und wird das Hilfsmittel für die Versorgung dieser Person gebraucht?", "Have care needs been established, and is the equipment needed to provide care for that person?"),
        ask("p2.0", "Erleichtert das Hilfsmittel die notwendige Pflege, etwa das Umlagern?", "Does the equipment make necessary care easier, for example by helping a caregiver reposition the person?")
      ]}
    }
  );
})();
