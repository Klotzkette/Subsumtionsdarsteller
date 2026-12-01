"""Build the English source index and locally reusable EU texts (Python 3.9+).

python3 scripts/import_english.py [--cache DIRECTORY | --save-raw DIRECTORY]
National translations on Gesetze im Internet have restricted reuse. Retain only
edition metadata and verified link targets, never their translated provisions.
The English EU manifestations are pinned to specific source files and hashes.
"""
import argparse
from base64 import b64decode
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.parse import urljoin
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

from import_geas import LAWS as GEAS, plain, render
from import_gesetze import BASE, LAWS as NATIONAL, ROOT
from import_ki import INSERTED, LAW as AI_ACT

TRANSLATIONS = urljoin(BASE, "Teilliste_translations.html")
CELLAR = "https://publications.europa.eu/resource/cellar/"
EURLEX = "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:"
# The return border procedure has a German-only consolidation for this CELEX.
# Display the original English Official Journal version with its own edition.
RETURN_OJ = "32024R1349"
EU_MANIFESTS = {
    "02024L1346-20240522": ("fe8977d4-0c8d-11f1-8870-01aa75ed71a1.0007.02/DOC_1",
        "f686d1ba7a874d46b1a3ac6c9a9a355b0dee05b2d261acaee2459a2c01ce35c3"),
    "02024R1347-20240522": ("0daba0cc-0157-11f1-825d-01aa75ed71a1.0006.02/DOC_1",
        "b3630925f0d4bbd55dfe7436102bc4a1eee873582fd626fe82f9eb3552e6a038"),
    "02024R1348-20260227": ("0867b1a9-3f21-11f1-814f-01aa75ed71a1.0007.02/DOC_1",
        "f657fc4daae3e5f78175301bbb1a51ee73a0e4e065e1e0db484f02b8251d168c"),
    "02024R1350-20240522": ("91415190-0159-11f1-825d-01aa75ed71a1.0006.02/DOC_1",
        "0ad40df5f52eab335c0cf1cc6af4004919aed7f13626c858b63c2dfdf8c8b7a3"),
    "02024R1351-20240522": ("da0c1bba-598a-11ef-acbc-01aa75ed71a1.0008.02/DOC_1",
        "f5c4b2ea8813184def974baf3ae45036715c0e028dc8eef59a999d63ba1baeca"),
    "02024R1356-20240522": ("25fc618e-0159-11f1-825d-01aa75ed71a1.0007.02/DOC_1",
        "0d59204743913daa33ab12ac2f28596fa215866624d8139279562d517c5d3247"),
    "02024R1358-20240522": ("89786eea-0cd3-11f1-8870-01aa75ed71a1.0007.02/DOC_1",
        "f895f8b5d494fb148a7654dafb44df9196c4f195349ffec65e0e3ed48f443095"),
    "02024R1359-20240522": ("764b3635-015e-11f1-825d-01aa75ed71a1.0007.02/DOC_1",
        "8c9414376141c48922b6e15a2278e3fdd9f35a339f2686daf4c7a1dd97d9a73e"),
    "02024R1689-20260727": ("b1730fb2-8f1c-11f1-9262-01aa75ed71a1.0001.03/DOC_1",
        "5e7719f77e8a606b257dc25958ee3222c4383300a5a34270a5b850a2ce8b8715"),
    "32024R1349": ("cc2ba5b3-17d5-11ef-a251-01aa75ed71a1.0006.03/DOC_1",
        "c94dc9b91f5b662c333ef4330f7bd00fadc0431a3bc8e2238519d3e018b91451"),
    "32024R1352": ("f4aebdd4-17d5-11ef-a251-01aa75ed71a1.0006.03/DOC_1",
        "c8e6a955302e970739e33cb400f26b87ea960c215dfc261d449a4996bec2f081"),
}


def read_xml(payload):
    root = ET.fromstring(payload)
    for node in root.iter():
        node.tag = node.tag.rsplit("}", 1)[-1]
    return root


def string_value(node):
    return " ".join(" ".join(node.itertext()).split())


def national_index(code, content):
    document = read_xml(content)
    paragraphs = document.findall(".//div[@id='paddingLR12']/p")
    versions = [string_value(p) for p in paragraphs[:24]
                if string_value(p).startswith("Version information:")]
    anchors = defaultdict(list)
    article = ""
    for p in paragraphs:
        a = p.find("a")
        if "bold" not in p.get("style", "") or a is None:
            continue
        anchor = a.get("name", "")
        unit = " ".join((a.tail or "").split())
        m = re.fullmatch(r"(Section|Article|Art\.)\s+(\d+[a-zA-Z]?)", unit)
        if not m or not re.fullmatch(r"p\d+", anchor):
            continue
        identifier = m[2].lower()
        if code == "EGBGB":
            if m[1] == "Section":
                if not article:
                    continue
                identifier = article + " § " + identifier
            else:
                article = identifier
        elif (m[1] == "Section") == (code == "GG"):
            continue
        anchors[identifier].append(anchor)
    if not anchors or not versions:
        raise ValueError(f"{code}: section headings or edition missing")
    # Some documents contain parallel historical versions or material from
    # another statute (e.g. Weimar Constitution in GG). Omit ambiguous anchors.
    return {"edition": " ".join(v.removeprefix("Version information:").strip() for v in versions),
            "anchors": {identifier: a[0] for identifier, a in anchors.items() if len(a) == 1}}


