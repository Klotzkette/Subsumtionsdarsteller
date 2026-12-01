"""Exercise conditional cross-domain links in the form and graphical decision tree."""
import argparse
import os
import re
from pathlib import Path
from urllib.parse import unquote, urljoin

from playwright.sync_api import expect, sync_playwright


PROCEEDS = "geldwaesche-meldepflicht"
TRANSACTION = "meldung-transaktion"


def reveal(locator):
    groups = locator.locator("xpath=ancestor::details[not(@open)]")
    while groups.count():
        groups.first.locator(":scope > summary").click()


def field(page, key):
    return page.locator(f'#checks select[data-answer="{key}"]')


def answer(page, key, value):
    control = field(page, key)
    reveal(control)
    control.select_option(value)


def destination(page, law, section, area):
    expect(page.locator("#outcome h2")).to_contain_text(re.compile(rf"(?:§|Section) {section} {law}"))
    expect(page.locator("#" + area)).to_have_attribute("aria-current", "page")


def verify(page, url):
    page.goto(url + "#StGB:261~13")
    page.locator('[data-view="menus"]').click()
    destination(page, "StGB", "261", "criminal")
    link = page.locator("#folge-" + PROCEEDS)
    phone = page.evaluate("matchMedia('(pointer: coarse)').matches && innerWidth <= 710")
    shortcut = page.locator("#strip-folgen")
    for value in ("unknown", "no", "disputed"):
        answer(page, "p0", value)
        expect(link).to_have_count(0)
        if phone:
            expect(shortcut).to_be_hidden()
    answer(page, "p0", "yes")
    expect(link).to_be_visible()
    if phone:
        expect(shortcut).to_be_visible()
        expect(shortcut).to_have_text("Folgefragen")
        expect(shortcut).to_be_in_viewport(ratio=1)
        box = shortcut.bounding_box()
        assert min(box["width"], box["height"]) >= 44, "Follow-up shortcut is too small to tap"
        shortcut.tap()
        expect(page.locator("#folge-titel")).to_be_focused()
        expect(page.locator("#folge-titel")).to_be_in_viewport()
        assert link.bounding_box()["height"] >= 44, "Follow-up link is too small to tap"
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Follow-up panel overflows the phone"
    expect(page.locator("#outcome .click-result.unknown")).to_be_visible()
    german_label = link.inner_text()
    link.click()
    destination(page, "GwG", "43", "aml")
    expect(field(page, "p0")).to_have_value("unknown")
    next_link = page.locator("#folge-" + TRANSACTION)
    expect(next_link).to_have_count(0)
    answer(page, "p0", "yes")
    trigger = page.locator('#checks select[data-branch="p1"]')
    reveal(trigger)
    trigger.select_option(label="Mögliche strafbare Herkunft")
    for key in ("p1.b0.0", "p1.b0.1"):
        answer(page, key, "yes")
    expect(next_link).to_have_count(0)
    answer(page, "p2", "yes")
    expect(page.locator("#outcome .click-result.yes")).to_be_visible()
    expect(next_link).to_be_visible()
    next_link.click()
    destination(page, "GwG", "46", "aml")
    # A duty to report in the parent case is not evidence that the bank sent a report.
    expect(field(page, "p0")).to_have_value("unknown")
    steps = unquote(page.url.split("#", 1)[1]).split("/")
    assert [s.split("~")[0] for s in steps] == ["StGB:261", "GwG:43", "GwG:46"], steps
    page.go_back()
    destination(page, "GwG", "43", "aml")
    expect(next_link).to_be_focused()
    expect(field(page, "p2")).to_have_value("yes")
    back = page.locator('#subject .step-links a').first
    back.click()
    destination(page, "StGB", "261", "criminal")
    expect(link).to_be_focused()
    expect(field(page, "p0")).to_have_value("yes")
    page.locator('.masthead [data-lang="en-US"]').click()
    expect(page.locator("html")).to_have_attribute("lang", "en-US")
    expect(link).not_to_have_text(german_label)
    if phone:
        expect(shortcut).to_have_text("Follow-ups")
    answer(page, "p0", "unknown")
    expect(link).to_have_count(0)
    if phone:
        expect(shortcut).to_be_hidden()

    page.locator("#show-workflow").click()
    graph = page.locator("#workflow-dialog")
    branch = graph.locator(f'a[data-folge="{PROCEEDS}"]')
    expect(branch).to_have_count(0)
    leaf = graph.locator('[data-wf-key="p0"]')
    leaf.locator(":scope > summary").click()
    leaf.get_by_role("button", name="Yes", exact=True).click()
    reveal(branch)
    expect(branch).to_be_visible()
    branch.click()
    expect(graph.locator(".wf-title")).to_have_text("Section 43 GwG")
    assert graph.evaluate("el => el.scrollWidth <= el.clientWidth"), "Diagram overflows the viewport"
    page.go_back()
    expect(graph.locator(".wf-title")).to_have_text("Section 261 StGB")
    expect(branch).to_be_focused()
    branch.click()
    expect(graph.locator(".wf-title")).to_have_text("Section 43 GwG")
    graph.get_by_role("button", name="Close", exact=True).click()
    destination(page, "GwG", "43", "aml")
    expect(field(page, "p2")).to_have_value("yes")
    expect(next_link).to_be_visible()
    page.locator('.masthead [data-lang="de"]').click()

    # A user can also append a provision from a completely different field.
    manual = page.locator("#folge-auswahl")
    manual.click()
    page.locator("#folge-gesetz").select_option("AGG")
    page.locator("#folge-vorschrift").select_option("15")
    page.locator("#folge-variante").select_option(label="Entschädigung wegen Benachteiligung im Arbeitsleben")
    choose = page.locator("#folge-oeffnen")
    expect(choose).to_be_visible()
    choose.click()
    destination(page, "AGG", "15", "civil")
    expect(page.locator("#variant option:checked")).to_have_text("Entschädigung wegen Benachteiligung im Arbeitsleben")
    page.go_back()
    destination(page, "GwG", "43", "aml")
    expect(manual).to_be_focused()

    page.goto(url + "#StGB:261~13")
    page.locator("#show-relation").click()
    relation = page.locator("#relations-dialog")
    repeated = relation.locator(f'.rel-folge a[data-folge="{PROCEEDS}"]')
    allegation = relation.locator('select[data-rel-focus="neutral-start-p0-allegation"]')
    reveal(allegation)
    allegation.select_option("unknown")
    expect(repeated).to_have_count(0)
    allegation.select_option("yes")
    expect(repeated).to_be_visible()
    reply = relation.locator('select[data-rel-focus="neutral-response-p0-reply"]')
    reveal(reply)
    reply.select_option("deny")
    expect(repeated).to_be_visible()
    repeated.click()
    expect(relation).to_be_visible()
    expect(relation).to_contain_text("§ 43 GwG")
    page.reload()
    destination(page, "GwG", "43", "aml")
    expect(next_link).to_be_visible()

    page.goto(url + "#StGB:303~0")
    damages = page.locator("#folge-sachschaden-haftung")
    expect(damages).to_have_count(0)
    answer(page, "p1.0", "no")
    answer(page, "p1.1", "yes")
    expect(damages).to_be_visible()
    damages.click()
    destination(page, "BGB", "823", "civil")
    expect(page.locator("#variant option:checked")).to_have_text("Verletzung eines absoluten Rechts · Abs. 1")
    expect(field(page, "p0")).to_have_value("unknown")

    offline = url.startswith("file:")
    page.goto(url + "#detail/433~1" if offline else urljoin(url, "detail.html#433~1"))
    reader = page.frame_locator("#offline-detail") if offline else page
    reader.locator('#heading .toolbar a[href*="weitereNorm=1"]').click()
    destination(page, "BGB", "433", "civil")
    expect(page.locator("#variant option:checked")).to_have_text("Übergabe und Übereignung · Abs. 1")
    expect(page.locator("#folge-gesetz")).to_be_focused()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web address of index.html or file URL of the unpacked Start.html")
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--mobile", action="store_true", help="Use an iPhone 16-sized touch viewport")
    args = parser.parse_args()
    with sync_playwright() as pw:
        engine = getattr(pw, args.engine)
        chromium = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else None)
        options = {"executable_path": chromium, "args": ["--no-sandbox"]} if args.engine == "chromium" else {"executable_path": engine.executable_path}
        profile = pw.devices["iPhone 16"] if args.mobile else {"viewport": {"width": 1366, "height": 900}}
        with engine.launch(**options) as browser, browser.new_context(**profile, locale="de-DE") as ctx:
            errors = []
            if args.url.startswith("file:"):
                def block(route):
                    errors.append("Unexpected online request: " + route.request.url)
                    route.abort()
                ctx.route(re.compile("^https?://"), block)
            page = ctx.new_page()
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.set_default_timeout(12000)
            page.set_default_navigation_timeout(90000)
            verify(page, args.url)
            assert not errors, errors
            print(f"Follow-up assessments checked in {args.engine}: StGB → GwG → GwG and StGB → BGB; form, diagram, analysis, language, manual selection and Back.")
