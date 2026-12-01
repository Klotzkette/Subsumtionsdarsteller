"""Exercise both entry routes and rotate an open assessment on iPhone WebKit profiles.

Pass the web URL of index.html or the file URL of the extracted Start.html.
Playwright's device profiles include the reduced content height with browser chrome.
"""
import argparse
import re
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright


GERMAN = "Ist das rechtliche Problem bekannt?"
ENGLISH = "What's your legal problem?"


def fits_width(scope):
    # Compare against the actual CSS viewport; an overflow can enlarge innerWidth on iOS.
    root = scope.locator("html")
    assert root.evaluate("el => el.scrollWidth <= el.clientWidth + 1"), (
        "Content extends past the viewport", root.evaluate("el => [el.scrollWidth, el.clientWidth]")
    )


def tap_target(control):
    expect(control).to_be_visible()
    size = control.bounding_box()
    assert size["width"] >= 43.5 and size["height"] >= 43.5, (control, size)


def notice(scope):
    for lang, words in (("de", r"Experiment zum deutschen Recht"), ("en-US", r"Experiment in German law")):
        line = scope.locator(f'.projekt-kurzinfo [lang="{lang}"]')
        expect(line).to_be_visible()
        expect(line).to_contain_text(re.compile(words, re.I))


def language(scope, code, toolbar=".masthead"):
    control = scope.locator(f'{toolbar} button[data-lang="{code}"]')
    tap_target(control)
    control.tap()
    expect(scope.locator("html")).to_have_attribute("lang", code)


def entry(page, url):
    page.goto(url + "#start")
    heading = page.locator("#grundlagen-title")
    expect(heading).to_have_text(GERMAN)
    notice(page)
    links = [page.locator("#start-known"), page.locator("#start-guided")]
    for lang, title in (("de", GERMAN), ("en-US", ENGLISH)):
        language(page, lang)
        expect(heading).to_have_text(title)
        notice(page)
        fits_width(page)
        for link in links:
            tap_target(link)
            expect(link).to_be_in_viewport(ratio=1)

    links[0].tap()
    expect(page).to_have_url(re.compile(r"#grundlagen$"))
    page.go_back()
    expect(heading).to_have_text(ENGLISH)
    links[0].tap()
    area = page.locator("#grundlagen-area")
    rule = page.locator("#grundlagen-rule")
    for menu in (area, rule):
        tap_target(menu)
        assert menu.evaluate("el => parseFloat(getComputedStyle(el).fontSize) >= 16"), "iOS may zoom the picker"
    area.select_option("bgb")
    price = rule.locator("option").filter(has_text=re.compile("purchase price", re.I)).first
    rule.select_option(price.get_attribute("value"))
    page.locator("#grundlagen-open").tap()
    expect(page.locator("#subject h1")).to_contain_text(re.compile("purchase price", re.I))

    page.goto(url + "#start")
    language(page, "de")
    links[1].tap()
    expect(page).to_have_url(re.compile(r"#wegweiser$"))
    # Select goals by their persistent destinations, irrespective of copy revisions.
    for path in ("0", "0.0", "0.0.0"):
        link = page.locator(f'.wegweiser-choice[href="#wegweiser={path}"]')
        tap_target(link)
        link.tap()
        fits_width(page)
    opener = page.locator("#wegweiser-oeffnen")
    tap_target(opener)
    opener.tap()
    expect(page.locator("#subject h1")).to_contain_text(re.compile("Kaufpreis"))
    expect(page.locator("#outcome .click-result.unknown")).to_be_visible()


