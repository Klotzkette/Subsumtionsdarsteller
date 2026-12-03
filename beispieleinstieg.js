// The examples are a separate reading view. Only the assessment form edits a case.
(() => {
  "use strict";
  if (typeof document === "undefined" || !document.querySelector) return;
  const dialog = document.getElementById("fallbeispiel");
  if (typeof dialog?.showModal !== "function") return;

  const element = (tag, cls, de, en) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (de) {
      node.dataset.de = de;
      node.dataset.en = en;
      node.textContent = window.Sprache?.get() === "en-US" ? en : de;
    }
    return node;
  };
  let origin, lastExample, galleryArea = "", openOwnCase = false;
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link?.hash && new URLSearchParams(link.hash.split("?")[1]).get("beispiel") === "1")
      origin = {from: location.hash, to: link.hash};
  });
  const ownLink = dialog.querySelector("[data-beispiel-eigener-fall]");
  ownLink.onclick = () => { openOwnCase = true; };
  function dismiss() {
    if (origin && origin.to === location.hash) history.back();
    else location.replace(ownLink.hash);
  }
  dialog.querySelector(".beispiel-schliessen").onclick = dismiss;
  dialog.oncancel = event => { event.preventDefault(); dismiss(); };

  function catalog(host, hrefFor) {
    const section = element("section", "grundlagen-start beispiele-seite");
    section.id = "beispiel-katalog";
    const back = element("a", "to-home", "Zur Startfrage", "Back to the start");
    back.href = "#start";
    const title = element("h1", "", "Normalfälle mit Lösung", "Worked examples");
    title.tabIndex = -1;
    const desc = element("p", "beispiele-einfuehrung",
      "Wählen Sie einen Fall. Die Lösung zeigt zu jedem Merkmal die passende Tatsache. In der Abwandlung sehen Sie, wie eine andere Angabe das Ergebnis verändert.",
      "Choose a case to see which facts meet each legal requirement and how changing a fact affects the outcome.");
    const list = element("ul", "beispielkatalog-liste");
    const filterLabel = element("label", "beispiel-filter-label", "Beispiele nach Lebensbereich", "Examples by area of life");
    filterLabel.htmlFor = "beispiel-bereich";
    const filter = element("select", "beispiel-filter");
    filter.id = filterLabel.htmlFor;
    const option = (value, label) => {
      const item = element("option", "", ...label);
      item.value = value;
      filter.append(item);
    };
    option("", ["Alle Lebensbereiche", "All areas of life"]);
    for (const [area, label] of Object.entries(window.AlltagsIntake.areas)) option(area, label);
    if (!lastExample || origin?.from !== "#beispiele") galleryArea = "";
    filter.value = galleryArea;
    filter.onchange = () => {
      galleryArea = filter.value;
      for (const row of list.children) row.hidden = !!galleryArea && row.dataset.area !== galleryArea;
    };
    let previous;
    for (const item of window.Fallbeispiele.list()) {
      const href = hrefFor(item);
      if (!href) continue;
      const link = element("a", "beispielkarte");
      link.href = href;
      const citation = element("span", "beispielnorm");
      citation.textContent = window.KlickModell.citation(item.law, item.id);
      link.append(citation, element("strong", "", item.labelDe, item.labelEn),
        element("span", "beispielfrage", item.questionDe, item.questionEn));
      const li = element("li");
      li.dataset.area = item.area;
      li.hidden = !!galleryArea && item.area !== galleryArea;
      li.append(link);
      list.append(li);
      if (href === lastExample) previous = link;
    }
    section.append(back, title, desc, filterLabel, filter, list);
    host.replaceChildren(section);
    if (previous && origin?.from === "#beispiele") previous.focus();
    else { title.focus({preventScroll: true}); window.scrollTo(0, 0); }
    lastExample = undefined;
    origin = undefined;
  }
  function show(current, schema, href, requested) {
    const launcher = document.getElementById("beispiel-ansehen");
    launcher.hidden = !href;
    if (href) launcher.href = href;
    else launcher.removeAttribute("href");
    if (!requested || !href) return false;
    const content = dialog.querySelector(".beispiel-leseflaeche");
    content.innerHTML = window.Fallbeispiele.render(current.law, current.id, schema);
    const example = content.querySelector(".fallbeispiel");
    if (!example) return false;
    example.open = true;
    const [path, query] = location.hash.split("?");
    const params = new URLSearchParams(query);
    params.delete("beispiel");
    ownLink.href = path + (params.size ? "?" + params : "");
    lastExample = location.hash;
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector("h2").focus({preventScroll:true});
    return true;
  }
  function leave() {
    if (!dialog.open) return false;
    dialog.close();
    dialog.querySelector(".beispiel-leseflaeche").replaceChildren();
    const enteringCase = openOwnCase;
    openOwnCase = false;
    return enteringCase;
  }
  window.BeispielEinstieg = {catalog, show, leave};
})();
