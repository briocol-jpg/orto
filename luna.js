// =============================================================================
// La luna nell'orto: la luna dei contadini (crescente / calante) e quella dei
// biodinamici (ascendente / discendente e giorni radice, foglia, fiore, frutto,
// come nel calendario di Maria Thun). Tutto calcolato qui, senza internet.
//
// Astronomia: posizione della luna con i termini principali di Meeus,
// «Astronomical Algorithms», cap. 47 (errore di qualche centesimo di grado,
// cioè pochi minuti sugli orari); sole con la formula breve del cap. 25.
// Orari nell'ora del telefono.
//
// Costellazioni: quelle vere del cielo (non i segni dell'oroscopo), con i confini
// del metodo Thun, che sono suoi e diversi da quelli ufficiali (per esempio il
// Sagittario comincia solo dopo l'Ofiuco). Confini verificati nel 2026 sugli
// orari di un calendario Thun stampato: i cambi di giorno coincidono entro
// l'ora circa.
//
// Le date di semina dell'app restano quelle del clima: la luna aiuta a scegliere
// il giorno dentro la finestra. S.impostazioni.luna = "tutte" | "contadini" | "bio" | "no".
// =============================================================================

const RAD = Math.PI / 180;
const norm360 = (x) => ((x % 360) + 360) % 360;
const norm180 = (x) => { const y = norm360(x); return y > 180 ? y - 360 : y; };

