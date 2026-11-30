"""Build the native GitHub Markdown edition from the bundled offline catalog."""
import json
import re
from collections import defaultdict
from itertools import groupby
from pathlib import Path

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
    catalog = ["# BGB-Normkatalog", "",
               "Wähle ein Buch und anschließend eine Vorschrift. Am Normtext führt "
               "„Prüfung öffnen“ zum interaktiven Subsumtionsbaum.", ""]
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
    catalog.extend(["", "[Quellenstand und Datenherkunft](../data/README.md) · "
                     "[Zur Projektübersicht](../README.md)"])
    write("README.md", catalog)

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
