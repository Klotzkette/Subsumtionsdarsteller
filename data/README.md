# Amtliche Normtexte

## Bürgerliches Gesetzbuch

Der Katalog enthält 2.484 nummerierte Vorschriften aus allen fünf Büchern. Er verwendet die konsolidierten Texte von „Gesetze im Internet“ des Bundesministeriums der Justiz und für Verbraucherschutz und des Bundesamts für Justiz. Der Datenexport wurde am 29. November 2026 abgerufen. [BGB bei Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/) · [XML-Archiv](https://www.gesetze-im-internet.de/bgb/xml.zip)

Die XML-Datei trägt den Erstellungszeitpunkt 20. November 2026, 22:00:10 und nennt als letzten Änderungsnachweis „zuletzt geändert durch Art. 6 G v. 23.7.2026 I Nr. 226“. Der Katalog übernimmt Paragraphennummer, Überschrift, Gliederung und Normtext einschließlich Absatz- und Listenkennzeichnungen. Er überspringt weggefallene und verschobene Nummern. Fußnoten und redaktionelle Hinweise sind beim verlinkten Herausgeber einsehbar.

| Buch | Vorschriften |
| --- | ---: |
| Allgemeiner Teil | 248 |
| Recht der Schuldverhältnisse | 889 |
| Sachenrecht | 434 |
| Familienrecht | 477 |
| Erbrecht | 436 |

### BGB-Bestand aktualisieren

Die folgenden Befehle laden den aktuellen Datenbestand und erzeugen den lokal eingebundenen Katalog neu. Der Import verwendet die Python-Standardbibliothek und benötigt Python 3.

```sh
curl --fail --location https://www.gesetze-im-internet.de/bgb/xml.zip --output /tmp/bgb.xml.zip
python3 scripts/import_bgb.py /tmp/bgb.xml.zip
```

In `norms.js` dokumentiert `window.BGB_SOURCE` den Änderungsnachweis, die Anzahl und den SHA-256-Prüfwert der verwendeten XML-Datei. Bei Aktualisierungen sind auch Stand und Zählung dieser Dokumentation sowie betroffene Prüfschemata zu überprüfen.


## Wohnungseigentumsrecht und Gleichbehandlungsrecht

Die Fassungen wurden am 30. November 2026 aus den XML-Archiven von Gesetze im Internet abgerufen. Beide amtlichen Verzeichnisse wurden mit den Einzelnorm-Links abgeglichen. Der Katalog enthält alle Paragraphen, ihre Überschriften und ihre Gliederung. In `gesetze.js` stehen die Normtexte und der SHA-256-Prüfwert der jeweiligen XML-Datei.

| Gesetz | Paragraphen | Letzte im XML ausgewiesene Änderung | XML-Datum | Quelle |
| --- | ---: | --- | --- | --- |
| Wohnungseigentumsgesetz (WEG) | 52 | Art. 1 G vom 10.10.2024, BGBl. 2024 I Nr. 306 | 06.05.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/woeigg/) |
| Allgemeines Gleichbehandlungsgesetz (AGG) | 42 | Art. 15 G vom 22.12.2023, BGBl. 2023 I Nr. 414 | 06.05.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/agg/) |

Mit `python3 scripts/import_gesetze.py --only WEG AGG` lassen sich die beiden Gesetze gezielt aktualisieren. `python3 scripts/build_catalog.py` erneuert die Register. [WEG-Register](../katalog/gesetz-weg.md) · [AGG-Register](../katalog/gesetz-agg.md)

## Bundesrecht für Migration und Pflege

