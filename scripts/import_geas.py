"""Import the German articles and annexes of the EU asylum acts from CELLAR."""
import argparse
from dataclasses import dataclass
from base64 import b64decode
from hashlib import sha256
import json
import re
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
@dataclass(frozen=True)
class Law:
    celex: str
    title: str
    last_article: int
    annexes: tuple[str, ...]
    cellar: str
    sha256: str

    @property
    def raw_url(self):
        return "https://publications.europa.eu/resource/cellar/" + self.cellar


# Keep the order and article identifiers of previously published books.
# A dated CELEX text can include later corrigenda. Pin its German CELLAR
# manifestation and digest so the audited version can be rebuilt exactly.
TWO_ANNEXES = ("I", "II")
LAWS = {
    "AnerkennungsVO": Law(
        "02024R1347-20240522", "Verordnung (EU) 2024/1347 über die Anerkennung internationalen Schutzes",
        42, TWO_ANNEXES, "0daba0cc-0157-11f1-825d-01aa75ed71a1.0003.02/DOC_1",
        "b4a55620571a0a5efabcc6c9348434257b3e88b9fb226ee727201b25fcc52d05"),
    "AsylVfVO": Law(
        "02024R1348-20260227", "Verordnung (EU) 2024/1348 über das gemeinsame Asylverfahren",
        79, TWO_ANNEXES, "0867b1a9-3f21-11f1-814f-01aa75ed71a1.0005.02/DOC_1",
        "66f23fee14b92a1f96bccdf0e342552285703a9cfa885bbaa8137a07253f58a7"),
    "AMMVO": Law(
        "02024R1351-20240522", "Verordnung (EU) 2024/1351 über Asyl- und Migrationsmanagement",
        85, TWO_ANNEXES, "da0c1bba-598a-11ef-acbc-01aa75ed71a1.0006.02/DOC_1",
        "f0f4431a5fcfcfaaec4772178e0eeda0bc1c7f5d3c350b81b72945131fde4944"),
    "ScreeningVO": Law(
        "02024R1356-20240522", "Verordnung (EU) 2024/1356 über die Überprüfung von Drittstaatsangehörigen an den Außengrenzen",
        25, (), "25fc618e-0159-11f1-825d-01aa75ed71a1.0005.02/DOC_1",
        "456b1ec2b6b67199ca9fa4b6efcef7eef906c28f8835e638a815a25b119b77cf"),
    "EurodacVO": Law(
        "02024R1358-20240522", "Verordnung (EU) 2024/1358 über Eurodac und den Abgleich biometrischer Daten",
        63, TWO_ANNEXES, "89786eea-0cd3-11f1-8870-01aa75ed71a1.0005.02/DOC_1",
        "7a739f1054866323652c7f51beecd330910b1fe5be304caae987a6e5edfc5a7b"),
    "RückkehrgrenzVO": Law(
        "02024R1349-20240522", "Verordnung (EU) 2024/1349 zur Festlegung des Rückkehrverfahrens an der Grenze",
        14, (), "9634da6b-f653-11f0-b9bc-01aa75ed71a1.0002.02/DOC_2",
        "6e2cc415e41072c110cb5459bb48845e6a7eaf471022581865cb20c153064c3e"),
    "KrisenVO": Law(
        "02024R1359-20240522", "Verordnung (EU) 2024/1359 zur Bewältigung von Krisensituationen und Situationen höherer Gewalt im Bereich Migration und Asyl",
        20, (), "764b3635-015e-11f1-825d-01aa75ed71a1.0005.02/DOC_1",
        "240e3deed88942a309424bf5507a05a6c55255aa2f61dc22113e099c743209a4"),
    "AufnahmeRL": Law(
        "02024L1346-20240522", "Richtlinie (EU) 2024/1346 zur Festlegung von Normen für die Aufnahme von Personen, die internationalen Schutz beantragen",
        38, TWO_ANNEXES, "fe8977d4-0c8d-11f1-8870-01aa75ed71a1.0005.02/DOC_1",
        "6d7a3bed6a188930e13e0930ce57ba26d15eb481f946cb9e0bd31f95893ae454"),
    "NeuansiedlungsVO": Law(
        "02024R1350-20240522", "Verordnung (EU) 2024/1350 zur Schaffung eines Unionsrahmens für Neuansiedlung und Aufnahme aus humanitären Gründen",
        16, (), "91415190-0159-11f1-825d-01aa75ed71a1.0004.02/DOC_1",
        "aea26329ef6c549f8b154128d79e0edd019ee15c9f6f0292e2c30c7566ad3019"),
    "ScreeningÄndVO": Law(
        "32024R1352", "Verordnung (EU) 2024/1352 zur Änderung von ECRIS-TCN und des Interoperabilitätsrahmens für die Überprüfung",
        3, (), "f4aebdd4-17d5-11ef-a251-01aa75ed71a1.0004.03/DOC_1",
        "e8a9715b4e4aee9cde61ae9dd430f6b1813949660e4b90fe530753b7e9803d63"),
}
SKIP = {"title-article-norm", "eli-title", "title-annex-1", "title-annex-2"}
MARKER = re.compile(r"[▼►◄▲](?:[BMC]\d*)?")


def plain(element):
    return " ".join(MARKER.sub("", "".join(element.itertext())).split())


def render(element):
    if element.tag == "table":
        return "\n".join(" | ".join(plain(cell) for cell in row if cell.tag in ("th", "td"))
                         for row in element.iter("tr"))
    if element.find(".//table") is not None:
        return "\n".join(filter(None, (render(child) for child in element)))
    return plain(element)


