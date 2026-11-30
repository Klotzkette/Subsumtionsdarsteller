# Übergabe an Codex

Dieser Text ist als Arbeitsauftrag gedacht. Er lässt sich unverändert als Prompt verwenden.

## Auftrag

Du übernimmst den Subsumtionsdarsteller im Repository `Klotzkette/Subsumtionsdarsteller` (GitHub Pages aus `main`, Projektstamm). Die Anwendung ist ein Experiment: Sie setzt die Normalfallmethode von Fritjof Haft als regelbasierte Klickprüfung um und soll zeigen, wie weit sich Recht für den Normalfall formal als Prüfbaum darstellen lässt. Sie ist keine Rechtsberatung. Setze die Arbeit an den unten genannten offenen Punkten fort, prüfe jede Änderung und veröffentliche sie.

## Feste Regeln

1. **Keine KI zur Laufzeit.** Die Anwendung wertet Klicks nach festen Regeln im Browser aus. Keine Netzaufrufe, kein Server, kein Freitext, der ausgewertet wird.
2. **Offline-Start erhalten.** `python3 scripts/offline.py Subsumtionsdarsteller.html --zip download/Subsumtionsdarsteller-Offline.zip` erzeugt die Einzeldatei und das ZIP mit genau einer Datei `Subsumtionsdarsteller/Start.html`. Neue Skripte und Stylesheets müssen in `index.html` als `<script src>` bzw. `<link rel="stylesheet" href>` stehen, damit der Bündler sie einbettet.
3. **Nichts erfinden.** Jede Frage eines Prüfpfads folgt dem lokal eingebundenen Gesetzeswortlaut (`KlickModell.lookup(gesetz, id).text`). Entscheidungen stehen nur mit geprüftem Gericht, Datum, Aktenzeichen und Fundstelle im Datensatz. Was sich nicht belegen lässt, bleibt weg oder wird als offen gekennzeichnet. Randnummern nur aus dem Volltext.
4. **Geschlossener Einstieg.** Im Frage-Antwort-Einstieg hat jede Antwort ein Ziel. Die letzte Antwort jeder Frage führt in einen Katalog oder in die Gesetzesauswahl. `node scripts/wegweiser-test.mjs` schlägt fehl, sobald das nicht mehr gilt.
5. **Hinweis und Lizenz bleiben sichtbar.** Experiment, keine Rechtsberatung, Benutzung auf eigene Gefahr; Doppellizenz MIT oder Apache 2.0 (`LICENSE`, `LICENSE-MIT`, `LICENSE-APACHE`).

## Aufbau in Kürze

| Datei | Aufgabe |
| --- | --- |
| `index.html` | Startseite, Hinweisbanner, Reihenfolge aller Skripte |
| `klick-modell.js` | Auswertung: UND, ODER, Fallweiche, Prämisse; `paths`, `groupStatus`, `conclusionFor` |
| `klick.js` | Oberfläche der Klickprüfung, Routing über die Adresse, Gegenrechte, Relation |
| `grundlagen.js` | Auswahl „Rechtsbereich → Thema“ aus den Katalogen `GRUNDLAGEN_*` und `NORMALFAELLE_*` |
| `data/wegweiser.js`, `wegweiser.js`, `wegweiser.css` | Frage-Antwort-Einstieg: Fragebaum, Fristenhilfen, Darstellung |
| `mobil.css` | Smartphone: Prüfung vor Auswahlspalte, Ergebnisleiste, Tippziele; wird zuletzt geladen |
| `data/ergaenzung-normalfaelle.js` | § 250 StGB, § 227 StGB, §§ 270a ff. InsO, §§ 51, 60 StaRUG, Art. 43 KI-VO, § 551 BGB |
| `data/mietrecht-normalfaelle.js` | Kündigung wegen Zahlungsverzugs und Eigenbedarfs, Mieterhöhung, Betriebskosten, Mietpreisbremse |
| `data/baurecht-normalfaelle.js` | Abschlagszahlung (§ 632a BGB), Bauhandwerkersicherung (§ 650f BGB) |
| `data/schutz-*.js`, `data/schutzpruefung.js`, `data/schutzzweck.js` | 209 Fallgruppen zu § 823 Abs. 2 BGB und freie Schutzzweckprüfung |
| `scripts/*.mjs`, `scripts/*-browser-test.py` | Prüfskripte (Node) und Browsertests (Python mit Playwright) |

