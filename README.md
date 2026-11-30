# Subsumtionsdarsteller

Die Klickprüfung führt von einem Prüfziel zu einer Rechtsgrundlage und ihren Voraussetzungen. Im Zivilrecht stehen BGB, HGB, GmbHG, AktG, InsO, StaRUG und ZPO zur Auswahl. Strafrecht und Strafprozess bilden einen gemeinsamen Bereich für StGB und StPO.

[Zivilrecht öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/#433) · [Strafrecht und Strafprozess öffnen](https://klotzkette.github.io/Subsumtionsdarsteller/#StGB:263)

## Einen Fall prüfen

1. Ein Ziel wählen, etwa „Zahlung verlangen“, und den Grund auswählen, etwa „Kaufpreis“. Über die Gesetzesauswahl sind auch einzelne Vorschriften und Absätze erreichbar.
2. Die Merkmale mit **Erfüllt**, **Verneint**, **Unbekannt** oder **Streitig** bewerten. Im Kaufpreisfall lässt sich ein unstreitiger persönlicher Vertragsschluss gemeinsam bestätigen. Nur die Namen der Beteiligten sind als optionale Texteingaben vorgesehen.
3. Über „Merkmal erklären“ eine Hilfsfrage und, soweit hinterlegt, eine Begriffsdefinition öffnen. Unterstützte Browser können sie vorlesen. Normverweise führen zu Unterprüfungen und wieder zurück zum ausgewählten Merkmal.
4. Gegebenenfalls Einwendungen oder Einreden auswählen und deren Voraussetzungen bewerten. Der Prüfstand berücksichtigt kumulative Merkmale und Alternativen. Entscheidungserhebliche Lücken halten das Ergebnis offen.
5. Vorschriften mit ihrer Funktion zur Prüfkette hinzufügen. Jeder Prüfpfad behält sein eigenes Ergebnis. Fallwechsel und weitere Fälle sind ohne Eingabe eines Namens möglich.

**Beispiele:** [AGB-Kontrolle](https://klotzkette.github.io/Subsumtionsdarsteller/#307) · [Nicht autorisierte Zahlung](https://klotzkette.github.io/Subsumtionsdarsteller/#675u) · [Mängelrüge beim Handelskauf](https://klotzkette.github.io/Subsumtionsdarsteller/#HGB:377) · [Anfangsverdacht](https://klotzkette.github.io/Subsumtionsdarsteller/#StPO:152)

## Normbestand und Prüfpfade

Alle enthaltenen Normtexte lassen sich passagenweise prüfen. Fachlich ausgearbeitete Prüfpfade stehen bei ausgewählten Normen vor den Wortlautprüfungen. Der BGB-Bestand umfasst 2.484 Vorschriften, darunter 512 fachliche Prüfpfade zu 397 Normen. Bei den weiteren acht Gesetzen sind insgesamt 3.906 Vorschriften und Anlagen enthalten. Die Gesetzesansicht nennt die amtliche Quelle und den jeweiligen Bearbeitungsstand.

[BGB-Quellenstand](data/README.md) · [BGB-Normkatalog im GitHub-Dateibetrachter](katalog/README.md) · [Import der weiteren Gesetze](scripts/import_gesetze.py)

## Detailprüfung und Betrieb

Die [BGB-Detailansicht](https://klotzkette.github.io/Subsumtionsdarsteller/detail.html) bietet die bisherigen ausführlichen Fallnotizen. Bereits dort gespeicherte Angaben und Links zu konkreten Unterprüfungen bleiben zugänglich. Die Klickprüfung speichert ihre Bewertungen gesondert im Browser.

GitHub Pages liefert die Anwendung von `main` aus dem Projektstamm aus. Lokal genügt das Öffnen von `index.html`. Für eine eigenständige HTML-Datei mit der Klickprüfung führt man `python3 scripts/offline.py Subsumtionsdarsteller.html` aus. Mit `node scripts/check.mjs` lassen sich Gesetzesbestand, Pfadstrukturen und Normverweise kontrollieren.
