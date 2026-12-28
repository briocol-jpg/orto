// =============================================================================
// 🌳 Giardino delle piante (dal 1.19): gli alberi e gli arbusti da frutto del
// giardino, ognuno come un'aiuola: cerchio grande quanto la chioma sulla mappa
// (posizione in metri), pagina con età, misure, note, calendario di cura e
// diario. Dati in S.alberi = [{ id, n, specie, varieta, quante, anno, altezza,
// chioma, x, y, vaso, note }]; x, y in metri dall'angolo in alto a sinistra
// della mappa (nord in alto). Le annotazioni sono eventi con alberoId; i lavori
// del calendario segnati con ✅ Fatto sono eventi con giardino = chiave del
// lavoro e alberi = [id]. Trattamenti solo con prodotti ammessi in biologico.
// Caricato prima di app.js (usa le sue funzioni solo quando viene chiamato).
// =============================================================================

const NOME_GIARDINO = "Giardino delle piante";
let spostaAlbero = null; // id della pianta da spostare toccando la mappa

function alberi() {
  if (!Array.isArray(S.alberi)) S.alberi = [];
  return S.alberi;
}
function albero(id) { return alberi().find((a) => a.id === id); }
function alberiOrdinati() { return [...alberi()].sort((p, q) => (Number(p.n) || 0) - (Number(q.n) || 0)); }
function nomeSpecie(a) { return PER_ID[a.specie]?.nome.split(" (")[0] ?? "Pianta"; }
function nomeAlbero(a) {
  return `${a.n} · ${nomeSpecie(a)}${a.varieta ? ` «${a.varieta}»` : ""}${Number(a.quante) > 1 ? ` (${a.quante} piante)` : ""}`;
}
function emojiAlbero(a) { return PER_ID[a.specie]?.emoji ?? "🌳"; }
// Disegni (dal 1.22) per i frutti che non hanno un'emoji giusta (noce, fico,
// susino, caco…): SVG in coordinate da -0.5 a 0.5. Il colore di fichi e susini
// dipende da varietà e note (verde, nero, giallo, rosso). "" = si usa l'emoji.
function coloreFrutto(a, colori, base) {
  const t = `${a.varieta || ""} ${a.note || ""}`.toLowerCase();
  for (const [re, c] of colori) if (re.test(t)) return c;
  return base;
}
function disegnoAlbero(a) {
  const lucido = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".35"/>`;
  const gambo = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 0.05} ${(y1 + y2) / 2} ${x2} ${y2}" stroke="#6b4a24" stroke-width=".06" fill="none" stroke-linecap="round"/>`;
  const foglia = (x, y, rot) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M0 0 C.08 -.1 .25 -.1 .32 0 C.25 .08 .08 .08 0 0Z" fill="#5f9a3a" stroke="#3c6b22" stroke-width=".025"/>`;
  switch (a.specie) {
    case "noce":
      return `<ellipse rx=".4" ry=".45" fill="#c9a064" stroke="#6b4a24" stroke-width=".05"/>
        <path d="M0 -.45 C.07 -.2 -.07 .2 0 .45" stroke="#6b4a24" stroke-width=".05" fill="none"/>
        <path d="M-.3 -.2 q.08 .06 .16 -.04 M-.33 .08 q.1 .07 .19 -.03 M-.24 .3 q.08 .05 .14 -.03 M.12 -.24 q.1 .06 .18 -.02 M.13 .06 q.1 .07 .2 -.02 M.1 .3 q.08 .05 .14 -.02"
          stroke="#7a5530" stroke-width=".035" fill="none"/>${lucido(-0.16, -0.28, 0.08, 0.04)}`;
    case "fico": {
      const [c, b] = coloreFrutto(a, [[/verd|bianc|dottat/, ["#a6c454", "#5e7d1e"]], [/ner|viol|scur/, ["#4e2752", "#2a1230"]]], ["#7d4a7a", "#4a2348"]);
      return `<path d="M0 -.36 C.07 -.3 .1 -.24 .16 -.16 C.42 .04 .42 .46 0 .46 C-.42 .46 -.42 .04 -.16 -.16 C-.1 -.24 -.07 -.3 0 -.36Z" fill="${c}" stroke="${b}" stroke-width=".05"/>
        ${gambo(0, -0.36, 0.04, -0.48)}${lucido(-0.14, 0.12, 0.07, 0.12)}`;
    }
    case "susino": {
      const [c, b] = coloreFrutto(a, [[/giall|oro|mirabol|ramassin/, ["#e6c234", "#957610"]], [/ner|scur/, ["#3d2a5e", "#1e1233"]], [/ross/, ["#b3364e", "#6b1a2a"]]], ["#6c3f8c", "#3b1d55"]);
      return `<ellipse cy=".06" rx=".33" ry=".4" fill="${c}" stroke="${b}" stroke-width=".05"/>
        <path d="M.02 -.32 C.12 -.1 .12 .2 .03 .44" stroke="${b}" stroke-width=".03" fill="none" opacity=".7"/>
        ${gambo(0, -0.33, 0.06, -0.48)}${foglia(0.06, -0.42, -25)}${lucido(-0.15, -0.05, 0.06, 0.12)}`;
    }
    case "caco":
      return `<ellipse cy=".06" rx=".44" ry=".38" fill="#f08a24" stroke="#a5500e" stroke-width=".05"/>
        <path d="M0 -.3 L.2 -.38 L.08 -.22 L.24 -.12 L.04 -.16 L0 0 L-.04 -.16 L-.24 -.12 L-.08 -.22 L-.2 -.38Z" fill="#6b8f2e" stroke="#3e5a16" stroke-width=".025"/>
        ${lucido(-0.2, 0.08, 0.08, 0.1)}`;
    case "melograno":
      return `<circle cy=".06" r=".4" fill="#c0392b" stroke="#771d14" stroke-width=".05"/>
        <path d="M-.12 -.3 L-.14 -.44 L-.05 -.36 L0 -.47 L.05 -.36 L.14 -.44 L.12 -.3Z" fill="#a8302a" stroke="#771d14" stroke-width=".03"/>
        ${lucido(-0.16, -0.06, 0.08, 0.1)}`;
    case "giuggiolo":
      return `${gambo(-0.05, -0.45, -0.15, -0.2)}${gambo(-0.05, -0.45, 0.16, -0.16)}
        <ellipse cx="-.17" cy=".07" rx=".2" ry=".28" fill="#9b3d22" stroke="#5c2010" stroke-width=".04"/>
        <ellipse cx=".18" cy=".12" rx=".2" ry=".28" fill="#b9a24a" stroke="#6f5e1c" stroke-width=".04"/>
        <path d="M.08 .0 q.1 .12 .02 .3" stroke="#9b3d22" stroke-width=".07" fill="none" opacity=".7"/>
        ${lucido(-0.23, -0.02, 0.04, 0.07)}`;
    case "goumi": {
      const bacca = (x, y) => `<ellipse cx="${x}" cy="${y}" rx=".14" ry=".19" fill="#d6312b" stroke="#7d1512" stroke-width=".035"/>
        <circle cx="${x - 0.04}" cy="${y - 0.05}" r=".018" fill="#f6d9c0"/><circle cx="${x + 0.04}" cy="${y + 0.04}" r=".018" fill="#f6d9c0"/><circle cx="${x - 0.02}" cy="${y + 0.09}" r=".015" fill="#f6d9c0"/>`;
      return `${gambo(0, -0.46, -0.2, -0.05)}${gambo(0, -0.46, 0.02, 0.1)}${gambo(0, -0.46, 0.22, -0.06)}${bacca(-0.22, 0.1)}${bacca(0.24, 0.08)}${bacca(0.02, 0.26)}`;
    }
    case "nespolo-giappone": {
      const frutto = (x, y) => `<ellipse cx="${x}" cy="${y}" rx=".17" ry=".2" fill="#f3a93b" stroke="#a5660e" stroke-width=".035"/><circle cx="${x}" cy="${y + 0.17}" r=".025" fill="#7a4a12"/>`;
      return `${gambo(0, -0.46, -0.2, -0.12)}${gambo(0, -0.46, 0.2, -0.12)}${gambo(0, -0.46, 0, 0.06)}${frutto(-0.22, -0.02)}${frutto(0.22, -0.02)}${frutto(0, 0.22)}`;
    }
    case "sambuco": {
      const punti = [];
      for (const [cx, cy] of [[-0.25, 0.05], [0, -0.05], [0.25, 0.05]]) {
        punti.push(`<path d="M0 .42 L${cx} ${cy}" stroke="#b0566a" stroke-width=".045" fill="none"/>`);
        for (const [dx, dy] of [[0, 0], [-0.08, 0.05], [0.08, 0.05], [-0.05, -0.08], [0.05, -0.08], [0, 0.1], [-0.11, -0.03], [0.11, -0.03]])
          punti.push(`<circle cx="${cx + dx}" cy="${cy + dy - 0.08}" r=".05" fill="#1d1426" stroke="#d8d0e0" stroke-width=".02"/>`);
      }
      return punti.join("");
    }
    default: return "";
  }
}
// Icona per le pagine (HTML): il disegno se c'è, altrimenti l'emoji.
function iconaAlbero(a) {
  const d = disegnoAlbero(a);
  return d ? `<svg class="icona-albero" viewBox="-.5 -.5 1 1" aria-hidden="true">${d}</svg>` : emojiAlbero(a);
}
function etaAlbero(a) { return a.anno ? oggi().getFullYear() - Number(a.anno) : null; }
function agrume(a) { return PER_ID[a.specie]?.fam === "rutacee"; }
// Piante che si possono mettere nel giardino: frutti, agrumi e alloro.
function specieGiardino() {
  return ORTAGGI.filter((o) => o.frutta || o.id === "alloro").sort((p, q) => p.nome.localeCompare(q.nome, "it"));
}
// Uva americana (uva fragola, Isabella, Clinton…) e varietà resistenti: pochi trattamenti.
function viteResistente(a) { return a.specie === "vite" && /americ|fragola|isabella|clinto|bac[oò]|piwi|resistent/i.test(`${a.varieta} ${a.note}`); }

// -----------------------------------------------------------------------------
// Calendario di cura
// -----------------------------------------------------------------------------
const RAME_SPOGLIE = new Set(["pesco", "albicocco", "susino", "ciliegio", "amarena", "melo", "pero", "nespolo", "nespolo-giappone", "kiwi", "kiwi-giallo", "gelso"]);
const COCCINIGLIE = new Set(["olivo", "alloro", "pero", "melo", "susino", "albicocco", "pesco", "fico", "caco", "nespolo-giappone", "corbezzolo"]);
const DIRADARE = { melo: [["05-20", "06-20"]], pero: [["05-20", "06-20"]], albicocco: [["05-01", "05-31"]], pesco: [["05-01", "05-31"]], susino: [["05-10", "06-10"]], caco: [["06-20", "07-15"]], "nespolo-giappone": [["03-01", "03-31"]] };
const ARBUSTI_PICCOLI = new Set(["ribes", "lampone", "mora", "mirtillo"]);

