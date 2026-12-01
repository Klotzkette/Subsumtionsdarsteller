"""Secondary decision trees share their answers with the live BGB and fee forms."""
from urllib.parse import urljoin

from playwright.sync_api import expect


def verify_secondary(page, base, bundled):
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))

    def visit(path, offline_route, panel):
        page.goto(base + "#" + offline_route if bundled else urljoin(base, path), timeout=120000)
        return page.frame_locator(panel) if bundled else page

    detail = visit("detail.html#433", "detail/433", "#offline-detail")
    trail = detail.locator("#detail-weg")
    expect(trail.locator("[aria-current=step]")).to_contain_text("Vortrag")
    expect(trail.locator(".nw-jump")).to_contain_text("Angebot")
    trail.locator(".nw-jump").click()
    fact = detail.locator('[data-key="p0"][data-field="fact"]')
    expect(fact).to_be_focused()
    fact.fill("Angebot im Geschäft")
    expect(trail.locator(".nw-jump")).to_contain_text("Bewertung")
    trail.locator(".nw-jump").click()
    expect(detail.locator('[data-key="p0"][data-field="vote"]')).to_be_focused()
    detail.locator("#show-workflow").click()
    dialog = detail.locator("#workflow-dialog")
    offer = dialog.locator("summary").filter(has_text="Angebot").first
    offer.click()
    offer.locator("..").get_by_role("button", name="Im Formular bearbeiten", exact=True).click()
    detail.locator('[data-key="p0"][data-field="fact"]').fill("Angebot im Geschäft")
    detail.locator('[data-key="p0"][data-field="vote"]').select_option("yes")
    detail.locator("#show-workflow").click()
    expect(dialog.locator('summary').filter(has_text="Angebot").locator('[data-state="yes"]')).to_be_visible()
    page.keyboard.press("Escape")
    detail.locator('[data-action="relation"]').first.click()
    detail.locator("#relations-dialog [data-workflow-open]").click()
    expect(dialog.get_by_text("Relation", exact=True).last).to_be_visible()
    page.keyboard.press("Escape")
    expect(detail.locator("#relations-dialog")).to_be_visible()
    page.keyboard.press("Escape")

    costs = visit("kosten.html#prozesskosten", "kosten", "#offline-costs")
    if bundled:
        expect(page.locator("body > .masthead")).to_be_hidden()
        expect(page.locator("#case-workspace")).to_be_hidden()
        expect(page.locator("#offline-costs")).to_be_in_viewport(ratio=0.99)
    process_trail = costs.locator("#prozess-weg")
    expect(process_trail.locator(".nw-jump")).to_contain_text("berechnet")
    expect(process_trail.locator("[aria-current=step]")).to_have_count(0)
    costs.locator("#amount").fill("")
    expect(process_trail.locator("[aria-current=step]")).to_contain_text("Streitwert")
    process_trail.locator(".nw-jump").click()
    expect(costs.locator("#amount")).to_be_focused()
    costs.locator("#amount").fill("5000")
    expect(process_trail.locator(".nw-jump")).to_contain_text("berechnet")
    costs.locator("#show-workflow").click()
    dialog = costs.locator("#workflow-dialog")
    for title in ("Berechnungsgrundlage", "Streitwert in Euro"):
        dialog.locator("summary").filter(has_text=title).first.click()
    dialog.get_by_role("button", name="10.000 €", exact=True).click()
    expect(costs.locator("#amount")).to_have_value("10000")
    page.keyboard.press("Escape")

    court = visit("kosten.html#gericht", "kosten/gericht", "#offline-costs")
    court_trail = court.locator("#court-widget .nebenweg")
    expect(court_trail.locator("[aria-current=step]")).to_contain_text("Gericht")
    court_trail.locator(".nw-jump").click()
    expect(court.locator(".gc-inputs select").first).to_be_focused()
    court.locator("#show-workflow").click()
    dialog = court.locator("#workflow-dialog")
    dialog.locator("summary").filter(has_text="Gerichtsbarkeit oder Verfahren").click()
    dialog.locator("button.wf-jump").filter(has_text="Zivilgericht").click()
    expect(dialog.get_by_text("Welcher Verfahrensschritt soll berechnet werden?", exact=True)).to_be_visible()
    expect(court.locator(".gc-inputs select").first).to_have_value("zivil")
    page.keyboard.press("Escape")
    expect(court_trail.locator("[aria-current=step]")).to_contain_text("Verfahren")
    court_trail.locator(".nw-jump").click()
    expect(court.locator(".gc-inputs select").nth(1)).to_be_focused()
    assert not errors, errors
