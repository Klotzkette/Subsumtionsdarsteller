"""Exercise the graphical guide, case branches and shared answers in Chromium.

Run directly for the web assets. Pass --offline Start.html to also test the
self-contained edition without loading any other files.
"""
import argparse
import os
from pathlib import Path
import tempfile
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

from workflow_neben import verify_secondary


def verify(page, base):
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto(base + "#start")
    dialog = page.locator("#workflow-dialog")

    def open_diagram():
        page.locator("#show-workflow").click()
        expect(dialog).to_be_visible()

    def node(key):
        return dialog.locator(f'details[data-wf-key="{key}"]')

    def expand(key):
        element = node(key)
        if not element.evaluate("el => el.open"):
            element.locator(":scope > summary").click()
        return element

    def choose(key, text):
        expand(key).locator(":scope > .wf-body > .wf-decisions").get_by_role("button", name=text, exact=True).click()

    open_diagram()
    dialog.get_by_role("button", name="Ja, ich kenne das Thema", exact=False).click()
    expect(dialog.locator(".wf-name").filter(has_text="Rechtsbereich").first).to_be_visible()
    page.go_back()
    dialog.get_by_role("button", name="Noch nicht. Bitte Fragen stellen.", exact=False).click()
    for label in ("Geld bekommen oder zurückbekommen", "Aus einem Kauf", "Ich habe verkauft und will den Kaufpreis"):
        dialog.locator(".wf-jump").filter(has_text=label).first.click()
    dialog.get_by_role("button", name="Prüfung öffnen", exact=False).click()
    expect(dialog.locator(".wf-title")).to_have_text("§ 433 BGB")
    # A collapsed part of the tree can contain the next missing fact.
    # Jumping to it opens the path and leaves every answer untouched.
    node("assessment").locator(":scope > summary").click()
    dialog.locator(".wf-locate").click()
    expect(node("p0").locator(":scope > summary")).to_be_focused()
    expect(node("p0").locator(".wf-pointer")).to_have_text("→Hier fehlt eine Angabe")
    expect(node("p0").locator('[aria-pressed="true"]')).to_have_count(0)
    # Claim and defense entries write exactly the same data used by the normal
    # form and the relation. A diagram link returns to the corresponding field.
    choose("p0", "Streitig")
    expect(node("p0").locator(":scope > summary .wf-status")).to_have_text("Streitig")
    choose("defenses", "Nein")
    choose("p0", "Im Formular bearbeiten")
    expect(dialog).to_be_hidden()
    expect(page.locator('#merkmal-p0 [value="disputed"]')).to_be_checked()
    page.locator('#merkmal-p0 label:has([value="yes"])').click()
    open_diagram()
    expect(node("p0").locator(":scope > summary .wf-status")).to_have_text("Erfüllt")
    # Follow the statutory cross-reference and come back inside the diagram.
    expand("p0").get_by_role("button", name="§ 145 BGB", exact=False).click()
    expect(dialog.locator(".wf-title")).to_have_text("§ 145 BGB")
    dialog.locator(".wf-jump").filter(has_text="§ 433 BGB").first.click()
    expect(dialog.locator(".wf-title")).to_have_text("§ 433 BGB")
    expect(node("p0").locator(":scope > summary .wf-status")).to_have_text("Erfüllt")
    dialog.get_by_role("button", name="Schließen", exact=True).click()

    # The relation is itself an entry point. Its open copy of the active case
    # updates immediately when the overlaid diagram changes an allegation.
    page.locator("#show-relation").click()
    relation = page.locator("#relations-dialog")
    allegation = relation.locator('select:has(option[value="insufficient"])').first
    expect(allegation).to_have_value("yes")
    allegation.select_option("no")
    relation.locator("[data-workflow-open]").click()
    expect(node("p0").locator(":scope > summary .wf-status")).to_have_text("Verneint")
    expect(dialog.locator(".wf-locate")).to_be_hidden()
    choose("p0", "Ja")
    dialog.get_by_role("button", name="Schließen", exact=True).click()
    expect(allegation).to_have_value("yes")
    relation.locator("[data-close]").click()
    page.wait_for_function("!history.state?.relationsdialog")

    page.goto(base + "#MarkenG:5")
    open_diagram()
    expect(node("p0").locator(":scope > summary")).to_contain_text("Geschäftliche Bezeichnung")
    # Opening an inactive branch previews its requirements without recording a
    # choice. Only Select branch makes those requirements answerable.
    for i in (0, 1):
        option = f"p0.b{i}."
        expand(option)
        expand(option + "0")
        expect(node(option + "0").get_by_role("button", name="Ja", exact=True)).to_have_count(0)
        choose(option, "Zweig auswählen")
        # Only the selected branch can supply an open fact.
        open_key = dialog.locator(".wf-missing").get_attribute("data-wf-key")
        assert open_key.startswith(option), open_key
        choose(option + "0", "Ja")
        expect(node(option + "0").locator(":scope > summary .wf-status")).to_have_text("Erfüllt")
    choose("p0.b0.", "Zweig auswählen")
    expect(node("p0.b0.0").locator(":scope > summary .wf-status")).to_have_text("Erfüllt")
    choose("p0", "Zweig offenlassen")
    expect(node("p0").locator(":scope > summary .wf-status")).to_have_text("Unbekannt")
    assert dialog.evaluate("d => d.scrollWidth <= d.clientWidth"), "Graph exceeds the dialog width"
    page.keyboard.press("Escape")
    expect(dialog).to_be_hidden()
    assert not errors, errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", type=Path)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    with sync_playwright() as pw, tempfile.TemporaryDirectory() as temp:
        options = {"args": ["--no-sandbox"], "env": {**os.environ, "XDG_CONFIG_HOME": temp, "XDG_CACHE_HOME": temp}}
        executable = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else None)
        if executable:
            options["executable_path"] = executable
        with pw.chromium.launch(**options) as browser:
            for bundled in ([None, args.offline] if args.offline else [None]):
                with browser.new_context(offline=True, viewport={"width": 390, "height": 844}, locale="de-DE") as context:
                    def serve(route):
                        url = urlsplit(route.request.url)
                        file = (root / unquote(url.path).lstrip("/")).resolve()
                        if url.hostname == "diagram.test" and url.path == "/index.html" and bundled:
                            route.fulfill(path=bundled, content_type="text/html; charset=utf-8")
                        elif url.hostname == "diagram.test" and not bundled and file.is_relative_to(root) and file.is_file():
                            route.fulfill(path=file)
                        else:
                            route.abort()
                    context.route("**/*", serve)
                    page = context.new_page()
                    page.set_default_timeout(10000)
                    page.set_default_navigation_timeout(90000)
                    verify(page, "https://diagram.test/index.html")
                    verify_secondary(page, "https://diagram.test/index.html", bool(bundled))
                    print(("Offline" if bundled else "Web") + ": Wegweiser, Fallweichen, Rückverweise und gemeinsame Antworten geprüft.")