// Ogni lavoro: k = chiave, fin = finestre [da, a] (MM-GG, spostate con le brinate
// del luogo come il calendario), per(a, o) = a quali piante serve, testo(a, o).
const SICUREZZA_CHIMICI = "☠️ Usa solo prodotti con la scritta «per uso non professionale» e la pianta indicata in etichetta; dose, numero di trattamenti e giorni di attesa prima della raccolta come in etichetta. Guanti, occhiali e mascherina; giornata senza vento, lontano dall'orto, dall'acqua, da bambini e animali. Mai insetticidi in fioritura: uccidono le api. Le confezioni vuote vanno all'ecocentro.";
function chimiciAttivi() { return Boolean(S.impostazioni?.giardinoChimici); }
const CURE = [
  { k: "rame-autunno", prob: ["bolla-pesco", "corineo", "ticchiolatura", "monilia"], ico: "🧪", nome: "Rame alla caduta delle foglie", tipo: "trattamento", fin: () => [["11-01", "12-10"]],
    per: (a) => RAME_SPOGLIE.has(a.specie),
    testo: () => "Poltiglia bordolese o ossicloruro di rame (ammessi in biologico) su rami e tronco quando sono cadute quasi tutte le foglie, in una giornata senza pioggia: chiude le ferite delle foglie cadute contro bolla, corineo, ticchiolatura, cancri e batteriosi. Usa la dose dell'etichetta, non di più." },
  { k: "cancro", prob: ["carie-legno"], ico: "🩹", nome: "Pulisci le piaghe del cancro del legno", tipo: "lavoro", fin: () => [["11-15", "12-20"], ["02-01", "02-28"]],
    per: (a) => /cancr/i.test(a.note || ""),
    testo: () => "Con un coltello ben affilato togli la corteccia malata fino al legno sano (verde chiaro), taglia i rametti secchi, porta via e brucia tutto. Disinfetta la lama con alcol tra un taglio e l'altro e copri le ferite con mastice o pasta al rame. Poi il rame su tutta la pianta. Se fa ancora tante mele va bene così: si tiene sotto controllo, non si guarisce del tutto." },
  { k: "olio-bianco", prob: ["cocciniglia"], ico: "🫧", nome: "Olio bianco contro le cocciniglie", tipo: "trattamento", fin: () => [["02-01", "03-10"]],
    per: (a) => COCCINIGLIE.has(a.specie) || agrume(a),
    testo: () => "Olio bianco (olio minerale paraffinico) o olio di colza, ammessi in biologico, su rami e tronco a fine inverno, con 5–15 °C e senza gelo nei giorni dopo: soffoca cocciniglie e uova di afidi e acari. Bagna bene anche sotto i rami. Mai insieme allo zolfo né a meno di 3 settimane da un trattamento con zolfo." },
  { k: "rame-inverno", prob: ["bolla-pesco", "corineo"], ico: "🧪", nome: "Rame a fine inverno, gemme gonfie", tipo: "trattamento", fin: () => [["02-10", "03-15"]],
    per: (a) => RAME_SPOGLIE.has(a.specie),
    testo: () => "Secondo rame quando le gemme si gonfiano, prima che si aprano: è il più importante contro la bolla del pesco e il corineo di albicocco, ciliegio e susino. Dopo la fioritura niente più rame sulle drupacee." },
  { k: "rame-olivo", prob: ["occhio-pavone"], ico: "🧪", nome: "Rame sull'olivo (occhio di pavone)", tipo: "trattamento", fin: () => [["03-20", "04-30"], ["10-15", "11-30"]],
    per: (a) => a.specie === "olivo",
    testo: () => "Rame in primavera dopo la potatura e in autunno dopo le prime piogge: protegge le foglie dall'occhio di pavone (macchie tonde con un alone) e chiude i tagli di potatura." },
  { k: "rame-noce", ico: "🧪", nome: "Rame sul noce al germogliamento", tipo: "trattamento", fin: () => [["04-01", "04-30"]],
    per: (a) => a.specie === "noce",
    testo: () => "Rame quando spuntano le foglie, e di nuovo dopo 10–15 giorni se piove molto: contro la batteriosi (macchie nere su foglie e malli) e l'antracnosi." },
  { k: "vite", prob: ["peronospora-vite", "oidio-vite"], ico: "🍇", nome: "Rame e zolfo sulla vite", tipo: "trattamento", fin: () => [["04-25", "07-31"]],
    per: (a) => a.specie === "vite" && !viteResistente(a),
    testo: () => "Dai germogli lunghi 10 cm fino all'invaiatura: rame dopo le piogge forti (peronospora: macchie gialle «d'olio» sopra, muffa bianca sotto) e zolfo ogni 10–15 giorni col bel tempo (oidio: polvere grigia su foglie e acini). Non con più di 30 °C." },
  { k: "vite-resistente", prob: ["peronospora-vite", "oidio-vite"], ico: "🍇", nome: "Controlla la vite (uva americana)", tipo: "lavoro", fin: () => [["05-01", "07-15"]],
    per: (a) => viteResistente(a),
    testo: () => "L'uva americana resiste a peronospora e oidio: di solito non serve trattarla. Guarda le foglie dopo le piogge: solo se vedi macchie gialle con muffa bianca sotto, un rame. Togli i germogli dal piede e quelli in più." },
  { k: "potatura", ico: "✂️", nome: "Potatura", tipo: "lavoro", fin: (a, o) => o?.pot?.length ? o.pot : a.specie === "alloro" ? [["03-15", "04-30"]] : [],
    per: (a, o) => Boolean(o),
    testo: (a, o) => {
      const eta = etaAlbero(a);
      const base = o?.potatura || (a.specie === "alloro" ? "Accorcia i rami troppo lunghi e togli quelli secchi; si può potare anche a fine estate per tenere la forma." : "");
      const extra = eta != null && eta < 4 ? " Pianta giovane: potatura di formazione, leggera, per dare la forma (a vaso o a palmetta)."
        : eta != null && eta >= 40 ? " Pianta vecchia: ringiovaniscila un po' ogni anno, mai più di un quarto della chioma in una volta; togli prima secco, rami malati e incrociati."
        : "";
      return base + extra;
    } },
  { k: "kiwi-verde", ico: "✂️", nome: "Potatura verde del kiwi", tipo: "lavoro", fin: () => [["06-15", "07-31"]],
    per: (a) => a.specie === "kiwi" || a.specie === "kiwi-giallo",
    testo: () => "Cima i tralci con i frutti 6–7 foglie dopo l'ultimo frutto e togli i getti che nascono dal tronco: la luce arriva ai frutti e le gemme per l'anno dopo si formano meglio." },
  { k: "kiwi-fiori", ico: "🌸", nome: "Kiwi: guarda la fioritura", tipo: "lavoro", fin: () => [["05-10", "06-10"]],
    per: (a) => a.specie === "kiwi" || a.specie === "kiwi-giallo",
    testo: () => "Se il kiwi non fa frutti, controlla in fioritura: 1) il maschio fiorisce insieme alle femmine? Se fiorisce prima o dopo, serve un altro maschio di varietà adatta (es. Tomuri per Hayward). 2) Le femmine fanno fiori? Se no, la potatura d'inverno ha tolto i rami giusti: i fiori nascono sui germogli dei tralci dell'anno prima, lascia 8–12 gemme per tralcio. 3) Gelate tardive (germogli anneriti ad aprile) e troppa ombra impediscono la fioritura." },
  { k: "spollonatura", ico: "🌿", nome: "Spollonatura: togli polloni e succhioni", tipo: "lavoro", fin: () => [["06-01", "07-15"]],
    per: (a) => !ARBUSTI_PICCOLI.has(a.specie),
    testo: (a) => (agrume(a) ? "Togli i getti che nascono sotto il punto d'innesto (spine lunghe, foglie diverse): sono del portinnesto selvatico. " : "")
      + "Taglia rasente i rami che nascono dalla base o dalle radici (polloni) e quelli dritti in verticale sulla chioma (succhioni): rubano forza ai frutti. Meglio quando sono ancora verdi e teneri." },
  { k: "concime", ico: "🟤", nome: "Concime di fine inverno", tipo: "concimazione", fin: () => [["02-20", "03-31"]],
    per: (a) => !agrume(a),
    testo: (a, o) => o?.concime || "Compost o letame maturo intorno alla pianta, fino all'ampiezza della chioma, non contro il tronco." },
  { k: "concime-agrumi", prob: ["clorosi-agrumi"], ico: "🟤", nome: "Concime per agrumi", tipo: "concimazione", fin: () => [["03-01", "03-31"], ["05-01", "05-31"], ["07-01", "07-31"]],
    per: (a) => agrume(a),
    testo: () => "Concime organico per agrumi con ferro (foglie gialle con le venature verdi = manca ferro). In vaso annaffia prima e dopo. Niente concime dopo agosto." },
  { k: "diradamento", ico: "✋", nome: "Dirada i frutticini", tipo: "lavoro", fin: (a) => DIRADARE[a.specie] || [],
    per: (a) => Boolean(DIRADARE[a.specie]),
    testo: (a) => a.specie === "nespolo-giappone" ? "Lascia 4–6 frutticini per grappolo: le nespole vengono più grosse."
      : "Quando i frutticini sono grossi come una nocciola togli quelli in più: uno ogni 10–15 cm di ramo (mele e pere uno per mazzetto). Frutti più grossi e la pianta non si stanca (produce anche l'anno dopo)." },
  { k: "carpocapsa", prob: ["carpocapsa"], ico: "🪤", nome: "Trappole per la carpocapsa (il verme)", tipo: "trattamento", fin: () => [["04-15", "05-20"]],
    per: (a) => ["melo", "pero", "noce"].includes(a.specie),
    testo: () => "Appendi una trappola a feromoni per pianta: dice quando volano le farfalline. In biologico contro le larve: virus della granulosi (CpGV) alla schiusa delle uova; a giugno una fascia di cartone ondulato intorno al tronco (le larve ci si nascondono: toglila e bruciala ad agosto). Raccogli sempre i frutti caduti." },
  { k: "mosca-ciliegie", prob: ["suzukii"], ico: "🪤", nome: "Mosca delle ciliegie e Drosophila", tipo: "trattamento", fin: () => [["05-01", "06-20"]],
    per: (a) => ["ciliegio", "amarena"].includes(a.specie),
    testo: (a) => "Trappole gialle adesive quando le ciliegie cambiano colore; se la pianta è piccola, rete anti-insetto. Raccogli appena mature e non lasciare ciliegie marce sotto la pianta." + (/maggio|precoc/i.test(`${a.varieta} ${a.note}`) ? " Le ciliegie di maggio maturano presto e di solito sfuggono alla mosca." : "") },
  { k: "mosca-olivo", prob: ["mosca-olivo"], ico: "🪤", nome: "Mosca delle olive", tipo: "trattamento", fin: () => [["07-01", "09-30"]],
    per: (a) => a.specie === "olivo",
    testo: () => "Trappole a feromoni o bottiglie con esca (acqua, aceto e un po' di zucchero) da luglio. In biologico il caolino (argilla bianca) spruzzato sulla chioma: la mosca non riconosce le olive. Ripeti dopo le piogge forti." },
  { k: "agrumi-riparo", ico: "🧣", nome: "Metti al riparo gli agrumi in vaso", tipo: "lavoro", fin: () => [["11-01", "11-30"]],
    per: (a) => agrume(a) && a.vaso,
    testo: () => "Quando di notte si scende sotto i 3–5 °C: in serra fredda, veranda o un locale luminoso a 5–12 °C (non in casa al caldo). Se restano fuori, tessuto non tessuto in due strati e vaso avvolto." },
  { k: "agrumi-fuori", ico: "☀️", nome: "Riporta fuori gli agrumi in vaso", tipo: "lavoro", fin: () => [["04-15", "05-15"]],
    per: (a) => agrume(a) && a.vaso,
    testo: () => "Finite le gelate, all'aperto: i primi giorni all'ombra, poi al sole. Ogni 2–3 anni rinvaso con terriccio per agrumi." },
  { k: "agrumi-copri", ico: "🧣", nome: "Copri gli agrumi in piena terra", tipo: "lavoro", fin: () => [["12-01", "02-28"]],
    per: (a) => agrume(a) && !a.vaso,
    testo: () => "Nelle notti sotto −2 °C coprili col tessuto non tessuto (anche due strati) e pacciama la base con foglie o paglia. Toglilo di giorno col sole." },
  // Non biologici (dal 1.23): solo se l'utente spunta «☠️ Proponi anche
  // trattamenti non biologici» (S.impostazioni.giardinoChimici). Nessun nome di
  // prodotto o principio attivo (le autorizzazioni cambiano): si rimanda
  // all'etichetta dei prodotti per uso non professionale.
  { k: "ticchiolatura-sintesi", prob: ["ticchiolatura"], ico: "☠️🧪", nome: "Fungicida di sintesi contro la ticchiolatura", tipo: "trattamento", chimico: true, fin: () => [["03-20", "05-31"]],
    per: (a) => ["melo", "pero"].includes(a.specie),
    testo: () => "Contro la ticchiolatura (macchie scure su foglie e frutti, frutti spaccati e deformi): dalla rottura delle gemme a fine maggio, prima delle piogge, ogni 7–10 giorni nei periodi piovosi. Su meli e peri vecchi o di varietà delicate è il trattamento che fa più differenza. " + SICUREZZA_CHIMICI },
  { k: "monilia-sintesi", prob: ["monilia"], ico: "☠️🧪", nome: "Fungicida di sintesi contro la monilia", tipo: "trattamento", chimico: true, fin: () => [["03-01", "04-20"]],
    per: (a) => ["albicocco", "ciliegio", "amarena", "susino", "pesco"].includes(a.specie),
    testo: () => "Contro la monilia (fiori e rametti che seccano di colpo, frutti marci con muffa grigia a cerchi): a inizio e a piena fioritura se piove. È un fungicida, ma in fioritura tratta di sera, quando le api non volano. " + SICUREZZA_CHIMICI },
  { k: "afidi-sintesi", prob: ["afidi"], ico: "☠️🐛", nome: "Insetticida di sintesi contro gli afidi", tipo: "trattamento", chimico: true, fin: () => [["04-20", "05-31"]],
    per: (a) => ["melo", "pero", "susino", "ciliegio", "amarena", "albicocco", "pesco"].includes(a.specie),
    testo: () => "Solo dopo la fioritura, quando sono caduti tutti i petali, e solo se le colonie di afidi (foglie accartocciate piene di pidocchi) sono tante: spesso coccinelle, sirfidi e uccelli bastano, e l'insetticida uccide anche loro. " + SICUREZZA_CHIMICI },
  { k: "carpocapsa-sintesi", prob: ["carpocapsa"], ico: "☠️🐛", nome: "Insetticida di sintesi contro la carpocapsa", tipo: "trattamento", chimico: true, fin: () => [["05-20", "07-31"]],
    per: (a) => ["melo", "pero", "noce"].includes(a.specie),
    testo: () => "Contro le larve della carpocapsa (il «verme» nella mela): 7–10 giorni dopo che le trappole a feromoni hanno preso più farfalline (di solito più di 2–3 a settimana per trappola). La seconda generazione arriva a luglio. Senza trappole si tratta alla cieca: mettile. " + SICUREZZA_CHIMICI },
  { k: "mosca-ciliegie-sintesi", prob: ["suzukii"], ico: "☠️🐛", nome: "Insetticida di sintesi contro la mosca delle ciliegie", tipo: "trattamento", chimico: true, fin: () => [["05-15", "06-20"]],
    per: (a) => ["ciliegio", "amarena"].includes(a.specie) && !/maggio|precoc/i.test(`${a.varieta || ""} ${a.note || ""}`),
    testo: () => "Quando le ciliegie passano da verdi a gialline, solo sulle varietà di giugno e luglio (quelle di maggio di solito sfuggono alla mosca). I giorni di attesa scritti in etichetta devono finire prima della raccolta: se non ci stai dentro, non trattare. " + SICUREZZA_CHIMICI },
  { k: "mosca-olivo-sintesi", prob: ["mosca-olivo"], ico: "☠️🐛", nome: "Insetticida di sintesi contro la mosca delle olive", tipo: "trattamento", chimico: true, fin: () => [["07-15", "09-30"]],
    per: (a) => a.specie === "olivo",
    testo: () => "Solo se nelle trappole le mosche sono tante o trovi olive punte (un puntino scuro con un alone): con poche olive per casa spesso basta il caolino. Rispetta i giorni di attesa prima della raccolta. " + SICUREZZA_CHIMICI },
  { k: "raccolta", ico: "🧺", nome: "Raccolta", tipo: "raccolto", fin: (a, o) => o?.rac || [],
    per: (a, o) => Boolean(o?.rac?.length),
    testo: (a, o) => o?.note ? o.note : "" },
];

