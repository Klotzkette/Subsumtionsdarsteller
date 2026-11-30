"""Rebuild the law library from the official XML archives and HTML registers.

Python 3.9+ and Poppler pdftotext are required (GmbHG Anlage 1 is a PDF).
Run python3 scripts/import_gesetze.py to download the current sources.
For offline builds, --sources expects gesetz-hgb.zip, gesetz-hgb.html, etc.
"""
import argparse
import base64
import hashlib
import html.entities
import json
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, urljoin
from urllib.request import Request, urlopen
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
LAWS = {
    key: key.lower() for key in (
        "HGB", "GmbHG", "AktG", "InsO", "StaRUG", "ZPO", "StGB", "StPO",
        "GG", "VwVfG", "VwGO", "WpIG", "GWB",
    )
}
LAWS.update({"KWG": "kredwg", "ZAG": "zag_2018", "GwG": "gwg_2017", "UWG": "uwg_2004"})
COST_LAWS = {"RVG": "rvg", "GVG": "gvg", "GKG": "gkg_2004", "FamGKG": "famgkg",
             "GNotKG": "gnotkg", "JVEG": "jveg", "GvKostG": "gvkostg", "PatKostG": "patkostg", "PatG": "patg"}
LAWS.update(COST_LAWS)
PROCEDURE_LAWS = {key: key.lower() for key in ("ArbGG", "FGO", "SGG", "BVerfGG", "StVollzG", "FamFG")}
PROCEDURE_LAWS["OWiG"] = "owig_1968"
PROCEDURE_LAWS.update({"AO": "ao_1977", "SGB VI": "sgb_6", "KSchG": "kschg"})
LAWS.update(PROCEDURE_LAWS)
MIGRATION_LAWS = {
    "AufenthG": "aufenthg_2004", "AufenthV": "aufenthv", "AsylG": "asylvfg_1992",
    "AsylbLG": "asylblg", "FreizügG/EU": "freiz_gg_eu_2004", "StAG": "stag",
    "AZRG": "azrg", "BeschV": "beschv_2013", "IntV": "intv",
}
CARE_LAWS = {
    "SGB I": "sgb_1", "SGB V": "sgb_5", "SGB IX": "sgb_9_2018", "SGB X": "sgb_10",
    "SGB XI": "sgb_11", "SGB XII": "sgb_12", "WBVG": "wbvg", "PflegeZG": "pflegezg",
    "FPfZG": "fpfzg", "PflBG": "pflbg",
}
LAWS.update(MIGRATION_LAWS)
LAWS.update(CARE_LAWS)
LAWS.update({"WEG": "woeigg", "AGG": "agg"})
PROPERTY_LAWS = {
    "MarkenG": "markeng", "DesignG": "geschmmg_2004", "MaBV": "gewo_34cdv",
    "AbschlagsV": "abschlagsv", "HOAI": "hoai_2013", "BetrKV": "betrkv",
    "HeizkostenV": "heizkostenv", "WoFlV": "woflv", "WiStG": "wistrg_1954",
    "EGBGB": "bgbeg",
}
LAWS.update(PROPERTY_LAWS)

