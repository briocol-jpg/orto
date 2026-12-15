// =============================================================================
// Progetta l'orto (pagina #progetta, dal 1.11): l'utente scrive gli ortaggi che
// vuole (quante piante o quante file, distanze ridotte per l'orto piccolo) e
// l'app li mette a file nelle aiuole di un orto (zona), aiuola per aiuola,
// con le successioni durante l'anno. Le file vanno di traverso all'aiuola
// (parallele al lato corto), una dietro l'altra lungo il lato lungo: è l'«asse».
// Dal 1.12 si possono mettere per lungo (P.verso per tutte, P.versoAiuole[id] per
// una): allora l'asse è il lato corto. fasciaRighe dice com'era l'asse.
// La scacchiera dell'aiuola diventa a strisce di circa 10 cm lungo l'asse, così
// ogni fila sta nella sua striscia. Bozza in S.progetto = { zona, anno, voci,
// accettato }; le colture scritte nel diario hanno progetto = "<zona>|<anno>",
// fascia = [da, a] in cm lungo l'asse e mqProgetto = spazio vero occupato.
// =============================================================================

const PROG_PASSO = 10; // cm: larghezza di una striscia della scacchiera
const PROG_TOLLERANZA = 7; // giorni in cui due colture possono stare insieme (una finisce, l'altra parte)
const progArrot5 = (x) => Math.max(5, Math.round(x / 5) * 5);

// Distanze della scheda dell'ortaggio: "50 × 80 cm" = 50 sulla fila, 80 tra le file.
function progDistanzeScheda(o) {
  const t = String(o?.dist || "");
  let m = /(\d+)\s*[×x]\s*(\d+)/.exec(t);
  if (m) return { fila: Number(m[1]), tra: Number(m[2]) };
  m = /file a (\d+)/.exec(t);
  if (m) return { fila: 3, tra: Number(m[1]) };
  return { fila: 30, tra: 30 };
}
// Orto piccolo: distanze strette (pomodori 50 × 80 → 40 × 60 cm).
function progDistanzeRidotte(o) {
  const d = progDistanzeScheda(o);
  return { fila: d.fila <= 10 ? d.fila : progArrot5(d.fila * 0.8), tra: d.tra <= 15 ? d.tra : progArrot5(d.tra * 0.75) };
}
// Spazio dal bordo dell'aiuola (e da un'altra coltura): metà della distanza più piccola.
function progBordo(v) { return progArrot5(Math.min(v.fila, v.tra) / 2); }
// Distanza dal bordo dell'aiuola su un lato con margine mLato: quella scelta per la
// coltura (v.bordo), se no il margine o il bordo della pianta, il più grande.
function progDalBordo(v, mLato = 0) {
  return Number.isFinite(v.bordo) ? v.bordo : Math.max(progBordo(v), mLato);
}
// Piante in una fila lunga W cm, con i margini dell'aiuola ai due capi (ma, mb).
function progPerFila(v, W, ma = 0, mb = 0) {
  const spazio = W - progDalBordo(v, ma) - progDalBordo(v, mb);
  return spazio < 0 ? 1 : Math.floor(spazio / v.fila) + 1;
}
// Fascia di n file nel tratto libero [p, q] dell'asse di g (lunga g.L), appoggiata
// all'inizio del tratto (o alla fine, versoFine). Dal bordo dell'aiuola: il margine
// dell'aiuola (g.mI, g.mF) o il bordo della pianta, il più grande; verso un'altra
// coltura o la terra libera serve metà della distanza tra le file (così due fasce
// di pomodori stanno a 60 cm, non a 40).
function progFasciaIn(v, p, q, g, n, versoFine) {
  const L = g.L, m = progBordo(v), t2 = Math.max(m, v.tra / 2), span = (n - 1) * v.tra;
  const mi = progDalBordo(v, g.mI || 0), mf = progDalBordo(v, g.mF || 0);
  let da, a, primo, ultimo;
  if (!versoFine) {
    primo = Math.max(mi, p + (p < 0.5 ? mi : t2));
    ultimo = primo + span;
    if (ultimo > L - mf + 0.5) return null;
    da = p;
    a = Math.min(L, ultimo + t2);
    if (a > q + 0.5) return null;
  } else {
    ultimo = Math.min(L - mf, q - (q > L - 0.5 ? mf : t2));
    primo = ultimo - span;
    if (primo < mi - 0.5) return null;
    da = Math.max(0, primo - t2);
    a = q;
    if (da < p - 0.5) return null;
  }
  return { da: Math.max(0, da), a: Math.min(L, a), file: Array.from({ length: n }, (_, j) => Math.round(primo + j * v.tra)) };
}
function progMaxFile(v, p, q, g, versoFine = false) {
  let n = 0;
  while (n < 200 && progFasciaIn(v, p, q, g, n + 1, versoFine)) n++;
  return n;
}
const progFitta = (v) => v.fila < 10; // semina continua sulla fila

function progAnnoPredefinito() { const d = oggi(); return d.getMonth() >= 7 ? d.getFullYear() + 1 : d.getFullYear(); }
function progChiave(P) { return `${P.zona}|${P.anno}`; }

// Aiuole che si possono progettare: con le misure, rettangolari, non fisse.
function progMotivoNo(a) {
  if (a.vaso) return "è un vaso";
  if (!a.larghezza || !a.lunghezza) return "senza misure";
  if (a.celleMancanti?.length) return "non è rettangolare";
  if (PER_ID[a.fissa]) return `riservata a ${nomeBreve(PER_ID[a.fissa])}`;
  if (!puoScacchiera(a)) return "divisa in parti";
  return "";
}
function progAiuoleZona(zona) { return aiuoleVere().filter((a) => zonaDiAiuola(a) === zona); }
function progAiuole(zona) { return progAiuoleZona(zona).filter((a) => !progMotivoNo(a)); }
function progZone() { return zone().filter((z) => progAiuole(z).length); }

