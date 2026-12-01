// Erstellt eine Kostenrelation aus denselben Eingaben und Ergebnissen wie der Rechner.
(() => {
  "use strict";
  const eur = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  });
  const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 4 });
  const money = (amount) =>
    Number.isFinite(amount) ? eur.format(amount) : "Offen";
  const stageNames = {
    pre: "Außergerichtlich",
    first: "Erste Instanz",
    appeal: "Berufung",
    revision: "Revision",
  };
  const parties = {
    own: "Eigene Seite",
    other: "Gegenseite",
    court: "Gericht",
  };
  const gii = "https://www.gesetze-im-internet.de/";

  function node(tag, text) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    return item;
  }
  function section(parent, title) {
    const part = node("section");
    part.append(node("h3", title));
    parent.append(part);
    return part;
  }
  function facts(parent, pairs) {
    const list = node("dl");
    for (const [term, value, userInput] of pairs) {
      const detail = node("dd", value);
      if (userInput) detail.setAttribute("data-sprache-skip", "");
      list.append(node("dt", term), detail);
    }
    parent.append(list);
  }
  function link(parent, label, url) {
    if (!url || !url.startsWith("https://")) return;
    const a = node("a", label);
    a.href = url;
    a.target = "_blank";
    a.rel = "noreferrer";
    const p = node("p");
    p.append(a);
    parent.append(p);
  }

  // Embedded widgets can supply their flat state; the standalone calculator
  // also supplies its most recent validated provider result.
  function renderGericht(host, answers = {}, latest) {
    let container = host.querySelector(
      ":scope > [data-kostenrelation-gericht]",
    );
    if (!container) {
      container = node("div");
      container.dataset.kostenrelationGericht = "";
      host.append(container);
    }
    container.replaceChildren();
    const providers = [
      window.GerichtskostenOrdentlich,
      window.GerichtskostenFach,
      window.GerichtskostenPatent,
    ].filter(Boolean);
    const provider = providers.find((p) =>
      p.courts.some((c) => c.value === answers.court),
    );
    const part = section(container, "Gerichtsgebühren");
    if (!provider) {
      part.append(
        node(
          "p",
          "Ergebnis liegt noch nicht vor. Offen ist die Gerichtsbarkeit oder das Verfahren.",
        ),
      );
      return;
    }
    const court = provider.courts.find((c) => c.value === answers.court);
    const supplied = [["Gerichtsbarkeit oder Verfahren", court.label]],
      missing = [],
      valid = { court: answers.court };
    for (const field of provider.fields(answers)) {
      if (field.key === "court") continue;
      const raw = String(answers[field.key] ?? "").trim();
      if (field.type === "select") {
        const option = field.options?.find(
          (o) => o.value === raw && raw !== "",
        );
        if (option) {
          supplied.push([field.label, option.label]);
          valid[field.key] = raw;
          continue;
        }
      } else {
        const value = Number(raw.replace(",", "."));
        const minimum = Number(field.min ?? 0),
          maximum = Number(field.max ?? Infinity);
        const step = Number(field.step ?? 0.01);
        const ticks = (value - minimum) / step;
        if (
          raw &&
          Number.isFinite(value) &&
          value >= minimum &&
          value <= maximum &&
          Math.abs(ticks - Math.round(ticks)) < 0.0001
        ) {
          supplied.push([
            field.label,
            field.type === "money" ? money(value) : number.format(value),
          ]);
          valid[field.key] = raw;
          continue;
        }
      }
      missing.push(field.label);
      break;
    }
    facts(part, supplied);
    const result = latest ?? provider.calculate(valid);
    if (result.status === "calculated" && !missing.length) {
      const items = [];
      if (Number.isFinite(result.value))
        items.push(["Maßgeblicher Wert", money(result.value)]);
      if (Number.isFinite(result.base))
        items.push(["Einfache Gebühr", money(result.base)]);
      if (Number.isFinite(result.rate))
        items.push(["Gebührensatz", number.format(result.rate)]);
      if (result.kv) items.push(["Gebührentatbestand", result.kv]);
      facts(section(container, "Gebührenansatz"), items);
      section(container, "Ergebnis").append(
        node("p", "Die Gerichtsgebühr beträgt " + money(result.amount) + "."),
      );
    } else {
      const open = section(
        container,
        result.status === "manual"
          ? "Erforderliche Einzelprüfung"
          : "Offene Angaben",
      );
      open.append(
        node(
          "p",
          result.status === "manual"
            ? "Für diesen Fall ist eine individuelle Gebührenbestimmung erforderlich."
            : "Ergebnis liegt noch nicht vor.",
        ),
      );
      for (const label of missing) open.append(node("p", label));
    }
    if (result.note) container.append(node("p", result.note));
    link(
      container,
      result.sourceLabel || result.kv || "Amtliche Rechtsgrundlage",
      result.sourceUrl || result.source,
    );
  }

  function renderProcess(container, snapshot) {
    const { input, result, error, sources } = snapshot;
    const selected = input?.stages.filter((s) => s.enabled) || [];
    const basis = section(container, "Berechnungsauftrag");
    basis.append(
      node(
        "p",
        "Wie verteilen sich die Gebühren und Auslagen bei dem gewählten Verfahrensverlauf und der angesetzten Kostenquote?",
      ),
    );
    if (input) {
      const pairs = [
        ["Streitwert", money(input.value)],
        ["Gebührenstand", String(input.tariff)],
        [
          "Eigener Anteil an den verteilbaren Kosten",
          Number.isFinite(input.ownShare)
            ? number.format(input.ownShare) + " %"
            : "Offen",
        ],
        [
          "Einbezogene Verfahrensabschnitte",
          selected.map((s) => stageNames[s.id]).join(", ") || "Offen",
        ],
      ];
      if (snapshot.partyName)
        pairs.unshift(["Partei / Mandant", snapshot.partyName, true]);
      for (const side of ["own", "other"]) {
        const party = input[side];
        let value = "Ohne anwaltliche Vertretung";
        if (party.represented) {
          value =
            side === "other" && party.groups
              ? party.groups.length + " getrennte Mandatsgruppen"
              : side === "other" && party.independentLawyers > 1
                ? party.independentLawyers + " getrennte Vertretungen"
                : party.clients + " Auftraggeber im gemeinsamen Mandat";
          value += " · Umsatzsteuer " + number.format(party.vat) + " %";
          if (party.deductible) value += " · Vorsteuerabzug";
        }
        pairs.push([parties[side], value]);
      }
      facts(basis, pairs);
    }
    if (!result) {
      const open = section(container, "Offene Angaben");
      open.append(
        node("p", "Ergebnis liegt noch nicht vor."),
        node("p", error || "Die Berechnungsgrundlage ist noch offen."),
      );
      link(open, "§ 13 RVG · Anwaltliche Wertgebühren", gii + "rvg/__13.html");
      link(
        open,
        "§ 34 GKG · Gerichtliche Wertgebühren",
        gii + "gkg_2004/__34.html",
      );
      return;
    }
    for (const stage of result.stages) {
      const part = section(container, stage.label || stageNames[stage.id]);
      const settings = selected.find((s) => s.id === stage.id);
      part.append(node("p", "Maßgeblicher Streitwert " + money(stage.value)));
      for (const [side, label] of Object.entries(parties)) {
        const data = stage[side];
        if (!data?.rows?.length) continue;
        part.append(node("h4", label + " · " + money(data.gross)));
        const tariff = settings[side + "Tariff"] ?? input.tariff;
        part.append(node("p", "Angewandter Gebührenstand " + tariff));
        if (data.groups?.length) {
          data.groups.forEach((g, i) =>
            part.append(
              node(
                "p",
                "Gegneranwalt " +
                  (i + 1) +
                  " · " +
                  g.clients +
                  " Mandant(en) · Beteiligungswert " +
                  money(g.value),
              ),
            ),
          );
        }
        facts(
          part,
          data.rows.map((row) => [
            row.label,
            money(row.amount) + (row.hint ? " · " + row.hint : ""),
          ]),
        );
        if (data.pkhGross > 0)
          facts(part, [
            ["Staatskassenvergütung zum Vergleich", money(data.pkhGross)],
          ]);
      }
    }
    const total = result.totals;
    const summary = section(container, "Kostenverteilung und Ergebnis");
    facts(summary, [
      ["Eigene Anwaltskosten brutto", money(total.own)],
      ["Gegnerische Anwaltskosten brutto", money(total.other)],
      ["Gerichtskosten", money(total.court)],
      ["Gesamtkosten brutto", money(total.total)],
      ["Verteilbare Kosten", money(total.eligible)],
      ["Eigener Kostenanteil", money(total.ownBurden)],
      ["Kostenanteil der Gegenseite", money(total.otherBurden)],
    ]);
    summary.append(
      node(
        "p",
        "Die Modellrechnung setzt die eingegebene Kostenquote an. Welche Kosten erstattet werden, richtet sich nach der Kostenentscheidung und ihrer Festsetzung.",
      ),
    );
    const references = section(container, "Gebührengrundlagen");
    for (const [label, url] of sources) {
      if (
        url.endsWith("rvg/__49.html") &&
        !selected.some((s) => s.pkhOwn || s.pkhOther)
      )
        continue;
      if (url.startsWith(gii)) link(references, label, url);
      else if (
        ["2004", "2013", "2021"].some(
          (year) =>
            label.includes(year) &&
            selected.some((s) =>
              [
                input.tariff,
                s.ownTariff,
                s.otherTariff,
                s.courtTariff,
              ].includes(year),
            ),
        )
      )
        link(references, label, url);
    }
    link(
      references,
      "§ 91 ZPO · Grundsatz der Kostentragung",
      gii + "zpo/__91.html",
    );
    link(
      references,
      "§ 92 ZPO · Kosten bei teilweisem Obsiegen",
      gii + "zpo/__92.html",
    );
  }

  function renderComparison(container, snapshot, controls) {
    if (!snapshot.result) {
      renderProcess(container, snapshot);
      return;
    }
    const question = section(container, "Vergleichsannahmen");
    question.append(
      node(
        "p",
        "Welchen Erlös erzielt die klagende Partei nach Abzug ihrer Kosten, wenn die gewählte Zahlung und Kostenverteilung vereinbart werden?",
      ),
    );
    const entries = [];
    for (const label of controls.querySelectorAll("label")) {
      const control = label.querySelector("input, select");
      if (!control || label.hidden) continue;
      const title = Array.from(label.childNodes)
        .filter((n) => n.nodeType === Node.TEXT_NODE)
        .map((n) => n.textContent)
        .join("")
        .trim();
      const display =
        control.tagName === "SELECT"
          ? control.selectedOptions[0]?.textContent
          : control.value;
      entries.push([title, display || "Offen"]);
    }
    facts(question, entries);
    const stages = snapshot.input.stages.filter((s) => s.enabled);
    facts(question, [
      ["Vergleich im Abschnitt", stageNames[stages.at(-1).id]],
      ["Streitwert der Berechnung", money(snapshot.input.value)],
      ["Gebührenstand", snapshot.input.tariff],
    ]);
    const derived = section(container, "Wirtschaftliches Ergebnis");
    const reported = controls.querySelector("[aria-live]")?.textContent;
    derived.append(node("p", reported || "Ergebnis liegt noch nicht vor."));
    for (const threshold of controls.querySelectorAll(":scope > div > p")) {
      derived.append(node("p", threshold.textContent));
    }
    link(derived, "§ 98 ZPO · Vergleichskosten", gii + "zpo/__98.html");
    link(
      derived,
      "RVG · Einigungsgebühren im Vergütungsverzeichnis",
      gii + "rvg/anlage_1.html",
    );
  }

  // The dialog presents the same steps as the calculator. Its links take the
  // reader back to the original input, including a newly required field.
  function showCalculationSteps(host, source) {
    if (!source) return;
    function draw() {
      const copy = source.cloneNode(true);
      copy.removeAttribute("id");
      copy.dataset.spracheSkip = "";
      const buttons = source.querySelectorAll("button");
      copy.querySelectorAll("button").forEach((button, index) => {
        button.onclick = () => {
          window.Relationsdialog.dismiss();
          buttons[index].click();
        };
      });
      host.replaceChildren(copy);
    }
    const observer = new MutationObserver(draw);
    observer.observe(source, {childList: true, subtree: true, characterData: true, attributes: true});
    draw();
    return () => observer.disconnect();
  }
  function comparisonSteps(host, content) {
    const form = document.getElementById("cost-economics");
    if (!form || form.hidden) return;
    const steps = node("nav");
    steps.className = "nebenweg";
    const list = node("ol");
    const parts = [...content.querySelectorAll(":scope > section > h3")];
    const missing = [...form.querySelectorAll("input:invalid")].find(input => !input.closest("[hidden]"));
    parts.forEach((head, index) => {
      const row = node("li"), control = node("button");
      control.type = "button";
      row.dataset.step = missing && !index ? "current" : "later";
      if (missing && !index) control.setAttribute("aria-current", "step");
      const mark = node("span", String(index + 1));
      mark.className = "nw-mark";
      mark.setAttribute("aria-hidden", "true");
      control.append(mark, node("span", head.textContent));
      control.onclick = () => {
        head.tabIndex = -1;
        head.focus({preventScroll: true});
        head.scrollIntoView({block: "center"});
      };
      row.append(control);
      list.append(row);
    });
    if (missing) {
      const feedback = node("button");
      feedback.type = "button";
      feedback.className = "nw-jump";
      const arrow = node("span", "→");
      arrow.setAttribute("aria-hidden", "true");
      feedback.append(arrow, node("span", form.querySelector("[aria-live]")?.textContent));
      feedback.onclick = () => {
        window.Relationsdialog.dismiss();
        missing.focus();
      };
      steps.append(feedback);
    }
    steps.append(list);
    host.replaceChildren(steps);
  }
  function bind(trigger, title, render, eventName) {
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      window.Relationsdialog.open({
        costs: true,
        title,
        trigger,
        render(container, routeHost) {
          const court = trigger.id === "court-relation";
          const source = document.querySelector(court ? "#court-widget .nebenweg" : "#prozess-weg");
          let stop;
          function update() {
            container.replaceChildren();
            render(container);
            stop?.();
            const comparing = trigger.id === "comparison-relation" && !document.getElementById("cost-economics")?.hidden;
            if (comparing) comparisonSteps(routeHost, container);
            else stop = showCalculationSteps(routeHost, source);
          }
          update();
          window.addEventListener(eventName, update);
          return () => {
            stop?.();
            window.removeEventListener(eventName, update);
          };
        },
      });
    });
  }
  window.Kostenrelation = Object.freeze({
    renderGericht,
    showCalculationSteps,
    renderProcess,
    renderComparison,
    bind,
  });
})();