# § 255e SGB VI. The four formula images have no alternative text in the XML.
# Matching by content ensures an amendment cannot silently retain the old formula.
FORMULAS = {
    "f23cfbb2d1e5ada8634e52394b87263bd1dd0dfe1018232efbfc8f1995c6ce8f":
        "ARₜ⁴⁸ = (0,48 × vDEₜ) / (NQₜ^{SR} × 45 × 12)",
    "c662c006f8afe3647d23ee3f715fab151237e6b182e1660c1747d17a7ffe753a": "ARₜ⁴⁸",
    "c587c8f0985ee2a402f001962780f0cbbb8128a12d321440ff2922f09554fe15": "vDEₜ",
    "210a12efb6e405139988795798b9bc9ef0ab501a388a81af835fd7599eec6ab6": "NQₜ^{SR}",
    # §§ 231, 232 SGB IX use the same official quotient image.
    "c270ee9bee3d0254985c8fbacfd8dd8ccf54847d804e70909963eb499129658a":
        "(nach Nummer 1 errechnete Zahl / nach Nummer 2 errechnete Zahl) × 100",
    # § 9 Abs. 3 HeizkostenV. Keep both the searchable text and official graphic.
    "cd8dc29fddb5f16a844e74fe84fae68c63563e64c9c1723ed1ee065ab5a6d0bd": "B = Q / Hᵢ",
}
BASE = "https://www.gesetze-im-internet.de/"
UVGO_SOURCE = "https://www.verwaltungsvorschriften-im-internet.de/bsvwvbund_02022017_IB6261902.htm"
UVGO_FEDERAL = ("https://www.bundesanzeiger.de/pub/publication/B6gZFxRfXU5eOardtHx/content/"
                "B6gZFxRfXU5eOardtHx/BAnz%20AT%2018.06.2026%20B3.pdf")
# These sections are displayed with their former wording in the consolidated text.
VOID = {("StGB", "217"): "BVerfGE v. 26.2.2020 I 525"}
PROVISION = re.compile(r"(§|Art)\s+(\d+[a-z]*)")
DELETED = re.compile(r"\(?\s*weggefallen\s*\)?|[-–—\s]+")