// Margini dell'aiuola in cm (come in un foglio): terra dove non va nessuna pianta.
const PROG_MARGINE = 10;
const PROG_LATI = [["sx", "sinistra"], ["su", "alto"], ["dx", "destra"], ["giu", "basso"]];
function progMargini(a) {
  const m = a.margini || {};
  return Object.fromEntries(PROG_LATI.map(([k]) => [k, Number.isFinite(m[k]) ? m[k] : PROG_MARGINE]));
}
// Come vanno le file in un'aiuola: "traverso" (parallele al lato corto) o "lungo".
function progVerso(P, a) { return P?.versoAiuole?.[a.id] || P?.verso || "traverso"; }
// Geometria dell'aiuola: di traverso l'asse è il lato lungo e le file sono parallele
// al lato corto; per lungo il contrario.
function progGeo(a, verso = "traverso") {
  const larg = Math.round(a.larghezza * 100), lung = Math.round(a.lunghezza * 100);
  const righe = (lung >= larg) !== (verso === "lungo"); // file da sinistra a destra, una dietro l'altra dal fondo verso di te
  const L = righe ? lung : larg, W = righe ? larg : lung;
  const N = Math.max(2, Math.min(40, Math.round(L / PROG_PASSO)));
  const or = orientamentoZona(zonaDiAiuola(a));
  let nord = null; // "inizio" (fondo o sinistra), "fine" (davanti o destra) o null
  let nordDisegno = null; // lato del disegno più a nord: "su", "giu", "sx", "dx"
  if (or.attivo) {
    const nx = -or.sin, ny = -or.cos * or.s; // come latoNord in piano.js
    const q = righe ? ny : nx;
    nord = q < -0.38 ? "inizio" : q > 0.38 ? "fine" : null;
    nordDisegno = Math.abs(ny) >= Math.abs(nx) ? (ny < 0 ? "su" : "giu") : nx < 0 ? "sx" : "dx";
  }
  // Margini lungo l'asse (mI all'inizio, mF alla fine) e ai capi delle file (mA, mB).
  const mg = progMargini(a);
  const [mI, mF, mA, mB] = righe ? [mg.su, mg.giu, mg.sx, mg.dx] : [mg.sx, mg.dx, mg.su, mg.giu];
  return { larg, lung, righe, verso, mI, mF, mA, mB, L, W, N, passo: L / N, nord, nordDisegno, griglia: righe ? { righe: N, colonne: 1 } : { righe: 1, colonne: N } };
}
function progCella(g, p) {
  const k = Math.min(g.N - 1, Math.max(0, Math.floor(p / g.passo)));
  return g.righe ? nomeCella(k, 0) : nomeCella(0, k);
}
const progDove = (g) => g.righe ? "dal fondo" : "da sinistra";

// Una coltura già scritta (fuori dal progetto) come fascia lungo l'asse.
function progFasciaDi(i, a, g) {
  if (i.fascia?.length === 2) {
    // File messe nell'altro verso: per questo asse occupano tutta l'aiuola.
    if (i.fasciaRighe != null && i.fasciaRighe !== g.righe) return { da: 0, a: g.L };
    return { da: i.fascia[0], a: i.fascia[1] };
  }
  const celle = i.celle?.length ? i.celle : null;
  if (!celle) return { da: 0, a: g.L };
  const gi = grigliaDi(i, a);
  let da = g.L, fino = 0;
  for (const c of celle) {
    const q = cellaRC(c);
    if (q.r < 0) continue;
    const [k, n] = g.righe ? [q.r, gi.righe] : [q.c, gi.colonne];
    da = Math.min(da, (k * g.L) / n);
    fino = Math.max(fino, ((k + 1) * g.L) / n);
  }
  return fino > da ? { da, a: fino } : { da: 0, a: g.L };
}
const progGiaFatta = (i) => i.finito || daISO(i.data) <= oggi();
// Colture già nell'aiuola durante l'anno (non quelle del progetto non ancora fatte, che si rifanno).
function progOccupazioni(a, g, anno, chiave) {
  const da = new Date(anno, 0, 1, 12), fino = new Date(anno, 11, 31, 12), out = [];
  for (const i of S.impianti) {
    const o = PER_ID[i.ortaggioId];
    if (!o || (i.progetto === chiave && !progGiaFatta(i))) continue;
    let s, e, f;
    if (i.aiuolaId === a.id) {
      s = daISO(i.data);
      e = i.finito ? (i.dataFine ? daISO(i.dataFine) : s) : fineImpianto(i);
      f = progFasciaDi(i, a, g);
    } else if (i.pianoAiuola === a.id && !i.finito && i.pianoData && aiuola(i.aiuolaId)?.semenzaio) {
      s = daISO(i.pianoData);
      e = PERENNI.has(o.id) ? new Date(9999, 0, 1) : i.pianoFine ? daISO(i.pianoFine) : fineStimata(o, s);
      f = progFasciaDi({ fascia: i.pianoFascia, fasciaRighe: i.pianoRighe, celle: i.pianoCelle }, a, g);
    } else continue;
    if (e < da || s > fino) continue;
    out.push({ fisso: true, id: o.id, s, e, da: f.da, a: f.a });
  }
  return out;
}
const progInsieme = (x, s, e) => giorniTra(new Date(Math.max(x.s, s)), new Date(Math.min(x.e, e))) > PROG_TOLLERANZA;
// Tratti liberi dell'asse tra s ed e.
function progLiberi(g, occ, s, e) {
  const pieni = occ.filter((x) => progInsieme(x, s, e)).map((x) => [x.da, x.a]).sort((p, q) => p[0] - q[0]);
  const out = [];
  let x = 0;
  for (const [p, q] of pieni) {
    if (p > x + 0.5) out.push([x, p]);
    x = Math.max(x, q);
  }
  if (g.L > x + 0.5) out.push([x, g.L]);
  return out;
}

// Voce dell'elenco con distanze, date e periodo.
function progVoceNuova(id, anno) {
  const o = PER_ID[id], d = progDistanzeRidotte(o);
  const modo = modoPredefinito(id, null) === "tra" ? "tra" : "dir";
  const W = 120;
  return { k: nuovoId(), ortaggioId: id, unita: progFitta(d) ? "file" : "piante", quanti: progFitta(d) ? 2 : 2 * progPerFila(d, W),
    fila: d.fila, tra: d.tra, modo, data: aISO(progPrimaData(o, modo, anno)), aiuola: "" };
}
function progPrimaData(o, modo, anno) {
  const f = modo === "dir" ? "dir" : "tra";
  const w = finestreAnno(o, f, anno)[0] || finestreAnno(o, f === "tra" ? "dir" : "tra", anno)[0];
  return w ? w.inizio : new Date(anno, 3, 15, 12);
}
// Periodo della coltura: la fine la sceglie l'utente (v.fine) o è stimata.
function progFineStimata(v) {
  const o = PER_ID[v.ortaggioId];
  return PERENNI.has(o.id) ? new Date(9999, 0, 1) : fineStimata(o, daISO(v.data));
}
function progPeriodo(v) {
  const s = daISO(v.data), fine = v.fine && !PERENNI.has(v.ortaggioId) ? daISO(v.fine) : null;
  return { s, e: fine && fine > s ? fine : progFineStimata(v) };
}
function progDataSemenzaio(v) { return piuGiorni(daISO(v.data), -(PER_ID[v.ortaggioId].semTrap || 6) * 7); }

