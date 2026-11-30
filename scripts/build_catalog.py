"""Build the native GitHub Markdown edition from the bundled offline catalog."""
import json
import re
from collections import defaultdict
from itertools import groupby
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "katalog"
APP = "https://klotzkette.github.io/Subsumtionsdarsteller/"
REFERENCE = re.compile(r"§{1,2}\s+(\d+[a-z]*)(?!\w)")
# A reference to another enactment can have many intervening subdivisions.
# Leave entire lines containing such indicators untouched.
LEGAL_NAME = re.compile(r"(?:gesetz|gesetzbuch|verordnung|ordnung|übereinkommen|richtlinie|"
                        r"übereinkunft|abkommen|staatsvertrag|satzung|konvention)", re.I)
ABBREVIATION = re.compile(r"\b[A-ZÄÖÜ]{2,}[A-Za-z]*\b")


def paragraph(value, locations, current_page):
    # Escape markers whose literal spelling GitHub Markdown would change.
    value = value.replace("\\", "\\\\").replace("*", r"\*").replace("[", r"\[")
    value = re.sub(r"^(\d+)\.", r"\1\\.", value)
    if LEGAL_NAME.search(value) or ABBREVIATION.search(value) or "Artikel " in value:
        return value

    def link(match):
        target = match[1]
        if target not in locations:
            return match[0]
        page = locations[target]
        rel = "" if current_page == page else page
        return f"[{match[0]}]({rel}#p-{target})"

    return REFERENCE.sub(link, value)


def flatten(value):
    return " ".join(value.split())


def split_path(norm):
    return tuple(flatten(label) for label in norm["path"].split(" / "))


def blocks(section):
    # Keep short chapters together. For long sections, start new pages at chapter
    # boundaries when possible and limit very long chapters to 60 paragraphs.
    block = []
    for _, group in groupby(section, key=split_path):
        chapter = list(group)
        if len(block) + len(chapter) > 60 and block:
            yield block
            block = []
        for index in range(0, len(chapter), 60):
            block.extend(chapter[index:index + 60])
            if len(block) == 60:
                yield block
                block = []
    if block:
        yield block


def write(path, lines):
    (OUT / path).write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")


def law_registers(bgb_registers):
    source = (ROOT / "data" / "gesetze.js").read_text(encoding="utf-8")
    laws = json.loads(source.split("window.GESETZE = ", 1)[1].removesuffix(";\n"))
    for filename in ("geas-gesetze.js", "ki-gesetz.js"):
        eu_source = (ROOT / "data" / filename).read_text(encoding="utf-8")
        eu_json = eu_source.split("Object.assign(window.GESETZE,", 1)[1].strip().removesuffix(");")
        laws.update(json.loads(eu_json))
    scopes = {
        "Zivil- und Wirtschaftsrecht": ("EGBGB", "WEG", "AGG", "HGB", "GmbHG", "AktG", "InsO", "StaRUG", "ZPO", "UWG", "GWB",
                                       "MarkenG", "DesignG", "MaBV", "AbschlagsV", "HOAI", "BetrKV", "HeizkostenV", "WoFlV",
                                       "RVG", "GVG", "GKG", "FamGKG", "GNotKG", "JVEG", "GvKostG", "ArbGG", "FamFG", "KSchG",
                                       "PatG", "PatKostG", "WBVG", "PflegeZG", "FPfZG"),
        "Strafrecht und Strafprozess": ("StGB", "StPO", "OWiG", "StVollzG", "WiStG"),
        "Öffentliches Recht und Finanzaufsicht": ("GG", "VwVfG", "VwGO", "KWG", "ZAG", "WpIG", "KI-VO",
                                                 "FGO", "SGG", "BVerfGG", "UVgO", "AO", "SGB VI", "AufenthG", "AufenthV", "AsylG", "AsylbLG",
                                                 "FreizügG/EU", "StAG", "AZRG", "BeschV", "IntV", "AsylVfVO",
                                                 "AnerkennungsVO", "AMMVO", "ScreeningVO", "ScreeningÄndVO",
                                                 "EurodacVO", "RückkehrgrenzVO", "KrisenVO", "AufnahmeRL", "NeuansiedlungsVO",
                                                 "SGB I", "SGB V", "SGB IX", "SGB X",
                                                 "SGB XI", "SGB XII", "PflBG"),
        "Geldwäscheprävention": ("GwG",),
    }
    if sorted(key for keys in scopes.values() for key in keys) != sorted(laws):
        raise ValueError("Jedes Gesetz muss einem Prüfbereich zugeordnet sein.")
    contents = ["# Normkatalog", "", "Wähle einen Prüfbereich und ein Gesetz. "
                "Die Normlinks öffnen die jeweilige Vorschrift in der Klickprüfung.", "",
                f"[Wohnungseigentumsrecht als Fall öffnen]({APP}#weg) · [Gleichbehandlungsrecht als Fall öffnen]({APP}#agg)", "",
                f"[KI-Verordnung als Fall öffnen]({APP}#ki-vo) · [GEAS als Fall öffnen]({APP}#geas)", "",
                f"[Migrationsrecht als Fall öffnen]({APP}#migration) · [Pflegerecht als Fall öffnen]({APP}#pflege)", ""]
    for scope, keys in scopes.items():
        contents.extend(["## " + scope, ""])
        if "HGB" in keys:
            contents.extend(["### Bürgerliches Gesetzbuch (BGB)", "", *bgb_registers, "",
                             "### Weitere Gesetze", ""])
        for key in keys:
            law = laws[key]
            page = f"gesetz-{key.lower().replace(' ', '-').replace('/', '-')}.md"
            contents.append(f"- [{key} · {law['title']}]({page})")
            rows = [f"# {key} · {law['title']}", "", f"[Zum Normkatalog](README.md) · {scope}", "",
                    "Ein Klick auf eine Vorschrift öffnet die zugehörige Prüfung.", ""]
            if any(n["title"] == "Ohne amtliche Überschrift" for n in law["norms"]):
                rows.extend(["Bei Vorschriften ohne amtliche Überschrift steht der Anfang des "
                             "Normtexts in Anführungszeichen.", ""])
            rows.extend([f"{law['stand'].rstrip('.')}. [Amtlicher Datenbestand]({law['source']})", ""])
            for chapter, entries in groupby(law["norms"], key=lambda n: n["path"]):
                rows.extend(["## " + flatten(chapter), ""])
                for norm in entries:
                    number = norm["id"]
                    prefix = ("Art. " if key == "GG" or law.get("unit") == "Art." else "§ ") if number[0].isdigit() else ""
                    title = flatten(norm["title"])
                    if title == "Ohne amtliche Überschrift":
                        excerpt = flatten(norm["text"])
                        if len(excerpt) > 86:
                            excerpt = excerpt[:86].rsplit(" ", 1)[0] + " …"
                        title = f"„{excerpt}“"
                    title = re.sub(r"([\\*\[\]_`])", r"\\\1", title)
                    jump = f"{APP}#{quote(key, safe='')}:{quote(number, safe='')}"
                    rows.append(f"- [{prefix}{number} · {title}]({jump}) · [Normtext]({norm['url']})")
                rows.append("")
            rows.append("[Zum Normkatalog](README.md)")
            write(page, rows)
        contents.append("")
    contents.extend(["[BGB-Quellenstand und Datenherkunft](../data/README.md) · "
                     "[Zur Projektübersicht](../README.md)"])
    write("README.md", contents)
    print(f"{len(laws)} weitere Register mit {sum(len(l['norms']) for l in laws.values())} Einträgen")


