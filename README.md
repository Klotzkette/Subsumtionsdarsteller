# Subsumtionsdarsteller

**[Offline-ZIP für Mac und Windows herunterladen](https://klotzkette.github.io/Subsumtionsdarsteller/download/Subsumtionsdarsteller-Offline.zip)**

1. ZIP entpacken. Auf dem **Mac** die ZIP-Datei im Finder doppelklicken. Auf **Windows** im Explorer mit der rechten Maustaste auf die ZIP-Datei klicken und **Alle extrahieren…** wählen.
2. Im entpackten Ordner **Subsumtionsdarsteller** die Datei **Start.html** doppelklicken. Die gesamte Anwendung öffnet sich im Browser und funktioniert ohne Internetverbindung.

> **Experiment, keine Rechtsberatung.** Der Subsumtionsdarsteller ist der Versuch, die Normalfallmethode von Fritjof Haft mit KI-gestützter Programmierung umzusetzen, um zu sehen, wie weit das trägt. Die Frage ist, inwieweit sich Recht formal als Prüfbaum darstellen lässt. Vollständig gelingt das nicht; beim Normalfall gelingt es ein Stück weit, was immer im Einzelnen der Normalfall ist. Alle sind eingeladen, sich das anzusehen. Die Anwendung ist nicht dafür gedacht, eigene Fälle zu lösen. Benutzung auf eigene Gefahr. [Lizenz und Haftung](#lizenz-und-haftung)

Die Startseite fragt **„Ist das rechtliche Problem bekannt?“** bzw. **„What's your legal problem?“**. Wer das Thema kennt, wählt es direkt aus. Wer Unterstützung braucht, klickt auf **„Noch nicht. Bitte Fragen stellen.“** und wählt unter **„Worum geht es?“** das eigene Anliegen, etwa „Miete und Wohnung“. Der Weg führt zu einer Prüfung mit geschlossenen Fragen. Sind die entscheidenden Fakten bekannt, kann der Prüfbaum das Ergebnis für den Normalfall zeigen. Die Auswertung läuft ohne KI im Browser. [Anwendung öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/) · [In Fragen zum Einstieg](https://klotzkette.github.io/Subsumtionsdarsteller/#wegweiser)

## Den eigenen Fall mit einer Alltagssituation beginnen

Im Einstieg **„Meinen Fall anhand einer Alltagssituation prüfen“** stehen 71 Situationen in 13 Lebensbereichen zur Auswahl. Dazu gehören eine unbekannte Abbuchung, eine mangelhafte Ware, Einsicht in die Unterlagen der Wohnungseigentümergemeinschaft, ein Strafbefehl, eine fehlende Behördenentscheidung oder ein Antrag auf Pflegegeld. Wählen Sie aus, was passiert ist, und klicken Sie an, was Sie schon wissen. Die Eingangsfragen sind mit einzelnen Merkmalen der anschließenden Prüfung verbunden. Dort können Sie Ihre Antworten ändern. Der Pfeil zeigt, welche Angabe als Nächstes gebraucht wird. Die Relation ist schon bei den Eingangsfragen erreichbar. [Alltagssituation wählen](https://klotzkette.github.io/Subsumtionsdarsteller/#intake)

`node scripts/fallbeispiele-test.mjs` prüft für jede Situation die Zieladresse, die Zuordnung der Einstiegsfragen zum Prüfbaum und die Ergebnisse von Normalfall und Abwandlung. Der Browsertest lässt sich mit `python3 scripts/alltagsintake-browser-test.py file:///absoluter/Pfad/Start.html --mobile "iPhone 16"` auch gegen die entpackte Offline-Datei ausführen.

## Entscheidungsbaum und Sprache

Unter **„Einen gelösten Normalfall ansehen“** lassen sich 71 Beispiele auf Deutsch und Englisch durchspielen. Beim Fahrradkauf über 120 Euro gehört Leas Preisangebot zum Merkmal „Angebot“ und Toms Zustimmung zur „Annahme“. Bietet Tom stattdessen nur 100 Euro und lehnt Lea ab, kommt kein Kaufvertrag über 120 Euro zustande. Jeder Beispielfall zeigt eine solche Abwandlung. Die Schaltfläche **„Mit eigenen Angaben prüfen“** öffnet die zugehörige Prüfung mit dem Stand des eigenen Falls. [Beispiele öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/#beispiele)

Stehen in einem eigenen Fall mehrere Tatsachen fest, können Sie die zusammen angezeigten Angaben bei Kaufpreis, Herausgabe, Bereicherung, AGB-Kontrolle, Zahlungserstattung und Sachbeschädigung mit einem Klick bestätigen. So können bei der Herausgabe Eigentum und Besitz schon geklärt sein, während das Recht zum Besitz noch zu prüfen ist. Bei widersprechenden Angaben bleibt die Einzelprüfung maßgeblich.

Der grafische Prüfweg ist direkt bei den Fragen sichtbar. Ein Pfeil führt zu der nächsten Angabe, von der das Ergebnis noch abhängt. Bei der Sachbeschädigung genügt für die Tathandlung beispielsweise schon die Beschädigung der Sache. Ist sie bejaht, kann die Frage nach der alternativen Zerstörung offenbleiben. Der Pfeil führt zum nächsten entscheidenden Punkt. [Sachbeschädigung prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:303)

Im Modus **Schritt für Schritt** erscheint jeweils eine Frage, auch bei verschachtelten Voraussetzungen. Über **Frage wählen** können Sie zu einer anderen Stelle springen. **Alle Fragen** zeigt die Gesamtansicht. Eine unbeantwortete Frage und die bewusst gewählte Antwort **Unbekannt** bleiben unterscheidbar. Fallauswahl, Beteiligte und Kostenoptionen finden Sie unter **Werkzeuge zum Fall**.

Unter **„Was folgt aus Ihren Angaben?“** erscheinen weitere Prüfungen, sobald die dafür hinterlegte Antwort, Fallvariante oder das Ergebnis vorliegt. Beispielsweise führt eine festgestellte Beschädigung von § 303 StGB zur gesonderten Schadensersatzprüfung nach § 823 Abs. 1 BGB. Dieselben Verzweigungen sind im Entscheidungsbaum und in der Relation erreichbar. **„Andere Norm anknüpfen“** öffnet die Auswahl aus allen eingebundenen Gesetzen. Der Rückweg führt zur Ausgangsprüfung mit ihren bisherigen Antworten. [Sachbeschädigung öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:303)

**Entscheidungsbaum** öffnet die grafische Ansicht der aktuellen Prüfung. Zweige lassen sich zum Lesen aufklappen. Eine Antwort mit **Ja**, **Nein**, **Unbekannt** oder **Streitig** oder die ausdrückliche Auswahl einer Fallvariante übernimmt die Entscheidung in den Fall. Im Wegweiser führt ein Klick zum nächsten Ast. Der Baum ist auch aus der Relation, der BGB-Detailansicht und den Kostenrechnern erreichbar.

**DE / 🇺🇸 EN** neben dem Logo wechselt zwischen Deutsch und amerikanischem Englisch. Der Schalter ist auch im geöffneten Baum und in der Relation erreichbar. Antworten, Fallvarianten und die aktuelle Position bleiben beim Umschalten erhalten. Englischsprachige Gesetzesausgaben behalten die Terminologie ihrer Quelle. [Open in American English](https://klotzkette.github.io/Subsumtionsdarsteller/?lang=en-US)

Für die KI-Verordnung und die europäischen Asylrechtsakte sind die englischen Artikel und Anhänge offline eingebunden. Häufige deutsche Vorschriften haben eine eigene, gekennzeichnete Arbeitsübersetzung. Weitere Normen verweisen auf eine englische Ausgabe mit ihrem jeweiligen Rechtsstand. Bei 300 von 1.287 modellierten Fachpfaden sind Fragen, Verzweigungen und Ergebnissätze durchgehend englisch hinterlegt. In den übrigen Pfaden bleiben einzelne Fachtexte auf Deutsch lesbar. Die Abdeckung lässt sich mit `node scripts/sprachstand.mjs` nachzählen. [Übersetzungsquellen und Abdeckung](data/README.md)

## In Fragen zum Einstieg

Der Frage-Antwort-Einstieg ist rein regelbasiert und geschlossen: Es gibt keine Freitextfelder, und jeder Weg endet bei einer Prüfung. Die letzte Antwort jeder Frage lautet „Nichts davon passt“ und öffnet den Themenkatalog des Rechtsgebiets oder die Auswahl nach Gesetz und Vorschrift. Auf diesem Weg ist jede der 14.847 eingebundenen Vorschriften erreichbar. Die bisherigen Antworten stehen als „Ihr Weg“ über der Frage und lassen sich einzeln ändern. Der Weg steht in der Adresse, sodass Browser-Zurück, Neuladen und Direktlinks denselben Stand zeigen.

| Anliegen in Alltagssprache | Prüfung am Ende des Wegs |
| --- | --- |
| Ich will meine Mietkaution zurück | [Mietkaution nach Mietende zurückverlangen](https://klotzkette.github.io/Subsumtionsdarsteller/#551) · Sicherungsabrede i. V. m. § 551 BGB |
| Die gekaufte Sache hat einen Mangel | [Nacherfüllung beim Kauf](https://klotzkette.github.io/Subsumtionsdarsteller/#439) · §§ 437 Nr. 1, 439 Abs. 1 BGB, mit Fristenhilfe zu § 438 und § 477 BGB |
| Ich leite Geld für andere weiter | [Finanztransfergeschäft](https://klotzkette.github.io/Subsumtionsdarsteller/#ZAG:1) · § 1 Abs. 1 Satz 2 Nr. 6, § 10 ZAG |
| Welche Konformitätsbewertung braucht mein KI-System? | [Konformitätsbewertung](https://klotzkette.github.io/Subsumtionsdarsteller/#KI-VO:43) · Art. 43 KI-VO |
| Das Unternehmen will sich selbst sanieren | [Eigenverwaltung](https://klotzkette.github.io/Subsumtionsdarsteller/#InsO:270a) · §§ 270a, 270b, 270f InsO |
| Vollstreckungen der Gläubiger stoppen | [Stabilisierungsanordnung](https://klotzkette.github.io/Subsumtionsdarsteller/#StaRUG:51) · §§ 49 bis 51, 53 StaRUG |
| Raub mit Waffe | [Schwerer Raub](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:250) · § 249 Abs. 1, § 250 StGB |
| Das Opfer ist an der Körperverletzung gestorben | [Körperverletzung mit Todesfolge](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:227) · § 227 StGB |

Wo eine Frist den Fall prägt, fragt die Ergebnisseite nach einem Datum und rechnet nach §§ 187 Abs. 1, 188 Abs. 2 und 3 BGB: Verjährung und Beweislastumkehr beim Kauf, Ersatzansprüche des Vermieters nach § 548 BGB, Zustimmungs- und Klagefrist bei der Mieterhöhung, Abrechnungsfrist für Betriebskosten, Höchstfristen für den Insolvenzantrag, Anfechtungsfristen, Widerrufsfrist, Klagefrist nach § 4 KSchG und Fristen der Beschlussanfechtung nach § 45 WEG. Die Angabe ist freiwillig. Jede Zeile nennt die Norm und sagt, was die Rechnung nicht berücksichtigt, etwa Hemmung und Neubeginn.

**Normalfälle aufblättern** führt von der Anspruchsgrundlage, Strafnorm oder öffentlich-rechtlichen Frage direkt in den Prüfbaum. **Normalfall auf einen Blick** zeigt die Prüffrage, die Merkmale und die Rechtsfolge des gewählten Pfads. Die Verbindungen machen sichtbar, welche Voraussetzungen gemeinsam vorliegen müssen und wo eine Alternative genügt. Über ein Merkmal gelangen Sie zur passenden Eingabe. Unter **„Wie ergibt sich das Ergebnis?“** lässt sich nachlesen, welche eigenen Antworten das Ergebnis tragen oder welche Angabe fehlt. Bei erschlossenen Rechtsprechungsmerkmalen sind Gericht, Datum, Aktenzeichen und Fundstelle aufklappbar. [Normalfälle öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/#normalfaelle)

| Normalfall | Welche Entscheidung steht an? |
| --- | --- |
| [Dreiecksbereicherung](https://klotzkette.github.io/Subsumtionsdarsteller/#dreiecksbereicherung) | Wer hat in welchem Verhältnis geleistet? Deckungs- und Valutaverhältnis, fehlende Autorisierung und unmittelbarer Rückgriff haben eigene Prüfpfade. |
| [Ehegattenbürgschaft](https://klotzkette.github.io/Subsumtionsdarsteller/#ehegattenbuergschaft) | Welche Belastung war bei Vertragsschluss absehbar? Welche Bedeutung haben persönliche Nähe, Eigeninteresse und das Verhalten des Gläubigers? |
| [Kreditsicherheiten](https://klotzkette.github.io/Subsumtionsdarsteller/#kreditsicherheiten) | Wie hängt die Sicherheit von der gesicherten Forderung ab? Bei einer Sicherungsgrundschuld ist auch die Sicherungsabrede zu prüfen. |
| [Tankbetrug](https://klotzkette.github.io/Subsumtionsdarsteller/#tankbetrug) | Hat das Personal den Vorgang wahrgenommen? Die Antwort führt zur Prüfung des vollendeten Betrugs oder des Versuchs. |
| [Drittanfechtung](https://klotzkette.github.io/Subsumtionsdarsteller/#drittanfechtung) | Welche Vorschrift könnte ein eigenes Recht des Klägers schützen? |
| [Bankerlaubnis](https://klotzkette.github.io/Subsumtionsdarsteller/#einlagengeschaeft) | Wann ist die Entgegennahme rückzahlbarer Gelder ein erlaubnispflichtiges Einlagengeschäft? |
| [Kündigung wegen Zahlungsverzugs](https://klotzkette.github.io/Subsumtionsdarsteller/#543) | Erreicht der Rückstand die Schwellen des § 543 Abs. 2 Satz 1 Nr. 3 BGB, und heilt eine Schonfristzahlung die fristlose Kündigung? |
| [Eigenbedarfskündigung](https://klotzkette.github.io/Subsumtionsdarsteller/#573) | Für wen wird die Wohnung benötigt, stehen die Gründe im Kündigungsschreiben, gilt eine Sperrfrist, und überwiegt eine Härte des Mieters? |
| [Mieterhöhung](https://klotzkette.github.io/Subsumtionsdarsteller/#558) · [Betriebskosten](https://klotzkette.github.io/Subsumtionsdarsteller/#556) · [Mietpreisbremse](https://klotzkette.github.io/Subsumtionsdarsteller/#556g) | Wartefristen, Begründung und Kappungsgrenze; Abrechnungs- und Einwendungsfrist; Rüge und Zeitraum der Rückforderung. |

Der **Schutzgesetzprüfer** verbindet § 823 Abs. 2 BGB mit der ausgewählten Vorschrift. Jede Fallgruppe erläutert, wen die Norm in welcher Situation schützt und wo das Gericht eine Grenze gezogen oder eine Frage offengelassen hat. Die Auswahl eines Urteils lässt sämtliche tatsächlichen Voraussetzungen offen. Die freie Schutzzweckprüfung führt für jede Vorschrift des lokalen Katalogs durch Normzweck, Haftungssystem und persönlichen sowie sachlichen Schutzbereich. Die dort eingegebene rechtliche Einordnung stammt vom Nutzer. [Schutzgesetzprüfer](https://klotzkette.github.io/Subsumtionsdarsteller/#schutzgesetze) · [Schutzzweck selbst prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#schutzzweck)

| Womit möchten Sie beginnen? | Was der Prüfbaum klärt |
| --- | --- |
| [Anspruchsgrundlage im BGB auswählen](https://klotzkette.github.io/Subsumtionsdarsteller/#anspruch) | Wer kann von wem was verlangen? Wählen Sie etwa Kaufpreiszahlung, Rückzahlung eines Entgelts aus einer unwirksamen AGB-Klausel oder Erstattung einer nicht autorisierten Zahlung. Zu jedem Eintrag stehen die Anspruchsnorm und gegebenenfalls die ergänzenden Vorschriften. |
| [Wohnungseigentum prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#weg) | Öffnen Sie etwa Einsicht in Verwaltungsunterlagen, die Gestattung einer Ladestation oder eine Beschlussklage. |
| [Benachteiligung prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#agg) | Wählen Sie zwischen einer Benachteiligung im Arbeitsleben und im Zivilrechtsverkehr. Entschädigung und Ersatz eines Vermögensschadens haben eigene Prüfpfade. |
| [Diebstahl mit möglichem Einbruch prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#einbruch) | Der Baum beginnt mit § 242 StGB. Nach den bestätigten Tatsachen führt er zum Grundtatbestand, zu einem Regelbeispiel nach § 243 StGB oder zu einer Qualifikation nach § 244 StGB. Bei einer Wohnung fragt er auch, ob sie dauerhaft privat genutzt wurde. |
| [Rückgewähr nach Vorsatzanfechtung prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#vorsatzanfechtung) | Das Begehren ist die Rückgewähr zur Insolvenzmasse nach § 143 Abs. 1 InsO. Der Baum verbindet die Gläubigerbenachteiligung nach § 129 InsO mit dem einschlägigen Tatbestand des § 133 InsO und fragt nach Empfänger und Umfang der Rückgewähr. |

## Vier Prüfbereiche

| Bereich | Enthaltene Gesetze | Einstieg |
| --- | --- | --- |
| Zivil- und Wirtschaftsrecht | BGB, WEG, AGG, HGB, GmbHG, AktG, InsO, StaRUG, ZPO, UWG, GWB, GVG, RVG, GKG, FamGKG, GNotKG, JVEG, GvKostG, ArbGG, KSchG, FamFG, PatG, PatKostG, WBVG, PflegeZG, FPfZG | [Kaufpreis](https://klotzkette.github.io/Subsumtionsdarsteller/#433) · [Unterlassung nach UWG](https://klotzkette.github.io/Subsumtionsdarsteller/#UWG:8) · [Kartellschadensersatz](https://klotzkette.github.io/Subsumtionsdarsteller/#GWB:33a) |
| Strafrecht und Strafprozess | StGB, StPO, OWiG, StVollzG | [Betrug](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:263) · [Anfangsverdacht](https://klotzkette.github.io/Subsumtionsdarsteller/#StPO:152) |
| Öffentliches Recht einschließlich Migration, Sozialrecht und Finanzaufsicht | GG, VwVfG, VwGO, KWG, ZAG, WpIG, AO, FGO, SGG, BVerfGG, UVgO, AufenthG, AufenthV, AsylG, AsylbLG, FreizügG/EU, StAG, AZRG, BeschV, IntV, KI-Verordnung, EU-Asyl- und Migrationspakt, SGB I, V, VI, IX, X, XI und XII, PflBG | [Bankerlaubnis](https://klotzkette.github.io/Subsumtionsdarsteller/#KWG:32) · [Zahlungsdiensteerlaubnis](https://klotzkette.github.io/Subsumtionsdarsteller/#ZAG:10) · [Verwaltungsgerichtlicher Eilrechtsschutz](https://klotzkette.github.io/Subsumtionsdarsteller/#VwGO:80) |
| Geldwäscheprävention | GwG | [Verpflichtete](https://klotzkette.github.io/Subsumtionsdarsteller/#GwG:2) · [Allgemeine Sorgfaltspflichten](https://klotzkette.github.io/Subsumtionsdarsteller/#GwG:10) · [Meldepflicht](https://klotzkette.github.io/Subsumtionsdarsteller/#GwG:43) · [Strafrechtliche Prüfung der Geldwäsche](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:261) |

## Wohnungseigentum und Gleichbehandlung

Über den Sachverhaltseinstieg können Sie eine fehlerhafte Einladung zur Eigentümerversammlung, verweigerte Einsicht in Rechnungen oder den Einbau einer Ladestation wählen. Für eine Anfechtungsklage nach § 44 Abs. 1 WEG hat der Eigentümer ab Beschlussfassung grundsätzlich einen Monat Zeit. Die Begründung muss innerhalb von zwei Monaten ab Beschlussfassung vorliegen (§ 45 WEG). Die Beschlussklage richtet sich gegen die Gemeinschaft der Wohnungseigentümer und gehört vor das Amtsgericht am Ort des Grundstücks. [Sachverhalt wählen](https://klotzkette.github.io/Subsumtionsdarsteller/#sachverhalt) · [WEG-Auswahl](https://klotzkette.github.io/Subsumtionsdarsteller/#weg)

Bei der Absage eines privaten Arbeitgebers führt die Auswahl zu § 15 AGG und zum Arbeitsgericht. Für die schriftliche Geltendmachung gelten grundsätzlich zwei Monate ab Zugang der Ablehnung. Erfährt die Person erst später von den Tatsachen, die auf eine Benachteiligung schließen lassen, berücksichtigt der Prüfpfad diesen späteren Fristbeginn. Für die Entschädigungsklage läuft ab schriftlicher Geltendmachung eine eigene Dreimonatsfrist (§ 61b Abs. 1 ArbGG). Bei der verweigerten Mitgliedschaft im Fitnessstudio oder einer abgesagten Hotelbuchung stehen Ansprüche nach §§ 19–21 AGG und der Zivilrechtsweg zur Wahl. [AGG-Auswahl](https://klotzkette.github.io/Subsumtionsdarsteller/#agg) · [§ 61b ArbGG](https://klotzkette.github.io/Subsumtionsdarsteller/#ArbGG:61b)

Die Auswahllisten erschließen alle 52 WEG- und 42 AGG-Vorschriften. Für typische Fälle gibt es 19 WEG-Prüfpfade und zwölf zum AGG einschließlich der Klagefrist aus § 61b ArbGG. Weitere Vorschriften lassen sich direkt am Wortlaut prüfen. Beide amtlichen XML-Fassungen tragen das Erstellungsdatum 6. Mai 2026. [WEG-Register](katalog/gesetz-weg.md) · [AGG-Register](katalog/gesetz-agg.md) · [Amtliches WEG](https://www.gesetze-im-internet.de/woeigg/) · [Amtliches AGG](https://www.gesetze-im-internet.de/agg/)

## KI-Verordnung und europäisches Asylsystem

Bei der KI-Verordnung führt Art. 6 von der Zweckbestimmung zur Hochrisiko-Einstufung. Art. 113 klärt anschließend den Geltungsbeginn in der Fassung der Digital-Omnibus-Verordnung (EU) 2026/1744. Für Hochrisiko-Anwendungen nach Anhang III, etwa die Auswahl von Bewerbern, gilt der **2. Dezember 2027**. Für die von Art. 6 Abs. 1 und Anhang I erfassten Produkte und Sicherheitsbauteile mit vorgeschriebener Drittprüfung gilt der **2. August 2028**. Diese Staffelung betrifft Kapitel III Abschnitte 1 bis 3 mit Ausnahme von Art. 6 Abs. 5. Ein eigener Prüfpfad behandelt bestehende Systeme nach Art. 111. [AI Act prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#ai-act) · [Digital-Omnibus im Amtsblatt](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu)

Beim Gemeinsamen Europäischen Asylsystem (GEAS) hängt der Übergang vom konkreten Verfahrensschritt ab. Für das Zuerkennungsverfahren zählt, ob der Antrag vor oder ab dem **12. Juni 2026** eingereicht wurde. Beim Entzug zählt der Beginn der Überprüfung. Für die Zuständigkeit des Mitgliedstaats fragt der Prüfer nach dem Registrierungstag und unterscheidet den Stichtag selbst. Alle zehn Rechtsakte des EU-Pakts sind im Normkatalog zugänglich. Die Fallauswahl führt etwa zur Überprüfung an der Außengrenze, zu Eurodac oder zur Zuständigkeit bei Familienangehörigen. Der Schutzanspruch bleibt eine eigene Prüfung. [GEAS prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#geas) · [Art. 79 Asylverfahrensverordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1348-20260227#art_79) · [Art. 84 Asyl- und Migrationsmanagement-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1351-20240522#art_84)

## Migrationsrecht und Pflegerecht

**Im Migrationsrecht** führt die Fallauswahl unter anderem zu Visum und Einreise, Familiennachzug, Aufenthalten für Ausbildung und Erwerbstätigkeit, Freizügigkeit, Einbürgerung, Schutzverfahren und Aufenthaltsbeendigung. Bei einem Asylbescheid lässt sich zuerst das zeitlich anwendbare Recht klären. Anschließend können Schutzgrund, Zuständigkeit, Rechtsbehelf und gerichtlicher Eilrechtsschutz getrennt geprüft werden. Leistungen nach dem AsylbLG führen zum Sozialrechtsweg. [Migration beginnen](https://klotzkette.github.io/Subsumtionsdarsteller/#migration) · [Übergangsrecht beim Asylantrag](https://klotzkette.github.io/Subsumtionsdarsteller/#AsylG:87e)

**Im Pflegerecht** beginnt die Prüfung beispielsweise mit einem Pflegeantrag, einem Gutachten, einem streitigen Pflegegrad oder einer Versorgungslücke. Hinzu kommen Hilfe zur Pflege, häusliche Krankenpflege, die Freistellung pflegender Angehöriger, private Pflegepflichtversicherung und Heimvertrag. Bei § 15 SGB XI und Anlage 2 berechnet eine gesonderte Rechenhilfe den Pflegegrad aus den dokumentierten Gutachtenwerten. In die Summe geht der höhere Wert aus Modul 2 und 3 ein. Für Kinder bis 18 Monate gibt es eine eigene Einstufung. [Pflegefall beginnen](https://klotzkette.github.io/Subsumtionsdarsteller/#pflege) · [Pflegegrad prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#SGB%20XI:15)

**An der Schnittstelle** kann eine Pflegefachkraft mit ausländischem Abschluss die Anerkennung der Qualifikation, die Erlaubnis zum Führen der Berufsbezeichnung und den erforderlichen Aufenthaltstitel im selben Fall aufrufen. Jede dieser Prüfungen hat eigene Voraussetzungen. [Berufsqualifikation prüfen](https://klotzkette.github.io/Subsumtionsdarsteller/#PflBG:40) · [Aufenthalt als Fachkraft](https://klotzkette.github.io/Subsumtionsdarsteller/#AufenthG:18a)

## Einen Fall prüfen

1. Wer bereits eine Anspruchsgrundlage kennt, wählt sie direkt. Wer nur das Geschehen kennt, folgt **Ich kenne den Sachverhalt**. Beispielsweise lassen sich bei einer abgelehnten Erwerbsminderungsrente der Rentenanspruch, die Klageart und die Gerichtsgebühren im selben Fall prüfen. Zwischen **Rechtsprüfung**, **Gerichtskosten** und **Beides** lässt sich später wechseln. [Fall beginnen](https://klotzkette.github.io/Subsumtionsdarsteller/#start)
2. **Durchklicken** zeigt jeweils einen Hauptprüfpunkt mit seinen Untermerkmalen. Bei einer Fallweiche den passenden Zweig wählen. Mit **Zurück** und **Weiter** lässt sich auch ein offener Punkt überspringen und später bearbeiten. **Auswahlmenüs** zeigt die Prüfpunkte gemeinsam mit Dropdowns. Beide Ansichten verwenden denselben Fallstand.
3. Ein Merkmal mit **Ja**, **Nein** oder **Unbekannt** bewerten. Über **Streitstatus anzeigen** kommt bei Bedarf **Streitig** hinzu. Für die materielle Prüfung genügt die Auswahl der Tatsachen. „Merkmal erklären“ zeigt die Hilfsfrage und, soweit hinterlegt, eine Definition. In der Schrittansicht öffnet ein Klick auf „Unbekannt“ die Hilfe. Mit einer lokal verfügbaren deutschen Stimme kann der Browser die Erklärung vorlesen.
4. Normverweise öffnen Unterprüfungen. Der Rückweg führt zum Ausgangsmerkmal. Wo die Anspruchsprüfung Gegenrechte vorsieht, lassen sich Einwendungen oder Einreden und deren Voraussetzungen anklicken.
5. Prüfpfade mit ihrer jeweiligen Funktion zur Prüfkette hinzufügen. Jede Prüfung behält ihr eigenes Ergebnis. Weitere Fälle und ein Fallwechsel sind ohne Namenseingabe möglich. Im Strafrechtsbereich lassen sich Tatbestand und Verfahrensfrage im selben Fall aufrufen.

## Einen Fall als Relation anzeigen

Eine Relation ordnet einen Fall aus Sicht des Gerichts. Bei einer Zivilklage fragt sie, ob die Tatsachen der klagenden Seite den Anspruch tragen, was die Gegenseite erwidert und welche bestrittenen Tatsachen für die Entscheidung geklärt werden müssen. Die Klickprüfung kann den Anspruch unter den ausgewählten Annahmen schon bejahen, während in der Relation die Antwort der Gegenseite noch offen ist.

**Als Relation anzeigen** öffnet dieselbe Prüfung als Stationsansicht oder Merkmalsbaum. Der Einstieg funktioniert auch ohne vorausgewählte Norm. In der Relation kann man zwischen dem aktuellen Prüfpfad, seinen übergeordneten Prüfungen und den im Fall vorgemerkten Rechtsfragen wechseln. [Fall als Relation beginnen](https://klotzkette.github.io/Subsumtionsdarsteller/#relation)

Bei einer Kaufpreisklage prüft die Klägerstation, ob der eigene Tatsachenvortrag den Anspruch aus § 433 Abs. 2 BGB trägt. In der Beklagtenstation kann der Käufer den Vertragsschluss bestreiten oder Erfüllung einwenden. Eine Replik erfasst die Antwort auf das Gegenrecht. Ein Sachbericht ordnet den Vortrag und die Anträge. In der Prozessstation wird die Zulässigkeit gesondert entschieden, bevor das Votum zum Antrag ausgewiesen wird. Die Beweisstation zeigt, welche streitige Tatsache den Ausgang noch ändern kann. Ein zugestandener Vertragsschluss, eine streitige Zahlung und eine festgestellte Zahlung haben jeweils eine andere Wirkung. Eine Feststellung, die Beweislast bei Unaufklärbarkeit und der Umfang des Gegenrechts werden einzeln ausgewählt. [Kaufpreis als Relation](https://klotzkette.github.io/Subsumtionsdarsteller/#BGB:433?relation=1)

Der Verfahrensrahmen bestimmt die Stationen. Bei einer Strafanzeige geht es zunächst um tatsächliche Anhaltspunkte für einen Anfangsverdacht. Für die Anklageprognose und die Hauptverhandlung stehen eigene Maßstäbe bereit. Bei Verwaltungs-, Finanz- und Sozialgerichten führt die Relation durch die Sachaufklärung. Eine fachgesetzliche Vorprüfung, ein Eilantrag und eine Kostenrechnung haben eigene Ansichten. Wer den Verfahrensstand kennt, kann den vorgeschlagenen Rahmen im Fall ändern. [Anfangsverdacht](https://klotzkette.github.io/Subsumtionsdarsteller/#StPO:152?relation=1) · [Verwaltungsgerichtlicher Eilrechtsschutz](https://klotzkette.github.io/Subsumtionsdarsteller/#VwGO:80?relation=1)

In der Klappansicht zeigt jede UND- oder ODER-Gruppe auch im geschlossenen Zustand ihren Bearbeitungsstand. Ein Wechsel der Rechtsauffassung lässt die Angaben des früheren Zweigs gespeichert. Die Druckansicht enthält die Stationen und Merkmale des gewählten Prüfpfads. Der Rechtsstand und die fachliche Tiefe ergeben sich aus dem jeweiligen Schema und seinen Quellen.

## Was der Prüfstand auswertet

**Unbekannt** lässt die Tatsache offen. Fehlt eine entscheidungserhebliche Angabe, erscheint „Ergebnis liegt noch nicht vor.“ Bei kumulativen Voraussetzungen genügt ein verneintes notwendiges Merkmal für ein negatives Zwischenergebnis. In einer Alternativgruppe genügt ein erfüllter Zweig. Deshalb kann eine noch ungeklärte Frage in einem anderen Zweig für das Ergebnis unerheblich werden.

Der zuschaltbare Status **Streitig** kennzeichnet einen bestrittenen tatsächlichen Punkt. Hängt das Ergebnis von seiner Klärung ab, weist der Prüfstand den Streit aus. Für einen juristischen Meinungsstreit gibt es bei ausgewählten Normen eigene Prüfpfade. Dort bestimmt die gewählte Rechtsauffassung, welche Voraussetzungen oder Rechtsfolgen gelten. „Offenlassen“ hält die Auswahl offen. Beispiele sind das fehlende Erklärungsbewusstsein beim Angebot und die Abgrenzung von bedingtem Vorsatz und bewusster Fahrlässigkeit. Unter „Prüfungsgegenstand“ die jeweilige **Streitfrage** auswählen. [§ 145 BGB](https://klotzkette.github.io/Subsumtionsdarsteller/#145) · [§ 15 StGB](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:15)

## Gebühren und Prozesskosten

Der Gerichtskostenrechner ermittelt für den ausgewählten Tatbestand die gesetzliche Gerichtsgebühr. Er fragt je nach Verfahren unter anderem nach Beteiligtenstellung, Rechtszug, Erledigung, Streitwert, festgesetzter Sanktion oder dem Inhalt einer Kostenentscheidung. Bei einer Wertgebühr zeigt er den Rechenweg. Eine fehlende Angabe bleibt offen. Bei einer besonderen Kostenentscheidung oder einem nicht erfassten Tatbestand zeigt er die erforderliche Einzelprüfung und die Rechtsquelle. [Gerichtskostenrechner öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht)

| Verfahren | Direkteinstieg |
| --- | --- |
| Zivilsachen, Familiensachen, Nachlass | [Zivilgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-zivil) · [Familiengericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-familie) · [Nachlassgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-nachlass) |
| Strafsachen, Bußgeld und Strafvollzug | [Strafverfahren](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-straf) · [Bußgeldverfahren](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-owi) · [Strafvollzug](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-vollzug) |
| Arbeits-, Verwaltungs-, Finanz- und Sozialgerichtsbarkeit | [Arbeitsgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-arb) · [Verwaltungsgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-vg) · [Finanzgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-fg) · [Sozialgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-sg) |
| Verfassungsbeschwerde, Vergaberechtsschutz und Patentbeschwerde | [Bundesverfassungsgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-bverfg) · [Vergaberechtsschutz](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-vergabe) · [Bundespatentgericht](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html#gericht-patent) |

Die UVgO regelt die Unterschwellenvergabe. Für diese Fälle fragt die Maske nach dem tatsächlichen Rechtsschutzweg. Eine vergaberechtliche Beschwerde vor dem Oberlandesgericht hat einen eigenen Gebührenpfad. Verwaltungsgerichtliche Verfahren folgen der VwGO. Die Gebührenmodule sind auf die hinterlegten Normalfälle und Tarife ausgerichtet. Zusammen mit Anwaltskosten, Kostenquoten und historischen Tarifständen lassen sich gewöhnliche Zivilprozesse gesondert berechnen. [UVgO](https://klotzkette.github.io/Subsumtionsdarsteller/#UVgO:1) · [VwGO](https://klotzkette.github.io/Subsumtionsdarsteller/#VwGO:40) · [Prozesskosten mit Anwälten](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html)

Das RVG-Vergütungsverzeichnis und die Kostenverzeichnisse können nach Teil und Gebührennummer aufgeschlagen werden. Die Auswahl springt zur Tabellenzeile mit Gebührentatbestand, Satz und anschließenden Anmerkungen. [VV RVG](https://klotzkette.github.io/Subsumtionsdarsteller/#RVG:Anlage%201) · [Kostenverzeichnis GKG](https://klotzkette.github.io/Subsumtionsdarsteller/#GKG:Anlage%201)

Der Prozesskostenrechner erfasst die außergerichtliche Vertretung und den gewöhnlichen Zivilprozess vor AG/LG mit Berufung und Revision. Je Abschnitt lassen sich Wert, Gebühren, Ermäßigung, Einigung und zusätzliche Kosten ändern. Die Auswertung weist Anwaltskosten beider Seiten, Gerichtskosten, Umsatzsteuer und die eigene wirtschaftliche Belastung nach Kostenquote aus. Weitere Optionen betreffen Teilanrechnung, Stundenhonorare, mehrere Auftraggeber oder Gegneranwälte, Zeugen, Sachverständige und den Vergleich mit der PKH-Tabellenvergütung. Das Rechenblatt lässt sich drucken und über den Druckdialog als PDF sichern. [Prozesskosten berechnen](https://klotzkette.github.io/Subsumtionsdarsteller/kosten.html)

Für eine Zahlungsklage zeigt die Teilerfolgsrechnung je gewählter Instanz den verbleibenden Erlös bei 0 bis 100 Prozent Obsiegen und die rechnerische Kostendeckung. Der Vergleich berücksichtigt die Zahlung, die Einigungsgebühr und die vereinbarte Kostenregelung. Bei 5.000 Euro Streitwert im Tarif ab Juni 2025, je einem Anwalt, streitigem Urteil und Termin betragen die Gesamtkosten erster Instanz 2.668,38 Euro einschließlich Umsatzsteuer. Die entsprechende Kostendeckung liegt bei rund 34,80 Prozent. Die Funktionsvorbilder sind der DAV-Prozesskostenrechner bei juris und der FORIS-Prozesskostenrechner. [DAV/juris](https://www.juris.de/jportal/nav/services/prozesskostenrechner/index.jsp) · [FORIS](https://www.foris.com/prozesskostenrechner/)

Die Tarife beginnen im Juli 2004, August 2013, Januar 2021 und Juni 2025. Für die zeitliche Zuordnung sind der Auftrag oder die Beiordnung beim Anwalt und die Anhängigkeit bzw. Rechtsmitteleinlegung beim Gericht entscheidend. Steuersatz und Kostenquote können entsprechend dem Fall gewählt werden. Für notarielle Tätigkeiten stehen eigene Prüfpfade und amtliche Tabellen im Normkatalog zur Verfügung. [§ 60 RVG](https://www.gesetze-im-internet.de/rvg/__60.html) · [§ 71 GKG](https://www.gesetze-im-internet.de/gkg_2004/__71.html)

## Gesetzesbestand und Quellen

Die Anwendung enthält alle fünf Bücher des BGB mit 2.484 Vorschriften sowie 12.363 Vorschriften, Artikel und Anlagen aus 79 weiteren Regelwerken. Zu den europäischen Gesetzestexten führt die angegebene konsolidierte Fassung auf EUR-Lex. Alle eingebundenen Texte lassen sich am Wortlaut prüfen. Ausgewählte Normen haben zusätzlich fachlich ausgearbeitete Prüfpfade mit eigenen Tatbestandsmerkmalen, etwa für die Rückerstattung einer nicht autorisierten Zahlung, den Handelskauf oder die AGB-Kontrolle. „Gesetzestext und Quelle“ zeigt den eingebundenen Wortlaut, den Stand der jeweiligen Quelle und den Link zur amtlichen Quelle. [BGB-Quellenstand](data/README.md) · [Normkatalog aller vier Bereiche im GitHub-Dateibetrachter](katalog/README.md) · [Import der weiteren Gesetze](scripts/import_gesetze.py)

## Betrieb und Falldaten

Die statische Anwendung wertet sämtliche Fallangaben nach festen Regeln im Browser aus. Sie benötigt weder einen KI-Dienst noch ein Benutzerkonto. Die Klickprüfung speichert Fälle, optionale Namen, Entscheidungen und Prüfketten im lokalen Browserspeicher. Ein neues Browserprofil hat einen eigenen Fallbestand. Die separate BGB-Detailansicht bietet ausführliche Fallnotizen und verwendet einen eigenen Speicherbereich. [BGB-Detailansicht öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/detail.html)

GitHub Pages liefert die Anwendung von `main` aus dem Projektstamm aus. Lokal lässt sich `index.html` aus dem vollständigen Projektordner öffnen. Das Offline-Paket bündelt die Klickprüfung, BGB-Detailansicht, Relationsansichten, Kostenrechner und Gesetzestexte in `Subsumtionsdarsteller/Start.html`.

Mit `python3 scripts/offline.py Subsumtionsdarsteller.html --zip download/Subsumtionsdarsteller-Offline.zip` lassen sich die Einzeldatei und der öffentliche Download gemeinsam erzeugen. Den Frage-Antwort-Einstieg, seine Fristenhilfen und die ergänzten Normalfälle prüft `node scripts/wegweiser-test.mjs`: Der Test schlägt fehl, sobald eine Antwort kein Ziel hat, ein Prüfziel fehlt oder eine Vorschrift nicht mehr erreichbar ist. Die Projektchecks laufen mit `node scripts/check.mjs`, `node scripts/check-starthelfer.mjs`, `node scripts/kosten-test.mjs` und `node scripts/kostenerfolg-test.mjs`. Die Relationslogik, den Verfahrensrahmen und die Zuordnung der Gegenrechte prüfen `node scripts/relation-test.mjs`, `node scripts/relationsprofile-test.mjs` und `node scripts/gegenrechte-test.mjs`. Fachtests für die Erweiterung liegen in `scripts/migrationsrecht-test.mjs`, `scripts/asylrecht-test.mjs`, `scripts/pflegerecht-test.mjs` und `scripts/pflegegrad-test.mjs`. Die Gesamtmaske und die rechtswegspezifischen Kostenregeln prüfen `node scripts/semantikstart-test.mjs`, `node scripts/gerichtskosten-fach-test.mjs` und `node scripts/gerichtskosten-ordentlich-test.mjs`.

### Direkteinstiege testen

Die Fachtests prüfen die BGB-Auswahl, die wirtschaftsrechtlichen Normketten und die strafrechtlichen Fallweichen. Der Browsertest öffnet die gemeinsame Startmaske und die Direkteinstiege, wechselt zwischen Ansichten und prüft die Ergebnisse am Bildschirm. Er benötigt Python mit Playwright und Chromium. Mit der oben erzeugten Einzeldatei prüft er auch die Offline-Fassung auf einem schmalen Bildschirm.

```sh
node scripts/grundlagen-bgb-test.mjs
node scripts/grundlagen-wirtschaft-test.mjs
node scripts/weg-test.mjs
node scripts/agg-test.mjs
node scripts/strafgrundlagen-test.mjs
node scripts/ki-verordnung-test.mjs
node scripts/geas-pruefung-test.mjs
python3 scripts/ki-geas-browser-test.py --offline Subsumtionsdarsteller.html
python3 scripts/grundlagen-browser-test.py --offline Subsumtionsdarsteller.html
python3 -m http.server 8000 &   # Webfassung für den Bedientest
python3 scripts/bedienung-browser-test.py http://localhost:8000/index.html
python3 scripts/bedienung-browser-test.py file:///absoluter/Pfad/Subsumtionsdarsteller.html
```

## Stand und Grenzen

Der Schutzgesetzprüfer enthält 210 Fallgruppen zu § 823 Abs. 2 BGB. In 156 Fallgruppen bejaht die hinterlegte Rechtsprechung den Individualschutz für die bezeichnete Person und das konkrete Interesse. 39 Fallgruppen zeigen gerichtliche Grenzen, neun bleiben offen und sechs betreffen eigenständige Haftungsregeln. Vorschrift, Fassung und Verfahrensausgang gehören jeweils zusammen. Bei Instanzurteilen ist der dokumentierte Rechtsmittelstand angegeben, soweit er ermittelt werden konnte. Das Ziel von 500 verschiedenen gerichtlich anerkannten Schutzgesetzen bleibt offen.

Im Marken- und Designrecht führen eigene Prüfbäume von der behaupteten Verletzung zu Unterlassung, Auskunft oder Schadensersatz. Schutzvoraussetzungen, Benutzung und Nichtigkeit lassen sich getrennt aufrufen. [Marken- und Designrecht](https://klotzkette.github.io/Subsumtionsdarsteller/#markendesign)

Bei einer Bauträgerrate lässt sich aus § 650v BGB in den Ratenplan oder zur Prüfung der angebotenen Sicherheit wechseln. Beim Architektenhonorar stehen Honorarvereinbarung, Leistungsphase und Fälligkeit zur Wahl. Die Wohnraummiete umfasst unter anderem Betriebskosten, Heizkostenkürzung, Modernisierung, Staffel- und Indexmiete. Die Verweise auf AbschlagsV und EGBGB funktionieren auch offline. [Bau- und Architektenrecht](https://klotzkette.github.io/Subsumtionsdarsteller/#baurecht) · [Wohnraummiete im Frage-Antwort-Einstieg](https://klotzkette.github.io/Subsumtionsdarsteller/#wegweiser=2)

Eine Frist aus dem Frage-Antwort-Einstieg kann am zugehörigen Merkmal gespeichert und wieder gelöst werden. So bleibt zum Beispiel das berechnete Ende der Klagefrist beim jeweiligen Prüfschritt sichtbar. Die Antwort zum Merkmal gibt der Nutzer selbst.

## Lizenz und Haftung

Quelltext und eigene Inhalte dieses Projekts (Prüfbäume, Fragen, Erläuterungen, Rechenhilfen und Oberfläche) stehen wahlweise unter der [MIT-Lizenz](LICENSE-MIT) oder der [Apache-Lizenz 2.0](LICENSE-APACHE) (`SPDX-License-Identifier: MIT OR Apache-2.0`). Die eingebundenen Gesetze, Verordnungen und gerichtlichen Entscheidungen sind amtliche Werke und nach § 5 UrhG gemeinfrei. Für die Rechtsakte der Europäischen Union gelten die Weiterverwendungsregeln von EUR-Lex.

Die Anwendung ist ein Experiment. Sie ist keine Rechtsberatung und nicht dazu bestimmt, eigene Rechtsfälle zu lösen. Prüfbäume, Fundstellen und Fristenhilfen können unvollständig, veraltet oder falsch sein. Die Benutzung erfolgt auf eigene Gefahr. Beide Lizenzen schließen Gewährleistung und Haftung im gesetzlich zulässigen Umfang aus.