// -----------------------------------------------------------------------------
// Calcolo: mette le file nelle aiuole
// -----------------------------------------------------------------------------
function progCalcola(P) {
  const chiave = progChiave(P), storia = storiaAiuole(P.anno);
  const letti = progAiuole(P.zona).map((a, n) => { const g = progGeo(a, progVerso(P, a)); return { a, n, g, occ: progOccupazioni(a, g, P.anno, chiave) }; });
  const posti = [], fuori = [];
  const voci = P.voci.filter((v) => PER_ID[v.ortaggioId] && v.fila > 0 && v.tra > 0 && v.quanti > 0 && v.data);
  const W0 = letti[0]?.g.W || 120;
  const peso = (v) => {
    const { s, e } = progPeriodo(v), file = v.unita === "file" ? v.quanti : Math.ceil(v.quanti / progPerFila(v, W0));
    return (PERENNI.has(v.ortaggioId) ? 1e9 : 0) + file * v.tra * Math.min(365, giorniTra(s, e));
  };
  // Prima quelle con l'aiuola scelta dall'utente (così le altre ne tengono conto), poi le più grandi.
  for (const v of [...voci].sort((x, y) => (!!y.aiuola - !!x.aiuola) || peso(y) - peso(x))) {
    const o = PER_ID[v.ortaggioId], { s, e } = progPeriodo(v);
    const alta = ALTE.has(o.id);
    let resto = v.quanti; // piante o file
    while (resto > 0) {
      let meglio = null;
      for (const L of letti) {
        if (v.aiuola && L.a.id !== v.aiuola) continue;
        const liberi = progLiberi(L.g, L.occ, s, e).map(([p, q]) => ({ p, q, n: progMaxFile(v, p, q, L.g) })).filter((x) => x.n > 0);
        if (!liberi.length) continue;
        const perFila = progPerFila(v, L.g.W, L.g.mA, L.g.mB);
        const servono = v.unita === "file" ? resto : Math.ceil(resto / perFila);
        const pt = progPunteggio(v, o, L, s, e, storia, servono, liberi, P.anno);
        if (!meglio || pt > meglio.pt) meglio = { L, pt, liberi, servono, perFila };
      }
      if (!meglio) { fuori.push({ v, resto }); break; }
      const { L, liberi, servono, perFila } = meglio, g = L.g;
      // Tratto: le piante alte nel tratto più a nord; le altre in quello che basta, se no nel più grande.
      let t;
      if (alta && g.nord) t = [...liberi].sort((x, y) => g.nord === "inizio" ? x.p - y.p : y.q - x.q)[0];
      else t = [...liberi].filter((x) => x.n >= servono).sort((x, y) => (x.q - x.p) - (y.q - y.p))[0] || [...liberi].sort((x, y) => y.n - x.n)[0];
      const n = Math.min(t.n, servono);
      // Le alte contro il lato nord, le altre contro il lato sud (senza nord: dal fondo o da sinistra).
      const versoFine = alta ? g.nord === "fine" : g.nord === "inizio";
      const f = progFasciaIn(v, t.p, t.q, g, n, versoFine) || progFasciaIn(v, t.p, t.q, g, n, !versoFine);
      const { da, a: fino, file } = f;
      const piante = v.unita === "file" ? null : Math.min(resto, n * perFila);
      const posto = { v, k: v.k, aiuolaId: L.a.id, da, a: fino, file, perFila, piante, s, e };
      posti.push(posto);
      L.occ.push({ id: o.id, s, e, da, a: fino, posto });
      resto -= v.unita === "file" ? n : piante;
    }
  }
  return { letti, posti, fuori, storia, chiave };
}

function progPunteggio(v, o, L, s, e, storia, servono, liberi, anno) {
  let p = -L.n * 0.01; // a pari merito l'ordine delle aiuole
  const nemici = nemiciDi(o.id), amici = amiciDi(o.id), buoni = new Set();
  for (const x of L.occ) {
    const ox = PER_ID[x.id];
    if (progInsieme(x, s, e)) {
      if (nemici.includes(x.id)) p -= 40;
      if (amici.includes(x.id)) buoni.add(x.id);
      if (x.id === o.id) p += 15;
      else if (ox?.fam === o.fam) p += 5;
    } else if (ox?.fam === o.fam && x.id !== o.id && !["composite", "chenopodiacee"].includes(o.fam)) p -= 25; // stessa famiglia una dopo l'altra
  }
  for (const h of storia[L.a.id] || []) {
    if (h.vecchia) continue;
    if (h.fam === o.fam) p -= (h.distanza === 1 ? 50 : 25) + (h.male ? 20 : 0);
    if (h.distanza === 1 && h.fam === "leguminose" && o.esig === "alta") p += 10;
  }
  p += Math.min(12, 4 * buoni.size);
  // Meglio tutte le file insieme che sparse in più aiuole.
  const max = Math.max(...liberi.map((x) => x.n));
  p += max >= servono ? 40 : (15 * max) / servono;
  if (serraNel(L.a, anno) && ["solanacee", "cucurbitacee"].includes(o.fam)) p += 10;
  return p;
}

