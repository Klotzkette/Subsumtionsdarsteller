"""Check rendered grayscale, text contrast and keyboard focus on all three pages.

python scripts/graustufen-browser-test.py --offline /path/to/Start.html
The web edition is served from the repository inside Playwright. With --offline
the same interactions run again with the single HTML file as the only resource.
"""
import argparse
import os
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


# Test the authored surface, including generated markers and the actual paint
# colors of gradients and shadows. Exclude images, SVG content and the OS picker.
PALETTE = r"""root => {
    const issues = new Set();
    function check(element, style, suffix = "") {
        const paints = ["color", "backgroundColor", "backgroundImage", "boxShadow", "textShadow", "accentColor"];
        if (style.outlineStyle !== "none") paints.push("outlineColor");
        for (const edge of ["Top", "Right", "Bottom", "Left"])
            if (parseFloat(style["border" + edge + "Width"]) > 0) paints.push("border" + edge + "Color");
        for (const key of paints) {
            for (const match of style[key].matchAll(/rgba?\(([^)]+)\)/g)) {
                const [r, g, b, a = 1] = match[1].split(/[,\s/]+/).map(Number);
                if (a > 0 && Math.max(r, g, b) - Math.min(r, g, b) > 1)
                    issues.add(element.tagName.toLowerCase() + (element.id ? "#" + element.id : "") +
                        suffix + " " + key + " " + match[0]);
            }
        }
    }
    for (const node of [root, ...root.querySelectorAll("*")]) {
        if (node.closest("svg,picture") || node.matches("img,option,optgroup,canvas") || !node.getClientRects().length)
            continue;
        const style = getComputedStyle(node);
        if (style.visibility !== "visible") continue;
        check(node, style);
        for (const pseudo of ["::before", "::after"]) {
            const generated = getComputedStyle(node, pseudo);
            if (!["none", "normal"].includes(generated.content)) check(node, generated, pseudo);
        }
        if (node.matches("dialog[open]")) check(node, getComputedStyle(node, "::backdrop"), "::backdrop");
        if (node.matches("summary")) check(node, getComputedStyle(node, "::marker"), "::marker");
    }
    return [...issues].slice(0, 12);
}"""

# Sample both ends of a neutral gradient behind the text. Composite translucent
# surfaces with the next painted ancestor, using a white browser canvas.
TEXT_CONTRAST = r"""el => {
    const rgb = value => Array.from(value.matchAll(/rgba?\(([^)]+)\)/g),
        m => m[1].split(/[,\s/]+/).map(Number));
    const mix = (front, back) => front[0] * (front[3] ?? 1) + back * (1 - (front[3] ?? 1));
    let bg = [255];
    const chain = [];
    for (let p = el; p; p = p.parentElement) chain.unshift(getComputedStyle(p));
    for (const layer of chain) {
        const base = rgb(layer.backgroundColor)[0];
        if (base) bg = bg.map(b => mix(base, b));
        const gradient = rgb(layer.backgroundImage);
        if (gradient.length) bg = gradient.flatMap(c => bg.map(b => mix(c, b)));
        bg = [Math.min(...bg), Math.max(...bg)];
    }
    const s = getComputedStyle(el), ink = rgb(s.color)[0];
    const luminance = n => {
        n /= 255;
        return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    };
    const contrasts = bg.map(b => {
        const values = [luminance(mix(ink, b)), luminance(b)];
        return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
    });
    const px = parseFloat(s.fontSize);
    const large = px >= 24 || (px >= 18.67 && Number(s.fontWeight) >= 700);
    return {ratio: Math.min(...contrasts), minimum: large ? 3 : 4.5, color:s.color, bg};
}"""


def surface(root, name, text_selector):
    expect(root).to_be_visible()
    colors = root.evaluate(PALETTE)
    assert not colors, f"{name}: farbige Elemente {colors}"
    sample = root.locator(text_selector).first
    expect(sample).to_be_visible()
    contrast = sample.evaluate(TEXT_CONTRAST)
    assert contrast["ratio"] + 0.01 >= contrast["minimum"], f"{name}: Textkontrast {contrast}"


