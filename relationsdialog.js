"use strict";
(() => {
  let dialog,
    title,
    content,
    active,
    printDetails = [];
  let quick;
  // Number of history steps this module triggered itself and must not react to.
  let ownSteps = 0;
  // The dialog gets a history entry of its own, so that browser back closes it.
  // Inside a frame (offline bundle) the frame's state says nothing about the
  // position in the joint history; there the history stays untouched.
  const framed = (() => {
    try {
      return window.top !== window;
    } catch {
      return true;
    }
  })();
  // True while the current history entry is the one added for the dialog.
  const ownsEntry = () => !framed && Boolean(history.state?.relationsdialog);
  function finish() {
    if (!active) return;
    const old = active;
    active = null;
    old.cleanup?.();
    old.onClose?.();
    if (old.trigger?.isConnected) old.trigger.focus({ preventScroll: true });
  }
  function mark() {
    if (framed || ownsEntry()) return;
    try {
      history.pushState({ relationsdialog: true }, "");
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
      '<header class="rd-bar"><h2 id="relation-dialog-title" tabindex="-1"></h2><div class="rd-actions"><button type="button" data-print>Drucken</button><button type="button" data-close>Schließen</button></div></header><div class="rd-content"></div>';
    document.body.append(dialog);
    title = dialog.querySelector("h2");
    content = dialog.querySelector(".rd-content");
    dialog.querySelector("[data-close]").onclick = dismiss;
    dialog.querySelector("[data-print]").onclick = () => window.print();
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      dismiss();
    });
    dialog.addEventListener("close", () => {
      if (!dialog.open) finish();
    });
    window.addEventListener("popstate", () => {
      if (framed) return;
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
    content.replaceChildren();
    if (!dialog.open) {
      dialog.showModal();
      // Browser back closes the relation instead of leaving the check. While a
      // step back of our own is still pending, the entry is added once it has arrived.
      if (!ownSteps) mark();
    }
    const cleanup = render(content);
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
      history.back();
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
    ownsEntry,
    isOpen: () => Boolean(dialog?.open),
  };
})();