// Spazi liberi per almeno 5 settimane (da metà febbraio a fine ottobre), e cosa metterci.
function progBuchi(L, anno) {
  const { g, occ } = L, date = [];
  for (let d = new Date(anno, 1, 15, 12); d <= new Date(anno, 9, 31, 12); d = piuGiorni(d, 7)) date.push(d);
  const libero = date.map((t) => {
    const r = Array(g.N).fill(true);
    for (const x of occ) {
      if (x.s > t || x.e < t) continue;
      for (let c = 0; c < g.N; c++) if ((c + 1) * g.passo > x.da + 1 && c * g.passo < x.a - 1) r[c] = false;
    }
    return r;
  });
  const cand = [];
  for (let i = 0; i < date.length; i++) {
    for (let c = 0; c < g.N;) {
      if (!libero[i][c]) { c++; continue; }
      let c1 = c;
      while (c1 < g.N && libero[i][c1]) c1++;
      if ((c1 - c) * g.passo >= 25) {
        let j = i;
        while (j + 1 < date.length && libero[j + 1].slice(c, c1).every(Boolean)) j++;
        cand.push({ c0: c, c1, i0: i, i1: j });
      }
      c = c1;
    }
  }
  const tiene = cand.filter((x) => !cand.some((y) => y !== x && y.c0 <= x.c0 && y.c1 >= x.c1 && y.i0 <= x.i0 && y.i1 >= x.i1));
  return tiene.filter((x) => (x.i1 - x.i0) * 7 >= 35)
    .map((x) => ({ da: x.c0 * g.passo, a: x.c1 * g.passo, s: date[x.i0], e: x.i1 === date.length - 1 ? null : piuGiorni(date[x.i1], 6) }))
    .sort((p, q) => (q.a - q.da) * giorniTra(q.s, q.e || new Date(anno, 11, 31)) - (p.a - p.da) * giorniTra(p.s, p.e || new Date(anno, 11, 31)))
    .slice(0, 3);
}
function progCandidati(L, b, storia) {
  const fine = b.e || piuGiorni(b.s, 60), len = b.a - b.da;
  const vicini = L.occ.filter((x) => progInsieme(x, b.s, fine));
  const prima = L.occ.filter((x) => x.e <= piuGiorni(b.s, PROG_TOLLERANZA) && x.a > b.da && x.da < b.a).map((x) => PER_ID[x.id]?.fam);
  const vecchie = (storia[L.a.id] || []).filter((h) => !h.vecchia && h.distanza === 1).map((h) => h.fam);
  const out = [];
  for (const x of CANDIDATI_LIBERI()) {
    if (vicini.some((y) => nemiciDi(x.id).includes(y.id)) || prima.includes(x.fam) || vecchie.includes(x.fam)) continue;
    const d0 = progDistanzeRidotte(x);
    const nf = Math.min(4, progMaxFile(d0, b.da, b.a, L.g));
    if (!nf) continue;
    let q = null;
    for (const f of ["dir", "tra"]) {
      for (const w of finestreTra(x, f, b.s, fine)) {
        const d = new Date(Math.max(b.s, w.inizio));
        if (d > w.fine || d > fine) continue;
        const e = fineStimata(x, d);
        if (b.e && e > piuGiorni(b.e, PROG_TOLLERANZA)) continue;
        if (!q || d < q.d) q = { d, modo: f };
      }
    }
    if (q) out.push({ x, ...q, file: nf });
  }
  const usati = new Set(S.impianti.map((i) => i.ortaggioId));
  return out.sort((p, r) => (usati.has(r.x.id) - usati.has(p.x.id)) || (p.d - r.d)).slice(0, 5);
}

// -----------------------------------------------------------------------------
// Vista
// -----------------------------------------------------------------------------
function progBozza() {
  const zone = progZone();
  if (!S.progetto) S.progetto = { zona: zone[0] || "", anno: progAnnoPredefinito(), voci: [] };
  const P = S.progetto;
  if (!zone.includes(P.zona)) P.zona = zone[0] || "";
  return P;
}
// Piante in ogni fila: divise in parti uguali (24 in 2 file = 12 e 12, non 20 e 4).
function progPerOgniFila(p) {
  const n = p.file.length;
  if (p.piante == null) return Array(n).fill(p.perFila);
  const base = Math.floor(p.piante / n), extra = p.piante % n;
  return Array.from({ length: n }, (_, j) => Math.min(p.perFila, base + (j < extra ? 1 : 0)));
}
const progNumeri = (xs) => xs.length === 1 ? `${xs[0]}` : `${xs.slice(0, -1).join(", ")} e ${xs[xs.length - 1]}`;
function progTestoFile(p, g) {
  const v = p.v, n = p.file.length;
  const pf = progPerOgniFila(p), min = Math.min(...pf), max = Math.max(...pf);
  const quante = progFitta(v) ? "semina continua sulla fila" : `${min === max ? min : `${min}–${max}`} ${max === 1 ? "pianta" : "piante"} per fila`;
  return `${n} ${n === 1 ? "fila" : "file"} a ${progNumeri(p.file)} cm ${progDove(g)} · ${quante}${p.piante != null && n > 1 && p.piante < n * p.perFila ? ` (${p.piante} in tutto)` : ""} · ${v.fila} × ${v.tra} cm`;
}
function progTestoDate(p) {
  const v = p.v;
  const inizio = v.modo === "dir" ? `semina ~${fmt(p.s)}` : v.modo === "sem" ? `semenzaio ~${fmt(progDataSemenzaio(v))} → trapianto ~${fmt(p.s)}` : `trapianto ~${fmt(p.s)}`;
  return `${inizio} · ${p.e.getFullYear() > 9000 ? "perenne" : `fino ${v.fine ? "al " : "a ~"}${fmt(p.e)}${p.e.getFullYear() !== p.s.getFullYear() ? " " + p.e.getFullYear() : ""}`}`;
}

function vistaProgetta() {
  const intest = `<p><a href="#orto">← Le aiuole</a></p><h2>🆕 Progetta l'orto</h2>`;
  const P = progBozza();
  if (!P.zona) {
    const senzaMisure = aiuoleVere().filter((a) => !a.vaso && (!a.larghezza || !a.lunghezza));
    return `${intest}<section class="carta"><p style="margin-top:0">Per progettare servono aiuole con le <b>misure</b> (larghezza e lunghezza in metri).
      ${senzaMisure.length ? `Ci sono aiuole senza misure (${senzaMisure.map((a) => esc(nomeAiuola(a))).join(", ")}): aggiungile con ✏️ Modifica aiuola nella scheda Orto, oppure` : "Crea le aiuole qui sotto:"}
      con <b>＋ Più aiuole insieme</b> le fai tutte in una volta (stesse misure), con <b>＋ Nuova aiuola</b> una per volta.</p>
      <div class="riga-bottoni" style="margin-bottom:0"><button id="piu-aiuole">＋ Più aiuole insieme</button><button class="secondario" id="nuova-aiuola">＋ Nuova aiuola</button></div></section>`;
  }
  const ris = progCalcola(P);
  const anni = [oggi().getFullYear(), oggi().getFullYear() + 1];
  const tutte = progAiuoleZona(P.zona), no = tutte.filter((a) => progMotivoNo(a));
  const accettate = S.impianti.filter((i) => i.progetto === progChiave(P));
  return `${intest}
    <section class="carta">
      <p style="margin-top:0">Scrivi gli ortaggi che vuoi e quante piante (o quante file): l'app li mette <b>a file</b> nelle aiuole, con le distanze che scegli, e usa la stessa terra più volte nell'anno (una coltura dopo l'altra).</p>
      <div class="prog-campi">
        <label>Orto <select id="prog-zona">${progZone().map((z) => `<option ${z === P.zona ? "selected" : ""}>${esc(z)}</option>`).join("")}</select></label>
        <label>Anno <select id="prog-anno">${anni.map((y) => `<option ${y === P.anno ? "selected" : ""}>${y}</option>`).join("")}</select></label>
        <label>File <select id="prog-verso">${htmlOpzioni(PROG_VERSI, P.verso || "traverso")}</select></label>
      </div>
      <p class="tenue piccolo">${ris.letti.length} aiuole: ${ris.letti.map((L) => `${esc(nomeBreveAiuola(L.a))} (${fmtM(L.a.larghezza)} × ${fmtM(L.a.lunghezza)} m)`).join(", ")}.
        <button class="piccolo secondario" id="nuova-aiuola">＋ Nuova aiuola</button>
        ${no.length ? `Restano fuori: ${no.map((a) => `${esc(nomeBreveAiuola(a))} (${progMotivoNo(a)})`).join(", ")}.` : ""}
        ${ris.letti.some((L) => L.g.nord) ? "" : " Per mettere le piante alte a nord indica l'orientamento dell'orto (⚙️ nella pianta)."}</p>
      ${accettate.length ? `<div class="bene">✅ Nel diario ci sono <b>${accettate.length}</b> colture di questo progetto${P.accettato ? ` (scritte il ${fmtAnno(daISO(P.accettato))})` : ""}. Se cambi l'elenco e tocchi di nuovo «Scrivi nel diario», quelle non ancora fatte vengono sostituite.
        <div class="riga-bottoni" style="margin-bottom:0"><button class="piccolo secondario" id="prog-togli">🗑️ Togli dal diario</button></div></div>` : ""}
    </section>
    ${htmlProgElenco(P, ris)}
    ${P.voci.length ? htmlProgProposta(P, ris) : ""}`;
}
function nomeBreveAiuola(a) { return nomeAiuola(a).replace(/ \([^)]*\)$/, ""); }

