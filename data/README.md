# Normtexte des Bürgerlichen Gesetzbuchs

Der Katalog enthält 2.484 nummerierte Vorschriften aus allen fünf Büchern. Er verwendet die konsolidierten Texte von „Gesetze im Internet“ des Bundesministeriums der Justiz und für Verbraucherschutz und des Bundesamts für Justiz. Der Datenexport wurde am 29. November 2026 abgerufen. [BGB bei Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/) · [XML-Archiv](https://www.gesetze-im-internet.de/bgb/xml.zip)

Die XML-Datei trägt den Erstellungszeitpunkt 20. November 2026, 22:00:10 und nennt als letzten Änderungsnachweis „zuletzt geändert durch Art. 6 G v. 23.7.2026 I Nr. 226“. Der Katalog übernimmt Paragraphennummer, Überschrift, Gliederung und Normtext einschließlich Absatz- und Listenkennzeichnungen. Er überspringt weggefallene und verschobene Nummern. Fußnoten und redaktionelle Hinweise sind beim verlinkten Herausgeber einsehbar.

| Buch | Vorschriften |
| --- | ---: |
| Allgemeiner Teil | 248 |
| Recht der Schuldverhältnisse | 889 |
| Sachenrecht | 434 |
| Familienrecht | 477 |
| Erbrecht | 436 |

## Aktualisieren

Die folgenden Befehle laden den aktuellen Datenbestand und erzeugen den lokal eingebundenen Katalog neu. Der Import verwendet die Python-Standardbibliothek und benötigt Python 3.

```sh
curl --fail --location https://www.gesetze-im-internet.de/bgb/xml.zip --output /tmp/bgb.xml.zip
python3 scripts/import_bgb.py /tmp/bgb.xml.zip
```

In `norms.js` dokumentiert `window.BGB_SOURCE` den Änderungsnachweis, die Anzahl und den SHA-256-Prüfwert der verwendeten XML-Datei. Bei Aktualisierungen sind auch Stand und Zählung dieser Dokumentation sowie betroffene Prüfschemata zu überprüfen.
