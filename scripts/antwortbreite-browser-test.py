"""Measure the actual answer text and its tap target at phone sizes and 200% text."""
import argparse
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright


PHONE_SIZES = ((393, 15), (440, 15), (320, 15), (393, 24), (320, 30))
GEOMETRY = """els => els.map(el => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const target = el.getBoundingClientRect();
    const lines = [...range.getClientRects()];
    return {text: el.textContent, width: target.width, height: target.height,
        lines: lines.length, fits: target.left >= -1 &&
        target.right <= document.documentElement.clientWidth + 1 && lines.every(line =>
            line.left >= target.left - 1 && line.right <= target.right + 1 &&
            line.top >= target.top - 1 && line.bottom <= target.bottom + 1)};
})"""


def sizes(page, scope):
    for width, font in PHONE_SIZES:
        page.set_viewport_size({"width": width, "height": 700})
        scope.locator("html").evaluate("(el, size) => el.style.fontSize = size + 'px'", font)
        yield width, font
    page.set_viewport_size({"width": 393, "height": 700})
    scope.locator("html").evaluate("el => el.style.removeProperty('font-size')")


def labels_fit(page, scope, controls, *, multiline=False):
    expect(controls.first).to_be_visible()
    for width, font in sizes(page, scope):
        for label in controls.evaluate_all(GEOMETRY):
            assert (label["lines"] and (multiline or label["lines"] == 1) and label["fits"]
                    and min(label["width"], label["height"]) >= 44), (width, font, label)


def select_fits(page, scope, field, value):
    expect(field).to_be_attached()
    parents = field.locator("xpath=ancestor::details[not(@open)]")
    while parents.count():
        parents.first.locator(":scope > summary").click()
    field.select_option(value)
    expect(field).to_have_value(value)
    for width, font in sizes(page, scope):
        fits = field.evaluate("""el => {
            const css = getComputedStyle(el), box = el.getBoundingClientRect();
            const ctx = document.createElement('canvas').getContext('2d');
            ctx.font = css.fontSize + ' ' + css.fontFamily;
            const caption = ctx.measureText(el.selectedOptions[0].textContent).width;
            return box.height >= 44 && box.width >= 44 &&
                el.clientWidth >= caption + parseFloat(css.paddingLeft) +
                    Math.max(16, parseFloat(css.paddingRight));
        }""")
        assert fits, (width, font, field.input_value())


def verify(page, url, offline):
    page.goto(url + "#StGB:303", timeout=90000)
    labels = page.locator("#checks .choices label > span")
    no = labels.filter(has_text="Nein")
    expect(no).to_have_count(1)
    for width, font in sizes(page, page):
        bounds = page.locator(".masthead").evaluate("""header =>
            [...header.querySelectorAll('button, a, summary')].map(el => el.getBoundingClientRect())
                .filter(box => box.width && box.height).map(box => [box.left, box.right, box.y + box.height / 2])""")
        assert all(left >= -1 and right <= width + 1 for left, right, _ in bounds), (width, font, bounds)
        if font == 15:
            centers = [center for _, _, center in bounds]
            assert max(centers) - min(centers) < 2, (width, bounds)
    labels_fit(page, page, labels)
    page.locator('#checks label:has(input[value="yes"])').click()
    expect(page.locator('input[data-answer="p1.0"][value="no"]')).to_be_visible()
    page.locator("#show-disputed").check()
    expect(labels).to_have_count(4)
    for lang, negative in (("en-US", "No"), ("de", "Nein")):
        page.locator(f'.masthead [data-lang="{lang}"]').click()
        expect(page.locator('#checks label:has(input[value="no"]) span')).to_have_text(negative)
        labels_fit(page, page, labels)
        page.locator("#show-workflow").click()
        parent = page.locator('[data-wf-key="p1"]')
        for node in (parent, parent.locator('[data-wf-key="p1.0"]')):
            if not node.evaluate("el => el.open"):
                node.locator(":scope > summary").click()
        buttons = parent.locator('[data-wf-key="p1.0"] > .wf-body > .wf-decisions button[aria-pressed]')
        expect(parent.get_by_role("button", name=negative, exact=True)).to_be_visible()
        labels_fit(page, page, buttons)
        page.keyboard.press("Escape")

    page.locator('[data-view="menus"]').click()
    select_fits(page, page, page.locator('select[data-answer="p1.0"]'), "no")
    page.locator('[data-view="steps"]').click()
    page.goto(url + "#543?fachpfad=Fristlose%20K%C3%BCndigung%20der%20Wohnung%20wegen%20Zahlungsverzugs")
    step = page.locator("#fall-schritt")
    step.select_option(step.locator("option").filter(has_text="Schonfristzahlung").get_attribute("value"))
    branches = page.locator("#checks .branch-picks button")
    labels_fit(page, page, page.locator("#checks .branch-picks").get_by_role("button", name="Nein", exact=True))
    labels_fit(page, page, branches, multiline=True)

    page.goto(url + "#433")
    page.locator("#show-relation").click()
    select_fits(page, page, page.locator('#relations-dialog [data-rel-focus="counter"]'), "none")
    page.keyboard.press("Escape")
    for path, fragment, panel, selector in (
            ("detail.html#433", "#detail/433", "#offline-detail", 'select[data-key="p0"][data-field="vote"]'),
            ("kosten.html#prozesskosten", "#kosten", "#offline-costs", '.stage-content:not([hidden]) select:has(option[value="no"])')):
        page.goto(url + fragment if offline else urljoin(url, path), timeout=90000)
        scope = page.frame_locator(panel) if offline else page
        if path.startswith("detail"):
            scope.locator("#show-workflow").click()
            offer = scope.locator("#workflow-dialog summary").filter(has_text="Angebot").first
            offer.click()
            offer.locator("..").get_by_role("button", name="Im Formular bearbeiten", exact=True).click()
        else:
            scope.locator(".stage-toggle").first.check()
        select_fits(page, scope, scope.locator(selector).first, "no")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web URL of index.html or file URL of the unpacked Start.html")
    parser.add_argument("--engine", choices=("webkit", "chromium"), default="webkit")
    args = parser.parse_args()
    with sync_playwright() as pw:
        engine = getattr(pw, args.engine)
        chromium = Path("/usr/bin/chromium")
        exe = str(chromium) if args.engine == "chromium" and chromium.is_file() else engine.executable_path
        with engine.launch(executable_path=exe) as browser, browser.new_context(**pw.devices["iPhone 16"]) as ctx:
            verify(ctx.new_page(), args.url, args.url.startswith("file:"))
    print("Einzeilige Antworten, Touch-Ziele, Fallweichen und Auswahlfelder bei bis zu 200 % Schrift geprüft.")
