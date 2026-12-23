// =============================================================================
// Aiuto: mini guida all'app (pagina #aiuto, bottone ❓ in alto).
// Frasi corte, parole semplici, le stesse icone dei bottoni dell'app.
// DA TENERE AGGIORNATA: ogni volta che l'app cambia in qualcosa che si vede
// (bottoni, schede, funzioni nuove), cambiare anche qui.
// =============================================================================

const GUIDA = [
  { ico: "🧭", titolo: "Le 5 schede in basso", righe: [
    "☀️ <b>Oggi</b>: cosa fare adesso, il meteo e le cose in programma.",
    "📅 <b>Calendario annuale delle semine e dei raccolti</b>: quando seminare, trapiantare e raccogliere ogni ortaggio. Vale per ogni anno: le date dipendono dalle brinate del tuo luogo. Tocca il nome di una coltura (in verde, con la ›) per aprire la sua scheda con tutte le informazioni. In alto ci sono quattro bottoni: <b>🌳 Frutti e agrumi</b> (alberi da frutto, piccoli frutti e agrumi: quando metterli a dimora, potarli e raccoglierli, con la scheda di ogni pianta), <b>🤝 Consociazioni</b> (i buoni e cattivi vicini: cosa sta bene insieme, nello stesso momento), <b>🔄 Rotazione delle colture</b> (cosa mettere in un'aiuola l'anno dopo, al posto di quello che c'era) e <b>🌙 La luna</b> giorno per giorno. Sotto gli ortaggi, separate da una linea tratteggiata, ci sono le <b>🌼 Erbe selvatiche dei prati e dei boschi</b> (tarassaco o insalata matta, tamaro o tam, luppolo, silene o verzett, pungitopo): non si coltivano, la barra a righe è il periodo in cui si raccolgono. Nella loro scheda trovi come riconoscerle, come usarle in cucina e, in rosso, ☠️ le piante velenose da non confondere. Sul PC il calendario e le tabelle si vedono più grandi.",
    "🍳 Nelle schede delle erbe aromatiche (basilico, prezzemolo, rosmarino, salvia, menta, timo, origano, maggiorana, melissa, erba cipollina, aneto, coriandolo, dragoncello, alloro, lavanda, rafano) c'è anche <b>In cucina</b>: come si usano e se è meglio fresche, secche o congelate. Dove c'è una pianta velenosa che le somiglia (per esempio cicuta e prezzemolo, lauroceraso e alloro) il riquadro rosso ☠️ spiega come distinguerle.",
    "📷 In alto in ogni scheda (ortaggi, erbe, frutti e agrumi) c'è la foto della pianta vera, nell'orto o sull'albero. Con internet compaiono altre foto da Wikimedia Commons: scorri di lato e tocca una foto per ingrandirla. Senza internet vedi una sola foto, più piccola. Sotto ogni foto ci sono l'autore e la licenza.",
    "🌱 <b>Orto</b>: le tue aiuole e cosa c'è dentro. In alto a destra scegli l'anno: «Adesso» mostra solo le colture in corso, così vedi le aiuole libere da concimare (quelle in programma sono scritte sotto, con 🔔), un anno passato com'era l'orto quell'anno, l'anno prossimo le colture già in programma (con ＋ Nuova coltura e una data futura, o accettando il piano della stagione nuova). Puoi mettere in programma una coltura anche dove adesso c'è ancora qualcosa: se per quella data sarà raccolto, l'app lo dice e va bene così; quando lo raccogli segnalo come finito. Ogni aiuola si vede con la scacchiera e la pacciamatura della sua coltura (se nello stesso anno se ne sono succedute più, quella rimasta più a lungo; «Adesso» l'ultima messa) e con le misure che aveva quell'anno. Tocca un'aiuola: anche lì in alto c'è lo stesso anno, con la scacchiera e le colture di quell'anno; con «Adesso» vedi solo quelle in corso, e sotto, a parte, quelle 🔔 in programma.",
    "📓 <b>Diario</b>: tutto quello che hai fatto, anno per anno; nell'anno prossimo le semine e i trapianti già decisi (🔔 in programma). In alto scegli l'anno e l'ordine: <b>data crescente</b> (dalla prima) o <b>decrescente</b> (dall'ultima). Nel Diario tocca <b>🗓️ Lavori dell'anno</b>: tutti i lavori di un anno (2026, 2027…), mese per mese: preparare e concimare le aiuole (con i grammi di pollina), semine e trapianti, raccolte e fine colture previste, vasi da rinnovare, agrumi, le tue annotazioni e i lavori generali del mese. ✅ fatto, 🔔 in programma, 📐 previsto, ⏰ da fare adesso; spunta «Mostra solo quelli ancora da fare» per vedere solo quelli che restano. Accanto a ogni ✏️ Modifica c'è <b>👁️ Vedi</b>: la apri solo per leggere, senza rischio di cambiare qualcosa. Il bottone <b>✅ Controlla date e posizioni</b> controlla tutte le colture dell'anno scelto: date fuori periodo, rotazione, cattivi vicini, caselle occupate da due colture insieme e, per le semine in semenzaio, l'aiuola dove andranno trapiantate.",
    "📍 <b>Luogo</b>: dov'è l'orto, il clima e la copia dei dati.",
  ] },
  { ico: "🟫", titolo: "Fare le aiuole", righe: [
    "Vai in 🌱 Orto e tocca <b>＋ Nuova aiuola</b>.",
    "Scrivi il numero (da sinistra a destra) e le misure in metri.",
    "Tante aiuole uguali? <b>＋ Più aiuole insieme</b>: scegli quante, le misure e <b>in quale fila stanno</b> (principale, dietro o davanti); se la fila non parte dal bordo scrivi la distanza della prima dal bordo sinistro.",
    "Vuoi dividerla in quadretti? Metti righe e colonne: è la <b>scacchiera proposta</b>. La pacciamatura dell'aiuola è anche lei solo una proposta.",
    "<b>Scacchiera e pacciamatura sono di ogni coltura.</b> Quando metti una coltura l'app propone quelle dell'aiuola; in ＋ Nuova coltura o ✏️ Modifica coltura puoi cambiarle (es. una coltura per fila: 1 riga e tante colonne quante file) senza toccare le altre colture, né quelle degli anni passati. Se una coltura vecchia si vede sbagliata, apri ✏️ Modifica coltura (anche dal 📓 Diario o da «Negli anni passati»), scrivi la sua scacchiera e riscegli le caselle.",
    "Le misure dell'aiuola sono cambiate? Scegli in alto a destra l'anno da cui cambiano (o «Adesso» per quest'anno), poi in ✏️ Modifica aiuola: il modulo mostra le misure di quell'anno; scrivi quelle nuove e scegli <b>da quando valgono</b> (propone l'anno che stai guardando). Negli anni prima l'aiuola resta com'era; «da sempre: correggo un errore» cambia anche gli anni passati. Se l'aiuola ha già misure diverse negli anni il menu c'è sempre: per rendere uguali tutti gli anni guarda un anno con le misure giuste, apri ✏️ Modifica aiuola, scegli «da sempre» e salva. Sotto il nome dell'aiuola vedi le misure di quest'anno e, se cambiano, «dal 2027: …».",
    "Aiuole su più file, una davanti all'altra? In ✏️ Modifica aiuola scegli <b>In quale fila sta</b> (dietro = verso il fondo, davanti = verso di te) e scrivi a quanti metri dal bordo sinistro comincia.",
    "Nella stessa aiuola (o sotto la stessa serra) due ortaggi con distanze diverse, come aglio a 21 per fila e cipolle a 14? Apri l'aiuola e tocca <b>✂️ Dividi in parti</b>: per ogni parte scrivi nome, larghezza e scacchiera. Le colture che c'erano vanno nella parte che scegli. Sulla mappa resta un'aiuola sola, con una serra e una porta; le parti si chiamano 5a, 5b…",
    "Toccando un'aiuola divisa sulla mappa si apre la parte toccata: in alto c'è il riquadro ✂️ con le altre parti, <b>✏️ Modifica aiuola</b> (serra, porta, misure dell'aiuola intera) e <b>Tutte le parti</b>.",
    "Le parti possono cambiare da un anno all'altro. In ✏️ Modifica parte scrivi <b>«C'è dal giorno»</b> e <b>«C'è fino al giorno»</b>: per esempio parti per le colture estive fino al 31 agosto e parti nuove per quelle autunnali dal 1° settembre; oppure, se nel 2027 togli la divisione, «fino al 31/12/2026» a tutte le parti e l'aiuola torna intera. «Adesso» mostra le parti di oggi; un anno mostra la divisione rimasta più mesi (le altre sono elencate sotto «Parti di altri periodi»). I periodi passati restano com'erano. «Elimina parte» su una parte che ha già delle colture la toglie solo dopo la fine della sua ultima coltura.",
    "Qualche quadretto non c'è davvero (vasi a piramide)? Sotto la scacchiera tocca <b>✕ Caselle che non esistono</b>.",
    "Ogni quadretto è un vaso? In ✏️ Modifica aiuola in <b>🏺 Le caselle sono vasi?</b> scegli tondi, quadrati o rettangolari e scrivi le misure di un vaso: sulla mappa vedi i vasi a piramide, e la storia dell'aiuola resta.",
    "Un'aiuola dove metti sempre la stessa pianta (la zucca sul tetto)? In ✏️ Modifica aiuola scegli <b>Sempre lo stesso ortaggio</b> 📌.",
    "Una serra? In ✏️ Modifica aiuola scegli <b>In serra o tunnel</b> 🏠 e il lato della <b>🚪 Porta</b>: sulla mappa è il tratto marrone.",
    "Sposti le serre da un anno all'altro? Spunta <b>🔁 Serra spostabile</b> in tutte le aiuole dove possono andare, anche in quelle all'aperto.",
    "Vasi sparsi in giardino (peperoncini, basilico)? Tocca <b>＋ Nuova aiuola</b> e in <b>Che cos'è</b> scegli 🏺 <b>vaso tondo</b> (scrivi il diametro), <b>vaso quadrato</b> (scrivi il lato) o <b>vaso rettangolare</b>. Mettili tutti nella zona «Vasi». Tanti vasi uguali? <b>＋ Più aiuole insieme</b> e in <b>Che cosa</b> scegli i vasi.",
    "Il capanno degli attrezzi? Tocca <b>＋ Nuova aiuola</b> e in <b>Che cos'è</b> scegli 🧰 <b>capanno</b>: si vede sulla mappa ma non si coltiva. Scegli il lato della <b>🚪 Porta</b>: sulla mappa è il tratto marrone. Se è una serra usata per gli attrezzi, scegli anche <b>In serra o tunnel</b>.",
  ] },
  { ico: "🔢", titolo: "Cambiare i numeri delle aiuole", righe: [
    "Dai un numero già usato e lascia la spunta <b>Fai posto</b>: le altre aiuole si spostano di uno.",
    "Per rifare 1, 2, 3…: tocca <b>⚙️</b> sotto il disegno dell'orto e spunta <b>Rinumera</b>. Si numera come si legge: dalla fila in fondo a quella davanti, ognuna da sinistra a destra.",
    "Non si perde niente: ogni aiuola si porta dietro la sua storia.",
  ] },
  { ico: "🗺️", titolo: "Le zone dell'orto", righe: [
    "Una zona nasce da sola quando crei un'aiuola con un nome di zona nuovo.",
    "Con più zone, in 🌱 Orto su <b>Tutti</b> vedi solo le piante dall'alto. Per l'elenco delle aiuole di una zona tocca il suo nome in alto, o <b>📋 Le aiuole di…</b> sotto la sua pianta.",
    "Per cambiare nome, vialetti e orientamento tocca <b>⚙️</b> sotto la pianta della zona. Lì c'è anche <b>🗑️ Elimina</b>: cancella la zona con tutte le sue aiuole, le colture e il diario. Prima di cancellare l'app fa da sola una 🕘 copia di sicurezza: se hai sbagliato, in 📍 Luogo tocca <b>🕘 Copie automatiche</b> e <b>↩️ Ripristina</b> quella con scritto «prima di eliminare la zona…».",
  ] },
  { ico: "🌱", titolo: "Seminare e piantare", righe: [
    "Apri l'aiuola e tocca <b>＋ Nuova coltura</b>, oppure tocca un quadretto vuoto della scacchiera.",
    "Scegli l'ortaggio: l'app ti dice la <b>prima data utile</b>.",
    "Semini <b>a spaglio</b> (seme sparso, non in file: rucola, lattughino, valerianella…)? Con «Semina a terra» spunta <b>🌾 A spaglio</b>: sulla mappa le caselle scelte (o tutta l'aiuola, o la parte) si riempiono di icone.",
    "Copri con il <b>tessuto non tessuto</b>? Scegli 🧣 in <b>Protezione all'inizio</b>: puoi seminare circa 2 settimane prima. Con una <b>⛺ miniserra</b> sugli archetti scegli se è <b>in TNT</b> (circa 2 settimane, non va mai aperta) o <b>in PVC trasparente</b> (circa 3 settimane): in ☀️ Oggi l'app ti ricorda di aprirla nelle giornate di sole e di annaffiare, perché la pioggia non entra.",
    "Semi in casa o in vasetti? Mettili nel 🪴 <b>Semenzaio</b> con <b>＋ Nuova semina</b>. Quando sono grandi tocca <b>Trapianta</b> e tocca l'aiuola sulla <b>🗺️ mappa</b>: vedi cosa c'è già dentro, quella scelta diventa gialla.",
    "Piantine comprate al vivaio? Nel 🪴 Semenzaio tocca <b>🛒 Piantine comprate</b>: vasetti, piantine per vasetto, prezzo, marca, negozio. Poi <b>Trapianta</b>. Nel 📓 Diario vedi quante ne hai comprate e quanto hai speso.",
    "Ne trapianti solo una parte? In «Quante piantine trapianti» scrivi il numero: le altre restano nel semenzaio, e le trapianti dopo, anche in un'altra aiuola.",
    "Pomodori, cavoli, zucchine e gli altri ortaggi a file larghe lasciano spazio libero per un mese o due: l'app ti propone 🌱 <b>Sfrutta lo spazio</b> con colture veloci (lattughino, ravanelli, rucola, basilico…) da mettere tra le file. Nella pagina dell'aiuola tocca <b>＋</b> accanto a quella che vuoi.",
    "Quando scegli ortaggio, aiuola e data, l'app ti dà il suo <b>giudizio</b>: ✅ <b>Va bene qui</b>, ⚠️ <b>Attenzione</b> o ⛔ <b>Sconsigliato qui</b>, con i motivi: la stessa famiglia c'era da poco (🔄), una malattia del terreno (🦠), vicini che non vanno d'accordo, una data fuori dal periodo giusto. Se è sconsigliato ti dice in quali aiuole della stessa zona starebbe meglio.",
    "Sotto il giudizio trovi: 🗓️ le date previste (trapianto, prima raccolta, fine), 🟤 <b>come concimare</b> l'aiuola e quanti kg (d'inverno letame 3 settimane prima; d'estate, tra una coltura e l'altra, pollina o stallatico pellettati e si pianta dopo 3–5 giorni; niente concime per fagioli e piselli o per un'insalata dopo un ortaggio esigente), 💧 <b>quanta acqua</b> e ogni quanto, 🪜 come coltivarlo <b>in verticale</b> per risparmiare terra, e 🔄 <b>cosa mettere dopo</b> nella stessa aiuola, prima gli ortaggi che coltivi già.",
    "Una coltura viene male (piante belle all'inizio, poi brutte e poco raccolto)? Sotto la coltura tocca <b>😟 Viene male</b>: basta questo. Oppure, quando la chiudi, in <b>Com'è andata</b> scegli <b>«Piante brutte / poco raccolto»</b> o, se è morta, <b>«Non è venuta / malattia»</b>. Per 3 anni, se rimetti la stessa famiglia in quell'aiuola, l'app ti avvisa della <b>stanchezza del terreno</b> e ti dà i rimedi se non puoi cambiare posto; se è venuta male due anni, la sconsiglia. Anche il piano dell'anno nuovo cerca un'altra aiuola.",
    "🤝 = buoni vicini.",
    "Le colture già scritte hanno lo stesso giudizio: nella pagina dell'aiuola sotto ogni coltura in corso o in programma, con <b>📋 Date, concime, acqua e cosa mettere dopo</b> da aprire. In 🌱 Orto il bottone <b>✅ Controlla le colture</b> le mostra tutte, zona per zona, prima quelle da rivedere. Per una coltura in programma sconsigliata l'app dice in quale aiuola della stessa zona starebbe meglio, o con quale coltura in programma conviene fare <b>scambio</b>; tocca <b>↪️ Sposta o cambia</b> e scegli l'aiuola.",
  ] },
  { ico: "🧺", titolo: "Raccogliere e scrivere nel diario", righe: [
    "Tocca <b>🧺 Raccolto</b> e scrivi quanti kg: a fine anno vedi cosa ha reso di più.",
    "<b>＋ Nota</b> o <b>＋ Annotazione</b> per annaffiature, concime, trattamenti.",
    "Una data futura diventa un promemoria 🔔 che vedi in ☀️ Oggi.",
    "Hai agrumi in vaso? In autunno, in ☀️ Oggi → 🔔 Da fare, l'app ti ricorda di metterli al riparo (e il meteo ti avvisa se la minima scende verso 4 °C); in primavera di riportarli fuori. Tocca <b>✅ Fatto</b> e il promemoria sparisce.",
    "Vasi con la stessa coltura: in 🔔 Da fare compare «Rinnova i vasi con la stessa coltura». Per le fragole ogni anno, con i passi (terra, compost, concime, telo, piantine da tenere e da comprare): le rifiorenti (scrivi «4 stagioni» o «rifiorente» nella varietà) da metà febbraio, le altre da metà agosto; in piena terra ogni 3 anni. Per basilico, peperoncini e gli altri ortaggi in vaso qualche settimana prima del trapianto, se c'erano anche l'anno prima: rinnova la terra o scambia qualche vaso con un'altra famiglia. Tocca ✅ Fatto quando hai finito.",
    "Hai cambiato la terra di un'aiuola (o l'hai scambiata con un'altra) per lasciare le piante dove sono? <b>＋ Annotazione</b> → <b>🪣 Terra cambiata</b> e scegli l'aiuola: da quel giorno l'app non conta più le colture di prima per la rotazione.",
    "Piante avvizzite o marce per colpa della terra (fusto marrone dentro, base marcia, palline sulle radici)? <b>＋ Annotazione</b> → <b>🦠 Malattia del terreno</b>, scegli l'aiuola, la malattia (o «Non so») e la famiglia: per 3–5 anni l'app ti avvisa in rosso se ci rimetti quella famiglia, e il piano dell'anno nuovo la tiene lontana.",
    "Quando la pianta è finita tocca <b>Fine coltura</b>: resta nella storia dell'aiuola.",
    "Nel 📓 Diario c'è <b>🏅 Medaglie</b>: arrivano da sole mentre usi l'app (primo raccolto da 10 kg, un anno senza avvisi di rotazione, la copia dei dati…).",
    "Per correggere o cancellare qualcosa tocca <b>✏️</b> (anche nel diario). In ✏️ Modifica coltura c'è anche la <b>data di fine</b>: per una coltura finita è quando l'hai tolta; per una coltura ancora nell'orto è la <b>fine prevista</b> (es. verze fino al 31 gennaio): fino a quel giorno resta in corso e la scacchiera la mostra, poi in 🗓️ Lavori dell'anno compare ⏰ «Fine prevista» per chiuderla. Negli anni passati di un'aiuola tocca un ortaggio per modificarlo, oppure <b>🔄 dopo e vicini</b> per vedere cosa mettere dopo lì (tocca per una nuova coltura), cosa evitare e fino a quando, e i suoi vicini. Sotto ogni anno c'è la scacchiera com'era: se cambi la scacchiera dell'aiuola (per esempio da pomodori a lattughe) la storia resta com'era.",
  ] },
  { ico: "🌳", titolo: "Giardino delle piante", righe: [
    "In 🌱 Orto tocca <b>🌳 Giardino delle piante</b> (il bottone dopo «Tutti»): qui stanno gli alberi da frutto, gli allori e gli agrumi in vaso.",
    "Vuoi rifare il giardino da capo (per esempio nell'orto di un amico copiato dal tuo)? In fondo alla pagina del giardino tocca <b>🗑️ Elimina tutte le piante</b>: se ne vanno le piante e il loro diario, la foto dall'alto resta (la cambi coi bottoni sotto la mappa). Prima l'app fa una 🕘 copia di sicurezza: per tornare indietro, 📍 Luogo → 🕘 Copie automatiche → ↩️ Ripristina.",
    "Tocca <b>＋ Nuova pianta</b>: scegli che pianta è, la varietà, l'anno in cui è stata piantata (anche circa), quanto è alta e larga, se è in vaso e le note (malattie, se produce poco).",
    "Con <b>📤 Salva piante e mappa in un file</b> salvi tutte le piante con la loro posizione e la foto dall'alto già allineata. Sull'altro telefono o sul PC tocca <b>📥 Carica piante da file</b>: aggiunge le piante nuove, aggiorna posizione, numero e dati di quelle che ci sono già e mette la foto (il diario resta com'è).",
    "Sulla mappa ogni cerchio è grande quanto la chioma, il nord è in alto e i quadretti sono di 5 m. Per metterla al posto giusto scegli la pianta e tocca <b>📍 Sposta sulla mappa</b>, poi tocca il punto. 🔔 = c'è un lavoro da fare.",
    "Tocca una pianta: vedi età, misure, note e il <b>📅 Calendario di cura</b> dei prossimi 12 mesi (potatura, spollonatura, trattamenti, concime, diradamento dei frutti, raccolta). Tocca «come si fa» per sapere come.",
    "Sulla mappa e nelle schede noce, fico, susino, caco, melograno, giuggiolo, goumi, nespolo e sambuco hanno un disegno loro; fichi e susini prendono il colore dalla varietà o dalle note (verde, nero, giallo, rosso).",
    "Con <b>🔢 Rinumera le piante</b> i numeri vanno in ordine come si legge la mappa: a file dall'alto in basso, ogni fila da destra a sinistra (la n. 1 è la più in alto a destra). Conviene farlo dopo aver messo le piante al posto giusto.",
    "Sotto la mappa apri <b>🛰️ Foto dall'alto sotto la mappa</b>: scegli una foto del giardino presa dritta dall'alto (per esempio Google Maps in vista Satellite 2D, con il nord in alto) e allineala con ➖ ➕ (<b>zoom</b> ingrandisce tutta la foto; <b>larghezza</b> e <b>altezza</b> la allungano solo in un verso, per le foto inclinate in 3D): con il pannello aperto i comandi stanno in una barra <b>sopra la mappa</b>, che resta in vista quando scorri; <b>✔ Fine</b> la chiude e con le frecce. La foto resta solo sul tuo telefono o PC; con 📤 Salva piante e mappa in un file la passi all'altro insieme alle piante.",
    "Dal PC la foto più nitida: <b>🌍 Foto da Google Maps</b> apre Google Maps a tutto schermo in vista satellite. Centra il giardino con le frecce, ingrandisci con ➕, poi tocca <b>📸 Fotografa</b> e, quando il browser chiede cosa condividere, scegli <b>questa scheda</b>: la parte nel riquadro tratteggiato va sotto la mappa già alla misura giusta. Sul telefono la fotografia non si può fare: passa la foto dal PC con 📤 Salva piante e mappa in un file.",
    "Nella finestra di Google puoi scrivere l'<b>indirizzo</b> (🔎 Cerca) o usare <b>📍 Dove sono</b>. Per la <b>vista 3D</b>: tocca <b>🧭 Vista 3D: apri Google Maps</b>, si apre già inclinato (se resta dritto: «Livelli» → «Altro» → «Visualizzazione globo», poi Ctrl + trascina col mouse), centra il giardino, torna nell'orto e tocca <b>📸 Fotografa la scheda di Google (3D)</b>: scegli la scheda di Google Maps e trascina col mouse un riquadro intorno al giardino. La foto 3D si allinea a mano con ➖ ➕ (zoom, poi larghezza e altezza).",
    "Più facile ancora: mettiti in mezzo al giardino e tocca <b>🛰️ Satellite dove sono (GPS)</b> (o <b>alla posizione dell'orto</b>). L'app scarica la foto dal satellite della zona (Esri World Imagery, gratuita; serve internet) già alla scala giusta: la sposti solo con le frecce finché gli alberi stanno sotto i cerchi.",
    "I trattamenti usano solo prodotti ammessi in biologico: rame, zolfo, olio bianco, caolino, trappole. In fondo alla pagina del giardino puoi spuntare <b>☠️ Proponi anche trattamenti non biologici</b>: compaiono anche fungicidi e insetticidi di sintesi (ticchiolatura, monilia, afidi, carpocapsa, mosca di ciliegie e olive), segnati col teschio ☠️, con le regole per usarli senza rischi.",
    "Nei trattamenti, sotto «come si fa», tocca il nome della malattia o del parassita (🩺 Com'è fatta): si apre la sua scheda con le foto, come riconoscerlo e cosa fare.",
    "Quando è il momento, il lavoro compare in ☀️ Oggi → 🔔 Da fare: fatto il lavoro tocca <b>✅ Fatto</b> e resta nel diario della pianta.",
    "Hai un'altra pianta uguale? Nella pagina della pianta tocca <b>⧉ Duplica pianta</b>: copia tipo, varietà, età e misure (non le note), le dà il numero dopo l'ultimo e poi ti fa toccare sulla mappa dove sta.",
    "Con <b>＋ Annotazione</b> nella pagina della pianta segni potature, trattamenti, raccolti in kg e osservazioni.",
  ] },
  { ico: "📋", titolo: "Preparare l'orto dell'anno nuovo", righe: [
    "In 🌱 Orto tocca <b>📋 Prepara l'orto</b>.",
    "Hai più orti? In <b>Per quale orto?</b> scegli <b>Tutti gli orti</b> o uno solo: con un orto solo l'app usa solo le sue colture e le sue aiuole, gli altri orti restano come li hai fatti tu. Dopo aver accettato puoi fare il piano anche di un altro orto.",
    "Hai già messo a mano qualche coltura dell'anno nuovo? Prima di iniziare l'app te le elenca: restano come le hai fatte tu. Con la spunta <b>Non riproporre questi ortaggi</b> il piano non li rimette in doppio.",
    "L'app parte da quello che hai coltivato l'anno scorso: togli ✕, cambia i m², aggiungi.",
    "Hai serre spostabili 🔁? Prima di calcolare spunta dove vanno quest'anno: l'app propone dove l'anno scorso c'era terra nuda.",
    "Sai già dove sposterai la serra l'anno prossimo? In ✏️ Modifica aiuola (delle aiuole 🔁) scegli <b>«Nel prossimo anno qui ci sarà»</b>: la serra o terra all'aperto. Quest'anno resta com'è; nella pianta con l'anno prossimo la serra si vede già nel posto nuovo, e il piano la usa.",
    "Tocca <b>🧮 Calcola il piano</b>: ogni aiuola passa all'altra con le sue piante e i suoi quadretti, così la terra cambia ortaggio ogni anno. Ogni ortaggio resta nel suo orto: se non c'è posto e cambia orto, l'app lo scrive (🧭).",
    "Verde = va bene. Arancio = da guardare. Rosso = problema. Con ✏️ cambi aiuola o date.",
    "Per ogni aiuola due righe coi mesi da gennaio a dicembre: sopra l'anno scorso (col bordo rosso le colture che non sono venute), sotto la proposta. Il tratteggio blu è quello che hai già messo in programma tu o che resta lì.",
    "Sotto ogni aiuola: cosa mettere <b>prima</b>, <b>tra</b> e <b>dopo</b> le colture quando la terra resta libera. Tocca <b>＋</b> per aggiungerlo al piano in quell'aiuola (poi con ✏️ cambi i m²). Poi: le erbe da mettere tra le piante (🌿), cosa far salire in verticale (🪜) e le piante alte da mettere sul lato nord (☀️).",
    "Tocca <b>✅ Accetta il piano</b>: semine, trapianti e concimi vanno nel 📓 Diario. Non ti va bene? <b>🗑️ Annulla il piano</b>.",
  ] },
  { ico: "🆕", titolo: "Progettare un orto a file (anche per un amico)", righe: [
    "In 🌱 Orto tocca <b>🆕 Progetta l'orto</b>. Scegli l'<b>orto</b> (la zona) e l'<b>anno</b>. Servono aiuole con le misure.",
    "Aggiungi gli ortaggi uno per uno con <b>＋ Aggiungi</b>. Per ognuno scrivi <b>quante piante</b> (o quante <b>file</b>), le distanze <b>sulla fila</b> e <b>tra le file</b> in centimetri, come lo metti (semina, piantine, semenzaio) e la data. Le distanze partono già strette, per un orto piccolo: i pomodori a 40 × 60 cm, a 20 cm dal bordo. Cambiale come vuoi.",
    "Vuoi la lattuga due volte? Aggiungila due volte, con due date. In <b>Dove</b> puoi scegliere tu l'aiuola.",
    "Accanto alla data di inizio c'è la <b>Fine</b>: l'app la stima, ma puoi cambiarla (per esempio carote che lasci fino a dicembre). Cancellala per tornare a quella stimata.",
    "<b>Dal bordo</b>: quanti centimetri lasciare tra la coltura e il bordo dell'aiuola. Se lo lasci vuoto vale il margine dell'aiuola, o metà della distanza della pianta se è più grande (pomodori 20 cm).",
    "Sotto c'è <b>📐 La proposta</b>, aiuola per aiuola. Per ogni stagione (🌱 primavera, ☀️ estate, 🍂 autunno) c'è il disegno in scala con ogni pianta. In alto c'è il fondo dell'aiuola, e la N segna il nord. Sotto il disegno, per ogni coltura: le file a quanti centimetri dal fondo, quante piante per fila e le date. Le piante alte stanno a nord.",
    "Le file partono <b>di traverso</b>, parallele al lato corto. Per metterle <b>per lungo</b>, parallele al lato lungo (comodo per lattughe, carote, cipolle), cambia <b>File</b> in alto, per tutte le aiuole, oppure il menu <b>File</b> sotto il nome di un'aiuola, solo per quella.",
    "Ogni aiuola ha i suoi <b>margini</b>, come un foglio: sinistra, alto, destra e basso, di solito 10 cm. Li cambi sotto il nome dell'aiuola, nella proposta; nel disegno sono il riquadro tratteggiato.",
    "Se in autunno l'aiuola ha colture e in inverno resta vuota, c'è lo stesso il disegno dell'inverno con <b>«vuota: concima»</b>, per ricordarti di concimarla.",
    "Quando una coltura finisce, la terra si usa ancora: <b>↔️ Libero</b> dice dove e quando c'è posto. Tocca <b>＋</b> per aggiungere quell'ortaggio.",
    "Va bene? Tocca <b>📝 Scrivi nel diario</b>: le colture vanno nel 📓 Diario «in programma», ognuna con le sue file nella scacchiera dell'aiuola, a strisce di 10 cm. C'è anche una concimazione per aiuola. Se rifai il progetto, quelle non ancora fatte vengono sostituite. <b>🗑️ Togli dal diario</b> le cancella.",
  ] },
  { ico: "🌙", titolo: "Seminare con la luna", righe: [
    "L'app mostra due lune, calcolate sul telefono senza internet. 🌾 <b>La luna dei contadini</b>: crescente o calante. In crescente si semina ciò che dà frutti e fiori (pomodori, zucchine, fagioli); in calante radici e bulbi, insalate e foglie, i trapianti e i raccolti da conservare.",
    "🌿 <b>La luna dei biodinamici</b> (calendario di Maria Thun): <b>⬆️ ascendente</b> o <b>⬇️ discendente</b> (in discendente si trapianta) e i giorni 🥕 <b>radice</b>, 🥬 <b>foglia</b>, 🌸 <b>fiore</b>, 🍅 <b>frutto</b>, secondo la costellazione. Ogni ortaggio si semina nei giorni della parte che si raccoglie. ⚠️ segna nodi lunari, perigeo ed eclissi, quando è meglio non seminare.",
    "In ☀️ <b>Oggi</b> c'è la luna del giorno e gli ortaggi di stagione adatti. In 📅 Calendario → <b>🌙 La luna giorno per giorno</b> scegli un ortaggio e un lavoro (semina in semenzaio, semina a terra, trapianto, raccolta: compaiono solo quelli che l'ortaggio ha) e spunta di cosa tener conto: 📅 le date del clima, 🌾 la luna dei contadini, 🌿 la luna biodinamica. Ogni giorno del mese ha il voto: ⭐ Ottimo = vanno bene tutte quelle spuntate. Nella scheda di ogni ortaggio ci sono i prossimi giorni buoni.",
    "La luna non cambia le date di semina, che vengono dal clima: aiuta a scegliere il giorno dentro quelle date. I cambi di costellazione usano i confini del metodo Thun e coincidono col calendario stampato entro un'ora circa. Il calendario stampato guarda anche i pianeti, che a volte cambiano il tipo di alcune ore o le rendono sfavorevoli: l'app guarda solo la luna. In 📍 Luogo scegli cosa vedere: tutte e due le lune, una sola o nessuna.",
  ] },
  { ico: "🩺", titolo: "Una pianta sta male", righe: [
    "In 🌱 Orto tocca <b>🩺 Malattie e parassiti</b>, oppure <b>🩺 Problema?</b> sotto la pianta.",
    "Tocca i segni che vedi (macchie, buchi, insetti…) e leggi cosa può essere e cosa fare.",
    "📷 Apri un problema (tocca il suo nome): in alto ci sono le foto di piante colpite, per confrontarle con la tua. Se in alto hai scelto l'ortaggio, vengono prima le foto di quell'ortaggio; sotto ogni foto c'è scritto su che pianta è («su fragola»). Con internet sono fino a 8: scorri di lato e tocca una foto per ingrandirla. Senza internet ne vedi una.",
    "Oppure fai una foto: <b>🎥 Inquadra dal vivo</b>, <b>📷 Scatta</b> o <b>🖼️ Dalla galleria</b>. Avvicinati alla foglia malata. Riconosce 22 cose: parassiti e malattie di ortaggi, alberi da frutto, vite, olivo e agrumi, i funghi sul tronco e le piante sane. Se prima scegli l'ortaggio, sbaglia meno.",
    "Ha indovinato? 👍. Ha sbagliato? 👎 e scegli quella giusta: così l'app impara. Quando ne hai raccolte un po', tocca <b>📤 Invia le foto</b> e poi <b>📧 Apri l'email</b>: scegli l'email e manda il file a <b>ilmioorto.app&#64;gmail.com</b> (l'indirizzo è già copiato, basta incollarlo). Le foto non contengono la posizione e servono solo a migliorare il riconoscimento per tutti.",
  ] },
  { ico: "📍", titolo: "La prima volta", righe: [
    "Vuoi imparare senza paura di sbagliare? Qui sopra tocca <b>🎓 Entra nell'orto didattico</b>: un orto per imparare giocando, con una guida passo passo. Per tornare al tuo tocca <b>Torna al mio orto</b>.",
    "Nell'orto didattico ci sono anche le <b>🏅 Missioni</b> (bottone giallo in alto): dieci sfide con le medaglie, da fare nell'ordine che vuoi (il bottone <b>Vai ▶</b> sotto ogni missione porta alla pagina giusta), un quiz e ⏩ la macchina del tempo. È un gioco per imparare, anche a scuola: il tuo orto vero non cambia.",
    "Vai nell'orto e in 📍 Luogo tocca <b>📍 Prendi la posizione col GPS</b>: l'app sistema le date per il tuo clima.",
    "Tocca un ortaggio e poi <b>☆</b> per segnarlo tra i tuoi ★: in ☀️ Oggi puoi vedere solo quelli.",
  ] },
  { ico: "💾", titolo: "Non perdere i dati", righe: [
    "I dati stanno solo su questo telefono.",
    "Ogni volta che apri l'app, se l'orto è cambiato, l'app ne tiene una <b>🕘 copia automatica</b> sul telefono. In 📍 Luogo scegli per quanti giorni conservarle (di solito 30): quelle più vecchie l'app le elimina da sola quando la apri, ma la più recente resta sempre. Hai cancellato qualcosa per sbaglio? In 📍 Luogo tocca <b>🕘 Copie automatiche</b> e <b>↩️ Ripristina</b> quella giusta; <b>🗑️</b> elimina una copia che non ti serve.",
    "Le copie automatiche però stanno sul telefono: ogni tanto, in 📍 Luogo, tocca <b>📤 Invia copia</b> e mandala a te stesso (WhatsApp o email). Se non lo fai da un mese, ☀️ Oggi te lo ricorda.",
    "La copia (📤 Invia copia o 💾 Scarica copia) contiene tutto: orti, aiuole, colture, diario e il 🌳 giardino delle piante con le posizioni e la foto dall'alto. 📂 Ripristina da file rimette tutto.",
    "Telefono nuovo? <b>📂 Ripristina da file</b> e scegli la copia.",
    "Compare <b>🔄 C'è una versione nuova</b>? Toccalo: l'app si aggiorna. L'app controlla da sola quando la apri o ci torni; per controllare subito, in fondo a questa pagina ❓ tocca <b>🔄 Controlla aggiornamenti</b> (lì c'è anche il numero della versione).",
  ] },
  { ico: "👥", titolo: "Più persone, più orti", righe: [
    "Vuoi consigliare l'app a un amico? In fondo a 📍 Luogo, in <b>Consiglia l'app</b>, tocca <b>💬 WhatsApp</b> o <b>📧 Email</b>: parte un messaggio con il link e le istruzioni per installarla.",
    "Vuoi far vedere il tuo orto a un vicino? Tocca <b>📤 Invia copia</b> in 📍 Luogo e mandagliela su WhatsApp.",
    "Lui, in WhatsApp, <b>tiene premuto</b> il messaggio col file, tocca ↗️ <b>Condividi</b> e sceglie <b>Il mio orto</b>: l'app si apre e chiede se è l'orto di un'altra persona. Il suo non cambia.",
    "Oppure, nel suo telefono, in 📍 Luogo tocca <b>📥 Aggiungi l'orto di un'altra persona</b> e sceglie il file (di solito è in «Recenti»).",
    "Su iPad i menu a tendina (per esempio l'anno o la pacciamatura) si aprono come un elenco di bottoni grandi al centro dello schermo: tocca la voce che vuoi, o «Annulla».",
    "Hai più orti e uno lo coltiva un amico? In <b>📤 Invia copia</b> scegli in «Cosa mandare» <b>Solo «nome dell'orto»</b>: il file ha solo quell'orto, con aiuole, colture e diario, senza gli altri orti e senza il giardino delle piante. L'amico lo apre come il suo orto (📂 Ripristina da file, oppure «È il mio orto» quando lo riceve).",
    "L'app chiede due nomi: <b>di chi è l'orto che aggiungi</b> (quello del file) e, la prima volta, <b>di chi è l'orto che c'è già</b> su quel telefono o tablet (di solito il nome di chi lo usa). Accanto vedi quante aiuole ha ciascuno. Nome sbagliato? In 📍 Luogo, in «👥 Gli orti su questo telefono», tocca ✏️ accanto all'orto: lì vedi anche quante aiuole e colture ha ognuno e qual è «il primo su questo dispositivo».",
    "Quando sul telefono ci sono più orti, all'apertura l'app chiede <b>Di chi è l'orto?</b>. In alto vedi 👤 e il nome.",
    "In 📍 Luogo puoi aprire un altro orto, cambiargli nome ✏️ o eliminare una copia che non serve più 🗑️.",
  ] },
  { ico: "📜", titolo: "Licenza e crediti", righe: [
    "© 2026 Antonio Colombo. L'app è gratuita: puoi usarla, copiarla e regalarla, anche a scuole e associazioni.",
    "Il programma ha la licenza <b>GNU GPL 3</b>: chi lo modifica e lo distribuisce deve lasciarlo libero e citare l'autore.",
    "I testi (schede, calendari, consigli, guida, missioni, quiz) hanno la licenza <b>Creative Commons BY-NC-SA 4.0</b>: si possono copiare e adattare, anche per le lezioni, citando «Antonio Colombo – Il mio orto», ma non per guadagnarci.",
    "Foto delle piante: <b>Wikimedia Commons</b>. Foto delle malattie: <b>iNaturalist</b> e <b>Wikimedia Commons</b>. Autore e licenza sono sotto ogni foto. Meteo: <b>Open-Meteo</b> (CC BY 4.0). Terreno: <b>ISRIC SoilGrids</b> (CC BY 4.0). Nome del luogo: <b>BigDataCloud</b>.",
    "Riconoscimento delle malattie: modello fatto con <b>Ultralytics YOLO</b> su foto di <b>PlantDoc</b> e <b>iNaturalist</b>, e fatto girare con <b>ONNX Runtime</b>. La luna è calcolata dall'app (algoritmi di J. Meeus; metodo biodinamico di Maria Thun).",
    "Tutti i dettagli sono nel file <b>LICENZA.md</b> del progetto su GitHub.",
    "Hai trovato un errore, hai un'idea o vuoi usare i testi in un altro modo? Scrivi a <b>ilmioorto.app&#64;gmail.com</b> <button type=\"button\" class=\"secondario piccolo\" data-scrivimi>✉️ Scrivimi</button>",
  ] },
];

function vistaAiuto() {
  return `<h2>❓ Come si usa</h2>
    ${htmlInvitoProva()}
    <p class="tenue">Una pagina per ogni cosa. Tocca un titolo per aprirlo.</p>
    ${GUIDA.map((g, k) => `<details class="carta guida"${k === 0 ? " open" : ""}>
      <summary><span class="guida-ico">${g.ico}</span> ${g.titolo}</summary>
      <ol>${g.righe.map((r) => `<li>${r}</li>`).join("")}</ol>
    </details>`).join("")}
    <p class="tenue piccolo">Ti sei perso? Tocca 🌱 Orto in basso e riparti da lì. Niente si rompe: quasi tutto si può correggere con ✏️.</p>
    <p class="tenue piccolo" style="text-align:center">Il mio orto · versione ${nomeVersione()} del ${fmtLungo(daISO(DATA_VERSIONE))}</p>
    <div class="riga-bottoni" style="justify-content:center"><button class="secondario" id="controlla-versione">🔄 Controlla aggiornamenti</button></div>`;
}