// Le finestre di un lavoro per una pianta, nell'anno (inizio e fine come Date).
function finestreCura(c, a, anno) {
  const o = PER_ID[a.specie];
  return c.fin(a, o).map(([da, fino]) => ({ inizio: sposta(da, anno), fine: fino < da ? sposta(fino, anno + 1) : sposta(fino, anno) }));
}
function cureDi(a) {
  const o = PER_ID[a.specie];
  return CURE.filter((c) => (!c.chimico || chimiciAttivi()) && c.per(a, o));
}
// Il lavoro è già segnato come fatto in quella finestra?
function curaFatta(c, a, f) {
  const da = aISO(piuGiorni(f.inizio, -20)), fino = aISO(f.fine);
  return S.eventi.some((e) => e.giardino === c.k && (e.alberi || []).includes(a.id) && e.data >= da && e.data <= fino);
}
// Lavori da fare adesso o nei prossimi giorni, raggruppati per lavoro e periodo (per «Da fare»).
function promemoriaGiardino(anticipo = ANTICIPO_PROMEMORIA) {
  const ora = oggi(), limite = piuGiorni(ora, anticipo), gruppi = new Map();
  for (const a of alberiOrdinati()) {
    for (const c of cureDi(a)) {
      if (c.k === "raccolta") continue; // la raccolta si vede nella pagina della pianta
      for (const anno of [ora.getFullYear() - 1, ora.getFullYear()]) {
        for (const f of finestreCura(c, a, anno)) {
          if (f.inizio > limite || f.fine < ora || curaFatta(c, a, f)) continue;
          const chiave = `${c.k}|${aISO(f.inizio)}`;
          if (!gruppi.has(chiave)) gruppi.set(chiave, { c, f, alberi: [] });
          gruppi.get(chiave).alberi.push(a);
        }
      }
    }
  }
  return [...gruppi.values()].map(({ c, f, alberi: lista }) => ({
    data: f.inizio > ora ? f.inizio : ora, ico: c.ico, titolo: `${c.nome} · 🌳 giardino`,
    dove: lista.map(nomeAlbero).join(", "), testo: `fino al ${fmt(f.fine)} · dettagli in 🌳 ${NOME_GIARDINO}`, spiega: c.testo(lista[0], PER_ID[lista[0].specie]),
    giardino: c.k, alberiId: lista.map((a) => a.id).join(","), malattie: malattieCura(c, lista),
  }));
}
// Malattie collegate a un lavoro (dal 1.24): solo quelle che la guida 🩺 dà per
// almeno una di queste piante. [{ id, nome, specie }]
function malattieCura(c, lista) {
  const fuori = [];
  for (const id of c.prob || []) {
    const a = lista.find((x) => problemiDi(x.specie).some((p) => p.id === id));
    const p = PROBLEMI.find((x) => x.id === id);
    if (a && p) fuori.push({ id, nome: p.nome, specie: a.specie });
  }
  return fuori;
}
function htmlLinkMalattie(m) {
  return m.length ? `<p class="piccolo" style="margin:4px 0">🩺 Com'è fatta: ${m.map((x) => `<button type="button" class="link" data-malattia="${x.id}" data-specie="${x.specie}">${esc(x.nome)}</button>`).join(" · ")}</p>` : "";
}
function segnaCuraFatta(k, ids) {
  const c = CURE.find((x) => x.k === k);
  const lista = ids.split(",").map(albero).filter(Boolean);
  if (!c || !lista.length) return;
  S.eventi.push({ id: nuovoId(), tipo: c.tipo === "raccolto" ? "lavoro" : c.tipo, data: aISO(oggi()), aiuolaId: "", impiantoId: "", kg: null,
    giardino: k, alberi: lista.map((a) => a.id), testo: `🌳 ${c.nome}: ${lista.map(nomeAlbero).join(", ")}` });
}

// -----------------------------------------------------------------------------
// Gelo e agrumi del giardino (dal 1.40): nel meteo di Oggi, per ogni agrume il
// primo giorno in cui la minima prevista si avvicina a quanto regge (°C, pianta
// adulta e sana). In vaso le radici gelano prima: avviso 3 °C sopra la soglia;
// in piena terra 1 °C sopra; già al riparo solo se si scende a −5 °C.
// -----------------------------------------------------------------------------
const REGGE_AGRUMI = { limone: 0, bergamotto: 0, cedro: 0, lime: 5, arancio: -2, pompelmo: -2, mandarino: -3, calamondino: -3, chinotto: -3, kumquat: -5, "arancio-amaro": -6 };
function reggeAgrume(a) { return REGGE_AGRUMI[a.specie] ?? (PER_ID[a.specie]?.rustico ? -6 : -2); }
// Messo al riparo quest'inverno (✅ «Metti al riparo») e non ancora riportato fuori?
function agrumeAlRiparo(a) {
  const da = aISO(statoAgrumi().inizio);
  const ultimo = (k) => S.eventi.filter((e) => e.giardino === k && (e.alberi || []).includes(a.id) && e.data >= da).map((e) => e.data).sort().pop() || "";
  const riparo = ultimo("agrumi-riparo");
  return Boolean(riparo) && ultimo("agrumi-fuori") < riparo;
}
function avvisiGeloAgrumi(g) {
  const agrumi = (S.alberi || []).filter(agrume);
  if (!agrumi.length || !g?.time) return [];
  const giorni = new Map(); // indice del giorno → { vaso, riparo, terra }
  for (const a of agrumi) {
    const regge = reggeAgrume(a), alRiparo = a.vaso && agrumeAlRiparo(a);
    const soglia = alRiparo ? -5 : a.vaso ? regge + 3 : regge + 1;
    const k = g.temperature_2m_min.findIndex((m) => m != null && m <= soglia);
    if (k < 0) continue;
    if (!giorni.has(k)) giorni.set(k, { vaso: [], riparo: [], terra: [] });
    giorni.get(k)[alRiparo ? "riparo" : a.vaso ? "vaso" : "terra"].push(a);
  }
  return [...giorni.entries()].sort((p, q) => p[0] - q[0]).map(([k, x]) => {
    const d = daISO(g.time[k]), min = g.temperature_2m_min[k];
    const minDopo = Math.min(...g.temperature_2m_min.slice(k).filter((m) => m != null));
    const quando = k === 0 ? "Oggi" : k === 1 ? "Domani" : `${GIORNI[d.getDay()]} ${d.getDate()}`;
    const nomi = (l) => esc(l.map(nomeAlbero).join(", "));
    const righe = [];
    if (x.vaso.length) righe.push(`in vaso <b>${nomi(x.vaso)}</b>: ${x.vaso.length > 1 ? "mettili" : "mettilo"} al riparo (veranda, serra fredda o scale luminose a 5–12 °C, non in casa al caldo) oppure ${x.vaso.length > 1 ? "coprili" : "coprilo"} con due strati di tessuto non tessuto e avvolgi il vaso. <button type="button" class="piccolo" data-gelo-riparo="${x.vaso.map((a) => a.id).join(",")}">✅ ${x.vaso.length > 1 ? "Li ho messi" : "L'ho messo"} al riparo</button>`);
    if (x.riparo.length) righe.push(`al riparo <b>${nomi(x.riparo)}</b>: controlla che dove stanno non geli.`);
    if (x.terra.length) righe.push(`in piena terra <b>${nomi(x.terra)}</b>: la sera tessuto non tessuto sulla chioma (anche due strati) e paglia o foglie alla base; toglilo di giorno col sole.`);
    return `<div class="pericolo">🍋 ${quando}: minima ${Math.round(min)} °C${minDopo < min - 0.5 ? ` (fino a ${Math.round(minDopo)} °C nei giorni dopo)` : ""}. Agrumi del giardino ${righe.join("<br>")}</div>`;
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-gelo-riparo]");
  if (!b) return;
  e.preventDefault();
  segnaCuraFatta("agrumi-riparo", b.dataset.geloRiparo);
  salva_e_ridisegna();
});

