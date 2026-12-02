"""Confirm precisely scoped sets of facts and protect existing disagreements."""
import argparse
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


def verify(page, url):
    shortcut = page.locator("#shortcut")
    state = lambda: page.evaluate("() => KlickWorkflow.assessment().state")

    def visit(path):
        page.goto(url + "#" + path, timeout=90000)
        expect(page.locator("#subject h1")).to_be_visible()
        page.locator('[data-view="menus"]').click()

    def vote(key, answer):
        field = page.locator(f'#checks select[data-answer="{key}"]')
        if not field.is_visible():
            page.locator(f'#fall-pruefweg [data-pfad-frage="{key}"]').first.click()
        field.select_option(answer)

    routes = [
        ("BGB:433", ["p0","p1","p2.0","p3.0"]),
        ("BGB:307?fachpfad=Gesamtprüfung · Unwirksamkeit einer einbezogenen Klausel", ["p0","p1","p2"]),
        ("BGB:675u?fachpfad=Erstattung einer nicht autorisierten Zahlung", ["p0","p1"]),
        ("BGB:985", ["p0","p1"]),
        ("BGB:812", ["p0","p1"]),
        ("StGB:303", ["p0","p1.0"]),
    ]
    for route, keys in routes:
        visit(route)
        expect(shortcut).to_be_visible()
        # Opening the page or changing its language cannot add any facts.
        page.locator('.masthead [data-lang=en-US]').click()
        expect(shortcut).to_contain_text("Confirm these facts")
        assert not state()["answers"]
        shortcut.click()
        expect(shortcut).to_be_hidden()
        actual = state()
        assert actual["answers"] == dict.fromkeys(keys, "yes"), (route, actual)
        assert not actual.get("counter") and not actual["defenses"]
        page.locator('.masthead [data-lang=de]').click()

    visit("BGB:812?fachpfad=Eingriffskondiktion · Abs. 1 S. 1 Alt. 2")
    expect(shortcut).to_have_count(0)
    visit("StGB:303")
    # New input is possible again once a conflicting answer is changed by the reader.
    vote("p1.0", "unknown")
    vote("p0", "no")
    expect(shortcut).to_be_hidden()
    vote("p0", "disputed")
    expect(shortcut).to_be_hidden()
    vote("p0", "yes")
    expect(shortcut).to_be_visible()
    vote("p1.1", "yes")
    expect(shortcut).to_be_hidden()
    vote("p1.1", "no")
    expect(shortcut).to_be_visible()

    # Real older records can contain a separate allegation, reply and proof.
    def saved_fact(fields):
        page.evaluate("""fields => {
          const key = "subsumtion.klick.v1", store = JSON.parse(localStorage.getItem(key));
          const current = KlickWorkflow.assessment().state;
          const record = Object.values(store.vault).find(stored =>
            JSON.stringify(stored.answers) === JSON.stringify(current.answers));
          const rel = record.relation ||= {};
          (rel.facts ||= {})["p1.0"] = fields;
          localStorage.setItem(key, JSON.stringify(store));
        }""", fields)
        page.reload(timeout=90000)

    saved_fact({"allegation":"unknown","reply":"counter","proof":"unknown"})
    expect(shortcut).to_be_hidden()
    saved_fact({"allegation":"unknown","reply":"unknown","proof":"no"})
    expect(shortcut).to_be_hidden()
    saved_fact({"allegation":"unknown","reply":"admit","kind":"fact","proof":"yes"})
    expect(shortcut).to_be_visible()
    shortcut.click()
    after = state()
    assert after["answers"] == {"p0":"yes","p1.0":"yes","p1.1":"no"}
    assert after["relation"]["facts"]["p1.0"] == {"reply":"admit","kind":"fact","proof":"yes"}
    assert not after["defenses"]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", type=Path, help="Also test the bundled Start.html")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    url = "https://facts.test/index.html"
    with sync_playwright() as pw:
        executable = "/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else pw.chromium.executable_path
        with pw.chromium.launch(executable_path=executable) as browser:
            for bundled in ([None, args.offline] if args.offline else [None]):
                with browser.new_context(offline=True) as ctx:
                    def serve(route):
                        path = urlsplit(route.request.url)
                        file = (root / unquote(path.path.lstrip("/"))).resolve()
                        if path.hostname == "facts.test" and path.path == "/index.html" and bundled:
                            route.fulfill(path=bundled, content_type="text/html; charset=utf-8")
                        elif path.hostname == "facts.test" and not bundled and file.is_relative_to(root) and file.is_file():
                            route.fulfill(path=file)
                        else:
                            route.abort()
                    ctx.route("**/*", serve)
                    verify(ctx.new_page(), url)
                    print(("Offline" if bundled else "Web") + ": sechs Faktenbündel und Schutz vorhandener Antworten geprüft.", flush=True)
