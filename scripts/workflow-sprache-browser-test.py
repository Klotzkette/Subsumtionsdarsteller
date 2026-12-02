"""Check language and decision-tree state across web pages and the offline file."""
import argparse
import os
import re
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright


def switch(scope, language, host=".masthead"):
    scope.locator(host + ' .sprachwahl button[data-lang="' + language + '"]').click()
    expect(scope.locator("html")).to_have_attribute("lang", language)


def run(page, url, offline):
    if offline:
        page.goto(url + "#start")
        expect(page.locator("html")).to_have_attribute("lang", "de")
    else:
        page.goto(url + "?lang=en-US#start")
        expect(page.locator("html")).to_have_attribute("lang", "en-US")
        switch(page, "de")
        expect(page).to_have_url(re.compile(r"[?]lang=de#start$"))
        page.reload()
        expect(page.locator("html")).to_have_attribute("lang", "de")
    switch(page, "en-US")
    expect(page.locator("#grundlagen-title")).to_have_text("What's your legal problem?")
    page.locator("#show-workflow").click()
    tree = page.locator("#workflow-dialog")
    expect(tree.get_by_role("heading", name="Decision tree", exact=True)).to_be_visible()
    tree.get_by_role("button", name=re.compile("Help me find the right topic", re.I)).click()
    tree.get_by_role("button", name=re.compile("Get paid or get money back")).click()
    expect(page).to_have_url(re.compile(r"#wegweiser="))
    expect(tree).to_be_visible()
    route = page.evaluate("location.hash")
    switch(page, "de", "#workflow-dialog")
    expect(tree.get_by_role("heading", name="Entscheidungsbaum", exact=True)).to_be_visible()
    assert page.evaluate("location.hash") == route
    page.keyboard.press("Escape")
    expect(tree).to_be_hidden()

    page.goto(url + "#beispiele")
    page.locator("#show-workflow").click()
    bike = tree.get_by_role("button", name=re.compile("Ein Fahrrad für 120 Euro"))
    expect(bike).to_be_visible()
    switch(page, "en-US", "#workflow-dialog")
    tree.get_by_role("button", name=re.compile("A bicycle for €120")).click()
    example = page.locator("#fallbeispiel")
    expect(example).to_be_visible()
    expect(tree).to_be_hidden()
    expect(example.get_by_role("heading", name="A bicycle for €120")).to_be_visible()
    switch(page, "de", "#fallbeispiel")
    page.keyboard.press("Escape")
    expect(page.locator("#beispiel-katalog .beispielkarte").first).to_be_focused()

    page.goto(url + "#433")
    page.locator("#show-workflow").click()
    leaf = tree.locator('[data-wf-key="p0"]')
    leaf.locator(":scope > summary").click()
    leaf.get_by_role("button", name="Ja", exact=True).click()
    switch(page, "en-US", "#workflow-dialog")
    expect(tree.locator('[data-wf-key="assessment"] > summary .wf-name')).to_contain_text(re.compile("purchase price", re.I))
    expect(leaf.get_by_role("button", name="Yes", exact=True)).to_have_attribute("aria-pressed", "true")
    page.keyboard.press("Escape")
    # Rendered assessment and source remain attached to the same provision.
    expect(page.locator("#subject h1")).to_contain_text(re.compile("purchase price", re.I))
    page.locator("#source details").filter(has=page.locator(".law-bilingual")).locator(":scope > summary").click()
    english = page.locator("#source .law-only-en")
    expect(english).to_be_visible()
    expect(english.locator(".law-language-label")).to_have_text("English working translation")
    expect(english.locator(".law-text[lang=en]")).to_contain_text(re.compile("seller", re.I))
    english.locator(".law-parallel > summary").click()
    expect(english.locator(".law-text[lang=de]")).to_contain_text("Verkäufer")
    switch(page, "de")
    expect(page.locator("#subject h1")).to_have_text("Kaufpreis verlangen")
    expect(page.locator("#source .law-only-de")).to_be_visible()
    switch(page, "en-US")
    page.locator("#show-relation").click()
    relation = page.locator("#relations-dialog")
    expect(relation).to_be_visible()
    relation.locator("[data-workflow-open]").click()
    expect(tree).to_be_visible()
    page.keyboard.press("Escape")
    expect(relation).to_be_visible()
    page.keyboard.press("Escape")

    for fragment, label in (("#KI-VO:113", "English EU text"),
                            ("#BGB:1005", "German original · English translation available online"),
                            ("#MaBV:11", "German original · English translation unavailable here")):
        page.goto(url + fragment)
        source = page.locator("#source details").filter(has=page.locator(".law-bilingual"))
        source.locator(":scope > summary").click()
        expect(source.locator(".law-only-en > .law-language-label")).to_have_text(label)
        if fragment == "#KI-VO:113":
            expect(source.locator(".law-text[lang=en]")).to_contain_text("2 December 2027")
        if fragment == "#BGB:1005":
            expect(source.get_by_role("link", name="Read this provision in English online")).to_have_attribute(
                "href", re.compile(r"/englisch_bgb/englisch_bgb.html#p\d+$"))
        if fragment == "#MaBV:11":
            expect(source.locator(".law-only-en [lang=de]")).to_be_visible()

    for path, fragment, frame_id in (("kosten.html#gericht", "#kosten/gericht", "#offline-costs"),
                                     ("detail.html#433", "#detail/433", "#offline-detail")):
        page.goto(url + fragment if offline else urljoin(url, path))
        scope = page.frame_locator(frame_id) if offline else page
        expect(scope.locator("html")).to_have_attribute("lang", "en-US")
        scope.locator("#show-workflow").click()
        dialog = scope.locator("#workflow-dialog")
        expect(dialog.get_by_role("heading", name="Decision tree", exact=True)).to_be_visible()
        assert dialog.locator(".wf-node:visible").count() > 0
        switch(scope, "de", "#workflow-dialog")
        expect(dialog).to_be_visible()
        if offline:
            expect(page.locator("html")).to_have_attribute("lang", "de")
        switch(scope, "en-US", "#workflow-dialog")
        page.keyboard.press("Escape")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Web address of index.html or file URL of the offline file")
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    args = parser.parse_args()
    offline = args.url.startswith("file:")
    with sync_playwright() as pw:
        chromium = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").exists() else None)
        engine = getattr(pw, args.engine)
        options = {"executable_path": chromium, "args": ["--no-sandbox"]} if args.engine == "chromium" else {"executable_path": engine.executable_path}
        with engine.launch(**options) as browser:
            for width in (1366, 375):
                ctx = browser.new_context(viewport={"width": width, "height": 820})
                errors = []
                if offline:
                    def block(route):
                        errors.append("Unexpected request: " + route.request.url)
                        route.abort()
                    ctx.route(re.compile("^https?://"), block)
                page = ctx.new_page()
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                page.set_default_timeout(12000)
                page.set_default_navigation_timeout(90000)
                run(page, args.url, offline)
                assert not errors, errors
                ctx.close()
                print(f"{width} px: language, decision tree, case state, legal source, analysis and secondary pages passed", flush=True)
