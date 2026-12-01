"""Exercise the AI Act and GEAS transition rules in Chromium using Python Playwright.

python scripts/ki-geas-browser-test.py --root . --offline /path/to/Subsumtionsdarsteller.html
Set CHROMIUM_BIN to override system Chromium.
"""
import argparse
import os
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


ENTRY = "https://pruefer.test/Subsumtionsdarsteller/index.html"


def check_width(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def reveal(field):
    closed_parents = field.locator("xpath=ancestor::details[not(@open)]")
    while closed_parents.count():
        closed_parents.first.locator(":scope > summary").click()


def select_case(page, slug, domain, title):
    page.goto(ENTRY + "#" + slug)
    expect(page.locator("#grundlagen-area")).to_have_value(domain)
    menu = page.locator("#grundlagen-rule")
    preview = page.locator("#grundlagen-vorschau")
    if domain == "ki":
        expect(preview).to_contain_text("2. Dezember 2027")
        expect(preview).to_contain_text("2. August 2028")
    else:
        expect(preview).to_contain_text("Einreichung")
        expect(preview).to_contain_text("Registrierung")
    expect(page.locator("#grundlagen-open")).to_be_disabled()
    option = menu.locator("option").filter(has_text=title)
    expect(option).to_have_count(1)
    menu.select_option(option.get_attribute("value"))
    check_width(page)
    button = page.locator("#grundlagen-open")
    button.focus()
    page.keyboard.press("Enter")
    expect(page.locator("#case-workspace")).to_be_visible()
    expect(page.locator("#fallgrundlagen-rule option:checked")).to_contain_text(title)
    expect(page.locator("#outcome .click-result.unknown")).to_be_visible()
    page.locator('[data-view="menus"]').click()
    check_width(page)


def branch(page, label, value):
    select = page.locator("#checks").get_by_role("combobox", name=label, exact=True)
    reveal(select)
    select.select_option(label=value)


def law_source(page, document_id, anchor):
    sources = page.locator("#source")
    official = sources.get_by_text("Amtliche Quelle öffnen", exact=True)
    reveal(official)
    expect(official).to_be_visible()
    url = urlsplit(official.get_attribute("href"))
    assert url.scheme == "https" and url.hostname == "eur-lex.europa.eu", url
    assert document_id in unquote(url.geturl()) and url.fragment == anchor, url
    assert len(sources.locator(".law-text:visible").inner_text()) > 60
    check_width(page)


def relation(page, name):
    page.locator("#show-relation").click()
    dialog = page.locator("#relations-dialog")
    expect(dialog).to_be_visible()
    profile = dialog.get_by_label("Verfahrensrahmen").locator("option:checked")
    expect(profile).to_contain_text(name)
    assert dialog.evaluate("e => e.scrollWidth <= e.clientWidth + 1")
    page.keyboard.press("Escape")
    expect(dialog).to_be_hidden()


def ai_act(page):
    select_case(page, "ai-act", "ki", "Geltungsbeginn der Hochrisiko-Regeln prüfen")
    result = page.locator("#outcome")
    expect(result.locator("h2")).to_contain_text("Art. 113")
    law_source(page, "1689", "art_113")
    law_text = page.locator("#source .law-text:visible")
    for wording in ("Ausnahme von Artikel 6 Absatz 5", "2. Dezember 2027", "2. August 2028"):
        expect(law_text).to_contain_text(wording)
    relation(page, "KI-Verordnung · Einstufung und Anwendbarkeit")
    for category, start in (
        ("Gelistete Verwendung nach Anhang III", "2. Dezember 2027"),
        ("Produkt oder Sicherheitsbauteil nach Anhang I", "2. August 2028"),
    ):
        branch(page, "Hochrisiko-Kategorie", category)
        expect(result.locator(".click-result.unknown")).to_be_visible()
        branch(page, "Prüfdatum", "Vor dem " + start)
        negative = result.locator(".click-result.no")
        for wording in (start, "Geltungsbeginn", "noch nicht erreicht"):
            expect(negative).to_contain_text(wording)
        branch(page, "Prüfdatum", "Ab dem " + start)
        positive = result.locator(".click-result.yes")
        expect(positive).to_contain_text(start)
        expect(positive).to_contain_text("Art. 111")
        branch(page, "Prüfdatum", "Offenlassen")
        expect(result.locator(".click-result.unknown")).to_be_visible()
    page.reload()
    expect(result.locator(".click-result.unknown")).to_be_visible()


def filing_date(page):
    select_case(page, "geas", "geas", "Zuerkennungsverfahren zeitlich zuordnen")
    result = page.locator("#outcome")
    expect(result.locator("h2")).to_contain_text("Art. 79 AsylVfVO")
    law_source(page, "1348", "art_79")
    relation(page, "GEAS · zeitlich anwendbares Recht")
    dates = page.locator('#checks select[data-branch="p0"]')
    for index, date, rule in (
        (0, "Vor dem 12. Juni 2026 eingereicht", "2013/32/EU"),
        (1, "Am oder nach dem 12. Juni 2026 eingereicht", "Asylverfahrensverordnung"),
    ):
        reveal(dates)
        dates.select_option(label=date)
        expect(result.locator(".click-result.unknown")).to_be_visible()
        fact = page.locator(f'#checks select[data-answer="p0.b{index}.0"]')
        reveal(fact)
        fact.select_option("yes")
        expect(result.locator(".click-result.yes")).to_contain_text(rule)
    dates.select_option(label="Offenlassen")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    check_width(page)


def registration_date(page):
    select_case(page, "geas", "geas", "Zuständigkeitskriterien nach Registrierung bestimmen")
    result = page.locator("#outcome")
    expect(result.locator("h2")).to_contain_text("Art. 84 AMMVO")
    law_source(page, "1351", "art_84")
    dates = page.locator('#checks select[data-branch="p0"]')
    for index, date, criterion in (
        (0, "Vor dem 12. Juni 2026 registriert", "Dublin-III-Verordnung"),
        (1, "Genau am 12. Juni 2026 registriert", "Abs. 1 nennt ausdrücklich Registrierungen nach dem 12. Juni"),
        (2, "Nach dem 12. Juni 2026 registriert", "auch frühere Sachverhalte"),
    ):
        reveal(dates)
        dates.select_option(label=date)
        expect(result.locator(".click-result.unknown")).to_be_visible()
        fact = page.locator(f'#checks select[data-answer="p0.b{index}.0"]')
        reveal(fact)
        fact.select_option("yes")
        expect(result.locator(".click-result.yes")).to_contain_text(criterion)
    dates.select_option(label="Offenlassen")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    check_width(page)


def run(browser, root, bundle=None):
    blocked = []
    errors = []
    payload = bundle.read_bytes() if bundle else None
    viewport = {"width": 320 if bundle else 1280, "height": 800}
    with browser.new_context(offline=True, viewport=viewport) as context:
        def serve(route):
            request = route.request
            parsed = urlsplit(request.url)
            if parsed.hostname == "pruefer.test" and parsed.path.startswith("/Subsumtionsdarsteller/"):
                relative = unquote(parsed.path.removeprefix("/Subsumtionsdarsteller/"))
                if payload is not None and relative == "index.html" and request.resource_type == "document":
                    route.fulfill(content_type="text/html; charset=utf-8", body=payload)
                    return
                if payload is None:
                    file = (root / relative).resolve()
                    if file.is_relative_to(root) and file.is_file():
                        route.fulfill(path=file)
                        return
            blocked.append(request.url)
            route.abort()

        context.route("**/*", serve)
        page = context.new_page()
        page.set_default_timeout(7000)
        page.set_default_navigation_timeout(90000)
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        ai_act(page)
        filing_date(page)
        registration_date(page)
        assert not errors, errors
        assert not blocked, blocked
    print("KI-VO und GEAS geprüft", "(Offline-Datei, 320 px)" if bundle else "(Webfassung)", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--offline", type=Path, help="Also check the standalone release HTML.")
    args = parser.parse_args()
    with TemporaryDirectory() as temp, sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_BIN") or shutil.which("chromium"),
            args=["--no-sandbox", "--disable-breakpad", "--disable-crashpad"],
            env={**os.environ, "XDG_CONFIG_HOME": temp, "XDG_CACHE_HOME": temp},
        )
        try:
            run(browser, args.root.resolve())
            if args.offline:
                run(browser, args.root.resolve(), args.offline)
        finally:
            browser.close()
