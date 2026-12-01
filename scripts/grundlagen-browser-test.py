"""Chromium smoke test for picking a legal basis and deciding the actual case.

Run with Python Playwright and system Chromium, for example
python scripts/grundlagen-browser-test.py --offline /path/to/Subsumtionsdarsteller.html
An optional --root can point to a copy of the files downloaded from GitHub Pages.
"""
import argparse
import os
import re
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


def open_details(locator):
    """Make a real control reachable by expanding its enclosing groups."""
    parents = locator.locator('xpath=ancestor::details[not(@open)]')
    while parents.count():
        parents.first.locator(':scope > summary').click()


def choose_option(select, pattern):
    options = select.locator("option").evaluate_all(
        "items => items.map(item => [item.value, item.textContent])"
    )
    matches = [(value, label) for value, label in options
               if value and re.search(pattern, label, re.I)]
    assert len(matches) == 1, (pattern, matches)
    select.select_option(matches[0][0])


def pick(page, in_case, area, title):
    prefix = "#fallgrundlagen" if in_case else "#grundlagen"
    domain = page.locator(prefix + "-area")
    open_details(domain)
    domain.select_option(area)
    choose_option(page.locator(prefix + "-rule"), title)
    button = page.locator(prefix + "-open")
    button.focus()
    page.keyboard.press("Enter")
    expect(page.locator("#subject")).to_be_visible()


def answer(page, key, value):
    select = page.locator(f'#checks select[data-answer="{key}"]')
    open_details(select)
    select.select_option(value)


def branch(page, key, pattern):
    select = page.locator(f'#checks select[data-branch="{key}"]')
    open_details(select)
    choose_option(select, pattern)


def shown_questions(page, group="#checks"):
    return page.locator(group + ' select[data-answer]').evaluate_all(
        "items => items.map(item => item.dataset.answer)"
    )


