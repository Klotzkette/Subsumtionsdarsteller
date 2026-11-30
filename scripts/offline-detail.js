// Detail pages in srcdoc share the surrounding file's hash and persisted cases.
// Only the parent navigates, so each sub-assessment is one browser history entry.
(() => {
  "use strict";
  const bridge = {
    get hash() {
      return "#" + (parent.location.hash.slice("#detail/".length) || "433");
    },
    set hash(value) {
      parent.location.hash = "#detail/" + value.replace(/^#/, "");
    },
    replace(value) {
      parent.location.replace("#detail/" + value.replace(/^#/, ""));
    },
    replaceState(_state, _unused, url) {
      parent.history.replaceState(
        parent.history.state,
        "",
        "#detail/" + url.replace(/^#/, ""),
      );
    },
    getItem(key) {
      return parent.localStorage.getItem(key);
    },
    setItem(key, value) {
      parent.localStorage.setItem(key, value);
    },
  };
  window.OfflineDetailRoute = bridge;
  document.addEventListener("click", (event) => {
    const href = event.target.closest("a")?.getAttribute("href");
    if (!href) return;
    if (href === "#bibliothek" || href === "#pruefung") {
      event.preventDefault();
      const element = document.querySelector(href);
      element.scrollIntoView();
      (href === "#bibliothek"
        ? document.getElementById("search")
        : element
      ).focus({ preventScroll: true });
    } else if (href.startsWith("#")) {
      event.preventDefault();
      bridge.hash = href;
    } else if (/^(?:\.\/)?index\.html(?:#.*)?$/.test(href)) {
      event.preventDefault();
      parent.location.hash = href.includes("#")
        ? href.slice(href.indexOf("#"))
        : parent.offlineDetailReturn;
    } else if (/^https?:\/\//.test(href)) {
      const a = event.target.closest("a");
      a.target = "_blank";
      a.rel = "noreferrer";
    }
  });
})();
