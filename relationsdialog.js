"use strict";
(() => {
  let dialog,
    title,
    content,
    active,
    printDetails = [];
  let quick, definition, routeHost;

  function describe(kind) {
    const isCosts = kind === "costs";
    const de = isCosts
      ? "Die Kostenrelation zeigt den Rechenweg. Sie sehen, auf welchen Angaben und Gebühren die Summe beruht oder welche Angabe noch fehlt."
      : kind === "civil"
        ? "Eine Relation ordnet einen Rechtsstreit. Würde der Anspruch nach der Schilderung der ersten Seite bestehen? Was ändert die Antwort der anderen Seite? Welche streitigen Tatsachen müssen geklärt werden?"
        : "Eine Relation ist eine geordnete Fallanalyse. Sie zeigt, was aus den Angaben folgt und welche offenen Fragen das Ergebnis ändern können.";
    const en = isCosts
      ? "The fee breakdown shows how the total is calculated, which facts and fees it uses, and what information is still missing."
      : kind === "civil"
        ? "A case analysis works through a dispute. Would the claim succeed if the first side’s account were true? Would the other side’s response change that? Which disputed facts need to be established?"
        : "A case analysis shows how the facts support a legal conclusion and which open questions could change the result.";
    if (definition.dataset.de === de) return;
    definition.dataset.de = de;
    definition.dataset.en = en;
    definition.textContent = document.documentElement.lang === "en-US" ? en : de;
  }
  // Number of history steps this module triggered itself and must not react to.
  let ownSteps = 0;
  // The dialog gets a history entry of its own, so that browser back closes it.
  // The two bundled panels navigate through the outer file. The dialog entry
  // therefore belongs in that same history, with a distinct owner for each panel.
  const historyWindow = (() => {
    try {
      if (!window.parent || window.parent === window) return window;
      return ["offline-detail", "offline-costs"].includes(window.frameElement?.id) ? window.parent : null;
    } catch {
      return null;
    }
  })();
  const owner = historyWindow && historyWindow !== window ? window.frameElement.id : true;
  const ownsEntry = () => historyWindow?.history?.state?.relationsdialog === owner;
  // WebKit retains history.state across a same-document location.replace().
  // Clear the old marker before reusing that entry for the next assessment.
  function takeEntry() {
    if (!ownsEntry()) return false;
    const { relationsdialog, ...rest } = historyWindow.history.state;
    historyWindow.history.replaceState(rest, "");
    return true;
  }
  function finish() {
    if (!active) return;
    const old = active;
    active = null;
    old.cleanup?.();
    old.onClose?.();
    if (old.trigger?.isConnected) old.trigger.focus({ preventScroll: true });
  }
  function mark() {
    if (!historyWindow || ownsEntry()) return;
    try {
      historyWindow.history.pushState({ ...historyWindow.history.state, relationsdialog: owner }, "");
    } catch {}
  }
  function preparePrint() {
    if (!dialog?.open) return;
    printDetails = [...dialog.querySelectorAll("details:not([open])")];
    for (const group of printDetails) group.open = true;
  }
  function endPrint() {
    for (const group of printDetails) group.open = false;
    printDetails = [];
  }
  function init() {
    if (dialog) return;
    dialog = document.createElement("dialog");
    dialog.id = "relations-dialog";
    dialog.setAttribute("aria-labelledby", "relation-dialog-title");
    dialog.innerHTML =
      '<header class="rd-bar"><h2 id="relation-dialog-title" tabindex="-1"></h2><div class="rd-actions"><button type="button" data-workflow-open aria-haspopup="dialog">Entscheidungsbaum</button><button type="button" data-print>Drucken</button><button type="button" data-close>Schließen</button></div></header><p class="rd-definition"></p><div class="rd-route"></div><div class="rd-content"></div>';
    document.body.append(dialog);
    title = dialog.querySelector("h2");
    content = dialog.querySelector(".rd-content");
    definition = dialog.querySelector(".rd-definition");
    routeHost = dialog.querySelector(".rd-route");
    dialog.querySelector("[data-close]").onclick = dismiss;
    dialog.querySelector("[data-print]").onclick = () => window.print();
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      dismiss();
    });
    dialog.addEventListener("close", () => {
      if (!dialog.open) finish();
    });
    historyWindow?.addEventListener("popstate", () => {
      if (ownSteps) {
        ownSteps--;
        if (!ownSteps && dialog.open) mark();
        return;
      }
      if (dialog.open) {
        dialog.close();
        finish();
      }
    });
    window.addEventListener("beforeprint", preparePrint);
    window.addEventListener("afterprint", endPrint);
  }
  function open({
    title: caption = "Relation zum Fall",
    costs = false,
    trigger,
    render,
    onClose,
  }) {
    init();
    const opener =
      quick && document.activeElement === quick
        ? quick
        : trigger || active?.trigger || document.activeElement;
    if (active) {
      active.cleanup?.();
      active.onClose?.();
    }
    active = { trigger: opener, onClose };
    title.textContent = caption;
    describe(costs ? "costs" : "case");
    content.replaceChildren();
    if (!dialog.open) {
      dialog.showModal();
      // Browser back closes the relation instead of leaving the check. While a
      // step back of our own is still pending, the entry is added once it has arrived.
      if (!ownSteps) mark();
    }
    routeHost.replaceChildren();
    const cleanup = render(content, routeHost);
    if (typeof cleanup === "function") active.cleanup = cleanup;
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }
  // Closing by the program precedes or follows a navigation of the caller.
  // The history stays as it is; a step back here would undo that navigation.
  function close() {
    if (dialog?.open) dialog.close();
    finish();
  }
  // Closing by the user (button, Escape) also removes the dialog's history entry.
  function dismiss() {
    const wasOpen = Boolean(dialog?.open);
    close();
    if (wasOpen && ownsEntry()) {
      ownSteps++;
      historyWindow.history.back();
    }
  }
  // Keep the relation within reach when the original controls are scrolled away.
  function installShortcut() {
    quick = document.createElement("button");
    quick.type = "button";
    quick.hidden = true;
    quick.className = "rd-shortcut relation-launch";
    quick.setAttribute("aria-haspopup", "dialog");
    quick.textContent = "Als Relation anzeigen";
    document.body.append(quick);
    let frame = 0,
      target;
    function measure() {
      frame = 0;
      const visible = [
        ...document.querySelectorAll(
          '#show-relation,#result-relation,#strip-relation,[data-action="relation"],#court-relation,#process-relation,#comparison-relation',
        ),
      ]
        .map((button) => ({ button, rect: button.getBoundingClientRect() }))
        .filter((item) => item.rect.height > 0 && item.rect.width > 0);
      const h = window.innerHeight;
      const inView = visible.some(
        (item) => item.rect.bottom > 0 && item.rect.top < h,
      );
      target = visible.sort(
        (a, b) => Math.abs(a.rect.top - h / 2) - Math.abs(b.rect.top - h / 2),
      )[0]?.button;
      // On the start pages the button would only cover answers of the question flow.
      quick.hidden =
        !target ||
        window.scrollY < 100 ||
        inView ||
        document.body.classList.contains("at-home");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    quick.onclick = () => {
      measure();
      if (target) target.click();
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    document.addEventListener("toggle", schedule, true);
    document.addEventListener("change", schedule);
    measure();
  }
  if (
    typeof document !== "undefined" &&
    typeof window.requestAnimationFrame === "function"
  ) {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", installShortcut, {
        once: true,
      });
    else installShortcut();
  }
  window.Relationsdialog = {
    open,
    close,
    dismiss,
    describe,
    ownsEntry,
    takeEntry,
    isOpen: () => Boolean(dialog?.open),
  };
})();
