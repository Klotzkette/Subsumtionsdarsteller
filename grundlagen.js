// Direct entry into a substantive rule or an independent legal issue.
(() => {
  "use strict";
  const M = window.KlickModell;
  const domains = {
    bgb: ["BGB · Ansprüche", "Anspruchsgrundlage"],
    normalfaelle: ["Normalfälle nach Rechtsgebiet", "Normalfall"],
    wirtschaft: ["Wirtschaftsrecht", "Anspruchsgrundlage oder Normfrage"],
    markendesign: ["Marken- und Designrecht", "Anspruch oder Schutzvoraussetzung"],
    baurecht: ["Bau- und Architektenrecht", "Anspruch oder Vertragsfrage"],
    weg: [
      "Wohnungseigentumsrecht (WEG)",
      "Anspruchsgrundlage oder Beschlussfrage",
    ],
    agg: ["Gleichbehandlungsrecht (AGG)", "Anspruchsgrundlage oder Normfrage"],
    straf: ["Strafrecht", "Grundtatbestand"],
    zivilfragen: ["BGB · Wirksamkeit und Gegenrechte", "Normfrage"],
    verfahren: ["Verfahrens- und Kostenrecht", "Verfahrensfrage"],
    oeffentlich: ["Öffentliches Recht und Aufsicht", "Normfrage"],
    ki: ["KI-Verordnung (AI Act)", "Prüffrage oder Vorschrift"],
    migration: ["Migrationsrecht", "Anspruchsgrundlage oder Normfrage"],
    geas: [
      "Gemeinsames Europäisches Asylsystem (GEAS)",
      "Prüffrage oder Vorschrift",
    ],
    pflege: ["Pflegerecht", "Anspruchsgrundlage oder Normfrage"],
    gwg: ["Geldwäscheprävention", "Normfrage"],
  };
  const procedureLaws = new Set([
    "ZPO",
    "GVG",
    "RVG",
    "GKG",
    "FamGKG",
    "GvKostG",
    "GNotKG",
    "JVEG",
    "ArbGG",
    "FamFG",
    "StPO",
    "StVollzG",
    "VwGO",
    "FGO",
    "SGG",
    "BVerfGG",
    "PatKostG",
  ]);
  const groups = new Map();
  function fromChoices(label, choices) {
    return {
      label,
      items: choices.map(([name, law, id, path]) => ({
        label: name,
        law,
        id,
        path,
        basis: M.citation(law, id),
      })),
    };
  }
  function domainFor(law) {
    if (law === "BGB") return "bgb";
    if (law === "StGB" || law === "OWiG") return "straf";
    if (procedureLaws.has(law)) return "verfahren";
    if (law === "GwG") return "gwg";
    return (
      M.domainOf(law) ||
      (M.scope(law) === "public" ? "oeffentlich" : "wirtschaft")
    );
  }
  function remainingProvisions(law, curated) {
    const selected = new Set(
      curated.flatMap((group) =>
        group.items.filter((item) => item.law === law).map((item) => item.id),
      ),
    );
    const others = M.laws[law].norms.filter((norm) => !selected.has(norm.id));
    return {
      label: law + " · weitere Vorschriften",
      items: others.map((norm) => ({
        label: norm.title,
        basis: M.citation(law, norm.id),
        law,
        id: norm.id,
      })),
    };
  }
  function selectGroups(domain) {
    const normalfaelle = [
      ...(window.NORMALFAELLE_VERTRAG || []),
      ...(window.NORMALFAELLE_ZIVIL || []),
      ...(window.NORMALFAELLE_FACHRECHT || []),
    ];
    if (window.SCHUTZNORMEN?.length) {
      const items = [{
        law: "BGB", id: "823", path: "Schutzgesetz auswählen",
        label: "Schadensersatz wegen Verletzung eines Schutzgesetzes",
        basis: "§ 823 Abs. 2 BGB", claim: true,
      }];
      if (window.Schutzzweck) {
        items.push({
          law: "BGB", id: "823", path: window.Schutzzweck.titel,
          label: "Individualschutz einer weiteren Vorschrift selbst prüfen",
          basis: "§ 823 Abs. 2 BGB", claim: false,
        });
      }
      normalfaelle.push({ label: "Deliktsrecht", items });
    }
    if (domain === "normalfaelle") {
      const catalogues = [window.GRUNDLAGEN_MARKENDESIGN, window.GRUNDLAGEN_BAURECHT,
        window.GRUNDLAGEN_BGB, window.GRUNDLAGEN_WIRTSCHAFT, window.GRUNDLAGEN_STRAF, window.GRUNDLAGEN_KI];
      const extra = catalogues.filter(Boolean).flat().map((group) => ({
        label: group.label,
        items: group.items.filter((item) => item.path && M.paths(item.law, item.id)
          .some((s) => s.ergaenzung && s.title.startsWith(item.path))),
      })).filter((group) => group.items.length);
      return [...normalfaelle, ...extra];
    }
    const neueGruppen = normalfaelle.map((group) => ({
      label: group.label,
      items: group.items.filter((item) =>
        domain === "zivilfragen" ? item.law === "BGB" && item.claim === false :
        domainFor(item.law) === domain && (domain !== "bgb" || item.claim !== false)),
    })).filter((group) => group.items.length);
    if (domain === "bgb") return [...(window.GRUNDLAGEN_BGB || []), ...neueGruppen];
    if (domain === "wirtschaft") return [...(window.GRUNDLAGEN_WIRTSCHAFT || []), ...neueGruppen];
    if (domain === "straf") return [...(window.GRUNDLAGEN_STRAF || []), ...neueGruppen];
    const curated = {
      markendesign: window.GRUNDLAGEN_MARKENDESIGN,
      baurecht: window.GRUNDLAGEN_BAURECHT && [
        ...(window.GRUNDLAGEN_BGB || []).filter((g) => g.label.startsWith("Bauvertrag")),
        ...window.GRUNDLAGEN_BAURECHT,
      ],
      weg: window.GRUNDLAGEN_WEG,
      agg: window.GRUNDLAGEN_AGG,
      ki: window.GRUNDLAGEN_KI,
      geas: window.GRUNDLAGEN_GEAS,
    }[domain];
    if (curated) {
      const laws = Object.keys(M.laws).filter(
        (law) => M.domainOf(law) === domain,
      );
      return [
        ...curated,
        ...neueGruppen,
        ...laws.map((law) => remainingProvisions(law, curated)),
      ];
    }
    if (domain === "zivilfragen")
      return [
        ...neueGruppen,
        fromChoices("Erklärung und Vertrag", [
          ["Geschäftsunfähigkeit", "BGB", "104"],
          ["Angebot", "BGB", "145"],
          ["Wirksamwerden durch Zugang", "BGB", "130"],
          ["Stellvertretung und Vertretungsmacht", "BGB", "164"],
          ["Vollmacht", "BGB", "167"],
          ["Vertrag ohne Vertretungsmacht", "BGB", "177"],
          ["Formmangel", "BGB", "125"],
          ["Irrtumsanfechtung", "BGB", "119"],
          ["Täuschung oder Drohung", "BGB", "123"],
          ["Testament anfechten wegen Irrtums", "BGB", "2078", "Anfechtbarkeit wegen Irrtums"],
          ["Testament anfechten wegen Übergehung eines Pflichtteilsberechtigten", "BGB", "2079", "Übergehung eines Pflichtteilsberechtigten"],
        ]),
        fromChoices("Allgemeine Geschäftsbedingungen", [
          ["Einbeziehung", "BGB", "305"],
          ["Überraschende oder mehrdeutige Klauseln", "BGB", "305c"],
          ["Inhaltskontrolle", "BGB", "307", "Gesamtprüfung"],
          ["Klauselverbote mit Wertungsmöglichkeit", "BGB", "308"],
          ["Klauselverbote ohne Wertungsmöglichkeit", "BGB", "309"],
          ["Folgen der Unwirksamkeit", "BGB", "306"],
        ]),
        fromChoices("Einwendungen und Einreden", [
          ["Erfüllung", "BGB", "362"],
          ["Aufrechnung", "BGB", "387"],
          ["Leistungsverweigerung wegen Verjährung", "BGB", "214"],
          ["Einrede des nicht erfüllten Vertrags", "BGB", "320"],
          ["Zurückbehaltungsrecht", "BGB", "273"],
        ]),
      ];
    return [...neueGruppen, ...Object.values(M.goals)
      .flat()
      .map(([label, list]) =>
        fromChoices(
          label,
          list.filter(
            ([, law]) =>
              domainFor(law) === domain ||
              (domain === "migration" && domainFor(law) === "geas"),
          ),
        ),
      )
      .filter((group) => group.items.length)];
  }
  function list(domain) {
    if (!groups.has(domain)) {
      const seen = new Set();
      const resolved = selectGroups(domain)
        .map((group) => ({
          label: group.label,
          items: group.items.flatMap((item) => {
            const paths = M.paths(item.law, item.id);
            const variant = item.path
              ? paths.findIndex((schema) => schema.title.startsWith(item.path))
              : M.defaultIndex(item.law, item.id);
            if (variant < 0 || !paths[variant]) return [];
            const key = item.law + ":" + item.id + "~" + variant;
            if (seen.has(key)) return [];
            seen.add(key);
            return [{ ...item, key, variant, domain }];
          }),
        }))
        .filter((group) => group.items.length);
      groups.set(domain, resolved);
    }
    return groups.get(domain);
  }
  function match(law, id, variant) {
    const main = domainFor(law);
    const candidates = law === "BGB" ? [main, "zivilfragen"] : [main];
    if (law === "BGB" && ["632a", "650f", "650p", "650q", "650r", "650s", "650t", "650u", "650v"].includes(id))
      candidates.unshift("baurecht");
    // A procedure specific to an AGG claim also belongs to the substantive menu.
    if (law === "ArbGG" && id === "61b") candidates.unshift("agg");
    if (law === "AsylG" && id === "87e") candidates.unshift("geas");
    candidates.push("normalfaelle");
    for (const domain of candidates) {
      for (const group of list(domain)) {
        const item = group.items.find(
          (it) => it.law === law && it.id === id && it.variant === variant,
        );
        if (item) return item;
      }
    }
    return null;
  }
  function alias(fragment) {
    const targets = {
      dreiecksbereicherung: ["normalfaelle", "BGB", "812", "Anweisung – Rückforderung"],
      ehegattenbuergschaft: ["normalfaelle", "BGB", "138", "Ehegattenbürgschaft"],
      kreditsicherheiten: ["normalfaelle", "BGB", "311", "Welche Sicherheit"],
      tankbetrug: ["normalfaelle", "StGB", "263", "Normalfall · Unbezahlte Tankfüllung"],
      drittanfechtung: ["normalfaelle", "VwGO", "42", "Normalfall · Eigene Rechte"],
      einlagengeschaeft: ["normalfaelle", "KWG", "32", "Normalfall · Gelder"],
      schutzzweck: ["normalfaelle", "BGB", "823", "Individualschutz einer weiteren"],
      schutzgesetze: ["normalfaelle", "BGB", "823", "Schutzgesetz auswählen"],
      kaufpreis: ["bgb", "BGB", "433", "Kaufpreiszahlung"],
      vorsatzanfechtung: [
        "wirtschaft",
        "InsO",
        "143",
        "Rückgewähr nach Vorsatzanfechtung",
      ],
      diebstahl: ["straf", "StGB", "242", "Diebstahl nach Tatsituation"],
      einbruch: ["straf", "StGB", "242", "Diebstahl nach Tatsituation"],
      koerperverletzung: [
        "straf",
        "StGB",
        "223",
        "Körperverletzung nach Tatbegehung",
      ],
    };
    const target = targets[fragment];
    if (!target) return null;
    const [domain, law, id, path] = target;
    return list(domain)
      .flatMap((group) => group.items)
      .find(
        (item) =>
          item.law === law &&
          item.id === id &&
          M.paths(law, id)[item.variant].title.startsWith(path),
      );
  }
  function mount(container, { prefix, domain, active, onOpen, plainLabels = false }) {
    const doc = container.ownerDocument;
    const el = (tag, cls, text) => {
      const node = doc.createElement(tag);
      if (cls) node.className = cls;
      if (text) node.textContent = text;
      return node;
    };
    const form = el("form", "grundlagen-controls");
    const field = (key, cls, text) => {
      const label = el("label", cls),
        caption = el("span", "", text),
        select = el("select");
      label.htmlFor = select.id = prefix + "-" + key;
      label.append(caption, select);
      form.append(label);
      return { caption, select };
    };
    const area = field("area", "grundlagen-domain", plainLabels ? "Rechtsgebiet" : "Rechtsbereich").select;
    const tiles = prefix === "grundlagen" ? el("details", "gebiets-kacheln") : null;
    const tileButtons = new Map();
    if (tiles) {
      const grid = el("div", "gebiets-raster");
      for (const [key, [name]] of Object.entries(domains)) {
        const tile = el("button", "", name);
        tile.type = "button";
        tile.onclick = () => {
          set(key);
          tiles.open = false;
          rule.select.focus();
        };
        tileButtons.set(key, tile);
        grid.append(tile);
      }
      tiles.append(el("summary", "", "Rechtsgebiete als Kacheln"), grid);
      form.append(tiles);
    }
    const rule = field("rule", "grundlagen-choose", "Rechtsgrundlage");
    const help = el("p", "grundlagen-basis");
    help.id = prefix + "-vorschau";
    rule.select.setAttribute("aria-describedby", help.id);
    const submit = el("button", "grundlagen-submit", "Prüfung öffnen");
    submit.type = "submit";
    submit.id = prefix + "-open";
    form.append(help, submit);
    // On the direct entry, the controls themselves form the diagram. Changes
    // move the arrow between the empty topic field and the action that opens it.
    const showPath = prefix === "grundlagen" || prefix === "relationsgrundlagen";
    let ruleMark, openMark;
    function marker(symbol) {
      const mark = el("span", "grundlagen-marke", symbol);
      mark.setAttribute("aria-hidden", "true");
      return mark;
    }
    if (showPath) {
      form.classList.add("grundlagen-pfad");
      area.parentElement.prepend(marker("✓"));
      ruleMark = marker("→");
      rule.select.parentElement.prepend(ruleMark);
      rule.select.setAttribute("aria-required", "true");
      openMark = marker("○");
      submit.prepend(openMark);
    }
    const option = (value, label) => {
      const opt = el("option", "", label);
      opt.value = value;
      return opt;
    };
    for (const [key, [label]] of Object.entries(domains))
      area.append(option(key, label));
    let items = new Map();
    function selection() {
      return items.get(rule.select.value) || null;
    }
    function refresh() {
      const selected = selection();
      submit.disabled = !selected;
      if (showPath) {
        ruleMark.textContent = selected ? "✓" : "→";
        openMark.textContent = selected ? "→" : "○";
        rule.select.parentElement.classList.toggle("pfad-aktuell", !selected);
        rule.select.setAttribute("aria-current", selected ? "false" : "step");
        submit.setAttribute("aria-current", selected ? "step" : "false");
      }
      help.replaceChildren();
      if (!selected) {
        if (prefix !== "fallgrundlagen" && area.value === "ki") {
          help.append(
            el("strong", "", "Wann gelten die Hochrisiko-Regeln?"),
            el(
              "span",
              "",
              "Für Hochrisiko-Anwendungen nach Anhang III gilt der 2. Dezember 2027, etwa bei der Auswahl von Bewerbern. Für Hochrisiko-Produkte und ihre Sicherheitsbauteile nach Art. 6 Abs. 1 und Anhang I gilt der 2. August 2028. Die Termine betreffen Kapitel III Abschnitte 1 bis 3 mit Ausnahme von Art. 6 Abs. 5.",
            ),
          );
        } else if (prefix !== "fallgrundlagen" && area.value === "geas") {
          help.append(
            el("strong", "", "Welches Datum zählt für Ihren Fall?"),
            el(
              "span",
              "",
              "Für das Asylverfahren zählt die Einreichung des Antrags, für den Wechsel von Dublin III zur AMMVO die Registrierung. Der Stichtag für diese beiden Prüfungen ist der 12. Juni 2026.",
            ),
          );
        }
        help.hidden = !help.childElementCount;
        return;
      }
      help.hidden = false;
      const selectedOption = rule.select.selectedOptions[0];
      help.append(el("strong", "", window.Sprache?.original(selectedOption) ?? selectedOption.textContent));
      if (prefix !== "fallgrundlagen") {
        const schema = M.paths(selected.law, selected.id)[selected.variant];
        if (schema.obersatz) help.append(el("span", "", schema.obersatz));
      }
    }
    function set(nextDomain, nextActive = null) {
      area.value = Object.hasOwn(domains, nextDomain) ? nextDomain : "bgb";
      for (const [key, button] of tileButtons)
        button.setAttribute("aria-pressed", String(area.value === key));
      const [_, caption] = domains[area.value];
      rule.caption.textContent = plainLabels ? "Thema oder Frage" : caption;
      rule.select.replaceChildren(option("", "Bitte auswählen"));
      items = new Map();
      for (const group of list(area.value)) {
        const node = el("optgroup");
        node.label = group.label;
        for (const item of group.items) {
          items.set(item.key, item);
          node.append(option(item.key, item.label + " · " + item.basis));
        }
        rule.select.append(node);
      }
      rule.select.value =
        nextActive?.key && items.has(nextActive.key) ? nextActive.key : "";
      refresh();
    }
    area.onchange = () => set(area.value);
    rule.select.onchange = refresh;
    form.onsubmit = (e) => {
      e.preventDefault();
      const chosen = selection();
      if (chosen) onOpen(chosen);
    };
    container.replaceChildren(form);
    set(domain, active);
    return { set, selection };
  }
  window.GrundlagenWahl = { domains, list, match, domainFor, alias, mount };
})();