// -----------------------------------------------------------------------------
// Mappa vista dall'alto
// -----------------------------------------------------------------------------
// Foto dall'alto sotto la mappa (dal 1.20): scelta dall'utente, resta solo su
// questo dispositivo in una chiave a parte di localStorage (non in S, per non
// appesantire le copie). { img: dataURL JPEG, rapporto: altezza/larghezza,
// x, y: centro in metri, larghezza: metri, rot: gradi }. Si sposta nel file
// delle piante (📤 / 📥) per passarla dal PC al telefono.
// Una foto per ogni orto (profilo): la chiave segue quella dell'orto; per il
// mio orto resta «ilmioorto.sfondoGiardino» (com'era nel 1.20–1.22).
function chiaveSfondo(chiaveOrto = CHIAVE) {
  return chiaveOrto === "ilmioorto.v1" ? "ilmioorto.sfondoGiardino" : chiaveOrto + ".sfondoGiardino";
}
let sfondoCache;
function sfondoGiardino() {
  if (sfondoCache === undefined) {
    try { sfondoCache = JSON.parse(localStorage.getItem(chiaveSfondo())) || null; } catch { sfondoCache = null; }
  }
  return sfondoCache;
}
// Copie dell'orto (dal 1.23): «Invia copia» e «Scarica copia» ci mettono anche
// la foto dall'alto (campo sfondoGiardino, fuori da S); ripristino e orto
// ricevuto la rimettono nella sua chiave e la tolgono dai dati.
function conSfondo(dati) {
  const sf = sfondoGiardino();
  return sfondoValido(sf) ? { ...dati, sfondoGiardino: sf } : dati;
}
function separaSfondo(dati, chiaveOrto = CHIAVE) {
  const sf = dati?.sfondoGiardino;
  if (dati) delete dati.sfondoGiardino;
  if (!sfondoValido(sf)) return dati;
  try { localStorage.setItem(chiaveSfondo(chiaveOrto), JSON.stringify(sf)); } catch { alert("Non c'è spazio sul telefono per la foto dall'alto del giardino: il resto dell'orto c'è."); }
  if (chiaveOrto === CHIAVE) sfondoCache = undefined;
  return dati;
}
function salvaSfondo(sf) {
  try {
    if (sf) localStorage.setItem(chiaveSfondo(), JSON.stringify(sf)); else localStorage.removeItem(chiaveSfondo());
    sfondoCache = sf;
    return true;
  } catch (e) {
    alert("Non c'è spazio per salvare la foto sul telefono: prova con una foto più piccola (ritagliata sul giardino).");
    return false;
  }
}
function sfondoValido(x) {
  return x && typeof x.img === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(x.img)
    && [x.rapporto, x.x, x.y, x.larghezza].every((v) => Number.isFinite(Number(v))) && Number(x.larghezza) > 0;
}
function limitiAlberi(lista) {
  const r = (a) => Math.max(0.6, (Number(a.chioma) || 3) / 2);
  return {
    minX: Math.min(0, ...lista.map((a) => (Number(a.x) || 0) - r(a))) - 1,
    minY: Math.min(0, ...lista.map((a) => (Number(a.y) || 0) - r(a))) - 1,
    maxX: Math.max(...lista.map((a) => (Number(a.x) || 0) + r(a))) + 2,
    maxY: Math.max(...lista.map((a) => (Number(a.y) || 0) + r(a))) + 1,
  };
}
// Riduce la foto (lato lungo al massimo 1600 px) e la trasforma in JPEG.
function leggiFotoSfondo(file) {
  return new Promise((ok, ko) => {
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      let lato = 1600, img;
      const tela = document.createElement("canvas");
      do {
        const k = Math.min(1, lato / Math.max(im.naturalWidth, im.naturalHeight));
        tela.width = Math.round(im.naturalWidth * k); tela.height = Math.round(im.naturalHeight * k);
        tela.getContext("2d").drawImage(im, 0, 0, tela.width, tela.height);
        img = tela.toDataURL("image/jpeg", 0.78);
        lato -= 300;
      } while (img.length > 1500000 && lato > 600);
      URL.revokeObjectURL(url);
      ok({ img, rapporto: tela.height / tela.width });
    };
    im.onerror = () => { URL.revokeObjectURL(url); ko(new Error("non è un'immagine")); };
    im.src = url;
  });
}

const MAPPA_MINIMA = 20; // metri
function htmlMappaGiardino(evidenzia) {
  const lista = alberiOrdinati();
  if (!lista.length) return "";
  const r = (a) => Math.max(0.6, (Number(a.chioma) || 3) / 2);
  // Riquadro della mappa (dal 1.37): le piante, più la foto dall'alto (fino a 10 m
  // oltre le piante), almeno MAPPA_MINIMA metri per lato: con una pianta sola
  // il riquadro era di pochi metri e N, «5 m» e numeri venivano enormi.
  const piante = limitiAlberi(lista);
  let { minX, minY, maxX, maxY } = piante;
  const sf = sfondoGiardino();
  if (sfondoValido(sf)) {
    const L = Number(sf.larghezza), H = L * Number(sf.rapporto), g = (Number(sf.rot) || 0) * Math.PI / 180;
    const mx = (Math.abs(L * Math.cos(g)) + Math.abs(H * Math.sin(g))) / 2, my = (Math.abs(L * Math.sin(g)) + Math.abs(H * Math.cos(g))) / 2;
    minX = Math.min(minX, Math.max(Number(sf.x) - mx, piante.minX - 10)); maxX = Math.max(maxX, Math.min(Number(sf.x) + mx, piante.maxX + 10));
    minY = Math.min(minY, Math.max(Number(sf.y) - my, piante.minY - 10)); maxY = Math.max(maxY, Math.min(Number(sf.y) + my, piante.maxY + 10));
  }
  if (maxX - minX < MAPPA_MINIMA) { const d = (MAPPA_MINIMA - (maxX - minX)) / 2; minX -= d; maxX += d; }
  if (maxY - minY < MAPPA_MINIMA) { const d = (MAPPA_MINIMA - (maxY - minY)) / 2; minY -= d; maxY += d; }
  const w = maxX - minX, h = maxY - minY;
  let foto = "";
  if (sfondoValido(sf)) {
    const L = Number(sf.larghezza), H = L * Number(sf.rapporto), cx = Number(sf.x), cy = Number(sf.y);
    foto = `<image href="${sf.img}" x="${cx - L / 2}" y="${cy - H / 2}" width="${L}" height="${H}" preserveAspectRatio="none"
      transform="rotate(${Number(sf.rot) || 0} ${cx} ${cy})"/>`;
  }
  const griglia = [];
  for (let x = Math.ceil(minX / 5) * 5; x <= maxX; x += 5) griglia.push(`<line x1="${x}" y1="${minY}" x2="${x}" y2="${maxY}"/>`);
  for (let y = Math.ceil(minY / 5) * 5; y <= maxY; y += 5) griglia.push(`<line x1="${minX}" y1="${y}" x2="${maxX}" y2="${y}"/>`);
  const cerchi = lista.map((a) => {
    const x = Number(a.x) || 0, y = Number(a.y) || 0, rr = r(a), fs = Math.min(2.4, Math.max(1, rr * 0.9));
    const da = cureDi(a).some((c) => [oggi().getFullYear() - 1, oggi().getFullYear()].some((anno) => finestreCura(c, a, anno)
      .some((f) => c.k !== "raccolta" && f.inizio <= piuGiorni(oggi(), ANTICIPO_PROMEMORIA) && f.fine >= oggi() && !curaFatta(c, a, f))));
    return `<a href="#giardino/${a.id}" data-albero-mappa="${a.id}"><title>${esc(nomeAlbero(a))}</title>
      <circle cx="${x}" cy="${y}" r="${rr}" class="chioma${a.vaso ? " vaso" : ""}${evidenzia === a.id ? " scelta" : ""}"/>
      ${disegnoAlbero(a) ? `<g transform="translate(${x} ${y}) scale(${fs})">${disegnoAlbero(a)}</g>` : `<text x="${x}" y="${y + fs * 0.35}" font-size="${fs}" text-anchor="middle">${emojiAlbero(a)}</text>`}
      <text x="${x}" y="${y - rr - 0.25}" font-size="1" text-anchor="middle" class="numero">${esc(String(a.n))}${da ? " 🔔" : ""}</text></a>`;
  }).join("");
  return `<svg class="mappa-giardino${foto ? " con-foto" : ""}" viewBox="${minX} ${minY - 1} ${w} ${h + 1}" style="width:100%;height:auto;aspect-ratio:${w} / ${h + 1}" role="img" aria-label="Mappa del giardino">
    ${foto}<g class="griglia">${griglia.join("")}</g>${cerchi}
    <g transform="translate(${maxX - 1.2} ${minY + 0.6})"><text font-size="1.1" text-anchor="middle">N</text><path d="M0 0.6 L0.5 2.2 L-0.5 2.2 Z" fill="#b22"/></g>
    <g transform="translate(${minX + 1} ${maxY - 0.6})"><line x1="0" y1="0" x2="5" y2="0" stroke="#333" stroke-width="0.15"/><text x="2.5" y="-0.3" font-size="0.9" text-anchor="middle">5 m</text></g>
  </svg>`;
}

let sfondoAperto = false; // pannello «Foto dall'alto» aperto
let passoSfondo = 1;      // metri (o gradi) per ogni tocco delle frecce

// Barra per allineare la foto (dal 1.29): sopra la mappa, resta in vista
// scorrendo (sticky sotto la testata), si vede col pannello «Foto dall'alto» aperto.
function htmlBarraAllinea() {
  const sf = sfondoGiardino();
  if (!sfondoAperto || !sfondoValido(sf)) return "";
  const n = (v) => (Math.round(Number(v) * 10) / 10).toLocaleString("it-IT");
  const bt = (campo, verso, testo, titolo) => `<button class="piccolo secondario" data-sfondo="${campo}" data-verso="${verso}" title="${titolo}">${testo}</button>`;
  return `<div class="barra-allinea">
    <span class="gruppo"><span class="tenue">Passo</span>${[0.2, 1, 5].map((p) => `<button class="chip${passoSfondo === p ? " attiva" : ""}" data-passo-sfondo="${p}">${n(p)}</button>`).join("")}</span>
    <span class="gruppo" title="Ingrandisce o rimpicciolisce tutta la foto">🔍 Zoom ${bt("larghezza", -1, "➖", "rimpicciolisci")}${bt("larghezza", 1, "➕", "ingrandisci")}</span>
    <span class="gruppo" title="Solo da sinistra a destra">↔️ Larghezza ${bt("largo", -1, "➖", "stringi")}${bt("largo", 1, "➕", "allarga")}</span>
    <span class="gruppo" title="Solo dall'alto in basso (foto inclinate, 3D)">↕️ Altezza ${bt("altezza", -1, "➖", "schiaccia")}${bt("altezza", 1, "➕", "allunga")}</span>
    <span class="gruppo">${bt("x", -1, "⬅️", "foto a sinistra")}${bt("y", -1, "⬆️", "foto in su")}${bt("y", 1, "⬇️", "foto in giù")}${bt("x", 1, "➡️", "foto a destra")}</span>
    <span class="gruppo">${bt("rot", -1, "↺", "gira in senso antiorario")}${bt("rot", 1, "↻", "gira in senso orario")}<span class="tenue">${n(sf.rot || 0)}°</span></span>
    <span class="tenue misura">${n(sf.larghezza)} × ${n(sf.larghezza * sf.rapporto)} m</span>
    <button class="piccolo" id="allinea-fine">✔ Fine</button>
  </div>`;
}
function htmlPannelloSfondo() {
  const sf = sfondoGiardino();
  const ok = sfondoValido(sf);
  const n = (v) => (Math.round(Number(v) * 10) / 10).toLocaleString("it-IT");
  return `<details class="sfondo-giardino"${sfondoAperto ? " open" : ""}><summary>🛰️ Foto dall'alto sotto la mappa${ok ? " ✓" : ""}</summary>
    ${ok ? `<p class="tenue piccolo" style="margin:6px 0">Allinea la foto con le piante: prima lo <b>zoom</b> (ingrandisce o rimpicciolisce tutta la foto: la riga «5 m» in basso a sinistra deve essere lunga come 5 m sulla foto); se serve correggi con <b>larghezza</b> o <b>altezza</b> (per le foto inclinate, 3D); poi sposta la foto finché un albero sicuro sta sotto il suo cerchio. Dopo sistema le altre piante con <b>📍 Sposta sulla mappa</b>. Con la foto dal satellite o la 2D di Google lo zoom è già giusto: basta spostarla.</p>
      <p class="piccolo" style="margin:6px 0">👆 I comandi per allineare la foto sono nella barra <b>sopra la mappa</b>; quando hai finito tocca <b>✔ Fine</b>.</p>
      <div class="riga-bottoni">
        <button class="secondario" data-satellite="gps">🛰️ Satellite dove sono (GPS)</button>
        ${S.impostazioni.lat != null ? `<button class="secondario" data-satellite="orto">🛰️ Satellite alla posizione dell'orto</button>` : ""}
        <button class="secondario" id="sfondo-cambia">📷 Cambia foto</button>
        <button class="secondario" id="sfondo-togli">🗑️ Togli la foto</button>
      </div>
      ${htmlGoogleGiardino()}`
    : `<p class="piccolo" style="margin:6px 0">Puoi mettere sotto i cerchi una foto vera del giardino vista dall'alto. La foto resta solo su questo telefono o PC e non viene mandata a nessuno.</p>
      <p class="piccolo" style="margin:6px 0"><b>Dal PC, la foto più nitida:</b> tocca <b>🌍 Foto da Google Maps</b>, centra il giardino e fotografalo: l'app lo mette sotto la mappa già alla misura giusta.</p>
      ${htmlGoogleGiardino()}
      <p class="piccolo" style="margin:6px 0"><b>Dal telefono, in giardino:</b> mettiti in mezzo al giardino col telefono e tocca <b>🛰️ Satellite dove sono</b>. L'app scarica la foto dal satellite della zona (da Esri World Imagery, gratuita) già alla scala giusta: poi la sposti con le frecce finché gli alberi stanno sotto i cerchi.</p>
      <div class="riga-bottoni">
        <button data-satellite="gps">🛰️ Satellite dove sono (GPS)</button>
        ${S.impostazioni.lat != null ? `<button class="secondario" data-satellite="orto">🛰️ Satellite alla posizione dell'orto</button>` : ""}
      </div>
      <p class="piccolo" style="margin:10px 0 4px">Oppure usa una tua foto dello schermo:</p>
      <ol class="piccolo" style="margin:4px 0 8px 1.2em;padding:0">
        <li>Sul PC apri Google Maps, metti la vista <b>Satellite</b> e cerca il giardino.</li>
        <li>Se la vista è inclinata (3D), tocca <b>2D</b> e poi la bussola, così il nord sta in alto e la foto è dritta dall'alto.</li>
        <li>Ingrandisci finché il giardino riempie lo schermo, con la riga della scala in basso a destra visibile.</li>
        <li>Fai una foto dello schermo (tasto Stamp) e ritagliala sul giardino.</li>
      </ol>
      <button class="secondario" id="sfondo-cambia">📷 Scegli la foto</button>`}
  </details>`;
}

