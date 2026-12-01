// Display the translation of the selected provision. A passage must stay distinguishable
// from a translation of the complete section, especially when quoting it in a worksheet.
(() => {
  "use strict";
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char =>
    ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[char]);
  function link(url, label) {
    return /^https:\/\//.test(url || "") ?
      '<a href="' + escape(url) + '" rel="noreferrer" target="_blank">' + label + '</a>' : "";
  }
  function render(law, id, original, {excerpt = false, quote = false} = {}) {
    const record = window.EnglishLaw.get(law, id);
    const german = '<p class="law-text" lang="de">' + escape(original) + '</p>';
    const translation = record?.text && '<p class="law-text" lang="en">' + escape(record.text) + '</p>';
    const englishLink = record?.kind === "link"
      ? link(record.sectionLink || record.source, record.sectionLink ? "Read this provision in English online" : "Open the English translation of this law online")
      : record?.kind === "working" && record.sectionLink ? link(record.sectionLink, "English translation on the federal portal") : "";
    const source = translation ? link(record.source, record.kind === "eu" ? "English source on EUR-Lex" : "German source text") : "";
    const note = [record?.credit, record?.edition].filter(Boolean).map(escape).join(" · ");
    const metadata = [source, englishLink, note].filter(Boolean).join(" · ");
    let body;
    if (translation) {
      const label = record.kind === "eu" ? "English EU text" : "English working translation";
      const fullText = '<p class="law-language-label">' + label + '</p>' + translation;
      body = excerpt
        ? '<p class="law-language-label">Selected passage in the German original</p>' + german +
          '<details class="law-parallel"><summary>Read the full provision in English</summary>' + fullText + '</details>'
        : fullText + '<details class="law-parallel"><summary>Read the German original</summary>' + german + '</details>';
    } else {
      body = '<p class="law-language-label">' + (record?.sectionLink ? "German original · English translation available online" :
        record ? "German original · An English edition of this law is available online" :
        "German original · English translation unavailable here") + '</p>' + german;
    }
    const group = quote ? ' id="source-passage"' : "";
    return '<div class="law-bilingual" translate="no" data-sprache-skip' + group + '>' +
      '<div class="law-only-de">' + german + '</div><div class="law-only-en" lang="en-US">' + body +
      (metadata ? '<p class="law-language-source">' + metadata + '</p>' : '') + '</div></div>';
  }
  window.Gesetzessprache = {render};
})();