def eu_book(code, law, celex, content):
    expected_digest = EU_MANIFESTS[celex][1]
    if sha256(content).hexdigest() != expected_digest:
        raise ValueError(f"{code}: unexpected English CELLAR manifestation")
    root = read_xml(content)
    title = string_value(root.find(".//title"))
    oj = celex.startswith("3")
    if ("EN." if oj else "— EN —") not in title:
        raise ValueError(f"{code}: expected an English edition, found {title}")
    for node in root.iter():
        if node.tag == "img":
            src = node.get("src", "")
            if oj and src == "europeanflag.gif":
                continue
            if (not src.startswith("data:image/") or
                    sha256(b64decode(src.split(",", 1)[1])).hexdigest() !=
                    "0b420927628706192063e6a06dc8ff4ccc4c8f47d9ae0b898ccd0818ddf30201"):
                raise ValueError(f"{code}: unknown image")
            node.text = "Population effect_MS = Population_MS / (Σᵢ₌₁ⁿ Population_MS) · GDP effect_MS = GDP_MS / (Σᵢ₌₁ⁿ GDP_MS)"
        # Flatten superscripts without turning powers of ten into ordinary digits.
        preceding = node.text
        for child in node:
            if (preceding and preceding[-1].isdigit() and child.get("class") == "superscript"
                    and child.text and child.text.isdecimal()):
                child.text = child.text.translate(str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹"))
            preceding = child.tail
    parents = {child: parent for parent in root.iter() for child in parent}
    by_id = {node.get("id"): node for node in root.iter() if node.get("id")}
    sections = {}
    for anchor, node in by_id.items():
        article = re.fullmatch(r"art_(\d+[a-z]?)", anchor)
        annex = re.fullmatch(r"anx_([IVX]+|1)", anchor)
        if not article and not annex:
            continue
        if article:
            identifier = article[1]
            heading = node.find("div[@class='eli-title']")
        else:
            identifier = "Anhang " + ("I" if annex[1] == "1" else annex[1])
            heading = node.find("p[@class='title-annex-2']")
            if heading is None:
                heading = node.findall("p[@class='title-annex-1']")[-1]
        if heading is None:
            raise ValueError(f"{code}: no heading for {anchor}")
        children = [c for c in node if c.get("class") not in
                    {"oj-ti-art", "eli-title", "title-article-norm", "title-annex-1", "title-annex-2"}]
        if oj:
            lines = [plain(p) for child in children for p in child.iter("p")]
        else:
            lines = [render(c) for c in children]
        local_ids = {n.get("id") for n in node.iter()}
        for link in dict.fromkeys(a.get("href", "") for a in node.iter("a")):
            if re.fullmatch(r"#E\d+", link) and link[1:] not in local_ids and link[1:] in by_id:
                lines.append(plain(parents[by_id[link[1:]]]))
        if identifier in sections or not any(lines):
            raise ValueError(f"{code}: duplicate or empty {identifier}")
        sections[identifier] = [plain(heading), "\n".join(filter(None, lines)), anchor]
    expected = {str(i) for i in range(1, law.last_article + 1)} | {"Anhang " + a for a in law.annexes}
    if code == "KI-VO":
        expected.update(INSERTED)
    if set(sections) != expected:
        raise ValueError(f"{code}: expected section set differs: {set(sections) ^ expected}")
    edition = "English Official Journal edition, May 22, 2024" if oj else "English consolidation, " + title.split("—")[-1].strip()
    return {"source": EURLEX + celex, "edition": edition, "sections": sections}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--cache", type=Path)
    source.add_argument("--save-raw", type=Path)
    args = parser.parse_args()
    if args.save_raw:
        args.save_raw.mkdir(parents=True, exist_ok=True)

    def get(filename, url):
        if args.cache:
            return (args.cache / filename).read_bytes()
        with urlopen(Request(url, headers={"Accept": "application/xhtml+xml,text/html"}), timeout=70) as response:
            payload = response.read()
        if args.save_raw:
            (args.save_raw / filename).write_bytes(payload)
        return payload

    national = {}
    tasks = []
    portal = read_xml(get("portal.html", TRANSLATIONS))
    for link in portal.findall(".//p/a"):
        label = link.find("abbr")
        if label is None or label.text not in set(NATIONAL) | {"BGB"}:
            continue
        slug = link.get("href").split("/")[0]
        if not re.fullmatch("englisch_[a-z0-9_]+", slug):
            raise ValueError(f"Unexpected translation path {slug}")
        url = urljoin(BASE, slug + "/" + slug + ".html")
        tasks.append((label.text, slug + ".html", url, label.get("title")))

    def federal(task):
        code, filename, url, title = task
        return code, {"source": url, "title": title, **national_index(code, get(filename, url))}
    with ThreadPoolExecutor(4) as pool:
        national.update(pool.map(federal, tasks))

    eu = {}
    for code, law in {**GEAS, "KI-VO": AI_ACT}.items():
        celex = RETURN_OJ if code == "RückkehrgrenzVO" else law.celex
        content = get(celex + ".xhtml", CELLAR + EU_MANIFESTS[celex][0])
        eu[code] = eu_book(code, law, celex, content)
    result = json.dumps({"national": national, "eu": eu}, ensure_ascii=False, separators=(",", ":"))
    (ROOT / "data/englische-gesetze.js").write_text(
        "// Built by scripts/import_english.py. English EU texts © European Union.\n"
        "window.ENGLISH_LEGAL_SOURCES = " + result.replace("</", "<\\/") + ";\n", encoding="utf-8")
    print(f"{len(national)} national titles, {sum(len(b['anchors']) for b in national.values())} anchors; "
          f"{len(eu)} EU acts, {sum(len(b['sections']) for b in eu.values())} articles and annexes.")


if __name__ == "__main__":
    main()
