// Connect one case and its saved paths to the shared, editable relation.
"use strict";
(() => {
  function isClaim(schema, law, id) {
    if (!schema || schema.statutory || schema.isWorksheet) return false;
    const explicit = window.GrundlagenWahl?.match(law, id,
      window.KlickModell.paths(law, id).indexOf(schema));
    if (typeof explicit?.claim === "boolean") return explicit.claim;
    if (law === "WEG" || law === "AGG") {
      const groups =
        law === "WEG" ? window.GRUNDLAGEN_WEG : window.GRUNDLAGEN_AGG;
      return (
        groups?.some((group) =>
          group.items.some(
            (item) =>
              item.law === law &&
              item.id === id &&
              item.path === schema.title &&
              item.claim === true,
          ),
        ) || false
      );
    }
    const catalog =
      law === "BGB" ? window.GRUNDLAGEN_BGB : window.GRUNDLAGEN_WIRTSCHAFT;
    if (
      catalog?.some((group) =>
        group.items.some(
          (item) =>
            item.law === law &&
            item.id === id &&
            item.path &&
            schema.title.startsWith(item.path) &&
            item.claim !== false,
        ),
      )
    )
      return true;
    if (
      ![
        "BGB",
        "HGB",
        "GmbHG",
        "AktG",
        "InsO",
        "UWG",
        "GWB",
        "KSchG",
        "PflegeZG",
        "FPfZG",
        "WBVG",
      ].includes(law)
    )
      return false;
    const premise = schema.obersatz || "";
    return /(?:verlangen|beanspruchen|fordern|in Anspruch nehmen)\b|(?:einen|ein|der) Anspruch (?:auf|gegen)|zur Zahlung .{0,30}verpflichtet/i.test(
      premise,
    );
  }
  function el(tag, label) {
    const item = document.createElement(tag);
    if (label) item.textContent = label;
    return item;
  }
  function menu(caption, values, selected, change) {
    const label = el("label", caption),
      select = el("select");
    for (const [value, text] of values) {
      const option = el("option", text);
      option.value = value;
      select.append(option);
    }
    select.value = selected;
    select.onchange = () => change(select.value);
    label.append(select);
    return label;
  }
  function open({
    trigger,
    entries,
    get,
    parties,
    caseLabel,
    mode,
    courtAnswers,
    onNorm,
    normHref,
    onFollowup,
  }) {
    window.Relationsdialog.open({
      costs: mode === "costs",
      title: "Relation · " + caseLabel,
      trigger,
      render(container, routeHost) {
        if (mode === "costs") {
          window.Kostenrelation.renderGericht(container, courtAnswers);
          return window.Kostenrelation.showCalculationSteps(routeHost,
            document.querySelector("#case-court-fields .nebenweg"));
        }
        const controls = el("div"),
          profileBox = el("div"),
          settings = el("details"),
          followups = el("section"),
          body = el("div"),
          grade = el("details"),
          gradeFields = el("div");
        grade.className = "rd-care-grade";
        grade.append(
          el("summary", "Pflegegrad aus dem Gutachten berechnen"),
          gradeFields,
        );
        controls.className = profileBox.className = "rd-context";
        settings.className = "rel-view-settings";
        const settingsLabel = el("summary", "Prüfung und Verfahrensrahmen wählen");
        settingsLabel.dataset.de = settingsLabel.textContent;
        settingsLabel.dataset.en = "Choose the assessment and procedure";
        settings.append(settingsLabel, controls, profileBox);
        followups.className = "rel-folge";
        const heading = el("h3", "Was folgt aus der Ausgangsannahme?");
        heading.id = "rel-folge-titel";
        heading.dataset.de = heading.textContent;
        heading.dataset.en = "What follows from the facts as stated?";
        followups.setAttribute("aria-labelledby", heading.id);
        const links = el("ul");
        followups.append(heading, links);
        container.append(settings, followups, body, grade);
        let widget,
          gradeWidget,
          chosen = entries[0].value;
        function showFollowups(items = []) {
          followups.hidden = !items.length;
          links.replaceChildren(...items.map(item => {
            const row = el("li"), link = el("a");
            link.dataset.folge = item.id;
            link.href = item.href + (item.href.includes("?") ? "&" : "?") + "relation=1";
            link.append(el("span", item.label), document.createTextNode(" · "), el("span", item.citation));
            if (onFollowup) link.onclick = event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onFollowup(item.href);
            };
            row.append(link, el("p", item.note));
            return row;
          }));
        }
        function display() {
          widget?.destroy();
          const ctx = get(chosen),
            { state, schema, law, id } = ctx;
          showFollowups(ctx.followups);
          function refresh() {
            ctx.refresh();
            showFollowups(get(chosen).followups);
          }
          gradeWidget?.destroy();
          grade.hidden = !ctx.mountCareGrade;
          gradeWidget = ctx.mountCareGrade?.(gradeFields);
          const profiles = window.RelationsProfile;
          const automatic = profiles.resolve({
            profile: schema.relationsprofil,
            law,
            id,
            scope: ctx.scope,
            topic: ctx.topic,
            procedure: ctx.procedure,
          });
          const claim = isClaim(schema, law, id);
          const family =
            law === "BGB" &&
            Number.parseInt(id, 10) >= 1297 &&
            Number.parseInt(id, 10) < 1922;
          const fallback =
            claim && automatic.id === "materiell" && !family
              ? profiles.get("zivil")
              : automatic;
          const profile = profiles.get(state.relationProfile || "") || fallback;
          const choices = [
            [
              "",
              (fallback.kernel === "civil"
                ? "Klagemodell · "
                : "Automatisch · ") + fallback.label,
            ],
            ...profiles.list().map((p) => [p.id, p.label]),
          ];
          profileBox.replaceChildren(
            menu(
              "Verfahrensrahmen",
              choices,
              state.relationProfile || "",
              (value) => {
                state.relationProfile = value;
                ctx.save();
                display();
                profileBox.querySelector("select").focus();
              },
            ),
          );
          if (profile.kernel === "civil" && !claim) {
            const typeChoice = menu(
              "Rolle dieser Prüfung",
              [
                ["", "Einzelne Vorschrift oder Vorfrage"],
                ["claim", "Geltend gemachter Anspruch"],
              ],
              state.relationRole || "",
              (value) => {
                state.relationRole = value;
                ctx.save();
                display();
                profileBox.querySelector("label:last-child select").focus();
              },
            );
            profileBox.append(typeChoice);
          }
          widget = window.Relationsansicht.mount(body, {
            routeHost,
            schema,
            state,
            law,
            id,
            profile,
            profileId: profile.id,
            mode,
            parties,
            civilClaim:
              profile.kernel === "civil" &&
              (claim || state.relationRole === "claim"),
            defenses: ctx.defenses,
            counterAvailable: ctx.counterAvailable,
            sharesClickAnswers: true,
            onChange(next) {
              // The click check shows the same case: carry the pleading on a feature over.
              for (const [key, fact] of Object.entries(next.facts || {})) {
                const value = fact.allegation === "insufficient" ? "unknown" : fact.allegation;
                if (/^p\d/.test(key) && value && !(value === "unknown" && state.answers[key] === "disputed"))
                  state.answers[key] = value;
              }
              state.relation = next;
              refresh();
            },
            onChoice(key, value) {
              if (value < 0) delete state.answers[key + "-choice"];
              else state.answers[key + "-choice"] = value;
              refresh();
            },
            onCounter(value, ids) {
              state.counter = value;
              state.defenses = [...ids];
              refresh();
            },
            normHref: (law, id, key, variant) =>
              normHref(chosen, law, id, key, variant),
            onOpenNorm: (law, id, key, refVariant) =>
              onNorm(chosen, law, id, key, refVariant),
          });
        }
        controls.append(
          menu(
            "Prüfung im Fall",
            entries.map((p) => [p.value, p.label]),
            chosen,
            (value) => {
              chosen = value;
              display();
            },
          ),
        );
        display();
        const updateFromDiagram = event => {
          const ctx = get(chosen);
          if (ctx.state === event.detail) {
            widget?.update({ state: event.detail });
            showFollowups(ctx.followups);
          }
        };
        window.addEventListener("workflow:casechange", updateFromDiagram);
        if (mode === "both") {
          const costs = el("details"),
            target = el("div");
          costs.className = "rd-costs";
          costs.append(el("summary", "Gerichtskosten im selben Fall"), target);
          container.append(costs);
          window.Kostenrelation.renderGericht(target, courtAnswers);
        }
        return () => {
          window.removeEventListener("workflow:casechange", updateFromDiagram);
          widget?.destroy();
          gradeWidget?.destroy();
        };
      },
    });
  }
  window.Fallrelation = { open, isClaim };
})();
