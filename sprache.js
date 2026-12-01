/* Locale changes affect the rendered interface. Case records, routes and form values
   always keep the keys and values used by the German assessment model. */
(() => {
  "use strict";
  if (typeof document === "undefined") return;
  const key = "subsumtion.sprache.v1";
  const languages = ["de", "en-US"];
  const originals = new WeakMap(), attributes = new WeakMap();
  const attrNames = ["aria-label", "aria-description", "title", "placeholder", "label", "alt"];
  const excluded = "script,style,svg,noscript,template,.law-text,[data-sprache-skip],[data-originalsprache]";
  const originalContent = "#subject h1,#subject .pruefgrundlage,#subject details p,#checks p,#checks .click-label strong,#checks .tree-label,#counter p,#outcome .click-result strong,#outcome .click-result p,.node-label,.node-body > p,.rd-content .rel-help,.wegweiser-choice-label,.wf-name,.wf-note,.wf-preview,.wf-title";
  const embedded = (() => {
    try { return ["offline-costs", "offline-detail"].includes(window.frameElement?.id) ? parent : null; }
    catch { return null; }
  })();
  function stored() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  const savedLanguage = stored();
  const requested = new URLSearchParams(location.search).get("lang");
  let locale = embedded?.Sprache?.get() || (languages.includes(requested) ? requested :
    languages.includes(savedLanguage) ? savedLanguage : "de");
  if (!embedded && languages.includes(requested)) {
    try { localStorage.setItem(key, locale); } catch {}
  }
  let englishValues;

  const months = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const dateFormatter = new Intl.DateTimeFormat("en-US", {month:"long", day:"numeric", year:"numeric", timeZone:"UTC"});
  // Format standalone display values only. Input values and citations are not parsed.
  function displayValue(source) {
    const money = /^([−-]?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?\s*€$/u.exec(source);
    if (money) {
      const amount = Number((money[1] ? "-" : "") + money[2].replace(/\./g, "") + "." + (money[3] || "0"));
      const digits = money[3]?.length || 0;
      return new Intl.NumberFormat("en-US", {style:"currency", currency:"EUR", minimumFractionDigits:digits, maximumFractionDigits:digits}).format(amount);
    }
    const factor = /^(\d+),(\d+)$/u.exec(source);
    if (factor) return factor[1] + "." + factor[2];
    const date = /^(\d{1,2})\.\s*(\d{1,2}|[A-Za-zä]+)\.?\s*(\d{4})$/u.exec(source);
    if (date) {
      const month = /^\d+$/.test(date[2]) ? Number(date[2]) - 1 : months.indexOf(date[2]);
      const d = new Date(Date.UTC(Number(date[3]), month, Number(date[1])));
      if (month >= 0 && month <= 11 && d.getUTCMonth() === month && d.getUTCDate() === Number(date[1])) return dateFormatter.format(d);
    }
    return null;
  }

  function exact(source) {
    const dictionary = globalThis.SPRACHE_EN;
    if (dictionary && Object.hasOwn(dictionary, source)) return dictionary[source];
    const generic = globalThis.Pruefsprache?.format(source);
    if (typeof generic === "string") return generic;
    for (const patterns of [globalThis.SPRACHE_UI_MUSTER, globalThis.SPRACHE_FALL_MUSTER]) {
      if (!patterns) continue;
      for (const [pattern, replacement] of patterns) {
        if (pattern.test(source)) return source.replace(pattern, replacement);
      }
    }
    return displayValue(source);
  }
  function english(raw) {
    if (!raw || !/[A-Za-zÄÖÜäöüß§€\d]/u.test(raw)) return raw;
    const source = raw.trim().replace(/\s+/gu, " ");
    let result = exact(source);
    if (result === null && source.includes(" · ")) {
      // Captions such as “Kaufpreis verlangen · § 433 Abs. 2 BGB” are assembled
      // from independent fields. Keep the citation and translate the case title.
      const fields = source.split(" · ");
      const translated = fields.map(field => exact(field) ?? field);
      if (translated.some((value, i) => value !== fields[i])) result = translated.join(" · ");
    }
    if (result === null || result === source) return raw;
    return raw.match(/^\s*/u)[0] + result + raw.match(/\s*$/u)[0];
  }

  function applyText(node) {
    const el = node.parentElement;
    if (!el || el.closest(excluded + ",textarea,[contenteditable=true]")) return;
    if (el.matches("#outcome > h2 + p:not([class]),.rel-top > .rel-trail")) return;
    const previous = originals.get(node);
    // App code can reuse a text node to display a different case or status.
    const raw = previous && node.data === previous.output ? previous.source : node.data;
    const result = locale === "de" ? raw : english(raw);
    if (node.data !== result) {
      // Options without an explicit value derive it from their caption.
      if (el.tagName === "OPTION" && !el.hasAttribute("value")) el.value = el.value;
      node.data = result;
    }
    if (raw !== result) originals.set(node, {source: raw, output: result});
    else originals.delete(node);
    if (el.childNodes.length === 1 && el.matches(originalContent)) {
      const label = raw.trim().replace(/\s+/gu, " ");
      englishValues ||= new Set(Object.values(globalThis.SPRACHE_EN || {}));
      const german = locale === "en-US" && raw === result && !englishValues.has(label) &&
        /[a-zäöüß]{3}/u.test(label) && exact(label) === null && !el.closest("[data-en]");
      if (german) {
        el.dataset.spracheOriginal = "German original";
        el.lang = "de";
      } else if (el.hasAttribute("data-sprache-original")) {
        delete el.dataset.spracheOriginal;
        el.removeAttribute("lang");
      }
    }
  }

  function applyAttribute(el, name) {
    if (name === "label" && !el.matches("option,optgroup,track")) return;
    const value = el.getAttribute(name);
    if (value === null) return;
    let saved = attributes.get(el);
    const previous = saved?.get(name);
    const raw = previous && previous.output === value ? previous.source : value;
    const result = locale === "de" ? raw : english(raw);
    if (result !== value) el.setAttribute(name, result);
    if (result !== raw) {
      if (!saved) attributes.set(el, saved = new Map());
      saved.set(name, {source: raw, output: result});
    } else saved?.delete(name);
  }
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) return applyText(node);
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches(excluded)) return;
    for (const name of attrNames) if (node.hasAttribute(name)) applyAttribute(node, name);
    if (node.hasAttribute("data-de") && node.hasAttribute("data-en")) {
      const value = locale === "de" ? node.dataset.de : node.dataset.en;
      if (node.textContent !== value) node.textContent = value;
      return;
    }
    if (node.matches("textarea,[contenteditable=true]")) return;
    for (const child of node.childNodes) visit(child);
  }

  // The flag is embedded in the document so the selector also works offline.
  function usFlag() {
    const ns = "http://www.w3.org/2000/svg";
    const part = (tag, attrs, parent) => {
      const node = document.createElementNS(ns, tag);
      for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
      parent?.append(node);
      return node;
    };
    const flag = part("svg", {viewBox:"0 0 38 20", "aria-hidden":"true", focusable:"false"});
    part("rect", {width:38, height:20, fill:"#fff"}, flag);
    part("path", {d:Array.from({length:7}, (_, i) => "M0 " + ((2 * i + .5) * 20 / 13) + "h38").join(" "), stroke:"#b31942", "stroke-width":20/13}, flag);
    part("rect", {width:15.2, height:140/13, fill:"#244476"}, flag);
    const stars = Array.from({length:9}, (_, y) => Array.from({length: y % 2 ? 5 : 6}, (_, x) => {
      const cx = (x + (y % 2 ? 1 : .5)) * 15.2 / 6;
      return "M" + cx.toFixed(2) + " " + ((y + 1) * 14 / 13).toFixed(2) + "h.01";
    }).join(" ")).join(" ");
    part("path", {d:stars, stroke:"#fff", "stroke-width":.9, "stroke-linecap":"round"}, flag);
    return flag;
  }
  function makeSwitch() {
    const group = document.createElement("span");
    group.className = "sprachwahl";
    group.setAttribute("role", "group");
    group.setAttribute("data-sprache-skip", "");
    for (const lang of languages) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.lang = lang;
      button.lang = lang;
      const name = lang === "de" ? "Deutsch" : "English (US)";
      button.title = name;
      button.setAttribute("aria-label", name);
      if (lang === "en-US") button.append(usFlag());
      button.append(lang === "de" ? "DE" : "EN");
      button.onclick = () => set(lang);
      group.append(button);
    }
    paint(group);
    return group;
  }
  function paint(group) {
    group.setAttribute("aria-label", locale === "de" ? "Sprache" : "Language");
    group.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === locale)));
  }

  // Keep the real navigation links and their history targets when the phone rotates.
  function setupPhoneHeader(host) {
    const phone = matchMedia("(max-width: 710px), (pointer: coarse) and (max-width: 1024px) and (max-height: 520px)");
    const nav = host.querySelector("nav");
    if (nav && nav.children.length > 1) {
      const menu = document.createElement("details");
      menu.className = "telefon-menue";
      const summary = document.createElement("summary");
      summary.dataset.de = "Menü";
      summary.dataset.en = "Menu";
      summary.textContent = locale === "de" ? "Menü" : "Menu";
      menu.append(summary);
      const syncLayout = () => {
        if (phone.matches && !menu.isConnected) {
          nav.replaceWith(menu);
          menu.append(nav);
        } else if (!phone.matches && menu.isConnected) {
          menu.open = false;
          menu.replaceWith(nav);
        }
      };
      syncLayout();
      phone.addEventListener("change", syncLayout);
      nav.addEventListener("click", event => {
        if (event.target.closest("a")) menu.open = false;
      });
      document.addEventListener("click", event => {
        if (menu.open && !menu.contains(event.target)) menu.open = false;
      });
      menu.addEventListener("keydown", event => {
        if (event.key === "Escape" && menu.open) {
          menu.open = false;
          summary.focus();
        }
      });
      window.addEventListener("hashchange", () => { menu.open = false; });
    }
    if (typeof ResizeObserver !== "undefined") {
      const size = new ResizeObserver(() => {
        document.documentElement.style.setProperty("--telefon-kopfhoehe", host.offsetHeight + "px");
      });
      size.observe(host);
    }
  }
  function mount(host) {
    if (host.querySelector(":scope > .sprachwahl, :scope > .sprachplatz")) return;
    const group = makeSwitch();
    if (!host.matches(".masthead")) { host.prepend(group); return; }
    const slot = document.createElement("span");
    slot.className = "sprachplatz";
    slot.append(group);
    const brand = host.querySelector(".brand");
    if (brand) brand.after(slot);
    else host.append(slot);
    setupPhoneHeader(host);
    if (typeof IntersectionObserver !== "undefined") {
      const visibility = new IntersectionObserver(([entry]) => {
        slot.classList.toggle("sprachplatz-fest", !entry.isIntersecting && entry.boundingClientRect.bottom < 0);
      });
      visibility.observe(host);
    }
  }
  const hosts = ".masthead,.rd-actions,.wf-actions";
  function mountIn(node) {
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches(excluded)) return;
    if (node.matches(hosts)) mount(node);
    node.querySelectorAll(hosts).forEach(mount);
    if (locale === "de") {
      const paired = "[data-de][data-en]";
      if (node.matches(paired)) visit(node);
      node.querySelectorAll(paired).forEach(visit);
    }
  }

  // Always mutate the existing nodes in place. A change of language therefore
  // preserves focus, selection, the open branch of the workflow and dialog history.
  function refresh() {
    document.documentElement.lang = locale;
    if (document.body) visit(document.body);
    const title = document.querySelector("title");
    if (title) visit(title);
    document.querySelectorAll(".sprachwahl").forEach(paint);
  }
  function change(lang) {
    if (lang === locale) return;
    locale = lang;
    refresh();
    window.dispatchEvent(new CustomEvent("sprache:wechsel", {detail:lang}));
  }
  function sync(lang) {
    change(lang);
    for (const id of ["offline-detail", "offline-costs"]) {
      const frame = document.getElementById(id);
      try { frame?.contentWindow?.Sprache?.sync(lang); } catch {}
    }
  }
  function set(lang) {
    if (!languages.includes(lang)) return;
    if (embedded?.Sprache) { embedded.Sprache.set(lang); return; }
    try { localStorage.setItem(key, lang); } catch {}
    if (languages.includes(requested)) {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      try { history.replaceState(history.state, "", url); } catch {}
    }
    sync(lang);
  }
  function original(node, omit) {
    if (!node || (omit && node.matches?.(omit))) return "";
    if (node.nodeType === Node.TEXT_NODE) {
      const saved = originals.get(node);
      return saved?.output === node.data ? saved.source : node.data;
    }
    return [...node.childNodes].map(child => original(child, omit)).join("");
  }
  globalThis.Sprache = {
    get: () => locale, set, sync, refresh,
    text: text => locale === "en-US" ? english(text) : text,
    original,
    originalAttribute(el, name) {
      const current = el?.getAttribute(name);
      const saved = attributes.get(el)?.get(name);
      return saved && saved.output === current ? saved.source : current;
    },
  };
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) sync(languages.includes(event.newValue) ? event.newValue : "de");
  });

  mountIn(document.body);
  if (locale !== "de") refresh();
  const observer = new MutationObserver(records => {
    for (const record of records) {
      const target = record.target.nodeType === Node.ELEMENT_NODE ? record.target : record.target.parentElement;
      if (!target || target.closest(excluded)) continue;
      if (record.type === "attributes") {
        if (locale !== "de") applyAttribute(target, record.attributeName);
      } else if (record.type === "characterData") {
        if (locale !== "de") applyText(record.target);
      } else {
        for (const node of record.addedNodes) {
          if (!node.isConnected) continue;
          mountIn(node);
          if (locale !== "de") visit(node);
        }
      }
    }
  });
  const watch = root => observer.observe(root, {
    subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attrNames,
  });
  if (document.readyState === "loading") {
    // WebKit can queue mutations for every chunk of a large inline statute before
    // this observer gets to discard them. Only watch the interactive entry while parsing.
    const entry = document.getElementById("semantic-home");
    if (entry) watch(entry);
    document.addEventListener("DOMContentLoaded", () => {
      observer.disconnect();
      englishValues = null;
      mountIn(document.body);
      if (locale !== "de") refresh();
      watch(document.documentElement);
    }, {once: true});
  } else watch(document.documentElement);
})();
