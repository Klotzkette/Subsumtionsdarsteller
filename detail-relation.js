(() => {
  "use strict";

  const modeLabels = {
    "": "Prüfung offen",
    none: "Kein erheblicher Gegenvortrag vorgebracht",
    denial: "Bestreiten von Tatsachen",
    defenses: "Einwendungen oder Einreden",
    both: "Bestreiten und Gegenrechte",
  };
  const voteLabels = { yes: "Merkmal bejaht", no: "Merkmal verneint" };
  const hasDefenses = (record) => ["both", "defenses"].includes(record.mode);
  const hasDenial = (record) => ["both", "denial"].includes(record.mode);
  const hasText = (value) => typeof value === "string" && Boolean(value.trim());

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function rows(frame) {
    const entries = [];
    function visit(node, key, ancestors, defense) {
      const labels = [...ancestors, node.label];
      entries.push({
        node,
        key,
        labels,
        defense,
        answer: frame.record.answers[key] || {},
      });
      (node.all || node.any || []).forEach((child, i) =>
        visit(child, key + "." + i, labels, defense),
      );
    }
    frame.schema.checks.forEach((node, i) => visit(node, "p" + i, [], null));
    frame.defenses.forEach((d) =>
      d.checks.forEach((node, i) =>
        visit(node, "d" + d.id + "-" + i, [d.title], d),
      ),
    );
    return entries;
  }

  function seed(frame, entries) {
    const { record } = frame;
    const answers = { ...record.relationChoices };
    const facts = {};
    for (const { key, answer, defense } of entries) {
      if (
        defense &&
        (!hasDefenses(record) || !record.defenses.includes(defense.id))
      )
        continue;
      if (hasText(answer.fact) && voteLabels[answer.vote]) {
        answers[key] = answer.vote;
        facts[key] = { allegation: answer.vote };
      }
      if (!defense && hasDenial(record) && hasText(answer.opponent))
        (facts[key] ||= {}).reply = "deny";
    }
    // Only explicit edits in the dialog survive independently of subsequent tree edits.
    for (const [key, fields] of Object.entries(record.relation?.facts || {}))
      facts[key] = { ...facts[key], ...fields };
    return {
      answers,
      counter: record.relationCounterOpen
        ? ""
        : hasDefenses(record)
          ? "yes"
          : record.mode
            ? "none"
            : "",
      // Inaktive und frühere Zuordnungen bleiben im Fall. Ihr Prüfbaum wird nur
      // aus den für diesen Anspruch verfügbaren Definitionen aufgebaut.
      defenses: [...record.defenses],
      relation: { ...record.relation, facts },
    };
  }

  function storeRelation(record, before, next) {
    const overrides = { ...record.relation?.facts };
    for (const key of new Set([
      ...Object.keys(before.facts),
      ...Object.keys(next.facts || {}),
    ])) {
      const prior = before.facts[key] || {};
      const current = next.facts?.[key] || {};
      const changed = { ...overrides[key] };
      for (const name of new Set([
        ...Object.keys(prior),
        ...Object.keys(current),
      ])) {
        if (current[name] === prior[name]) continue;
        if (current[name] == null) delete changed[name];
        else changed[name] = current[name];
      }
      if (Object.keys(changed).length) overrides[key] = changed;
      else delete overrides[key];
    }
    record.relation = { ...next, facts: overrides };
  }

  function appendField(list, label, value, userInput = false) {
    if (!hasText(value)) return;
    const field = element("dd", value);
    if (userInput) field.setAttribute("data-sprache-skip", "");
    list.append(element("dt", label), field);
  }

  function draftEntries(form) {
    if (!form) return [];
    const result = [];
    for (const input of form.elements) {
      if (
        !input.name ||
        input.disabled ||
        input.type === "hidden" ||
        input.type === "submit"
      )
        continue;
      if (input.type === "checkbox" && !input.checked) continue;
      if (!hasText(input.value)) continue;
      const select = input.tagName === "SELECT";
      const label = input.labels?.[0];
      const name = (window.Sprache?.original(label, "select,input,textarea") ?? label?.textContent)?.trim() || input.name;
      const value = select
        ? (window.Sprache?.original(input.selectedOptions[0]) ?? input.selectedOptions[0]?.textContent)
        : input.type === "checkbox"
          ? "Ausgewählt"
          : input.value;
      result.push([name, value, !select && input.type !== "checkbox"]);
    }
    return result;
  }

  function context(container, frames, draft) {
    const section = element("section");
    section.className = "panel detail-relation-context";
    section.append(element("h2", "Prüfpfad und Fallvortrag"));
    const chain = element("ol");
    let parentRows = [];
    for (const [index, frame] of frames.entries()) {
      const current = index === frames.length - 1;
      const item = element("li");
      const caption = "§ " + frame.id + " BGB · " + frame.schema.title;
      if (current) item.append(element("strong", caption));
      else {
        const link = element("a", caption);
        link.href = frame.href;
        item.append(link);
      }
      const origin = parentRows.find((r) => r.key === frame.from);
      if (origin)
        item.append(
          element(
            "p",
            "Vertiefung zum Merkmal „" + origin.labels.join(" › ") + "“",
          ),
        );
      const entries = rows(frame);
      parentRows = entries;
      const source = element("details");
      source.open = current;
      source.append(element("summary", "Angaben aus der Fallprüfung"));
      const details = element("dl");
      appendField(details, "Geprüfte Rechtsfolge", frame.record.legalEffect, true);
      appendField(
        details,
        "Gegenvortrag",
        modeLabels[frame.record.mode] || modeLabels[""],
      );
      if (hasDefenses(frame.record))
        appendField(
          details,
          "Ausgewählte Gegenrechte",
          frame.defenses
            .filter((d) => frame.record.defenses.includes(d.id))
            .map((d) => d.title)
            .join(" · "),
        );
      source.append(details);
      for (const { labels, answer, defense } of entries) {
        if (
          !hasText(answer.fact) &&
          !hasText(answer.opponent) &&
          !voteLabels[answer.vote]
        )
          continue;
        const field = element("section");
        field.append(element("h3", labels.join(" › ")));
        const list = element("dl");
        const inactive =
          defense &&
          (!hasDefenses(frame.record) ||
            !frame.record.defenses.includes(defense.id));
        appendField(
          list,
          defense
            ? "Vortrag zum Gegenrecht" +
                (inactive ? " (derzeit nicht ausgewählt)" : "")
            : "Ausgangsvortrag",
          answer.fact, true,
        );
        appendField(
          list,
          "Bewertung in der Fallprüfung",
          voteLabels[answer.vote],
        );
        appendField(
          list,
          hasDenial(frame.record)
            ? "Gegenvortrag zum Merkmal"
            : "Notierter Gegenvortrag (Bestreiten derzeit nicht ausgewählt)",
          answer.opponent, true,
        );
        field.append(list);
        source.append(field);
      }
      if (current && draft.length) {
        const pending = element("details");
        pending.append(element("summary", "Entwurf im Normalfallformular"));
        const list = element("dl");
        draft.forEach(([label, value, userInput]) => appendField(list, label, value, userInput));
        pending.append(
          list,
          element(
            "p",
            "Diese Eingaben werden mit der Übernahme in den Prüfbaum für die Relationsprüfung wirksam.",
          ),
        );
        source.append(pending);
      }
      item.append(source);
      chain.append(item);
    }
    section.append(chain);
    container.append(section);
  }

  function open({
    trigger,
    frames,
    quickForm,
    save,
    openNorm,
    normHref,
    refreshCounter,
  }) {
    const frame = frames.at(-1);
    const entries = rows(frame);
    const draft = draftEntries(quickForm);
    const { schema, record } = frame;
    const selectedSchema = schema.isWorksheet
      ? {
          ...schema,
          conclusion: record.legalEffect?.trim(),
          pendingConclusion: !hasText(record.legalEffect),
        }
      : schema;
    const claim =
      !schema.isWorksheet &&
      !schema.statutory &&
      window.Fallrelation.isClaim(schema, "BGB", frame.id);
    const profiles = window.RelationsProfile;
    const automatic = profiles.resolve({ law: "BGB", id: frame.id, profile:schema.relationsprofil });
    const familyMatter =
      Number.parseInt(frame.id, 10) >= 1297 &&
      Number.parseInt(frame.id, 10) < 1922;
    const defaultProfile =
      claim &&
      frames.length === 1 &&
      automatic.id === "materiell" &&
      !familyMatter
        ? profiles.get("zivil")
        : automatic;
    let counterChanged = false;
    window.Relationsdialog.open({
      trigger,
      title: "Relation · § " + frame.id + " BGB · " + schema.title,
      onClose() {
        if (counterChanged) refreshCounter();
      },
      render(container, routeHost) {
        const contextArea = element("div");
        container.append(contextArea);
        context(contextArea, frames, draft);
        const bar = element("div");
        bar.className = "rd-context";
        const chooser = element("label", "Verfahrensrahmen");
        const select = element("select");
        select.add(
          new Option(
            (defaultProfile.kernel === "civil"
              ? "Klagemodell · "
              : "Automatisch · ") + defaultProfile.label,
            "",
          ),
        );
        for (const profile of profiles.list())
          select.add(new Option(profile.label, profile.id));
        select.value = record.relationProfile || "";
        chooser.append(select);
        bar.append(chooser);
        container.append(bar);
        const target = element("div");
        container.append(target);
        let view, projected;
        const options = () => {
          projected = seed(frame, entries);
          const profile = profiles.get(select.value) || defaultProfile;
          const civil = profile.kernel === "civil" && claim;
          function reference(law, id, from, refVariant) {
            const match = entries.find((r) => r.key === from);
            const variant =
              refVariant ??
              (String(match?.node.ref) === String(id)
                ? match.node.refVariant
                : undefined);
            return [law, String(id), match?.key || "", variant];
          }
          return {
            routeHost,
            law: "BGB",
            id: frame.id,
            schema: selectedSchema,
            defenses: frame.defenses,
            state: projected,
            profile,
            civilClaim: civil,
            counterAvailable: civil,
            onChange(next) {
              storeRelation(record, projected.relation, next);
              save();
              view.update(options());
            },
            onChoice(key, value) {
              (record.relationChoices ||= {})[key + "-choice"] = value;
              save();
              view.update(options());
            },
            onCounter(mode, selected) {
              const denial = hasDenial(record);
              record.mode =
                mode === "yes"
                  ? denial
                    ? "both"
                    : "defenses"
                  : mode === "none"
                    ? denial
                      ? "denial"
                      : "none"
                    : denial
                      ? "denial"
                      : "";
              record.relationCounterOpen = !mode && denial;
              record.defenses = [...selected];
              counterChanged = true;
              save();
              contextArea.replaceChildren();
              context(contextArea, frames, draft);
              view.update(options());
            },
            onOpenNorm: (...args) => openNorm(...reference(...args)),
            normHref: (...args) => normHref(...reference(...args)),
          };
        };
        select.addEventListener("change", () => {
          record.relationProfile = select.value;
          save();
          view.update(options());
        });
        view = window.Relationsansicht.mount(target, options());
        return () => view.destroy();
      },
    });
  }

  window.DetailRelation = { open };
})();