Ein Prüfpfad hat `title`, `obersatz`, `conclusion` und `checks`. Ein Knoten ist ein Blatt (`label`, `question`, optional `ref`, `rechtsprechung`), eine Gruppe (`all` oder `any`) oder eine Fallweiche (`branches` mit `checks` oder festem `outcome` samt `conclusion` bzw. `negativeConclusion`). `premise: true` kennzeichnet den Zuschnitt eines Normalfalls: Wird die Prämisse verneint, passt die Fallvariante nicht; ein Tatbestandsmerkmal ist damit nicht verneint. Ein Katalogeintrag mit `claim: false` (Einwendung, Einordnung, Verfahrensfrage) erhält keine Karte „Einwendungen und Einreden“.

## Stand nach dieser Übergabe

- Startseite mit zwei Wegen: Rechtsgebiet und Thema oder geschlossene Fragen. Der Weg steht in der Adresse (`#wegweiser=0.2.1`).
- Fristenhilfen mit Datumseingabe: Kaufmangel, Mietkaution, Mieterhöhung, Betriebskosten, Insolvenzantrag, Testamentsanfechtung, Anfechtung nach § 123 BGB, Widerruf, Kündigungsschutzklage, Beschlussanfechtung nach dem WEG.
- Korrekturen aus einer Fachprüfung der Normalfälle und der Schutzgesetz-Fallgruppen. Die Einzelheiten stehen in der Commit-Historie und im Pull Request #1.
- Bedienung: Einwendungen und Einreden enden ohne den Schritt „Gegenrechte“. Relation und Klickprüfung übernehmen die Antworten zu einem Merkmal voneinander. Browser-Zurück schließt die Relation, ohne die Prüfung zu verlassen. Unbekannte Adressen führen zur Startseite. Auf dem Smartphone steht die Prüfung vor der Auswahlspalte, und eine Leiste am unteren Rand zeigt den Prüfstand.
- Alle Prüfskripte unter `scripts/` laufen fehlerfrei.

## Offene Punkte, nach Rang

### 1. Weitere Gesetze einbinden

Gewünscht sind Markenrecht, Designrecht (früher Geschmacksmusterrecht), das Umfeld des Mietrechts sowie im Baurecht MaBV und HOAI. Die Texte fehlen noch, weil die amtliche Quelle in der letzten Arbeitsumgebung nicht erreichbar war.

1. In `scripts/import_gesetze.py` die Gesetze im Wörterbuch `LAWS` ergänzen. Die Kürzel der amtlichen Seite vor dem Import auf `https://www.gesetze-im-internet.de/` prüfen. Erwartet werden: MarkenG `markeng`, DesignG `designg`, MaBV `gewo_34cdv`, HOAI `hoai_2013`, BetrKV `betrkv`, HeizkostenV `heizkostenv`, WoFlV `woflv`, WiStG `wistrg_1954`.
2. Import ausführen (`python3 scripts/import_gesetze.py`), `data/gesetze.js` und die Register unter `katalog/` neu erzeugen (`scripts/build_catalog.py`), Zählangaben im README anpassen (derzeit 2.484 BGB-Vorschriften und 11.521 weitere aus 69 Regelwerken).
3. In `klick-modell.js` (`scope`, `domainOf`) und `grundlagen.js` (`domains`, `domainFor`) neue Rechtsbereiche anlegen: „Marken- und Designrecht“ und „Bau- und Architektenrecht“. Das Mietrecht hat bereits die Gruppe „Wohnraummiete“ im BGB-Bereich.
4. Normalfälle schreiben, jeweils am importierten Wortlaut und mit geprüfter Rechtsprechung:
   - **MarkenG:** Unterlassung und Schadensersatz wegen Markenverletzung (§ 14: Doppelidentität, Verwechslungsgefahr, bekannte Marke); geschäftliche Bezeichnungen (§§ 5, 15); absolute und relative Schutzhindernisse (§§ 8, 9); rechtserhaltende Benutzung und Verfall (§§ 25, 26, 49); Nichtigkeit (§§ 50, 51); Auskunft (§ 19); Schranken (§§ 23, 24).
   - **DesignG:** Schutzvoraussetzungen Neuheit und Eigenart (§ 2); Rechte aus dem eingetragenen Design und Schutzumfang (§ 38); Beseitigung, Unterlassung, Schadensersatz (§ 42); Nichtigkeit (§ 33); Vorbenutzungsrecht (§ 41).
   - **MaBV:** Fälligkeitsvoraussetzungen und Ratenplan beim Bauträgervertrag (§ 3), Sicherheitsleistung durch Bürgschaft (§ 7), Unabdingbarkeit (§ 12). Verknüpfen mit §§ 650u, 650v BGB; der vorhandene Pfad zu § 632a BGB verweist bereits darauf.
   - **HOAI:** Anwendungsbereich (§ 1), Honorarvereinbarung und Basishonorarsatz (§ 7), Leistungsbilder und Leistungsphasen (z. B. §§ 34, 35), Fälligkeit des Honorars (§ 15). Verknüpfen mit §§ 650p bis 650t BGB.
   - **Mietrecht:** Betriebskostenarten (§ 2 BetrKV, Abgrenzung in § 1 Abs. 2 BetrKV), verbrauchsabhängige Abrechnung und Kürzungsrecht (HeizkostenV), Mietpreisüberhöhung (§ 5 WiStG), Modernisierungsmieterhöhung (§§ 559 ff. BGB), Schönheitsreparaturen als AGB-Kontrolle, Staffel- und Indexmiete (§§ 557a, 557b BGB).