def catalogue(content, law, *, extra_articles=()):
    celex = law.celex
    official_journal = celex == "32024R1352"
    if sha256(content).hexdigest() != law.sha256:
        raise ValueError("Prüfsumme der deutschen CELLAR-Quelldatei weicht ab: " + celex)
    doc = ET.fromstring(content)
    for node in doc.iter():
        node.tag = node.tag.rsplit("}", 1)[-1]
        preceding = node.text
        for child in node:
            if (preceding and preceding[-1].isdigit() and child.get("class") == "superscript"
                    and child.text and re.fullmatch(r"[0-9]+", child.text)):
                child.text = child.text.translate(str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹"))
            preceding = child.tail
        if node.tag == "img":
            if official_journal and node.get("src") == "europeanflag.gif":
                continue
            payload = b64decode(node.get("src", "").split(",", 1)[-1])
            if sha256(payload).hexdigest() != "0b420927628706192063e6a06dc8ff4ccc4c8f47d9ae0b898ccd0818ddf30201":
                raise ValueError("Unbekannte Abbildung in " + celex)
            node.text = "Population effect_MS = Population_MS / (Σᵢ₌₁ⁿ Population_MS) · GDP effect_MS = GDP_MS / (Σᵢ₌₁ⁿ GDP_MS)"
    parents = {child: parent for parent in doc.iter() for child in parent}
    by_id = {node.get("id"): node for node in doc.iter() if node.get("id")}
    source = "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:" + celex
    if official_journal:
        stand = ("Deutsche Amtsblattfassung vom 22.05.2024, ABl. L 2024/1352. "
                 "Der Änderungsakt fasst Vorschriften der Verordnungen (EU) 2019/816 und 2019/818 neu. "
                 "Die Voraussetzungen einer konkreten Abfrage sind in den geänderten Stammverordnungen "
                 "und der Screening-Verordnung zu prüfen.")
    else:
        date = celex.split("-")[1]
        stand = f"Konsolidierte deutsche Fassung vom {date[6:]}.{date[4:6]}.{date[:4]} einschließlich der in dieser Fassung erfassten Berichtigungen."
    norms = []
    for anchor, node in by_id.items():
        match = re.fullmatch(r"(art)_([0-9]+[a-z]?)|(anx)_([IVX]+)", anchor)
        if not match:
            continue
        article = match[1] == "art"
        short = match[2] if article else "Anhang " + match[4]
        heading = node.find("div[@class='eli-title']") if article else node.find("p[@class='title-annex-2']")
        if heading is None and not article:
            heading = node.find("p[@class='title-annex-1']")
        if heading is None:
            raise ValueError("Überschrift fehlt: " + celex + " " + anchor)
        divisions = []
        ancestor = parents.get(node)
        while ancestor is not None:
            level = ancestor.find("p[@class='title-division-1']")
            name = ancestor.find("p[@class='title-division-2']")
            if level is not None:
                divisions.append(plain(level) + (" · " + plain(name) if name is not None else ""))
            ancestor = parents.get(ancestor)
        if official_journal:
            # ELI's OJ stylesheet uses nested tables to indent amendment clauses.
            # Every paragraph of the new wording appears once in document order.
            lines = [plain(p) for child in node if child.get("class") not in SKIP | {"oj-ti-art"}
                     for p in child.iter("p")]
        else:
            lines = [render(child) for child in node if child.get("class") not in SKIP]
        # Some explanatory footnotes are placed after the entire regulation.
        # Annex-specific notes already within the node must not be repeated.
        local_ids = {element.get("id") for element in node.iter()}
        for href in dict.fromkeys(a.get("href", "") for a in node.iter("a")):
            if re.fullmatch(r"#E\d+", href) and href[1:] not in local_ids and href[1:] in by_id:
                lines.append(plain(parents[by_id[href[1:]]]))
        norms.append({"id": short, "title": plain(heading),
                      "path": " / ".join(reversed(divisions)) or ("Artikel" if article else "Anhänge"),
                      "text": "\n".join(filter(None, lines)), "url": source + "#" + anchor})
    articles = [str(i) for i in range(1, law.last_article + 1)]
    if extra_articles:
        articles.extend(extra_articles)
        articles.sort(key=lambda article: (int(re.match(r"\d+", article)[0]), article))
    required = articles + ["Anhang " + number for number in law.annexes]
    if [n["id"] for n in norms] != required or any(not n["text"] for n in norms):
        raise ValueError("Artikel- oder Anhangsbestand weicht von der Quelle ab: " + celex)
    return {"title": law.title, "unit": "Art.", "stand": stand, "source": source, "norms": norms}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--cache", type=Path, help="Read previously downloaded celex-* XHTML files")
    source.add_argument("--save-raw", type=Path, help="Save the original German XHTML files while importing")
    args = parser.parse_args()
    if args.save_raw:
        args.save_raw.mkdir(parents=True, exist_ok=True)
    books = {}
    for code, law in LAWS.items():
        filename = "celex-" + law.celex
        if args.cache:
            content = (args.cache / filename).read_bytes()
        else:
            with urlopen(Request(law.raw_url, headers={"Accept": "application/xhtml+xml"}), timeout=60) as response:
                content = response.read()
        books[code] = catalogue(content, law)
        if args.save_raw:
            (args.save_raw / filename).write_bytes(content)
    output = json.dumps(books, ensure_ascii=False, separators=(",", ":"))
    (ROOT / "data/geas-gesetze.js").write_text(
        "// Deutsche Fassungen des EU-Veröffentlichungsamts. Erzeugt mit scripts/import_geas.py.\n"
        + "Object.assign(window.GESETZE, " + output + ");\n", encoding="utf-8")


if __name__ == "__main__":
    main()