def checks(page, entry, bundled):
    page.goto(entry + "#start")
    body = page.locator("body")
    surface(body, "Start", "#grundlagen-title")
    page.goto(entry + "#wegweiser=2")
    surface(body, "Wegweiser", ".wegweiser-choice-label")

    link = page.locator(".wegweiser-choice").first
    page.keyboard.press("Tab")
    link.focus()
    expect(link).to_be_focused()
    outline = link.evaluate("""e => {const s = getComputedStyle(e);
        return e.matches(':focus-visible') && parseFloat(s.outlineWidth) >= 1 && s.outlineStyle !== 'none'}""")
    assert outline, "Der fokussierte Wegweiserlink braucht eine sichtbare Tastaturmarkierung"
    surface(body, "Tastaturfokus", ".wegweiser-choice-label")

    page.goto(entry + "#BGB:362")
    page.locator('[data-view="menus"]').click()
    surface(body, "Klickprüfung", "#subject h1")
    fields = page.locator("#checks select[data-answer]")
    assert fields.count() > 0
    captions = set()
    for value in ("yes", "no", "unknown", "disputed"):
        for field in fields.all():
            field.select_option(value)
        result = page.locator("#outcome .click-result")
        expect(result).to_have_class(re.compile(r"\b" + value + r"\b"))
        surface(result, "Status " + value, "strong")
        captions.add(result.locator("strong").inner_text())
    assert len(captions) == 4, "Jeder der vier Zustände braucht eine unterscheidbare Beschriftung"

    page.locator("#show-relation").click()
    dialog = page.locator("#relations-dialog")
    surface(dialog, "Relation", "#relation-dialog-title")
    dialog.locator("[data-close]").click()
    for path, offline_hash, frame_id, title in (
        ("kosten.html#prozesskosten", "#kosten", "#offline-costs", "#process-panel h1"),
        ("kosten.html#gericht", "#kosten/gericht", "#offline-costs", "#court-title"),
        ("detail.html#433", "#detail/433", "#offline-detail", "#heading h1"),
    ):
        page.goto(entry + offline_hash if bundled else entry.rsplit("/", 1)[0] + "/" + path)
        scope = page.frame_locator(frame_id) if bundled else page
        surface(scope.locator("body"), path, title)


def run(browser, root, offline, width):
    context = browser.new_context(offline=True, viewport={"width": width, "height": 820},
                                  is_mobile=width < 700, has_touch=width < 700)
    entry = "https://pruefer.test/index.html"
    errors = []

    def serve(route):
        url = urlsplit(route.request.url)
        path = (root / unquote(url.path).lstrip("/")).resolve()
        if url.hostname == "pruefer.test" and path.is_relative_to(root):
            if offline and url.path == "/index.html":
                route.fulfill(path=offline, content_type="text/html; charset=utf-8")
                return
            if not offline and path.is_file():
                route.fulfill(path=path)
                return
        errors.append(route.request.url)
        route.abort()

    try:
        context.route("**/*", serve)
        page = context.new_page()
        page.set_default_timeout(12000)
        page.set_default_navigation_timeout(90000)
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        checks(page, entry, bool(offline))
        assert not errors, errors
    finally:
        context.close()
    print(f"{'Offline' if offline else 'Web'}, {width} px: Graustufen, Kontrast, Fokus und Prüfzustände geprüft.", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--offline", type=Path)
    args = parser.parse_args()
    with sync_playwright() as pw:
        chromium = os.getenv("CHROMIUM_PATH") or ("/usr/bin/chromium" if Path("/usr/bin/chromium").exists() else None)
        with pw.chromium.launch(executable_path=chromium, args=["--no-sandbox"]) as browser:
            for bundle in ([None, args.offline.resolve()] if args.offline else [None]):
                for viewport in (1366, 375):
                    run(browser, args.root.resolve(), bundle, viewport)