function htmlProgElenco(P, ris) {
  const g0 = ris.letti[0]?.g, W = g0?.W || 120, mA = g0?.mA || 0, mB = g0?.mB || 0;
  const opzAiuole = [["", "aiuola: la sceglie l'app"], ...ris.letti.map((L) => [L.a.id, nomeBreveAiuola(L.a)])];
  const righe = P.voci.filter((v) => PER_ID[v.ortaggioId]).map((v) => {
    const o = PER_ID[v.ortaggioId], sch = progDistanzeScheda(o);
    const modi = [["dir", "semina a terra", o.dir?.length], ["tra", "trapianto (piantine)", o.tra?.length], ["sem", "semenzaio, poi trapianto", o.tra?.length && o.sem?.length]].filter((x) => x[2]);
    const f = v.modo === "dir" ? "dir" : "tra";
    const fin = finestreAnno(o, f, P.anno).map((w) => `${fmt(w.inizio)}–${fmt(w.fine)}`);
    const d = daISO(v.data), fuori = (o[f] || []).length && !finestreTra(o, f, d, d).length;
    const k = v.k;
    return `<li class="prog-voce">
      <div class="riga" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${nomeOrtaggio(o.id)}</b>
        <button class="piccolo secondario" data-prog-togli="${k}" aria-label="Togli">✕</button></div>
      <div class="prog-campi">
        <label>Quante <input type="number" min="1" step="1" inputmode="numeric" class="corto" data-prog="${k}|quanti" value="${v.quanti}"></label>
        <label>&nbsp;<select data-prog="${k}|unita">${htmlOpzioni([["piante", "piante"], ["file", "file"]], v.unita)}</select></label>
        <label>Sulla fila (cm) <input type="number" min="1" step="1" inputmode="numeric" class="corto" data-prog="${k}|fila" value="${v.fila}"></label>
        <label>Tra le file (cm) <input type="number" min="5" step="1" inputmode="numeric" class="corto" data-prog="${k}|tra" value="${v.tra}"></label>
        <label>Dal bordo (cm) <input type="number" min="0" step="1" inputmode="numeric" class="corto" data-prog="${k}|bordo" value="${Number.isFinite(v.bordo) ? v.bordo : ""}" placeholder="${progDalBordo({ ...v, bordo: undefined }, mA)}"></label>
        <label>Come <select data-prog="${k}|modo">${htmlOpzioni(modi.map((x) => [x[0], x[1]]), v.modo)}</select></label>
        <label>${v.modo === "dir" ? "Semina" : "Trapianto"} <input type="date" data-prog="${k}|data" value="${v.data}"></label>
        ${PERENNI.has(o.id) ? "" : `<label>Fine${v.fine ? "" : " (stimata)"} <input type="date" data-prog="${k}|fine" value="${aISO(progPeriodo(v).e)}"></label>`}
        <label>Dove <select data-prog="${k}|aiuola">${htmlOpzioni(opzAiuole, v.aiuola)}</select></label>
      </div>
      <div class="tenue piccolo">Nella scheda ${sch.fila} × ${sch.tra} cm${progFitta(v) ? "" : ` · su ${Math.round(W)} cm ci stanno ${progPerFila(v, W, mA, mB)} ${progPerFila(v, W, mA, mB) === 1 ? "pianta" : "piante"} per fila`} · ${progDalBordo(v, mA)} cm dal bordo${Number.isFinite(v.bordo) ? " (scelto da te)" : ""}
        ${v.modo === "sem" ? ` · semina in semenzaio ~${fmt(progDataSemenzaio(v))}` : ""}
        ${fin.length ? ` · periodo giusto ${fin.join(", ")}` : ""}</div>
      ${fuori ? `<div class="avviso piccolo">📅 Il ${fmt(d)} è fuori dal periodo giusto.</div>` : ""}
    </li>`;
  }).join("");
  const opz = elencoOrtaggi().filter((o) => !o.frutta).map((o) => [o.id, nomeOrtaggioTesto(o.id), gruppoOrtaggio(o)]);
  return `<section class="carta"><h3 style="margin-top:0">🥕 Cosa coltivare nel ${P.anno}</h3>
    ${righe ? `<ul class="prog-elenco">${righe}</ul>` : `<p class="tenue">L'elenco è vuoto: aggiungi gli ortaggi uno per uno. Per seminare due volte (es. lattuga in primavera e in estate) aggiungilo due volte con date diverse.</p>`}
    <div class="prog-campi" style="align-items:end">
      <label style="flex:1 1 14em">Aggiungi <select id="prog-nuovo"><option value="">— scegli —</option>${htmlOpzioni(opz)}</select></label>
      <button id="prog-aggiungi">＋ Aggiungi</button>
    </div>
    <p class="tenue piccolo">Le distanze partono strette per un orto piccolo (circa ⅘ sulla fila e ¾ tra le file della scheda): cambiale come vuoi. Come vanno le file (di traverso o per lungo) lo scegli in alto per tutte le aiuole, o sotto la proposta aiuola per aiuola.</p>
  </section>`;
}

function htmlProgProposta(P, ris) {
  const carte = ris.letti.map((L) => htmlProgAiuola(L, ris, P)).join("");
  const fuori = ris.fuori.map(({ v, resto }) => `${nomeOrtaggio(v.ortaggioId)}: mancano ${resto} ${v.unita === "file" ? (resto === 1 ? "fila" : "file") : resto === 1 ? "pianta" : "piante"}`);
  return `<section class="carta"><h3 style="margin-top:0">📐 La proposta</h3>
    ${fuori.length ? `<div class="avviso">⚠️ Non c'è posto per tutto: ${fuori.join("; ")}. Stringi le distanze, togli qualche pianta, cambia la data o scegli tu l'aiuola.</div>` : ris.posti.length ? `<div class="bene">✅ Tutto trova posto.</div>` : ""}
    <p class="tenue piccolo">Disegni in scala, visti dall'alto: in alto il fondo dell'aiuola. Le date sono quelle di inizio; la fine è stimata.</p>
    ${carte}
    ${ris.posti.length ? `<div class="riga-bottoni"><button id="prog-accetta">📝 Scrivi nel diario</button></div>
      <p class="tenue piccolo">Scrive le colture «in programma» (con le loro file nella scacchiera dell'aiuola, che diventa a strisce di ${PROG_PASSO} cm) e una concimazione per aiuola. Poi puoi modificarle una per una.</p>` : ""}
  </section>`;
}

const PROG_VERSI = [["traverso", "di traverso (parallele al lato corto)"], ["lungo", "per lungo (parallele al lato lungo)"]];
const PROG_STAGIONI = (anno) => [
  ["🌱 Primavera", new Date(anno, 2, 1, 12), new Date(anno, 4, 31, 12)],
  ["☀️ Estate", new Date(anno, 5, 1, 12), new Date(anno, 7, 31, 12)],
  ["🍂 Autunno", new Date(anno, 8, 1, 12), new Date(anno, 10, 30, 12)],
  ["❄️ Inverno", new Date(anno, 11, 1, 12), new Date(anno + 1, 1, 28, 12)],
];
function htmlProgAiuola(L, ris, P) {
  const { a, g } = L;
  const qui = L.occ.filter((x) => x.posto || x.fisso).sort((x, y) => x.s - y.s || x.da - y.da);
  const nuove = qui.filter((x) => x.posto);
  let autunno = false;
  const disegni = PROG_STAGIONI(P.anno).map(([nome, s, e], k) => {
    const dentro = qui.filter((x) => progInsieme(x, s, e));
    if (k === 2) autunno = dentro.length > 0;
    // Inverno vuoto dopo un autunno con colture: si disegna lo stesso, per ricordarsi di concimare.
    if (!dentro.length && !(k === 3 && autunno)) return "";
    return `<figure class="prog-disegno">${svgProgAiuola(L, dentro, s, e)}<figcaption>${nome}${dentro.length ? "" : "<br>vuota: concima"}</figcaption></figure>`;
  }).join("");
  const righe = qui.map((x) => x.posto
    ? `<li>${nomeOrtaggio(x.id)} · ${progTestoFile(x.posto, g)}<br><span class="tenue">${progTestoDate(x.posto)}</span></li>`
    : `<li class="tenue">${nomeOrtaggio(x.id)} · c'è già${x.da > 0 || x.a < g.L ? ` (${Math.round(x.da)}–${Math.round(x.a)} cm ${progDove(g)})` : ""} · fino a ~${x.e.getFullYear() > 9000 ? "sempre" : fmt(x.e)}</li>`).join("");
  // Cattivi vicini nella stessa aiuola nello stesso periodo.
  const litigi = [];
  for (const x of nuove) for (const y of qui) {
    if (x === y || !progInsieme(x, y.s, y.e) || !nemiciDi(x.id).includes(y.id) || litigi.some((t) => t.includes(x.id) && t.includes(y.id))) continue;
    litigi.push([x.id, y.id]);
  }
  const alte = nuove.filter((x) => ALTE.has(x.id));
  const buchi = progBuchi(L, P.anno).map((b) => {
    const c = progCandidati(L, b, ris.storia);
    const quando = b.e ? `dal ${fmt(b.s)} al ${fmt(b.e)}` : `dal ${fmt(b.s)}`;
    return `<div class="bene piccolo" style="margin:4px 0">↔️ <b>Libero</b> da ${Math.round(b.da)} a ${Math.round(b.a)} cm ${progDove(g)}, ${quando}${c.length ? ": puoi mettere (tocca per aggiungerlo)<br>"
      + c.map((q) => `<button class="chip" data-prog-agg="${a.id}|${q.x.id}|${q.modo}|${aISO(q.d)}|${q.file}">＋ ${icona(q.x)} ${esc(nomeBreve(q.x))} <span class="tenue">${q.file} ${q.file === 1 ? "fila" : "file"}, ${q.modo === "tra" ? "trapianto" : "semina"} dal ${fmt(q.d)}</span></button>`).join("")
      : ": semina un sovescio (senape, facelia, favino) o copri la terra."}</div>`;
  }).join("");
  return `<div class="prog-aiuola">
    <h4>${esc(nomeBreveAiuola(a))} <span class="tenue piccolo">${fmtM(a.larghezza)} × ${fmtM(a.lunghezza)} m${a.pacciamatura === "telo" ? " · telo" : ""}${serraNel(a, P.anno) ? " · serra" : ""} · file ${g.righe ? "orizzontali, contate dal fondo" : "verticali, contate da sinistra"}</span></h4>
    <div class="prog-campi"><label class="piccolo">File <select data-prog-verso="${a.id}">${htmlOpzioni(PROG_VERSI, g.verso)}</select></label>
      <span class="piccolo" style="align-self:center;margin-top:6px">Margini (cm):</span>
      ${PROG_LATI.map(([k, nome]) => `<label class="piccolo">${nome} <input type="number" min="0" max="100" step="1" inputmode="numeric" class="corto" data-prog-margine="${a.id}|${k}" value="${progMargini(a)[k]}"></label>`).join("")}</div>
    ${disegni ? `<div class="prog-disegni">${disegni}</div>` : `<p class="tenue piccolo">Vuota.</p>`}
    ${righe ? `<ul class="piccolo prog-righe">${righe}</ul>` : ""}
    ${alte.length && g.nord ? `<div class="bene piccolo">☀️ ${nomiBrevi(alte.map((x) => x.id))} sul lato nord (${g.righe ? (g.nord === "inizio" ? "il fondo" : "il davanti") : g.nord === "inizio" ? "a sinistra" : "a destra"}), così non fanno ombra.</div>` : ""}
    ${litigi.map(([x, y]) => `<div class="avviso piccolo">⚠️ ${esc(nomeBreve(PER_ID[x]))} e ${esc(nomeBreve(PER_ID[y]))} sono cattivi vicini: se puoi, scegli tu aiuole diverse (menu «Dove»).</div>`).join("")}
    ${buchi}
  </div>`;
}

