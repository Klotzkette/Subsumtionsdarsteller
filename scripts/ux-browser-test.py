"""Follow the guided route from reported property damage to a separate civil claim."""
import argparse
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright


def fits(page):
    expect(page.locator("html")).to_be_visible()
    width, content = page.evaluate("[innerWidth, document.documentElement.scrollWidth]")
    assert content <= width + 1, f"The page needs {content}px at a viewport of {width}px"


def verify(page, url, mobile):
    page.goto(url + "#start")
    expect(page.locator("#grundlagen-title")).to_have_text("Ist das rechtliche Problem bekannt?")
    guided = page.locator("#start-guided")
    direct = page.locator("#start-known")
    expect(page.locator(".einstieg-pfadkopf")).to_contain_text("Einstieg wählen")
    # Most readers know the facts first. Both choices must fit on the opening screen.
    for link in (guided, direct):
        expect(link).to_be_in_viewport(ratio=1)
        if mobile:
            assert link.bounding_box()["height"] >= 44
    assert guided.evaluate("""el => Boolean(
        el.compareDocumentPosition(document.getElementById('start-known')) & Node.DOCUMENT_POSITION_FOLLOWING
    )"""), "The guided entry should come first for a screen reader or keyboard"

    guided.click()
    expect(page.locator("#wegweiser-frage")).to_be_focused()
    pointer = page.locator(".wegweiser-zeiger")
    expect(pointer).to_contain_text("Situation wählen")
    pointer.click()
    expect(page.locator(".wegweiser-choice").first).to_be_focused()
    for words in ("Eine mögliche Straftat", "Jemandem wurde etwas weggenommen oder eine Sache wurde beschädigt",
                  "Eine Sache beschädigt oder zerstört"):
        page.locator(".wegweiser-choice").filter(has_text=words).click()
        expect(page.locator("#wegweiser-frage")).to_be_focused()
        expect(page.locator(".wegweiser-gewaehlt")).to_contain_text(words)
    page.locator("#wegweiser-oeffnen").click()
    expect(page.locator("#outcome h2")).to_contain_text("303")
    if mobile:
        tools = page.locator("#fallwerkzeuge")
        tools.locator(":scope > summary").click()
        expect(tools).to_have_attribute("open", "")
        fits(page)
        tools.locator(":scope > summary").click()
        fits(page)

    def option(key, value):
        return page.locator(f'input[data-answer="{key}"][value="{value}"]')

    def answer(key, value):
        option(key, value).locator("xpath=..").click()

    first = option("p0", "unknown")
    expect(first).to_be_attached()
    expect(page.locator('#checks input[data-answer="p0"]:checked')).to_have_count(0)
    answer("p0", "unknown")
    expect(first).to_be_checked()
    expect(page.locator("#folge-sachschaden-haftung")).to_have_count(0)
    answer("p0", "yes")

    # This alternative is a sub-question of the next legal element.
    damage = option("p1.0", "yes")
    if not damage.count():
        page.locator('[data-step="next"]').click()
    parents = damage.locator("xpath=ancestor::details[not(@open)]")
    while parents.count():
        parents.first.locator(":scope > summary").click()
    answer("p1.0", "yes")
    follow = page.locator("#folge-sachschaden-haftung")
    expect(follow).to_be_attached()
    control = page.locator("#strip-folgen" if mobile else "#outcome [data-zu-folgen]")
    if mobile:
        expect(control).to_be_in_viewport(ratio=1)
        assert control.bounding_box()["height"] >= 44
    control.click()
    expect(page.locator("#folge-titel")).to_be_focused()
    expect(follow).to_be_in_viewport()
    fits(page)

    reason = page.locator('details[data-grund="sachschaden-haftung"]')
    reason.locator("summary").click()
    expect(reason.locator("li")).to_have_text(re.compile(r"Beschädigung.*Ja"))
    page.locator(".masthead [data-lang=en-US]").click()
    expect(follow).to_contain_text("property damage")
    expect(reason.locator("summary")).to_have_text("Why this question?")
    expect(reason.locator("li")).to_contain_text("Yes")
    follow.click()
    expect(page.locator("#outcome h2")).to_contain_text("823")
    expect(page.locator('#checks input[data-answer="p0"]:checked')).to_have_count(0)
    expect(page.locator('#outcome .click-result.unknown')).to_be_visible()
    page.go_back()
    expect(follow).to_be_focused()
    expect(page.locator("html")).to_have_attribute("lang", "en-US")
    if not damage.count():
        page.locator('[data-view="menus"]').click()
        expect(page.locator('#checks select[data-answer="p1.0"]')).to_have_value("yes")
    else:
        expect(damage).to_be_checked()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web address of index.html or file URL of the unpacked Start.html")
    parser.add_argument("--mobile", action="store_true", help="Use the iPhone 16 profile in WebKit")
    args = parser.parse_args()
    with sync_playwright() as pw:
        if args.mobile:
            engine = pw.webkit
            executable = engine.executable_path
            options = {**pw.devices["iPhone 16"], "viewport": {"width": 393, "height": 659}}
        else:
            engine = pw.chromium
            executable = "/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else engine.executable_path
            options = {"viewport": {"width": 1366, "height": 900}}
        with engine.launch(executable_path=executable) as browser, browser.new_context(**options, locale="de-DE") as context:
            errors = []
            if args.url.startswith("file:"):
                def forbid(route):
                    errors.append("Unexpected network request " + route.request.url)
                    route.abort()
                context.route(re.compile("^https?://"), forbid)
            page = context.new_page()
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.set_default_timeout(12000)
            page.set_default_navigation_timeout(90000)
            verify(page, args.url, args.mobile)
            assert not errors, errors
            print("Start, geführte Sachbeschädigungsprüfung, bewusste Antworten, Schadensersatz und Rückkehr geprüft.")
