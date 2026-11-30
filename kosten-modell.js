// Zivilprozess vor AG/LG, Berufung und Revision mit BGH-Anwalt. Geldrechnung in Cent.
// §§ 2, 13, 15a, 22, 49, 58, 60 RVG und §§ 34, 39, 71 GKG.
// Lokale Berechnung ohne Netzwerkzugriff. Historische Tabellen werden in kostentarife.js geladen.
(() => {
  "use strict";

  const root = typeof window === "undefined" ? globalThis : window;
  const currentTariff = {
    rvg: {
      base: 51.5,
      steps: [
        [2000, 500, 41.5],
        [10000, 1000, 59.5],
        [25000, 3000, 55],
        [50000, 5000, 86],
        [200000, 15000, 99.5],
        [500000, 30000, 140],
        [Infinity, 50000, 175],
      ],
    },
    gkg: {
      base: 40,
      steps: [
        [2000, 500, 21],
        [10000, 1000, 22.5],
        [25000, 3000, 30.5],
        [50000, 5000, 40.5],
        [200000, 15000, 140],
        [500000, 30000, 210],
        [Infinity, 50000, 210],
      ],
    },
    pkh: [
      [5000, 319],
      [6000, 330],
      [7000, 341],
      [8000, 352],
      [9000, 363],
      [10000, 374],
      [13000, 389],
      [16000, 404],
      [19000, 419],
      [22000, 434],
      [25000, 449],
      [30000, 488],
      [35000, 527],
      [40000, 566],
      [45000, 605],
      [50000, 644],
      [65000, 692],
      [80000, 739],
      [Infinity, 786],
    ],
  };
  const moneyLimit = 99999999.99;
  const valueLimit = 30000000;
  const stages = {
    pre: {
      label: "Außergerichtlich",
      agreement: 1.5,
      agreementVV: "1000 Nr. 1",
    },
    first: {
      label: "Erste Instanz",
      procedure: 1.3,
      procedureVV: "3100",
      hearing: 1.2,
      hearingVV: "3104",
      agreement: 1,
      agreementVV: "1003",
      courts: { none: [3, "1210"], early: [1, "1211"], settled: [1, "1211"] },
    },
    appeal: {
      label: "Berufung",
      procedure: 1.6,
      procedureVV: "3200",
      hearing: 1.2,
      hearingVV: "3202",
      agreement: 1.3,
      agreementVV: "1004",
      courts: { none: [4, "1220"], early: [1, "1221"], settled: [2, "1222"] },
    },
    revision: {
      label: "Revision",
      procedure: 2.3,
      procedureVV: "3208",
      hearing: 1.5,
      hearingVV: "3210",
      agreement: 1.3,
      agreementVV: "1004",
      courts: { none: [5, "1230"], early: [1, "1231"], settled: [3, "1232"] },
    },
  };

  function scaled(value, label, min, max) {
    const decimal =
      typeof value === "string"
        ? value.trim().replace(",", ".")
        : String(value);
    if (
      !/^\d+(?:\.\d{1,2})?$/.test(decimal) ||
      Number(decimal) < min ||
      Number(decimal) > max
    ) {
      throw new RangeError(
        label +
          " muss zwischen " +
          min +
          " und " +
          max +
          " liegen (höchstens zwei Nachkommastellen).",
      );
    }
    const [whole, fraction = ""] = decimal.split(".");
    return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  }
  function valueCents(value) {
    return scaled(value, "Der Gegenstandswert", 0.01, valueLimit);
  }
  function moneyCents(value) {
    return scaled(value, "Der Auslagenbetrag", 0, moneyLimit);
  }
  function euro(cents) {
    return cents / 100;
  }
  function roundProduct(cents, numerator, denominator) {
    return Number(
      (BigInt(cents) * BigInt(numerator) + BigInt(denominator / 2)) /
        BigInt(denominator),
    );
  }
  const ratio = (rate) => scaled(rate, "Der Gebührensatz", 0, 10);
  const taxRate = (rate) => scaled(rate, "Der Umsatzsteuersatz", 0, 100);

  function tariffFor(id) {
    const key = String(id);
    if (key === "2025") return currentTariff;
    if (["2021", "2013", "2004"].includes(key) && root.KostenTarife?.[key])
      return root.KostenTarife[key];
    throw new RangeError("Gebührentabelle " + key + " ist nicht verfügbar.");
  }
  function tableFee(kind, value, tariff) {
    const table = tariffFor(tariff);
    if (kind === "pkh") {
      const threshold = (table.pkhThreshold ?? 4000) * 100;
      if (value > threshold) {
        const entry = table.pkh.find(([ceiling]) => value <= ceiling * 100);
        if (!entry)
          throw new RangeError(
            "Der Wert ist in der PKH-Tabelle nicht enthalten.",
          );
        return Math.round(entry[1] * 100);
      }
      kind = "rvg";
    }
    if (kind !== "rvg" && kind !== "gkg")
      throw new RangeError("Unbekannte Gebührenart.");
    const { base, steps } = table[kind];
    let fee = Math.round(base * 100);
    let lower = (table[kind].baseLimit ?? 500) * 100;
    for (const [ceiling, increment, addition] of steps) {
      if (value <= lower) break;
      const distance = Math.min(value, ceiling * 100) - lower;
      fee +=
        Math.ceil(distance / (increment * 100)) * Math.round(addition * 100);
      lower = ceiling * 100;
    }
    return fee;
  }
  function baseFee(kind, value, tariff = "2025") {
    return euro(tableFee(kind, valueCents(value), String(tariff)));
  }
  function fee(base, hundredths, tariff) {
    const minimum = tariff === "2004" ? 1000 : 1500;
    return hundredths > 0
      ? Math.max(minimum, roundProduct(base, hundredths, 100))
      : 0;
  }
  function defaults() {
    const party = () => ({
      represented: true,
      clients: 1,
      vat: 19,
      deductible: false,
    });
    return {
      value: 5000,
      tariff: "2025",
      ownShare: 100,
      own: party(),
      other: { ...party(), independentLawyers: 1, groups: null },
      stages: Object.keys(stages).map((id) => ({
        id,
        enabled: id === "first",
        value: null,
        ownTariff: null,
        otherTariff: null,
        courtTariff: null,
        ownActive: true,
        otherActive: id !== "pre",
        ownExtra: 0,
        otherExtra: 0,
        courtExtra: 0,
        hearing: true,
        settlement: false,
        reducedCourt: "none",
        ownBusiness: 1.3,
        otherBusiness: 1.3,
        credit: true,
        creditValue: null,
        post: true,
        pkhOwn: false,
        pkhOther: false,
        ownProcedureRate: null,
        otherProcedureRate: null,
        ownHearingRate: null,
        otherHearingRate: null,
        ownVat: null,
        otherVat: null,
        ownPostAmount: null,
        otherPostAmount: null,
        ownSettlement: null,
        otherSettlement: null,
        courtRate: null,
        ownHourlyRate: null,
        otherHourlyRate: null,
        ownHours: 0,
        otherHours: 0,
        witnessCost: 0,
        expertCost: 0,
        ownCreditAgainstOpponent: false,
        otherCreditAgainstOpponent: false,
        ownEvidenceFee: false,
        otherEvidenceFee: false,
      })),
    };
  }

  function clientIncrease(count) {
    const n = Number(count);
    if (!Number.isSafeInteger(n) || n < 1)
      throw new RangeError(
        "Die Mandantenzahl muss eine positive ganze Zahl sein.",
      );
    return Math.min(200, (n - 1) * 30);
  }
  function line(label, cents, hint) {
    const row = { label, amount: euro(cents) };
    if (hint) row.hint = hint;
    return row;
  }
  function feeHint(rate, basis) {
    const factor = (rate / 100).toLocaleString("de-DE", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    });
    return (
      factor +
      " × " +
      euro(basis).toLocaleString("de-DE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) +
      " €"
    );
  }
  function noLawyer() {
    return { rows: [], net: 0, vat: 0, gross: 0, eligible: 0, pkhGross: null };
  }
  function calculateLawyer(
    stage,
    side,
    party,
    value,
    tariff,
    previous,
    isPkh = false,
  ) {
    if (!party.represented || !stage[side + "Active"]) return noLawyer();
    const definition = stages[stage.id];
    const outOfCourt = stage.id === "pre";
    const basis = tableFee(isPkh ? "pkh" : "rvg", value, tariff);
    const increase = clientIncrease(party.clients);
    const mainRate = outOfCourt
      ? scaled(
          stage[side + "Business"],
          "Die Geschäftsgebühr nach Nr. 2300 VV RVG",
          0.5,
          2.5,
        )
      : ratio(stage[side + "ProcedureRate"] ?? definition.procedure);
    const rows = [];
    let charges = 0;
    function addCharge(label, amount, rate) {
      rows.push(line(label, amount, feeHint(rate, basis)));
      charges += amount;
    }
    const mainFee = fee(basis, mainRate ? mainRate + increase : 0, tariff);
    let label = outOfCourt
      ? tariff === "2004"
        ? "Geschäftsgebühr · VV 2400 a. F. / 2300"
        : "Geschäftsgebühr · VV 2300"
      : "Verfahrensgebühr · VV " + definition.procedureVV;
    if (
      !outOfCourt &&
      stage[side + "ProcedureRate"] != null &&
      mainRate !== ratio(definition.procedure)
    ) {
      label = "Verfahrensgebühr · individueller Satz";
    }
    addCharge(
      label + (increase && mainRate ? " mit VV 1008" : ""),
      mainFee,
      mainRate ? mainRate + increase : 0,
    );
    if (!outOfCourt && stage.hearing) {
      const hearingRate = ratio(
        stage[side + "HearingRate"] ?? definition.hearing,
      );
      const hearingLabel =
        hearingRate === ratio(definition.hearing)
          ? "VV " + definition.hearingVV
          : "individueller Satz";
      addCharge(
        "Terminsgebühr · " + hearingLabel,
        fee(basis, hearingRate, tariff),
        hearingRate,
      );
    }
    if (stage[side + "Settlement"] ?? stage.settlement) {
      const agreementRate = ratio(definition.agreement);
      addCharge(
        "Einigungsgebühr · VV " + definition.agreementVV,
        fee(basis, agreementRate, tariff),
        agreementRate,
      );
    }

    if (!outOfCourt && stage[side + "EvidenceFee"]) {
      if (tariff === "2004")
        throw new RangeError(
          "Die Zusatzgebühr VV 1010 gibt es erst ab dem Tarif vom 1. August 2013.",
        );
      addCharge(
        "Besonders umfangreiche Beweisaufnahme · VV 1010",
        fee(basis, 30, tariff),
        30,
      );
    }

    // Nr. 7002 knüpft an die entstandenen Gebühren vor der Anrechnung an.
    const actualPost = stage[side + "PostAmount"];
    const postage =
      actualPost != null
        ? moneyCents(actualPost)
        : stage.post
          ? Math.min(2000, roundProduct(charges, 20, 100))
          : 0;
    const expenses = moneyCents(stage[side + "Extra"]);
    let credit = 0;
    // Der §-49-Vergleich weist die Tabellenvergütung vor der Verrechnung nach § 58 aus.
    if (!isPkh && stage.id === "first" && stage.credit && previous?.active) {
      const maximum = Math.min(value, previous.value);
      const common =
        stage.creditValue == null ? maximum : valueCents(stage.creditValue);
      if (common > maximum)
        throw new RangeError(
          "Der gemeinsame Gegenstandswert kann nicht höher als die Werte beider Angelegenheiten sein.",
        );
      const creditBasis = tableFee("rvg", common, previous.tariff);
      const businessRate =
        scaled(previous.rate, "Die Geschäftsgebühr", 0.5, 2.5) + increase;
      // Eine halbe Geschäftsgebühr ist selbst keine neue Mindestgebühr.
      credit = Math.min(
        mainFee,
        roundProduct(creditBasis, Math.min(150, businessRate), 200),
      );
      if (credit)
        rows.push(line("Anrechnung · Vorbem. 3 Abs. 4 VV RVG", -credit));
    }
    if (postage)
      rows.push(
        line(
          actualPost == null
            ? "Postpauschale · VV 7002"
            : "Tatsächliche Postentgelte · VV 7001",
          postage,
        ),
      );
    if (expenses) rows.push(line("Weitere Auslagen (netto)", expenses));
    // Eine wirksame Zeitvergütung ersetzt die Gebühren. Bei gerichtlicher Vertretung
    // setzen wir die gesetzlichen Gebühren als Untergrenze an (§ 49b Abs. 1 BRAO).
    // Ein eigens vereinbarter Auslagenersatz bleibt zusätzlich geschuldet.
    const statutoryNet = charges - credit + postage + expenses;
    let net = statutoryNet;
    const hourlyRate = stage[side + "HourlyRate"];
    if (!isPkh && hourlyRate != null) {
      const hours = scaled(stage[side + "Hours"], "Die Stundenzahl", 0, 100000);
      const hourly = scaled(hourlyRate, "Der Stundensatz", 0, 999999);
      const timeFee = roundProduct(hourly, hours, 100);
      const invoicedFee = outOfCourt
        ? timeFee
        : Math.max(timeFee, charges - credit);
      rows.length = 0;
      rows.push(line("Zeitvergütung laut Vereinbarung", timeFee));
      if (invoicedFee > timeFee)
        rows.push(
          line(
            "Ergänzung bis zur gesetzlichen Mindestvergütung",
            invoicedFee - timeFee,
          ),
        );
      if (postage)
        rows.push(line("Vereinbarter Auslagenersatz für Post", postage));
      if (expenses)
        rows.push(line("Weitere vereinbarte Auslagen (netto)", expenses));
      net = invoicedFee + postage + expenses;
    }
    const vatRate = taxRate(stage[side + "Vat"] ?? party.vat);
    const vat = roundProduct(net, vatRate, 10000);
    if (vat) rows.push(line("Umsatzsteuer · VV 7008", vat));
    // Nach § 15a Abs. 3 RVG ist die Anrechnung gegenüber Dritten nur unter den dortigen Voraussetzungen wirksam.
    const recoverableNet =
      statutoryNet + (stage[side + "CreditAgainstOpponent"] ? 0 : credit);
    const recoverableVat = party.deductible
      ? 0
      : roundProduct(recoverableNet, vatRate, 10000);
    return {
      rows,
      net: euro(net),
      vat: euro(vat),
      gross: euro(net + vat),
      eligible: outOfCourt ? 0 : euro(recoverableNet + recoverableVat),
      pkhGross: null,
    };
  }

  function calculateCourt(stage, value, tariff) {
    if (stage.id === "pre") return { rows: [], gross: 0 };
    const setting = stages[stage.id].courts[stage.reducedCourt];
    if (!setting)
      throw new RangeError(
        "Unbekannter Tatbestand für die Gerichtskostenermäßigung.",
      );
    const [rate, kv] = setting;
    const effectiveRate = ratio(stage.courtRate ?? rate);
    const statutory = fee(
      tableFee("gkg", value, tariff),
      effectiveRate,
      tariff,
    );
    const label =
      effectiveRate === ratio(rate)
        ? "Gerichtsgebühr · KV " + kv
        : "Gerichtsgebühr · individueller KV-Satz";
    const rows = [
      line(
        label,
        statutory,
        feeHint(effectiveRate, tableFee("gkg", value, tariff)),
      ),
    ];
    const extra = moneyCents(stage.courtExtra);
    if (extra) rows.push(line("Weitere Gerichtsauslagen", extra));
    const witnesses = moneyCents(stage.witnessCost);
    const experts = moneyCents(stage.expertCost);
    if (witnesses)
      rows.push(line("Zeugenentschädigung (Gerichtsauslage)", witnesses));
    if (experts)
      rows.push(line("Sachverständigenvergütung (Gerichtsauslage)", experts));
    return { rows, gross: euro(statutory + extra + witnesses + experts) };
  }

  function opposingMandates(party) {
    if (party.groups != null) {
      if (
        !Array.isArray(party.groups) ||
        !party.groups.length ||
        party.groups.length > 100
      ) {
        throw new RangeError(
          "Bitte zwischen einem und 100 getrennten gegnerischen Mandaten angeben.",
        );
      }
      return party.groups.map((group) => {
        if (!group || typeof group !== "object")
          throw new RangeError("Gegnerisches Mandat fehlt.");
        clientIncrease(group.clients);
        return {
          clients: Number(group.clients),
          count: 1,
          value: group.value == null ? null : valueCents(group.value),
          creditValue:
            group.creditValue == null ? null : valueCents(group.creditValue),
        };
      });
    }
    const count = Number(party.independentLawyers);
    if (!Number.isSafeInteger(count) || count < 1 || count > 100) {
      throw new RangeError(
        "Die Zahl getrennt beauftragter Gegneranwälte muss zwischen 1 und 100 liegen.",
      );
    }
    if (count > 1 && Number(party.clients) !== 1) {
      throw new RangeError(
        "Bei getrennt beauftragten Gegneranwälten mit mehreren Mandanten bitte die Mandatsgruppen angeben.",
      );
    }
    return [{ clients: party.clients, count }];
  }

  function sumMandates(records, groupMode) {
    if (!groupMode && records[0].count === 1) return records[0];
    const result = noLawyer();
    const cents = { net: 0, vat: 0, gross: 0, eligible: 0, pkhGross: 0 };
    records.forEach((record, index) => {
      for (const key of Object.keys(cents)) {
        cents[key] += Math.round((record[key] ?? 0) * 100) * record.count;
      }
      const prefix = groupMode
        ? "Gegneranwalt " + (index + 1) + " · "
        : record.count + " × ";
      for (const row of record.rows) {
        result.rows.push(
          line(
            prefix + row.label,
            Math.round(row.amount * 100) * record.count,
            row.hint,
          ),
        );
      }
    });
    for (const [key, total] of Object.entries(cents)) result[key] = euro(total);
    if (!records.some((record) => record.pkhGross != null))
      result.pkhGross = null;
    if (groupMode) result.groups = records;
    return result;
  }

  function calculate(input = defaults()) {
    const fallback = defaults();
    const value = valueCents(input.value ?? fallback.value);
    const tariff = String(input.tariff ?? fallback.tariff);
    tariffFor(tariff);
    const ownShare = scaled(
      input.ownShare ?? fallback.ownShare,
      "Die eigene Kostenquote",
      0,
      100,
    );
    const parties = {
      own: { ...fallback.own, ...input.own },
      other: { ...fallback.other, ...input.other },
    };
    const mandates = {
      own: [{ clients: parties.own.clients, count: 1 }],
      other: opposingMandates(parties.other),
    };
    const supplied = input.stages ?? fallback.stages;
    if (
      !Array.isArray(supplied) ||
      supplied.some((s) => !s || !Object.hasOwn(stages, s.id)) ||
      new Set(supplied.map((s) => s.id)).size !== supplied.length
    ) {
      throw new RangeError(
        "Die Verfahrensabschnitte müssen eindeutig bezeichnet sein.",
      );
    }
    const active = fallback.stages
      .map((s) => ({
        ...s,
        enabled: false,
        ...supplied.find((item) => item.id === s.id),
      }))
      .filter((s) => s.enabled);
    const previous = {};
    const summary = {
      own: 0,
      other: 0,
      court: 0,
      eligible: 0,
      extrajudicial: 0,
      pkhOwn: 0,
      pkhOther: 0,
    };
    const economic = { own: 0, other: 0 },
      eligible = { own: 0, other: 0 };
    const results = [];
    for (const stage of active) {
      const amount = stage.value == null ? value : valueCents(stage.value);
      const court = calculateCourt(
        stage,
        amount,
        String(stage.courtTariff ?? tariff),
      );
      summary.court += Math.round(court.gross * 100);
      const result = {
        id: stage.id,
        label: stages[stage.id].label,
        value: euro(amount),
        court,
      };
      for (const side of ["own", "other"]) {
        const version = String(stage[side + "Tariff"] ?? tariff);
        const party = parties[side];
        const pkhKey = side === "own" ? "pkhOwn" : "pkhOther";
        const groupMode = side === "other" && party.groups != null;
        const records = mandates[side].map((mandate, index) => {
          const groupAmount = Math.min(amount, mandate.value ?? amount);
          const groupParty = { ...party, clients: mandate.clients };
          const key = side + index;
          let groupStage = stage;
          if (
            groupMode &&
            stage.id === "first" &&
            stage.credit &&
            previous[key]?.active
          ) {
            const globalLimit = Math.min(amount, previous[key].stageValue);
            const common =
              stage.creditValue == null
                ? globalLimit
                : valueCents(stage.creditValue);
            if (common > globalLimit)
              throw new RangeError(
                "Der Anrechnungswert übersteigt den Wert der beteiligten Angelegenheiten.",
              );
            const shared =
              mandate.creditValue ??
              Math.min(common, groupAmount, previous[key].value);
            if (shared > common)
              throw new RangeError(
                "Der gemeinsame Wert eines Mandats übersteigt den Anrechnungswert der Instanz.",
              );
            groupStage = { ...stage, creditValue: euro(shared) };
          }
          const lawyer = calculateLawyer(
            groupStage,
            side,
            groupParty,
            groupAmount,
            version,
            previous[key],
          );
          if (
            stage.id !== "pre" &&
            stage[pkhKey] &&
            stage[side + "Active"] &&
            party.represented
          ) {
            lawyer.pkhGross = calculateLawyer(
              stage,
              side,
              groupParty,
              groupAmount,
              version,
              null,
              true,
            ).gross;
          }
          if (stage.id === "pre") {
            previous[key] = {
              active:
                party.represented &&
                stage[side + "Active"] &&
                stage[side + "HourlyRate"] == null,
              tariff: version,
              value: groupAmount,
              stageValue: amount,
              rate: stage[side + "Business"],
            };
          }
          return {
            ...lawyer,
            clients: mandate.clients,
            value: euro(groupAmount),
            count: mandate.count,
          };
        });
        const lawyer = sumMandates(records, groupMode);
        result[side] = lawyer;
        summary[pkhKey] += Math.round((lawyer.pkhGross || 0) * 100);
        const gross = Math.round(lawyer.gross * 100);
        summary[side] += gross;
        economic[side] += Math.round(
          (party.deductible ? lawyer.net : lawyer.gross) * 100,
        );
        eligible[side] += Math.round(lawyer.eligible * 100);
        if (stage.id === "pre") summary.extrajudicial += gross;
      }
      results.push(result);
    }
    summary.total = summary.own + summary.other + summary.court;
    summary.eligible = eligible.own + eligible.other + summary.court;
    // Bei voller Vorauslage der Gerichtskosten durch die eigene Seite verrechnen wir die
    // erstattungsfähigen Gegenansprüche. Der zweite Anteil erhält den Rundungsrest.
    const shareOfPool = roundProduct(summary.eligible, ownShare, 10000);
    const balance = eligible.own + summary.court - shareOfPool;
    summary.ownBurden = economic.own + summary.court - balance;
    summary.otherBurden = economic.other + balance;
    summary.ownRefund = Math.max(0, balance);
    summary.ownOwes = Math.max(0, -balance);
    return {
      stages: results,
      totals: Object.fromEntries(
        Object.entries(summary).map(([key, cents]) => [key, euro(cents)]),
      ),
    };
  }

  root.KostenModell = Object.freeze({ baseFee, defaults, calculate });
})();