// Disegno in scala dell'aiuola (cm), in alto il fondo, con le piante di una stagione.
function svgProgAiuola(L, dentro, s, e) {
  const { a, g } = L, W = g.larg, H = g.lung, scala = 170 / Math.max(W, H);
  // Nella stessa striscia due colture della stessa stagione: si disegna quella che ci sta di più.
  const giorni = (x) => giorniTra(new Date(Math.max(x.s, s)), new Date(Math.min(x.e, e)));
  const scelte = [];
  for (const x of [...dentro].sort((p, q) => giorni(q) - giorni(p))) if (!scelte.some((y) => y.da < x.a - 1 && x.da < y.a - 1)) scelte.push(x);
  let h = "";
  const xy = (p, q) => g.righe ? [q, p] : [p, q];
  // Margini dell'aiuola: riquadro tratteggiato.
  const mg = progMargini(a);
  if (mg.sx + mg.dx < W && mg.su + mg.giu < H && (mg.sx || mg.dx || mg.su || mg.giu))
    h += `<rect x="${mg.sx}" y="${mg.su}" width="${W - mg.sx - mg.dx}" height="${H - mg.su - mg.giu}" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3"/>`;
  for (const x of scelte) {
    const o = PER_ID[x.id];
    if (!x.posto) { // coltura che c'era già: fascia grigia con un'icona
      const [x0, y0] = xy(x.da, 0), [x1, y1] = xy(x.a, g.W);
      h += `<rect x="${Math.min(x0, x1)}" y="${Math.min(y0, y1)}" width="${Math.abs(x1 - x0)}" height="${Math.abs(y1 - y0)}" fill="#fff" opacity="0.18"/>`;
      const [cx, cy] = xy((x.da + x.a) / 2, g.W / 2);
      h += iconaSvg(o, cx, cy, Math.min(30, x.a - x.da, g.W));
      continue;
    }
    const v = x.posto.v, lato = Math.max(9, Math.min(v.fila, v.tra, 32) * 0.95);
    const q0 = progDalBordo(v, g.mA), q1 = g.W - progDalBordo(v, g.mB); // dove sta la fila
    const perOgni = progPerOgniFila(x.posto);
    x.posto.file.forEach((p, k) => {
      if (progFitta(v)) {
        const [x0, y0] = xy(p, q0), [x1, y1] = xy(p, q1);
        h += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#9bd17a" stroke-width="3" stroke-dasharray="4 3"/>`;
        for (let q = q0 + 10; q < q1; q += 30) { const [cx, cy] = xy(p, q); h += iconaSvg(o, cx, cy, 12); }
      } else {
        const n = perOgni[k], inizio = (q0 + q1 - (n - 1) * v.fila) / 2; // fila non piena: piante al centro
        for (let j = 0; j < n; j++) { const [cx, cy] = xy(p, inizio + j * v.fila); h += iconaSvg(o, cx, cy, lato); }
      }
    });
  }
  const nord = g.nordDisegno && (() => {
    const [cx, cy] = { su: [W / 2, 9], giu: [W / 2, H - 4], sx: [8, H / 2], dx: [W - 8, H / 2] }[g.nordDisegno];
    return `<text x="${cx}" y="${cy}" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">N</text>`;
  })();
  const fondo = a.pacciamatura === "telo" ? "#3a3a3a" : "#8a6a48";
  return `<svg viewBox="-2 -2 ${W + 4} ${H + 4}" width="${Math.round((W + 4) * scala)}" height="${Math.round((H + 4) * scala)}" role="img" aria-label="${esc(nomeBreveAiuola(a))}">
    <rect x="0" y="0" width="${W}" height="${H}" rx="3" fill="${fondo}" stroke="#5a4330" stroke-width="2"/>${h}${nord || ""}</svg>`;
}

