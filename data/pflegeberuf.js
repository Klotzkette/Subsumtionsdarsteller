// Berufsrecht und Aufenthaltsrecht haben eigenständige Voraussetzungen.
(() => {
  "use strict";
  const book = ((window.KLICK_PFADE ||= {}).PflBG ||= {});
  const fact = (label, question, ref) => ({
    label,
    question,
    ...(ref ? { ref } : {}),
  });
  const any = (label, ...nodes) => ({ label, any: nodes });
  const all = (label, ...nodes) => ({ label, all: nodes });
  function add(id, title, obersatz, conclusion, ...checks) {
    (book[id] ||= []).push({ title, obersatz, conclusion, checks });
  }

  add(
    "2",
    "Erlaubnis für die Berufsbezeichnung",
    "Die zuständige Behörde könnte der Person auf Antrag die Erlaubnis zum Führen der Berufsbezeichnung nach §§ 1, 2 PflBG erteilen müssen.",
    "Die Voraussetzungen für die beantragte Berufserlaubnis sind nach den Angaben erfüllt. Bei aufenthaltsrechtlichem Prüfbedarf ist die Beschäftigungserlaubnis gesondert zu beurteilen.",
    fact(
      "Berufsbezeichnung und Antrag",
      "Hat die Person die Erlaubnis als Pflegefachfrau oder Pflegefachmann für eine dauerhafte Berufsausübung beantragt?",
      "1",
    ),
    any(
      "Fachliche Qualifikation",
      fact(
        "Inländischer Abschluss",
        "Hat die Person die vorgeschriebene berufliche oder hochschulische Ausbildung und die staatliche Abschlussprüfung bestanden?",
      ),
      fact(
        "Anerkannter Drittstaatsabschluss",
        "Ist der nach § 40 PflBG erforderliche Ausbildungs- oder Kenntnisstand festgestellt?",
        "40",
      ),
      fact(
        "Europäische oder gleichgestellte Qualifikation",
        "Ist § 2 Nr. 1 aufgrund eines anerkannten europäischen, gleichgestellten oder unter die erworbenen Rechte fallenden Nachweises erfüllt?",
        "41",
      ),
    ),
    fact(
      "Zuverlässigkeit",
      "Hat die Prüfung ergeben, dass kein Verhalten vorliegt, aus dem sich die Unzuverlässigkeit zur Berufsausübung ergibt?",
    ),
    fact(
      "Gesundheitliche Eignung",
      "Ist die Person gesundheitlich zur Berufsausübung geeignet?",
    ),
    fact(
      "Berufssprache",
      "Verfügt sie über die für die konkrete Berufsausübung erforderlichen deutschen Sprachkenntnisse?",
    ),
  );

  add(
    "40",
    "Pflegeabschluss aus einem Drittstaat anerkennen",
    "Eine abgeschlossene ausländische Pflegeausbildung könnte die fachliche Voraussetzung des § 2 Nr. 1 PflBG erfüllen.",
    "Der fachliche Ausbildungs- oder Kenntnisstand ist nach der gewählten Alternative nachgewiesen. Ein gesonderter Feststellungsbescheid ist auf Antrag möglich (§ 43 PflBG). Für die Berufserlaubnis sind zusätzlich § 2 Nr. 2 bis 4 zu prüfen.",
    fact(
      "Ausbildungsort und Abschluss",
      "Liegt eine abgeschlossene Ausbildung außerhalb Deutschlands, der EU, des übrigen EWR und der Schweiz vor?",
    ),
    fact(
      "Anwendbares Anerkennungsverfahren",
      "Ist für diesen Nachweis § 40 maßgeblich, nachdem eine frühere europäische Anerkennung und eine unionsrechtliche Gleichstellung geprüft wurden?",
      "41",
    ),
    any(
      "Gleichwertiger Ausbildungs- oder Kenntnisstand",
      all(
        "Vergleich der Ausbildung",
        fact(
          "Ausbildung verglichen",
          "Hat die Behörde Inhalte, praktische Ausbildung und die reglementierten Tätigkeiten des Referenzberufs verglichen?",
        ),
        any(
          "Ergebnis des Vergleichs",
          fact(
            "Keine wesentlichen Unterschiede",
            "Hat der Vergleich keine wesentlichen Unterschiede im Sinne von § 40 Abs. 2 ergeben?",
          ),
          fact(
            "Unterschiede ausgeglichen",
            "Sind alle wesentlichen Unterschiede durch rechtmäßige Berufspraxis oder durch formell anerkanntes lebenslanges Lernen ausgeglichen?",
          ),
        ),
      ),
      all(
        "Gleichwertiger Kenntnisstand nachgewiesen",
        any(
          "Grund für den Kenntnisnachweis",
          fact(
            "Verbleibende Unterschiede",
            "Wurden wesentliche Unterschiede festgestellt, die auch nach Einbeziehung von Berufspraxis und anerkanntem Lernen verbleiben?",
          ),
          fact(
            "Nachweise unverschuldet nicht verfügbar",
            "Fehlen Unterlagen aus Gründen außerhalb der Person und wäre die Feststellung der Gleichwertigkeit deshalb nur mit unangemessenem Aufwand möglich?",
          ),
          fact(
            "Endgültiger Verzicht",
            "Hat die aufgeklärte Person endgültig auf die Prüfung der Gleichwertigkeit verzichtet (§ 40 Abs. 3a)?",
          ),
        ),
        any(
          "Erfolgreicher Ausgleich",
          fact(
            "Kenntnisprüfung",
            "Ist die Kenntnisprüfung zum Inhalt der staatlichen Abschlussprüfung bestanden?",
          ),
          fact(
            "Anpassungslehrgang",
            "Ist ein höchstens dreijähriger Anpassungslehrgang mit bestandener Abschlussprüfung nachgewiesen?",
          ),
        ),
      ),
    ),
  );

  add(
    "41",
    "Pflegeabschluss aus EU, EWR oder Schweiz anerkennen",
    "Der für den Pflegeberuf erforderliche Ausbildungsstand könnte durch eine europäische oder gleichgestellte Berufsqualifikation nachgewiesen sein.",
    "Die fachliche Voraussetzung des § 2 Nr. 1 ist auf dem gewählten Weg erfüllt. Für den vollständigen Erlaubnisantrag verbleiben die persönlichen Voraussetzungen nach § 2 Nr. 2 bis 4.",
    fact(
      "Referenzberuf bestimmt",
      "Steht fest, für welchen Pflegeberuf nach § 1 oder § 58 Abs. 1 oder 2 die Erlaubnis beantragt wird?",
      "1",
    ),
    any(
      "Maßgeblicher Anerkennungsweg",
      all(
        "Sektorale Anerkennung der allgemeinen Pflege",
        fact(
          "Passender Nachweis",
          "Belegen Ausbildungsnachweis oder Europäischer Berufsausweis die unionsrechtlichen Mindestanforderungen für die allgemeine Pflege?",
        ),
        fact(
          "Bezeichnung und Stichtag",
          "Ist der Nachweis nach Bezeichnung, Stichtag und etwaiger Konformitätsbescheinigung nach § 41 Abs. 1 erfasst, einschließlich der dortigen Ausnahme für bulgarische Feldscher-Nachweise?",
        ),
      ),
      fact(
        "Besonderer Nachweis nach § 42",
        "Sind die konkret einschlägigen Voraussetzungen für die Anerkennung erworbener Rechte oder besonderer Ausbildungsnachweise vollständig erfüllt?",
        "42",
      ),
      all(
        "Einzelfallvergleich oder Ausgleich",
        fact(
          "Nachweis im allgemeinen System",
          "Fällt der Ausbildungsnachweis unter § 41 Abs. 2 oder Abs. 5, etwa weil ein Drittstaatsdiplom in einem anderen EU-/EWR-Staat oder der Schweiz anerkannt wurde?",
        ),
        any(
          "Nachgewiesene Eignung",
          fact(
            "Gleichwertiger Ausbildungsstand",
            "Verbleiben beim Vergleich nach § 40 Abs. 2 auch unter Einbeziehung von Berufserfahrung keine wesentlichen Unterschiede?",
            "40",
          ),
          fact(
            "Ausgleichsmaßnahme",
            "Ist der erforderliche Anpassungslehrgang oder die Eignungsprüfung erfolgreich abgeschlossen, in den Fällen des § 41 Abs. 3 die vorgeschriebene Eignungsprüfung?",
          ),
        ),
      ),
    ),
  );

  add(
    "43",
    "Gesonderten Feststellungsbescheid beantragen",
    "Die antragstellende Person könnte die gesonderte Feststellung ihrer Berufsqualifikation verlangen.",
    "Über die Feststellung der Berufsqualifikation ist ein gesonderter Bescheid zu erteilen. Ob die Gleichwertigkeit bestätigt werden kann, folgt aus der fachlichen Prüfung.",
    fact(
      "Ausländischer Abschluss",
      "Wird die Voraussetzung des § 2 Nr. 1 auf eine außerhalb Deutschlands abgeschlossene Ausbildung gestützt?",
      "2",
    ),
    fact(
      "Gesonderter Antrag",
      "Hat die Person einen eigenen Bescheid über die Feststellung ihrer Berufsqualifikation beantragt?",
    ),
  );
})();
