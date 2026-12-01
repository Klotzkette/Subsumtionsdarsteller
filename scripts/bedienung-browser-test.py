"""Test navigation, relation dialog history and the phone layout in a real browser.

Pass the address of index.html (Pages or localhost) or the absolute file URL of the
bundled offline file. The offline file serves the detail check from a frame; the web
version serves it from detail.html next to index.html.
"""
import argparse
import os
import re
from urllib.parse import unquote

from playwright.sync_api import expect, sync_playwright


def fragment(page):
    return unquote(page.evaluate("location.hash"))


def click_checks(page, base):
    """Entry, counter rights, group status, unknown addresses."""
    page.goto(base + "#start", timeout=90000)
    page.evaluate("localStorage.clear(); sessionStorage.clear()")
    page.reload(timeout=90000)
    # A defence found through the questions ends with a result and without counter rights.
    page.locator("#start-guided").click()
    page.get_by_text("Mich gegen eine Forderung wehren").click()
    page.get_by_text("Ich habe schon gezahlt oder geleistet").click()
    page.locator("#wegweiser-oeffnen").click()
    expect(page.locator("#subject h1")).to_be_visible()
    assert fragment(page).startswith("#BGB:362"), fragment(page)
    page.locator('[data-view="menus"]').click()
    for field in page.locator("#checks select[data-answer]").all():
        field.select_option("yes")
    expect(page.locator("#outcome .click-result.yes")).to_be_visible()
    expect(page.locator("[data-offene-frage]")).to_have_count(0)
    expect(page.locator("#counter")).not_to_contain_text("Einwendungen und Einreden")
    # The status of a group follows a real click at once.
    page.goto(base + "#InsO:17~0")
    page.locator('[data-view="menus"]').click()
    page.locator('#checks select[data-answer="p0.1"]').select_option("yes")
    expect(page.locator("#checks [data-tree-group] .tree-status").first).to_have_text("Erfüllt")
    # When a case is unresolved, its result links to a real, editable question.
    page.goto(base + "#433")
    page.locator('[data-view="steps"]').click()
    pending = page.locator("#outcome [data-offene-frage]")
    expect(pending).to_be_visible()
    key = pending.get_attribute("data-offene-frage")
    pending.click()
    expect(page.locator('[id="merkmal-' + key + '"]')).to_be_visible()
    page.locator("#shortcut").click()
    expect(pending).to_have_attribute("data-offene-frage", "counter-mode")
    pending.click()
    expect(page.locator("#counter-mode")).to_be_focused()
    page.locator("#counter-mode").select_option("none")
    expect(pending).to_have_count(0)
    # Unknown addresses lead to the start page, known ones stay.
    for wrong in ("#tankbetrugg", "#StGB:263~99"):
        page.goto(base + wrong)
        page.wait_for_function("location.hash === '#start'")
    page.goto(base + "#tankbetrug")
    expect(page.locator("#subject h1")).to_contain_text("Tankfüllung")