// 🔢 Rinumera (dal 1.21): a file dall'alto (nord) in basso; in ogni fila da
// destra a sinistra. Una fila raccoglie le piante col centro entro FILA_M metri
// dalla prima della fila. Aggiorna anche i nomi scritti nei testi del diario.
const FILA_M = 4;
function ordineRinumera() {
  const perY = [...alberi()].sort((p, q) => (Number(p.y) || 0) - (Number(q.y) || 0));
  const file = [];
  for (const a of perY) {
    const f = file[file.length - 1];
    if (f && (Number(a.y) || 0) - (Number(f[0].y) || 0) <= FILA_M) f.push(a); else file.push([a]);
  }
  return file.flatMap((f) => f.sort((p, q) => (Number(q.x) || 0) - (Number(p.x) || 0)));
}
function rinumeraPiante() {
  const ordine = ordineRinumera();
  if (!ordine.length) return;
  const cambia = ordine.filter((a, i) => String(a.n) !== String(i + 1));
  if (!cambia.length) { alert("Le piante sono già numerate in quest'ordine."); return; }
  if (!confirm(`Rinumero le ${ordine.length} piante come si legge la mappa: a file dall'alto in basso, ogni fila da destra a sinistra (la n. 1 è quella più in alto a destra).\n\nCambiano numero ${cambia.length} piante. Il diario resta collegato a ogni pianta.`)) return;
  const vecchi = new Map(ordine.map((a) => [a.id, nomeAlbero(a)]));
  ordine.forEach((a, i) => { a.n = i + 1; });
  const escRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const e of S.eventi || []) {
    const ids = [e.alberoId, ...(Array.isArray(e.alberi) ? e.alberi : [])].filter((id) => vecchi.has(id));
    if (!ids.length || typeof e.testo !== "string") continue;
    let t = e.testo;
    for (const id of ids) t = t.replace(new RegExp("(^|[^0-9])" + escRe(vecchi.get(id)), "g"), `$1\u0000${id}\u0000`);
    e.testo = t.replace(/\u0000([^\u0000]+)\u0000/g, (_, id) => nomeAlbero(albero(id)));
  }
  salva_e_ridisegna();
}

// 🛰️ Foto dal satellite (dal 1.25): immagini Esri World Imagery, gratuite con la
// citazione della fonte (scritta sulla foto). Google Maps non si può: serve una
// chiave a pagamento. Zoom 19 (circa 0,2 m per punto in Lombardia): la larghezza
// in metri è esatta, quindi la foto va solo spostata, non ingrandita.
const SATELLITE_FONTE = "Esri, Maxar, Earthstar Geographics e GIS User Community";
function tegolaSatellite(z, x, y) {
  return new Promise((ok) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => ok(im);
    im.onerror = () => ok(null);
    im.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
  });
}
async function fotoSatellite(lat, lon, metri) {
  const z = 19, T = 256, n = 2 ** z;
  const mpp = 156543.03392 * Math.cos(lat * Math.PI / 180) / n; // metri per punto
  const lato = Math.min(1600, Math.max(400, Math.round(metri / mpp)));
  const s = Math.sin(lat * Math.PI / 180);
  const px = (lon + 180) / 360 * n * T;
  const py = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n * T;
  const x0 = Math.round(px - lato / 2), y0 = Math.round(py - lato / 2);
  const tela = document.createElement("canvas");
  tela.width = tela.height = lato;
  const g = tela.getContext("2d");
  g.fillStyle = "#777"; g.fillRect(0, 0, lato, lato);
  const lavori = [];
  for (let tx = Math.floor(x0 / T); tx <= Math.floor((x0 + lato - 1) / T); tx++)
    for (let ty = Math.floor(y0 / T); ty <= Math.floor((y0 + lato - 1) / T); ty++)
      lavori.push(tegolaSatellite(z, tx, ty).then((im) => { if (im) g.drawImage(im, tx * T - x0, ty * T - y0); return Boolean(im); }));
  const esiti = await Promise.all(lavori);
  if (esiti.filter(Boolean).length < esiti.length / 2) throw new Error("non arrivano le immagini dal satellite (c'è internet?)");
  const fs = Math.max(11, Math.round(lato / 90));
  g.font = `${fs}px sans-serif`;
  const testo = "Foto: " + SATELLITE_FONTE;
  g.fillStyle = "rgba(255,255,255,.75)";
  g.fillRect(0, lato - fs * 1.6, g.measureText(testo).width + fs, fs * 1.6);
  g.fillStyle = "#222"; g.fillText(testo, fs / 2, lato - fs * 0.45);
  let q = 0.8, img;
  do { img = tela.toDataURL("image/jpeg", q); q -= 0.1; } while (img.length > 1500000 && q > 0.35);
  return { img, rapporto: 1, larghezza: Math.round(lato * mpp * 100) / 100 };
}
function sfondoDalSatellite(bottone, daGPS) {
  if (sfondoValido(sfondoGiardino()) && !confirm("Metto la foto dal satellite al posto della foto dall'alto di adesso?")) return;
  const lista = alberi();
  const { minX, minY, maxX, maxY } = limitiAlberi(lista.length ? lista : [{ x: 10, y: 10, chioma: 3 }]);
  const metri = Math.max(80, Math.max(maxX - minX, maxY - minY) + 40);
  const testo = bottone.textContent;
  const fine = () => { bottone.disabled = false; bottone.textContent = testo; };
  bottone.disabled = true;
  const scarica = async (lat, lon) => {
    bottone.textContent = "🛰️ Scarico le foto…";
    try {
      const f = await fotoSatellite(lat, lon, metri);
      sfondoAperto = true;
      if (salvaSfondo({ ...f, x: (minX + maxX) / 2, y: (minY + maxY) / 2, rot: 0 })) disegna(); else fine();
    } catch (e) { alert("Non riesco a prendere la foto dal satellite: " + e.message); fine(); }
  };
  if (!daGPS) { scarica(Number(S.impostazioni.lat), Number(S.impostazioni.lon)); return; }
  if (!navigator.geolocation) { alert("Questo browser non dà accesso al GPS."); fine(); return; }
  bottone.textContent = "📍 Cerco la posizione…";
  navigator.geolocation.getCurrentPosition(
    (p) => {
      if (p.coords.accuracy > 50 && !confirm(`Il GPS è preciso solo a ${Math.round(p.coords.accuracy)} m: la foto potrebbe essere spostata. Continuo lo stesso?`)) { fine(); return; }
      scarica(p.coords.latitude, p.coords.longitude);
    },
    (e) => { alert("Posizione non disponibile: " + e.message + ". Controlla che la localizzazione sia attiva e che il sito abbia il permesso."); fine(); },
    { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 },
  );
}

