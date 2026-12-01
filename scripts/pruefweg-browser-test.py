"""Check the inline assessment path and the explanation of a civil case analysis."""
import argparse
import os
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright


def verify(page, url, screenshots=None):
    path = page.locator("#fall-pruefweg")
    pointer = path.locator("[data-pfad-fehlt]")

    def snapshot(name):
        if screenshots:
            screenshots.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=screenshots / (name + ".png"))

    def points_to(key):
        expect(pointer).to_be_visible()
        expect(pointer).to_have_attribute("data-pfad-fehlt", key)

    def answer(key, value):
        page.locator(f'#checks label:has(input[data-answer="{key}"][value="{value}"])').click()

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        assert path.evaluate("n => n.scrollWidth <= n.clientWidth + 1")

    page.goto(url + "#StGB:303")
    expect(path).to_be_visible()
    expect(page.locator("dialog[open]")).to_have_count(0)
    points_to("p0")
    expect(pointer).to_contain_text("Fremde Sache")
    expect(pointer.locator(".pfad-pfeil")).to_be_visible()
    expect(path.locator(".pfad-gabel")).to_contain_text("ODER")
    expect(pointer).to_be_in_viewport()
    strip = page.locator("#result-strip")
    if strip.is_visible():
        strip_top = strip.bounding_box()["y"]
        choices = page.locator('#checks label:has(input[data-answer="p0"])')
        for choice in choices.all():
            box = choice.bounding_box()
            assert box["y"] + box["height"] <= strip_top + 1, "The status strip covers the first answer row"
        damage_label = path.locator('[data-pfad-frage="p1.0"] .pfad-name')
        line_count = damage_label.evaluate("""el => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return new Set([...range.getClientRects()].map(rect => Math.round(rect.top))).size;
        }""")
        assert line_count == 1, "The single word Beschädigung is broken within the path"
    fits()
    snapshot("erste-frage")
    pointer.click()
    expect(page.locator('#checks input[data-answer="p0"]:focus')).to_have_count(1)
    answer("p0", "unknown")
    points_to("p0")
    pointer.click()
    expect(page.locator('#checks input[data-answer="p0"][value=unknown]')).to_be_focused()
    answer("p0", "yes")
    points_to("p1.0")
    answer("p1.0", "yes")
    points_to("p2")  # Damage suffices; destruction can remain unanswered.
    expect(path.locator('[data-pfad-frage="p1.1"]')).to_have_attribute("data-stand", "skipped")

    page.locator('[data-view="menus"]').click()
    pointer.click()
    page.locator('select[data-answer="p2"]').select_option("yes")
    points_to("p3")
    pointer.click()
    page.locator('select[data-answer="p3"]').select_option("disputed")
    expect(path).to_have_attribute("data-ergebnis", "disputed")
    expect(pointer).to_have_count(0)  # A disputed fact cannot be resolved by asking an unrelated question.

    # Changing the answer puts the second alternative back into play.
    path.locator('[data-pfad-frage="p1.0"]').click()
    selected = page.locator('select[data-answer="p1.0"]')
    expect(selected).to_be_focused()
    selected.select_option("no")
    points_to("p1.1")
    pointer.click()
    next_option = page.locator('select[data-answer="p1.1"]')
    expect(next_option).to_be_focused()
    next_option.select_option("no")
    expect(path).to_have_attribute("data-ergebnis", "no")
    expect(pointer).to_have_count(0)
    expect(path.locator("[data-result]")).to_be_visible()

    page.goto(url + "#BGB:433")
    points_to("p0")
    page.locator("#show-relation").click()
    dialog = page.locator("#relations-dialog")
    definition = dialog.locator(".rd-definition")
    expect(definition).to_be_visible()
    expect(definition).to_contain_text("Relation")
    stage = dialog.locator(".rel-route [aria-current=step]")
    expect(stage).to_have_attribute("data-rel-stage", "pleading")
    missing = dialog.locator(".rel-route-gap")
    expect(missing).to_contain_text("Hier fehlt noch")
    expect(missing).to_contain_text("Angebot")
    expect(missing.locator(".rel-route-arrow")).to_be_visible()
    snapshot("relation")
    stage.click()
    expect(dialog.locator('select[data-rel-focus$="-p0-allegation"]:focus')).to_have_count(1)
    dialog.locator('[data-lang="en-US"]').click()
    expect(definition).to_contain_text(re.compile("case analysis", re.I))
    expect(missing).to_contain_text("More information needed")
    page.keyboard.press("Escape")
    expect(dialog).to_be_hidden()
    expect(page.locator("html")).to_have_attribute("lang", "en-US")
    points_to("p0")
    expect(pointer).to_contain_text("Offer")

    # The shortcut supplies the stated facts only. Objections remain a separate question.
    page.locator("#shortcut").click()
    points_to("counter-mode")
    pointer.click()
    counter = page.locator("#counter-mode")
    expect(counter).to_be_focused()
    counter.select_option("none")
    expect(path).to_have_attribute("data-ergebnis", "yes")
    expect(pointer).to_have_count(0)
    path.locator("[data-result]").click()
    expect(page.locator("#outcome")).to_be_focused()

    page.goto(url + "#schutzgesetze")
    points_to("p0")
    pointer.click()
    branch = page.locator('#checks select[data-branch="p0"]')
    expect(branch).to_be_focused()
    graphical_choice = path.locator('[data-pfad-weiche="p0"][data-pfad-variante]').first
    value = graphical_choice.get_attribute("data-pfad-variante")
    graphical_choice.click()
    expect(branch).to_have_value(value)
    expect(graphical_choice).to_have_attribute("aria-pressed", "true")
    branch.select_option("stgb-284")
    expect(path).to_have_attribute("data-ergebnis", "unknown")
    expect(pointer).to_have_count(0)  # Open legal issue with no further input available.
    fits()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web URL of index.html or file URL of the unpacked Start.html")
    parser.add_argument("--engine", choices=("chromium", "webkit"), help="Desktop browser engine; defaults to Chromium")
    parser.add_argument("--mobile", action="store_true", help="Emulate iPhone 16 with WebKit")
    parser.add_argument("--screenshots", type=Path, help="Optional directory for verification captures")
    args = parser.parse_args()
    with sync_playwright() as pw:
        if args.mobile:
            engine = pw.webkit
            executable = engine.executable_path
            profile = {**pw.devices["iPhone 16"], "viewport": {"width": 393, "height": 659}}
        else:
            engine = getattr(pw, args.engine or "chromium")
            executable = engine.executable_path
            if engine.name == "chromium":
                executable = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else executable)
            profile = {"viewport": {"width": 1366, "height": 900}}
        with engine.launch(executable_path=executable) as browser, browser.new_context(**profile, locale="de-DE") as context:
            errors = []

            def forbid_network(route):
                errors.append("Unexpected network request " + route.request.url)
                route.abort()

            if args.url.startswith("file:"):
                context.route(re.compile("^https?://"), forbid_network)
            page = context.new_page()
            page.set_default_timeout(12000)
            page.set_default_navigation_timeout(90000)
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            verify(page, args.url, args.screenshots)
            assert not errors, errors
            print("Grafischer Prüfweg, offene Alternativen und Gegenrechte, Abschluss, offene Rechtsfrage und Relation auf Deutsch und Englisch geprüft.")