def relation_checks(page, base):
    """Browser back closes the relation; the check stays; norm jumps keep working."""
    dialog = page.locator("#relations-dialog")
    page.goto(base + "#start")
    page.goto(base + "#BGB:433")
    expect(page.locator("#subject h1")).to_be_visible()
    page.locator("#show-relation").click()
    expect(dialog).to_be_visible()
    expect(dialog).to_contain_text("Die Klickprüfung beginnt mit den Angaben zum Fall.")
    page.go_back()
    expect(dialog).to_be_hidden()
    assert fragment(page).startswith("#BGB:433"), fragment(page)
    for _ in range(2):
        page.locator("#show-relation").click()
        expect(dialog).to_be_visible()
        page.keyboard.press("Escape")
        expect(dialog).to_be_hidden()
        page.wait_for_timeout(300)
    assert fragment(page).startswith("#BGB:433"), fragment(page)
    # A norm reference inside the relation opens the relation of that norm.
    page.locator("#show-relation").click()
    expect(dialog).to_be_visible()
    link = dialog.locator('a[href*="relation=1"]').first
    target = unquote(link.get_attribute("href")).replace("?relation=1", "").replace("&relation=1", "")
    link.click()
    page.wait_for_function("target => decodeURIComponent(location.hash) === target", arg=target)
    expect(dialog).to_be_visible()
    page.go_back()
    expect(dialog).to_be_hidden()
    assert fragment(page) == target, fragment(page)
    page.go_back()
    page.wait_for_function("decodeURIComponent(location.hash).startsWith('#BGB:433')")
    page.go_back()
    page.wait_for_function("location.hash === '#start'")
    # Relation and click check take over each other's answer on a feature.
    page.goto(base + "#ehegattenbuergschaft")
    page.locator('[data-view="menus"]').click()
    first = page.locator("#checks select[data-answer]").first
    key = first.get_attribute("data-answer")
    first.select_option("no")
    page.locator("#show-relation").click()
    pleading = dialog.locator("select").filter(has=page.locator('option[value="insufficient"]')).first
    expect(pleading).to_have_value("no")
    pleading.select_option("yes")
    dialog.locator("[data-close]").click()
    expect(page.locator(f'#checks select[data-answer="{key}"]')).to_have_value("yes")
    # "relation=1" opens the relation once; it does not come back on reload.
    page.goto(base + "#wegweiser=2.0")
    page.locator("#wegweiser-relation").click()
    expect(dialog).to_be_visible()
    assert "relation=1" not in fragment(page), fragment(page)
    page.keyboard.press("Escape")
    expect(dialog).to_be_hidden()
    page.reload(timeout=90000)
    expect(page.locator("#subject h1")).to_be_visible()
    expect(dialog).to_be_hidden()
    # The question page stays in place after the chooser dialog was closed.
    page.goto(base + "#wegweiser=4")
    page.locator("#show-relation").click()
    expect(dialog.locator(".rd-content > *").first).to_be_visible()
    dialog.locator("[data-close]").click()
    expect(page.locator(".wegweiser-choice").first).to_be_visible()


def detail_checks(page, base, offline):
    """A norm reference in the relation of the detailed BGB check opens the sub-check."""
    if offline:
        page.goto(base + "#start")
        page.goto(base + "#detail/433")
        scope = page.frame_locator("#offline-detail")
        start, sub = "#detail/433", "#detail/433~0/145~0~p0"
    else:
        page.goto(base.rsplit("/", 1)[0] + "/detail.html#433", timeout=90000)
        scope = page
        start, sub = "#433", "#433~0/145~0~p0"
    dialog = scope.locator("#relations-dialog")
    scope.get_by_role("button", name="Als Relation anzeigen").first.click()
    expect(dialog).to_be_visible()
    page.go_back()
    expect(dialog).to_be_hidden()
    assert fragment(page) == start, fragment(page)
    scope.get_by_role("button", name="Als Relation anzeigen").first.click()
    expect(dialog).to_be_visible()
    dialog.locator("a, button").filter(has_text=re.compile(r"^§ ?145")).first.click()
    page.wait_for_function("target => decodeURIComponent(location.hash) === target", arg=sub)
    expect(dialog).to_be_hidden()
    expect(scope.locator("h1").first).to_contain_text("Bindung an den Antrag")
    page.go_back()
    page.wait_for_function("target => decodeURIComponent(location.hash) === target", arg=start)
    scope.get_by_role("button", name="Als Relation anzeigen").first.click()
    expect(dialog).to_be_visible()
    dialog.locator("[data-close]").click()
    expect(dialog).to_be_hidden()
    assert fragment(page) == start, fragment(page)


def fee_dialog_back(page, base):
    offline = base.startswith("file:")
    page.goto(base + "#start")
    page.goto(base + "#kosten/gericht" if offline else base.rsplit("/", 1)[0] + "/kosten.html#gericht")
    scope = page.frame_locator("#offline-costs") if offline else page
    scope.locator("#court-relation").click()
    dialog = scope.locator("#relations-dialog")
    expect(dialog).to_be_visible()
    page.go_back()
    expect(dialog).to_be_hidden()
    expect(scope.locator("#court-relation")).to_be_visible()