def main():
    source = (ROOT / "data" / "norms.js").read_text(encoding="utf-8")
    norms = json.loads(source.split("window.BGB_NORMS = ", 1)[1].removesuffix(";\n"))
    pages, locations, books = {}, {}, defaultdict(list)
    for _, section in groupby(norms, lambda n: split_path(n)[:2]):
        for block in blocks(section):
            page = f"ab-{block[0]['id']}.md"
            pages[page] = block
            for n in block:
                locations[n["id"]] = page
            books[block[0]["book"]].extend(block)
    OUT.mkdir(exist_ok=True)
    catalog = []
    for book, entries in books.items():
        label = split_path(entries[0])[0]
        book_file = f"buch-{book}.md"
        catalog.append(f"- [{label}]({book_file}) · {len(entries)} Vorschriften")
        listing = [f"# {label}", "", "[Zum Normkatalog](README.md)", ""]
        for chapter, group in groupby(entries, key=split_path):
            listing.extend(["## " + " / ".join(chapter[1:]), ""])
            listing.extend(f"- [§ {n['id']} · {flatten(n['title'])}]({locations[n['id']]}#p-{n['id']})"
                           for n in group)
            listing.append("")
        write(book_file, listing)
    law_registers(catalog)

    for page, entries in pages.items():
        book = entries[0]["book"]
        path = split_path(entries[0])
        lines = [f"# {path[1]} · §§ {entries[0]['id']} bis {entries[-1]['id']}", "",
                 f"[{path[0]}](buch-{book}.md) · [Normkatalog](README.md)", ""]
        for chapter, group in groupby(entries, key=split_path):
            if chapter[2:]:
                lines.extend(["## " + " / ".join(chapter[2:]), ""])
            for n in group:
                number = n["id"]
                lines.extend([f'<a name="p-{number}"></a>', "",
                              f"### § {number} · {flatten(n['title'])}", "",
                              f"[Prüfung öffnen]({APP}#{number}) · "
                              f"[Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__{number}.html)",
                              ""])
                for line in n["text"].splitlines():
                    lines.extend([paragraph(line, locations, page), ""])
        lines.append(f"[Zurück zu {path[0]}](buch-{book}.md)")
        write(page, lines)

    # Remove only obsolete generated ranges after a legislative update.
    for stale in OUT.glob("ab-*.md"):
        if stale.name not in pages:
            stale.unlink()
    print(f"{len(norms)} Normen, {len(pages)} Textseiten, {len(books)} Buchregister")


if __name__ == "__main__":
    main()
