// =============================================================================
// Foto delle piante nelle schede (ortaggi, frutti, agrumi).
// - Senza internet: una sola foto piccola e compressa, dentro l'app
//   (foto/<id>.jpg, elenco e crediti in foto/foto.js, fatti da
//   tools/foto/scarica_foto.py).
// - Con internet: la galleria di foto scelte a mano (FOTO[id].galleria, nomi dei
//   file su Wikimedia Commons), chieste a Commons quando si apre la scheda.
// Tutte le foto sono piante vere nell'orto o nel campo (non al mercato o nel
// piatto), con licenza libera: sotto ogni foto autore e licenza, e il link alla
// pagina di Commons. A Commons arriva solo il nome dei file, nessun dato dell'orto.
// =============================================================================

const cacheGallerie = new Map(); // id -> [{ piccola, grande, autore, licenza, url }]

// La foto dentro l'app; ?f= cambia quando cambia la foto (così la cache si aggiorna).
function fotoLocale(id) { return `foto/${id}.jpg?f=${encodeURIComponent(FOTO[id].file)}`; }

function creditoFoto(f) {
  return `Foto: ${esc(f.autore || "sconosciuto")} · ${esc(f.licenza)} · <a href="${esc(f.url)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
}

// Riquadro delle foto nella scheda: subito la foto dentro l'app, poi (con
// internet) la galleria al suo posto.
function htmlFotoScheda(o) {
  const f = typeof FOTO !== "undefined" && FOTO[o.id];
  if (!f) return "";
  const altre = (f.galleria || []).length > 1;
  return `<div class="galleria" id="galleria-foto" data-galleria="${o.id}">
      <figure><img src="${fotoLocale(o.id)}" alt="${esc(o.nome)}" data-grande="${fotoLocale(o.id)}" data-credito="${esc(creditoFoto(f))}">
      <figcaption>${creditoFoto(f)}</figcaption></figure>
    </div>
    ${altre ? `<p class="tenue piccolo" id="galleria-nota" style="margin:2px 0 10px">📶 Le altre foto arrivano da Wikimedia Commons e serve la connessione a internet: senza internet vedi una sola foto, compressa.</p>` : ""}`;
}

async function caricaGalleria(radice) {
  const box = radice.querySelector("[data-galleria]");
  if (!box) return;
  const id = box.dataset.galleria;
  collegaIngrandimento(box);
  const nomi = (FOTO[id]?.galleria || []);
  if (nomi.length < 2 || !navigator.onLine) return;
  try {
    let foto = cacheGallerie.get(id);
    if (!foto) {
      const q = new URLSearchParams({
        action: "query", format: "json", formatversion: "2", origin: "*",
        titles: nomi.map((n) => "File:" + n).join("|"),
        prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "500",
      });
      const r = await fetch("https://commons.wikimedia.org/w/api.php?" + q);
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      const testo = (h) => { const t = document.createElement("div"); t.innerHTML = h || ""; return t.textContent.replace(/\s+/g, " ").trim(); };
      const perNome = new Map((d.query?.pages || []).map((p) => [p.title.replace(/^File:/, ""), p.imageinfo?.[0]]));
      foto = nomi.map((n) => {
        const ii = perNome.get(n.replace(/_/g, " ")) || perNome.get(n);
        if (!ii) return null;
        const m = ii.extmetadata || {};
        return { piccola: ii.thumburl, grande: ii.thumburl.replace(/\/500px-/, "/1280px-"), url: ii.descriptionurl,
          autore: testo(m.Artist?.value).slice(0, 80), licenza: testo(m.LicenseShortName?.value) };
      }).filter(Boolean);
      cacheGallerie.set(id, foto);
    }
    if (!foto.length || !box.isConnected) return;
    box.innerHTML = foto.map((f) => `<figure><img src="${esc(f.piccola)}" loading="lazy" alt="" data-grande="${esc(f.grande)}" data-credito="${esc(creditoFoto(f))}">
      <figcaption>${creditoFoto(f)}</figcaption></figure>`).join("");
    box.classList.add("piu-foto");
    const nota = radice.querySelector("#galleria-nota");
    if (nota) nota.textContent = `📶 ${foto.length} foto da Wikimedia Commons (scorri di lato; tocca una foto per ingrandirla).`;
    collegaIngrandimento(box);
  } catch { /* senza rete resta la foto dentro l'app */ }
}

// Tocca una foto: si apre grande sopra la scheda; si chiude toccandola (o con Esc).
// È un <dialog> aperto con showModal: la scheda è già un dialog modale, che sta
// sopra a tutto, e solo un altro dialog modale può starle sopra.
function collegaIngrandimento(box) {
  box.querySelectorAll("img[data-grande]").forEach((img) => {
    img.onclick = () => {
      const v = document.createElement("dialog");
      v.className = "foto-grande";
      v.innerHTML = `<img src="${img.dataset.grande}" alt=""><p>${img.dataset.credito} · tocca per chiudere</p>`;
      // senza rete la foto grande di Commons non arriva: resta quella piccola
      v.querySelector("img").onerror = (e) => { e.target.onerror = null; e.target.src = img.src; };
      v.addEventListener("click", (e) => { if (e.target.tagName !== "A") v.close(); });
      v.addEventListener("close", () => v.remove());
      document.body.appendChild(v);
      if (v.showModal) v.showModal(); else v.setAttribute("open", "");
    };
  });
}

// -----------------------------------------------------------------------------
// Foto delle malattie e dei parassiti (dal 0.99), nella guida «Malattie e
// parassiti»: FOTO_MALATTIE[id] in foto/malattie.js (fatto da
// tools/foto/scarica_malattie.py da tools/foto/scelte_malattie.json), foto scelte
// a mano da iNaturalist e Wikimedia Commons, con autore e licenza.
// La prima è anche dentro l'app (foto/malattie/<id>.jpg, piccola), per vederla
// senza internet; le altre arrivano dalla rete.
// -----------------------------------------------------------------------------
function fotoLocaleMalattia(id) { return `foto/malattie/${id}.jpg?f=${encodeURIComponent(FOTO_MALATTIE[id][0].chiave)}`; }

function creditoFotoMalattia(f) {
  return `Foto: ${esc(f.autore || "sconosciuto")} · ${esc(f.licenza)} · <a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.fonte)}</a>`;
}

// Con l'ortaggio scelto nella guida: prima le foto di quell'ortaggio, poi della
// stessa famiglia, poi quelle senza pianta indicata, poi le altre. Sotto ogni
// foto «su fragola» ecc. (campo «su» di FOTO_MALATTIE).
function htmlFotoMalattia(id, ortaggioId = "") {
  const tutte = typeof FOTO_MALATTIE !== "undefined" && FOTO_MALATTIE[id];
  if (!tutte || !tutte.length) return "";
  const o = PER_ID[ortaggioId];
  const voto = (f) => !o ? 0 : f.su === o.id ? 0 : f.su && PER_ID[f.su]?.fam === o.fam ? 1 : !f.su ? 2 : 3;
  const ordinate = tutte.map((f, k) => ({ f, k })).sort((x, y) => voto(x.f) - voto(y.f) || x.k - y.k);
  const conRete = navigator.onLine;
  // senza rete c'è solo la prima foto (quella salvata nell'app)
  // al massimo 6 foto (8 con l'ortaggio scelto, perché le sue vengono prima)
  const foto = conRete ? ordinate.slice(0, o ? 8 : 6) : ordinate.filter((x) => x.k === 0);
  const pianta = (f) => f.su && PER_ID[f.su] ? `<b>su ${esc(PER_ID[f.su].nome.split(" (")[0].toLowerCase())}</b> · ` : "";
  const nessuna = o && conRete && !tutte.some((f) => voto(f) <= 1);
  return `<div class="galleria${foto.length > 1 ? " piu-foto" : ""}">
      ${foto.map(({ f, k }) => {
        const src = k === 0 ? fotoLocaleMalattia(id) : f.piccola;
        return `<figure><img src="${esc(src)}" loading="lazy" alt="" data-grande="${esc(conRete ? f.grande : src)}" data-credito="${esc(creditoFotoMalattia(f))}">
        <figcaption>${pianta(f)}${creditoFotoMalattia(f)}</figcaption></figure>`;
      }).join("")}
    </div>
    <p class="tenue piccolo" style="margin:2px 0 8px">${nessuna ? `Non ho foto su ${esc(o.nome.toLowerCase())}: queste sono su altre piante, ma i segni sono simili. ` : ""}${foto.length > 1 ? `📷 ${foto.length} foto${o && !nessuna ? (tutte.some((f) => f.su === o.id) ? `, prima quelle su ${esc(o.nome.split(" (")[0].toLowerCase())}` : ", prima quelle su piante simili") : ""}: scorri di lato, tocca una foto per ingrandirla.` : tutte.length > 1 ? "📶 Senza internet vedi una foto sola." : "Tocca la foto per ingrandirla."}</p>`;
}