// 🌍 Foto da Google Maps (dal 1.26): la finestrella che Google dà con «Condividi →
// Incorpora una mappa» (senza chiave), vista satellite, zoom e centro decisi
// dall'app (un velo sopra impedisce di trascinarla, così scala e centro sono noti).
// «📸 Fotografa» usa la condivisione della scheda (getDisplayMedia, solo PC: i
// telefoni non la hanno), ritaglia l'interno della finestrella (GOOGLE_BORDO px
// per lato, dove ci sono i bottoni di Google) e la mette come foto dall'alto.
let googleAperto = false;
const GOOGLE_BORDO = 56;
function geoGoogle() {
  const imp = S.impostazioni;
  const g = imp.giardinoGeo;
  if (g && Number.isFinite(g.lat) && Number.isFinite(g.lon)) return g;
  return imp.lat != null ? { lat: Number(imp.lat), lon: Number(imp.lon), z: 19 } : null;
}
function mppGoogle(g) { return 156543.03392 * Math.cos(g.lat * Math.PI / 180) / 2 ** g.z; }
function htmlGoogleGiardino() {
  const g = geoGoogle();
  const puoFoto = Boolean(navigator.mediaDevices?.getDisplayMedia);
  if (!googleAperto) return `<div class="riga-bottoni"><button class="secondario" id="google-apri">🌍 Foto da Google Maps${puoFoto ? "" : " (vedi)"}</button></div>`;
  const centro = g ? `${g.lat.toFixed(6)},${g.lon.toFixed(6)}` : "45.85,9.39";
  return `<div class="google-giardino">
      <p class="piccolo" style="margin:6px 0">Centra il giardino con le frecce e ingrandisci con ➕ finché il giardino riempie il riquadro (la mappa di Google non si trascina: così l'app sa la misura giusta). Il riquadro tratteggiato è la parte che diventa la foto.${puoFoto ? " Poi tocca <b>📸 Fotografa</b>: il browser chiede quale scheda condividere, scegli <b>questa scheda</b>." : " <b>Su questo dispositivo la fotografia non si può fare</b> (i telefoni non lo permettono alle pagine web): falla dal PC e passa la foto col file delle piante."}</p>
      <div class="google-cornice"><iframe src="https://maps.google.com/maps?ll=${centro}&z=${g ? g.z : 15}&t=k&output=embed" title="Google Maps, vista satellite" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div class="google-velo"><div class="google-mirino" style="inset:${GOOGLE_BORDO}px"></div></div></div>
      <form class="comandi-sfondo" id="google-cerca">
        <input id="google-indirizzo" value="${esc(googleIndirizzo)}" placeholder="Indirizzo: via, numero, paese" style="flex:1;min-width:14em">
        <button class="piccolo">🔎 Cerca</button>
        <button type="button" class="piccolo secondario" id="google-gps">📍 Dove sono (GPS)</button>
      </form>
      <div class="comandi-sfondo">
        <span>Sposta</span>
        <button class="piccolo secondario" data-google="o" title="a sinistra">⬅️</button>
        <button class="piccolo secondario" data-google="n" title="in su">⬆️</button>
        <button class="piccolo secondario" data-google="s" title="in giù">⬇️</button>
        <button class="piccolo secondario" data-google="e" title="a destra">➡️</button>
        <span style="min-width:0">Zoom ${g ? g.z : 15}</span>
        <button class="piccolo secondario" data-google="meno">➖</button>
        <button class="piccolo secondario" data-google="piu">➕</button>
      </div>
      <div class="riga-bottoni">
        ${puoFoto && g ? `<button id="google-foto">📸 Fotografa (2D, già in scala)</button>` : ""}
        ${g ? `<a class="bottone secondario" target="_blank" rel="noopener" href="https://www.google.com/maps/@${g.lat.toFixed(6)},${g.lon.toFixed(6)},${Math.max(80, Math.round(mppGoogle(g) * 700))}a,35y,0h,45t/data=!3m1!1e3">🧭 Vista 3D: apri Google Maps</a>` : ""}
        ${puoFoto ? `<button class="secondario" id="google-foto-scheda">📸 Fotografa la scheda di Google (3D)</button>` : ""}
        <button class="secondario" id="google-chiudi">✖ Chiudi</button>
      </div>
      ${puoFoto ? `<p class="tenue piccolo">Per il 3D: tocca <b>🧭 Vista 3D</b>, Google Maps si apre già inclinato (se resta dritto: in basso a sinistra «Livelli» → «Altro» → accendi «Visualizzazione globo», poi tieni premuto Ctrl e trascina col mouse per inclinare); centra il giardino, torna qui e tocca <b>📸 Fotografa la scheda di Google</b>: scegli la scheda di Google Maps, poi ritaglia il giardino col mouse. La foto 3D va allineata a mano con ➖ ➕ come una foto tua.</p>` : ""}
      <p class="tenue piccolo">Immagini © Google. La foto resta solo su questo dispositivo, per uso personale.</p>
    </div>`;
}
let googleIndirizzo = "";
async function cercaIndirizzoGoogle(testo) {
  googleIndirizzo = testo.trim();
  if (!googleIndirizzo) return;
  try {
    const r = await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(googleIndirizzo));
    const d = await r.json();
    if (!d.length) { alert("Non trovo questo indirizzo. Prova a scrivere via, numero e paese, o usa 📍 Dove sono."); return; }
    S.impostazioni.giardinoGeo = { lat: Number(d[0].lat), lon: Number(d[0].lon), z: geoGoogle()?.z || 19 };
    salva(); disegna();
  } catch { alert("Non riesco a cercare l'indirizzo: c'è internet?"); }
}
// Ritaglio a mano (per la foto 3D di un'altra scheda): il riquadro si disegna
// trascinando col mouse o col dito. Restituisce un canvas o null.
function ritagliaImmagine(tela) {
  return new Promise((fine) => {
    const v = document.createElement("div");
    v.className = "ritaglio-foto";
    v.innerHTML = `<p class="piccolo">Trascina col mouse un riquadro intorno al giardino (senza i bottoni di Google), poi tocca ✔.</p>
      <div class="ritaglio-area"><img alt=""><div class="ritaglio-riquadro" hidden></div></div>
      <div class="riga-bottoni"><button id="rit-ok">✔ Usa il riquadro</button><button class="secondario" id="rit-tutta">Tutta l'immagine</button><button class="secondario" id="rit-no">✖ Annulla</button></div>`;
    document.body.append(v);
    const img = v.querySelector("img"), riq = v.querySelector(".ritaglio-riquadro"), area = v.querySelector(".ritaglio-area");
    img.src = tela.toDataURL("image/jpeg", 0.9);
    let r = null, inizio = null;
    const punto = (e) => { const b = img.getBoundingClientRect(); return [Math.min(Math.max(e.clientX - b.left, 0), b.width), Math.min(Math.max(e.clientY - b.top, 0), b.height)]; };
    const mostra = () => { if (!r) return; riq.hidden = false; Object.assign(riq.style, { left: img.offsetLeft + r.x + "px", top: img.offsetTop + r.y + "px", width: r.w + "px", height: r.h + "px" }); };
    area.addEventListener("pointerdown", (e) => { e.preventDefault(); area.setPointerCapture(e.pointerId); inizio = punto(e); r = null; riq.hidden = true; });
    area.addEventListener("pointermove", (e) => { if (!inizio) return; const p = punto(e);
      r = { x: Math.min(p[0], inizio[0]), y: Math.min(p[1], inizio[1]), w: Math.abs(p[0] - inizio[0]), h: Math.abs(p[1] - inizio[1]) }; mostra(); });
    area.addEventListener("pointerup", () => { inizio = null; });
    const chiudi = (x) => { v.remove(); fine(x); };
    v.querySelector("#rit-no").onclick = () => chiudi(null);
    v.querySelector("#rit-tutta").onclick = () => chiudi(tela);
    v.querySelector("#rit-ok").onclick = () => {
      if (!r || r.w < 20 || r.h < 20) { alert("Prima trascina un riquadro sull'immagine."); return; }
      const k = tela.width / img.clientWidth, out = document.createElement("canvas");
      out.width = Math.round(r.w * k); out.height = Math.round(r.h * k);
      out.getContext("2d").drawImage(tela, r.x * k, r.y * k, r.w * k, r.h * k, 0, 0, out.width, out.height);
      chiudi(out);
    };
  });
}
async function fotografaSchedaGoogle() {
  let flusso;
  try { flusso = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false }); } catch { return; }
  let tela;
  try {
    const video = document.createElement("video");
    video.muted = true; video.srcObject = flusso;
    await video.play();
    await new Promise((ok) => setTimeout(ok, 500));
    tela = document.createElement("canvas");
    tela.width = video.videoWidth; tela.height = video.videoHeight;
    tela.getContext("2d").drawImage(video, 0, 0);
  } catch (e) { alert("Non riesco a fare la foto: " + e.message); return; }
  finally { flusso.getTracks().forEach((t) => t.stop()); }
  const pezzo = await ritagliaImmagine(tela);
  if (!pezzo) return;
  if (sfondoValido(sfondoGiardino()) && !confirm("Metto questa foto al posto della foto dall'alto di adesso? (la posizione e la misura di adesso restano: poi la sistemi con ➖ ➕)")) return;
  const k = Math.min(1, 1600 / Math.max(pezzo.width, pezzo.height));
  const out = document.createElement("canvas");
  out.width = Math.round(pezzo.width * k); out.height = Math.round(pezzo.height * k);
  const c = out.getContext("2d");
  c.drawImage(pezzo, 0, 0, out.width, out.height);
  const fs = Math.max(11, Math.round(out.width / 90));
  c.font = `${fs}px sans-serif`;
  c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(0, out.height - fs * 1.6, c.measureText("Immagini © Google").width + fs, fs * 1.6);
  c.fillStyle = "#222"; c.fillText("Immagini © Google", fs / 2, out.height - fs * 0.45);
  let q = 0.82, img;
  do { img = out.toDataURL("image/jpeg", q); q -= 0.1; } while (img.length > 1500000 && q > 0.35);
  const vecchio = sfondoGiardino();
  const lista = alberi();
  const { minX, minY, maxX, maxY } = limitiAlberi(lista.length ? lista : [{ x: 10, y: 10, chioma: 3 }]);
  const base = sfondoValido(vecchio) ? vecchio : { x: (minX + maxX) / 2, y: (minY + maxY) / 2, larghezza: Math.round(maxX - minX), rot: 0 };
  googleAperto = false; sfondoAperto = true;
  if (salvaSfondo({ ...base, img, rapporto: out.height / out.width })) disegna();
}
function muoviGoogle(verso) {
  const g = { ...(geoGoogle() || { lat: 45.85, lon: 9.39, z: 15 }) };
  const passo = mppGoogle(g) * 120; // circa un quarto della finestrella
  if (verso === "piu") g.z = Math.min(21, g.z + 1);
  else if (verso === "meno") g.z = Math.max(14, g.z - 1);
  else {
    const dLat = passo / 111320, dLon = passo / (111320 * Math.cos(g.lat * Math.PI / 180));
    if (verso === "n") g.lat += dLat; if (verso === "s") g.lat -= dLat;
    if (verso === "e") g.lon += dLon; if (verso === "o") g.lon -= dLon;
  }
  S.impostazioni.giardinoGeo = g;
  salva(); disegna();
}
function googleSulGPS() {
  if (!navigator.geolocation) { alert("Questo browser non dà accesso al GPS."); return; }
  navigator.geolocation.getCurrentPosition(
    (p) => { S.impostazioni.giardinoGeo = { lat: p.coords.latitude, lon: p.coords.longitude, z: geoGoogle()?.z || 19 }; salva(); disegna(); },
    (e) => alert("Posizione non disponibile: " + e.message),
    { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 },
  );
}
async function fotografaGoogle() {
  const g = geoGoogle();
  const cornice = document.querySelector(".google-cornice");
  if (!g || !cornice) return;
  if (sfondoValido(sfondoGiardino()) && !confirm("Metto la foto di Google Maps al posto della foto dall'alto di adesso?")) return;
  let flusso;
  try {
    flusso = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: "browser" }, audio: false, preferCurrentTab: true, selfBrowserSurface: "include" });
  } catch { return; } // annullato
  const traccia = flusso.getVideoTracks()[0];
  try {
    if (traccia.getSettings().displaySurface && traccia.getSettings().displaySurface !== "browser")
      throw new Error("hai scelto lo schermo o una finestra: bisogna scegliere «questa scheda»");
    const video = document.createElement("video");
    video.muted = true; video.srcObject = flusso;
    await video.play();
    cornice.scrollIntoView({ block: "center" });
    const mirino = cornice.querySelector(".google-mirino");
    mirino.style.visibility = "hidden";
    await new Promise((ok) => setTimeout(ok, 900)); // la barra «stai condividendo» può spostare la pagina
    const kx = video.videoWidth / window.innerWidth, ky = video.videoHeight / window.innerHeight;
    if (!kx || Math.abs(kx - ky) / kx > 0.08) throw new Error(`non è questa scheda: bisogna scegliere «questa scheda» (${video.videoWidth}×${video.videoHeight} contro ${window.innerWidth}×${window.innerHeight})`);
    const r = cornice.getBoundingClientRect(), B = GOOGLE_BORDO;
    const w = r.width - 2 * B, h = r.height - 2 * B;
    const k = Math.min(1, 1600 / (w * kx));
    const tela = document.createElement("canvas");
    tela.width = Math.round(w * kx * k); tela.height = Math.round(h * ky * k);
    const c = tela.getContext("2d");
    c.drawImage(video, (r.left + B) * kx, (r.top + B) * ky, w * kx, h * ky, 0, 0, tela.width, tela.height);
    mirino.style.visibility = "";
    const fs = Math.max(11, Math.round(tela.width / 90));
    c.font = `${fs}px sans-serif`;
    c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(0, tela.height - fs * 1.6, c.measureText("Immagini © Google").width + fs, fs * 1.6);
    c.fillStyle = "#222"; c.fillText("Immagini © Google", fs / 2, tela.height - fs * 0.45);
    let q = 0.82, img;
    do { img = tela.toDataURL("image/jpeg", q); q -= 0.1; } while (img.length > 1500000 && q > 0.35);
    const lista = alberi();
    const { minX, minY, maxX, maxY } = limitiAlberi(lista.length ? lista : [{ x: 10, y: 10, chioma: 3 }]);
    googleAperto = false; sfondoAperto = true;
    if (salvaSfondo({ img, rapporto: tela.height / tela.width, x: (minX + maxX) / 2, y: (minY + maxY) / 2, larghezza: Math.round(w * mppGoogle(g) * 100) / 100, rot: 0 })) disegna();
  } catch (e) {
    alert("Non riesco a fare la foto: " + e.message);
  } finally {
    flusso.getTracks().forEach((t) => t.stop());
  }
}

function scegliFotoSfondo() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    try {
      const { img, rapporto } = await leggiFotoSfondo(file);
      const vecchio = sfondoGiardino();
      let nuovo;
      if (sfondoValido(vecchio)) nuovo = { ...vecchio, img, rapporto };
      else {
        const { minX, minY, maxX, maxY } = limitiAlberi(alberi().length ? alberi() : [{ x: 10, y: 10, chioma: 3 }]);
        nuovo = { img, rapporto, x: (minX + maxX) / 2, y: (minY + maxY) / 2, larghezza: Math.round(maxX - minX), rot: 0 };
      }
      sfondoAperto = true;
      if (salvaSfondo(nuovo)) disegna();
    } catch (e) {
      alert("Non riesco a leggere la foto: " + e.message);
    }
  });
  input.click();
}

let timerSfondo = null;
function muoviSfondo(campo, verso) {
  const sf = sfondoGiardino();
  if (!sfondoValido(sf)) return;
  if (campo === "larghezza") sf.larghezza = Math.max(2, Number(sf.larghezza) + verso * passoSfondo);
  else if (campo === "largo") {
    const H = Number(sf.larghezza) * Number(sf.rapporto);
    sf.larghezza = Math.max(2, Number(sf.larghezza) * (1 + verso * (passoSfondo === 0.2 ? 0.01 : passoSfondo === 1 ? 0.03 : 0.1)));
    sf.rapporto = H / sf.larghezza;
  } else if (campo === "altezza") sf.rapporto = Math.max(0.05, Number(sf.rapporto) * (1 + verso * (passoSfondo === 0.2 ? 0.01 : passoSfondo === 1 ? 0.03 : 0.1)));
  else if (campo === "rot") sf.rot = (Number(sf.rot) || 0) + verso * (passoSfondo === 0.2 ? 0.5 : passoSfondo === 1 ? 2 : 10);
  else sf[campo] = Number(sf[campo]) + verso * passoSfondo;
  sf.rot = Math.round((((Number(sf.rot) || 0) + 540) % 360 - 180) * 10) / 10;
  sfondoCache = sf;
  disegna();
  clearTimeout(timerSfondo);
  timerSfondo = setTimeout(() => salvaSfondo(sfondoCache), 500);
}