// [D, M, M', F, longitudine (1e-6 °), distanza (m)]
const LUNA_LR = [
  [0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755], [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0],
  [0, 0, 1, -2, 10980, 79661], [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210],
  [4, 0, -2, 0, 8548, -21636], [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824],
  [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675], [2, -1, 1, 0, 4036, -12831],
  [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403],
  [0, 1, -2, 0, -2689, -7003], [2, 0, -1, 2, -2602, 0], [2, -1, -2, 0, 2390, 10056],
  [1, 0, 1, 0, -2348, 6322], [2, -2, 0, 0, 2236, -9884], [0, 1, 2, 0, -2120, 5751], [0, 2, 0, 0, -2069, 0],
];
// [D, M, M', F, latitudine (1e-6 °)]
const LUNA_B = [
  [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237],
  [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198],
  [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324],
  [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463], [2, -1, 0, 1, 2211],
  [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
  [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475],
  [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335],
];

// Posizione della luna e del sole all'istante t (millisecondi).
function lunaPosizione(t) {
  const T = (t / 86400000 + 2440587.5 - 2451545) / 36525;
  const Lp = 218.3164477 + 481267.88123421 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const F = 93.2720950 + 483202.0175233 * T;
  const E = 1 - 0.002516 * T;
  const A1 = 119.75 + 131.849 * T, A2 = 53.09 + 479264.29 * T, A3 = 313.45 + 481266.484 * T;
  let sl = 0, sr = 0, sb = 0;
  for (const [d, m, mp, f, l, r] of LUNA_LR) {
    const arg = (d * D + m * M + mp * Mp + f * F) * RAD;
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sl += l * e * Math.sin(arg);
    sr += r * e * Math.cos(arg);
  }
  for (const [d, m, mp, f, b] of LUNA_B) {
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sb += b * e * Math.sin((d * D + m * M + mp * Mp + f * F) * RAD);
  }
  sl += 3958 * Math.sin(A1 * RAD) + 1962 * Math.sin((Lp - F) * RAD) + 318 * Math.sin(A2 * RAD);
  sb += -2235 * Math.sin(Lp * RAD) + 382 * Math.sin(A3 * RAD) + 175 * Math.sin((A1 - F) * RAD)
    + 175 * Math.sin((A1 + F) * RAD) + 127 * Math.sin((Lp - Mp) * RAD) - 115 * Math.sin((Lp + Mp) * RAD);
  const lon = norm360(Lp + sl / 1e6), lat = sb / 1e6, dist = 385000.56 + sr / 1000;
  // Sole
  const Ms = (357.52911 + 35999.05029 * T) * RAD;
  const sole = norm360(280.46646 + 36000.76983 * T + (1.914602 - 0.004817 * T) * Math.sin(Ms)
    + 0.019993 * Math.sin(2 * Ms) + 0.000289 * Math.sin(3 * Ms) - 0.00569);
  const eps = (23.439291 - 0.0130042 * T) * RAD;
  const dec = Math.asin(Math.sin(lat * RAD) * Math.cos(eps) + Math.cos(lat * RAD) * Math.sin(eps) * Math.sin(lon * RAD)) / RAD;
  return {
    lon, lat, dist, dec,
    elong: norm360(lon - sole),               // 0 = luna nuova, 180 = piena
    siderea: norm360(lon - 1.39697 * T),      // longitudine riferita alle stelle (equinozio 2000)
  };
}

// Costellazioni dello zodiaco sull'eclittica (inizio in gradi, equinozio 2000, confini Thun) e tipo di giorno.
const COSTELLAZIONI = [
  { da: 30.0, nome: "Ariete", tipo: "frutto" }, { da: 54.0, nome: "Toro", tipo: "radice" },
  { da: 89.9, nome: "Gemelli", tipo: "fiore" }, { da: 117.9, nome: "Cancro", tipo: "foglia" },
  { da: 138.8, nome: "Leone", tipo: "frutto" }, { da: 173.9, nome: "Vergine", tipo: "radice" },
  { da: 219.9, nome: "Bilancia", tipo: "fiore" }, { da: 237.9, nome: "Scorpione", tipo: "foglia" },
  { da: 269.0, nome: "Sagittario", tipo: "frutto" }, { da: 298.7, nome: "Capricorno", tipo: "radice" },
  { da: 326.9, nome: "Acquario", tipo: "fiore" }, { da: 351.9, nome: "Pesci", tipo: "foglia" },
];
const TIPI_GIORNO = {
  radice: { ico: "🥕", nome: "radice", esempi: "carote, cipolle, aglio, patate, ravanelli" },
  foglia: { ico: "🥬", nome: "foglia", esempi: "insalate, spinaci, cavoli, bietole, porri, erbe aromatiche" },
  fiore: { ico: "🌸", nome: "fiore", esempi: "cavolfiore, broccolo, carciofo, fiori, lavanda" },
  frutto: { ico: "🍅", nome: "frutto", esempi: "pomodori, zucchine, fagioli, piselli, peperoni, fragole" },
};
function costellazione(siderea) {
  let c = COSTELLAZIONI[COSTELLAZIONI.length - 1];
  for (const x of COSTELLAZIONI) if (siderea >= x.da) c = x;
  return c;
}

// La parte della pianta che si raccoglie (per i giorni Thun e per la tradizione).
const ORGANO = {
  patata: "radice", carota: "radice", cipolla: "radice", aglio: "radice", ravanello: "radice", rafano: "radice",
  barbabietola: "radice", rapa: "radice", sedanorapa: "radice", topinambur: "radice", batata: "radice", zenzero: "radice", cappero: "fiore",
  cavolfiore: "fiore", carciofo: "fiore", lavanda: "fiore",
  lattuga: "foglia", lattughino: "foglia", radicchio: "foglia", spinacio: "foglia", bietola: "foglia", rucola: "foglia",
  prezzemolo: "foglia", finocchio: "foglia", sedano: "foglia", porro: "foglia", verza: "foglia", cavolonero: "foglia",
  valerianella: "foglia", cicoria: "foglia", asparago: "foglia", basilico: "foglia", rosmarino: "foglia", salvia: "foglia",
  menta: "foglia", timo: "foglia", origano: "foglia", maggiorana: "foglia", melissa: "foglia", erbacipollina: "foglia",
  aneto: "foglia", coriandolo: "foglia", dragoncello: "foglia", alloro: "foglia", canapa: "foglia",
};
function organo(o) {
  if (o.frutta) return "frutto";
  return ORGANO[o.id] || (["liliacee"].includes(o.fam) ? "radice"
    : ["solanacee", "cucurbitacee", "leguminose", "rosacee", "rutacee", "graminacee"].includes(o.fam) ? "frutto" : "foglia");
}

// --- Ricerca degli istanti in cui qualcosa cambia ----------------------------
// f(t) cambia segno tra a e b: cerco l'istante con la bisezione (al secondo).
function lunaBisezione(f, a, b) {
  let fa = f(a);
  for (let k = 0; k < 13; k++) {
    const m = (a + b) / 2, fm = f(m);
    if ((fm >= 0) === (fa >= 0)) { a = m; fa = fm; } else b = m;
  }
  return new Date((a + b) / 2);
}

// Un giorno di luna (il giorno di d, ora locale): calcolato una volta e tenuto da parte.
const cacheLuna = new Map();
function lunaGiorno(d) {
  const k = aISO(d);
  if (cacheLuna.has(k)) return cacheLuna.get(k);
  const ore = [];
  for (let h = 0; h <= 24; h++) ore.push(new Date(d.getFullYear(), d.getMonth(), d.getDate(), h).getTime());
  const p = ore.map(lunaPosizione);
  const mezzogiorno = p[12];
  const ora30 = 30 * 60000;
  const derivDec = (t) => lunaPosizione(t + ora30).dec - lunaPosizione(t - ora30).dec;
  const derivDist = (t) => lunaPosizione(t + ora30).dist - lunaPosizione(t - ora30).dist;
  const g = { data: d, fasi: [], inversioni: [], sfavorevoli: [], tratti: [] };

  // Fase (contadini)
  g.elong = mezzogiorno.elong;
  g.crescente = g.elong < 180;
  g.illuminata = Math.round((1 - Math.cos(g.elong * RAD)) / 2 * 100);
  g.emoji = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"][Math.floor(norm360(g.elong + 22.5) / 45) % 8];
  // Ascendente / discendente (biodinamica): la luna passa ogni giorno più alta o più bassa.
  const d12 = derivDec(ore[12]);
  g.ascendente = d12 > 0;

  for (let h = 0; h < 24; h++) {
    const a = ore[h], b = ore[h + 1], pa = p[h], pb = p[h + 1];
    // Luna nuova, primo quarto, piena, ultimo quarto
    for (let q = 0; q < 4; q++) {
      const ga = norm180(pa.elong - q * 90), gb = norm180(pb.elong - q * 90);
      if (ga < 0 && gb >= 0 && gb - ga < 30) {
        const t = lunaBisezione((x) => norm180(lunaPosizione(x).elong - q * 90), a, b);
        const fase = { tipo: q, ora: t };
        if (q === 0 && Math.abs(pa.lat) < 1.5) g.sfavorevoli.push({ ora: t, testo: "eclissi di sole (anche se non si vede da qui)" });
        if (q === 2 && Math.abs(pa.lat) < 1.0) g.sfavorevoli.push({ ora: t, testo: "eclissi di luna" });
        g.fasi.push(fase);
      }
    }
    // Nodi: la luna attraversa l'eclittica
    if ((pa.lat < 0) !== (pb.lat < 0)) {
      const t = lunaBisezione((x) => lunaPosizione(x).lat, a, b);
      g.sfavorevoli.push({ ora: t, testo: `nodo lunare ${pa.lat < 0 ? "ascendente" : "discendente"}` });
    }
    // Inversione: da ascendente a discendente o viceversa
    const da = derivDec(a), db = derivDec(b);
    if ((da > 0) !== (db > 0)) {
      g.inversioni.push({ ora: lunaBisezione(derivDec, a, b), ascendente: db > 0 });
    }
    // Perigeo (luna più vicina)
    const ra = derivDist(a), rb = derivDist(b);
    if (ra < 0 && rb >= 0) g.sfavorevoli.push({ ora: lunaBisezione(derivDist, a, b), testo: "perigeo (luna più vicina alla terra)" });
  }

  // Tratti del giorno nelle costellazioni
  let inizio = new Date(ore[0]), c = costellazione(p[0].siderea);
  for (let h = 0; h < 24; h++) {
    const cb = costellazione(p[h + 1].siderea);
    if (cb !== c) {
      const t = lunaBisezione((x) => norm180(lunaPosizione(x).siderea - cb.da), ore[h], ore[h + 1]);
      g.tratti.push({ c, da: inizio, a: t });
      inizio = t; c = cb;
    }
  }
  g.tratti.push({ c, da: inizio, a: new Date(ore[24]) });
  // Tipo che vale per la maggior parte delle ore di luce (6–20)
  const ore6_20 = {};
  for (const tr of g.tratti) {
    const a = Math.max(tr.da, ore[6]), b = Math.min(tr.a, ore[20]);
    if (b > a) ore6_20[tr.c.tipo] = (ore6_20[tr.c.tipo] || 0) + (b - a) / 3600000;
  }
  g.oreTipo = ore6_20;
  g.tipo = Object.entries(ore6_20).sort((x, y) => y[1] - x[1])[0]?.[0] || c.tipo;

  for (const s of g.sfavorevoli) s.ora = s.ora instanceof Date ? s.ora : new Date(s.ora);
  g.sfavorevoli.sort((x, y) => x.ora - y.ora);
  cacheLuna.set(k, g);
  return g;
}

// --- Regole ------------------------------------------------------------------
function modoLuna() { return S.impostazioni.luna || "tutte"; }
const ATTIVITA_LUNA = {
  semenzaio: { nome: "Semina in semenzaio", breve: "semina in semenzaio", fasi: ["sem"] },
  terra: { nome: "Semina a terra (in campo)", breve: "semina a terra", fasi: ["dir"] },
  trapianto: { nome: "Trapianto", breve: "trapianto", fasi: ["tra"] },
  raccolta: { nome: "Raccolta", breve: "raccolta", fasi: ["rac"] },
};
// Tradizione contadina: sopra terra (frutti, fiori) in crescente; radici, foglie
// (così montano meno a seme), trapianti e raccolti da conservare in calante.
function regolaContadini(o, att) {
  if (att === "semenzaio" || att === "terra") return ["frutto", "fiore"].includes(organo(o)) ? "crescente" : "calante";
  return "calante";
}
// Biodinamica (Thun): giorni del tipo giusto; trapianto in discendente;
// semina meglio in ascendente; raccolta in ascendente (sopra terra) o discendente (radici).
function regolaBio(o, att) {
  const tipo = organo(o);
  const verso = att === "trapianto" ? "discendente"
    : att === "raccolta" ? (tipo === "radice" ? "discendente" : "ascendente") : "ascendente";
  return { tipo, verso, versoObbligato: att === "trapianto" };
}
function nellaFinestra(o, att, d) {
  return ATTIVITA_LUNA[att].fasi.some((f) => finestreTra(o, f, d, d).length);
}
// Giudizio di un giorno per un ortaggio e un lavoro.
function giudizioLuna(o, att, d) {
  const g = lunaGiorno(d), modo = modoLuna();
  const rc = regolaContadini(o, att), rb = regolaBio(o, att);
  const contadini = (rc === "crescente") === g.crescente;
  const oreTipo = g.oreTipo[rb.tipo] || 0;
  const tipoOk = oreTipo >= 4;
  const versoOk = (rb.verso === "ascendente") === g.ascendente;
  const bio = tipoOk && (versoOk || !rb.versoObbligato);
  const voti = [];
  if (modo === "tutte" || modo === "contadini") voti.push(contadini);
  if (modo === "tutte" || modo === "bio") voti.push(bio);
  const buoni = voti.filter(Boolean).length;
  return { g, rc, rb, contadini, tipoOk, versoOk, bio, oreTipo, sfavorevole: g.sfavorevoli.length > 0,
    ottimo: voti.length > 0 && buoni === voti.length, buono: buoni > 0 };
}
// Prossimi giorni ottimi (nella finestra del clima) a partire da da.
function giorniBuoniLuna(o, att, da, quanti = 5, maxGiorni = 150) {
  const out = [];
  for (let k = 0; k < maxGiorni && out.length < quanti; k++) {
    const d = piuGiorni(da, k);
    if (!nellaFinestra(o, att, d)) continue;
    const v = giudizioLuna(o, att, d);
    if (v.ottimo && !v.sfavorevole) out.push(d);
  }
  return out;
}
// Il lavoro più vicino per un ortaggio: quello la cui finestra è aperta o apre prima.
function attivitaVicina(o, d = oggi()) {
  let meglio = o.sem.length ? "semenzaio" : o.dir.length ? "terra" : "trapianto", dist = Infinity;
  for (const [att, a] of Object.entries(ATTIVITA_LUNA)) {
    for (const f of a.fasi) {
      for (const w of finestreTra(o, f, d, piuGiorni(d, 365))) {
        const x = w.inizio <= d ? 0 : giorniTra(d, w.inizio);
        if (x < dist) { dist = x; meglio = att; }
      }
    }
  }
  return meglio;
}

// --- Testi -------------------------------------------------------------------
const oraTesto = (t) => `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
const NOMI_FASI = ["🌑 Luna nuova", "🌓 Primo quarto", "🌕 Luna piena", "🌗 Ultimo quarto"];
function testoContadini(g) {
  return `${g.emoji} <b>Luna ${g.crescente ? "crescente" : "calante"}</b> <span class="tenue">(${g.illuminata}% illuminata)</span>`
    + g.fasi.map((f) => ` · <b>${NOMI_FASI[f.tipo]}</b> alle ${oraTesto(f.ora)}`).join("");
}
function testoTipo(c) { return `${TIPI_GIORNO[c.tipo].ico} ${TIPI_GIORNO[c.tipo].nome}`; }
function testoBio(g) {
  const nomeVerso = (asc) => asc ? "⬆️ <b>Ascendente</b>" : "⬇️ <b>Discendente</b>";
  // Se la luna gira nel giorno: «⬇️ Discendente fino alle 10:37, poi ⬆️ Ascendente».
  const verso = g.inversioni.length
    ? [nomeVerso(!g.inversioni[0].ascendente) + ` fino alle ${oraTesto(g.inversioni[0].ora)}`,
      ...g.inversioni.map((x, k) => nomeVerso(x.ascendente) + (g.inversioni[k + 1] ? ` fino alle ${oraTesto(g.inversioni[k + 1].ora)}` : ""))].join(", poi ")
    : nomeVerso(g.ascendente);
  const inv = (g.ascendente && !g.inversioni.length) ? "" : (!g.ascendente ? ' <span class="tenue">(tempo del trapianto)</span>' : "");
  const tratti = g.tratti.map((t, k) => {
    const quando = g.tratti.length === 1 ? "tutto il giorno"
      : k === 0 ? `fino alle ${oraTesto(t.a)}` : k === g.tratti.length - 1 ? `dalle ${oraTesto(t.da)}` : `${oraTesto(t.da)}–${oraTesto(t.a)}`;
    return `<b>${testoTipo(t.c)}</b> <span class="tenue">(${t.c.nome}) ${quando}</span>`;
  }).join(", poi ");
  return `${verso}${inv}<br>Giorno ${tratti}`;
}
function testoSfavorevoli(g) {
  return g.sfavorevoli.length ? `<span class="avviso-testo">⚠️ ${g.sfavorevoli.map((s) => `${esc(s.testo)} alle ${oraTesto(s.ora)}`).join("; ")}: per la biodinamica meglio non seminare né trapiantare qualche ora prima e dopo.</span>` : "";
}
function testoRegole(o, att) {
  const rc = regolaContadini(o, att), rb = regolaBio(o, att), modo = modoLuna();
  const parti = [];
  if (modo !== "bio") parti.push(`🌾 <b>Contadini:</b> luna ${rc}`);
  if (modo !== "contadini") parti.push(`🌿 <b>Biodinamica:</b> giorni ${TIPI_GIORNO[rb.tipo].ico} ${rb.tipo}${rb.versoObbligato ? ", luna ⬇️ discendente" : `, meglio luna ${rb.verso === "ascendente" ? "⬆️" : "⬇️"} ${rb.verso}`}`);
  return parti.join(" · ");
}

// --- Oggi --------------------------------------------------------------------
function htmlLunaOggi() {
  const modo = modoLuna();
  if (modo === "no") return "";
  const ora = oggi(), g = lunaGiorno(ora);
  const imp = S.impostazioni;
  const lista = (imp.soloPreferiti && imp.preferiti.length ? elencoOrtaggi().filter((o) => preferito(o.id)) : elencoOrtaggi()).filter((o) => !o.frutta || preferito(o.id));
  const adatti = [];
  for (const o of lista) {
    for (const att of ["semenzaio", "terra", "trapianto"]) {
      if (!nellaFinestra(o, att, ora)) continue;
      const v = giudizioLuna(o, att, ora);
      if (v.ottimo) adatti.push(`<button class="chip" data-ortaggio="${o.id}">${icona(o)} ${esc(o.nome.split(" (")[0])} <span class="tenue">${ATTIVITA_LUNA[att].breve}</span></button>`);
    }
  }
  return `<section class="carta">
      <h2 style="margin-top:0">🌙 La luna di oggi</h2>
      ${modo !== "bio" ? `<p style="margin:0 0 6px">🌾 ${testoContadini(g)}</p>` : ""}
      ${modo !== "contadini" ? `<p style="margin:0 0 6px">🌿 ${testoBio(g)}</p>` : ""}
      ${modo !== "contadini" && g.sfavorevoli.length ? `<p class="piccolo" style="margin:0 0 6px">${testoSfavorevoli(g)}</p>` : ""}
      ${adatti.length ? `<p style="margin:8px 0 4px">Con questa luna, tra i lavori di stagione, oggi va bene:</p><div>${adatti.join("")}</div>`
        : `<p class="tenue piccolo" style="margin:8px 0 0">Oggi la luna non è adatta a nessuna semina o trapianto di stagione.</p>`}
      <p style="margin:10px 0 0"><a class="chip" href="#luna">🌙 La luna giorno per giorno</a></p>
    </section>`;
}

// --- Scheda dell'ortaggio ----------------------------------------------------
function htmlLunaScheda(o) {
  if (modoLuna() === "no") return "";
  const att = attivitaVicina(o);
  const buoni = giorniBuoniLuna(o, att, oggi());
  return `<p><b>🌙 Con la luna</b> (${TIPI_GIORNO[organo(o)].ico} ortaggio da ${organo(o)}):<br>
    <span class="piccolo">${["semenzaio", "terra", "trapianto"].filter((a) => ATTIVITA_LUNA[a].fasi.some((f) => (o[f] || []).length))
      .map((a) => `${ATTIVITA_LUNA[a].nome}: ${testoRegole(o, a)}`).join("<br>")}</span><br>
    ${buoni.length ? `Prossimi giorni buoni (${ATTIVITA_LUNA[att].breve}): <b>${buoni.map((d) => `${GIORNI[d.getDay()]} ${fmt(d)}`).join(", ")}</b>` : ""}
    <br><button class="secondario piccolo" data-luna-ortaggio="${o.id}" data-luna-att="${att}" style="margin-top:6px">🌙 Giorni della luna</button></p>`;
}

// --- Pagina «La luna giorno per giorno» (#luna) -----------------------------
// Filtri della pagina: di cosa tener conto nel voto dei giorni (si ricordano).
// All'inizio seguono la scelta di 📍 Luogo.
function filtriLuna() {
  const m = modoLuna();
  return S.impostazioni.lunaFiltri ?? { clima: true, contadini: m !== "bio", bio: m !== "contadini" };
}
let lunaMese = null;      // primo giorno del mese mostrato
let lunaOrtaggio = "";    // ortaggio scelto ("" = nessuno)
let lunaAtt = "semenzaio";

function vistaLuna() {
  const ora = oggi();
  lunaMese ??= new Date(ora.getFullYear(), ora.getMonth(), 1, 12);
  const filtri = filtriLuna();
  const o = PER_ID[lunaOrtaggio];
  // Con un ortaggio scelto, solo i lavori che ha (l'asparago non si semina a terra).
  const haAtt = (k) => !o || ATTIVITA_LUNA[k].fasi.some((f) => (o[f] || []).length);
  if (!haAtt(lunaAtt)) lunaAtt = attivitaVicina(o);
  const anno = lunaMese.getFullYear(), mese = lunaMese.getMonth();
  const nGiorni = new Date(anno, mese + 1, 0).getDate();
  const ottimi = [];
  const righe = [];
  for (let k = 1; k <= nGiorni; k++) {
    const d = new Date(anno, mese, k, 12);
    const g = lunaGiorno(d);
    let giudizio = "", classe = "";
    if (o) {
      // Contano solo i criteri spuntati: 📅 clima, 🌾 contadini, 🌿 biodinamica.
      const fin = nellaFinestra(o, lunaAtt, d);
      const v = giudizioLuna(o, lunaAtt, d);
      const pezzi = [], lune = [];
      if (filtri.contadini) { pezzi.push(`🌾 ${v.contadini ? "✅" : "—"}`); lune.push(v.contadini); }
      if (filtri.bio) { pezzi.push(`🌿 ${v.bio ? "✅" : v.tipoOk ? "½" : "—"}`); lune.push(v.bio); }
      const sfav = filtri.bio && v.sfavorevole;
      const fuori = filtri.clima && !fin;
      const tuttiOk = lune.every(Boolean), qualcuno = lune.some(Boolean);
      let voto = "";
      if (fuori) voto = `<span class="tenue">fuori stagione</span>`;
      else if (filtri.clima || lune.length) {
        voto = tuttiOk ? (sfav ? "⭐ Ottimo, ma ⚠️" : "<b>⭐ Ottimo</b>") : qualcuno ? "Buono" : `<span class="tenue">No</span>`;
        if (tuttiOk && !sfav) ottimi.push(d);
      }
      if (filtri.clima) pezzi.unshift(`📅 ${fin ? "✅" : "—"}`);
      giudizio = voto ? `<div class="luna-voto">${voto} <span class="tenue piccolo">${pezzi.join(" ")}</span></div>` : "";
      classe = fuori ? " fuori" : voto && tuttiOk && !sfav ? " ottimo" : "";
    }
    righe.push(`<div class="luna-giorno${classe}${aISO(d) === aISO(ora) ? " oggi" : ""}">
      <div class="luna-data"><b>${GIORNI[d.getDay()]} ${k}</b><span style="font-size:1.6em">${g.emoji}</span></div>
      <div class="luna-testo">
        ${giudizio}
        ${filtri.contadini ? `<div>🌾 ${testoContadini(g)}</div>` : ""}
        ${filtri.bio ? `<div>🌿 ${testoBio(g)}</div>` : ""}
        ${filtri.bio && g.sfavorevoli.length ? `<div class="piccolo">${testoSfavorevoli(g)}</div>` : ""}
      </div></div>`);
  }
  const opzioni = htmlOpzioni(elencoOrtaggi().map((x) => [x.id, x.nome, gruppoOrtaggio(x)]), lunaOrtaggio);
  const attOpz = Object.entries(ATTIVITA_LUNA).filter(([k]) => haAtt(k)).map(([k, a]) => `<option value="${k}" ${k === lunaAtt ? "selected" : ""}>${a.nome}</option>`).join("");
  return `<p><a href="#calendario">← Calendario</a></p>
    <h2>🌙 La luna giorno per giorno</h2>
    <details class="carta"><summary><b>Come funziona</b></summary>
      <p><b>🌾 La luna dei contadini</b> guarda la fase: <b>crescente</b> (da luna nuova a piena) o <b>calante</b>. Tradizione: in crescente si semina ciò che dà frutti e fiori (pomodori, zucchine, fagioli); in calante radici e bulbi (carote, aglio, cipolle, patate), le insalate e le foglie (montano meno a seme), i trapianti e i raccolti da conservare.</p>
      <p><b>🌿 La luna dei biodinamici</b> (calendario di Maria Thun) guarda due cose. <b>⬆️ Ascendente / ⬇️ discendente</b>: la luna passa ogni giorno più alta o più bassa nel cielo (un giro in circa 27 giorni, indipendente dalla fase); in discendente si trapianta, si pota, si lavora la terra; in ascendente si raccolgono frutti e foglie. E la <b>costellazione</b> davanti a cui passa la luna, che fa il giorno:
        🥕 <b>radice</b> (Toro, Vergine, Capricorno), 🥬 <b>foglia</b> (Cancro, Scorpione, Pesci), 🌸 <b>fiore</b> (Gemelli, Bilancia, Acquario), 🍅 <b>frutto</b> (Ariete, Leone, Sagittario). Ogni ortaggio si semina nei giorni della parte che si raccoglie. ⚠️ Intorno ai nodi lunari, al perigeo e alle eclissi meglio non seminare.</p>
      <p class="tenue piccolo">L'app calcola la luna con le formule dell'astronomia, senza internet; gli orari possono differire di qualche ora da quelli stampati nel calendario Thun, che usa confini suoi tra le costellazioni. Gli studi non hanno trovato effetti della luna sulla crescita: è una tradizione. Con le tre caselle scegli di cosa tener conto: 📅 le date del clima dell'app («fuori stagione» = fuori da quelle date), 🌾 la luna dei contadini, 🌿 la luna biodinamica. ⭐ Ottimo = vanno bene tutte quelle spuntate.</p>
    </details>
    <section class="carta">
      <div class="riga-bottoni" style="align-items:center">
        <button class="secondario" id="luna-prima">◀</button>
        <b style="min-width:9em;text-align:center">${MESI_LUNGHI[mese]} ${anno}</b>
        <button class="secondario" id="luna-dopo">▶</button>
        ${aISO(lunaMese).slice(0, 7) !== aISO(ora).slice(0, 7) ? `<button class="secondario" id="luna-oggi">Oggi</button>` : ""}
      </div>
      <div class="riga-bottoni" style="margin-top:8px">
        <select id="luna-ortaggio"><option value="">— Scegli un ortaggio —</option>${opzioni}</select>
        <select id="luna-att">${attOpz}</select>
      </div>
      <p class="piccolo" style="margin:10px 0 0"><b>Tieni conto di:</b></p>
      <div style="display:flex;flex-wrap:wrap;column-gap:18px">
        ${[["clima", "📅 Date del clima (quelle dell'app)"], ["contadini", "🌾 Luna dei contadini"], ["bio", "🌿 Luna biodinamica (Thun)"]].map(([k, t]) =>
          `<div class="campo-check" style="margin:4px 0"><input type="checkbox" id="filtro-${k}" data-filtro-luna="${k}" ${filtri[k] ? "checked" : ""}><label for="filtro-${k}" style="margin:0">${t}</label></div>`).join("")}
      </div>
      ${o ? `<p style="margin:8px 0 0">${icona(o)} <b>${esc(o.nome)}</b>, ${ATTIVITA_LUNA[lunaAtt].nome.toLowerCase()}: ${testoRegole(o, lunaAtt)}.</p>
        <p style="margin:6px 0 0">${ottimi.length ? `⭐ Giorni migliori del mese: <b>${ottimi.map((d) => d.getDate()).join(", ")}</b>` : !filtri.clima && !filtri.contadini && !filtri.bio ? `<span class="tenue">Spunta almeno una voce qui sopra.</span>` : `<span class="tenue">Nessun giorno ottimo in questo mese${!filtri.clima ? "" : [...Array(nGiorni)].some((_, k) => nellaFinestra(o, lunaAtt, new Date(anno, mese, k + 1, 12))) ? "" : " (è fuori stagione)"}.</span>`}</p>`
        : `<p class="tenue piccolo" style="margin:8px 0 0">Scegli un ortaggio e un lavoro per vedere i giorni migliori.</p>`}
    </section>
    <div class="luna-mese">${righe.join("")}</div>`;
}

function collegaLuna(root) {
  const cambiaMese = (n) => { lunaMese = new Date(lunaMese.getFullYear(), lunaMese.getMonth() + n, 1, 12); disegna(); };
  root.querySelector("#luna-prima")?.addEventListener("click", () => cambiaMese(-1));
  root.querySelector("#luna-dopo")?.addEventListener("click", () => cambiaMese(1));
  root.querySelector("#luna-oggi")?.addEventListener("click", () => { lunaMese = null; disegna(); });
  root.querySelector("#luna-ortaggio")?.addEventListener("change", (e) => {
    lunaOrtaggio = e.target.value;
    if (PER_ID[lunaOrtaggio]) lunaAtt = attivitaVicina(PER_ID[lunaOrtaggio]);
    disegna();
  });
  root.querySelectorAll("[data-filtro-luna]").forEach((c) => c.addEventListener("change", () => {
    S.impostazioni.lunaFiltri = { ...filtriLuna(), [c.dataset.filtroLuna]: c.checked };
    salva_e_ridisegna();
  }));
  root.querySelector("#luna-att")?.addEventListener("change", (e) => { lunaAtt = e.target.value; disegna(); });
}

// Dalla scheda di un ortaggio: apre la pagina della luna con quell'ortaggio,
// nel mese del primo giorno buono (o in quello corrente).
function apriLunaOrtaggio(id, att) {
  lunaOrtaggio = id;
  lunaAtt = att || attivitaVicina(PER_ID[id]);
  const primo = giorniBuoniLuna(PER_ID[id], lunaAtt, oggi(), 1)[0] || oggi();
  lunaMese = new Date(primo.getFullYear(), primo.getMonth(), 1, 12);
  chiudiFinestra();
  if (location.hash === "#luna") disegna(); else location.hash = "#luna";
}
