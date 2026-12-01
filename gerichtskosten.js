// Reusable court-fee dialog, backed by the rules for each court system.
(() => {
  "use strict";

  const currency = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  });
  const number = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 4 });
  const mounted = new WeakMap();
  let nextId = 0;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function providers() {
    return [
      window.GerichtskostenOrdentlich,
      window.GerichtskostenFach,
      window.GerichtskostenPatent,
    ].filter((provider) => provider && Array.isArray(provider.courts));
  }

  function linkUrl(value) {
    try {
      const link = new URL(value);
      return link.protocol === "https:" ? link.href : "";
    } catch {
      return "";
    }
  }

  function styles() {
    // The widget is also mounted directly on the case page.
    if (document.getElementById("gc-widget-style")) return;
    const style = element("style");
    style.id = "gc-widget-style";
    style.textContent = `
.gc-widget {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));align-items:start;gap:14px;min-width:0}
.gc-widget .gc-inputs,.gc-widget .gc-result {min-width:0;border:1px solid var(--line,#dadada);border-radius:5px;padding:clamp(12px,1.7vw,22px);background:var(--card,#fefefe);overflow-wrap:anywhere}
.gc-widget .gc-question {margin:0 0 13px}
.gc-widget .gc-question label {display:block;margin:0 0 4px;font:600 13px/1.45 var(--sans,sans-serif);color:var(--ink,#2c2c2c)}
.gc-widget .gc-question select,.gc-widget .gc-question input {width:100%;max-width:100%;min-width:0;padding:7px 9px;border:1px solid #b7b7b7;border-radius:4px;background:white;color:var(--ink,#2c2c2c);font:14px/1.45 var(--sans,sans-serif);text-overflow:ellipsis}
.gc-widget .gc-question select {white-space:normal;min-height:38px}
.gc-widget .gc-quick {display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:6px 0}
.gc-widget .gc-quick button[data-quick-value] {cursor:pointer;min-height:29px;border:1px solid #cccccc;border-radius:3px;padding:3px 7px;background:#f2f2f2;color:var(--pine,#404040);font:12px/1.35 var(--sans,sans-serif)}
.gc-widget .gc-quick button[aria-pressed=true] {background:#e5e5e5;border-color:#a1a1a1}
.gc-widget .gc-clear {display:inline-block;background:transparent;color:var(--pine,#404040);font:12px/1.4 var(--sans,sans-serif);padding:4px 0;text-decoration:underline;text-underline-offset:.18em}
.gc-widget .gc-help {color:var(--muted,#696969);margin:5px 0 0;font-size:12px;line-height:1.5}
.gc-widget .gc-result {padding-block:18px;background:#efefef;border-color:#cfcfcf}
.gc-widget .gc-result[data-status=calculated] {background:#ececec;border-color:#c4c4c4}
.gc-widget .gc-result p:not(.gc-kicker) {font:13px/1.5 var(--sans,sans-serif);margin:8px 0 0;color:#515151}
.gc-widget .gc-result .gc-kicker {color:var(--copper,#626262);font:600 11px/1.4 var(--mono,monospace);letter-spacing:.1em;text-transform:uppercase;margin:0 0 6px}
.gc-widget .gc-value {display:block;font:500 clamp(21px,2.25vw,32px)/1.18 var(--serif,Georgia,serif);letter-spacing:-.025em;color:var(--pine,#404040)}
.gc-widget .gc-result a {display:inline-block;margin-top:8px;font-size:12px;color:var(--pine,#404040)}
.gc-widget .gc-citation {font-weight:600!important}
.gc-widget [aria-invalid=true] {border-color:#676767}
@media print {.gc-widget {display:block}.gc-widget .gc-inputs,.gc-widget .gc-result {break-inside:avoid;margin-bottom:8px}}
`;
    document.head.append(style);
  }

  function mount(container, options = {}) {
    styles();
    mounted.get(container)?.destroy();
    const prefix = "court-fee-" + ++nextId;
    const rules = providers();
    const courts = rules.flatMap((provider) => provider.courts);
    const known = (id) => courts.some((court) => court.value === id);
    const ruleFor = (id) =>
      rules.find((provider) =>
        provider.courts.some((court) => court.value === id),
      );
    const section = element("section", undefined, "gc-widget");
    const form = element("div", undefined, "gc-inputs");
    const selectorBox = element("div", undefined, "gc-question");
    const label = element("label", "Gerichtsbarkeit oder Verfahren");
    const select = element("select");
    select.id = prefix + "-court";
    label.htmlFor = select.id;
    select.add(new Option("Offen", ""));
    for (const court of courts)
      select.add(new Option(court.label, court.value));
    selectorBox.append(label, select);
    const questions = element("div");
    form.append(selectorBox, questions);
    const result = element("section", undefined, "gc-result");
    result.setAttribute(
      "aria-label",
      "Ergebnis der Gerichtsgebührenberechnung",
    );
    result.setAttribute("aria-live", "polite");
    result.setAttribute("aria-atomic", "true");
    section.append(form, result);
    container.replaceChildren(section);

    let state = {};
    let inputs = new Map();
    let descriptors = [];
    let active = true;

    function readState() {
      return { ...state };
    }
    function set(value = {}) {
      if (!active) return;
      const answers = value.answers || {};
      const court = value.court ?? answers.court ?? "";
      state = known(court) ? { ...answers, court } : { court: "" };
      select.value = state.court;
      refresh();
    }

    function quickValues(field) {
      if (field.key === "applicants") return [1, 2, 3];
      if (field.key === "fine") return [100, 500, 1000];
      if (field.key === "grossContract") return [100000, 500000, 1000000];
      if (field.key === "value")
        return state.court === "nachlass"
          ? [25000, 100000, 250000]
          : [1000, 5000, 10000];
      return [];
    }

    function updateControl(field, previous) {
      const list = field.options || [];
      const signature = JSON.stringify([
        state.court,
        field.type,
        field.label,
        field.hint || "",
        list,
        field.min,
        field.max,
        field.step,
      ]);
      if (previous?.signature === signature) {
        if (previous.input.value !== String(state[field.key] ?? ""))
          previous.input.value = state[field.key] ?? "";
        for (const button of previous.box.querySelectorAll(
          "[data-quick-value]",
        )) {
          button.setAttribute(
            "aria-pressed",
            String(
              previous.input.value !== "" &&
                previous.input.valueAsNumber ===
                  Number(button.dataset.quickValue),
            ),
          );
        }
        return previous;
      }
      const box = element("div", undefined, "gc-question");
      const id = prefix + "-" + field.key;
      const tag = element("label", field.label);
      tag.htmlFor = id;
      const input = element(field.type === "select" ? "select" : "input");
      input.id = id;
      input.dataset.feeField = field.key;
      if (field.type === "select") {
        input.add(new Option("Offen", ""));
        for (const opt of list) {
          if (opt.value !== "") input.add(new Option(opt.label, opt.value));
        }
      } else {
        input.type = "number";
        input.placeholder = "Offen";
        input.inputMode = Number(field.step) === 1 ? "numeric" : "decimal";
        input.step = field.step ?? "0.01";
        input.min = field.min ?? "0";
        if (field.max !== undefined) input.max = field.max;
      }
      input.value = state[field.key] ?? "";
      box.append(tag, input);
      if (field.type !== "select") {
        const actions = element("div", undefined, "gc-quick");
        for (const amount of quickValues(field)) {
          const unit = field.type === "money" ? " €" : "";
          const button = element("button", number.format(amount) + unit);
          button.type = "button";
          button.dataset.quickValue = String(amount);
          button.setAttribute(
            "aria-label",
            field.label + " auf " + number.format(amount) + unit + " setzen",
          );
          button.setAttribute(
            "aria-pressed",
            String(input.value !== "" && input.valueAsNumber === amount),
          );
          button.addEventListener("click", () => {
            input.value = String(amount);
            input.dispatchEvent(new Event("input", { bubbles: true }));
          });
          actions.append(button);
        }
        const clear = element("button", "Offenlassen", "gc-clear");
        clear.type = "button";
        clear.setAttribute("aria-label", field.label + " offenlassen");
        clear.addEventListener("click", () => {
          input.value = "";
          input.dispatchEvent(new Event("input", { bubbles: true }));
          input.focus({ preventScroll: true });
        });
        actions.append(clear);
        box.append(actions);
      }
      if (field.hint) {
        const hint = element("p", field.hint, "gc-help");
        hint.id = id + "-hint";
        input.setAttribute("aria-describedby", hint.id);
        box.append(hint);
      }
      return { box, input, signature };
    }

    function showResult(data) {
      const complete =
        data.status === "calculated" && Number.isFinite(data.amount);
      const manual = data.status === "manual";
      let title = "Ergebnis liegt noch nicht vor.";
      if (complete) title = currency.format(data.amount);
      if (manual) title = "Einzelfallprüfung erforderlich.";
      const parts = [
        element("p", "Gerichtsgebühr", "gc-kicker"),
        element("strong", title, "gc-value"),
      ];
      if (
        complete &&
        Number.isFinite(data.base) &&
        Number.isFinite(data.rate)
      ) {
        parts.push(
          element(
            "p",
            number.format(data.rate) +
              " × " +
              currency.format(data.base) +
              " einfache Gebühr",
          ),
        );
      }
      if (data.note) parts.push(element("p", data.note));
      if (!complete && !manual && !data.note) {
        parts.push(
          element(
            "p",
            state.court
              ? "Für die Berechnung fehlen Angaben zum Verfahren."
              : "Wählen Sie zuerst die Gerichtsbarkeit.",
          ),
        );
      }
      const url = linkUrl(data.sourceUrl || data.source);
      const sourceLabel =
        data.sourceLabel ||
        (!url ? data.source : "") ||
        "Amtliche Rechtsgrundlage";
      if (data.kv) parts.push(element("p", data.kv, "gc-citation"));
      if (url) {
        const link = element("a", sourceLabel);
        link.href = url;
        link.target = "_blank";
        link.rel = "noreferrer";
        parts.push(link);
      } else if (data.sourceLabel || data.source) {
        parts.push(element("p", sourceLabel, "gc-citation"));
      }
      result.dataset.status = complete
        ? "calculated"
        : manual
          ? "manual"
          : "open";
      result.replaceChildren(...parts);
    }

    function refresh() {
      const rule = ruleFor(state.court);
      const fields = rule
        ? rule.fields({ ...state }).filter((f) => f.key !== "court")
        : [];
      descriptors = [];
      const valid = { court: state.court };
      const nextInputs = new Map();
      let blocked = false;
      for (const field of fields) {
        if (blocked) break;
        const raw = state[field.key];
        const hasValue =
          raw !== undefined && raw !== null && String(raw).trim() !== "";
        if (
          hasValue &&
          (field.type !== "select" ||
            (field.options || []).some((o) => String(o.value) === String(raw)))
        ) {
          valid[field.key] = raw;
        } else {
          delete state[field.key];
          blocked = true;
        }
        const item = updateControl(field, inputs.get(field.key));
        if (
          item.input.validity.badInput ||
          item.input.validity.rangeUnderflow ||
          item.input.validity.rangeOverflow ||
          item.input.validity.stepMismatch
        ) {
          delete valid[field.key];
          blocked = true;
          item.input.setAttribute("aria-invalid", "true");
        } else {
          item.input.removeAttribute("aria-invalid");
        }
        descriptors.push(field);
        nextInputs.set(field.key, item);
        const currentNode = questions.children[nextInputs.size - 1];
        if (currentNode !== item.box)
          questions.insertBefore(item.box, currentNode || null);
      }
      for (const [key, item] of inputs) {
        if (nextInputs.get(key)?.box !== item.box) item.box.remove();
      }
      // Only rendered, valid choices can influence a result.
      // Retain invalid numeric text for editing while clearing dependent choices.
      const last = descriptors.at(-1);
      state =
        blocked && last?.type !== "select" && state[last?.key] !== undefined
          ? { ...valid, [last.key]: state[last.key] }
          : valid;
      inputs = nextInputs;
      const summary = rule ? rule.calculate(valid) : { status: "open" };
      showResult(summary || { status: "open" });
      window.Nebenweg?.gericht(section);
      options.onResult?.(readState(), summary || { status: "open" });
    }

    function changeField(event) {
      const field = event.target.dataset.feeField;
      if (!field || !active) return;
      const index = descriptors.findIndex((item) => item.key === field);
      for (const later of descriptors.slice(index + 1)) delete state[later.key];
      if (event.target.value === "") delete state[field];
      else state[field] = event.target.value;
      refresh();
      options.onChange?.(readState());
    }
    function changeCourt() {
      state = { court: select.value };
      refresh();
      options.onCourtChange?.(state.court);
      options.onChange?.(readState());
    }
    const onSelect = (event) => {
      if (event.target.tagName === "SELECT") changeField(event);
    };
    const onNumber = (event) => {
      if (event.target.tagName === "INPUT") changeField(event);
    };
    select.addEventListener("change", changeCourt);
    questions.addEventListener("change", onSelect);
    questions.addEventListener("input", onNumber);
    function destroy() {
      if (!active) return;
      active = false;
      select.removeEventListener("change", changeCourt);
      questions.removeEventListener("change", onSelect);
      questions.removeEventListener("input", onNumber);
      section.remove();
      mounted.delete(container);
    }
    const api = { set, getState: readState, destroy };
    mounted.set(container, api);
    set(options);
    return api;
  }

  const global = typeof window === "undefined" ? globalThis : window;
  global.GerichtskostenUI = Object.freeze({ mount });

  if (typeof document === "undefined") return;
  const container = document.getElementById("court-widget");
  if (!container) return;
  const process = document.getElementById("process-panel");
  const court = document.getElementById("court-panel");
  const processLink = document.getElementById("mode-process");
  const courtLink = document.getElementById("mode-court");
  const skip = document.querySelector(".skip-link");
  const ids = new Set(
    providers().flatMap((rule) => rule.courts.map((item) => item.value)),
  );

  let currentAnswers, currentResult;
  window.Kostenrelation?.bind(document.getElementById("court-relation"), "Relation zu den Gerichtsgebühren",
    target => window.Kostenrelation.renderGericht(target, currentAnswers, currentResult), "gerichtskosten-aktualisiert");
  const ui = mount(container, {
    onResult(answers, result) {
      currentAnswers = answers;
      currentResult = result;
      window.dispatchEvent(new Event("gerichtskosten-aktualisiert"));
    },
    onCourtChange(id) {
      const target = id ? "#gericht-" + id : "#gericht";
      try {
        history.replaceState(null, "", target);
      } catch {
        location.hash = target;
      }
      if (skip) skip.href = "#court-widget";
    },
  });
  function route(request) {
    const hash =
      typeof request === "string"
        ? request.replace(/^#/, "")
        : location.hash.slice(1);
    if (hash === "court-widget") return;
    const active = hash === "gericht" || hash.startsWith("gericht-");
    process.hidden = active;
    court.hidden = !active;
    courtLink.toggleAttribute("aria-current", active);
    processLink.toggleAttribute("aria-current", !active);
    (active ? courtLink : processLink).setAttribute("aria-current", "page");
    if (skip) skip.href = active ? "#court-widget" : "#parameters";
    document.title =
      (active ? "Gerichtskostenrechner" : "Prozesskostenrechner") +
      " · Subsumtionsdarsteller";
    const requested = hash.slice("gericht-".length);
    if (active) {
      const target = ids.has(requested) ? requested : "";
      if (ui.getState().court !== target) ui.set({ court: target });
    }
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("offline-kostenansicht", (event) =>
    route(event.detail),
  );
  route();
})();