// -----------------------------------------------------------------------------
// Pagine
// -----------------------------------------------------------------------------
function htmlSceltaOrtiGiardino() {
  return `<div class="scelta-orto">
    <button class="chip" data-vai-orto="">Tutti</button>
    <button class="chip attiva">🌳 ${NOME_GIARDINO}</button>
    ${zone().map((z) => `<button class="chip" data-vai-orto="${esc(z)}">${esc(z)}</button>`).join("")}</div>`;
}

function vistaGiardino(param) {
  if (param && albero(param)) return vistaAlbero(albero(param));
  const lista = alberiOrdinati();
  const daFare = promemoriaGiardino();
  const daSpostare = spostaAlbero && albero(spostaAlbero);
  return `<div class="riga" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h2>🌳 ${NOME_GIARDINO}</h2></div>
    ${htmlSceltaOrtiGiardino()}
    ${lista.length ? `<section class="carta">
      <h3 style="margin-top:0">Vista dall'alto</h3>
      ${daSpostare ? `<div class="avviso">📍 Tocca sulla mappa il punto dove sta <b>${esc(nomeAlbero(daSpostare))}</b>. <button class="piccolo secondario" id="giardino-annulla-sposta">Annulla</button></div>` : ""}
      ${htmlBarraAllinea()}
      ${htmlMappaGiardino(spostaAlbero)}
      <p class="tenue piccolo">Ogni cerchio è grande quanto la chioma; il nord è in alto, i quadretti sono di 5 m. 🔔 = c'è un lavoro da fare. Tocca una pianta per aprirla.</p>
      <div class="riga-bottoni" style="align-items:center">
        <select id="giardino-chi" style="width:auto;flex:1;min-width:10em">${lista.map((a) => `<option value="${a.id}">${esc(nomeAlbero(a))}</option>`).join("")}</select>
        <button class="secondario" id="giardino-sposta">📍 Sposta sulla mappa</button>
        <button class="secondario" id="giardino-rinumera" title="Numeri in ordine come si legge la mappa: a file dall'alto in basso, ogni fila da destra a sinistra">🔢 Rinumera le piante</button>
      </div>
      ${htmlPannelloSfondo()}</section>`
    : `<section class="carta"><p style="margin-top:0">Qui metti gli alberi e gli arbusti da frutto del giardino (e gli agrumi in vaso): ognuno ha il suo posto sulla mappa, l'età, le note, il calendario di cura (potatura, spollonatura, trattamenti biologici, concime, diradamento, raccolta) e il diario dei lavori.</p>
      <p class="tenue">Comincia con <b>＋ Nuova pianta</b>, oppure carica un elenco già pronto con <b>📥 Carica piante da file</b>.</p></section>`}
    ${daFare.length ? `<section class="carta promemoria"><h3 style="margin-top:0">🔔 Da fare nel giardino</h3>
      <ul class="elenco">${daFare.map((v) => `<li><div class="riga"><span><b>${v.ico} ${esc(v.titolo.replace(" · 🌳 giardino", ""))}</b> <span class="tenue">· ${quandoTesto(v.data)}</span>
        <br><span class="tenue piccolo">${esc(v.dove)}</span><br><span class="tenue piccolo">${esc(v.testo.split(" · ")[0])}</span>
        <details><summary class="piccolo">come si fa</summary><p class="piccolo" style="margin:4px 0">${esc(v.spiega)}</p>${htmlLinkMalattie(v.malattie || [])}</details></span>
        <span><button class="piccolo" data-giardino="${v.giardino}" data-alberi="${v.alberiId}">✅ Fatto</button></span></div></li>`).join("")}</ul></section>` : ""}
    ${lista.map((a) => {
      const eta = etaAlbero(a);
      return `<a class="carta" href="#giardino/${a.id}" style="display:block;color:inherit;text-decoration:none">
        <div class="riga" style="display:flex;justify-content:space-between;gap:8px"><b>${iconaAlbero(a)} ${esc(nomeAlbero(a))}</b>
        <span class="tenue piccolo">${esc([eta != null ? `${eta} anni` : "", a.altezza ? `alto ${a.altezza} m` : "", a.chioma ? `chioma ${a.chioma} m` : "", a.vaso ? "in vaso" : ""].filter(Boolean).join(" · "))}</span></div>
        ${a.note ? `<div class="tenue piccolo">${esc(a.note)}</div>` : ""}</a>`;
    }).join("")}
    <div class="riga-bottoni">
      <button id="giardino-nuovo">＋ Nuova pianta</button>
      <button class="secondario" id="giardino-carica">📥 Carica piante da file</button>
      ${lista.length ? `<button class="secondario" id="giardino-salva">📤 Salva piante e mappa in un file</button>` : ""}
      ${lista.length ? `<button class="elimina" id="giardino-svuota">🗑️ Elimina tutte le piante</button>` : ""}
    </div>
    <label class="piccolo" style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" id="giardino-chimici"${chimiciAttivi() ? " checked" : ""} style="width:auto;margin-top:3px">
      <span><b>☠️ Proponi anche trattamenti non biologici</b> (fungicidi e insetticidi di sintesi, segnati col teschio ☠️)</span></label>
    <p class="tenue piccolo">${chimiciAttivi()
      ? "Oltre ai trattamenti ammessi in biologico (rame, zolfo, olio bianco, caolino, virus della granulosi, trappole) compaiono quelli di sintesi, col ☠️: usali solo quando i biologici non bastano. Leggi sempre l'etichetta. Le date si spostano con le brinate del tuo luogo."
      : "I trattamenti proposti usano solo prodotti ammessi in agricoltura biologica (rame, zolfo, olio bianco, caolino, virus della granulosi, trappole). Leggi sempre l'etichetta. Le date si spostano con le brinate del tuo luogo."}</p>`;
}

function vistaAlbero(a) {
  const o = PER_ID[a.specie], eta = etaAlbero(a), anno = oggi().getFullYear(), fra12 = piuGiorni(oggi(), 365);
  // I prossimi 12 mesi: le finestre in corso o che cominciano entro un anno.
  const cure = cureDi(a).flatMap((c) => [anno - 1, anno, anno + 1].flatMap((y) => finestreCura(c, a, y)).filter((f) => f.fine >= oggi() && f.inizio < fra12).map((f) => ({ c, f })))
    .sort((p, q) => p.f.inizio - q.f.inizio);
  const righe = cure.map(({ c, f }) => {
    const fatta = curaFatta(c, a, f);
    const stato = fatta ? `<span class="bene piccolo" style="padding:1px 6px">✅ fatto</span>`
      : f.inizio <= oggi() && f.fine >= oggi() ? `<span class="avviso piccolo" style="padding:1px 6px">adesso</span>` : "";
    return `<li><b>${c.ico} ${esc(c.nome)}</b> <span class="tenue">· ${fmt(f.inizio)}${f.inizio.getFullYear() !== anno ? " " + f.inizio.getFullYear() : ""} – ${fmt(f.fine)}${f.fine.getFullYear() !== anno ? " " + f.fine.getFullYear() : ""}</span> ${stato}
      <details><summary class="piccolo">come si fa</summary><p class="piccolo" style="margin:4px 0">${esc(c.testo(a, o))}</p>${htmlLinkMalattie(malattieCura(c, [a]))}</details></li>`;
  }).join("");
  const eventi = S.eventi.filter((e) => e.alberoId === a.id || (e.alberi || []).includes(a.id)).sort((p, q) => q.data.localeCompare(p.data));
  const kg = eventi.reduce((t, e) => t + (e.tipo === "raccolto" && e.kg && e.alberoId === a.id ? e.kg : 0), 0);
  return `<p><a href="#giardino">← ${NOME_GIARDINO}</a></p>
    <h2>${iconaAlbero(a)} ${esc(nomeAlbero(a))}</h2>
    <section class="carta">
      <p style="margin-top:0">${esc([o?.latino, eta != null ? `circa ${eta} anni (piantato nel ${a.anno})` : "", a.altezza ? `alto ${a.altezza} m` : "", a.chioma ? `chioma larga ${a.chioma} m` : "", a.vaso ? "in vaso" : "in piena terra"].filter(Boolean).join(" · "))}</p>
      ${a.note ? `<p class="avviso" style="margin:0 0 8px">📝 ${esc(a.note)}</p>` : ""}
      <div class="riga-bottoni" style="margin-bottom:0">
        <button class="secondario" id="albero-modifica" data-albero="${a.id}">✏️ Modifica</button>
        <button class="secondario" id="albero-annota" data-albero="${a.id}">＋ Annotazione</button>
        <button class="secondario" id="albero-duplica" data-albero="${a.id}">⧉ Duplica pianta</button>
        ${o ? `<button class="secondario" data-ortaggio="${o.id}">📖 Scheda ${esc(nomeSpecie(a).toLowerCase())}</button>` : ""}
      </div>
    </section>
    <section class="carta"><h3 style="margin-top:0">📅 Calendario di cura (prossimi 12 mesi)</h3>
      ${righe ? `<ul class="elenco">${righe}</ul>` : `<p class="tenue">Nessun lavoro particolare per questa pianta.</p>`}
      <p class="tenue piccolo">Quando hai fatto un lavoro toccalo ✅ Fatto in 🔔 Da fare (in ☀️ Oggi o nella pagina del giardino): resta nel diario della pianta.</p></section>
    <section class="carta"><h3 style="margin-top:0">📓 Diario della pianta</h3>
      ${kg ? `<p class="bene">🧺 Raccolto in tutto: <b>${String(Math.round(kg * 10) / 10).replace(".", ",")} kg</b></p>` : ""}
      ${eventi.length ? `<ul class="elenco">${eventi.map((e) => `<li><b>${esc(TIPI_EVENTO[e.tipo] ?? e.tipo)}</b> <span class="tenue">· ${fmt(daISO(e.data))} ${e.data.slice(0, 4)}</span>${e.kg ? ` · ${String(e.kg).replace(".", ",")} kg` : ""}
        <br><span class="piccolo">${esc(e.testo || "")}</span> ${e.alberoId === a.id ? `<button class="piccolo secondario" data-annota-modifica="${e.id}">✏️</button>` : ""}</li>`).join("")}</ul>`
        : `<p class="tenue">Ancora niente. Con ＋ Annotazione segni potature, trattamenti, raccolti (in kg) e osservazioni.</p>`}
    </section>`;
}

