// =============================================================================
// Erbe selvatiche dei prati e dei boschi (dal 0.91; nomi dialettali di Lecco dall'utente: insalata matta, tam = tamaro, verzett): non si coltivano, si raccolgono.
// Stanno fuori da ORTAGGI (niente aiuole, rotazioni, piano), con un gruppo a
// parte nel Calendario (solo la raccolta, barre a righe) e la loro scheda:
// come riconoscerle, cosa si raccoglie, cucina e sosia velenosi.
// Le date seguono il luogo come quelle degli ortaggi (finestreAnno).
// =============================================================================

const PRATI = [
  { id: "tarassaco", nome: "Tarassaco (insalata matta)", altri: "insalata matta, dente di leone, soffione, cicoria matta", emoji: "🌼", latino: "Taraxacum officinale",
    rac: [["02-20", "04-30"]],
    parte: "Foglie giovani prima della fioritura (dopo diventano amare); boccioli ancora chiusi; fiori aperti; radici in autunno.",
    riconosci: "Rosetta di foglie a terra, dentate, con i denti rivolti verso il centro. Ogni fiore giallo sta da solo in cima a un gambo cavo, senza foglie, che spezzato fa un lattice bianco. Dopo il fiore fa il «soffione».",
    cucina: "Foglie giovani crude in insalata (con uova sode o pancetta) oppure lessate e ripassate in padella con aglio e olio, nelle frittate, nei risotti e nei ripieni. Boccioli sott'aceto come i capperi. Con i fiori si fa lo sciroppo («miele» di tarassaco). Le radici tostate fanno un surrogato del caffè.",
    sosia: "Somiglia alla cicoria selvatica e ad altre erbe a rosetta con fiori gialli (Crepis, Hypochaeris), che sono anch'esse commestibili. Attenzione invece al senecio, velenoso: ha anche lui fiori gialli, ma su fusti con foglie, e molti capolini piccoli insieme. Il tarassaco ha un fiore per gambo e il gambo è senza foglie." },
  { id: "luppolo", nome: "Luppolo selvatico", altri: "luertis, luvertin, bruscandoli", emoji: "🌿", latino: "Humulus lupulus",
    rac: [["03-25", "05-20"]],
    parte: "I germogli, cioè le punte tenere lunghe 15–20 cm: si raccoglie solo la parte che si spezza con le dita.",
    riconosci: "Rampicante su siepi, rive e margini dei boschi. Il fusto è ruvido, si attacca ai vestiti e si avvolge attorno ai sostegni. Le foglie sono opposte, a 3–5 lobi e ruvide come carta vetrata. Non ha viticci. D'estate fa i coni chiari che servono per la birra.",
    cucina: "Risotto, frittata, lessati e conditi con olio e limone, minestre, torte salate. Hanno un gusto amarognolo, come l'asparago selvatico. Sbollentati si congelano bene.",
    sosia: "Due rampicanti hanno germogli simili. La brionia (Bryonia dioica, «zucca selvatica») è molto velenosa: ha i viticci, cioè riccioli che si aggrappano, e le foglie pelose. Il tamaro (tam), che ha una scheda sua, ha il fusto liscio e le foglie a cuore lucide: anche i suoi germogli si mangiano, ma solo cotti, e bacche e radice sono velenose. Il luppolo non ha viticci e il fusto è ruvido e si attacca ai vestiti: se non sei sicuro, lascia stare." },
  { id: "tamaro", nome: "Tamaro (tam)", altri: "tam, asparago selvatico, viticella, uva di serpe", emoji: "🌿", latino: "Dioscorea communis (Tamus communis)",
    rac: [["03-15", "05-15"]],
    parte: "Solo i germogli giovani, cioè le punte tenere lunghe 10–20 cm che si spezzano con le dita, prima che le foglie si aprano. Mai bacche, radice o foglie adulte.",
    riconosci: "Rampicante di siepi e boschi che ogni primavera rinasce da una grossa radice sotterranea. Il germoglio è sottile come un asparago selvatico piccolino, verde scuro o rossiccio, e si avvolge alle altre piante. Il fusto è liscio, senza peli, spine o viticci. Le foglie sono alterne, a cuore con la punta allungata, lisce e lucide, con le nervature curve. In autunno fa grappoli di bacche rosse lucide.",
    cucina: "Sempre cotto. Lessa i germogli per 5–10 minuti e butta l'acqua, poi usali in frittata, risotto o pasta, oppure conditi con olio e limone. Hanno un sapore amarognolo. Mangiane con moderazione, solo ogni tanto: di questa pianta velenosa si usano soltanto i germogli, e alcune persone li tollerano male (bruciore in bocca, mal di pancia). Crudi irritano la bocca.",
    sosia: "Le bacche rosse e la radice sono velenose: contengono saponine e cristalli irritanti e danno vomito e diarrea. Il succo della radice irrita la pelle. Insegna ai bambini a non toccare le bacche. Germogli simili: la brionia, velenosissima, ha i viticci (riccioli che si aggrappano) e foglie pelose a lobi; il sigillo di Salomone e il mughetto, velenosi, hanno germogli dritti che non si avvolgono; il luppolo, commestibile, ha il fusto ruvido e le foglie a lobi. Il tamaro ha il fusto liscio, nessun viticcio e foglie a cuore lucide. Raccogli i germogli dove l'anno prima hai visto le foglie a cuore e le bacche rosse." },
  { id: "silene", nome: "Silene (verzett)", altri: "verzett, scurnagett, s-ciupit, strigoli, carletti", emoji: "🌱", latino: "Silene vulgaris",
    rac: [["03-01", "05-31"]],
    parte: "Le cime tenere e le foglie giovani, prima della fioritura; più tardi solo le punte.",
    riconosci: "Ciuffi nei prati asciutti, sui bordi delle strade di campagna e nelle vigne. Le foglie sono opposte, a lancia, lisce e di colore verde-azzurro, come coperte di cera. I fiori sono bianchi, con il calice gonfio a palloncino segnato da venature: se lo schiacci scoppia (da qui «s-ciupit»).",
    cucina: "Il risotto è il piatto classico. Va bene anche nelle frittate, nei ripieni di ravioli e torte salate e nelle minestre. Le foglie giovanissime si mangiano anche crude in insalata, ma poche.",
    sosia: "Prima della fioritura può somigliare ad altre erbe. L'euforbia è velenosa e, se la spezzi, fa un lattice bianco: la silene no. Raccoglila dove l'hai vista fiorire, col calice a palloncino, l'anno prima." },
  { id: "pungitopo", nome: "Pungitopo (asparago dei boschi)", altri: "asparago selvatico dei boschi, rusco", emoji: "🌱", latino: "Ruscus aculeatus",
    rac: [["03-15", "05-15"]],
    parte: "Solo i germogli giovani (turioni), quando spuntano da terra e sono ancora teneri: si spezzano con le dita come gli asparagi. Mai le bacche.",
    riconosci: "Piccolo arbusto sempreverde, alto 30–80 cm, nei boschi di latifoglie e sui pendii asciutti. Quelle che sembrano foglie sono rametti appiattiti, duri e con una spina in punta, da cui il nome. D'inverno ha bacche rosse attaccate in mezzo alla «foglia». In primavera dalla base spuntano germogli simili ad asparagi sottili, verdi o violacei, con piccole squame.",
    cucina: "Come gli asparagi selvatici, con un gusto più amaro: lessati per pochi minuti e conditi con olio, oppure nelle frittate, nei risotti e nella pasta. Si usa solo la punta tenera.",
    sosia: "Le bacche rosse del pungitopo non si mangiano. Hanno germogli simili ad asparagi anche il sigillo di Salomone (Polygonatum), il mughetto (velenosi) e il tamaro (i suoi germogli si mangiano solo cotti, ma bacche e radice sono velenose). Raccogli i germogli solo ai piedi di cespugli di pungitopo che riconosci, con i rametti spinosi dell'anno prima. Attenzione: in Lombardia il pungitopo è flora protetta (legge regionale 10/2008). La raccolta è limitata: prendine pochi, non sradicare le piante e chiedi al comune o al parco quanto se ne può raccogliere." },
];

