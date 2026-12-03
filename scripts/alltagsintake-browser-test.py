"""Follow a person's own facts from the situational intake into the statutory assessment."""
import argparse
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def verify(page, url):
    def answer(key, value):
        intake.locator(f'[data-intake-key="{key}"] label:has(input[value="{value}"])').click()

    def stored():
        return page.evaluate("window.KlickWorkflow.assessment().state.answers")

    def unclipped():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        for text in intake.locator(".intake-antworten label span").all():
            assert text.evaluate("""el => {
                const r = document.createRange();
                r.selectNodeContents(el);
                return r.getClientRects().length === 1;
            }""")

    page.goto(url + "#start")
    intake = page.locator("#alltagsintake")
    page.locator('#semantic-home a[href="#intake"]').click()
    expect(intake.locator("h1")).to_be_focused()
    expect(intake.locator(".intake-auswahl a")).to_have_count(13)
    intake.locator('a[href="#intake/zahlung"]').click()
    intake.locator('a[href*="BGB:675u~"]').click()
    question_url = page.url
    expect(intake.locator("input:checked")).to_have_count(0)
    unclipped()
    answer("p2", "no")
    redirect = intake.locator('a[href*="BGB:675x~"]')
    expect(redirect).to_be_visible()
    redirect.click()
    expect(intake.locator("input:checked")).to_have_count(0)
    page.go_back()
    expect(page).to_have_url(question_url)
    expect(intake.locator('[data-intake-key="p2"] input[value="no"]')).to_be_checked()
    answer("p2", "unknown")
    expect(redirect).to_have_count(0)
    page.locator("#show-workflow").click()
    tree = page.locator("#workflow-dialog")
    expect(tree.locator('[data-wf-key="p2"]')).to_be_visible()
    tree.locator('[data-lang="en-US"]').click()
    expect(tree).to_contain_text("Unknown")
    page.keyboard.press("Escape")
    expect(intake.locator("h1")).to_contain_text("payment")
    expect(intake.locator('input[value="unknown"]')).to_be_checked()
    intake.locator("[data-intake-open]").click()
    expect(page.locator("#subject h1")).to_be_visible()
    assert stored() == {"p2": "unknown"}, "The intake must only copy the person's explicit answers"
    expect(page.locator("#fall-pruefweg [data-pfad-fehlt]")).to_have_attribute("data-pfad-fehlt", "p0")
    # Keep an answer entered independently in the statutory assessment.
    page.locator('#merkmal-p0 label:has(input[value="yes"])').click()
    page.goto(question_url)
    expect(intake.locator(".intake-bisher")).to_contain_text(re.compile("Unbekannt|Unknown"))
    answer("p2", "yes")
    page.locator("#show-relation").click()
    expect(page.locator("#relations-dialog")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("#relations-dialog")).to_be_hidden()
    assert stored() == {"p2": "yes", "p0": "yes"}

    page.goto(url + "#intake/pflege")
    intake.locator('a[href*="PflegeZG:2~"]').click()
    expect(intake.locator("input:checked")).to_have_count(0)
    intake.locator("[data-intake-open]").click()
    expect(page.locator("#subject h1")).to_be_visible()
    assert stored() == {}, "Choosing a situation must not imply any of its legal elements"

    page.goto(url + "#beispiele")
    page.locator("#beispiel-bereich").select_option("migration")
    shown = page.locator("#beispiel-katalog .beispielkarte:visible")
    assert shown.count() >= 3
    shown.first.click()
    dialog = page.locator("#fallbeispiel")
    expect(dialog).to_be_visible()
    dialog.locator(".beispiel-loesung > summary").click()
    dialog.locator(".beispiel-abwandlung").click()
    expect(dialog.locator('.beispiel-anders [data-status="no"]')).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("#beispiel-bereich")).to_have_value("migration")
    expect(shown.first).to_be_focused()


if __name__ == "__main__":
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("url")
    args.add_argument("--mobile", choices=["iPhone 16", "iPhone 16 Pro Max"])
    options = args.parse_args()
    with sync_playwright() as pw:
        engine = pw.webkit if options.mobile else pw.chromium
        exe = engine.executable_path
        if not options.mobile and Path("/usr/bin/chromium").is_file():
            exe = "/usr/bin/chromium"
        with engine.launch(executable_path=exe) as browser:
            context = browser.new_context(**(pw.devices[options.mobile] if options.mobile else {}))
            errors = []
            if options.url.startswith("file:"):
                def forbid(route):
                    errors.append("Unexpected request: " + route.request.url)
                    route.abort()
                context.route(re.compile("^https?://"), forbid)
            page = context.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            verify(page, options.url)
            assert not errors, errors
            print("Intake, bedingter Wechsel, eigene Angaben, Relation, Baum und Beispielauswahl geprüft.")
