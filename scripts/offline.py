"""Bundle click assessment, detailed BGB assessment, and costs into one offline HTML."""
from pathlib import Path
import json
import re
import argparse
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path, help="Ausgabedatei für die Offline-Anwendung")
parser.add_argument("--zip", type=Path, help="Zusätzliches ZIP für den öffentlichen Download")
args = parser.parse_args()


def inline_script(match, page):
    content = (root / match[1]).read_text(encoding="utf-8")
    if page == "detail.html" and match[1] == "app.js":
        bridge = (root / "scripts" / "offline-detail.js").read_text(encoding="utf-8")
        # The regular application uses fragment routing and localStorage. Provide the
        # same interfaces backed by the outer file without changing its online code.
        content = (bridge + '\n(() => { "use strict"; const location = window.OfflineDetailRoute; '
                   "const history = location, localStorage = location;\n" + content + "\n})();")
    return "<script>" + re.sub(r"</script", r"<\\/script", content, flags=re.I) + "</script>"


def bundle(name):
    html = (root / name).read_text(encoding="utf-8")
    html = html.replace('<html lang="de">', '<html lang="de" data-offline="true">')
    html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',
                  lambda match: "<style>" + (root / match[1]).read_text(encoding="utf-8") + "</style>", html)
    return re.sub(r'<script src="([^"]+)"></script>', lambda match: inline_script(match, name), html)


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
body.show-costs > :is(header,.click-layout,#semantic-home) { display: none !important; }
#offline-costs { border: 0; width: 100%; height: 100vh; height: 100dvh; display: block; }
#offline-costs[hidden] { display: none; }
</style>
<iframe id="offline-costs" title="Prozesskostenrechner" hidden></iframe>
<script>
const feeFrame = document.getElementById("offline-costs");
function displayFeePage() {
  const page = location.hash.match(/^#kosten(?:\/(gericht(?:-[a-z]+)?))?$/);
  const show = Boolean(page);
  if (!show && !feeFrame.hidden) feeFrame.contentWindow.Relationsdialog?.close();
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
detail_page = json.dumps(bundle("detail.html"), ensure_ascii=False).replace("<", "\\u003c")
detail_switcher = r"""
<style>
body.show-detail > :is(header,.click-layout,#semantic-home,#offline-costs) {display:none!important}
#offline-detail {display:block;width:100%;height:100vh;height:100dvh;border:0}
#offline-detail[hidden] {display:none}
</style>
<iframe id="offline-detail" title="BGB-Detailprüfung" hidden></iframe>
<script>
(() => {
  const detail = document.getElementById("offline-detail");
  window.offlineDetailReturn = "#start";
  let previousHash = location.hash;
  let loaded = false;
  function displayDetailPage() {
    const hash = location.hash;
    const active = /^#detail(?:\/|$)/.test(hash);
    const wasActive = !detail.hidden;
    if (active && !wasActive && previousHash && !/^#(?:detail|kosten)(?:\/|$)/.test(previousHash))
      window.offlineDetailReturn = previousHash;
    previousHash = hash;
    detail.hidden = !active;
    document.body.classList.toggle("show-detail", active);
    if (!active) {
      if (wasActive && loaded) detail.contentWindow.Relationsdialog?.close();
      return;
    }
    if (!detail.hasAttribute("srcdoc")) {
      detail.addEventListener("load", () => {
        loaded = true;
        if (!detail.hidden) document.title = detail.contentDocument.title;
      }, {once:true});
      detail.srcdoc = DETAIL_HTML;
    } else if (loaded) {
      detail.contentWindow.dispatchEvent(new Event("hashchange"));
      document.title = detail.contentDocument.title;
    }
    if (!wasActive) detail.focus();
  }
  window.addEventListener("hashchange", displayDetailPage);
  displayDetailPage();
})();
</script>""".replace("DETAIL_HTML", detail_page)
html = bundle("index.html").replace('href="kosten.html"', 'href="#kosten"')
payload = html.replace("</body>", switcher + detail_switcher + "</body>").encode("utf-8")
args.output.write_bytes(payload)
if args.zip:
    member = ZipInfo("Subsumtionsdarsteller/Start.html", date_time=(1980, 1, 1, 0, 0, 0))
    # Keep identical UNIX permissions and the DOS archive bit on every build host.
    member.create_system = 3
    member.external_attr = (0o100644 << 16) | 0x20
    with ZipFile(args.zip, "w") as archive:
        archive.writestr(member, payload, compress_type=ZIP_DEFLATED, compresslevel=9)