5. Im Frage-Antwort-Einstieg (`data/wegweiser.js`) die neuen Ziele einhängen: beim Knoten `bau`, beim Knoten `miete` und mit einem neuen Knoten für Marken und Designs unter „Eine Sache, eine Reparatur oder eine andere Leistung bekommen“ und „Schadensersatz“.

### 2. Schutzgesetze

209 Fallgruppen, davon 158 mit gerichtlich bejahtem Individualschutz im beschriebenen Umfang, 38 verneint oder abgegrenzt, sieben offen, sechs eigenständig. Vier Fallgruppen wurden von „anerkannt“ auf „offen“ gesetzt: § 4 Abs. 4 GlüStV 2012 und § 284 StGB (Schutzgesetzfrage beim Online-Glücksspiel höchstrichterlich ungeklärt), § 20 Abs. 1 ApBetrO (der hinterlegte Beleg ist eine lauterkeitsrechtliche Entscheidung) sowie § 305 Abs. 1 Nr. 1 InsO (die Vorschrift richtet sich an den Schuldner; ein Verbot unbefugter Beratung enthält § 3 RDG). Das Ziel von 500 verschiedenen anerkannten Schutzgesetzen ist nicht belegt. Vor jeder Erweiterung gilt:

- Bei Instanzentscheidungen den Instanzenzug prüfen und Aufhebungen oder Abänderungen im Feld `grenze` ausweisen.
- Randnummern und Leitsatzangaben am Volltext prüfen. Ein großer Teil der vorhandenen Angaben ist nur nach Gericht, Datum, Aktenzeichen und Gegenstand geprüft.
- Die Links zu `rechtsprechung-im-internet.de` (Dokumentnummern) stichprobenweise öffnen.

**Zuerst nachprüfen.** Die folgenden Einträge wurden nach Suchtreffern eines einzelnen Prüflaufs geändert. Die unabhängige Gegenprüfung fiel aus, weil das Suchkontingent der Sitzung erschöpft war. Bitte am Volltext bestätigen oder berichtigen:

