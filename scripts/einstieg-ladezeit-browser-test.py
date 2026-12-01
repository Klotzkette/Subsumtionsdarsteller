"""Keep the legal library download pending while the user chooses the first route."""
import asyncio
import os
from pathlib import Path
from urllib.parse import urlsplit

from playwright.async_api import async_playwright, expect


async def run(browser, english, next_page):
    root = Path(__file__).resolve().parents[1]
    ctx = await browser.new_context(viewport={"width": 393, "height": 852}, is_mobile=True, has_touch=True)
    blocked = asyncio.Event()
    release = asyncio.Event()

    async def serve(route):
        path = urlsplit(route.request.url).path.lstrip("/")
        if path == "data/norms.js":
            blocked.set()
            await release.wait()
        await route.fulfill(path=root / path)

    await ctx.route("https://einstieg.test/**", serve)
    page = await ctx.new_page()
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    if english:
        # Without a URL parameter, the choice from the previous visit still applies.
        await page.add_init_script("localStorage.setItem('subsumtion.sprache.v1', 'en-US')")
    try:
        lang = "" if english else "?lang=de"
        await page.goto("https://einstieg.test/index.html" + lang + "#start", wait_until="commit")
        await asyncio.wait_for(blocked.wait(), timeout=20)
        expect_title = "What's your legal problem?" if english else "Ist das rechtliche Problem bekannt?"
        await expect(page.locator("#grundlagen-title")).to_have_text(expect_title)
        await expect(page.locator(".masthead [data-lang=en-US]")).to_be_visible()
        assert not await page.evaluate("Boolean(window.KlickModell)")
        await page.locator("#start-guided").tap()
        await expect(page.get_by_role("status")).to_have_text(
            "Loading case information." if english else "Die Falldaten werden geladen.")
        await page.go_back(wait_until="commit")
        await expect(page.locator("#grundlagen-title")).to_have_text(expect_title)
        await page.locator(".masthead [data-lang=en-US]").tap()
        await expect(page.locator("#grundlagen-title")).to_have_text("What's your legal problem?")
        await page.locator("#start-" + next_page).tap()
        await expect(page.get_by_role("status")).to_have_text("Loading case information.")
        release.set()
        if next_page == "known":
            await expect(page.locator("#grundlagen-rule")).to_be_visible(timeout=60000)
        else:
            await expect(page.locator("#wegweiser-frage")).to_be_visible(timeout=60000)
        await expect(page.locator("html")).to_have_attribute("lang", "en-US")
        assert not errors, errors
    finally:
        release.set()
        await ctx.close()


async def main():
    async with async_playwright() as pw:
        chromium = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").is_file() else None)
        async with await pw.chromium.launch(executable_path=chromium, args=["--no-sandbox"]) as browser:
            await run(browser, False, "known")
            await run(browser, True, "guided")
    print("Startfrage, beide Sprachen, Zurück und beide Routen vor Abschluss des Datendownloads geprüft.")


if __name__ == "__main__":
    asyncio.run(main())
