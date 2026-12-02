"""Test the fold, court citations, source filter and shared case state in a real browser.

Pass a running Pages or localhost URL, or an absolute file URL and --engine webkit.
"""
import argparse
import os
import re

from playwright.sync_api import expect, sync_playwright


def checks(page, base):
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.set_default_timeout(9000)
    page.goto(base + "#normalfaelle", timeout=90000)
    expect(page.locator("#grundlagen-area")).to_have_value("normalfaelle")
    def pick(title):
        menu = page.locator("#grundlagen-rule")
        option = menu.locator("option").filter(has_text=title)
        expect(option).to_have_count(1)
        menu.select_option(option.get_attribute("value"))
        page.locator("#grundlagen-open").click()
    pick("Anscheinsvollmacht")
    fold = page.locator("#normalfall-uebersicht")
    fold.locator("> summary").click()
    note = fold.locator("details.norm-beleg").filter(has_text="VIII ZR 289/09").first
    link = note.get_by_role("link", include_hidden=True)
    expect(link).to_be_hidden()
    note.locator("> summary").click()
    expect(link).to_contain_text("Bundesgerichtshof (BGH)")
    expect(link).to_contain_text("11.05.2011")
    expect(link).to_have_attribute("href", re.compile("docid=KORE310992011"))
    expect(note).to_contain_text("Rn. 16–18")
    expect(note).to_contain_text("eBay")
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(link).to_contain_text("Federal Court of Justice")
    expect(note).to_contain_text("eBay")
    page.locator('.masthead [data-lang="de"]').click()
    fold.locator(".normalfall-wortlaut > summary").click()
    expect(fold.locator(".law-text:visible")).to_contain_text("Willenserklärung")
    fold.get_by_role("button", name="Prüfpunkt 2 öffnen").click()
    expect(page.locator("#checks")).to_contain_text("Erkennbarkeit und Vermeidbarkeit")
    expect(page.locator("#outcome")).to_contain_text("Ergebnis liegt noch nicht vor")
    page.goto(base + "#schutzgesetze")
    page.locator('[data-view="menus"]').click()
    menu = page.locator('#checks select[data-branch="p0"]')
    # Inspecting the elements of a catalog entry leaves the current case untouched.
    before = menu.input_value()
    fold.locator("> summary").click()
    preview = fold.locator('select[data-nf-vorschau="p0"]')
    entry = preview.locator("option").filter(has_text="§ 858 Abs. 1 BGB").first
    preview.select_option(entry.get_attribute("value"))
    expect(preview).to_be_focused()
    expect(fold.locator('[data-nf-key="p0.bbgb-besitz.0"]')).to_be_visible()
    expect(menu).to_have_value(before)
    fold.locator('[data-pfad-variante="bgb-besitz"]').click()
    expect(menu).to_have_value("bgb-besitz")
    expect(page.locator("#checks")).to_contain_text("LwZR 6/07")
    answer = page.locator('#checks select[data-answer="p0.bbgb-besitz.0"]')
    answer.select_option("no")
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    expect(fold.locator('.normalfall-ergebnis')).to_have_attribute("data-status", "no")
    expect(fold.locator('[data-nf-key="p0.bbgb-besitz.0"] .nf-status')).to_have_attribute("data-status", "no")
    fold.locator("> summary").click()
    filters = page.locator("[data-schutz-filter]")
    filters.select_option("offen")
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    expect(menu.locator('optgroup[label="Aktuelle Auswahl"] option:checked')).to_have_attribute("value", "bgb-besitz")
    different = menu.locator('optgroup:not([label="Aktuelle Auswahl"]) option').first
    menu.select_option(different.get_attribute("value"))
    expect(page.locator("#outcome")).to_contain_text("Ergebnis liegt noch nicht vor")
    filters.select_option("")
    menu.select_option("bgb-besitz")
    expect(answer).to_have_value("no")
    page.locator("#show-relation").click()
    dialog = page.locator("#relations-dialog")
    expect(dialog).to_be_visible()
    expect(dialog.locator("option:checked").filter(has_text="§ 858 Abs. 1 BGB").first).to_have_count(1)
    page.keyboard.press("Escape")
    page.reload(timeout=90000)
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    expect(page.locator('#checks select[data-branch="p0"]')).to_have_value("bgb-besitz")
    page.goto(base + "#schutzzweck?gesetz=StGB&norm=263")
    expect(page.locator("#subject h1")).to_contain_text("Individualschutz")
    expect(page.locator("#checks")).to_contain_text("Gesetzestext · § 263 StGB")
    choices = page.locator("#checks select[data-answer]")
    expect(choices).to_have_count(5)
    for field in choices.all():
        field.select_option("yes")
    expect(page.locator("#outcome")).to_contain_text("§ 263 StGB")
    expect(page.locator("#outcome .click-result.yes")).to_be_visible()
    page.goto(base + "#schutzzweck?gesetz=BGB&norm=328")
    expect(page.locator("#checks")).to_contain_text("Gesetzestext · § 328 BGB")
    expect(page.locator("#outcome")).to_contain_text("Ergebnis liegt noch nicht vor")
    page.goto(base + "#BGB:858")
    page.locator("#normalfall-uebersicht > summary").click()
    page.locator(".normalfall-schutz > summary").click()
    page.locator('.normalfall-schutz a[href*="fall=bgb-besitz"]').click()
    expect(page.locator('#checks select[data-branch="p0"]')).to_have_value("bgb-besitz")
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    assert not errors, errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url")
    parser.add_argument("--engine", choices=["chromium", "webkit"], default="chromium")
    args = parser.parse_args()
    with sync_playwright() as pw:
        # CHROMIUM_PATH overrides the system browser; without either, Playwright uses its own.
        chromium = os.environ.get("CHROMIUM_PATH") or ("/usr/bin/chromium" if os.path.exists("/usr/bin/chromium") else None)
        opts = ({"args": ["--no-sandbox"], **({"executable_path": chromium} if chromium else {})}
                if args.engine == "chromium" else {"executable_path": pw.webkit.executable_path})
        with getattr(pw, args.engine).launch(**opts) as browser:
            context = browser.new_context(viewport={"width": 390, "height": 844})
            if args.url.startswith("file:"):
                context.route(re.compile(r"^https?://"), lambda route: route.abort())
            checks(context.new_page(), args.url)
    print("Normalfall, Quelle, Direktwahl, Statusfilter, Relation und gespeicherte Antworten geprüft.")
