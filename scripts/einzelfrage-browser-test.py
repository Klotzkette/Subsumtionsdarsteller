"""Verify the single-question view across branches, languages and saved cases."""
import argparse
import os
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def verify(page, url):
    def answer(key, value):
        controls = page.locator('#checks fieldset.choices, #counter fieldset.choices')
        expect(controls).to_have_count(1)
        controls.locator(f'label:has(input[data-answer="{key}"][value="{value}"])').click()

    def jump(key):
        where = page.locator("#fall-schritt")
        index = where.locator("option").filter(has_text=key).get_attribute("value")
        where.select_option(index)

    page.goto(url + "#StGB:303", timeout=90000)
    expect(page.locator("fieldset.choices input:checked")).to_have_count(0)
    answer("p0", "yes")
    expect(page.locator("#merkmal-p1\\.0 .tree-question")).to_contain_text("beschädigt")
    answer("p1.0", "yes")
    expect(page.locator("#merkmal-p2")).to_be_visible()  # A yes settles the earlier OR group.
    page.locator(".stepper [data-step=back]").click()
    expect(page.locator("#merkmal-p1\\.0")).to_be_visible()  # Back returns to the answer just given.
    jump("Zerstörung")
    expect(page.locator("#merkmal-p1\\.1")).to_be_visible()
    jump("Beschädigung")
    expect(page.locator('input[data-answer="p1.0"][value=yes]')).to_be_checked()
    answer("p1.0", "no")
    expect(page.locator("#merkmal-p1\\.1")).to_be_visible()
    answer("p1.1", "unknown")
    expect(page.locator('input[data-answer="p1.1"][value=unknown]')).to_be_checked()
    page.reload(timeout=90000)
    expect(page.locator("#merkmal-p1\\.1")).to_be_visible()
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(page.locator("#merkmal-p1\\.1 .tree-question")).to_contain_text("completely unusable")
    page.locator('[data-view=menus]').click()
    expect(page.locator('select[data-answer="p1.0"]')).to_have_value("no")
    expect(page.locator('select[data-answer="p1.1"]')).to_have_value("unknown")
    undecided = page.locator('select[data-answer="p3"]')
    expect(undecided).to_have_value("")
    undecided.select_option("unknown")
    page.reload(timeout=90000)
    expect(undecided).to_have_value("unknown")
    undecided.select_option("")
    expect(undecided).to_have_value("")
    page.locator('[data-view=steps]').click()
    expect(page.locator("#merkmal-p1\\.1")).to_be_visible()

    page.goto(url + "#BGB:433")
    page.locator("#shortcut").click()
    page.locator("#counter-mode").select_option("yes")
    page.locator(".stepper [data-step=next]").click()
    box = page.locator('#counter input[data-defense="362"]')
    box.check()
    expect(page.locator("#counter .choices")).to_have_count(0)
    page.locator(".stepper [data-step=next]").click()
    expect(page.locator('input[data-answer="d362-0"][value=yes]')).to_be_visible()
    expect(page.locator("#counter .choices")).to_have_count(1)

    page.goto(url + "#StGB:242?fachpfad=Diebstahl%20nach%20Tatsituation%20einordnen")
    page.locator('.masthead [data-lang="de"]').click()
    jump("Tatsituation")
    gate = page.locator("#checks button[data-branch=p1]")
    gate.filter(has_text="Wohnung").click()
    page.locator(".stepper [data-step=next]").click()
    expect(page.locator('#checks button[data-branch="p1.b2.0"]').first).to_be_visible()
    page.locator(".stepper [data-step=back]").click()
    gate.filter(has_text="Nur die Wegnahme").click()
    expect(page.locator("#checks .stepper [data-result]")).to_be_visible()
    expect(page.locator("#checks [data-branch='p1.b2.0']")).to_have_count(0)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url")
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    args = parser.parse_args()
    with sync_playwright() as pw:
        engine = getattr(pw, args.engine)
        chromium = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else None)
        opts = {"executable_path": chromium, "args": ["--no-sandbox"]} if args.engine == "chromium" else {"executable_path": engine.executable_path}
        with engine.launch(**opts) as browser:
            profile = pw.devices["iPhone 16"] if args.engine == "webkit" else {"viewport": {"width": 1350, "height": 900}}
            with browser.new_context(**profile) as context:
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                verify(page, args.url)
                assert not errors, errors
    print("Einzelfragen, alternative Merkmale, Fortschrittswahl, Einwände, Sprachwechsel und gespeicherter Schritt geprüft.")
