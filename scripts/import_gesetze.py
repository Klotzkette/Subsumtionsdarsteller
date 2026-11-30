"""Rebuild the law library from the official XML archives and HTML registers.

Python 3.9+ and Poppler pdftotext are required (GmbHG Anlage 1 is a PDF).
Run python3 scripts/import_gesetze.py to download the current sources.
For offline builds, --sources expects gesetz-hgb.zip, gesetz-hgb.html, etc.
"""
import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin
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
BASE = "https://www.gesetze-im-internet.de/"
# These sections are displayed with their former wording in the consolidated text.
VOID = {("StGB", "217"): "BVerfGE v. 26.2.2020 I 525"}
PROVISION = re.compile(r"(§|Art)\s+(\d+[a-z]*)")
DELETED = re.compile(r"\(?\s*weggefallen\s*\)?|[-–—\s]+")


class Register(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = set()

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.targets.add(dict(attrs).get("href"))


def compact(text):
    return "\n".join(" ".join(line.split()) for line in text.splitlines() if line.strip())


def render(element, footnotes, archive):
    if element is None:
        return ""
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
        result += render(child, footnotes, archive)
        if child.tag in ("DT", "entry"):
            result += " "
        if child.tag in ("DL", "row", "table"):
            result += "\n"
        result += child.tail or ""
    return result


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
        sections = {}
        path = ""
        for entry in root:
            md = entry.find("metadaten")
            heading = md.find("gliederungseinheit")
            if heading is not None:
                key = heading.findtext("gliederungskennzahl")
                labels = [" ".join("".join(e.itertext()).split())
                          for e in (heading.find("gliederungsbez"), heading.find("gliederungstitel"))
                          if e is not None]
                sections[key] = " · ".join(filter(None, labels))
                path = " / ".join(sections[key[:i]] for i in range(3, len(key) + 1, 3))
                continue
            identifier = md.findtext("enbez", "").strip()
            if identifier in ("", "Inhaltsübersicht") or (identifier == "Eingangsformel" and law != "GG"):
                continue
            number = PROVISION.fullmatch(identifier)
            refs = {e.get("ID"): e.get("FnZ", "") for e in entry.findall(".//Footnote")}
            title = " ".join(render(md.find("titel"), refs, archive).split())
            text = compact(render(entry.find("textdaten/text/Content"), refs, archive))
            if DELETED.fullmatch(title) or DELETED.fullmatch(text):
                continue
            if identifier.startswith("(XXXX)") and text in ("", "(Änderungsvorschriften)"):
                continue
            if not text:
                raise ValueError(f"Missing full text for {law} {identifier}")
            if number:
                norm_id = number[2]
                target = ("art_" if number[1] == "Art" else "__") + norm_id + ".html"
                subpath = path
            elif identifier in ("Präambel", "Eingangsformel"):
                norm_id = identifier
                target = "pr_ambel.html" if identifier == "Präambel" else "eingangsformel.html"
                subpath = result["title"]
            elif re.fullmatch(r"Anlage(?: \d+)?|Anhang(?: EV| [IVX]+)?", identifier):
                norm_id = identifier
                target = identifier.lower().replace(" ", "_") + ".html"
                subpath = "Anlagen und Anhänge"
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
            if note or footnotes:
                norm["note"] = "\n".join(filter(None, (note, footnotes)))
            result["norms"].append(norm)
        ids = [n["id"] for n in result["norms"]]
        if not ids or len(ids) != len(set(ids)):
            raise ValueError(f"Empty catalog or duplicate IDs in {law}")
        return result


def download(slug, directory):
    for ext, resource in (("zip", "xml.zip"), ("html", "index.html")):
        url = urljoin(BASE, f"{slug}/{resource}")
        req = Request(url, headers={"User-Agent": "Subsumtionsdarsteller/1.0 Normkatalog"})
        with urlopen(req, timeout=90) as response:
            (directory / f"gesetz-{slug}.{ext}").write_bytes(response.read())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sources", type=Path, help="Directory of previously downloaded archives and indexes")
    args = parser.parse_args()
    laws = {}
    with tempfile.TemporaryDirectory() as temp:
        files = args.sources or Path(temp)
        for law, slug in LAWS.items():
            if not args.sources:
                download(slug, files)
            laws[law] = extract(law, slug, files)
            print(f"{law}: {len(laws[law]['norms'])}")
    # One provision per line keeps new revisions reviewable in git.
    def dump(obj):
        return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    lines = ["// Generated by scripts/import_gesetze.py from Gesetze im Internet.", "window.GESETZE = {"]
    for idx, (law, record) in enumerate(laws.items()):
        norms = record.pop("norms")
        lines.append(dump(law) + ":" + dump(record)[:-1] + ',"norms":[')
        lines.append(",\n".join(map(dump, norms)))
        lines.append("]}" + ("," if idx < len(laws) - 1 else ""))
    lines.append("};")
    (ROOT / "data" / "gesetze.js").write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
