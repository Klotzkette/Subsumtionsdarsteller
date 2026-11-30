"""Bundle the click assessment and its fee calculator into one offline HTML file."""
from pathlib import Path
import json
import re
import sys

root = Path(__file__).resolve().parents[1]


def inline_script(match):
    content = (root / match[1]).read_text(encoding="utf-8")
    return "<script>" + re.sub(r"</script", r"<\\/script", content, flags=re.I) + "</script>"


def bundle(name):
    html = (root / name).read_text(encoding="utf-8")
    html = html.replace('<html lang="de">', '<html lang="de" data-offline="true">')
    html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',
                  lambda match: "<style>" + (root / match[1]).read_text(encoding="utf-8") + "</style>", html)
    return re.sub(r'<script src="([^"]+)"></script>', inline_script, html)


fee_page = bundle("kosten.html").replace("</body>", r"""
<script>
document.addEventListener("click", event => {
  const href = event.target.closest("a")?.getAttribute("href");
  if (href && /^#(?:gericht(?:-[a-z]+)?|prozesskosten)$/.test(href)) {
    event.preventDefault();
    parent.location.hash = href === "#prozesskosten" ? "#kosten" : "#kosten/" + href.slice(1);
    return;
  }
  if (href && /^([.]\/)?index[.]html(#.*)?$/.test(href)) {
    event.preventDefault();
    parent.location.hash = href.includes("#") ? href.slice(href.indexOf("#")) : "#start";
  }
});
</script></body>""")
# Keep the calculator's document, styles, form and event handlers isolated.
embedded = json.dumps(fee_page, ensure_ascii=False).replace("<", "\\u003c")
switcher = r"""
<style>
body.show-costs > :is(header,.click-layout,#semantic-home) { display: none; }
#offline-costs { border: 0; width: 100%; height: 100vh; height: 100dvh; display: block; }
#offline-costs[hidden] { display: none; }
</style>
<iframe id="offline-costs" title="Prozesskostenrechner" hidden></iframe>
<script>
const feeFrame = document.getElementById("offline-costs");
function displayFeePage() {
  const page = location.hash.match(/^#kosten(?:\/(gericht(?:-[a-z]+)?))?$/);
  const show = Boolean(page);
  document.body.classList.toggle("show-costs", show);
  feeFrame.hidden = !show;
  if (show) {
    const view = page[1] || "prozesskosten";
    const update = () => feeFrame.contentWindow.dispatchEvent(new CustomEvent("offline-kostenansicht", {detail:view}));
    if (!feeFrame.hasAttribute("srcdoc")) {
      feeFrame.addEventListener("load", () => {
        if (document.body.classList.contains("show-costs")) displayFeePage();
      }, {once:true});
      feeFrame.srcdoc = EMBEDDED_HTML;
    } else update();
    document.title = (page[1] ? "Gerichtskostenrechner" : "Prozesskostenrechner") + " · Subsumtionsdarsteller";
    feeFrame.focus();
  }
}
document.addEventListener("click", event => {
  const link = event.target.closest("a")?.getAttribute("href");
  const cost = link?.match(/^kosten[.]html(?:#(gericht(?:-[a-z]+)?))?$/);
  if (cost) {
    event.preventDefault();
    location.hash = "#kosten" + (cost[1] ? "/" + cost[1] : "");
  }
});
window.addEventListener("hashchange", displayFeePage);
displayFeePage();
</script>""".replace("EMBEDDED_HTML", embedded)
html = bundle("index.html").replace('href="kosten.html"', 'href="#kosten"')
Path(sys.argv[1]).write_text(html.replace("</body>", switcher + "</body>"), encoding="utf-8")
