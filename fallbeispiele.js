// Worked examples have independent, fixed facts. Radios switch the example
// shown; they never dispatch an answer to the user's assessment.
(() => {
  "use strict";
  const examples = window.NORMALFALL_BEISPIELE;
  // The full decision tree uses the same captions as the example catalog.
  const dictionary = globalThis.SPRACHE_EN ||= {};
  for (const {label, question} of examples) {
    dictionary[label[0]] = label[1];
    dictionary[question[0]] = question[1];
  }
  const escape = value => String(value).replace(/[&<>"']/g, ch =>
    ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[ch]);
  const words = ([de, en]) =>
    '<span data-de="' + escape(de) + '" data-en="' + escape(en) + '">' + escape(de) + '</span>';
  const list = () => examples.map(item => ({
    law: item.law, id: item.id, title: item.title, area: item.intake.area,
    labelDe: item.label[0], labelEn: item.label[1],
    questionDe: item.question[0], questionEn: item.question[1],
  }));
  function modelAnswers(item, changed) {
    const answers = Object.fromEntries(item.facts.map(fact => [fact.key, fact.value]));
    return changed ? Object.assign(answers, item.change.answers) : answers;
  }
  let sequence = 0;
  function render(law, id, schema) {
    const item = examples.find(ex => ex.law === law && ex.id === id && ex.title === schema?.title);
    if (!item) return "";
    const status = changed => window.KlickModell.groupStatus(schema.checks, "p", modelAnswers(item, changed));
    const base = status(false), alternate = status(true);
    // If the statutory model changes, do not show a stale worked conclusion.
    if (base !== "yes" || alternate !== "no") return "";
    const group = "beispiel-fassung-" + (++sequence);
    function result(value, text) {
      return '<div class="beispiel-ergebnis" data-status="' + value + '"><span class="beispiel-symbol" aria-hidden="true">' +
        (value === "yes" ? "✓" : "×") + '</span><div><h4>' + words(["Ergebnis", "Result"]) + '</h4><p>' + words(text) + '</p></div></div>';
    }
    function factName(fact) {
      return words([fact.displayDe || fact.label, fact.labelEn]);
    }
    const rows = item.facts.map(fact =>
      '<li data-beispiel-key="' + escape(fact.key) + '"><strong>' + factName(fact) + '</strong><span>' +
      words([fact.de, fact.en]) + '</span></li>').join("");
    const changed = item.facts.filter(fact => Object.hasOwn(item.change.answers, fact.key));
    return '<details class="fallbeispiel"><summary>' + words(["Beispiel durchgehen", "Walk through an example"]) +
      '</summary><article class="beispiel-inhalt"><p class="beispiel-basis">' + escape(item.basis) +
      '</p><h3>' + words(item.label) + '</h3><p>' + words(item.story) + '</p><p class="beispiel-frage"><strong>' +
      words(item.question) + '</strong></p><details class="beispiel-loesung"><summary>' + words(["Lösung anzeigen", "Show the solution"]) +
      '</summary><fieldset class="beispiel-fassungen"><legend class="beispiel-sr">' + words(["Fassung des Beispiels", "Version of the example"]) +
      '</legend><label><input type="radio" name="' + group + '" value="normal" checked> ' + words(["Normalfall", "Typical case"]) +
      '</label><label class="beispiel-abwandlung"><input type="radio" name="' + group + '" value="anders"> ' +
      words(["Abwandlung", "Changed fact"]) + '</label></fieldset><div class="beispiel-normal"><h4>' +
      words(["Welche Angabe erfüllt welches Merkmal?", "Which facts establish each element?"]) + '</h4><ol class="beispiel-fakten">' +
      rows + '</ol>' + result(base, item.result) + '</div><div class="beispiel-anders"><h4>' + words(item.change.question) +
      '</h4><ul class="beispiel-wechsel">' + changed.map(fact => '<li>' + words(["Geändertes Merkmal", "Changed element"]) +
        ' · <strong>' + factName(fact) + '</strong></li>').join("") + '</ul>' +
      result(alternate, item.change.result) + '</div></details></article></details>';
  }
  window.Fallbeispiele = {list, render};
})();