Am 30. November 2026 wurden die nachstehenden konsolidierten XML-Archive und die zugehörigen amtlichen HTML-Verzeichnisse abgerufen. Die Einträge in `gesetze.js` enthalten die amtliche Einzelnorm-URL, den gelieferten Änderungsnachweis, das XML-Erstellungsdatum und den SHA-256-Wert der XML-Datei des jeweiligen Gesetzes. Der Rechtsstand einer Vorschrift ergibt sich aus ihrem Änderungs- und Geltungsnachweis. [Amtliches Bundesrecht](https://www.gesetze-im-internet.de/)

| Regelwerk | Vorschriften und Anlagen | XML-Datum | Quelle |
| --- | ---: | --- | --- |
| AufenthG | 200 | 27.10.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/aufenthg_2004/) |
| AufenthV | 147 | 31.10.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/aufenthv/) |
| AsylG | 116 | 08.10.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/asylvfg_1992/) |
| AsylbLG | 29 | 16.11.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/asylblg/) |
| FreizügG/EU | 24 | 27.10.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/freiz_gg_eu_2004/) |
| StAG | 36 | 10.08.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/stag/) |
| AZRG | 60 | 03.11.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/azrg/) |
| BeschV | 46 | 06.05.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/beschv_2013/) |
| IntV | 27 | 27.07.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/intv/) |
| SGB I | 80 | 28.07.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/sgb_1/) |
| SGB V | 656 | 12.11.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/sgb_5/) |
| SGB IX | 249 | 13.08.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/sgb_9_2018/) |
| SGB X | 135 | 20.10.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/sgb_10/) |
| SGB XI | 235 | 01.10.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/sgb_11/) |
| SGB XII | 194 | 31.07.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/sgb_12/) |
| WBVG | 17 | 06.05.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/wbvg/) |
| PflegeZG | 9 | 06.05.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/pflegezg/) |
| FPfZG | 17 | 06.05.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/fpfzg/) |
| PflBG | 81 | 26.08.2026 | [Amtliches Verzeichnis](https://www.gesetze-im-internet.de/pflbg/) |

Die Anlagen 1 und 2 zum SGB XI enthalten die amtlichen Tabellen zur Pflegebegutachtung. In den Anlagen der Aufenthaltsverordnung sind die Positionen von 141 grafischen Mustern bezeichnet. Ihre Originalabbildungen können beim amtlichen Herausgeber geöffnet werden und benötigen eine Internetverbindung. [Pflegebegutachtung](https://www.gesetze-im-internet.de/sgb_11/anlage_1.html) · [Muster nach der AufenthV](https://www.gesetze-im-internet.de/aufenthv/anlage_d1.html)

`python3 scripts/import_gesetze.py` erneuert den Bundesrechtsbestand für alle zusätzlichen Gesetze. Mit `--sources VERZEICHNIS` können zuvor gespeicherte Archive und Verzeichnisse verarbeitet werden.


## Europäische KI-Verordnung

Der Katalog enthält die 119 Artikel und 14 Anhänge der deutschen EUR-Lex-Fassung vom 27. Juli 2026. Die Fassung 001.002 berücksichtigt die Digital-Omnibus-Verordnung (EU) 2026/1744 sowie die für den deutschen Wortlaut ausgewiesenen Berichtigungen vom 9. Oktober 2025 und 29. September 2026. Die Daten wurden am 30. November 2026 beim EU-Veröffentlichungsamt abgerufen. [Konsolidierung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1689-20260727) · [Änderungsverordnung](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/deu) · [Berichtigung des Änderungsakts](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32026R1744R%2801%29)

Artikel 113 regelt, ab wann einzelne Vorschriften anzuwenden sind. So gelten die in Artikel 5 Absatz 1 Unterabsatz 1 Buchstaben ba und bb sowie Absätzen 1a und 1b bezeichneten Regelungen ab dem 2. Dezember 2026. Für Kapitel III Abschnitte 1 bis 3 bestimmt Artikel 113 Buchstabe c den 2. Dezember 2027 für Hochrisiko-Systeme nach Artikel 6 Absatz 2 und Anhang III sowie den 2. August 2028 für solche nach Artikel 6 Absatz 1 und Anhang I. Artikel 6 Absatz 5 ist von dieser Staffelung ausgenommen. [Artikel 113](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1689-20260727#art_113)

`python3 scripts/import_ki.py` übernimmt den Wortlaut aus der festgelegten deutschen XHTML-Quelldatei und prüft ihren SHA-256-Wert. Mit `--cache VERZEICHNIS` kann dieselbe Datei unter dem Namen `celex-02024R1689-20260727` lokal eingelesen werden. [Quelldatei des EU-Veröffentlichungsamts](https://publications.europa.eu/resource/cellar/b1730fb2-8f1c-11f1-9262-01aa75ed71a1.0003.02/DOC_2) · [KI-VO-Register](../katalog/gesetz-ki-vo.md)

## Europäisches Asylrecht

Der Bestand umfasst die zehn Rechtsakte des 2024 verabschiedeten Migrations- und Asylpakts mit insgesamt 395 deutschsprachigen Artikeln und Anhängen. Jede Vorschrift verweist auf ihre Fundstelle bei EUR-Lex. Die Redaktion hat die Textfassungen am 30.11.2026 abgeglichen.

| Regelwerk | Artikel und Anhänge | Gegenstand | Amtliche Fassung |
| --- | ---: | --- | --- |
| AnerkennungsVO | 44 | Zuerkennung und Inhalt internationalen Schutzes | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1347-20240522) |
| AsylVfVO | 81 | Gemeinsames Asylverfahren und Rechtsschutz | [Konsolidiert 27.02.2026](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1348-20260227) |
| AMMVO | 87 | Zuständigkeit und Asyl- und Migrationsmanagement | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1351-20240522) |
| ScreeningVO | 25 | Überprüfung an den Außengrenzen und im Hoheitsgebiet | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1356-20240522) |
| EurodacVO | 65 | Biometrische Daten, Zugang und Schutzrechte | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1358-20240522) |
| RückkehrgrenzVO | 14 | Rückkehrverfahren an der Grenze | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1349-20240522) |
| KrisenVO | 20 | Krisensituationen und höhere Gewalt | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1359-20240522) |
| AufnahmeRL | 40 | Aufnahmebedingungen für Schutzsuchende | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024L1346-20240522) |
| NeuansiedlungsVO | 16 | Neuansiedlung und Aufnahme aus humanitären Gründen | [Konsolidiert 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1350-20240522) |
| ScreeningÄndVO | 3 | Änderung von ECRIS-TCN und Interoperabilitätsrahmen | [ABl. 22.05.2024](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1352) |

