// Historische Wertgebühren in Euro. Untere Grundstufe ab 2013 bis 500 Euro, zuvor bis 300 Euro.
// Stufen je angefangenen Mehrbetrag [einschließliche Obergrenze, Schrittweite, Zuschlag].
// § 49 RVG greift über 4.000 Euro, vor August 2013 über 3.000 Euro. Bis dahin gilt § 13 RVG.
window.KostenTarife = {
  "2004": {
    // KostRMoG vom 05.05.2004, BGBl. I S. 718, Art. 1 und 3. In Kraft ab 01.07.2004.
    // https://www.bundesgerichtshof.de/SharedDocs/Downloads/DE/Bibliothek/Gesetzesmaterialien/17_wp/KostRMoG/bgbl104718.pdf?__blob=publicationFile
    // Vorbem. 3 Abs. 4 VV: hälftige Anrechnung bis Satz 0,75 bei identischem Gegenstand.
    // Geschäftsgebühr bis 30.06.2006 Nr. 2400, ab 01.07.2006 Nr. 2300 VV RVG.
    // § 15a RVG ab 05.08.2009, Anrechnung im Innenverhältnis bereits in der Ursprungsfassung.
    // USt richtet sich separat nach dem Zeitpunkt der Leistungsausführung, bis Ende 2006 16 %.
    rvg: {
      base: 25,
      baseLimit: 300,
      steps: [
        [1500, 300, 20],
        [5000, 500, 28],
        [10000, 1000, 37],
        [25000, 3000, 40],
        [50000, 5000, 72],
        [200000, 15000, 77],
        [500000, 30000, 118],
        [Infinity, 50000, 150]
      ]
    },
    gkg: {
      base: 25,
      baseLimit: 300,
      steps: [
        [1500, 300, 10],
        [5000, 500, 8],
        [10000, 1000, 15],
        [25000, 3000, 23],
        [50000, 5000, 29],
        [200000, 15000, 100],
        [500000, 30000, 150],
        [Infinity, 50000, 150]
      ]
    },
    pkhThreshold: 3000,
    pkh: [
      [3500, 195], [4000, 204], [4500, 212], [5000, 219],
      [6000, 225], [7000, 230], [8000, 234], [9000, 238],
      [10000, 242], [13000, 246], [16000, 257], [19000, 272],
      [22000, 293], [25000, 318], [30000, 354], [Infinity, 391]
    ]
  },
  "2013": {
    // 2. KostRMoG vom 23.07.2013, BGBl. I S. 2586, Art. 3 und 8.
    // https://www.bgbl.de/xaver/bgbl/start.xav?start=//*%5B@attr_id=%27bgbl113s2586.pdf%27%5D
    rvg: {
      base: 45,
      steps: [
        [2000, 500, 35],
        [10000, 1000, 51],
        [25000, 3000, 46],
        [50000, 5000, 75],
        [200000, 15000, 85],
        [500000, 30000, 120],
        [Infinity, 50000, 150]
      ]
    },
    gkg: {
      base: 35,
      steps: [
        [2000, 500, 18],
        [10000, 1000, 19],
        [25000, 3000, 26],
        [50000, 5000, 35],
        [200000, 15000, 120],
        [500000, 30000, 179],
        [Infinity, 50000, 180]
      ]
    },
    pkh: [
      [5000, 257], [6000, 267], [7000, 277], [8000, 287],
      [9000, 297], [10000, 307], [13000, 321], [16000, 335],
      [19000, 349], [22000, 363], [25000, 377], [30000, 412],
      [Infinity, 447]
    ]
  },
  "2021": {
    // KostRÄG 2021 vom 21.12.2020, BGBl. I S. 3229, Art. 1 und 7.
    // https://www.bgbl.de/xaver/bgbl/start.xav?start=//*%5B@attr_id=%27bgbl120s3229.pdf%27%5D
    rvg: {
      base: 49,
      steps: [
        [2000, 500, 39],
        [10000, 1000, 56],
        [25000, 3000, 52],
        [50000, 5000, 81],
        [200000, 15000, 94],
        [500000, 30000, 132],
        [Infinity, 50000, 165]
      ]
    },
    gkg: {
      base: 38,
      steps: [
        [2000, 500, 20],
        [10000, 1000, 21],
        [25000, 3000, 29],
        [50000, 5000, 38],
        [200000, 15000, 132],
        [500000, 30000, 198],
        [Infinity, 50000, 198]
      ]
    },
    pkh: [
      [5000, 284], [6000, 295], [7000, 306], [8000, 317],
      [9000, 328], [10000, 339], [13000, 354], [16000, 369],
      [19000, 384], [22000, 399], [25000, 414], [30000, 453],
      [35000, 492], [40000, 531], [45000, 570], [50000, 609],
      [Infinity, 659]
    ]
  }
};