def deadline_checks(page, base):
    page.goto(base + "#start")
    page.locator("#start-guided").click()
    page.get_by_text("Miete und Wohnung", exact=True).click()
    page.get_by_text("Streit um die Betriebskostenabrechnung", exact=True).click()
    page.locator("#wegweiser-datum").fill("2025-12-31")
    page.locator("#wegweiser-oeffnen").click()
    page.locator('[data-view="menus"]').click()
    row = page.locator("#checks details.decision-fold").filter(has=page.locator(".frist-am-merkmal")).first
    if not row.evaluate("n => n.open"):
        row.locator(":scope > summary").click()
    note = row.locator(".frist-am-merkmal")
    note.locator("summary").click()
    expect(note).to_contain_text("31.12.2026")
    note.get_by_role("button", name="Frist für dieses Merkmal übernehmen").click()
    expect(note.locator("summary")).to_have_text("Übernommene Frist")
    expect(row.locator("select[data-branch]").first).to_have_value("-1")
    page.reload(timeout=90000)
    expect(note).to_contain_text("31.12.2026")
    note.get_by_role("button", name="Zuordnung lösen").click()
    expect(note.locator("summary")).to_have_text("Frist aus dem Einstieg")
    # The seller's limitation defence keeps the calculated date separate from
    # whether suspension, a new start or other facts change the legal answer.
    page.goto(base + "#wegweiser=1.1.0.0")
    page.locator("#wegweiser-datum").fill("2025-10-06")
    page.locator("#wegweiser-oeffnen").click()
    page.locator("#counter-mode").select_option("yes")
    page.locator('input[data-defense="214"]').check()
    defense = page.locator("#merkmal-d214-2")
    defense.locator(".frist-am-merkmal summary").click()
    defense.get_by_role("button", name="Frist für dieses Merkmal übernehmen").click()
    expect(defense).to_contain_text("06.10.2027")
    expect(defense.locator("select[data-answer]")).to_have_value("unknown")


def new_case_checks(page, base):
    page.goto(base + "#start")
    page.locator("#start-guided").click()
    page.get_by_text("Eine Sache bekommen, reparieren lassen oder schützen", exact=True).click()
    page.get_by_text("Eine Marke, eine geschäftliche Bezeichnung oder ein Design schützen", exact=True).click()
    page.get_by_text("Die Verwendung meiner Marke unterbinden", exact=True).click()
    page.locator("#wegweiser-oeffnen").click()
    expect(page.locator("#subject h1")).to_contain_text("Markenverletzung unterbinden")
    expect(page.locator("#outcome")).to_contain_text("Ergebnis liegt noch nicht vor")
    page.locator("#show-relation").click()
    expect(page.locator("#relations-dialog")).to_contain_text("Markenverletzung unterbinden")
    page.go_back()
    expect(page.locator("#relations-dialog")).to_be_hidden()
    page.goto(base + "#BGB:632a")
    page.locator('[data-view="menus"]').click()
    node = page.locator("#checks details.decision-fold").filter(has_text="Art des Vertrags").first
    if not node.evaluate("n => n.open"):
        node.locator(":scope > summary").click()
    node.get_by_role("link", name="§ 3 MaBV prüfen", exact=True).click()
    expect(page.locator("#subject h1")).to_contain_text("Bauträgerrate")
    page.go_back()
    expect(node).to_be_visible()


