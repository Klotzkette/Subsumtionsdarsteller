// Add a provision chosen by the user to the existing case trail.
(() => {
  "use strict";
  const M = window.KlickModell;

  function paired(element, de, en) {
    element.dataset.de = de;
    element.dataset.en = en;
    element.textContent = window.Sprache?.get() === "en-US" ? en : de;
    return element;
  }
  function option(value, de, en) {
    const item = new Option(de, value);
    return en ? paired(item, de, en) : item;
  }

  function build(details, current, href) {
    const fields = document.createElement("div");
    fields.className = "folge-felder";
    function field(id, de, en) {
      const wrapper = document.createElement("div");
      const label = paired(document.createElement("label"), de, en);
      label.htmlFor = id;
      const select = document.createElement("select");
      select.id = id;
      wrapper.append(label, select);
      wrapper.hidden = true;
      fields.append(wrapper);
      return select;
    }
    const law = field("folge-gesetz", "Gesetz", "Law");
    const range = field("folge-bereich", "Nummernbereich", "Number range");
    const norm = field("folge-vorschrift", "Vorschrift", "Provision");
    const variant = field("folge-variante", "Was möchten Sie dazu prüfen?", "What issue do you want to check?");
    const link = paired(document.createElement("a"), "Im selben Fall weiterprüfen", "Continue in this case");
    link.id = "folge-oeffnen";
    link.className = "secondary";
    link.hidden = true;
    const same = paired(document.createElement("p"), "Diese Prüfung ist bereits geöffnet.", "This assessment is already open.");
    same.hidden = true;
    fields.append(same, link);
    details.append(fields);

    law.parentElement.hidden = false;
    law.add(option("", "Gesetz auswählen", "Choose a law"));
    for (const [id, source] of Object.entries(M.laws).sort(([a], [b]) => a.localeCompare(b, "de"))) {
      const englishTitle = window.SPRACHE_EN?.[source.title] || window.ENGLISH_LEGAL_SOURCES?.national?.[id]?.title;
      law.add(option(id, id + " · " + source.title, englishTitle ? id + " · " + englishTitle : id));
    }
    function target() {
      same.hidden = true;
      link.hidden = true;
      link.removeAttribute("href");
      if (!norm.value || variant.value === "") return;
      const v = Number(variant.value);
      if (current.law === law.value && current.id === norm.value && current.v === v) {
        same.hidden = false;
        return;
      }
      const next = href(law.value, norm.value, v);
      if (next) {
        link.href = next;
        link.hidden = false;
      }
    }
    function variants() {
      variant.replaceChildren();
      const paths = norm.value ? M.paths(law.value, norm.value) : [];
      paths.forEach((path, i) => variant.add(option(i, path.title)));
      variant.parentElement.hidden = paths.length <= 1;
      if (paths.length) variant.value = String(M.defaultIndex(law.value, norm.value));
      target();
    }
    const pageSize = 60;
    function provisions() {
      norm.replaceChildren(option("", "Vorschrift auswählen", "Choose a provision"));
      const all = M.laws[law.value]?.norms || [];
      const batch = range.parentElement.hidden ? all : range.value === "" ? [] :
        all.slice(Number(range.value), Number(range.value) + pageSize);
      norm.parentElement.hidden = !batch.length;
      for (const n of batch) {
        const cite = M.citation(law.value, n.id);
        const hasTitle = n.title && n.title !== "Ohne amtliche Überschrift";
        const source = window.EnglishLaw?.get(law.value, n.id);
        const enTitle = (source?.text && source.title) || window.SPRACHE_EN?.[n.title];
        norm.add(option(n.id, hasTitle ? cite + " · " + n.title : cite, enTitle ? cite + " · " + enTitle : cite));
      }
      variants();
    }
    function ranges() {
      range.replaceChildren(option("", "Bereich auswählen", "Choose a range"));
      const all = M.laws[law.value]?.norms || [];
      range.parentElement.hidden = all.length <= 100;
      if (!range.parentElement.hidden) {
        for (let i = 0; i < all.length; i += pageSize) {
          range.add(option(i, all[i].id + " – " + all[Math.min(i + pageSize, all.length) - 1].id));
        }
      }
      provisions();
    }
    law.onchange = ranges;
    range.onchange = provisions;
    norm.onchange = variants;
    variant.onchange = target;
  }

  function mount(host, {current, href}) {
    const details = document.createElement("details");
    details.className = "click-card folge-manuell";
    const summary = paired(document.createElement("summary"), "Andere Norm anknüpfen", "Add another provision");
    summary.id = "folge-auswahl";
    details.append(summary);
    details.ontoggle = () => {
      if (details.open && details.children.length === 1) build(details, current, href);
    };
    host.replaceChildren(details);
  }
  function focus() {
    const details = document.getElementById("folge-auswahl")?.parentElement;
    if (!details) return;
    details.open = true;
    details.ontoggle();
    details.querySelector("select").focus();
  }
  window.Folgeauswahl = {mount, focus};
})();
