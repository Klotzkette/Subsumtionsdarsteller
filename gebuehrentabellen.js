// Preserve the official table layout, including conditions continued on later rows.
(() => {
  "use strict";
  const element = (tag, text) => {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    return item;
  };
  function selectField(parent, labelText, choices) {
    const label = element("label", labelText);
    const select = element("select");
    for (const [value, text] of choices) select.add(new Option(text, value));
    label.append(select);
    parent.append(label);
    return select;
  }
  function tariffNumbers(tables) {
    const entries = [];
    tables.forEach((table, t) => {
      if (
        !table.rows.some(
          (row) =>
            row.header &&
            row.cells.some((c) => c.column === 1 && /^Nr\.?$/i.test(c.text)),
        )
      )
        return;
      table.rows.forEach((row, r) => {
        const first = row.cells[0];
        if (first?.column !== 1 || !/^\d{3,5}$/.test(first.text)) return;
        const description = (row.cells[1]?.text || "")
          .replace(/\s+/g, " ")
          .replace(/\.{3,}.*$/, "")
          .trim();
        entries.push([
          t + "." + r,
          "Nr. " +
            first.text +
            (description ? " · " + description.slice(0, 94) : ""),
        ]);
      });
    });
    return entries;
  }
  function show(container, law, norm) {
    container.replaceChildren();
    const specimens = (norm.figures || []).filter(figure => figure.url);
    if (specimens.length) {
      const folder = element("details");
      folder.className = "fee-tables";
      folder.append(element("summary", "Amtliche Muster im Original öffnen"));
      const list = element("ul");
      for (const specimen of specimens) {
        const li = element("li");
        const link = element("a", specimen.text);
        link.href = specimen.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        li.append(link);
        list.append(li);
      }
      folder.append(list);
      container.append(folder);
    }
    if (!norm.tables?.length) return;
    const tables = norm.tables;
    const directory = element("details");
    directory.className = "fee-tables";
    directory.open = true;
    directory.append(
      element(
        "summary",
        law === "RVG" && norm.id === "Anlage 1"
          ? "Vergütungsverzeichnis (VV RVG)"
          : "Amtliche Tabellen öffnen",
      ),
    );
    const controls = element("div");
    directory.append(controls);
    const names = tables.map(
      (table, i) =>
        table.label ||
        (tables.length > 1 && i === 0 ? "Gliederung" : "Tabelle " + (i + 1)),
    );
    const book =
      tables.length > 1
        ? selectField(
            controls,
            "Teil auswählen",
            names.map((name, i) => [i, name]),
          )
        : null;
    const numbers = tariffNumbers(tables);
    const number = numbers.length
      ? selectField(controls, "Gebührennummer auswählen", [
          ["", "Zum Eintrag springen"],
          ...numbers,
        ])
      : null;
    const scroll = element("div");
    scroll.className = "fee-table-scroll";
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Amtliche Tabelle");
    scroll.tabIndex = 0;
    directory.append(scroll);
    container.append(directory);
    function display(index, selectedRow) {
      const table = element("table");
      table.append(element("caption", names[index]));
      const body = element("tbody");
      let target;
      for (const [r, row] of tables[index].rows.entries()) {
        const tr = element("tr");
        for (const cell of row.cells) {
          const td = element(row.header ? "th" : "td", cell.text);
          td.colSpan = cell.colspan || 1;
          td.rowSpan = cell.rowspan || 1;
          if (row.header) td.scope = td.colSpan > 1 ? "colgroup" : "col";
          tr.append(td);
        }
        if (r === selectedRow) {
          tr.tabIndex = -1;
          tr.setAttribute("aria-current", "true");
          target = tr;
        }
        body.append(tr);
      }
      table.append(body);
      scroll.replaceChildren(table);
      scroll.scrollTop = 0;
      if (target) {
        scroll.scrollTop =
          target.getBoundingClientRect().top -
          scroll.getBoundingClientRect().top;
        target.focus({ preventScroll: true });
      }
    }
    book?.addEventListener("change", () => {
      if (number) number.value = "";
      display(Number(book.value));
    });
    number?.addEventListener("change", () => {
      if (!number.value) return display(Number(book?.value || 0));
      const [index, row] = number.value.split(".").map(Number);
      if (book) book.value = index;
      display(index, row);
    });
    display(0);
  }
  window.Gebuehrentabellen = { show };
})();
