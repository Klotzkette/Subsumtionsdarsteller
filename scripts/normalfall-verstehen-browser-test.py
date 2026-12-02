"""Follow a worked example, then verify the person's own decisions and their reasons."""
import argparse
import os
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright


def verify(page, url, screenshots=None):
    pointer = page.locator("#fall-pruefweg [data-pfad-fehlt]")
    overview = page.locator("#normalfall-uebersicht")
    reason = page.locator("#ergebnisgrund")

    def snapshot(name):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        if screenshots:
            screenshots.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=screenshots / (name + ".png"))

    def open_fold(fold):
        if not fold.evaluate("el => el.open"):
            fold.locator(":scope > summary").click()

    def records():
        return page.evaluate("""() => {
            const saved = JSON.parse(localStorage.getItem('subsumtion.klick.v1'));
            return Object.entries(saved?.vault || {}).map(([id, state]) =>
                [id, state.answers, state.counter, state.defenses]);
        }""")

    page.goto(url + "#start")
    page.locator('.beispiele-einstieg[href="#beispiele"]').click()
    catalog = page.locator("#beispiel-katalog")
    expect(catalog).to_be_visible()
    catalog.locator('a[href*="433"][href*="beispiel=1"]').first.click()
    example = page.locator("#fallbeispiel .fallbeispiel")
    expect(example).to_have_attribute("open", "")
    expect(page).to_have_url(re.compile("beispiel=1"))
    example_dialog = page.locator("#fallbeispiel")
    expect(example_dialog).to_be_visible()
    page.locator("[data-beispiel-eigener-fall]").click()
    expect(page).not_to_have_url(re.compile("beispiel=1"))
    offer = page.locator("#merkmal-p0")
    expect(offer.locator('.merkmal-regel[data-regel="erforderlich"]')).to_be_visible()
    snapshot("frage")
    help_box = offer.locator("details.merkmal-hilfe")
    open_fold(help_box)
    expect(help_box.locator(".merkmal-wirkung")).to_contain_text(re.compile("Ja.*Nein", re.S))
    expect(help_box.locator(".merkmal-beispiel")).to_be_visible()
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(offer.locator(".merkmal-regel")).to_contain_text("requires this element")
    expect(help_box.locator(".merkmal-wirkung")).to_contain_text("remains unresolved")
    page.locator('.masthead [data-lang="de"]').click()
    offer.locator('label:has([value="unknown"])').click()
    expect(pointer).to_have_attribute("data-pfad-fehlt", "p0")
    before = records()
    assert any(state[1].get("p0") == "unknown" for state in before)

    page.locator("#beispiel-ansehen").click()
    expect(example_dialog).to_be_visible()
    open_fold(example)
    answer = example.locator("details.beispiel-loesung")
    typical = answer.locator(".beispiel-normal .beispiel-ergebnis")
    alternative = answer.locator(".beispiel-anders .beispiel-ergebnis")
    expect(typical).to_be_hidden()
    open_fold(answer)
    expect(typical).to_contain_text("120 Euro")
    expect(typical).to_be_visible()
    expect(answer.locator('li[data-beispiel-key="p0"]')).to_be_visible()
    expect(answer.locator('li[data-beispiel-key="p1"]')).to_be_visible()
    expect(answer.locator("li[data-beispiel-key]").first).to_contain_text("Angebot")
    snapshot("beispiel")
    answer.locator("label.beispiel-abwandlung").click()
    expect(typical).to_be_hidden()
    expect(alternative).to_be_visible()
    expect(alternative).to_contain_text("Gegenangebot")
    expect(pointer).to_have_attribute("data-pfad-fehlt", "p0")
    assert records() == before, "Reading the worked example changed the user's own case"

    example_dialog.locator('[data-lang="en-US"]').click()
    expect(example.locator(":scope > summary")).to_have_text("Walk through an example")
    open_fold(example)
    open_fold(answer)
    expect(answer.locator(":scope > summary")).to_have_text("Show the solution")
    answer.locator('label:has([value="anders"])').click()
    expect(alternative).to_contain_text("counteroffer")
    answer.locator('label:has([value="normal"])').click()
    expect(answer.locator('li[data-beispiel-key="p0"]')).to_contain_text("Offer", ignore_case=True)
    assert records() == before
    example_dialog.locator('[data-lang="de"]').click()
    page.locator("[data-beispiel-eigener-fall]").click()
    expect(example_dialog).to_be_hidden()

    open_fold(overview)
    expect(overview.locator(".normalfall-obersatz")).to_be_visible()
    expect(overview.locator('.normalfall-ergebnis')).to_be_visible()
    expect(overview.locator('[data-nf-key="p2"][data-nf-regel="any"]')).to_be_visible()
    expected = page.evaluate("""() => {
        const path = KlickModell.paths("BGB", "433").find(item => item.title === "Kaufpreiszahlung · Abs. 2");
        function keys(nodes, prefix) {
            return nodes.flatMap((n, i) => [prefix + i, ...keys(n.all || n.any || [], prefix + i + ".")]);
        }
        return keys(path.checks, "p");
    }""")
    shown = overview.locator("[data-nf-key]").evaluate_all("nodes => nodes.map(n => n.dataset.nfKey)")
    assert set(shown) == set(expected), f"Overview differs from the purchase-price assessment: {shown}"
    select_offer = overview.locator('[data-nf-key="p0"] .nf-kopf [data-pfad-frage="p0"]')
    select_offer.click()
    expect(offer.locator('input[value="unknown"]')).to_be_checked()
    page.locator("#shortcut").click()
    expect(pointer).to_have_attribute("data-pfad-fehlt", "counter-mode")
    page.locator("#counter-mode").select_option("none")
    expect(page.locator("#outcome .click-result.yes")).to_be_visible()
    open_fold(reason)
    for key in ("p0", "p1", "p2.0", "p3.0", "counter-mode"):
        expect(reason.locator(f'[data-grund-frage="{key}"]')).to_be_visible()
    # Other possible routes to a contract were unnecessary in this case.
    expect(reason.locator('[data-grund-frage="p2.1"]')).to_have_count(0)
    snapshot("ergebnis")
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(reason.locator(":scope > summary")).to_have_text("What explains this result?")
    expect(reason.locator('[data-grund-frage="p1"]')).to_contain_text("Acceptance")
    page.locator('.masthead [data-lang="de"]').click()
    reason.locator('[data-grund-frage="p1"]').click()
    page.locator('#merkmal-p1 label:has(input[value="no"])').click()
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    open_fold(reason)
    expect(reason.locator('[data-grund-frage="p1"]')).to_be_visible()

    page.goto(url + "#BGB:164?fachpfad=Anscheinsvollmacht")
    expect(page.locator("#variant option:checked")).to_contain_text("Anscheinsvollmacht")
    open_fold(overview)
    citation = overview.locator("details.norm-beleg").filter(has_text="VIII ZR 289/09").first
    link = citation.get_by_role("link", include_hidden=True)
    expect(link).to_be_hidden()
    assert "VIII ZR 289/09" not in page.locator("body").inner_text()
    open_fold(citation)
    expect(link).to_be_visible()
    expect(link).to_contain_text("11.05.2011")
    expect(link).to_have_attribute("href", re.compile("docid=KORE310992011"))
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(link).to_contain_text("Federal Court of Justice")
    snapshot("fundstelle")

    page.goto(url + "#schutzgesetze?fall=bgb-besitz")
    page.locator('.masthead [data-lang="de"]').click()
    page.locator('[data-view="menus"]').click()
    source = page.locator("#checks details.fallquelle").filter(has_text="LwZR 6/07").first
    expect(source).to_be_attached()
    assert "LwZR 6/07" not in page.locator("body").inner_text()
    open_fold(source)
    expect(source).to_contain_text("LwZR 6/07")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web URL of index.html or file URL of the unpacked Start.html")
    parser.add_argument("--mobile", action="store_true", help="Use an iPhone 16-sized WebKit viewport")
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium", help="Desktop browser engine")
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    with sync_playwright() as pw:
        engine = pw.webkit if args.mobile else getattr(pw, args.engine)
        options = {"executable_path": engine.executable_path}
        if engine.name == "chromium":
            if chrome := os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else None):
                options["executable_path"] = chrome
        profile = ({**pw.devices["iPhone 16"], "viewport": {"width": 393, "height": 659}} if args.mobile
                   else {"viewport": {"width": 1366, "height": 900}})
        with engine.launch(**options) as browser, browser.new_context(**profile, locale="de-DE") as context:
            errors = []

            def forbid_network(route):
                errors.append("Unexpected network request " + route.request.url)
                route.abort()

            if args.url.startswith("file:"):
                context.route(re.compile("^https?://"), forbid_network)
            page = context.new_page()
            page.set_default_timeout(12000)
            page.set_default_navigation_timeout(90000)
            page.on("pageerror", lambda error: errors.append(str(error)))
            verify(page, args.url, args.screenshots)
            assert not errors, errors
            print("Beispiel ohne Falländerung, Merkmalsübersicht, offene und entschiedene Angaben, Ergebnisbegründung und Belege auf Wunsch geprüft.")
