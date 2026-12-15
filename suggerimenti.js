// =============================================================================
// Suggerimenti (dal 1.13): col mouse sopra un bottone compare una spiegazione
// breve di cosa fa (attributo title). Si cercano dal testo del bottone, senza
// emoji né numeri, in SUGGERIMENTI; i bottoni con solo un simbolo in
// SUGGERIMENTI_SIMBOLI. Un bottone che ha già il suo title lo tiene.
// Bottone nuovo: aggiungere qui la sua riga.
// =============================================================================

const SUGGERIMENTI = [
  // Orto
  [/^nuova aiuola$/, "Aggiunge un'aiuola, un vaso o una serra all'orto"],
  [/^più aiuole insieme/, "Crea in una volta sola più aiuole uguali"],
  [/^(nuova coltura|coltura)$/, "Scrive una coltura nuova: cosa, dove e quando"],
  [/^nuova semina$/, "Aggiunge una semina nel semenzaio"],
  [/^controlla (le colture|date e posizioni)/, "Controlla le colture scritte: rotazione, vicini e date da rivedere"],
  [/^malattie( e parassiti)?$/, "Riconosce una malattia o un parassita dalle foto o dai sintomi"],
  [/^prepara l'orto/, "Fa ruotare nelle aiuole le colture dell'anno prima, per l'anno nuovo"],
  [/^progetta l'orto/, "Mette a file nelle aiuole gli ortaggi che scegli, con le distanze"],
  [/^modifica (aiuola|parte|semenzaio)$/, "Cambia nome, misure, serra e scacchiera"],
  [/^modifica o elimina$/, "Cambia o cancella questa voce"],
  [/^modifica$/, "Cambia o cancella"],
  [/^modifica le date$/, "Cambia le date di questa coltura"],
  [/^elimina/, "Cancella (chiede prima conferma)"],
  [/^dividi in parti$/, "Divide l'aiuola in parti con scacchiere diverse"],
  [/^tutte le parti$/, "Mostra l'aiuola intera con tutte le parti"],
  [/^aggiungi una parte$/, "Aggiunge una parte all'aiuola divisa"],
  [/^caselle che non esistono/, "Segna i quadretti che nell'aiuola non ci sono"],
  [/^nessuna casella$/, "Toglie le caselle scelte: la coltura occupa tutta l'aiuola"],
  [/^nome vialetti/, "Impostazioni dell'orto: nome, vialetti, orientamento, numeri"],
  [/^le mie aiuole$|^le aiuole$/, "Torna alle aiuole"],
  // Colture
  [/^trapianta$/, "Porta le piantine dal semenzaio in un'aiuola"],
  [/^piantine comprate$/, "Scrive le piantine comprate al vivaio: quante, prezzo, negozio"],
  [/^problema$/, "Cerca una malattia o un parassita di questa coltura"],
  [/^raccolto$/, "Scrive quanto hai raccolto"],
  [/^viene male$/, "Segna che questa coltura viene male: l'app ne tiene conto"],
  [/^fine coltura$/, "Chiude la coltura: resta nella storia dell'aiuola"],
  [/^segna come finite$/, "Chiude le colture che dovrebbero essere già finite"],
  [/^sposta in un'altra aiuola$/, "Sposta questa coltura in un'altra aiuola"],
  [/^sposta o cambia$/, "Sposta o cambia questa coltura"],
  [/^scheda( dell'ortaggio)?$/, "Apre la scheda dell'ortaggio: distanze, periodi, consigli"],
  [/^aggiungi all'orto$/, "Scrive questo ortaggio tra le colture del tuo orto"],
  [/^aggiungi$/, "Aggiunge all'elenco"],
  // Diario
  [/^annotazione$/, "Scrive nel diario un lavoro fatto: concime, trattamento, annaffiatura…"],
  [/^nota$/, "Aggiunge una nota"],
  [/^segna nel diario$/, "Scrive nel diario"],
  [/^segna concimazione$/, "Scrive nel diario una concimazione"],
  [/^lavori dell'anno$/, "I lavori da fare, mese per mese"],
  [/^medaglie/, "Le medaglie guadagnate usando l'app"],
  [/^diario$/, "Torna al diario"],
  [/^scarica promemoria/, "Scarica i lavori come promemoria per il calendario del telefono"],
  // Piano e progetto
  [/^piano \d+$/, "Apre il piano dell'anno"],
  [/^(inizia|prepara|continua) il piano/, "Prepara il piano dell'orto per l'anno nuovo"],
  [/^(calcola|ricalcola) il piano$/, "Calcola dove va ogni coltura nell'anno nuovo"],
  [/^accetta il piano$/, "Scrive nel diario semine, trapianti e concimi del piano"],
  [/^annulla il piano$/, "Toglie dal diario il piano dell'anno nuovo"],
  [/^lascia perdere la bozza$/, "Cancella la bozza del piano"],
  [/^scrivi nel diario$/, "Scrive nel diario le colture della proposta e le concimazioni"],
  [/^togli dal diario$/, "Toglie dal diario le colture del progetto non ancora fatte"],
  [/^svuota$/, "Cancella tutto l'elenco"],
  // Luogo, dati e copie
  [/^(prendi la posizione|aggiorna) col gps$/, "Prende la posizione dal GPS: le date si adattano al tuo clima"],
  [/^inserisci a mano$/, "Scrivi tu le coordinate del posto"],
  [/^(stima il terreno|rifai la stima)/, "Stima che terreno hai dalla mappa dei suoli"],
  [/^(analizza il clima|rifai l'analisi)$/, "Calcola il clima del tuo posto dai dati meteo"],
  [/^giorni della luna$/, "Calendario della luna per semine e lavori"],
  [/^invia copia$/, "Manda una copia dei dati, per non perderli"],
  [/^(scarica il file|scarica copia)$/, "Salva una copia dei dati sul telefono o sul computer"],
  [/^ripristina da file$/, "Riapre i dati da una copia salvata"],
  [/^copie automatiche$/, "Le copie che l'app fa da sola: puoi tornare a una di loro"],
  [/^ripristina$/, "Torna a questa copia dei dati"],
  [/^whatsapp email drive/, "Manda la copia con un'altra app"],
  [/^whatsapp$/, "Manda con WhatsApp"],
  [/^apri l'email$/, "Prepara un'email con il file"],
  [/^aggiungi l'orto di un'altra persona$/, "Apre l'orto di un'altra persona, senza toccare il tuo"],
  [/^è il mio orto/, "Sostituisce l'orto aperto con quello del file"],
  [/^è l'orto di un'altra persona/, "Aggiunge quest'orto come orto di un'altra persona: il tuo non cambia"],
  [/^il tuo nome$/, "Il nome che compare nei file che mandi"],
  [/^orto nuovo vuoto$/, "Comincia un orto nuovo, vuoto"],
  [/^controlla aggiornamenti$/, "Cerca una versione nuova dell'app"],
  // Riconoscimento
  [/^inquadra dal vivo$/, "Accende la fotocamera e riconosce mentre inquadri"],
  [/^chiudi la fotocamera$/, "Spegne la fotocamera"],
  [/^usa questa$/, "Usa questa foto"],
  [/^giusto$/, "Il riconoscimento ha indovinato"],
  [/^sbagliato$/, "Il riconoscimento ha sbagliato: scegli tu quella giusta"],
  [/^salva la foto per il modello$/, "Tiene la foto con la risposta giusta, per migliorare il riconoscimento"],
  [/^invia le foto$/, "Prepara le foto corrette da mandare, per migliorare il riconoscimento"],
  // Guida e orto didattico
  [/^come si usa l'app$/, "Apre la guida dell'app"],
  [/^entra nell'orto didattico$/, "Un orto per imparare giocando, separato dal tuo"],
  [/^torna al mio orto$/, "Esce dall'orto didattico e torna al tuo"],
  [/^guida \d+ di \d+/, "Apre o chiude la guida passo passo"],
  [/^torna qui$/, "Torna alla pagina di questo passo della guida"],
  [/^missioni$/, "Le sfide dell'orto didattico"],
  [/^\d+ (settimane|mese)$/, "Fa andare avanti il tempo nell'orto didattico"],
  [/^ricomincia da capo$/, "Rifà l'orto didattico dall'inizio"],
  [/^prossima domanda$/, "Passa alla domanda dopo"],
  [/^salta$/, "Salta questo passo"],
  [/^avanti$/, "Va al passo dopo"],
  [/^(scrivimi|email)$/, "Scrive un'email a chi ha fatto l'app"],
  // Generici
  [/^fatto$/, "Segna come fatto"],
  [/^vedi$/, "Apre i dettagli"],
  [/^apri$/, "Apre"],
  [/^oggi$/, "Torna a oggi"],
  [/^chiudi$/, "Chiude"],
  [/^annulla$/, "Chiude senza salvare"],
  [/^salva$/, "Salva le modifiche"],
];
const SUGGERIMENTI_SIMBOLI = {
  "✏️": "Modifica", "🗑️": "Elimina", "✕": "Togli", "💾": "Salva", "📅": "Aggiunge al calendario di Google",
  "◀": "Indietro", "▶": "Avanti", "▾": "Apri o chiudi", "▴": "Apri o chiudi",
  "★": "Preferito: toglilo dai preferiti", "☆": "Mettilo tra i preferiti: viene prima negli elenchi",
};
// Bottoni riconosciuti da un attributo (il testo cambia con l'ortaggio).
const SUGGERIMENTI_ATTRIBUTI = [
  ["[data-prog-agg]", "Aggiunge questo ortaggio nello spazio libero dell'aiuola"],
];

function testoSuggerimento(b) {
  for (const [sel, t] of SUGGERIMENTI_ATTRIBUTI) if (b.matches(sel)) return t;
  const crudo = b.textContent.replace(/\s+/g, " ").trim();
  const t = crudo.toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}' ]/gu, " ").replace(/\s+/g, " ").trim();
  if (!t) return SUGGERIMENTI_SIMBOLI[crudo.replace(/︎/g, "")] || SUGGERIMENTI_SIMBOLI[crudo] || "";
  for (const [re, testo] of SUGGERIMENTI) if (re.test(t)) return testo;
  return "";
}
function mettiSuggerimenti(root = document) {
  // data-sugg = title messo da qui: si rifà, perché il testo del bottone può cambiare.
  root.querySelectorAll("button:not([title]), a.bottone:not([title]), [data-sugg]").forEach((b) => {
    const t = testoSuggerimento(b);
    if (t && b.title !== t) { b.title = t; b.dataset.sugg = ""; }
  });
}
// Ogni volta che la pagina cambia (una sola volta per fotogramma).
(() => {
  let attesa = false;
  const vai = () => { attesa = false; mettiSuggerimenti(); };
  new MutationObserver(() => { if (!attesa) { attesa = true; requestAnimationFrame(vai); } })
    .observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", vai);
})();
