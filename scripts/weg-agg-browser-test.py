"""Test the WEG/AGG norm pickers, case state, sources and procedural profiles.

python scripts/weg-agg-browser-test.py --offline /path/to/Subsumtionsdarsteller.html
Use --root for a downloaded copy of the GitHub Pages site. Requires Playwright
for Python and Chromium (set CHROMIUM_BIN to select a different executable).
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re
import shutil
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


def reveal(control):
    closed = control.locator("xpath=ancestor::details[not(@open)]")
    while closed.count():
        closed.first.locator(":scope > summary").click()


def choose(page, domain, title, *, in_case=False):
    prefix = "#fallgrundlagen" if in_case else "#grundlagen"
    area = page.locator(prefix + "-area")
    if in_case:
        reveal(area)
        area.select_option(domain)
    else:
        expect(area).to_have_value(domain)
    menu = page.locator(prefix + "-rule")
    matches = menu.locator("option").filter(has_text=title)
    expect(matches).to_have_count(1)
    menu.select_option(matches.get_attribute("value"))
    page.locator(prefix + "-open").focus()
    page.keyboard.press("Enter")
    expect(page.locator("#case-workspace")).to_be_visible()
    expect(page.locator("#fallgrundlagen-rule option:checked")).to_contain_text(title)


def answer(page, key, value):
    field = page.locator(f'#checks select[data-answer="{key}"]')
    reveal(field)
    field.select_option(value)


def employment_compensation(page, result):
    page.locator('[data-view="menus"]').click()
    choices = {
        "p3": "Unmittelbar schlechter behandelt",
        "p4": "Kein Rechtfertigungsgrund ersichtlich",
        "p7": "Keine solche Anwendung",
        "p8": "Bewerbung oder beruflicher Aufstieg",
        "p9": "Klage binnen drei Monaten erhoben",
        "p10": "Person wäre auch dann nicht eingestellt worden",
    }
    for key, label in choices.items():
        branch = page.locator(f'#checks select[data-branch="{key}"]')
        reveal(branch)
        branch.select_option(label=label)
    for key in ("p0", "p1", "p2", "p3.b0.0", "p5", "p6", "p8.b0.0"):
        answer(page, key, "yes")
    if page.locator("#counter-mode").count():
        page.locator("#counter-mode").select_option("none")
    expect(result.locator(".click-result.yes")).to_contain_text("höchstens drei Monatsgehältern")
    answer(page, "p0", "unknown")
    expect(result.locator(".click-result.unknown")).to_be_visible()


def source(page, wanted_suffix):
    sources = page.locator("#source")
    link = sources.get_by_text("Amtliche Quelle öffnen", exact=True)
    reveal(link)
    expect(link).to_be_visible()
    url = urlsplit(link.get_attribute("href"))
    assert url.scheme == "https" and url.hostname == "www.gesetze-im-internet.de", url
    assert url.path.endswith(wanted_suffix), url.path
    assert len(sources.locator(".law-text:visible").inner_text()) > 40


def profile(page, expected):
    page.locator("#show-relation").click()
    dialog = page.locator("#relations-dialog")
    expect(dialog).to_be_visible()
    current = dialog.get_by_label("Verfahrensrahmen").locator("option:checked")
    expect(current).to_contain_text(re.compile(expected, re.I))
    assert dialog.evaluate("e => e.scrollWidth <= e.clientWidth + 1")
    page.keyboard.press("Escape")
    expect(dialog).to_be_hidden()


def check_width(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def scenario(page, url):
    for domain in ("weg", "agg"):
        page.goto(url + "#" + domain)
        expect(page.locator("#grundlagen-area")).to_have_value(domain)
        expect(page.locator("#grundlagen-rule")).to_be_visible()
        check_width(page)

    page.goto(url + "#start")
    page.locator("#start-known").click()
    page.locator("#grundlagen-area").select_option("weg")
    choose(page, "weg", "Wohnungseigentümerbeschluss anfechten")
    subject = page.locator("#subject")
    result = page.locator("#outcome")
    expect(result.locator("h2")).to_contain_text("§ 44 WEG")
    expect(page.locator("#chain-role")).to_have_value("Verfahren")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    profile(page, r"Amtsgericht.*WEG-Beschlussklage")
    source(page, "/__44.html")

    page.locator('[data-view="menus"]').click()
    answer(page, "p0", "no")
    expect(result.locator(".click-result.no")).to_be_visible()
    answer(page, "p0", "unknown")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    answer(page, "p0", "yes")

    group = page.locator("#checks details.tree-fold").first
    reveal(group)
    summary = group.locator(":scope > summary")
    if not group.evaluate("e => e.open"):
        summary.click()
    summary.click()
    expect(group).not_to_have_attribute("open", "")
    summary.click()
    expect(group).to_have_attribute("open", "")

    chain = subject.locator(".normenkette")
    limit = chain.get_by_text("§ 45 WEG", exact=True)
    reveal(limit)
    limit.click()
    expect(result.locator("h2")).to_contain_text("§ 45 WEG")
    source(page, "/__45.html")
    subject.get_by_role("link", name="Zurück zu § 44 WEG", exact=True).click()
    expect(result.locator("h2")).to_contain_text("§ 44 WEG")
    expect(limit).to_be_focused()
    expect(page.locator('#checks select[data-answer="p0"]')).to_have_value("yes")

    page.goto(url + "#start")
    page.locator("#start-known").click()
    page.locator("#grundlagen-area").select_option("agg")
    choose(page, "agg", "Entschädigung wegen Benachteiligung im Arbeitsleben")
    expect(result.locator("h2")).to_contain_text("§ 15 AGG")
    expect(page.locator("#chain-role")).to_have_value("Anspruchsgrundlage")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    source(page, "/agg/__15.html")
    profile(page, r"Arbeitsgericht.*Benachteiligung")
    employment_compensation(page, result)
    check_width(page)

    choose(page, "agg", "Entschädigung wegen Benachteiligung im Zivilrechtsverkehr", in_case=True)
    expect(result.locator("h2")).to_contain_text("§ 21 AGG")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    source(page, "/agg/__21.html")
    profile(page, r"Zivilgericht.*Benachteiligung")
    check_width(page)

    choose(page, "weg", "Wohnungseigentümerbeschluss anfechten", in_case=True)
    page.reload()
    first = page.locator('#checks select[data-answer="p0"]')
    expect(first).to_have_value("yes")
    new_case = page.locator("#new-case")
    reveal(new_case)
    new_case.click()
    expect(first).to_have_value("unknown")
    expect(result.locator(".click-result.unknown")).to_be_visible()
    check_width(page)


def run(browser, url, bundle=None):
    size = {"width": 320 if bundle else 1280, "height": 800}
    with browser.new_context(offline=bool(bundle), viewport=size) as context:
        errors = []
        if bundle:
            # Serve only the standalone release document, even on reload.
            # Asset requests fail while Chromium's actual network is offline.
            payload = bundle.read_bytes()

            def standalone(route):
                if (route.request.resource_type == "document" and
                        route.request.url.partition("#")[0] == url):
                    route.fulfill(content_type="text/html; charset=utf-8", body=payload)
                else:
                    errors.append("Unexpected offline request: " + route.request.url)
                    route.abort()

            context.route("**/*", standalone)
        page = context.new_page()
        page.set_default_timeout(7000)
        page.set_default_navigation_timeout(90000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: errors.append(
            f"{response.status} {response.url}") if response.status >= 400 else None)
        scenario(page, url)
        assert not errors, errors
    print("Geprüft: WEG-Beschlussanfechtung und AGG-Entschädigung bei Arbeit und Zivilgeschäft",
          "(offline, mobil)" if bundle else "(Webfassung)", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--offline", type=Path, help="Also open this standalone HTML file")
    args = parser.parse_args()
    handler = partial(QuietHandler, directory=args.root)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with TemporaryDirectory() as tmp, sync_playwright() as pw:
                browser = pw.chromium.launch(
                    executable_path=os.environ.get("CHROMIUM_BIN") or shutil.which("chromium"),
                    args=["--no-sandbox", "--disable-breakpad", "--disable-crashpad"],
                    env={**os.environ, "XDG_CONFIG_HOME": tmp, "XDG_CACHE_HOME": tmp})
                try:
                    url = f"http://127.0.0.1:{server.server_port}/index.html"
                    run(browser, url)
                    if args.offline:
                        run(browser, url, args.offline.resolve(strict=True))
                finally:
                    browser.close()
        finally:
            server.shutdown()


if __name__ == "__main__":
    main()