def assessment(page, portrait, landscape):
    answer = page.locator('#checks .choices label:has(input[value="no"]) span').first
    tap_target(answer)
    expect(answer).to_be_in_viewport(ratio=1)
    assert answer.evaluate("""el => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return el.closest('label').contains(hit);
    }"""), "An overlay covers the first answer"
    answer.tap()
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    strip = page.locator("#strip-relation")
    tap_target(strip)
    strip.tap()
    relation = page.locator("#relations-dialog")
    expect(relation).to_be_visible()
    tree_button = relation.locator("[data-workflow-open]")
    tap_target(tree_button)
    tree_button.tap()
    graph = page.locator("#workflow-dialog")
    expect(graph).to_be_visible()
    leaf = graph.locator('[data-wf-key="p0"]')
    expect(leaf.locator(":scope > summary .wf-status")).to_have_attribute("data-state", "no")
    for size in (landscape, portrait):
        page.set_viewport_size(size)
        fits_width(page)
        assert graph.evaluate("el => el.scrollWidth <= el.clientWidth + 1"), (size, "Graph overflows")
        expect(graph.locator(".wf-actions")).to_be_in_viewport(ratio=1)
        tap_target(leaf.locator(":scope > summary"))
    language(page, "en-US", "#workflow-dialog")
    expect(leaf.locator(":scope > summary .wf-status")).to_have_attribute("data-state", "no")
    close = graph.get_by_role("button", name="Close", exact=True)
    tap_target(close)
    close.tap()
    expect(relation).to_be_visible()
    close = relation.locator("[data-close]")
    tap_target(close)
    close.tap()
    expect(relation).to_be_hidden()
    expect(page.locator("#outcome .click-result.no")).to_be_visible()
    page.set_viewport_size(landscape)
    fits_width(page)
    menus = page.locator('[data-view="menus"]')
    tap_target(menus)
    menus.tap()
    offer = page.locator('#checks select[data-answer="p0"]')
    tap_target(offer)
    expect(offer).to_have_value("no")
    offer.select_option("unknown")
    expect(page.locator("#outcome .click-result.unknown")).to_be_visible()
    page.set_viewport_size(portrait)


def complete_case(page, url):
    # Discharge by performance is a short check with no further defense stage.
    page.goto(url + "#BGB:362")
    page.locator('[data-view="menus"]').tap()
    expect(page.locator("#outcome .click-result.unknown")).to_be_visible()
    controls = page.locator("#checks select[data-answer]")
    assert controls.count() > 0
    for control in controls.all():
        control.select_option("yes")
    expect(page.locator("#outcome .click-result.yes")).to_be_visible()
    menu = page.locator(".masthead .telefon-menue")
    opener = menu.locator("summary")
    tap_target(opener)
    opener.tap()
    shortcut = menu.locator("#criminal")
    href = shortcut.get_attribute("href")
    tap_target(shortcut)
    shortcut.tap()
    expect(page).to_have_url(re.compile(re.escape(href) + "$"))
    assert not menu.evaluate("el => el.open"), "Area menu remains open after choosing a destination"


def secondary(page, url, offline):
    for path, fragment, frame_id in (("kosten.html#gericht", "#kosten/gericht", "#offline-costs"),
                                     ("detail.html#433", "#detail/433", "#offline-detail")):
        page.goto(url + fragment if offline else urljoin(url, path))
        scope = page.frame_locator(frame_id) if offline else page
        fits_width(scope)
        notice(scope)
        expect(scope.locator("html")).to_have_attribute("lang", "en-US")
        button = scope.locator("#show-workflow")
        tap_target(button)
        button.tap()
        graph = scope.locator("#workflow-dialog")
        expect(graph).to_be_visible()
        close = graph.get_by_role("button", name="Close", exact=True)
        tap_target(close)
        close.tap()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web address of index.html or file URL of the offline Start.html")
    args = parser.parse_args()
    offline = args.url.startswith("file:")
    with sync_playwright() as pw, pw.webkit.launch(executable_path=pw.webkit.executable_path) as browser:
        for model in ("iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro Max"):
            with browser.new_context(**pw.devices[model], locale="de-DE") as context:
                errors = []
                if offline:
                    def block(route):
                        errors.append("Unexpected online resource " + route.request.url)
                        route.abort()
                    context.route(re.compile("^https?://"), block)
                page = context.new_page()
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                page.set_default_timeout(12000)
                page.set_default_navigation_timeout(90000)
                entry(page, args.url)
                portrait = pw.devices[model]["viewport"]
                landscape = pw.devices[model + " landscape"]["viewport"]
                assessment(page, portrait, landscape)
                complete_case(page, args.url)
                secondary(page, args.url, offline)
                assert not errors, errors
                print(f"{model}, {portrait} / {landscape}: both routes, language, answers, rotation and dialogs passed.", flush=True)
