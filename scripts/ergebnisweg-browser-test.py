"""Follow the result's next unanswered question in actual model paths and saved cases."""
import argparse
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def verify(page, url):
    pending = page.locator("#outcome [data-offene-frage]")

    def answer(key, value):
        page.locator(f'select[data-answer="{key}"]').select_option(value)

    def visit(path):
        page.goto(url + path, timeout=90000)
        page.locator('[data-view="menus"]').click()

    def jump(key, destination):
        expect(pending).to_have_attribute("data-offene-frage", key)
        pending.click()
        expect(destination).to_be_focused()

    visit("#BGB:433")
    jump("p0", page.locator('select[data-answer="p0"]'))
    answer("p0", "yes")
    answer("p1", "no")
    expect(pending).to_have_count(0)  # A decisive no in the main group.
    answer("p1", "yes")
    answer("p2.0", "yes")
    jump("p3.0", page.locator('select[data-answer="p3.0"]'))  # Other p2 alternatives are immaterial.
    answer("p3.0", "yes")
    jump("counter-mode", page.locator("#counter-mode"))
    page.locator("#counter-mode").select_option("yes")
    first = page.locator("#counter [data-defense]").first
    jump("counter-choice/" + first.get_attribute("data-defense"), first)
    page.locator('[data-defense="362"]').check()
    # The earlier, now inapplicable possessory defense can occur in real saved cases.
    page.evaluate("""() => {
        const name = "subsumtion.klick.v1", store = JSON.parse(localStorage.getItem(name));
        const active = Object.values(store.vault).find(entry => entry.defenses.includes("362"));
        active.defenses.push("986");
        localStorage.setItem(name, JSON.stringify(store));
    }""")
    page.reload()
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(pending).to_have_text("Go to the unanswered question")
    earlier = page.locator('[data-defense="986"]')
    jump("counter-choice/986", earlier)
    earlier.click()
    expect(earlier).to_have_count(0)
    jump("d362-0", page.locator('select[data-answer="d362-0"]'))
    page.locator('.masthead [data-lang="de"]').click()

    visit("#InsO:17~0")
    # The first alternative contains a nested AND. One failed requirement settles
    # that entire alternative; its remaining unknown children must be skipped.
    jump("p0.0.0", page.locator('select[data-answer="p0.0.0"]'))
    answer("p0.0.0", "no")
    jump("p0.1", page.locator('select[data-answer="p0.1"]'))

    visit("#schutzgesetze")
    branch = page.locator('#checks select[data-branch="p0"]')
    page.locator('[data-tree-group="p0"] > summary').click()
    jump("p0", branch)
    branch.select_option("stgb-284")
    expect(page.locator("#outcome")).to_contain_text("Ergebnis liegt noch nicht vor")
    expect(pending).to_have_count(0)  # An intentionally unresolved legal question.


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="URL of index.html")
    args = parser.parse_args()
    with sync_playwright() as pw:
        path = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else None)
        with pw.chromium.launch(executable_path=path, args=["--no-sandbox"]) as browser:
            page = browser.new_page(viewport={"width": 1366, "height": 900}, locale="de-DE")
            page.set_default_timeout(10000)
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            verify(page, args.url)
            assert not errors, errors
            print("Ergebnisnavigation bei UND, ODER, Fallweiche, offenem Recht und gespeicherten Einwänden geprüft.")