| Eintrag (`id`) | Geänderte Aussage |
| --- | --- |
| `stgb-181a` | Normbezeichnung ohne § 181a StGB; BGH, Beschluss vom 09.06.2015 – 2 StR 75/15, ließ die Verurteilung wegen Zuhälterei entfallen |
| `stgb-201` | LG-Urteil hatte in der Berufung keinen Bestand (OLG Düsseldorf, 08.03.2010 – I-20 U 188/09) |
| `stgb-177-223-224` | Nebenklagekosten liegen außerhalb des Schutzbereichs (BGH IX ZR 151/10) |
| `stgb-222` | Berufungsurteil OLG Hamm, 17.11.2017 – 7 U 45/16 |
| `stgb-185` | Klage im zitierten Verfahren abgewiesen |
| `stgb-263` | Weiteres Berufungsurteil vom 28.05.2019 nach Zurückverweisung (BGH VI ZR 443/16); Fundstelle des Urteils von 2016 prüfen und gegebenenfalls ersetzen |
| `stgb-264` | Unverändert gelassen. Prüfen, ob BGH VI ZR 442/12 nur § 264 Abs. 1 Nr. 2 StGB trägt |
| `stgb-284`, `gluestv-online-alt` | Status „offen“; Stand des BGH-Verfahrens I ZR 216/25 und etwaige Entscheidung nachtragen |
| `stgb-299` | Beleg ist eine strafrechtliche Revisionsentscheidung zur Einziehung |
| `stgb-283b` | Ergänzt um BGH, 11.12.2018 – II ZR 455/17 |
| `stgb-291-lohn` | Rechtsmittelzug LAG Düsseldorf 8 Sa 1091/13, BAG 5 AZR 251/16 |
| `stgb-249` | Streitgegenstand Restschuldbefreiung (§ 302 Nr. 1 InsO) |
| `apbetro-beratung` | Status „offen“; BGH I ZR 40/11 ist eine lauterkeitsrechtliche Entscheidung |
| `inso-305-schuldnerberatung-befugnis` | Status „offen“ und Klarstellung, dass das Verbot unbefugter Rechtsdienstleistung aus § 3 RDG folgt; am Volltext von OLG Brandenburg 4 U 38/19 prüfen, ob das Gericht § 3 RDG oder § 305 InsO als Schutzgesetz behandelt, und Norm und Status danach festlegen |
| `pflvg-pflichtversicherung`, `stvo-handfahrzeug-licht`, `stvo-wenden` | Sachverhaltsangaben neutral gefasst, weil die Fahrzeugart bzw. der Unfallhergang im Datensatz widersprüchlich oder unbelegt war |
| `sp-stvo-anhaengerlicht` | Unverändert. Urteilsdatum 26.01.1994 und Aktenzeichen 18 U 100/94 passen zeitlich schlecht zusammen; am Volltext prüfen |

**Noch nicht per Suche abgeglichen.** Für die Einträge aus `data/schutz-spezial.js` (28) und für 19 der 27 Einträge aus `data/schutz-arbeit-soziales.js` und `data/schutz-zusatz.js` fehlt der Abgleich von Gericht, Datum und Aktenzeichen ganz. Dort ist nur geprüft, was der lokale Gesetzeswortlaut und die Auswertung hergeben. Abgeglichen sind dagegen `data/schutz-wirtschaft.js`, `data/schutz-strafrecht.js`, `data/schutz-verkehr.js` und `data/schutz-zivil.js`. Vorrangig nachzuprüfen ist die jüngste hinterlegte Entscheidung BGH, 05.11.2026 – III ZR 199/25.

Bei den Normalfällen sind Gericht, Datum und Aktenzeichen der zitierten Entscheidungen bestätigt, die Randnummern nicht.

### 3. Bedienung

- Die Auswahl „Rechtsbereich → Thema“ arbeitet mit zwei Auswahlfeldern. Für das Smartphone wäre eine Kachelansicht der Rechtsgebiete eine Verbesserung.
- Fristenhilfen übergeben ihr Ergebnis als Fallhinweis. Eine Übernahme in einzelne Merkmale (etwa Verjährung als Gegenrecht) fehlt.
- Die Relation führt neben der Ausgangsannahme eigene Angaben zu Erwiderung und Beweis. In die Klickprüfung fließt nur die Ausgangsannahme zurück. Die Kopfzeile der Relation kann deshalb „Ergebnis liegt noch nicht vor“ zeigen, während die Klickprüfung den Pfad bejaht. Ein erklärender Satz im Dialog fehlt.
- Nach dem Schließen der Relation bleibt `?relation=1` in der Adresse; ein Neuladen öffnet sie wieder.
- Die Relation legt einen eigenen Verlaufseintrag an, damit Browser-Zurück sie schließt (`relationsdialog.js`). Schließt das Programm den Dialog selbst, weil es gleich weiternavigiert, ruft es `close()` auf und lässt den Verlauf unberührt; nur `dismiss()` (Schaltfläche, Escape) nimmt den Eintrag zurück. Im Offline-Paket laufen Detailprüfung und Kostenrechner in Rahmen; dort bleibt der Verlauf unangetastet, Browser-Zurück verlässt bei offener Relation also die Seite. `scripts/bedienung-browser-test.py` prüft diese Abläufe für Web und Offline-Datei.
- Auf Bildschirmen mit 740 px Höhe verdeckt die Ergebnisleiste beim Öffnen einer Prüfung einen Teil der ersten Antwortzeile; ein kurzer Wisch genügt. Android-Zurückgeste, iOS Safari und die Bildschirmtastatur sind nur im emulierten Chromium geprüft.

