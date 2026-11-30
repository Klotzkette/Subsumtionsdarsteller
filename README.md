# Subsumtionsdarsteller

Ein deutschsprachiger Arbeitsraum für die zivilrechtliche Fallprüfung. Der Normkatalog erschließt alle fünf Bücher des BGB. In der Anwendung lassen sich Tatsachen einzelnen Tatbestandsmerkmalen zuordnen, Unterprüfungen öffnen und Einwendungen oder Einreden prüfen.

[Normkatalog im GitHub-Dateibetrachter](katalog/README.md) · [Interaktive Anwendung über GitHub Pages](https://klotzkette.github.io/Subsumtionsdarsteller/)

## Einen Fall prüfen

1. Eine Vorschrift nach Nummer oder Begriff suchen oder unter „Direkt zur Prüfung“ einen Anspruch auswählen. Bei § 433 BGB stehen unter anderem Kaufpreiszahlung sowie Übergabe und Übereignung zur Wahl.
2. Im Normalfall unstreitige Tatsachen gesammelt eintragen. Bei einer mangelhaften Kaufsache lassen sich Vertrag und Zugang gemeinsam bestätigen. Den Fehler bei Gefahrübergang eintragen und Nachbesserung oder Ersatzlieferung wählen. Die [AGB-Kontrolle beim Verbraucherkauf](https://klotzkette.github.io/Subsumtionsdarsteller/#307) führt vom Klauselwortlaut direkt zum Kontrollmaßstab. Bei einer [bestrittenen Kontobelastung](https://klotzkette.github.io/Subsumtionsdarsteller/#675u) werden der Vortrag des Zahlers und eine von der Bank behauptete Freigabe am selben Merkmal gegenübergestellt.
3. Obersatz lesen und die Merkmale im Baum öffnen. Zu jedem Merkmal den konkreten Vortrag erfassen und rechtlich bewerten. Bei Alternativen genügt ein tragender Zweig. Über Normverweise lassen sich etwa Stellvertretung, Duldungsvollmacht und Anscheinsvollmacht prüfen. Der Prüfpfad führt zum Ausgangsmerkmal zurück.
4. Unter „Gegenvortrag“ Bestreiten, Einwendungen oder Einreden erfassen. Die Schlüssigkeitsprüfung unterstellt den Ausgangsvortrag als wahr. Die Erheblichkeitsprüfung fragt, ob der Gegenvortrag die Beurteilung ändern würde. Bleibt eine entscheidungserhebliche Tatsache streitig, weist die Anwendung den Klärungsbedarf aus.
5. Der Prüfstand zeigt „Ergebnis liegt noch nicht vor“, solange die entscheidungserheblichen Bewertungen fehlen. „Subsumtion lesen“ fasst die erfassten Tatsachen und Bewertungen zusammen. Das Ergebnis beruht auf den eigenen rechtlichen Bewertungen.

## Umfang und Quellenstand

Alle 2.484 enthaltenen Vorschriften haben Prüfpfade zu konkreten Gesetzespassagen. Die textgestützte Aufbereitung umfasst 6.693 Passagen. Sie erhält Aufzählungen im Zusammenhang. Ergänzend gibt es 4.948 Absatzprüfungen für eigene Merkmale und Rechtsfolgen. Für 397 Normen sind 512 fachliche Prüfpfade einzeln ausgearbeitet. [Datenstand und amtliche Quelle](data/README.md)

| Rechtsgebiet | Eigene Einstiege |
| --- | --- |
| AGB-Recht, §§ 305–310 | Gesamtprüfung einer Klausel unter § 307, Einbeziehung, Individualabrede, überraschende Klausel, alle 26 Nummern der §§ 308 und 309 sowie Folgen nach § 306 |
| Zahlungsdiensterecht, §§ 675c–676c | 57 fachliche Prüfpfade für 28 Normen, darunter Erstattung, Nachweis der Autorisierung, Zahlerhaftung, Ausführungsfehler und Anzeige |
| Sachen-, Familien- und Erbrecht | Unter anderem Besitzerwerb und Grundpfandrechte, Scheidung und Sorge, Ausschlagung und Pflichtteil |

Im Zahlungsfall lassen sich der Ausschluss nach § 676b und die erklärte Aufrechnung mit einem Ersatzanspruch nach § 675v getrennt als Gegenrechte prüfen.

## Betrieb

Zum lokalen Start die Projektdateien entpacken und `index.html` im Browser öffnen. Die Anwendung benötigt weder einen Build noch einen Server. Fallangaben bleiben im lokalen Browserspeicher. Je nach Browser können für lokal geöffnete Dateien andere Speicherregeln gelten.

Für GitHub Pages in den Repository-Einstellungen unter **Pages → Build and deployment** die Quelle **Deploy from a branch**, Branch **main** und Ordner **/ (root)** auswählen. Der Pages-Link oben wird mit erfolgreicher Veröffentlichung erreichbar. GitHubs Dateibetrachter zeigt den verlinkten Markdown-Katalog.

Der [JSON-Auftrag für die Veröffentlichung](github-auftrag.json) ist für ein Werkzeug mit authentifiziertem GitHub-Zugriff vorbereitet. Mit `node scripts/check.mjs` lassen sich Normabdeckung, Schemadaten und interne Verweise prüfen.