const PER_ID_PRATI = Object.fromEntries(PRATI.map((o) => [o.id, o]));

const AVVISO_PRATI = "Raccogli solo le piante che riconosci con sicurezza. Evita i bordi delle strade trafficate, i campi concimati col liquame o trattati e i prati dove passano i cani. Lava tutto bene. Taglia senza strappare le radici e lascia sempre una parte delle piante. Rispetta le regole del parco o del comune e le proprietà private.";

// Righe del gruppo «Erbe selvatiche dei prati» nel Calendario (solo raccolta).
function righeCalendarioPrati(anno, inizioAnno, pos, ora, lineaOggi) {
  return PRATI.map((o) => {
    let barre = "";
    for (const w of [...finestreAnno(o, "rac", anno - 1), ...finestreAnno(o, "rac", anno)]) {
      if (w.fine < inizioAnno || w.inizio.getFullYear() > anno) continue;
      const a = pos(w.inizio < inizioAnno ? inizioAnno : w.inizio), b = pos(w.fine);
      barre += `<div class="b rac" style="left:${a}%;width:${Math.max(0.8, b - a)}%"></div>`;
    }
    return `<div class="cal-riga" data-prato="${o.id}">
      <div class="nome"><span class="t">${o.emoji} ${esc(o.nome)}</span><span class="apri" aria-hidden="true">›</span></div>
      <div class="cal-barre selvatiche">${barre}${lineaOggi}</div>
    </div>`;
  }).join("");
}

function schedaPrato(id) {
  const o = PER_ID_PRATI[id];
  const anno = oggi().getFullYear();
  const periodi = finestreAnno(o, "rac", anno).map((x) => `${fmt(x.inizio)} – ${fmt(x.fine)}`).join("<br>");
  apriFinestra(`
    <h2>${o.emoji} ${esc(o.nome)}</h2>
    <p class="tenue"><i>${esc(o.latino)}</i> · detta anche ${esc(o.altri)}. Pianta selvatica: non si coltiva, si raccoglie.</p>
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
