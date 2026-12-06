// =============================================================================
// Erbe selvatiche dei prati (dal 0.91): non si coltivano, si raccolgono.
// Stanno fuori da ORTAGGI (niente aiuole, rotazioni, piano), con un gruppo a
// parte nel Calendario (solo la raccolta, barre a righe) e la loro scheda:
// come riconoscerle, cosa si raccoglie, cucina e sosia velenosi.
// Le date seguono il luogo come quelle degli ortaggi (finestreAnno).
// =============================================================================

const PRATI = [
  { id: "tarassaco", nome: "Tarassaco", altri: "dente di leone, soffione, cicoria matta", emoji: "🌼", latino: "Taraxacum officinale",
    rac: [["02-20", "04-30"]],
    parte: "Foglie giovani prima della fioritura (dopo diventano amare); boccioli ancora chiusi; fiori aperti; radici in autunno.",
    riconosci: "Rosetta di foglie a terra, dentate, con i denti rivolti verso il centro. Ogni fiore giallo sta da solo in cima a un gambo cavo, senza foglie, che spezzato fa un lattice bianco. Dopo il fiore fa il «soffione».",
    cucina: "Foglie giovani crude in insalata (con uova sode o pancetta) oppure lessate e ripassate in padella con aglio e olio, nelle frittate, nei risotti e nei ripieni. Boccioli sott'aceto come i capperi. Con i fiori si fa lo sciroppo («miele» di tarassaco). Le radici tostate fanno un surrogato del caffè.",
    sosia: "Somiglia alla cicoria selvatica e ad altre erbe a rosetta con fiori gialli (Crepis, Hypochaeris), che sono anch'esse commestibili. Attenzione invece al senecio, velenoso: ha anche lui fiori gialli, ma su fusti con foglie, e molti capolini piccoli insieme. Il tarassaco ha un fiore per gambo e il gambo è senza foglie." },
  { id: "luppolo", nome: "Luppolo (tom)", altri: "tom, luertis, bruscandoli; luppolo selvatico", emoji: "🌿", latino: "Humulus lupulus",
    rac: [["03-25", "05-20"]],
    parte: "I germogli, cioè le punte tenere lunghe 15–20 cm: si raccoglie solo la parte che si spezza con le dita.",
    riconosci: "Rampicante su siepi, rive e margini dei boschi. Il fusto è ruvido, si attacca ai vestiti e si avvolge attorno ai sostegni. Le foglie sono opposte, a 3–5 lobi e ruvide come carta vetrata. Non ha viticci. D'estate fa i coni chiari che servono per la birra.",
    cucina: "Risotto, frittata, lessati e conditi con olio e limone, minestre, torte salate. Hanno un gusto amarognolo, come l'asparago selvatico. Sbollentati si congelano bene.",
    sosia: "Due rampicanti velenosi hanno germogli simili. La brionia (Bryonia dioica, «zucca selvatica») ha i viticci, cioè riccioli che si aggrappano, e le foglie pelose: è molto velenosa. Il tamaro (Dioscorea communis) ha fusto liscio, foglie a cuore lucide e bacche rosse: in alcune zone si mangiano i germogli, ma radice e bacche sono velenose. Il luppolo non ha viticci e il suo fusto è ruvido e si attacca: se non sei sicuro, lascia stare." },
  { id: "silene", nome: "Silene (scurnagett)", altri: "scurnagett, s-ciupit, strigoli, carletti", emoji: "🌱", latino: "Silene vulgaris",
    rac: [["03-01", "05-31"]],
    parte: "Le cime tenere e le foglie giovani, prima della fioritura; più tardi solo le punte.",
    riconosci: "Ciuffi nei prati asciutti, sui bordi delle strade di campagna e nelle vigne. Le foglie sono opposte, a lancia, lisce e di colore verde-azzurro, come coperte di cera. I fiori sono bianchi, con il calice gonfio a palloncino segnato da venature: se lo schiacci scoppia (da qui «s-ciupit»).",
    cucina: "Il risotto è il piatto classico. Va bene anche nelle frittate, nei ripieni di ravioli e torte salate e nelle minestre. Le foglie giovanissime si mangiano anche crude in insalata, ma poche.",
    sosia: "Prima della fioritura può somigliare ad altre erbe. L'euforbia è velenosa e, se la spezzi, fa un lattice bianco: la silene no. Raccoglila dove l'hai vista fiorire, col calice a palloncino, l'anno prima." },
];

const PER_ID_PRATI = Object.fromEntries(PRATI.map((o) => [o.id, o]));

const AVVISO_PRATI = "Raccogli solo le piante che riconosci con sicurezza. Evita i bordi delle strade trafficate, i campi concimati col liquame o trattati e i prati dove passano i cani. Lava tutto bene. Taglia senza strappare le radici e lascia sempre una parte delle piante. Rispetta le regole del parco o del comune e le proprietà private.";

// Righe del gruppo «Erbe selvatiche dei prati» nel Calendario (solo raccolta).
function righeCalendarioPrati(anno, inizioAnno, pos, ora) {
  return PRATI.map((o) => {
    let barre = "";
    for (const w of [...finestreAnno(o, "rac", anno - 1), ...finestreAnno(o, "rac", anno)]) {
      if (w.fine < inizioAnno || w.inizio.getFullYear() > anno) continue;
      const a = pos(w.inizio < inizioAnno ? inizioAnno : w.inizio), b = pos(w.fine);
      barre += `<div class="b rac" style="left:${a}%;width:${Math.max(0.8, b - a)}%"></div>`;
    }
    return `<div class="cal-riga" data-prato="${o.id}">
      <div class="nome">${o.emoji} ${esc(o.nome)}</div>
      <div class="cal-barre selvatiche">${barre}<div class="oggi" style="left:${pos(ora)}%"></div></div>
    </div>`;
  }).join("");
}

function schedaPrato(id) {
  const o = PER_ID_PRATI[id];
  const anno = oggi().getFullYear();
  const periodi = finestreAnno(o, "rac", anno).map((x) => `${fmt(x.inizio)} – ${fmt(x.fine)}`).join("<br>");
  apriFinestra(`
    <h2>${o.emoji} ${esc(o.nome)}</h2>
    <p class="tenue"><i>${esc(o.latino)}</i> · detta anche ${esc(o.altri)}. Erba selvatica dei prati: non si coltiva, si raccoglie.</p>
    ${htmlFotoScheda(o)}
    <table>
      <tr><th>Raccolta</th><td>${periodi}</td></tr>
      <tr><th>Cosa si raccoglie</th><td>${esc(o.parte)}</td></tr>
    </table>
    <p><b>🔎 Come si riconosce:</b> ${esc(o.riconosci)}</p>
    <p><b>🍳 In cucina:</b> ${esc(o.cucina)}</p>
    <p class="pericolo sosia"><b>☠️ Non confonderla con:</b> ${esc(o.sosia)}</p>
    <p class="tenue piccolo">${esc(AVVISO_PRATI)}</p>
    <p class="tenue piccolo">Date calcolate per il tuo luogo: più in alto o all'ombra si raccoglie più tardi.</p>
    <div class="riga-bottoni"><button class="secondario" data-chiudi>Chiudi</button></div>`, (f) => caricaGalleria(f));
}
