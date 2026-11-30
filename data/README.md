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


## Europäisches Asylrecht

Die drei Verordnungen stehen mit ihren Artikeln und Anhängen in der deutschen konsolidierten Fassung offline zur Verfügung. Jeder Eintrag enthält einen Link auf die Fassung und die entsprechende Fundstelle. Bei der Fallprüfung sind die Übergangsvorschriften der jeweiligen Verordnung und des AsylG zu berücksichtigen. Die Quelldaten lassen sich mit `python3 scripts/import_geas.py` neu aufbereiten. [Asylverfahrensverordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1348-20260227) · [Anerkennungsverordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1347-20240522) · [Asyl- und Migrationsmanagementverordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02024R1351-20240522)
