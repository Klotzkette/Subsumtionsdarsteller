// The first choice is independent of the case model and can be made while it loads.
(() => {
  "use strict";
  if (typeof document === "undefined") return;
  const host = document.getElementById("semantic-home");
  const template = document.getElementById("grundlagen-vorlage");
  const tools = ["show-workflow", "show-relation"].map(id => document.getElementById(id));
  function display() {
    host.hidden = false;
    if (!location.hash || location.hash === "#start") {
      document.title = "Subsumtionsdarsteller · Einstieg";
      host.replaceChildren(template.content.cloneNode(true));
    } else {
      const status = document.createElement("p");
      status.className = "einstieg-ladestand";
      status.setAttribute("role", "status");
      status.textContent = "Die Falldaten werden geladen.";
      host.replaceChildren(status);
    }
  }
  tools.forEach(button => { button.disabled = true; });
  display();
  window.addEventListener("hashchange", display);
  window.Einstiegsstart = {
    fertig() {
      window.removeEventListener("hashchange", display);
      tools.forEach(button => { button.disabled = false; });
    },
  };
})();
