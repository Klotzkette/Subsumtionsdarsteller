"""Import the German articles and annexes of three EU asylum regulations from CELLAR."""
import argparse
from base64 import b64decode
from hashlib import sha256
import json
import re
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
LAWS = {
    "AnerkennungsVO": ("02024R1347-20240522", "Verordnung (EU) 2024/1347 über die Anerkennung internationalen Schutzes", 42),
    "AsylVfVO": ("02024R1348-20260227", "Verordnung (EU) 2024/1348 über das gemeinsame Asylverfahren", 79),
    "AMMVO": ("02024R1351-20240522", "Verordnung (EU) 2024/1351 über Asyl- und Migrationsmanagement", 85),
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


def catalogue(content, celex, title, last_article):
    doc = ET.fromstring(content)
    for node in doc.iter():
        node.tag = node.tag.rsplit("}", 1)[-1]
        if node.tag == "img":
            payload = b64decode(node.get("src", "").split(",", 1)[-1])
            if sha256(payload).hexdigest() != "0b420927628706192063e6a06dc8ff4ccc4c8f47d9ae0b898ccd0818ddf30201":
                raise ValueError("Unbekannte Abbildung in " + celex)
            node.text = "Population effect_MS = Population_MS / (Σᵢ₌₁ⁿ Population_MS) · GDP effect_MS = GDP_MS / (Σᵢ₌₁ⁿ GDP_MS)"
    parents = {child: parent for parent in doc.iter() for child in parent}
    by_id = {node.get("id"): node for node in doc.iter() if node.get("id")}
    source = "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:" + celex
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
        lines = [render(child) for child in node if child.get("class") not in SKIP]
        # Some explanatory footnotes are placed after the entire regulation.
        # Annex-specific notes already within the node must not be repeated.
        local_ids = {element.get("id") for element in node.iter()}
        for href in dict.fromkeys(a.get("href", "") for a in node.iter("a")):
            if re.fullmatch(r"#E\d+", href) and href[1:] not in local_ids and href[1:] in by_id:
                lines.append(plain(parents[by_id[href[1:]]]))
        norms.append({"id": short, "title": plain(heading),
                      "path": " / ".join(reversed(divisions)) or "Anhänge",
                      "text": "\n".join(filter(None, lines)), "url": source + "#" + anchor})
    required = {str(i) for i in range(1, last_article + 1)} | {"Anhang I", "Anhang II"}
    if required.difference(n["id"] for n in norms) or any(not n["text"] for n in norms):
        raise ValueError("Artikel- oder Anhangstext fehlt: " + celex)
    return {"title": title, "unit": "Art.", "stand": stand, "source": source, "norms": norms}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Read previously downloaded celex-* XHTML files")
    args = parser.parse_args()
    books = {}
    for code, (celex, title, last) in LAWS.items():
        if args.cache:
            content = (args.cache / ("celex-" + celex)).read_bytes()
        else:
            url = "https://publications.europa.eu/resource/celex/" + celex + ".DEU"
            with urlopen(Request(url, headers={"Accept": "application/xhtml+xml"}), timeout=60) as response:
                content = response.read()
        books[code] = catalogue(content, celex, title, last)
    output = json.dumps(books, ensure_ascii=False, separators=(",", ":"))
    (ROOT / "data/geas-gesetze.js").write_text(
        "// Konsolidierte Fassungen im EU-Veröffentlichungsamt. Erzeugt mit scripts/import_geas.py.\n"
        + "Object.assign(window.GESETZE, " + output + ");\n", encoding="utf-8")


if __name__ == "__main__":
    main()