def phone_checks(page, base):
    """On a phone the check comes first and the status strip stays in view."""
    page.goto(base + "#start", timeout=90000)
    page.evaluate("localStorage.clear(); sessionStorage.clear()")
    page.locator("#start-known").click()
    tiles = page.locator(".gebiets-kacheln")
    tiles.locator("summary").click()
    tiles.get_by_role("button", name="Marken- und Designrecht").click()
    expect(page.locator("#grundlagen-area")).to_have_value("markendesign")
    expect(page.locator("#grundlagen-rule")).to_be_focused()
    page.goto(base + "#wegweiser=2.0")
    expect(page.locator("#wegweiser-oeffnen")).to_be_in_viewport()
    page.locator(".wegweiser-frist input[type=date]").fill("2026-08-31")
    expect(page.locator(".wegweiser-frist-zeile").first).to_contain_text("28.02.2027")
    page.reload(timeout=90000)
    expect(page.locator(".wegweiser-frist input[type=date]")).to_have_value("2026-08-31")
    page.locator("#wegweiser-oeffnen").click()
    expect(page.locator("#subject h1")).to_be_in_viewport()
    positions = page.evaluate("""() => [
        document.querySelector('#checks .choices').getBoundingClientRect().bottom,
        document.querySelector('#result-strip').getBoundingClientRect().top
    ]""")
    assert positions[0] <= positions[1] + 1, positions
    page.locator("#checks label:has(input[value=no])").first.click()
    strip = page.locator("#result-strip")
    expect(strip).to_be_in_viewport()
    expect(strip).to_contain_text("Voraussetzung verneint")
    small = page.evaluate(
        """() => [...document.querySelectorAll('.click-row .choices span, .stepper button, #strip-result, #strip-relation')]
            .map((el) => el.getBoundingClientRect()).filter((r) => r.height > 0 && r.height < 43.5).length"""
    )
    assert small == 0, small
    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
    # With the dispute status shown, four answers fit without a break inside a word.
    page.goto(base + "#ehegattenbuergschaft")
    page.locator("#show-disputed").check()
    page.locator('.stepper button[data-step="next"]').click()
    wrapped = page.evaluate(
        """() => [...document.querySelectorAll('.click-row .choices span')].filter((el) => {
            if (!el.getBoundingClientRect().width) return false;
            const range = document.createRange();
            range.selectNodeContents(el);
            return new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top))).size > 1;
        }).map((el) => el.textContent.trim())"""
    )
    assert not wrapped, wrapped
    page.locator('[data-view="menus"]').click()
    heights = page.evaluate(
        """() => [...document.querySelectorAll('#checks select[data-answer], #checks select[data-branch]')]
            .map((el) => el.getBoundingClientRect().height).filter((h) => h > 0)"""
    )
    assert heights and min(heights) >= 43.5, heights


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url")
    parser.add_argument("--engine", choices=["chromium", "webkit"], default="chromium")
    args = parser.parse_args()
    offline = args.url.startswith("file:")
    with sync_playwright() as pw:
        # CHROMIUM_PATH overrides the system browser; without either, Playwright uses its own.
        chromium = os.environ.get("CHROMIUM_PATH") or ("/usr/bin/chromium" if os.path.exists("/usr/bin/chromium") else None)
        opts = {"args": ["--no-sandbox"], **({"executable_path": chromium} if chromium else {})}
        if args.engine == "webkit":
            opts = {"executable_path": pw.webkit.executable_path}
        with getattr(pw, args.engine).launch(**opts) as browser:
            for size, mobile, parts in (
                ({"width": 1366, "height": 900}, False, (click_checks, relation_checks, None, fee_dialog_back, deadline_checks, new_case_checks)),
                ({"width": 360, "height": 740}, True, (phone_checks,)),
            ):
                context = browser.new_context(viewport=size, is_mobile=mobile, has_touch=mobile, locale="de-DE")
                if offline:
                    context.route(re.compile(r"^https?://"), lambda route: route.abort())
                page = context.new_page()
                page.set_default_timeout(9000)
                errors = []
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                for part in parts:
                    if part is None:
                        detail_checks(page, args.url, offline)
                    else:
                        part(page, args.url)
                assert not errors, errors
                context.close()
    print("Bedienung geprüft: Einstieg, Gegenrechte, Relation und Verlauf, Detailprüfung, Smartphone (" + ("Offline-Datei" if offline else "Webfassung") + ")")