Die zeitliche Anwendung richtet sich nach der Schlussvorschrift des jeweiligen Akts und den Übergangsbestimmungen für den konkreten Fall. Die AufnahmeRL enthält Umsetzungsaufträge an die Mitgliedstaaten. Art. 63 EurodacVO nimmt bestimmte Fälle vorübergehenden Schutzes aus und bestimmt für Art. 26 einen späteren Beginn. Die ScreeningÄndVO ändert die Verordnungen (EU) 2019/816 und 2019/818. Ob eine konkrete Abfrage zulässig ist, richtet sich nach den geänderten Stammvorschriften und den Voraussetzungen des Screenings. [Umsetzung der AufnahmeRL](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024L1346-20240522#art_35) · [Zeitlicher Geltungsbereich der EurodacVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1358-20240522#art_63) · [ScreeningÄndVO im Amtsblatt](https://eur-lex.europa.eu/eli/reg/2024/1352/oj)

`python3 scripts/import_geas.py --save-raw QUELLORDNER` lädt die festgeschriebenen deutschen XHTML-Dateien vom EU-Veröffentlichungsamt, speichert sie und erzeugt den Katalog. Mit `python3 scripts/import_geas.py --cache QUELLORDNER` lässt er sich aus denselben Rohdateien offline neu erzeugen. Der Import prüft zu jedem Rechtsakt die SHA-256-Prüfsumme und die Reihenfolge der Artikel und Anhänge.

## Englische Gesetzestexte

Die Sprachwahl ändert die Darstellung. Die Prüfung verwendet dieselben deutschen Normen und dieselben Antworten. Eigene englische Arbeitsübersetzungen in `englische-gesetze-arbeitsfassung.js` nennen den deutschen Quellenstand. Der Test `node scripts/englische-gesetze-test.mjs` vergleicht den SHA-256-Wert des übersetzten deutschen Texts mit dem aktuellen Datensatz, sodass eine Änderung eine erneute Prüfung verlangt.

Die englischen Sprachfassungen der elf eingebundenen EU-Rechtsakte kommen aus dem EU-Veröffentlichungsamt. Das Portal liefert 528 Artikel und Anhänge der KI-Verordnung und des Migrations- und Asylpakts. `python3 scripts/import_english.py` erstellt `englische-gesetze.js` aus anhand ihrer Prüfsummen identifizierten englischen XHTML-Dokumenten. Der Import erhält die Gliederung und wandelt die Dokumente für die Offline-Lektüre in Text um. Für die Verordnung (EU) 2024/1349 ist die englische Amtsblattfassung vom 22. Mai 2024 ausgewiesen. Die anderen neun Migrationsrechtsakte und die KI-Verordnung tragen jeweils die Quellenangabe der verwendeten Sprachfassung. Die konsolidierten Texte stehen unter CC BY 4.0, © Europäische Union. [Weiterverwendung bei EUR-Lex](https://eur-lex.europa.eu/content/legal-notice/legal-notice.html?locale=en) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Für Übersetzungen auf Gesetze im Internet speichert der Import Fundstellen, verfügbare Abschnittsanker und Angaben zur Fassung. Der Nutzungshinweis des Portals verlangt für eine Weiterverbreitung jenseits der urheberrechtlichen Schranken die Einwilligung des Rechteinhabers. Die Anwendung öffnet diese externen Ausgaben auf Wunsch. Das Datum der Ausgabe und die Zuordnung zum einzelnen Abschnitt werden getrennt geführt. Ein Link zur Gesamtausgabe kann auch auf eine Teilübersetzung oder einen älteren Rechtsstand führen. Für KWG, ZAG und GwG sind zusätzlich historische Ausgaben von Bundesbank und BaFin nachgewiesen. [Nutzungsbedingungen und Übersetzungsverzeichnis](https://www.gesetze-im-internet.de/Teilliste_translations.html)