### 4. Fachliche Vertiefung

Aussagen der neuen Pfade, deren zweite Bestätigung ausfiel, weil das Suchkontingent erschöpft war. Bitte an der Quelle prüfen:

- Mietkaution (§ 551 BGB) und Fristenhilfe „Mietkaution“: BGH, 20.07.2016 – VIII ZR 263/14; BGH, 24.07.2019 – VIII ZR 141/17; BGH, 18.01.2006 – VIII ZR 71/05. Gericht, Datum und Aktenzeichen wurden einmal per Suche bestätigt, die Aussagen nicht am Volltext.
- Mietpreisbremse (§ 556g BGB): Die Stichtagsregel für vor dem 1. April 2020 begründete Mietverhältnisse beruht auf dem Übergangsrecht im EGBGB, das lokal nicht eingebunden ist.
- Fristenhilfen: Der Hinweis auf § 193 BGB steht auch an Verjährungsfristen (Kaufmangel, § 548 BGB); ob die Rechtsprechung § 193 BGB dort anwendet, ist nicht belegt und deshalb nur als „kommt in Betracht“ formuliert. Der Satz zur Ausschöpfung der Höchstfrist des § 15a InsO ist nicht an Rechtsprechung geprüft.
- § 250 Abs. 2 StGB wird im Ergebnis als „besonders schwerer Raub“ bezeichnet; die Tenorierungspraxis ist nicht mit einer Fundstelle hinterlegt.
- KI-Verordnung: Maßgeblich ist die lokal eingebundene konsolidierte Fassung (Stand laut Datensatz 27.07.2026). Die Geltungsdaten aus Art. 113 stehen jetzt im Ergebnis; bei einer Neufassung dort anpassen.

Inhaltliche Lücken:


- § 227 StGB: erfolgsqualifizierter Versuch und Unterlassen sind nicht abgebildet.
- § 270a InsO: Schutzschirmverfahren (§ 270d InsO) und Aufhebung der Eigenverwaltung (§ 272 InsO) fehlen als eigene Pfade.
- StaRUG: Restrukturierungsbeauftragter (§§ 73 ff.), Sanierungsmoderation (§§ 94 ff.) und gruppenübergreifende Mehrheitsentscheidung im Einzelnen (§§ 26 bis 28).
- KI-Verordnung: Anbieterpflichten (Art. 16 ff.), Betreiberpflichten (Art. 26), Transparenzpflichten (Art. 50) und KI-Modelle mit allgemeinem Verwendungszweck (Art. 51 ff.) haben noch keine ausgearbeiteten Pfade.

## Prüfen und veröffentlichen

```sh
for t in scripts/*.mjs; do node "$t" || echo "FEHLER: $t"; done
python3 scripts/offline.py Subsumtionsdarsteller.html --zip download/Subsumtionsdarsteller-Offline.zip
python3 scripts/grundlagen-browser-test.py --offline Subsumtionsdarsteller.html
python3 scripts/normalfall-browser-test.py
python3 scripts/weg-agg-browser-test.py
python3 scripts/ki-geas-browser-test.py --offline Subsumtionsdarsteller.html
python3 -m http.server 8000 &   # Webfassung für den Bedientest
python3 scripts/bedienung-browser-test.py http://localhost:8000/index.html
python3 scripts/bedienung-browser-test.py file:///absoluter/Pfad/Subsumtionsdarsteller.html
```

Die Einzeldatei `Subsumtionsdarsteller.html` wird nicht eingecheckt, das ZIP unter `download/` schon. Arbeite auf einem eigenen Zweig, öffne einen Pull Request gegen `main` und führe ihn ohne Force-Push zusammen. GitHub Pages liefert danach `https://klotzkette.github.io/Subsumtionsdarsteller/` aus. Prüfe dort die Startseite, einen Weg durch den Frage-Antwort-Einstieg bis zur Prüfung, „Als Relation anzeigen“ und den Download des ZIP.

Berichte am Ende: was geändert wurde, welche Prüfungen gelaufen sind, was offen bleibt.
