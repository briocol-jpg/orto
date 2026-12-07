// Numero di versione dell'app: lo mostra la pagina ❓ e lo usa il service worker
// (sw.js) per la cache. Per far arrivare una modifica ai telefoni cambiare QUI
// numero e data: i telefoni vedono «🔄 C'è una versione nuova».
var VERSIONE_APP = 101;
var DATA_VERSIONE = "2026-12-07";
// Come si mostra: 82 → «0.82», 100 → «1.0» (la prima versione definitiva), 105 → «1.05».
function nomeVersione(n = VERSIONE_APP) {
  const t = (n / 100).toFixed(2);
  return t.endsWith("00") ? t.slice(0, -1) : t;
}