def check_width(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def case_checks(page, base):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(7000)
    page.set_default_navigation_timeout(90000)
    for link, selected in [("", "bgb"), ("#start", "bgb"), ("#grundlagen", "bgb"),
                           ("#wirtschaft", "wirtschaft"), ("#strafnorm", "straf"),
                           ("#anspruch", "bgb")]:
        page.goto(base + link)
        if link in ("", "#start"):
            expect(page.locator("#grundlagen-title")).to_have_text("Ist das rechtliche Problem bekannt?")
            page.locator("#start-known").click()
        expect(page.locator("#grundlagen-area")).to_have_value(selected)
        expect(page.locator("#grundlagen-rule")).to_be_visible()
        assert page.locator("textarea:visible").count() == 0
        check_width(page)

    pick(page, False, "bgb", r"Kaufpreis verlangen")
    subject = page.locator("#subject")
    result = page.locator("#outcome")
    expect(subject).to_contain_text(re.compile(r"433.*Abs\.\s*2"))
    expect(result).to_contain_text("Ergebnis liegt noch nicht vor")
    page.locator('[data-view="steps"]').click()
    expect(page.locator('#checks input[data-answer="p0"][value="disputed"]')).to_have_count(0)
    for value, label in [("yes", "Ja"), ("no", "Nein"), ("unknown", "Unbekannt")]:
        radio = page.locator(f'input[data-answer="p0"][value="{value}"]')
        expect(radio.locator("xpath=..")).to_have_text(label)
        radio.locator("xpath=..").click()
        if not radio.count():
            page.locator('[data-step="back"]').click()
        expect(radio).to_be_checked()
    page.locator('[data-view="menus"]').click()
    for key in shown_questions(page):
        answer(page, key, "yes")
    page.locator("#counter-mode").select_option("none")
    expect(result.locator(".click-result.yes")).to_be_visible()
    answer(page, "p0", "no")
    expect(result.locator(".click-result.no")).to_be_visible()
    current_hash = page.evaluate("location.hash")
    page.reload()
    expect(result.locator(".click-result.no")).to_be_visible()
    check_width(page)

    pick(page, True, "wirtschaft", r"Vorsatzanfechtung")
    expect(subject).to_contain_text(re.compile(r"Vorsatzanfechtung|§{1,2}\s*133"))
    expect(result).to_contain_text("Ergebnis liegt noch nicht vor")
    expect(result.locator("h2")).to_contain_text("143")
    chain = subject.locator("details.normenkette")
    open_details(chain)
    chain.get_by_text("Normkette ansehen", exact=True).click()
    chain.get_by_role("link", name="§ 133 InsO", exact=True).click()
    expect(result.locator("h2")).to_contain_text("§ 133 InsO")
    subject.get_by_role("link", name="Zurück zu § 143 InsO", exact=True).click()
    expect(result.locator("h2")).to_contain_text("§ 143 InsO")
    expect(chain).to_have_attribute("open", "")
    expect(page.locator("#merkmal-pr1")).to_be_focused()
    insolvency_merits(page)

    pick(page, True, "straf", r"Diebstahl und Einbruch")
    expect(subject).to_contain_text("Diebstahl")
    theft_variants(page)
    check_width(page)
    pick(page, True, "bgb", r"Kaufpreis verlangen")
    assert page.evaluate("location.hash") == current_hash
    expect(result.locator(".click-result.no")).to_be_visible()
    for href in ["#fallauswahl", "#migration", "#pflege"]:
        page.goto(base + href)
        expect(page.locator("#semantic-home h1")).to_be_visible()
    assert not errors, errors


def insolvency_merits(page):
    result = page.locator("#outcome")
    branch(page, "p4", r"^Andere Vermögensverschiebung")
    branch(page, "p6", r"^Unentgeltliche Leistung")
    for key in ["p0", "p1", "p2", "p3", "p4.b0.0", "p4.b0.1", "p4.b0.2.0",
                "p4.b0.3.0", "p5.0", "p6.b1.0.0"]:
        answer(page, key, "yes")
    if page.locator("#counter-mode").count():
        page.locator("#counter-mode").select_option("none")
    expect(result.locator(".click-result.yes")).to_contain_text("Rückgewähr")
    answer(page, "p4.b0.1", "no")
    expect(result.locator(".click-result.no")).to_be_visible()
    answer(page, "p4.b0.1", "unknown")
    expect(result).to_contain_text("Ergebnis liegt noch nicht vor")


def theft_variants(page):
    result = page.locator("#outcome")
    for key in shown_questions(page):
        answer(page, key, "yes")
    branch(page, "p1", r"nur die Wegnahme")
    expect(result.locator(".click-result.yes")).to_contain_text(re.compile(r"242\s*Abs\.\s*1"))
    branch(page, "p1", r"^Wohnung$")
    expect(result).to_contain_text("Ergebnis liegt noch nicht vor")
    branch(page, "p1.b2.0", r"^Ja\b")
    branch(page, "p1.b2.0.b0.0", r"^Ja\b")
    expect(result.locator(".click-result.yes")).to_contain_text(re.compile(r"244.*Abs\.\s*4"))
    branch(page, "p1.b2.0.b0.0", r"^Nein\b")
    expect(result.locator(".click-result.yes")).to_contain_text(re.compile(r"244\s*Abs\.\s*1"))
    branch(page, "p1.b2.0.b0.0", r"offen")
    expect(result).to_contain_text("Ergebnis liegt noch nicht vor")


def run(browser, root, offline):
    entry = "https://pruefer.test/Subsumtionsdarsteller/index.html"
    requests = []
    payload = offline.read_bytes() if offline else None
    context = browser.new_context(offline=True, viewport={"width": 375 if offline else 1280,
                                                         "height": 820})
    def serve(route):
        url = urlsplit(route.request.url)
        local = unquote(url.path.removeprefix("/Subsumtionsdarsteller/"))
        if url.hostname == "pruefer.test" and url.path.startswith("/Subsumtionsdarsteller/"):
            if local == "index.html" and payload is not None:
                route.fulfill(content_type="text/html; charset=utf-8", body=payload)
                return
            path = (root / local).resolve()
            if payload is None and path.is_relative_to(root) and path.is_file():
                route.fulfill(path=path)
                return
        requests.append(route.request.url)
        route.abort()
    context.route("**/*", serve)
    try:
        page = context.new_page()
        case_checks(page, entry)
        page.set_viewport_size({"width": 320, "height": 720})
        page.goto(entry + "#wirtschaft")
        check_width(page)
        pick(page, False, "wirtschaft", r"Vorsatzanfechtung")
        check_width(page)
        assert not requests, requests
    finally:
        context.close()
    print("Geprüft:", "Offline-Einzeldatei, Mobilansicht" if offline else "Webfassung, Desktop",
          flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--offline", type=Path, help="Optional also test this bundled release")
    args = parser.parse_args()
    with sync_playwright() as playwright, TemporaryDirectory() as tmp:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_BIN") or shutil.which("chromium"),
            args=["--no-sandbox", "--disable-crashpad", "--disable-breakpad"],
            env={**os.environ, "XDG_CONFIG_HOME": tmp, "XDG_CACHE_HOME": tmp},
        )
        try:
            run(browser, args.root.resolve(), None)
            if args.offline:
                run(browser, args.root.resolve(), args.offline)
        finally:
            browser.close()
