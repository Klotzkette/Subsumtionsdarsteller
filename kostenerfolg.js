// Economic consequences for a claimant seeking money. Amounts are kept in cents.
(() => {
  "use strict";
  const root = typeof window === "undefined" ? globalThis : window;
  const cents = (value) => Math.round(value * 100);
  const euro = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  });
  const percent = new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const fmt = (value) => euro.format(value / 100);
  const portion = (amount, basisPoints) =>
    Math.round((amount * basisPoints) / 10000);
  function netAt(principal, pool, fixed, success) {
    return portion(principal, success) - fixed - portion(pool, 10000 - success);
  }
  function threshold(principal, pool, fixed) {
    if (principal < fixed) return null;
    return Math.max(0, ((pool + fixed) / (principal + pool)) * 10000);
  }
  function scenarios(input, principal) {
    const results = [];
    input.stages.forEach((stage, index) => {
      if (!stage.enabled || stage.id === "pre") return;
      const stages = input.stages.slice(0, index + 1);
      const calculation = root.KostenModell.calculate({
        ...input,
        stages,
        ownShare: 0,
      });
      const fixed = cents(calculation.totals.ownBurden);
      const pool = cents(calculation.totals.eligible);
      results.push({
        id: stage.id,
        label: calculation.stages.at(-1).label,
        fixed,
        pool,
        threshold: threshold(principal, pool, fixed),
      });
    });
    return results;
  }
  function settlement(input, principal, receipt, ownShare) {
    const index = input.stages.findLastIndex((stage) => stage.enabled);
    const stages = input.stages.map((s, i) =>
      i !== index
        ? s
        : {
            ...s,
            settlement: true,
            ownSettlement: true,
            otherSettlement: true,
            ...(s.id === "pre"
              ? {}
              : { reducedCourt: "settled", courtRate: null }),
          },
    );
    const scenario = root.KostenModell.calculate({
      ...input,
      stages,
      ownShare: ownShare ?? 50,
    });
    let burden = cents(scenario.totals.ownBurden);
    if (ownShare === null) {
      const own = scenario.stages.reduce(
        (sum, s) => sum + cents(input.own.deductible ? s.own.net : s.own.gross),
        0,
      );
      burden = own + portion(cents(scenario.totals.court), 5000);
    } else if (stages[index]?.id === "pre") {
      // A negotiated pre-litigation fee split is contractual. There is no court cost pool.
      const pre = scenario.stages[0];
      const own = cents(input.own.deductible ? pre.own.net : pre.own.gross);
      const other = cents(
        input.other.deductible ? pre.other.net : pre.other.gross,
      );
      burden = portion(own + other, Math.round(ownShare * 100));
    }
    const paid = portion(principal, receipt);
    return { paid, burden, net: paid - burden };
  }
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  let state, container, controls;
  function field(parent, label, node) {
    const wrapper = el("label", label);
    wrapper.append(node);
    parent.append(wrapper);
    return node;
  }
  function amountField(value, max, min = 0) {
    const node = el("input");
    Object.assign(node, {
      type: "number",
      inputMode: "decimal",
      value,
      min,
      max,
      step: "0.01",
      required: true,
    });
    return node;
  }
  function initialize() {
    const intro = el(
      "p",
      "Für eine bezifferte Zahlungsklage wird angenommen, dass der Kläger die zugesprochene Summe erhält und die Kosten nach dem Verhältnis von Obsiegen und Unterliegen verteilt werden.",
    );
    const principal = field(
      container,
      "Eingeklagte Hauptforderung in Euro",
      amountField(state.value, 99999999.99, 0.01),
    );
    const table = el("div");
    const title = el("h3", "Vergleich im letzten gewählten Abschnitt");
    const assumptions = el(
      "p",
      "Der Vergleich erledigt den gesamten Streit. Eingerechnet werden die entsprechende Einigungsgebühr und im gerichtlichen Verfahren die ermäßigte Gerichtsgebühr. Die gewählten Termine und Auslagen bleiben berücksichtigt.",
    );
    const receipt = field(
      container,
      "Zahlung an den Kläger in % der Hauptforderung",
      amountField(50, 100),
    );
    const rule = el("select");
    rule.add(
      new Option(
        "Jede Seite trägt ihre Anwaltskosten, Gerichtskosten je zur Hälfte",
        "own",
      ),
    );
    rule.add(new Option("Die vereinbarte Kostenquote anwenden", "quota"));
    field(container, "Kostenregelung im Vergleich", rule);
    const share = field(
      container,
      "Eigener Kostenanteil in %",
      amountField(50, 100),
    );
    const outcome = el("p");
    outcome.setAttribute("aria-live", "polite");
    container.prepend(intro);
    receipt.parentElement.before(table, title, assumptions);
    container.append(outcome);
    controls = {
      principal,
      receipt,
      rule,
      share,
      outcome,
      table,
      customAmount: false,
    };
    principal.addEventListener("input", () => {
      controls.customAmount = true;
    });
    container.addEventListener("input", refresh);
  }
  function refresh() {
    if (!state || !controls) return;
    const { principal, receipt, rule, share, outcome, table } = controls;
    const tableOpen = table.querySelector("details")?.open || false;
    share.parentElement.hidden = rule.value !== "quota";
    table.replaceChildren();
    if (!principal.checkValidity()) {
      outcome.textContent =
        "Für das Ergebnis fehlt eine gültige Hauptforderung.";
      return;
    }
    const sum = cents(principal.valueAsNumber);
    const cases = scenarios(state, sum);
    if (cases.length) {
      const detail = el("details");
      detail.open = tableOpen;
      detail.append(
        el("summary", "Erlös nach Kosten bei 0 bis 100 % Obsiegen"),
      );
      const matrix = el("table");
      matrix.className = "success-table";
      const header = el("tr");
      header.append(el("th", "Obsiegen"));
      for (const stage of cases) header.append(el("th", "Bis " + stage.label));
      matrix.append(header);
      for (let q = 0; q <= 100; q += 10) {
        const tr = el("tr");
        tr.append(el("th", q + " %"));
        for (const stage of cases)
          tr.append(
            el("td", fmt(netAt(sum, stage.pool, stage.fixed, q * 100))),
          );
        matrix.append(tr);
      }
      table.append(el("h3", "Kostendeckung bei Teilobsiegen"));
      for (const stage of cases)
        table.append(
          el(
            "p",
            stage.label +
              " einschließlich Vorstufen · " +
              (stage.threshold === null
                ? "Auch bei 100 % wird die eigene Belastung nicht gedeckt."
                : "Die rechnerische Schwelle liegt bei rund " +
                  percent.format(stage.threshold / 100) +
                  " % Obsiegen."),
          ),
        );
      detail.append(matrix);
      table.append(detail);
    }
    if (
      !receipt.checkValidity() ||
      (rule.value === "quota" && !share.checkValidity())
    ) {
      outcome.textContent =
        "Für den Vergleich ist eine Quote zwischen 0 und 100 % erforderlich.";
      return;
    }
    const result = settlement(
      state,
      sum,
      cents(receipt.valueAsNumber),
      rule.value === "quota" ? share.valueAsNumber : null,
    );
    outcome.textContent =
      "Zahlung " +
      fmt(result.paid) +
      " · eigene Kosten " +
      fmt(result.burden) +
      " · Erlös nach Kosten " +
      fmt(result.net);
  }
  function show(result, input) {
    state = input;
    if (!container) container = document.getElementById("cost-economics");
    if (!container) return;
    if (!controls) initialize();
    if (!controls.customAmount) controls.principal.value = input.value;
    container.hidden = false;
    refresh();
  }
  function clear() {
    state = null;
    if (container) container.hidden = true;
  }
  function reset() {
    if (!controls) return;
    controls.customAmount = false;
    controls.receipt.value = 50;
    controls.rule.value = "own";
    controls.share.value = 50;
  }
  root.Kostenerfolg = {
    show,
    clear,
    reset,
    netAt,
    threshold,
    scenarios,
    settlement,
  };
})();