// -----------------------------------------------------------------------------
// Scrivere nel diario e togliere
// -----------------------------------------------------------------------------
function progDaTogliere(chiave) {
  return {
    imp: S.impianti.filter((i) => i.progetto === chiave && !progGiaFatta(i)),
    ev: S.eventi.filter((e) => e.progetto === chiave && daISO(e.data) > oggi()),
  };
}
function progTogli(chiave) {
  const { imp, ev } = progDaTogliere(chiave);
  const via = new Set(imp.map((i) => i.id));
  S.impianti = S.impianti.filter((i) => !via.has(i.id));
  S.eventi = S.eventi.filter((e) => !ev.includes(e));
}
function progAccetta() {
  const P = S.progetto, ris = progCalcola(P), chiave = ris.chiave;
  if (!ris.posti.length) { alert("Non c'è niente da scrivere."); return; }
  const vecchie = progDaTogliere(chiave).imp.length;
  const aiuoleUsate = [...new Set(ris.posti.map((p) => p.aiuolaId))];
  if (!confirm(`Scrivo nel diario del ${P.anno}:\n• ${ris.posti.length} colture in programma\n• ${aiuoleUsate.length} concimazioni\n• la scacchiera delle aiuole a strisce di ${PROG_PASSO} cm${vecchie ? `\n\nSostituisco ${vecchie} colture di questo progetto scritte prima.` : ""}${ris.fuori.length ? `\n\n${ris.fuori.length} ortaggi non trovano tutto il posto.` : ""}`)) return;
  progTogli(chiave);
  cambiaScacchiera(); // le colture che ci sono tengono la loro scacchiera
  const semenzaio = S.aiuole.find((a) => a.semenzaio);
  for (const id of aiuoleUsate) {
    const a = aiuola(id), g = progGeo(a, progVerso(P, a));
    a.righe = g.griglia.righe;
    a.colonne = g.griglia.colonne;
  }
  for (const p of ris.posti) {
    const a = aiuola(p.aiuolaId), g = progGeo(a, progVerso(P, a)), v = p.v;
    const celle = ordinaCelle([...new Set(p.file.map((x) => progCella(g, x)))]);
    const quantita = p.piante != null ? `${p.piante} ${p.piante === 1 ? "pianta" : "piante"}` : `${p.file.length} ${p.file.length === 1 ? "fila" : "file"}`;
    const nota = `Progetto dell'orto ${P.anno}: ${progTestoFile(p, g)}.`;
    const mq = Math.round(((p.a - p.da) * g.W) / 100) / 100;
    const base = { finito: false, ortaggioId: v.ortaggioId, varieta: "", quantita, progetto: chiave, protezione: "" };
    if (v.modo === "sem" && semenzaio) {
      S.impianti.push({ id: nuovoId(), ...base, aiuolaId: semenzaio.id, modo: "sem", data: aISO(progDataSemenzaio(v)), celle: [],
        note: `${nota} Trapianto verso il ${fmt(p.s)} in ${nomeAiuolaId(a.id)}.`,
        pianoAiuola: a.id, pianoCelle: celle, pianoData: aISO(p.s), pianoFascia: [p.da, p.a], pianoRighe: g.righe, pianoMq: mq, ...(v.fine ? { pianoFine: aISO(p.e) } : {}) });
    } else {
      S.impianti.push({ id: nuovoId(), ...base, aiuolaId: a.id, modo: v.modo === "dir" ? "dir" : "tra", data: aISO(p.s), celle,
        griglia: { ...g.griglia }, fascia: [p.da, p.a], fasciaRighe: g.righe, mqProgetto: mq, note: nota, ...(v.fine ? { dataFine: aISO(p.e) } : {}) });
    }
  }
  // Una concimazione per aiuola, come nel piano: prima della prima coltura, per la più esigente dei primi 2 mesi.
  const ordineEsig = { bassa: 0, media: 1, alta: 2 };
  for (const id of aiuoleUsate) {
    const a = aiuola(id), qui = ris.posti.filter((p) => p.aiuolaId === id);
    const primo = qui.map((p) => p.s).sort((x, y) => x - y)[0];
    const presto = qui.filter((p) => giorniTra(primo, p.s) <= 60).map((p) => PER_ID[p.v.ortaggioId]);
    const esig = presto.sort((x, y) => ordineEsig[y.esig] - ordineEsig[x.esig])[0].esig;
    let data = piuGiorni(primo, -giorniPrimaConcime(aISO(primo), false));
    if (data < oggi()) data = oggi();
    const dosi = CONCIMI.filter((c) => c.id !== "letame").map((c) => `${c.nome.split(" (")[0].toLowerCase()} ${fmtKg(c.dose[esig] * mqAiuola(a))}`).join(" oppure ");
    S.eventi.push({ id: nuovoId(), tipo: "concimazione", data: aISO(data), aiuolaId: id, impiantoId: "", kg: null, progetto: chiave,
      testo: `Progetto dell'orto ${P.anno}, prima di ${[...new Set(presto.map((o) => nomeBreve(o)))].join(", ")}: ${dosi}.` });
  }
  P.accettato = aISO(oggi());
  annoDiario = String(P.anno);
  salva_e_ridisegna();
}

