// Geschlossener Frage-Antwort-Einstieg. Der Weg steht in der Adresse (#wegweiser=0.2.1),
// damit Browser-Zurück, Neuladen und Direktlinks denselben Stand zeigen.
(() => {
  "use strict";
  const data = window.WEGWEISER;
  const M = () => window.KlickModell;
  const G = () => window.GrundlagenWahl;
  if (!data) return;
  const PREFIX = "#wegweiser";

  // ------------------------------------------------------------------ Modell
  function resolveZiel([law, id, path]) {
    if (!M().lookup(law, id)) return null;
    const paths = M().paths(law, id);
    const variant = path
      ? paths.findIndex((schema) => schema.title.startsWith(path))
      : M().defaultIndex(law, id);
    if (variant < 0 || !paths[variant]) return null;
    return { law, id, variant, schema: paths[variant] };
  }
  function target(value) {
    if (typeof value === "string") return { type: "frage", id: value };
    if (value.ziel) return { type: "ziel", spec: value };
    if (value.katalog) return { type: "katalog", domain: value.katalog };
    if (value.gesetz)
      return {
        type: "gesetz",
        laws: value.gesetz.length ? value.gesetz : Object.keys(M().laws),
      };
    if (value.seite) return { type: "seite", spec: value };
    throw new Error("Unbekanntes Wegweiser-Ziel");
  }
  const catalogLaws = (domain) => [
    ...new Set(G().list(domain).flatMap((group) => group.items.map((item) => item.law))),
  ];
  // Walks the answer tokens. An invalid token ends the walk at the last valid step.
  function walk(tokens) {
    let node = { type: "frage", id: data.start };
    const trail = [];
    const flags = {};
    const used = [];
    for (const token of tokens) {
      const index = Number(token);
      if (!Number.isInteger(index) || index < 0) break;
      let next, label;
      if (node.type === "frage") {
        const answer = data.knoten[node.id].antworten.find((a, i) => (a[3] ?? i) === index);
        if (!answer) break;
        label = answer[0];
        Object.assign(flags, answer[2] || {});
        next = target(answer[1]);
      } else if (node.type === "katalog" && node.group == null) {
        const groups = G().list(node.domain);
        if (index === groups.length) {
          label = "Andere Vorschrift";
          next = { type: "gesetz", laws: catalogLaws(node.domain) };
        } else if (groups[index]) {
          label = groups[index].label;
          next = { ...node, group: index };
        } else break;
      } else if (node.type === "katalog") {
        const item = G().list(node.domain)[node.group].items[index];
        if (!item) break;
        label = item.label;
        next = {
          type: "ziel",
          spec: { ziel: [item.law, item.id, null], variant: item.variant, satz: "" },
        };
      } else if (node.type === "gesetz" && node.law == null) {
        if (!node.laws[index]) break;
        label = node.laws[index];
        next = { ...node, law: node.laws[index] };
      } else break;
      trail.push({ label, tokens: [...used] });
      used.push(token);
      node = next;
      // A single law needs no question of its own.
      if (node.type === "gesetz" && node.law == null && node.laws.length === 1)
        node = { ...node, law: node.laws[0] };
    }
    return { node, trail, flags, tokens: used };
  }
  function zielFor(node) {
    const spec = node.spec;
    if (spec.variant != null) {
      const [law, id] = spec.ziel;
      return { law, id, variant: spec.variant, schema: M().paths(law, id)[spec.variant] };
    }
    return resolveZiel(spec.ziel);
  }

  // ---------------------------------------------------------------- Fristen
  const pad = (n) => String(n).padStart(2, "0");
  const DAYS = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Sonnabend"];
  function parseDate(iso) {
    const match = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || "");
    if (!match) return null;
    const [y, m, d] = match.slice(1).map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
      ? date
      : null;
  }
  // §§ 187 Abs. 1, 188 Abs. 2 und 3 BGB: Der Ereignistag zählt nicht mit; die Frist endet
  // mit dem Tag, der dem Ereignistag entspricht, hilfsweise mit dem letzten Tag des Monats.
  function addPeriod(start, amount, unit) {
    const y = start.getUTCFullYear(),
      m = start.getUTCMonth(),
      d = start.getUTCDate();
    if (unit === "tage") return new Date(Date.UTC(y, m, d + amount));
    if (unit === "wochen") return new Date(Date.UTC(y, m, d + 7 * amount));
    const months = unit === "jahre" ? 12 * amount : amount;
    const last = new Date(Date.UTC(y, m + months + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m + months, Math.min(d, last)));
  }
  const formatDate = (date) =>
    pad(date.getUTCDate()) + "." + pad(date.getUTCMonth() + 1) + "." + date.getUTCFullYear() + " (" + DAYS[date.getUTCDay()] + ")";
  function todayUTC(now = new Date()) {
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }
  function frist(key, iso, flags = {}, today = todayUTC()) {
    const rule = data.fristen[key];
    const start = parseDate(iso);
    if (!rule) return null;
    const lines = rule.zeilen
      .filter((line) => !line.wenn || flags[line.wenn])
      .map((line) => {
        if (!line.plus && !line.monatsende)
          return { ...line, vorbehalt: line.vorbehalt || "" };
        if (!start) return null;
        // "Ablauf des n-ten Kalendermonats nach dem Ereignis" endet am letzten Tag dieses Monats.
        // "folgetag": Die Frist beginnt mit dem Tag nach dem Stichtag und endet am Tag vor dem
        // entsprechenden Tag (§§ 187 Abs. 2, 188 Abs. 2 Alt. 2 BGB), etwa "Ablauf des zwölften Monats".
        const DAY = 864e5;
        const end = line.monatsende
          ? new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + line.monatsende + 1, 0))
          : line.folgetag
            ? new Date(addPeriod(new Date(start.getTime() + DAY), ...line.plus).getTime() - DAY)
            : addPeriod(start, ...line.plus);
        const weekend = [0, 6].includes(end.getUTCDay());
        // § 193 BGB: Statt eines Sonnabends oder Sonntags zählt der nächste Werktag.
        const shifted =
          weekend && line.werktag ? new Date(end.getTime() + (end.getUTCDay() === 6 ? 2 : 1) * DAY) : null;
        return {
          titel: line.titel,
          text: line.text.replace("{ende}", formatDate(end)),
          ende: end.toISOString().slice(0, 10),
          stand:
            "Nach dem Datum Ihres Geräts, dem " +
            formatDate(today) +
            ", ist dieser Tag " +
            (today > end ? "bereits verstrichen" : "noch nicht verstrichen") +
            (shifted && today > end && today <= shifted
              ? "; der nächste Werktag, der " +
                formatDate(shifted) +
                ", ist noch nicht verstrichen (Feiertage sind nicht berücksichtigt)."
              : "."),
          norm: line.norm,
          quelle: line.quelle,
          belege: line.belege,
          vorbehalt:
            (line.vorbehalt || "") +
            (line.werktag
              ? weekend
                ? " Der Tag ist ein Sonnabend oder Sonntag. Die Frist endet am nächsten Werktag, frühestens am " + formatDate(shifted) + ". Gesetzliche Feiertage am maßgeblichen Ort sind gesondert zu prüfen (§ 193 BGB, im Prozess § 222 Abs. 2 ZPO)."
                : " Gesetzliche Feiertage prüft die Rechenhilfe nicht. Ist dieser Tag am maßgeblichen Ort ein gesetzlicher Feiertag, endet die Frist am nächsten Werktag (§ 193 BGB, im Prozess § 222 Abs. 2 ZPO)."
              : ""),
        };
      })
      .filter(Boolean);
    return { frage: rule.frage, feld: rule.feld, lines };
  }

  // Only the period for this concrete issue can be adopted. In particular,
  // the landlord's six-month period is not the tenant's deposit repayment deadline.
  const fristMerkmale = {
    kaufmangel: {
      "BGB:439": { "Verjährung eingetreten": 0 },
      "BGB:214": { "Verjährter Anspruch": 0 },
    },
    mietkaution: { "BGB:551": { "Gegenforderungen des Vermieters": 0 } },
    mieterhoehung: { "BGB:558": { "Durchsetzung · § 558b BGB": 1, "Klagefrist": 2 } },
    betriebskosten: { "BGB:556": { "Abrechnungsfrist · § 556 Abs. 3 Satz 2 und 3 BGB": 0 } },
    anfechtung123: { "BGB:124": { "Jahresfrist": 0 } },
    widerruf: { "BGB:357": { "Widerruf erklärt": 0 } },
    testament: { "BGB:2082": { "Die Anfechtung kann nur binnen Jahresfrist erfolgen.": 0 } },
    insolvenzantrag: { "InsO:15a": { "Zahlungsunfähigkeit": 0, "Überschuldung": 1 } },
    kuendigung: { "KSchG:4": { "Drei Wochen": 0 } },
    wegBeschluss: { "WEG:44": { "Rechtzeitige Klageerhebung": 0, "Anfechtungsgrund rechtzeitig eingeführt": 1 } },
  };
  function fristAmMerkmal(input, law, id, label) {
    const index = fristMerkmale[input?.aid]?.[law + ":" + id]?.[label];
    if (!Number.isInteger(index) || !parseDate(input.date)) return null;
    const line = frist(input.aid, input.date, input.flags).lines[index];
    return line?.ende ? line : null;
  }

  // Prüft, dass jeder Weg bei einer vorhandenen Prüfung, einem Katalog oder einer Seite endet.
  function check() {
    const problems = [];
    const reached = new Set();
    const leaves = [];
    function visit(id) {
      if (reached.has(id)) return;
      reached.add(id);
      const node = data.knoten[id];
      if (!node) return problems.push("Knoten fehlt: " + id);
      if (!node.frage || !node.antworten?.length) problems.push("Frage ohne Antworten: " + id);
      const labels = new Set();
      const tokens = node.antworten?.map((answer, i) => answer[3] ?? i) || [];
      if (new Set(tokens).size !== tokens.length) problems.push("Doppelte Antwortadresse: " + id);
      const exit = node.antworten?.at(-1)?.[1];
      if (!exit?.katalog && !exit?.gesetz) problems.push("Katalog oder Gesetzesauswahl als letzter Weg fehlt: " + id);
      for (const [label, next, flags] of node.antworten || []) {
        if (!label || labels.has(label)) problems.push("Doppelte oder leere Antwort in " + id + ": " + label);
        labels.add(label);
        if (flags && typeof flags !== "object") problems.push("Ungültige Merkmale in " + id);
        if (typeof next === "string") visit(next);
        else if (next?.ziel) {
          const found = resolveZiel(next.ziel);
          if (!found) problems.push("Prüfziel fehlt in " + id + ": " + next.ziel.join(" · "));
          else leaves.push({ from: id, label, ...found });
          if (!next.satz) problems.push("Bestätigungssatz fehlt in " + id + ": " + label);
          if (next.frist && !data.fristen[next.frist]) problems.push("Fristenhilfe fehlt: " + next.frist);
          for (const [name, law, lawId, path] of next.auch || [])
            if (!name || !resolveZiel([law, lawId, path]))
              problems.push("Weitere Rechtsfrage fehlt in " + id + ": " + [law, lawId, path].join(" · "));
        } else if (next?.katalog) {
          if (!G().domains[next.katalog] || !G().list(next.katalog).length)
            problems.push("Katalog fehlt: " + next.katalog);
        } else if (next?.gesetz) {
          for (const law of next.gesetz) if (!M().laws[law]) problems.push("Gesetz fehlt: " + law);
        } else if (next?.seite) {
          if (!/^(#[a-z-]+|kosten\.html)$/.test(next.seite)) problems.push("Ungültige Seite: " + next.seite);
        } else problems.push("Antwort ohne Ziel in " + id + ": " + label);
      }
    }
    visit(data.start);
    for (const id of Object.keys(data.knoten))
      if (!reached.has(id)) problems.push("Unerreichbarer Knoten: " + id);
    for (const [key, rule] of Object.entries(data.fristen)) {
      if (!rule.frage || !rule.feld || !rule.zeilen?.length) problems.push("Unvollständige Fristenhilfe: " + key);
      for (const line of rule.zeilen || [])
        if (!line.titel || !line.text || !line.norm || ((line.plus || line.monatsende) && !line.text.includes("{ende}")))
          problems.push("Unvollständige Fristzeile: " + key + " · " + line.titel);
    }
    return { problems, nodes: reached.size, leaves };
  }

  // -------------------------------------------------------------- Oberfläche
  const parse = (hash) => {
    if (hash !== PREFIX && !hash.startsWith(PREFIX + "=")) return null;
    const raw = hash.slice(PREFIX.length + 1);
    return raw ? raw.split(".") : [];
  };
  const address = (tokens) => PREFIX + (tokens.length ? "=" + tokens.join(".") : "");
  // The date survives a reload of the tab, which phones do after switching apps.
  const dates = {
    get(key) {
      try {
        return sessionStorage.getItem("wegweiser-datum:" + key) || "";
      } catch {
        return "";
      }
    },
    set(key, value) {
      try {
        sessionStorage.setItem("wegweiser-datum:" + key, value);
      } catch {}
    },
  };

  // These groups organize the first menu only. The answer's own token remains its address.
  const topics = [
    { de: "Geld, Wohnen und Verträge", en: "Money, housing, and contracts", ids: ["geld", "leistung", "miete", "loesen"] },
    { de: "Unternehmen und Behörden", en: "Businesses and public agencies", ids: ["aufsicht", "krise", "behoerde"] },
    { de: "Streit und Verfahren", en: "Disputes and legal proceedings", ids: ["abwehr", "straftat", "verband", "verfahren"] },
  ];
  // These catalog titles also name destinations in the plain-language guide.
  Object.assign(window.SPRACHE_EN ||= {}, {
    "Widerrechtliche Drohung": "Unlawful threats",
    "Ausschluss freier Willensbestimmung": "Inability to make a decision freely",
    "Bankgeschäfte ausschließlich im Konzern": "Banking conducted only within a corporate group",
    "Versagung wegen fehlender Mittel": "License refusal for insufficient funds",
    "Absonderung aus einem Pfandgegenstand": "Payment from pledged property in insolvency",
    "Zulässigkeit des Gläubigerantrags": "Can the creditor file for insolvency?",
    "Außergerichtlicher Rechtsbehelf vor Klage": "Challenging a decision before going to court",
    "Rente wegen voller Erwerbsminderung": "Pension for a complete loss of earning capacity",
    "Nachprüfungsantrag bei der Vergabekammer": "Applying for review of a public contract award",
  });
  let lastRoute = [];

  function mount(container, { tokens = [], embedded = false, onOpen }) {
    const doc = container.ownerDocument;
    const el = (tag, cls, text) => {
      const node = doc.createElement(tag);
      if (cls) node.className = cls;
      if (text != null) node.textContent = text;
      return node;
    };
    const bilingual = (tag, cls, de, en) => {
      const item = el(tag, cls, de);
      item.dataset.de = de;
      item.dataset.en = en;
      return item;
    };
    const state = walk(tokens);
    const { node, trail, flags } = state;
    const here = state.tokens;
    const returning = !embedded && lastRoute.length > here.length &&
      here.every((token, i) => token === lastRoute[i]) ? lastRoute[here.length] : null;
    if (!embedded) lastRoute = here;
    const go = (next) => {
      doc.defaultView.location.hash = address(next);
    };
    const choice = (label, index, detail) => {
      const link = el("a", "wegweiser-choice");
      link.href = address([...here, String(index)]);
      link.append(el("span", "wegweiser-choice-label", label));
      if (detail) link.append(el("small", "", detail));
      if (String(index) === returning) {
        link.classList.add("wegweiser-zuletzt");
        link.append(bilingual("small", "wegweiser-merker", "Zuletzt gewählt", "Last selected"));
      }
      return link;
    };
    const box = el("section", "wegweiser");
    box.setAttribute("aria-labelledby", "wegweiser-frage");
    const heading = el(embedded ? "h2" : "h1", "wegweiser-frage");
    heading.id = "wegweiser-frage";
    heading.tabIndex = -1;
    const list = el("div", "wegweiser-options");
    const extra = [];

    if (!embedded) {
      const nav = el("nav", "wegweiser-nav");
      nav.setAttribute("aria-label", "Ihr Weg");
      const back = here.length ? el("a", "wegweiser-back wegweiser-gewaehlt") :
        bilingual("a", "wegweiser-back", "Zur Startfrage", "Back to the start");
      if (trail.length) {
        const check = el("span", "wegweiser-haken", "✓");
        check.setAttribute("aria-hidden", "true");
        back.append(check, el("span", "", trail.at(-1).label));
        back.title = "Diese Antwort ändern";
        back.setAttribute("aria-description", back.title);
      }
      back.href = here.length ? address(here.slice(0, -1)) : "#start";
      nav.append(back);
      if (trail.length) {
        const history = el("details", "wegweiser-weg");
        const summary = el("summary");
        summary.append(bilingual("span", "", "Antworten ändern", "Edit answers"), el("span", "wegweiser-anzahl", String(trail.length)));
        history.append(summary);
        const steps = el("ol");
        trail.forEach(step => {
          const item = el("li");
          const link = el("a", "", step.label);
          link.href = address(step.tokens);
          link.title = "Diese Antwort ändern";
          item.append(link);
          steps.append(item);
        });
        history.append(steps);
        nav.append(history);
        if (trail.length > 1) {
          const restart = bilingual("a", "wegweiser-themenwechsel", "Alle Themen", "All topics");
          restart.href = PREFIX;
          nav.append(restart);
        }
      }
      box.append(nav);
    }

    if (node.type === "frage") {
      const question = data.knoten[node.id];
      heading.textContent = question.frage;
      if (question.hilfe && node.id !== data.start) extra.push(el("p", "wegweiser-hilfe", question.hilfe));
      if (node.id === data.start && !embedded) {
        const intake = bilingual("a", "situations-einstieg", "Meinen Fall anhand einer Alltagssituation prüfen", "Check my case by choosing a real-life situation");
        intake.href = "#intake";
        extra.push(intake);
        list.classList.add("wegweiser-themen");
        const groups = new Map();
        for (const topic of topics) {
          const section = el("section", "wegweiser-themengruppe");
          section.append(bilingual("h2", "", topic.de, topic.en));
          for (const id of topic.ids) groups.set(id, section);
          list.append(section);
        }
        question.antworten.forEach(([label, target, , token], index) => {
          const link = choice(label, token ?? index);
          if (!groups.has(target)) link.classList.add("wegweiser-andere");
          (groups.get(target) || list).append(link);
        });
      } else {
        question.antworten.forEach(([label, , , token], index) => {
          const link = choice(label, token ?? index);
          if (index === question.antworten.length - 1) link.classList.add("wegweiser-andere");
          list.append(link);
        });
      }
    } else if (node.type === "katalog" && node.group == null) {
      heading.textContent = "Welches Themenfeld trifft zu?";
      extra.push(el("p", "wegweiser-hilfe", G().domains[node.domain][0]));
      const groups = G().list(node.domain);
      groups.forEach((group, index) =>
        list.append(choice(group.label, index, group.items.length + (group.items.length === 1 ? " Prüfung" : " Prüfungen"))),
      );
      list.append(choice("Nichts davon passt: Vorschrift direkt aus dem Gesetz wählen", groups.length));
    } else if (node.type === "katalog") {
      const group = G().list(node.domain)[node.group];
      heading.textContent = "Welche Frage soll geprüft werden?";
      extra.push(el("p", "wegweiser-hilfe", group.label));
      if (group.items.length > 18) list.append(picker(group.items.map((item, index) => [String(index), item.basis + " · " + item.label]), "Vorschrift", (value) => go([...here, value])));
      else group.items.forEach((item, index) => list.append(choice(item.label, index, item.basis)));
    } else if (node.type === "gesetz" && node.law == null) {
      heading.textContent = "In welchem Gesetz steht die Vorschrift?";
      if (node.laws.length > 12)
        list.append(picker(node.laws.map((law, index) => [String(index), law + " · " + M().laws[law].title]), "Gesetz", (value) => go([...here, value])));
      else node.laws.forEach((law, index) => list.append(choice(law, index, M().laws[law].title)));
    } else if (node.type === "gesetz") {
      heading.textContent = "Welche Vorschrift des " + node.law + " möchten Sie prüfen?";
      extra.push(
        el("p", "wegweiser-hilfe", "Jede Vorschrift lässt sich mindestens am Wortlaut Absatz für Absatz prüfen. Zu ausgewählten Vorschriften gibt es ausgearbeitete Prüfpfade."),
      );
      list.append(normPicker(node.law));
    } else if (node.type === "ziel") {
      renderZiel();
    } else if (node.type === "seite") {
      heading.textContent = "Weiter zur passenden Auswahl";
      extra.push(el("p", "wegweiser-satz", node.spec.satz));
      const link = el("a", "wegweiser-open", "Weiter");
      link.href = node.spec.seite;
      list.append(link);
    }

    function picker(options, name, onPick) {
      const wrap = el("form", "wegweiser-picker");
      const label = el("label", "", name);
      const select = el("select");
      select.append(new Option("Bitte auswählen", ""));
      for (const [value, text] of options) select.append(new Option(text, value));
      label.append(select);
      const button = el("button", "wegweiser-open", "Weiter");
      button.type = "submit";
      button.disabled = true;
      select.addEventListener("change", () => (button.disabled = !select.value));
      wrap.addEventListener("submit", (event) => {
        event.preventDefault();
        if (select.value) onPick(select.value);
      });
      wrap.append(label, button);
      return wrap;
    }
    function normPicker(law) {
      const wrap = el("form", "wegweiser-picker");
      const label = el("label", "", "Vorschrift");
      const select = el("select");
      select.append(new Option("Bitte auswählen", ""));
      const groups = new Map();
      for (const norm of M().laws[law].norms) {
        const section = (norm.path || "Vorschriften").split(" / ").slice(0, 2).join(" / ");
        if (!groups.has(section)) {
          const group = doc.createElement("optgroup");
          group.label = section;
          groups.set(section, group);
          select.append(group);
        }
        const title = norm.title && norm.title !== "Ohne amtliche Überschrift" ? " · " + norm.title : "";
        groups.get(section).append(new Option(M().citation(law, norm.id) + title, norm.id));
      }
      label.append(select);
      const button = el("button", "wegweiser-open", "Prüfung öffnen");
      button.type = "submit";
      button.disabled = true;
      select.addEventListener("change", () => (button.disabled = !select.value));
      wrap.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!M().lookup(law, select.value)) return;
        onOpen({
          law,
          id: select.value,
          variant: M().defaultIndex(law, select.value),
          procedure: null,
          mode: "law",
          companions: [],
          topic: null,
        });
      });
      wrap.append(label, button);
      return wrap;
    }
    function renderZiel() {
      const found = zielFor(node);
      if (!found) {
        heading.textContent = "Ihre Prüfung steht fest";
        extra.push(el("p", "wegweiser-hilfe", "Dieses Prüfziel ist im Katalog nicht mehr vorhanden. Bitte wählen Sie einen anderen Weg."));
        return;
      }
      const { law, id, variant, schema } = found;
      const spec = node.spec;
      box.classList.add("wegweiser-erreicht");
      // For a generic statutory paragraph, the selected request is a clearer title.
      const request = schema.statutory && spec.variant == null ? trail.at(-1)?.label : null;
      heading.textContent = request || G().match(law, id, variant)?.label || schema.title;
      extra.push(el("p", "wegweiser-norm", M().citation(law, id)));
      if (spec.satz) extra.push(el("p", "wegweiser-satz", spec.satz));

      const key = here.join(".");
      let summary = "";
      let deadline;
      const supporting = [];
      if (schema.obersatz || spec.hinweis) {
        const basis = el("details", "wegweiser-grundlage");
        basis.append(bilingual("summary", "", "Rechtliche Prüffrage", "Legal question"));
        if (schema.obersatz) basis.append(el("p", "", schema.obersatz));
        if (spec.hinweis) basis.append(el("p", "", spec.hinweis));
        supporting.push(basis);
      }
      if (spec.frist) {
        const help = frist(spec.frist, "", flags);
        const section = el("div", "wegweiser-frist");
        section.append(el("h2", "", "Fristenhilfe"));
        const label = el("label", "", help.frage);
        const input = el("input");
        input.type = "date";
        input.id = "wegweiser-datum";
        input.setAttribute("aria-describedby", "wegweiser-datum-hinweis");
        label.htmlFor = input.id;
        const hint = el("small", "", help.feld + ". Die Angabe ist freiwillig; ohne Datum bleibt die Frist offen.");
        hint.id = "wegweiser-datum-hinweis";
        const output = el("div", "wegweiser-frist-ergebnis");
        output.setAttribute("aria-live", "polite");
        const update = () => {
          dates.set(key, input.value);
          const result = frist(spec.frist, input.value, flags);
          deadline = parseDate(input.value) ? { aid: spec.frist, date: input.value, flags } : null;
          output.replaceChildren();
          summary = "";
          for (const line of result.lines) {
            const row = el("div", "wegweiser-frist-zeile");
            row.append(el("strong", "", line.titel), el("p", "", line.text));
            if (line.stand) row.append(el("p", "wegweiser-stand", line.stand));
            row.append(el("p", "wegweiser-quelle", line.norm));
            if (line.quelle || line.belege?.length) {
              const details = el("details", "frist-quellen");
              details.append(el("summary", "", "Quellen zur Fristenhilfe"));
              if (line.quelle) {
                const source = el("a", "wegweiser-quelle", line.quelle[0]);
                source.href = line.quelle[1];
                source.target = "_blank";
                source.rel = "noreferrer";
                details.append(source);
              }
              for (const reference of line.belege || []) details.append(el("p", "wegweiser-quelle", reference));
              row.append(details);
            }
            if (line.vorbehalt) row.append(el("p", "wegweiser-vorbehalt", line.vorbehalt.trim()));
            output.append(row);
            if (line.ende) summary += " " + line.titel + ": " + line.text + " (" + line.norm + ")";
          }
          if (input.value && !parseDate(input.value))
            output.append(el("p", "wegweiser-vorbehalt", "Bitte ein gültiges Datum eingeben."));
        };
        input.value = dates.get(key) || "";
        input.addEventListener("input", update);
        section.append(label, input, hint, output);
        supporting.push(section);
        update();
      }

      const companions = (spec.auch || [])
        .map(([label, cLaw, cId, cPath]) => {
          const other = resolveZiel([cLaw, cId, cPath]);
          return other && { law: cLaw, id: cId, variant: other.variant, label };
        })
        .filter(Boolean);
      const limit = { anfechtung123: ["BGB", "124"], testament: ["BGB", "2082"] }[spec.frist];
      if (limit) {
        const other = resolveZiel(limit);
        if (other) companions.push({ law: other.law, id: other.id, variant: other.variant, label: "Anfechtungsfrist prüfen" });
      }
      const open = (relation) =>
        onOpen({
          law,
          id,
          variant,
          procedure: null,
          mode: "law",
          companions,
          topic: "wegweiser-" + key,
          topicLabel: (spec.satz + summary).trim(),
          deadline,
          relation,
        });
      const actions = el("div", "wegweiser-actions");
      const start = el("button", "wegweiser-open", "Prüfung öffnen");
      start.type = "button";
      start.id = "wegweiser-oeffnen";
      const arrow = el("span", "wegweiser-oeffnen-pfeil", "→");
      arrow.setAttribute("aria-hidden", "true");
      start.prepend(arrow);
      start.addEventListener("click", () => open(false));
      const relation = el("button", "wegweiser-secondary", "Als Relation anzeigen");
      relation.type = "button";
      relation.id = "wegweiser-relation";
      relation.addEventListener("click", () => open(true));
      actions.append(start, relation);
      list.append(actions, ...supporting);
      if (companions.length) {
        const more = el("div", "wegweiser-auch");
        more.append(el("h2", "", "Im selben Fall stehen außerdem bereit"));
        const items = el("ul");
        for (const item of companions)
          items.append(el("li", "", item.label + " · " + M().citation(item.law, item.id)));
        more.append(items);
        list.append(more);
      }
    }

    box.append(heading, ...extra);
    if (node.type !== "ziel" && node.type !== "seite") {
      const picker = list.querySelector("select");
      const prompts = node.type === "gesetz" ?
        (node.law ? ["Vorschrift wählen", "Choose a provision"] : ["Gesetz wählen", "Choose a statute"]) :
        node.type === "katalog" ? ["Thema wählen", "Choose a topic"] :
          node.id === data.start ? ["Situation wählen", "Choose your situation"] : ["Antwort wählen", "Choose an answer"];
      const pointer = el("button", "wegweiser-zeiger");
      pointer.type = "button";
      const arrow = el("span", "einstieg-pfeil", "→");
      arrow.setAttribute("aria-hidden", "true");
      pointer.append(arrow, bilingual("span", "", ...prompts));
      const target = () => picker?.value ? list.querySelector('[type="submit"]') : picker || list.querySelector(".wegweiser-choice");
      pointer.addEventListener("click", () => target()?.focus());
      picker?.addEventListener("change", () => {
        const [de, en] = picker.value ? ["Auswahl übernehmen", "Confirm selection"] : prompts;
        pointer.lastElementChild.replaceWith(bilingual("span", "", de, en));
      });
      box.append(pointer);
    }
    box.append(list);
    container.replaceChildren(box);
    return { heading, state };
  }

  window.Wegweiser = { PREFIX, parse, address, walk, resolveZiel, zielFor, frist, fristAmMerkmal, addPeriod, parseDate, formatDate, check, mount };
})();