class Register(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = set()
        self.by_document = {}
        self.current_document = None

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            attributes = dict(attrs)
            name, href = attributes.get("name"), attributes.get("href")
            if name and name.startswith("BJ"):
                self.current_document = name
            if href:
                self.targets.add(href)
                if self.current_document and href.endswith(".html"):
                    self.by_document[self.current_document] = href
                    self.current_document = None


def compact(text):
    return "\n".join(" ".join(line.split()) for line in text.splitlines() if line.strip())


def render(element, footnotes, archive, tables=None):
    if element is None:
        return ""
    if element.tag == "table" and tables is not None:
        table = collect_table(element, footnotes, archive)
        index = len(tables)
        tables.append(table)
        return f"\n{{{{TABLE-{index}}}}}\n"
    if element.tag == "IMG":
        digest = hashlib.sha256(archive.read(element.attrib["SRC"])).hexdigest()
        return FORMULAS[digest]
    if element.tag == "FILE":
        filename = element.attrib["SRC"]
        if not filename.lower().endswith(".pdf"):
            raise ValueError(f"Unsupported embedded norm text {filename}")
        converted = subprocess.run(["pdftotext", "-layout", "-", "-"], check=True,
                                   input=archive.read(filename), stdout=subprocess.PIPE)
        return "\n" + converted.stdout.decode("utf-8") + "\n"
    if element.tag == "FnR":
        return footnotes.get(element.get("ID"), "")
    result = element.text or ""
    for child in element:
        if child.tag in ("P", "DT", "BR", "row", "pre"):
            result += "\n"
        if child.tag == "Footnote":
            result += "\n" + child.get("FnZ", "") + " "
        result += render(child, footnotes, archive, tables)
        if child.tag in ("DT", "entry"):
            result += " "
        if child.tag in ("DL", "row", "table"):
            result += "\n"
        result += child.tail or ""
    return result


def collect_table(element, footnotes, archive):
    """Resolve CALS spans against column numbers, including inherited row spans."""
    group, = element.findall("tgroup")
    columns = int(group.attrib["cols"])
    names = {col.attrib["colname"]: int(col.get("colnum", pos))
             for pos, col in enumerate(group.findall("colspec"), 1)}
    label = " ".join(render(element.find("Title"), footnotes, archive).split())
    table = {"columns": columns, "rows": []}
    if label:
        table["label"] = label
    for section in group:
        if section.tag not in ("thead", "tbody", "tfoot"):
            continue
        occupied_through = {}
        for index, row in enumerate(section.findall("row")):
            cells = []
            next_column = 1
            for entry in row.findall("entry"):
                while occupied_through.get(next_column, -1) >= index:
                    next_column += 1
                start_name = entry.get("namest") or entry.get("colname")
                start = names[start_name] if start_name else next_column
                end = names[entry.get("nameend")] if entry.get("nameend") else start
                extra_rows = int(entry.get("morerows", 0))
                # RVG VV Teil 1 contains a continuation row already occupied by
                # three inherited header spans and a single empty placeholder.
                if next_column > columns and not start_name and not compact(render(entry, footnotes, archive)):
                    continue
                if not (next_column <= start <= end <= columns):
                    raise ValueError(f"Invalid CALS column in {label}: {entry.attrib}")
                for col in range(start, end + 1):
                    if occupied_through.get(col, -1) >= index:
                        raise ValueError(f"Overlapping CALS cells in {label}: {entry.attrib}")
                    occupied_through[col] = index + extra_rows
                next_column = end + 1
                cells.append({"column": start, "colspan": end - start + 1, "rowspan": extra_rows + 1,
                              "text": compact(render(entry, footnotes, archive))})
            header = section.tag == "thead" or (index == 0 and cells and cells[0]["text"] == "Nr.")
            table["rows"].append({"header": bool(header), "cells": cells})
    return table


def expand_tables(text, tables):
    """Insert complete delimited rows in plain text and record their exact location."""
    lines = []
    since_table = []
    for line in text.splitlines():
        ref = re.fullmatch(r"\{\{TABLE-(\d+)\}\}", line)
        if not ref:
            lines.append(line)
            since_table.append(line)
            continue
        table = tables[int(ref[1])]
        if "label" in table:
            lines.append(table["label"])
        else:
            for i in range(len(since_table) - 1, -1, -1):
                if re.match(r"^(?:Teil|Abschnitt) [0-9]+\b", since_table[i]):
                    table["label"] = " ".join(since_table[i:])
                    break
        table["startLine"] = len(lines)
        table["lineCount"] = len(table["rows"])
        for row in table["rows"]:
            values = [""] * table["columns"]
            for cell in row["cells"]:
                values[cell["column"] - 1] = " ".join(cell["text"].split())
            lines.append(" | ".join(values))
        since_table = []
    return "\n".join(lines)


def label_care_modules(text, tables):
    """Name the instrument tables using the original six module headings."""
    by_line = {table["startLine"]: table for table in tables}
    module, number = "", 0
    for line_num, line in enumerate(text.splitlines()):
        if re.match(r"Modul [1-6]: ", line):
            module, number = line, 0
        if line_num in by_line and module:
            number += 1
            by_line[line_num]["label"] = f"{module} · Tabelle {number}"


def extract(law, slug, files):
    origin = urljoin(BASE, slug + "/")
    register = Register()
    register.feed((files / f"gesetz-{slug}.html").read_text(encoding="utf-8", errors="replace"))
    with ZipFile(files / f"gesetz-{slug}.zip") as archive:
        xml_name, = [n for n in archive.namelist() if n.endswith(".xml")]
        xml = archive.read(xml_name)
        root = ET.fromstring(xml)
        meta = root[0].find("metadaten")
        build = datetime.strptime(root.attrib["builddate"], "%Y%m%d%H%M%S")
        changes = [" ".join(s.itertext()).strip() for s in meta.findall("standangabe/standkommentar")]
        result = {
            "title": " ".join(meta.find("langue").itertext()).strip(),
            "source": origin, "xml": urljoin(origin, "xml.zip"), "build": build.isoformat(),
            "stand": " · ".join(changes + ["XML vom " + build.strftime("%d.%m.%Y")]),
            "sha256Xml": hashlib.sha256(xml).hexdigest(), "norms": [],
        }
        if law == "EGBGB":
            result["unit"] = "Art."
        sections = {}
        path = ""
        for entry in root:
            md = entry.find("metadaten")
            identifier = md.findtext("enbez", "").strip()
            heading = md.find("gliederungseinheit")
            article_heading = False
            if heading is not None and (law != "EGBGB" or not identifier):
                key = heading.findtext("gliederungskennzahl")
                labels = [" ".join("".join(e.itertext()).split())
                          for e in (heading.find("gliederungsbez"), heading.find("gliederungstitel"))
                          if e is not None]
                sections[key] = " · ".join(filter(None, labels))
                path = " / ".join(sections[key[:i]] for i in range(3, len(key) + 1, 3) if key[:i] in sections)
                # EGBGB standalone articles carry provision text in the heading record.
                # Sections within an article have their own document and repeat the heading metadata.
                if law == "EGBGB" and PROVISION.fullmatch(heading.findtext("gliederungsbez", "")):
                    article_heading = True
                    identifier = heading.findtext("gliederungsbez")
                else:
                    continue
            if identifier in ("", "Inhaltsübersicht", "Inhaltsverzeichnis", "Schlussformel") or (identifier == "Eingangsformel" and law != "GG"):
                continue
            number = PROVISION.fullmatch(identifier)
            refs = {e.get("ID"): e.get("FnZ", "") for e in entry.findall(".//Footnote")}
            title_node = heading.find("gliederungstitel") if article_heading else md.find("titel")
            title = " ".join(render(title_node, refs, archive).split())
            tables = [] if law in COST_LAWS or law in PROCEDURE_LAWS or law in CARE_LAWS or law in MIGRATION_LAWS or law in PROPERTY_LAWS else None
            # The large graphic specimens of official documents are published with the
            # individual annex. Preserve their positions and give a direct source for each.
            originals = []
            if law == "AufenthV" and identifier.startswith("Anlage "):
                for i, image in enumerate(entry.findall("textdaten/text/Content//IMG"), 1):
                    match = re.fullmatch(r"(bgbl\d+_\d{4})_(.+\.jpg)", image.attrib["SRC"])
                    if not match or image.attrib["SRC"] not in archive.namelist():
                        raise ValueError(f"Review document specimen in {law} {identifier}")
                    url = urljoin(BASE, "normengrafiken/" + match[1] + "/" + match[2])
                    label = f"Amtliches Muster · Abbildung {i}"
                    originals.append({"text": label, "url": url})
                    image.tag = "span"
                    image.text = f"[{label}; Original in der verlinkten amtlichen Anlage]"
            text = compact(render(entry.find("textdaten/text/Content"), refs, archive, tables))
            if tables:
                text = expand_tables(text, tables)
                if law == "SGB XI" and identifier == "Anlage 1":
                    label_care_modules(text, tables)
                elif law == "SGB XI" and identifier == "Anlage 2" and len(tables) == 1:
                    tables[0].setdefault("label", title)
            if DELETED.fullmatch(title) or DELETED.fullmatch(text) or (not text and title.endswith("(weggefallen)")):
                continue
            if identifier.startswith("(XXXX)") and text in ("", "(Änderungsvorschriften)"):
                continue
            if article_heading and not text:
                continue
            # These two end provisions are published with a caption only.
            if law == "HeizkostenV" and (identifier, title) in (
                    ("§ 13", "(Berlin-Klausel)"), ("§ 14", "(Inkrafttreten)")) and not text:
                continue
            if not text:
                raise ValueError(f"Missing full text for {law} {identifier}")
            if number:
                norm_id = number[2]
                target = ("art_" if number[1] == "Art" else "__") + norm_id + ".html"
                if article_heading:
                    target = xml_name.removesuffix(".xml") + ".html#" + entry.attrib["doknr"]
                elif law == "EGBGB":
                    article = PROVISION.fullmatch(heading.findtext("gliederungsbez", ""))
                    if not article or article[1] != "Art":
                        raise ValueError(f"Missing parent article for EGBGB {identifier}")
                    norm_id = f"{article[2]} {identifier}"
                    target = register.by_document[entry.attrib["doknr"]]
                subpath = path
            elif identifier in ("Präambel", "Eingangsformel"):
                norm_id = identifier
                target = "pr_ambel.html" if identifier == "Präambel" else "eingangsformel.html"
                subpath = result["title"]
            elif re.fullmatch(r"Anlage(?: (?:\d+[a-z]*|[A-Z]+\d*[a-z]*))?|Anhang(?: EV| [IVX]+)?", identifier):
                norm_id = identifier
                target = identifier.lower().replace(" ", "_") + ".html"
                subpath = "Anlagen und Anhänge"
                if law in MIGRATION_LAWS or law in CARE_LAWS or law == "EGBGB":
                    # In BeschV and SGB XII, two entries share the designation "Anlage".
                    # The official HTML register resolves each document id to its own page.
                    target = register.by_document[entry.attrib["doknr"]]
                    if law == "SGB XII" and identifier == "Anlage":
                        relation = re.match(r"\(zu (§ \d+)\)", title)
                        if relation is None:
                            raise ValueError(f"Review annex in {law}: {title}")
                        norm_id += " zu " + relation[1]
            else:
                raise ValueError(f"Unexpected provision {law} {identifier!r}")
            if target not in register.targets:
                raise ValueError(f"No official index link for {law} {identifier}")
            note = compact(render(entry.find("textdaten/fussnoten"), refs, archive))
            if (law, norm_id) in VOID:
                if VOID[law, norm_id] not in note or "nichtig" not in note:
                    raise ValueError(f"Review validity of {law} {identifier}")
                continue
            footnotes = compact(render(entry.find("textdaten/text/Footnotes"), refs, archive))
            norm = {"id": norm_id, "title": title or "Ohne amtliche Überschrift",
                    "text": text, "url": urljoin(origin, target), "path": subpath or result["title"]}
            images = entry.findall("textdaten/text/Content//IMG")
            if images:
                norm["figures"] = [
                    {"text": render(img, refs, archive), "data": "data:image/jpeg;base64," +
                     base64.b64encode(archive.read(img.attrib["SRC"])).decode("ascii")} for img in images
                ]
            if originals:
                norm["figures"] = originals
            if tables:
                norm["tables"] = tables
            if note or footnotes:
                norm["note"] = "\n".join(filter(None, (note, footnotes)))
            result["norms"].append(norm)
        ids = [n["id"] for n in result["norms"]]
        if not ids or len(ids) != len(set(ids)):
            raise ValueError(f"Empty catalog or duplicate IDs in {law}")
        return result


def read_uvgo(path):
    # The federal publisher combines the text, a TOC and a separate explanatory
    # notice in one XHTML document. Centered headings distinguish operative §§.
    raw = path.read_bytes()
    xhtml = re.sub(r"&([A-Za-z][A-Za-z0-9]*);",
                   lambda m: f"&#{html.entities.name2codepoint[m[1]]};", raw.decode("latin1"))
    document = ET.fromstring(xhtml)
    for node in document.iter():
        node.tag = node.tag.rsplit("}", 1)[-1]
    body = document.find(".//div[@lang='de']")

    def body_text(node):
        value = node.text or ""
        for child in node:
            if child.tag in ("br", "dt", "dl"):
                value += "\n"
            value += body_text(child)
            if child.tag == "dt":
                value += " "
            value += child.tail or ""
        return value

    sections, norms = [], []
    current = None
    for element in body:
        content = compact(body_text(element))
        label = " ".join(content.split())
        if not label:
            continue
        centered = "text-align:center" in element.get("style", "")
        if centered and label.startswith("Bekanntmachung der Erläuterungen"):
            break
        if centered and re.match(r"^(?:Unterabschnitt|Abschnitt) \d+ ", label):
            sections = [label] if label.startswith("Abschnitt") else sections[:1] + [label]
            current = None
            continue
        heading = re.fullmatch(r"§ (\d+) (.+)", label) if centered else None
        if heading:
            current = dict(id=heading[1], title=heading[2], text="", path=" / ".join(sections))
            norms.append(current)
        elif current is not None:
            current["text"] += ("\n" if current["text"] else "") + content
    publication = "BAnz AT 07.02.2017 B1, ber. BAnz AT 08.02.2017 B1"
    if publication not in " ".join(" ".join(body.itertext()).split()):
        raise ValueError("UVgO publication changed; review the current legal source.")
    if [n["id"] for n in norms] != list(map(str, range(1, 55))):
        raise ValueError("Review UVgO numbering or amendments before importing.")
    for norm in norms:
        if not norm["path"] or not norm["text"]:
            raise ValueError(f"Incomplete UVgO § {norm['id']}")
        first_words = " ".join(norm["text"].splitlines()[0].split()[:15])
        norm["url"] = UVGO_SOURCE + "#:~:text=" + quote(first_words, safe="")
        if norm["id"] in ("8", "12"):
            norm["note"] = ("Für Bundesvergaben und die in Ziffer II erfassten Zuwendungsempfänger "
                            "sind die Abweichenden Verwaltungsvorschriften zur Nutzung von "
                            "Verhandlungsvergaben auf Bundesebene zu berücksichtigen "
                            "(BAnz AT 18.06.2026 B3). " + UVGO_FEDERAL)
        if norm["id"] == "14":
            norm["note"] = ("Die Wertgrenze richtet sich nach den einschlägigen haushaltsrechtlichen "
                            "Bestimmungen für Bund oder Land. Für Direktaufträge des Bundes ist "
                            "§ 55 BHO in seiner jeweils geltenden Fassung maßgeblich.")
    return {"title": "Unterschwellenvergabeordnung", "source": UVGO_SOURCE,
            "stand": "Ausgabe 2017 (" + publication + "). Maßgeblich sind der haushaltsrechtliche "
                     "Anwendungsbefehl und Abweichungen des jeweiligen Bundes- oder Landesrechts.",
            "sha256Html": hashlib.sha256(raw).hexdigest(), "norms": norms}


def download(slug, directory):
    for ext, resource in (("zip", "xml.zip"), ("html", "index.html")):
        url = urljoin(BASE, f"{slug}/{resource}")
        req = Request(url, headers={"User-Agent": "Subsumtionsdarsteller/1.0 Normkatalog"})
        with urlopen(req, timeout=90) as response:
            (directory / f"gesetz-{slug}.{ext}").write_bytes(response.read())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sources", type=Path, help="Directory of previously downloaded archives and indexes")
    parser.add_argument("--only", nargs="+", choices=[*LAWS, "UVgO"],
                        help="Update selected laws in the existing library")
    args = parser.parse_args()
    output = ROOT / "data" / "gesetze.js"
    laws = {}
    if args.only:
        source = output.read_text(encoding="utf-8")
        laws = json.loads(source.split("window.GESETZE = ", 1)[1].removesuffix(";\n"))
    selected = args.only or [*LAWS, "UVgO"]
    with tempfile.TemporaryDirectory() as temp:
        files = args.sources or Path(temp)
        for law, slug in LAWS.items():
            if law not in selected:
                continue
            if not args.sources:
                download(slug, files)
            laws[law] = extract(law, slug, files)
            print(f"{law}: {len(laws[law]['norms'])}")
        if "UVgO" in selected:
            uvgo_file = files / "gesetz-uvgo.html"
            if not args.sources:
                with urlopen(UVGO_SOURCE, timeout=90) as response:
                    uvgo_file.write_bytes(response.read())
            laws["UVgO"] = read_uvgo(uvgo_file)
            print(f"UVgO: {len(laws['UVgO']['norms'])}")
    # One provision per line keeps new revisions reviewable in git.
    def dump(obj):
        return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    lines = ["// Generated by scripts/import_gesetze.py from official German federal sources.", "window.GESETZE = {"]
    if set(laws) != {*LAWS, "UVgO"}:
        raise ValueError("Incomplete or unrecognized law library. Run a full import.")
    for idx, law in enumerate([*LAWS, "UVgO"]):
        record = laws[law]
        norms = record.pop("norms")
        lines.append(dump(law) + ":" + dump(record)[:-1] + ',"norms":[')
        lines.append(",\n".join(map(dump, norms)))
        lines.append("]}" + ("," if idx < len(laws) - 1 else ""))
    lines.append("};")
    output.write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
