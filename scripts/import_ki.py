"""Rebuild the German AI Act from the checked German EUR-Lex consolidation."""
import argparse
import json
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

from import_geas import Law, ROOT, catalogue, plain


LAW = Law(
    "02024R1689-20260727", "Verordnung (EU) 2024/1689 über künstliche Intelligenz",
    113, ("I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV"),
    "b1730fb2-8f1c-11f1-9262-01aa75ed71a1.0003.02/DOC_2",
    "e7a8a3b90db3ead22ea5c183a6e83a3f2f8783bb6392e7e4504d3759469b3e67",
)
INSERTED = ("4a", "60a", "75a", "75b", "75c", "75d")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Directory containing the German celex-<id> XHTML file")
    args = parser.parse_args()
    if args.cache:
        content = (args.cache / ("celex-" + LAW.celex)).read_bytes()
    else:
        with urlopen(Request(LAW.raw_url, headers={"Accept": "application/xhtml+xml"}), timeout=60) as response:
            content = response.read()
    book = catalogue(content, LAW, extra_articles=INSERTED)
    book["stand"] = ("Konsolidierte deutsche Fassung vom 27.07.2026 (001.002) mit der Digital-Omnibus-"
                     "Verordnung (EU) 2026/1744 und den ausgewiesenen Berichtigungen vom 09.10.2025 "
                     "und 29.09.2026. Die gestaffelten Geltungsbeginne regelt Artikel 113.")
    book["sha256Xhtml"] = LAW.sha256
    # Annex X puts its proper title in a second title-annex-1 paragraph.
    # Annex XIV styles its proper title as the first body paragraph.
    norms = {norm["id"]: norm for norm in book["norms"]}
    document = ET.fromstring(content)
    annex_x = document.find(".//*[@id='anx_X']")
    number, title = annex_x.findall("{*}p[@class='title-annex-1']")
    if plain(number) != "ANHANG X":
        raise ValueError("Anhang X: abweichende Überschrift")
    norms["Anhang X"]["title"] = plain(title)
    annex_xiv = norms["Anhang XIV"]
    annex_xiv["title"], annex_xiv["text"] = annex_xiv["text"].split("\n", 1)
    output = json.dumps({"KI-VO": book}, ensure_ascii=False, separators=(",", ":"))
    (ROOT / "data/ki-gesetz.js").write_text(
        "// Deutsche konsolidierte EUR-Lex-Fassung. Erzeugt mit scripts/import_ki.py.\n"
        + "Object.assign(window.GESETZE, " + output + ");\n", encoding="utf-8")


if __name__ == "__main__":
    main()