// -----------------------------------------------------------------------------
// Moduli
// -----------------------------------------------------------------------------
// modello (dal 1.24, «⧉ Duplica pianta»): pianta nuova con gli stessi dati di
// un'altra (senza note), numero nuovo, posizione accanto; salvata, si sceglie
// il posto toccando la mappa.
function moduloAlbero(a, modello = null) {
  const nuovo = !a;
  const b = a ?? (modello ? { ...modello, note: "", x: (Number(modello.x) || 0) + (Number(modello.chioma) || 3), n: undefined } : null);
  const prossimo = Math.max(0, ...alberi().map((x) => Number(x.n) || 0)) + 1;
  modulo({
    titolo: modello ? `Copia di ${nomeAlbero(modello)}` : nuovo ? "Nuova pianta del giardino" : `Modifica ${nomeAlbero(a)}`,
    campi: [
      { id: "specie", etichetta: "Che pianta è", tipo: "select", opzioni: [["", "— scegli —"], ...specieGiardino().map((o) => [o.id, `${o.emoji} ${o.nome}`])], valore: b?.specie ?? "", richiesto: true },
      { id: "varieta", etichetta: "Varietà (facoltativo, es. Golden, Durone, uva americana)", valore: b?.varieta ?? "" },
      { id: "n", etichetta: "Numero sulla mappa", tipo: "number", valore: b?.n ?? prossimo, richiesto: true },
      { id: "quante", etichetta: "Quante piante in questo posto (es. 2 allori vicini)", tipo: "number", valore: b?.quante ?? 1 },
      { id: "anno", etichetta: "Anno in cui è stata piantata (anche circa)", tipo: "number", valore: b?.anno ?? "" },
      { id: "altezza", etichetta: "Altezza in metri (circa)", tipo: "number", passo: "0.5", valore: b?.altezza ?? "" },
      { id: "chioma", etichetta: "Larghezza della chioma in metri (circa)", tipo: "number", passo: "0.5", valore: b?.chioma ?? 3 },
      { id: "vaso", etichetta: "È in vaso", tipo: "check", valore: b?.vaso ?? false },
      { id: "x", etichetta: "Posizione: metri da sinistra sulla mappa", tipo: "number", passo: "0.5", valore: b?.x ?? 0 },
      { id: "y", etichetta: "Posizione: metri dall'alto sulla mappa (il nord è in alto)", tipo: "number", passo: "0.5", valore: b?.y ?? 0 },
      { id: "note", etichetta: "Note (malattie, se produce poco, cosa noti)", tipo: "textarea", valore: b?.note ?? "" },
    ],
    extra: `${modello ? `<p class="avviso piccolo">Controlla varietà, anno e misure: dopo «Salva» tocca sulla mappa il punto dove sta la pianta nuova.</p>` : ""}<p class="tenue piccolo">La posizione si può anche sistemare dopo: nella pagina del giardino scegli la pianta e tocca «📍 Sposta sulla mappa».</p>`,
    elimina: nuovo ? null : () => {
      if (!confirm(`Tolgo ${nomeAlbero(a)} dal giardino? Le annotazioni restano nel diario.`)) return false;
      S.alberi = alberi().filter((x) => x.id !== a.id);
      location.hash = "#giardino";
    },
    salva: (v) => {
      const num = (x) => (x === "" || x == null ? null : Number(String(x).replace(",", ".")));
      const dati = { specie: v.specie, varieta: v.varieta, n: num(v.n) ?? prossimo, quante: Math.max(1, num(v.quante) || 1), anno: num(v.anno),
        altezza: num(v.altezza), chioma: num(v.chioma) || 3, vaso: v.vaso, x: num(v.x) ?? 0, y: num(v.y) ?? 0, note: v.note };
      if (nuovo) {
        const id = nuovoId();
        alberi().push({ id, ...dati });
        if (modello) { spostaAlbero = id; setTimeout(() => { location.hash = "#giardino"; disegna(); window.scrollTo(0, 0); }, 0); }
      }
      else Object.assign(a, dati);
    },
  });
}

function moduloAnnotazioneAlbero(a, ev) {
  const prefisso = `🌳 ${nomeAlbero(a)}: `;
  modulo({
    titolo: ev ? "Modifica annotazione" : `Annotazione · ${nomeAlbero(a)}`,
    campi: [
      { id: "tipo", etichetta: "Che cosa", tipo: "select", opzioni: ["raccolto", "trattamento", "lavoro", "concimazione", "annaffiatura", "nota"].map((k) => [k, TIPI_EVENTO[k]]), valore: ev?.tipo ?? "lavoro" },
      { id: "data", etichetta: "Data", tipo: "date", valore: ev?.data ?? aISO(oggi()), richiesto: true },
      { id: "kg", etichetta: "Quantità raccolta in kg (solo raccolto)", tipo: "number", passo: "0.1", valore: ev?.kg },
      { id: "testo", etichetta: "Descrizione (es. potatura, prodotto usato, osservazioni)", tipo: "textarea", valore: ev ? (ev.testo || "").replace(prefisso, "") : "" },
    ],
    elimina: ev ? () => {
      if (!confirm("Eliminare questa annotazione?")) return false;
      S.eventi = S.eventi.filter((x) => x.id !== ev.id);
    } : null,
    salva: (v) => {
      const dati = { tipo: v.tipo, data: v.data, kg: v.kg ? Number(String(v.kg).replace(",", ".")) : null, testo: prefisso + v.testo };
      if (ev) Object.assign(ev, dati);
      else S.eventi.push({ id: nuovoId(), aiuolaId: "", impiantoId: "", alberoId: a.id, ...dati });
    },
  });
}

// File con l'elenco delle piante: { alberi: [...] }. Aggiunge quelle che non ci sono (stesso id o stesso numero).
function caricaPianteDaFile() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,.txt,application/json,text/plain";
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    try {
      const dati = JSON.parse(await file.text());
      // Dal 1.23: le piante che ci sono già (stesso id) vengono aggiornate
      // (posizione, numero, dati); le nuove aggiunte; la foto dall'alto, con
      // il suo allineamento, presa dal file se c'è. Una sola conferma.
      const nelFile = (Array.isArray(dati) ? dati : dati.alberi || []).filter((x) => x && x.id && PER_ID[x.specie]);
      const gia = new Set(alberi().map((a) => a.id));
      const daAggiornare = nelFile.filter((x) => gia.has(x.id));
      const nuove = nelFile.filter((x) => !gia.has(x.id));
      const foto = !Array.isArray(dati) && sfondoValido(dati.sfondo) ? dati.sfondo : null;
      if (!nelFile.length && !foto) { alert("Nel file non ci sono piante del giardino."); return; }
      const cosa = [nuove.length ? `aggiungo ${nuove.length} piante nuove` : "", daAggiornare.length ? `aggiorno ${daAggiornare.length} piante che ci sono già (posizione sulla mappa, numero e dati)` : "",
        foto ? (sfondoValido(sfondoGiardino()) ? "metto la foto dall'alto del file al posto di quella di adesso" : "metto la foto dall'alto del file sotto la mappa") : ""].filter(Boolean);
      if (!confirm(`Dal file ${cosa.join(", ")}.\nIl diario delle piante resta com'è. Procedo?`)) return;
      for (const x of daAggiornare) Object.assign(albero(x.id), x);
      for (const x of nuove) alberi().push({ quante: 1, chioma: 3, x: 0, y: 0, vaso: false, varieta: "", note: "", ...x });
      if (foto) {
        const { img, rapporto, x, y, larghezza, rot } = foto;
        salvaSfondo({ img, rapporto: Number(rapporto), x: Number(x), y: Number(y), larghezza: Number(larghezza), rot: Number(rot) || 0 });
      }
      salva_e_ridisegna();
    } catch (e) {
      alert("Non riesco a leggere il file: " + e.message);
    }
  });
  input.click();
}

// 🗑️ Elimina tutte le piante (dal 1.36): per rifare il giardino da capo (per
// esempio nell'orto di un amico copiato dal proprio). Toglie le piante e il loro
// diario (annotazioni e lavori segnati); la foto dall'alto e la posizione
// restano (si cambiano a parte). Prima una copia automatica col motivo.
async function svuotaGiardino() {
  const n = alberi().length;
  const ev = S.eventi.filter((e) => e.alberoId || e.giardino);
  if (!confirm(`Elimino tutte le ${n} piante del giardino${ev.length ? ` e il loro diario (${ev.length} ${ev.length === 1 ? "nota" : "note"})` : ""}?\nLa foto dall'alto resta: la cambi con i bottoni sotto la mappa.\nPrima l'app fa una copia di sicurezza: se sbagli torni indietro da 📍 Luogo → 🕘 Copie automatiche.`)) return;
  if (!confirm(`Sicuro? Le ${n} piante spariscono dal giardino.`)) return;
  const copiata = IN_PROVA ? null : await copiaAutomatica("prima di eliminare tutte le piante del giardino");
  if (copiata === false && !confirm("Non riesco a fare la copia di sicurezza su questo dispositivo.\nEliminare lo stesso? (Annulla = non tocco niente; puoi fare una copia con 📍 Luogo → 💾 Scarica copia)")) return;
  S.alberi = [];
  S.eventi = S.eventi.filter((e) => !ev.includes(e));
  salva_e_ridisegna();
  if (copiata) alert("Piante eliminate.\nSe hai sbagliato: 📍 Luogo → 🕘 Copie automatiche → ↩️ Ripristina la copia «prima di eliminare tutte le piante del giardino».");
}

function collegaGiardino(root) {
  const su = (sel, fn) => root.querySelectorAll(sel).forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); fn(b, e); }));
  su("[data-vai-orto]", (b) => { S.impostazioni.zonaVista = b.dataset.vaiOrto; salva(); location.hash = "#orto"; });
  su("#giardino-nuovo", () => moduloAlbero(null));
  su("#albero-modifica", (b) => moduloAlbero(albero(b.dataset.albero)));
  su("#albero-annota", (b) => moduloAnnotazioneAlbero(albero(b.dataset.albero)));
  su("#albero-duplica", (b) => moduloAlbero(null, albero(b.dataset.albero)));
  su("[data-annota-modifica]", (b) => {
    const ev = S.eventi.find((e) => e.id === b.dataset.annotaModifica);
    if (ev) moduloAnnotazioneAlbero(albero(ev.alberoId), ev);
  });
  su("#giardino-carica", caricaPianteDaFile);
  su("#giardino-salva", () => {
    const sf = sfondoGiardino();
    const conFoto = sfondoValido(sf); // dal 1.23 sempre: piante con posizione + foto dall'alto allineata
    scaricaFile(`giardino-piante-${perNomeFile(nomeProfilo(profiloAttivo()))}-${aISO(oggi())}.json`, JSON.stringify({ alberi: alberi(), ...(conFoto ? { sfondo: sf } : {}) }, null, 1), "application/json");
  });
  su("#giardino-rinumera", rinumeraPiante);
  su("#giardino-svuota", svuotaGiardino);
  su("[data-malattia]", (b) => apriDiagnosi({ ortaggioId: b.dataset.specie, problemaId: b.dataset.malattia }));
  root.querySelector("#giardino-chimici")?.addEventListener("change", (e) => {
    if (e.target.checked && !confirm("☠️ Propongo anche fungicidi e insetticidi di sintesi, quando servono.\n\nSono veleni: solo prodotti per uso non professionale, sempre come dice l'etichetta, mai insetticidi in fioritura.\n\nLi attivo?")) { e.target.checked = false; return; }
    S.impostazioni.giardinoChimici = e.target.checked;
    salva_e_ridisegna();
  });
  su("#sfondo-cambia", scegliFotoSfondo);
  su("#google-apri", () => { googleAperto = true; sfondoAperto = true; disegna(); });
  su("#google-chiudi", () => { googleAperto = false; disegna(); });
  su("[data-google]", (b) => muoviGoogle(b.dataset.google));
  su("#google-gps", googleSulGPS);
  su("#google-foto", fotografaGoogle);
  su("#google-foto-scheda", fotografaSchedaGoogle);
  root.querySelector("#google-cerca")?.addEventListener("submit", (e) => { e.preventDefault(); cercaIndirizzoGoogle(root.querySelector("#google-indirizzo").value); });
  su("[data-satellite]", (b) => sfondoDalSatellite(b, b.dataset.satellite === "gps"));
  su("#sfondo-togli", () => { if (confirm("Tolgo la foto dall'alto dalla mappa?") && salvaSfondo(null)) disegna(); });
  su("[data-passo-sfondo]", (b) => { passoSfondo = Number(b.dataset.passoSfondo); disegna(); });
  su("[data-sfondo]", (b) => muoviSfondo(b.dataset.sfondo, Number(b.dataset.verso)));
  root.querySelector("details.sfondo-giardino")?.addEventListener("toggle", (e) => {
    if (e.target.open === sfondoAperto) return;
    sfondoAperto = e.target.open;
    if (sfondoValido(sfondoGiardino())) disegna();
  });
  su("#allinea-fine", () => { sfondoAperto = false; disegna(); });
  const barra = root.querySelector(".barra-allinea");
  if (barra) barra.style.top = (document.querySelector(".testata")?.offsetHeight || 0) + "px";
  su("#giardino-sposta", () => { spostaAlbero = el("giardino-chi").value; disegna(); });
  su("#giardino-annulla-sposta", () => { spostaAlbero = null; disegna(); });
  const svg = root.querySelector("svg.mappa-giardino");
  if (svg && spostaAlbero) {
    svg.querySelectorAll("a").forEach((x) => x.addEventListener("click", (e) => e.preventDefault()));
    svg.addEventListener("click", (e) => {
      const a = albero(spostaAlbero);
      if (!a) return;
      const p = svg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      const m = p.matrixTransform(svg.getScreenCTM().inverse());
      a.x = Math.round(m.x * 2) / 2;
      a.y = Math.round(m.y * 2) / 2;
      spostaAlbero = null;
      salva_e_ridisegna();
    });
  }
}