function collegaProgetta(root) {
  const P = S.progetto;
  const su = (sel, fn) => root.querySelectorAll(sel).forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); fn(b, e); }));
  el("prog-zona")?.addEventListener("change", (e) => { P.zona = e.target.value; for (const v of P.voci) v.aiuola = ""; salva_e_ridisegna(); });
  el("prog-anno")?.addEventListener("change", (e) => {
    const nuovo = Number(e.target.value), d = nuovo - P.anno;
    for (const v of P.voci) { v.data = aISO(spostaAnni(v.data, d)); if (v.fine) v.fine = aISO(spostaAnni(v.fine, d)); }
    P.anno = nuovo;
    salva_e_ridisegna();
  });
  el("prog-verso")?.addEventListener("change", (e) => { P.verso = e.target.value; delete P.versoAiuole; salva_e_ridisegna(); });
  root.querySelectorAll("[data-prog-margine]").forEach((c) => c.addEventListener("change", () => {
    const [id, lato] = c.dataset.progMargine.split("|"), a = aiuola(id), n = Math.round(Number(String(c.value).replace(",", ".")));
    if (a && n >= 0 && n <= 100) a.margini = { ...progMargini(a), [lato]: n };
    salva_e_ridisegna();
  }));
  root.querySelectorAll("[data-prog-verso]").forEach((c) => c.addEventListener("change", () => {
    P.versoAiuole = { ...(P.versoAiuole || {}), [c.dataset.progVerso]: c.value };
    salva_e_ridisegna();
  }));
  su("#prog-aggiungi", () => {
    const id = el("prog-nuovo").value;
    if (!id) return;
    P.voci.push(progVoceNuova(id, P.anno));
    salva_e_ridisegna();
  });
  su("[data-prog-togli]", (b) => { P.voci = P.voci.filter((v) => v.k !== b.dataset.progTogli); salva_e_ridisegna(); });
  su("[data-prog-agg]", (b) => {
    const [aiuolaId, id, modo, data, file] = b.dataset.progAgg.split("|");
    P.voci.push({ ...progVoceNuova(id, P.anno), aiuola: aiuolaId, modo, data, unita: "file", quanti: Number(file) || 1 });
    salva_e_ridisegna();
  });
  root.querySelectorAll("[data-prog]").forEach((c) => c.addEventListener("change", () => {
    const [k, campo] = c.dataset.prog.split("|");
    const v = P.voci.find((x) => x.k === k);
    if (!v) return;
    if (campo === "bordo") {
      // Vuoto = margine dell'aiuola o bordo della pianta.
      const n = Math.round(Number(String(c.value).replace(",", ".")));
      if (String(c.value).trim() === "") delete v.bordo;
      else if (n >= 0 && n <= 100) v.bordo = n;
    } else if (["quanti", "fila", "tra"].includes(campo)) {
      const n = Math.round(Number(String(c.value).replace(",", ".")));
      if (!(n > 0)) { salva_e_ridisegna(); return; }
      v[campo] = n;
    } else if (campo === "unita" && v.unita !== c.value) {
      // Da piante a file e viceversa: lo stesso spazio.
      const a0 = progAiuole(P.zona)[0], pf = progPerFila(v, a0 ? progGeo(a0, progVerso(P, a0)).W : 120);
      v.quanti = c.value === "file" ? Math.max(1, Math.ceil(v.quanti / pf)) : v.quanti * pf;
      v.unita = c.value;
    } else if (campo === "modo") {
      const prima = v.modo === "dir" ? "dir" : "tra";
      v.modo = c.value;
      if ((c.value === "dir" ? "dir" : "tra") !== prima) v.data = aISO(progPrimaData(PER_ID[v.ortaggioId], c.value, P.anno));
    } else if (campo === "data") {
      if (!c.value) { salva_e_ridisegna(); return; }
      v.data = c.value;
      if (v.fine && v.fine <= v.data) delete v.fine;
    } else if (campo === "fine") {
      // Vuota = torna la fine stimata; prima dell'inizio non vale.
      if (!c.value || c.value === aISO(progFineStimata(v))) delete v.fine;
      else if (c.value > v.data) v.fine = c.value;
      else alert("La fine deve venire dopo l'inizio.");
    } else v[campo] = c.value;
    salva_e_ridisegna();
  }));
  su("#prog-accetta", progAccetta);
  su("#prog-togli", () => {
    const { imp, ev } = progDaTogliere(progChiave(P));
    if (!confirm(`Tolgo dal diario ${imp.length} colture e ${ev.length} concimazioni di questo progetto non ancora fatte.`)) return;
    progTogli(progChiave(P));
    delete P.accettato;
    salva_e_ridisegna();
  });
}
