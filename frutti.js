// =============================================================================
// Frutti e agrumi: alberi e arbusti da frutto comuni nella zona di Lecco (lago,
// 200–600 m). Stanno in ORTAGGI come gli ortaggi (si mettono in un'aiuola, si
// segnano nel diario, hanno la luna e le malattie) ma con frutta: true:
// - non compaiono nel Calendario degli ortaggi, nelle consociazioni, nella
//   rotazione, nel quiz e nel piano (sono perenni, vedi PERENNI in piano.js);
// - hanno la loro pagina #frutti (calendario con messa a dimora, potatura e
//   raccolta) e la loro scheda (schedaFrutto) con terreno, esposizione, freddo,
//   impollinazione, potatura, concime e malattie.
// tra = messa a dimora, pot = potatura principale, rac = raccolta (come in
// data.js: date per ultima brinata 20 aprile e prima brinata 10 novembre).
// Gli agrumi (famiglia rutacee, in data.js) diventano frutta qui sotto.
// Questo file va caricato subito dopo data.js.
// =============================================================================

Object.assign(FAMIGLIE, {
  vitacee: "Vitacee (vite)",
  actinidiacee: "Actinidiacee (kiwi)",
  ebenacee: "Ebenacee (caco)",
  grossulariacee: "Grossulariacee (ribes)",
  oleacee: "Oleacee (olivo)",
  litracee: "Litracee (melograno)",
  ericacee: "Ericacee (corbezzolo, mirtillo)",
  ramnacee: "Ramnacee (giuggiolo)",
  eleagnacee: "Eleagnacee (goumi)",
  moracee: "Moracee (fico, gelso)",
  juglandacee: "Juglandacee (noce)",
  betulacee: "Betulacee (nocciolo)",
});

// Date comuni: piante a radice nuda in autunno o a fine inverno (non col gelo);
// sempreverdi in primavera o a fine estate.
const DIMORA_SPOGLIE = [["11-01", "12-15"], ["02-15", "03-31"]];
const DIMORA_SEMPREVERDI = [["03-20", "05-31"], ["09-01", "10-15"]];
const CONCIME_FRUTTI = "In autunno o a fine inverno letame maturo o compost intorno alla pianta, fino all'ampiezza della chioma (non contro il tronco); in primavera un concime per frutti. Niente concime dopo luglio.";
const CONCIME_POCO = "Poco: un po' di compost a fine inverno. Troppo concime dà foglie e malattie invece dei frutti.";

const FRUTTI = [
  { id: "pesco", nome: "Pesco (e nettarina)", emoji: "🍑", fam: "rosacee", esig: "alta", latino: "Prunus persica",
    tra: DIMORA_SPOGLIE, rac: [["06-20", "09-15"]], pot: [["02-15", "03-31"]], dist: "4 × 5 m", forma: "albero alto 3–4 m, a vaso",
    terreno: "Sciolto e ben drenato, non calcareo (col calcare le foglie ingialliscono). Teme i ristagni d'acqua.",
    esposizione: "Pieno sole, riparato dal vento.",
    freddo: "Rustico (−15 °C), ma le gelate di marzo e aprile rovinano i fiori.",
    impollinazione: "Autofertile: basta una pianta.",
    produzione: "Dal 3° anno.",
    potatura: "Fa frutti sui rami di un anno: ogni anno accorcia o togli quelli che hanno già fruttificato e lascia i nuovi. Forma a vaso, aperta al centro. Pota a fine inverno, quando si vedono i bottoni dei fiori. A maggio dirada i frutticini: uno ogni 15–20 cm.",
    concime: CONCIME_FRUTTI,
    note: "Il trattamento più importante è contro la bolla: rame alla caduta delle foglie e di nuovo a fine inverno, prima che si aprano le gemme. Le pesche sono mature quando cedono un po' e profumano." },
  { id: "ciliegio", nome: "Ciliegio", emoji: "🍒", fam: "rosacee", esig: "media", latino: "Prunus avium",
    tra: DIMORA_SPOGLIE, rac: [["05-20", "07-10"]], pot: [["07-01", "08-31"]], dist: "6 × 7 m (su portinnesto nanizzante 4 × 5 m)", forma: "albero grande, 6–10 m (nanizzante 3–4 m)",
    terreno: "Profondo e ben drenato. Teme i ristagni: le radici soffocano.",
    esposizione: "Pieno sole.",
    freddo: "Molto rustico; i fiori temono le gelate tardive.",
    impollinazione: "Quasi tutte le varietà hanno bisogno di un'altra varietà di ciliegio vicino che fiorisca insieme. Autofertili: Lapins, Sweetheart, Stella.",
    produzione: "Dal 4°–5° anno.",
    potatura: "Pota poco e in estate, dopo la raccolta: i tagli d'inverno fanno uscire la gomma. Togli rami secchi, incrociati e i polloni alla base.",
    concime: CONCIME_FRUTTI,
    note: "Proteggi le ciliegie dagli uccelli con una rete. Contro la mosca delle ciliegie e la Drosophila suzukii raccogli appena mature e non lasciare frutti marci sotto la pianta." },
  { id: "amarena", nome: "Amareno (amarena, visciola)", emoji: "🍒", fam: "rosacee", esig: "media", latino: "Prunus cerasus",
    tra: DIMORA_SPOGLIE, rac: [["06-15", "07-20"]], pot: [["07-15", "08-31"]], dist: "4 × 5 m", forma: "piccolo albero, 3–5 m",
    terreno: "Si adatta, anche a terreni più poveri e calcarei del ciliegio.",
    esposizione: "Sole; tollera la mezz'ombra.",
    freddo: "Molto rustico.",
    impollinazione: "Autofertile: basta una pianta.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Dopo la raccolta: dirada i rami vecchi ed esauriti, accorcia quelli troppo lunghi e penduli.",
    concime: CONCIME_FRUTTI,
    note: "Frutti aciduli per marmellate, sciroppi e amarene sciroppate. Fa molti polloni dalle radici: toglili." },
  { id: "albicocco", nome: "Albicocco", emoji: "🍑", fam: "rosacee", esig: "media", latino: "Prunus armeniaca",
    tra: DIMORA_SPOGLIE, rac: [["06-20", "07-31"]], pot: [["08-01", "09-15"]], dist: "4 × 5 m", forma: "albero alto 4–5 m, a vaso",
    terreno: "Ben drenato, anche calcareo. Teme molto i ristagni.",
    esposizione: "Pieno sole, posto caldo e riparato (contro un muro a sud).",
    freddo: "Rustico, ma fiorisce presto (marzo): gelate tardive e pioggia in fioritura riducono il raccolto.",
    impollinazione: "In genere autofertile.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Leggera, a fine estate dopo la raccolta (i tagli si chiudono meglio e fa meno gomma). Evita i tagli grossi.",
    concime: CONCIME_FRUTTI,
    note: "Scegli varietà a fioritura tardiva. Rame a fine inverno contro corineo e monilia." },
  { id: "susino", nome: "Susino (giallo, rosso o nero)", emoji: "🟣", fam: "rosacee", esig: "media", latino: "Prunus domestica, Prunus salicina",
    tra: DIMORA_SPOGLIE, rac: [["07-01", "09-15"]], pot: [["02-01", "03-15"]], dist: "4 × 5 m", forma: "albero alto 4–5 m",
    terreno: "Si adatta, anche argilloso.",
    esposizione: "Pieno sole.",
    freddo: "Rustico.",
    impollinazione: "Le susine europee (Stanley, Regina Claudia, Ramassin) sono spesso autofertili; quelle cino-giapponesi (Black Amber, Angeleno, Shiro) vogliono un'altra varietà vicino.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Leggera: togli succhioni, rami secchi e incrociati; i tagli grossi meglio in estate.",
    concime: CONCIME_FRUTTI,
    note: "Con molti frutti dirada a fine maggio, altrimenti i rami si spezzano e l'anno dopo produce poco." },
  { id: "pero", nome: "Pero", emoji: "🍐", fam: "rosacee", esig: "media", latino: "Pyrus communis",
    tra: DIMORA_SPOGLIE, rac: [["07-20", "10-15"]], pot: [["01-15", "03-15"]], dist: "4 × 4 m (su cotogno 2 × 3,5 m)", forma: "albero, a vaso o a spalliera",
    terreno: "Fresco e profondo. Su portinnesto cotogno teme il calcare (foglie gialle): in terreno calcareo scegli il franco.",
    esposizione: "Pieno sole.",
    freddo: "Molto rustico.",
    impollinazione: "Serve un'altra varietà di pero che fiorisca insieme (es. Williams con Abate o Conference).",
    produzione: "Dal 4°–5° anno (su cotogno dal 3°).",
    potatura: "D'inverno: lascia le lamburde (rametti corti con le gemme da fiore), togli i succhioni verticali e i rami che si incrociano. A giugno dirada i frutticini.",
    concime: CONCIME_FRUTTI,
    note: "Le pere d'estate si raccolgono quando cambiano colore; quelle d'autunno e d'inverno ancora dure, e maturano in cantina." },
  { id: "melo", nome: "Melo", emoji: "🍎", fam: "rosacee", esig: "media", latino: "Malus domestica",
    tra: DIMORA_SPOGLIE, rac: [["08-01", "10-31"]], pot: [["01-15", "03-15"]], dist: "4 × 4 m (nanizzante 1,5 × 3 m)", forma: "albero, a vaso, fusetto o spalliera",
    terreno: "Fresco, profondo e ben drenato.",
    esposizione: "Pieno sole.",
    freddo: "Molto rustico.",
    impollinazione: "Serve un'altra varietà di melo (o un melo da fiore) vicino.",
    produzione: "Dal 3°–4° anno (nanizzante dal 2°).",
    potatura: "D'inverno: arieggia la chioma, lascia le lamburde, togli succhioni e rami secchi. A giugno dirada: un frutto per mazzetto.",
    concime: CONCIME_FRUTTI,
    note: "Varietà resistenti alla ticchiolatura (Topaz, Florina, Renetta del Canada è sensibile) riducono molto i trattamenti." },
  { id: "vite", nome: "Vite (uva da tavola e da vino)", emoji: "🍇", fam: "vitacee", esig: "media", latino: "Vitis vinifera",
    tra: DIMORA_SPOGLIE, rac: [["08-20", "10-15"]], pot: [["01-15", "03-10"]], dist: "1–1,2 m tra le piante, 2,5 m tra i filari (o a pergola)", forma: "rampicante: filare, spalliera o pergola",
    terreno: "Anche povero e sassoso, purché drenato. Teme i ristagni.",
    esposizione: "Pieno sole, ben arieggiata.",
    freddo: "Rustica (−15 °C).",
    impollinazione: "Autofertile.",
    produzione: "Dal 3° anno.",
    potatura: "Secca d'inverno, a guyot (un tralcio di 8–10 gemme più uno sperone di 2) o a cordone speronato. In estate togli i germogli in più e le femminelle, cima i tralci e sfoglia intorno ai grappoli.",
    concime: CONCIME_POCO,
    note: "Peronospora e oidio sono i nemici principali: rame e zolfo dal germogliamento all'invaiatura, soprattutto dopo le piogge. Varietà resistenti (PIWI, uve americane come l'uva fragola) ne hanno bisogno molto meno." },
  { id: "kiwi", nome: "Kiwi verde", emoji: "🥝", fam: "actinidiacee", esig: "alta", latino: "Actinidia deliciosa",
    tra: [["02-15", "04-15"]], rac: [["10-20", "11-20"]], pot: [["01-15", "02-28"]], dist: "4–5 m tra le piante, su pergola o spalliera alta 2 m", forma: "rampicante vigoroso, su pergola",
    terreno: "Fertile, fresco, ricco di sostanza organica, leggermente acido. Teme sia i ristagni sia la siccità; niente calcare.",
    esposizione: "Sole, riparato dal vento.",
    freddo: "La pianta adulta regge −10/−12 °C; i germogli teneri gelano ad aprile. Il primo inverno proteggi il tronco.",
    impollinazione: "Piante maschio e femmina separate: 1 maschio (es. Tomuri) ogni 5–8 femmine (es. Hayward), che fioriscano insieme.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Fa frutti sui germogli dell'anno nati dai tralci di un anno: d'inverno lascia tralci di un anno con 8–12 gemme e togli quelli che hanno già prodotto. In estate cima i germogli 6–8 foglie dopo l'ultimo frutto.",
    concime: "Tanto: letame maturo in autunno, concime a primavera, pacciamatura. Annaffia molto in estate.",
    note: "Raccogli i kiwi ancora duri prima delle gelate e falli maturare in casa (con una mela vicino maturano prima)." },
  { id: "kiwi-giallo", nome: "Kiwi giallo", emoji: "🥝", fam: "actinidiacee", esig: "alta", latino: "Actinidia chinensis",
    tra: [["02-15", "04-15"]], rac: [["10-01", "11-10"]], pot: [["01-15", "02-28"]], dist: "4–5 m tra le piante, su pergola o spalliera alta 2 m", forma: "rampicante vigoroso, su pergola",
    terreno: "Come il kiwi verde: fertile, fresco, leggermente acido, drenato.",
    esposizione: "Sole, riparato dal vento.",
    freddo: "Un po' più delicato del verde: germoglia prima e teme di più le gelate di aprile.",
    impollinazione: "Piante maschio e femmina separate: serve il maschio adatto alla varietà gialla (chiedi al vivaio: fiorisce prima di quello del kiwi verde).",
    produzione: "Dal 3°–4° anno.",
    potatura: "Come il kiwi verde: d'inverno tralci di un anno con 8–12 gemme, in estate cimature.",
    concime: "Tanto: letame maturo in autunno, concime a primavera, pacciamatura. Annaffia molto in estate.",
    note: "Più dolce del verde, matura prima. È più sensibile al cancro batterico (PSA): compra piante certificate." },
  { id: "caco", nome: "Caco (kaki)", emoji: "🟠", fam: "ebenacee", esig: "media", latino: "Diospyros kaki",
    tra: DIMORA_SPOGLIE, rac: [["10-15", "12-15"]], pot: [["01-15", "03-15"]], dist: "5 × 6 m", forma: "albero alto 5–8 m",
    terreno: "Profondo e fresco; si adatta.",
    esposizione: "Pieno sole.",
    freddo: "Rustico fino a −15 °C; da giovane proteggilo.",
    impollinazione: "Fa frutti anche senza impollinazione: basta una pianta.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Leggera, di sfoltimento. Fa frutti sui germogli dell'anno: non accorciare tutti i rami.",
    concime: CONCIME_FRUTTI,
    note: "Quasi senza malattie. I cachi astringenti si raccolgono colorati ma duri e si lasciano ammezzire in casa; i «cachi mela» (non astringenti) si mangiano sodi." },
  { id: "fico", nome: "Fico", emoji: "🟣", fam: "moracee", esig: "bassa", latino: "Ficus carica",
    tra: [["03-01", "04-30"]], rac: [["06-20", "07-15"], ["08-10", "10-15"]], pot: [["02-15", "03-31"]], dist: "5 × 5 m", forma: "albero o grande cespuglio, 3–6 m",
    terreno: "Qualsiasi, anche povero e sassoso, purché drenato.",
    esposizione: "Pieno sole, posto caldo; contro un muro a sud è perfetto.",
    freddo: "Regge −10/−12 °C; vicino al lago va bene. Se gela, ricaccia dalla base.",
    impollinazione: "Le varietà comuni fanno frutti senza impollinazione.",
    produzione: "Dal 2°–3° anno.",
    potatura: "Poca, a fine inverno dopo le gelate: togli rami secchi, mal messi e polloni.",
    concime: CONCIME_POCO,
    note: "Le varietà bifere danno i fioroni a giugno-luglio e i fichi veri a fine estate. Il lattice irrita la pelle: usa i guanti." },
  { id: "gelso", nome: "Gelso (more di gelso)", emoji: "🟣", fam: "moracee", esig: "bassa", latino: "Morus alba, Morus nigra",
    tra: DIMORA_SPOGLIE, rac: [["06-05", "07-31"]], pot: [["12-01", "02-28"]], dist: "6 × 6 m", forma: "albero, 8–15 m (con la potatura si tiene basso)",
    terreno: "Qualsiasi, anche povero o sassoso, purché non resti fradicio.",
    esposizione: "Pieno sole.",
    freddo: "Molto rustico: il gelso bianco regge −20 °C, il gelso nero un po' meno.",
    impollinazione: "Il gelso bianco spesso ha piante maschili, senza frutti, e piante femminili; le varietà da frutto e il gelso nero fanno frutti anche da sole.",
    produzione: "Dal 3°–5° anno; un albero adulto ne dà moltissime.",
    potatura: "A fine inverno, quando è spoglio. Per i frutti basta togliere i rami secchi o incrociati e tenerlo basso, così le more si raccolgono comodamente. La vecchia potatura a «capitozza», con i rami tagliati tutti ogni 1–2 anni, serviva a fare foglie per i bachi e toglie quasi tutti i frutti.",
    concime: CONCIME_POCO,
    note: "In Brianza e attorno al lago i gelsi si piantavano per i bachi da seta, che mangiano solo le loro foglie: molti di quelli rimasti sono gelsi bianchi. Il gelso bianco (Morus alba) fa more bianche, rosa o viola, dolci e delicate. Il gelso nero (Morus nigra) fa more nere più grandi e aromatiche, un po' acidule. Le more maturano poco alla volta tra giugno e luglio e cadono da sole: stendi un telo sotto l'albero e scuoti i rami. Si mangiano fresche (durano 1–2 giorni), in marmellata, sciroppo, gelato o seccate. Le more scure macchiano pavimenti, auto e vestiti: non piantarlo vicino al parcheggio o al terrazzo. Mangia solo le more mature: quelle acerbe e il lattice bianco di foglie e rametti possono dare mal di pancia." },
  { id: "ribes", nome: "Ribes", emoji: "🔴", fam: "grossulariacee", esig: "media", latino: "Ribes rubrum, Ribes nigrum",
    tra: DIMORA_SPOGLIE, rac: [["06-15", "07-31"]], pot: [["11-15", "02-28"]], dist: "1,2 m in fila, file a 2 m", forma: "cespuglio alto 1–1,5 m",
    terreno: "Fresco, ricco di humus.",
    esposizione: "Sole o mezz'ombra (al caldo preferisce un po' d'ombra).",
    freddo: "Molto rustico.",
    impollinazione: "Autofertile; con due varietà produce di più.",
    produzione: "Dal 2° anno.",
    potatura: "Tieni 8–10 rami di età diverse: ogni inverno togli alla base i più vecchi di 3–4 anni.",
    concime: CONCIME_FRUTTI,
    note: "Pacciama con paglia o foglie: le radici sono superficiali e soffrono la siccità." },
  { id: "lampone", nome: "Lampone", emoji: "🔴", fam: "rosacee", esig: "media", latino: "Rubus idaeus",
    tra: DIMORA_SPOGLIE, rac: [["06-15", "10-15"]], pot: [["02-01", "03-01"], ["08-01", "09-15"]], dist: "0,5 m in fila, file a 1,8 m, con fili di sostegno", forma: "tralci alti 1,5–2 m",
    terreno: "Fresco, ricco di humus, leggermente acido. Teme i ristagni.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Molto rustico.",
    impollinazione: "Autofertile.",
    produzione: "Dal 2° anno (i rifiorenti già il 1° autunno).",
    potatura: "Uniferi (un raccolto in estate): dopo la raccolta taglia alla base i tralci che hanno prodotto. Rifiorenti: a fine inverno taglia tutti i tralci a terra per un raccolto abbondante in autunno.",
    concime: CONCIME_FRUTTI,
    note: "Si allarga con i polloni: tienilo in una fila e togli quelli fuori posto." },
  { id: "mora", nome: "Mora (rovo senza spine)", emoji: "⚫", fam: "rosacee", esig: "media", latino: "Rubus fruticosus",
    tra: DIMORA_SPOGLIE, rac: [["07-15", "09-30"]], pot: [["08-15", "09-30"]], dist: "1,5–2 m in fila, su spalliera", forma: "tralci lunghi 3–4 m, su fili",
    terreno: "Si adatta.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Molto rustico.",
    impollinazione: "Autofertile.",
    produzione: "Dal 2° anno.",
    potatura: "Dopo la raccolta taglia alla base i tralci che hanno prodotto; lega i nuovi alla spalliera.",
    concime: CONCIME_FRUTTI,
    note: "Le more sono mature quando sono nere lucide e si staccano da sole." },
  { id: "mirtillo", nome: "Mirtillo gigante", emoji: "🔵", fam: "ericacee", esig: "media", latino: "Vaccinium corymbosum",
    tra: [["10-15", "12-15"], ["02-15", "04-15"]], rac: [["07-01", "09-15"]], pot: [["01-15", "03-15"]], dist: "1 × 2 m", forma: "cespuglio alto 1,5–2 m",
    terreno: "ACIDO (pH 4,5–5,5): terriccio per acidofile, mai calcare. Ben drenato ma sempre fresco.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Molto rustico.",
    impollinazione: "Parzialmente autofertile: con due varietà diverse fa più frutti e più grossi.",
    produzione: "Dal 2°–3° anno.",
    potatura: "Dal 4° anno ogni inverno togli alla base 1–2 rami vecchi.",
    concime: "Concime per acidofile in primavera; mai letame fresco né cenere. Annaffia con acqua piovana.",
    note: "In terreno calcareo coltivalo in un grande vaso o in una buca riempita di terriccio acido." },
  { id: "olivo", nome: "Olivo", emoji: "🫒", fam: "oleacee", esig: "bassa", latino: "Olea europaea",
    tra: DIMORA_SEMPREVERDI, rac: [["10-20", "12-15"]], pot: [["03-01", "04-30"]], dist: "5 × 6 m", forma: "albero sempreverde, a vaso",
    terreno: "Drenato, anche povero e sassoso. Teme i ristagni.",
    esposizione: "Pieno sole, posto caldo.",
    freddo: "Regge −8/−10 °C per poco tempo: sul lago cresce bene, evita le conche fredde.",
    impollinazione: "Molte varietà vogliono un'altra varietà vicino (es. Leccino con Pendolino).",
    produzione: "Dal 4°–5° anno.",
    potatura: "In primavera, a vaso: arieggia la chioma, togli polloni e succhioni. Fa olive sui rami di un anno.",
    concime: CONCIME_POCO,
    note: "Sul Lario si coltiva da secoli. Contro l'occhio di pavone: rame in primavera e in autunno." },
  { id: "nespolo", nome: "Nespolo comune (nespola d'inverno)", emoji: "🟤", fam: "rosacee", esig: "bassa", latino: "Mespilus germanica",
    tra: DIMORA_SPOGLIE, rac: [["10-20", "11-30"]], pot: [["01-15", "03-15"]], dist: "4 × 4 m", forma: "piccolo albero, 3–5 m",
    terreno: "Si adatta.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Molto rustico.",
    impollinazione: "Autofertile.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Poca, solo pulizia di rami secchi e incrociati.",
    concime: CONCIME_POCO,
    note: "Le nespole si raccolgono dure a fine ottobre-novembre e si mangiano «ammezzite», dopo qualche settimana sulla paglia, quando diventano marroni e morbide." },
  { id: "nespolo-giappone", nome: "Nespolo del Giappone", emoji: "🟡", fam: "rosacee", esig: "media", latino: "Eriobotrya japonica",
    tra: DIMORA_SEMPREVERDI, rac: [["05-01", "06-15"]], pot: [["06-15", "07-31"]], dist: "5 × 5 m", forma: "albero sempreverde, 4–6 m",
    terreno: "Drenato e fertile.",
    esposizione: "Pieno sole, riparato.",
    freddo: "La pianta regge −10 °C, ma fiorisce in autunno-inverno: fiori e frutticini gelano sotto −3 °C. Meglio vicino al lago e contro un muro.",
    impollinazione: "In genere autofertile.",
    produzione: "Dal 4°–5° anno.",
    potatura: "Dopo la raccolta, solo sfoltire. In inverno dirada i grappoli di frutticini: frutti più grossi.",
    concime: CONCIME_FRUTTI,
    note: "Le nespole del Giappone maturano a maggio, prima di tutti gli altri frutti." },
  { id: "melograno", nome: "Melograno", emoji: "🔴", fam: "litracee", esig: "bassa", latino: "Punica granatum",
    tra: [["03-01", "04-30"]], rac: [["09-20", "11-10"]], pot: [["02-15", "03-31"]], dist: "3–4 m", forma: "cespuglio o piccolo albero, 3–4 m",
    terreno: "Qualsiasi, anche calcareo e povero, purché drenato.",
    esposizione: "Pieno sole, posto caldo.",
    freddo: "Regge circa −12 °C.",
    impollinazione: "Autofertile.",
    produzione: "Dal 3°–4° anno.",
    potatura: "A fine inverno: togli i polloni dalla base e tieni 3–5 fusti o un piccolo albero.",
    concime: CONCIME_POCO,
    note: "Le melagrane si spaccano con le piogge dopo la siccità: annaffia regolarmente a fine estate e raccogli appena colorate." },
  { id: "arancio-amaro", nome: "Arancio amaro (melangolo)", emoji: "🍊", fam: "rutacee", esig: "media", latino: "Citrus × aurantium", rustico: true,
    tra: [["04-01", "05-31"]], rac: [["12-01", "03-31"]], pot: [["03-15", "04-30"]], dist: "4 × 4 m (o vaso grande)", forma: "piccolo albero sempreverde, 3–5 m",
    terreno: "Drenato, neutro o leggermente acido.",
    esposizione: "Pieno sole, riparato.",
    freddo: "Il più rustico degli agrumi comuni: −8 °C per poco tempo. In piena terra solo in un posto riparato vicino al lago, altrimenti in vaso, da ritirare nelle notti più fredde.",
    impollinazione: "Autofertile.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Poca, in primavera: togli rami secchi e quelli interni. Attenzione alle spine.",
    concime: "Concime per agrumi con ferro da marzo a settembre.",
    note: "Frutti amari per la marmellata d'arance amare e i liquori; fiori profumatissimi (zagara). È il portinnesto classico degli agrumi." },
  { id: "corbezzolo", nome: "Corbezzolo", emoji: "🔴", fam: "ericacee", esig: "bassa", latino: "Arbutus unedo",
    tra: DIMORA_SEMPREVERDI, rac: [["10-15", "12-31"]], pot: [["03-01", "04-15"]], dist: "3 × 3 m", forma: "arbusto o piccolo albero sempreverde, 3–5 m",
    terreno: "Acido o neutro, drenato; tollera poco calcare.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Rustico (−12/−15 °C).",
    impollinazione: "Autofertile.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Poca, a fine inverno, solo per dare forma.",
    concime: CONCIME_POCO,
    note: "In autunno ha insieme i fiori bianchi e i frutti rossi dell'anno prima. Frutti maturi rosso scuro: freschi o in marmellata." },
  { id: "giuggiolo", nome: "Giuggiolo", emoji: "🟤", fam: "ramnacee", esig: "bassa", latino: "Ziziphus jujuba",
    tra: [["11-01", "12-15"], ["02-15", "04-15"]], rac: [["09-01", "10-31"]], pot: [["01-15", "03-15"]], dist: "4 × 5 m", forma: "piccolo albero spinoso, 4–6 m",
    terreno: "Qualsiasi, anche povero e secco.",
    esposizione: "Pieno sole.",
    freddo: "Molto rustico (−20 °C); germoglia tardi, dopo le gelate.",
    impollinazione: "In genere autofertile; con due piante produce di più.",
    produzione: "Dal 3°–4° anno.",
    potatura: "Poca: togli i polloni che nascono dalle radici (ne fa molti) e i rami secchi.",
    concime: CONCIME_POCO,
    note: "Le giuggiole si mangiano quando diventano marroni, fresche o un po' appassite (il «brodo di giuggiole»). Quasi senza malattie." },
  { id: "noce", nome: "Noce", emoji: "🌰", fam: "juglandacee", esig: "bassa", latino: "Juglans regia",
    tra: DIMORA_SPOGLIE, rac: [["09-15", "10-31"]], pot: [["08-01", "09-15"]], dist: "10 × 10 m (o più)", forma: "grande albero, 15–25 m",
    terreno: "Profondo, fresco e drenato; teme i ristagni e le argille pesanti.",
    esposizione: "Pieno sole, con molto spazio.",
    freddo: "D'inverno regge −20 °C, ma le gelate di aprile bruciano germogli e fiori: scegli varietà che germogliano tardi (Lara, Franquette, Chandler).",
    impollinazione: "In parte autofertile, ma spesso i fiori maschili e femminili si aprono in tempi diversi: con un altro noce vicino, anche selvatico, produce di più.",
    produzione: "Innestato dal 4°–6° anno; da seme anche dopo 10–15 anni.",
    potatura: "Poca, a fine estate (agosto–settembre): a fine inverno i tagli «piangono» linfa. Togli rami secchi, rotti e troppo bassi.",
    concime: CONCIME_POCO,
    note: "Raccogli le noci appena cadono. Se è rimasto attaccato del mallo, toglilo con i guanti, perché macchia le mani di nero. Fai asciugare le noci all'ombra e all'aria, in un solo strato, per qualche settimana, poi conservale al fresco e all'asciutto. Foglie e radici rilasciano juglone, che fa crescere male molte piante sotto la chioma, come pomodori, patate, meli e mirtilli: lì sotto niente orto. Negli anni piovosi arrivano la mosca del noce, che rende il mallo nero e molle a fine estate, l'antracnosi, con macchie nere su foglie e frutti, e la batteriosi, con macchie nere sui frutti piccoli." },
  { id: "nocciolo", nome: "Nocciolo", emoji: "🌰", fam: "betulacee", esig: "bassa", latino: "Corylus avellana",
    tra: DIMORA_SPOGLIE, rac: [["08-15", "09-30"]], pot: [["12-01", "02-28"]], dist: "4 × 5 m", forma: "cespuglio o alberello, 3–5 m",
    terreno: "Quasi tutti, purché drenati; preferisce terreni freschi e un po' calcarei.",
    esposizione: "Sole o mezz'ombra: è spontaneo nei nostri boschi.",
    freddo: "Molto rustico. Gli amenti (fiori maschili) si aprono già a gennaio–febbraio e reggono il freddo.",
    impollinazione: "Autosterile: serve un'altra varietà o un nocciolo selvatico nei dintorni. Lo impollina il vento a fine inverno.",
    produzione: "Dal 3°–4° anno.",
    potatura: "A fine inverno. Ogni anno togli i polloni alla base, oppure lasciane 4–6 se lo vuoi a cespuglio. Togli anche i rami secchi e quelli che riempiono il centro.",
    concime: CONCIME_POCO,
    note: "Raccogli le nocciole quando cadono da sole o si staccano dal «cappuccio» scuotendo i rami. Raccoglile spesso, prima che arrivino ghiri, scoiattoli e ghiandaie. Falle asciugare all'aria per 1–2 settimane e conservale col guscio. I parassiti più comuni sono il balanino, che lascia nocciole vuote o col forellino, la cimice asiatica, che le rende amare, e l'eriofide, che fa gonfiare le gemme come palline. Per fare piante nuove stacca un pollone con un po' di radice." },
  { id: "goumi", nome: "Goumi del Giappone (Elaeagnus multiflora)", emoji: "🔴", fam: "eleagnacee", esig: "bassa", latino: "Elaeagnus multiflora",
    tra: DIMORA_SPOGLIE, rac: [["06-01", "07-10"]], pot: [["07-15", "08-31"]], dist: "2 × 2,5 m", forma: "arbusto alto 2–3 m",
    terreno: "Qualsiasi, anche povero: le sue radici arricchiscono il terreno di azoto, come i legumi.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Molto rustico (−25 °C).",
    impollinazione: "Autofertile.",
    produzione: "Dal 2°–3° anno.",
    potatura: "Leggera dopo la raccolta, per sfoltire.",
    concime: "Quasi niente: si concima da solo.",
    note: "Bacche rosse punteggiate d'argento a giugno, dolci-acidule, buone fresche e in marmellata. Fiori profumati ad aprile, amati dalle api. Quasi senza malattie." },
  { id: "sambuco", nome: "Sambuco nero", emoji: "⚫", fam: "adoxacee", esig: "bassa", latino: "Sambucus nigra",
    tra: DIMORA_SPOGLIE, rac: [["05-15", "06-15"], ["08-15", "09-30"]], pot: [["12-01", "02-28"]], dist: "3 × 3 m", forma: "arbusto o piccolo albero, 3–6 m",
    terreno: "Qualsiasi, meglio fresco e ricco.",
    esposizione: "Sole o mezz'ombra.",
    freddo: "Molto rustico.",
    impollinazione: "Autofertile.",
    produzione: "Dal 2°–3° anno.",
    potatura: "D'inverno: togli i rami vecchi e secchi dalla base e i polloni in più, lascia 5–8 rami giovani e robusti. Fa fiori e bacche sui rami di 1–2 anni.",
    concime: CONCIME_POCO,
    note: "A maggio–giugno i fiori per lo sciroppo e le frittelle; a fine estate le bacche nere per marmellate e succhi. Le bacche si mangiano solo mature e cotte: crude, acerbe, le foglie e i rami fanno male." },
];

for (const f of FRUTTI) ORTAGGI.push({ sem: [], dir: [], gg: null, ...f, frutta: true });

// Gli agrumi di data.js sono frutta anche loro.
const DATI_AGRUMI = {
  terreno: "Terriccio per agrumi, leggermente acido e ben drenato.",
  esposizione: "Pieno sole d'estate; d'inverno al riparo in un posto luminoso.",
  impollinazione: "Autofertili: basta una pianta.",
  produzione: "Le piante innestate comprate al vivaio fruttificano già dal 1°–2° anno.",
  potatura: "Poca, a fine inverno o in primavera: togli rami secchi, succhioni e quelli che vanno verso l'interno.",
  pot: [["03-15", "04-30"]],
  concime: "Concime per agrumi con ferro e microelementi da marzo a settembre.",
  forma: "in vaso",
};
for (const o of ORTAGGI) if (o.fam === "rutacee" && !o.frutta) Object.assign(o, { ...DATI_AGRUMI, ...o, frutta: true, agrume: true });

// --- Sintomi e malattie dei frutti -------------------------------------------
SINTOMI.rami = "Rami o tronco con gomma, cancri o parti secche";

PROBLEMI.find((p) => p.id === "moria-piantine").soloOrtaggi = true;
const aggiungiColpiti = (id, lista) => PROBLEMI.find((p) => p.id === id)?.colpisce.push(...lista);
aggiungiColpiti("cocciniglia", ["olivo", "fico", "caco", "pesco", "kiwi", "kiwi-giallo", "pero", "melo", "susino", "albicocco", "nespolo-giappone", "corbezzolo"]);
aggiungiColpiti("clorosi-agrumi", ["pesco", "pero", "kiwi", "kiwi-giallo", "mirtillo", "lampone"]);
aggiungiColpiti("oidio", ["melo", "pesco", "ribes"]);
aggiungiColpiti("botrite", ["vite", "lampone", "mora", "mirtillo", "kiwi", "kiwi-giallo"]);
aggiungiColpiti("ruggine", ["pero", "susino", "ribes"]);
aggiungiColpiti("ragnetto", ["vite", "pesco", "melo", "pero", "lampone"]);
aggiungiColpiti("cimici", ["nocciolo", "pesco", "pero", "melo", "kiwi", "kiwi-giallo", "ciliegio", "albicocco", "susino"]);
aggiungiColpiti("spaccature", ["gelso", "ciliegio", "melograno", "fico", "susino", "giuggiolo"]);
{
  const c = PROBLEMI.find((p) => p.id === "clorosi-agrumi");
  if (c) {
    c.cura = c.cura.replace("Concime per agrumi con microelementi", "Concime con microelementi (per agrumi o per acidofile)");
    c.previeni = c.previeni.replace("Terriccio per agrumi", "In vaso terriccio per agrumi o per acidofile");
  }
}

const DRUPACEE = ["pesco", "albicocco", "ciliegio", "amarena", "susino"];
PROBLEMI.push(
  { id: "bolla-pesco", nome: "Bolla del pesco", tipo: "Fungo", colpisce: ["pesco"],
    sintomi: ["arricciate", "macchie"],
    riconosci: "In primavera le foglie giovani si gonfiano, si arricciano e diventano rosse o giallastre, come bollose; poi seccano e cadono. Colpisce anche nettarine.",
    cura: "Quando la vedi è tardi per curarla: togli le foglie colpite e concima un po' per aiutare la pianta a rifarle. Segna di trattare l'inverno prossimo.",
    nonBio: "Fungicidi a base di ziram o dodina a fine inverno, dove l'etichetta li ammette.",
    previeni: "Rame (poltiglia bordolese) alla caduta delle foglie e di nuovo a fine inverno, quando le gemme si gonfiano ma prima che si aprano. Varietà meno sensibili (es. Redhaven è sensibile, alcune nettarine meno)." },
  { id: "corineo", nome: "Corineo (impallinatura)", tipo: "Fungo", colpisce: DRUPACEE,
    sintomi: ["forellini", "macchie", "rami"],
    riconosci: "Macchioline rotonde rossastre sulle foglie che poi si staccano lasciando dei buchi, come colpi di pallini. Sui rami piccoli cancri con gomma; sui frutti macchie scure infossate.",
    cura: "Taglia e brucia i rametti con cancri e gomma. Rame alla caduta delle foglie.",
    nonBio: "Fungicidi a base di captano o ziram, dove l'etichetta li ammette.",
    previeni: "Rame in autunno alla caduta delle foglie e a fine inverno. Potatura che arieggia la chioma; pota le drupacee col tempo asciutto." },
  { id: "monilia", nome: "Monilia (marciume dei frutti)", tipo: "Fungo", colpisce: [...DRUPACEE, "pero", "melo", "nespolo"],
    sintomi: ["frutti", "muffa", "rami"],
    riconosci: "Frutti che marciscono sulla pianta con cuscinetti grigio-beige disposti a cerchi; poi restano attaccati secchi e raggrinziti («mummie»). In primavera fiori e rametti che seccano di colpo, con gomma.",
    cura: "Togli e butta (non nel compost) frutti marci e mummie, anche quelli a terra. Taglia i rametti secchi sotto la parte colpita.",
    nonBio: "Fungicidi specifici in fioritura e prima della raccolta, dove l'etichetta li ammette.",
    previeni: "Pulizia delle mummie in inverno; rame a fine inverno; diradamento dei frutti (se si toccano marciscono insieme); proteggi i frutti da grandine e insetti che fanno ferite." },
  { id: "ticchiolatura", nome: "Ticchiolatura", tipo: "Fungo", colpisce: ["melo", "pero", "nespolo-giappone"],
    sintomi: ["macchie", "frutti", "spaccati"],
    riconosci: "Macchie verde oliva poi nerastre, vellutate, sulle foglie; sui frutti macchie scure e croste, a volte spaccature. Peggiore nelle primavere piovose.",
    cura: "Raccogli e porta via le foglie cadute in autunno (lì sverna il fungo). Rame o zolfo dopo le piogge di primavera.",
    nonBio: "Fungicidi specifici (dodina, captano) dalla ripresa vegetativa, dove l'etichetta li ammette.",
    previeni: "Varietà resistenti (melo Topaz, Florina, Gold Rush); chioma arieggiata; via le foglie cadute; rame a fine inverno." },
  { id: "colpo-fuoco", nome: "Colpo di fuoco batterico", tipo: "Batterio", colpisce: ["pero", "melo", "nespolo", "nespolo-giappone"],
    sintomi: ["rami", "appassisce"],
    riconosci: "Fiori, germogli e foglie diventano neri di colpo, come bruciati, e restano attaccati; le punte dei germogli si piegano a uncino («pastorale»). Può far morire la pianta.",
    cura: "Taglia i rami colpiti 30–40 cm sotto la parte nera, disinfettando le forbici (alcol) dopo ogni taglio, e brucia i rami. È una malattia da segnalare al Servizio fitosanitario regionale.",
    nonBio: "Non ci sono cure efficaci; prodotti a base di rame riducono il contagio in fioritura.",
    previeni: "Poco azoto; niente potature col tempo umido; rame in fioritura negli anni a rischio; controlla spesso in primavera." },
  { id: "peronospora-vite", nome: "Peronospora della vite", tipo: "Fungo", colpisce: ["vite"],
    sintomi: ["macchie", "muffa", "frutti"],
    riconosci: "Sopra la foglia «macchie d'olio» giallastre e traslucide; sotto, dove c'è la macchia, una muffetta bianca. I grappolini diventano grigi o marroni e seccano.",
    cura: "Rame (poltiglia bordolese o ossicloruro) subito, ripetuto dopo le piogge forti. Togli le foglie e i grappoli più colpiti.",
    nonBio: "Fungicidi sistemici specifici, dove l'etichetta li ammette.",
    previeni: "Rame dal germogliamento (germogli di 10 cm) fino all'invaiatura, soprattutto prima e dopo le piogge (regola dei «tre dieci»: 10 °C, 10 cm di germoglio, 10 mm di pioggia). Sfoglia e arieggia i grappoli; varietà resistenti (PIWI)." },
  { id: "oidio-vite", nome: "Oidio della vite (mal bianco)", tipo: "Fungo", colpisce: ["vite"],
    sintomi: ["polvere", "frutti", "spaccati"],
    riconosci: "Polvere grigio-biancastra su foglie, germogli e acini, con odore di muffa; gli acini si spaccano e mostrano i semi. Viene col caldo umido, anche senza pioggia.",
    cura: "Zolfo (in polvere o bagnabile), non sopra i 30 °C.",
    nonBio: "Fungicidi specifici, dove l'etichetta li ammette.",
    previeni: "Zolfo dal germogliamento ogni 10–15 giorni fino all'invaiatura; sfogliatura intorno ai grappoli; non troppo azoto." },
  { id: "tignoletta-vite", nome: "Tignoletta e tignola della vite", tipo: "Insetto", colpisce: ["vite"],
    sintomi: ["bruchi", "frutti", "muffa"],
    riconosci: "Piccoli bruchi tra i fiori e gli acini, con fili sottili come ragnatele; acini forati che poi marciscono (spesso con muffa grigia).",
    cura: "Bacillus thuringiensis alla nascita dei bruchi (tra fine maggio e agosto, 2–3 generazioni). Togli i grappoli più colpiti.",
    nonBio: "Insetticidi specifici, dove l'etichetta li ammette.",
    previeni: "Trappole a feromoni per vedere quando volano le farfalline; sfogliatura per arieggiare i grappoli." },
  { id: "suzukii", nome: "Mosca delle ciliegie e Drosophila suzukii", tipo: "Insetto", colpisce: ["ciliegio", "amarena", "lampone", "mora", "mirtillo", "fragola", "susino", "vite", "fico"],
    sintomi: ["frutti", "gallerie"],
    riconosci: "Frutti maturi che si afflosciano, con forellini e piccoli vermetti bianchi dentro la polpa. La Drosophila suzukii è un moscerino che attacca i frutti morbidi proprio mentre maturano.",
    cura: "Raccogli spesso, appena maturi; butta via (in un sacco chiuso, non nel compost) i frutti colpiti e quelli caduti.",
    nonBio: "Insetticidi specifici, dove l'etichetta li ammette, rispettando i giorni prima della raccolta.",
    previeni: "Reti antinsetto a maglia fine sulle piante piccole; trappole con aceto di mele e vino rosso; varietà precoci di ciliegio, che maturano prima dei voli più forti." },
  { id: "mosca-frutta", nome: "Mosca della frutta", tipo: "Insetto", colpisce: ["pesco", "albicocco", "caco", "fico", "pero", "kiwi", "kiwi-giallo", "melograno", "fam:rutacee"],
    sintomi: ["frutti", "gallerie"],
    riconosci: "Frutti con una puntura e una macchia che si ammorbidisce; dentro, larve bianche. Cadono prima di maturare o marciscono. Più frequente nelle estati calde.",
    cura: "Raccogli e distruggi i frutti colpiti e quelli caduti.",
    nonBio: "Insetticidi specifici o esche avvelenate, dove l'etichetta li ammette.",
    previeni: "Trappole gialle o a bottiglia con esca (ammonio, aceto) da luglio; raccolta puntuale." },
  { id: "carpocapsa", nome: "Carpocapsa e tignole dei frutti (il «verme»)", tipo: "Insetto", colpisce: ["melo", "pero", "susino", "pesco", "albicocco"],
    sintomi: ["frutti", "gallerie", "bruchi"],
    riconosci: "Mele, pere, susine o pesche con un forellino e rosume marrone; dentro una galleria fino al torsolo con un bruco rosato. I frutti colpiti cadono prima.",
    cura: "Raccogli e distruggi i frutti colpiti e caduti. Fasce di cartone ondulato intorno al tronco a luglio: i bruchi ci si rifugiano, poi bruciale.",
    nonBio: "Insetticidi specifici, dove l'etichetta li ammette.",
    previeni: "Trappole a feromoni per vedere i voli; virus della granulosi (biologico) alla nascita dei bruchi; reti antinsetto sulle piante piccole." },
  { id: "mosca-olivo", nome: "Mosca dell'olivo", tipo: "Insetto", colpisce: ["olivo"],
    sintomi: ["frutti", "gallerie"],
    riconosci: "Olive con una puntura e poi una galleria con una larva bianca; cadono o danno olio acido.",
    cura: "Raccolta anticipata se l'attacco è forte.",
    nonBio: "Insetticidi specifici, dove l'etichetta li ammette.",
    previeni: "Trappole cromotropiche gialle e a feromoni da luglio; caolino spruzzato sulla chioma in estate (le olive diventano bianche e la mosca non le riconosce); rame." },
  { id: "occhio-pavone", nome: "Occhio di pavone dell'olivo", tipo: "Fungo", colpisce: ["olivo"],
    sintomi: ["macchie", "gialle"],
    riconosci: "Sulle foglie macchie rotonde scure con un alone giallo, come l'occhio di una piuma di pavone; le foglie ingialliscono e cadono, la chioma si spoglia.",
    cura: "Rame (ossicloruro o poltiglia bordolese) in primavera e in autunno, con le piogge.",
    nonBio: "Fungicidi specifici, dove l'etichetta li ammette.",
    previeni: "Potatura che arieggia la chioma; rame dopo la potatura e in autunno; poco azoto." },
  { id: "psa-kiwi", nome: "Cancro batterico del kiwi (PSA)", tipo: "Batterio", colpisce: ["kiwi", "kiwi-giallo"],
    sintomi: ["macchie", "rami", "appassisce"],
    riconosci: "Macchie angolari scure con alone giallo sulle foglie; in primavera germogli che avvizziscono; sui tralci e sul tronco cancri da cui esce un liquido rossastro. Il kiwi giallo è più sensibile.",
    cura: "Taglia i tralci colpiti ben sotto il cancro, disinfettando le forbici dopo ogni taglio, e brucia il legno. Rame dopo la potatura, la grandine e il gelo.",
    nonBio: "Non ci sono cure: solo prodotti a base di rame o induttori di resistenza, dove l'etichetta li ammette.",
    previeni: "Piante certificate; rame alla caduta delle foglie e a fine inverno; potatura col tempo asciutto; niente eccessi di azoto." },
  { id: "psilla-pero", nome: "Psilla del pero", tipo: "Insetto", colpisce: ["pero"],
    sintomi: ["insetti", "gialle", "arricciate"],
    riconosci: "Germogli coperti di melata appiccicosa e poi di fumaggine nera; piccoli insetti giallastri tra le foglie. Le foglie ingialliscono e cadono.",
    cura: "Lavaggi con sapone molle potassico per togliere la melata; caolino.",
    nonBio: "Insetticidi specifici, dove l'etichetta li ammette.",
    previeni: "Non esagerare con l'azoto (germogli teneri); lascia lavorare gli insetti utili (antocoridi, coccinelle): niente insetticidi a largo spettro." },
  { id: "marciume-radicale", nome: "Marciume radicale (asfissia, armillaria)", tipo: "Fungo del terreno",
    colpisce: ["pesco", "ciliegio", "albicocco", "noce", "kiwi", "kiwi-giallo", "olivo", "corbezzolo", "mirtillo", "lampone", "fam:rutacee"],
    sintomi: ["appassisce", "gialle", "rami"],
    riconosci: "La pianta ingiallisce e appassisce anche se la terra è umida, rami che seccano; al colletto la corteccia si stacca e sotto c'è un feltro bianco con odore di funghi (armillaria). Succede dove l'acqua ristagna.",
    cura: "Scopri il colletto e lascia asciugare; migliora il drenaggio. Se la pianta è morta, toglila con le radici e non ripiantare frutti nello stesso punto per qualche anno.",
    previeni: "Pianta su un piccolo rialzo nei terreni pesanti; non interrare il punto d'innesto; annaffia senza ristagni." },
  { id: "carie-legno", nome: "Funghi sul tronco (carie del legno)", tipo: "Fungo del legno",
    colpisce: ORTAGGI.filter((o) => o.frutta).map((o) => o.id),
    sintomi: ["funghiTronco", "rami"],
    riconosci: "Funghi a mensola, a ventaglio o a crosta sul tronco o sui rami grossi (es. Trametes, Stereum, Phellinus, Laetiporus giallo). Sono il «frutto» di un fungo che vive dentro il legno e lo marcisce: entra da tagli di potatura grossi, rami spezzati e ferite. Il legno sotto diventa spugnoso o friabile.",
    cura: "Non si guarisce: il fungo è già dentro il legno. Togli i funghi che vedi e, se sono su un ramo, taglialo nel legno sano, con le forbici disinfettate. Se sono sul tronco controlla se è vuoto o tenero (battilo con un bastone: suona sordo): un albero molto marcio può spezzarsi, va tolto se è vicino a case, strade o persone. Il legno colpito va bruciato o portato via, non nel compost.",
    previeni: "Pota d'inverno con tagli puliti e piccoli, appena fuori dal collare del ramo, senza lasciare monconi; evita i tagli grossi (meglio potare un po' ogni anno). Ripara la pianta da ferite di decespugliatore e tosaerba. Niente mastice sui tagli: chiude l'umidità dentro." },
);
SINTOMI.funghiTronco = "Funghi (mensole o croste) sul tronco o sui rami";

// Problemi «di tutti» che non riguardano gli alberi (la moria delle piantine).
function problemaPerFrutta(p, o) { return !(o?.frutta && p.soloOrtaggi); }

// -----------------------------------------------------------------------------
// Pagina «Frutti e agrumi» (#frutti): calendario come quello degli ortaggi
// (messa a dimora, potatura, raccolta) e scheda di ogni pianta.
// -----------------------------------------------------------------------------
const FASI_FRUTTI = [["tra", "Messa a dimora", "var(--f-tra)"], ["pot", "Potatura", "var(--f-pot)"], ["rac", "Raccolta", "var(--f-rac)"]];

function vistaFrutti() {
  const ora = oggi();
  const anno = ora.getFullYear();
  const inizioAnno = new Date(anno, 0, 1, 12);
  const durata = giorniTra(inizioAnno, new Date(anno + 1, 0, 1, 12));
  const pos = (d) => Math.min(100, Math.max(0, (giorniTra(inizioAnno, d) / durata) * 100));
  const frutti = elencoOrtaggi().filter((o) => o.frutta);
  const riga = (o) => {
    let barre = "";
    for (const [f] of FASI_FRUTTI) {
      for (const w of [...finestreAnno(o, f, anno - 1), ...finestreAnno(o, f, anno)]) {
        if (w.fine < inizioAnno || w.inizio.getFullYear() > anno) continue;
        const a = pos(w.inizio < inizioAnno ? inizioAnno : w.inizio), b = pos(w.fine);
        barre += `<div class="b ${f}" style="left:${a}%;width:${Math.max(0.8, b - a)}%"></div>`;
      }
    }
    return `<div class="cal-riga" data-ortaggio="${o.id}">
      <div class="nome"><span class="t">${preferito(o.id) ? "★ " : ""}${icona(o)} ${esc(o.nome)}</span><span class="apri" aria-hidden="true">›</span></div>
      <div class="cal-barre frutti">${barre}<div class="oggi" style="left:${pos(ora)}%"></div></div>
    </div>`;
  };
  const gruppo = (titolo, lista) => lista.length ? `<h3 style="margin:14px 0 4px">${titolo}</h3>
    <div class="cal">
      <div class="cal-mesi"><div></div><div class="mesi">${MESI.map((m) => `<span>${m[0].toUpperCase()}</span>`).join("")}</div></div>
      ${lista.map(riga).join("")}
    </div>` : "";
  return `<p><a href="#calendario">← Calendario degli ortaggi</a></p>
    <h2 style="margin-bottom:2px">🌳 Frutti e agrumi</h2>
    <p style="margin:0 0 10px;font-size:1.1em"><b>Alberi e piccoli frutti</b></p>
    <p class="tenue piccolo">Le piante da frutto più comuni nella zona del lago di Lecco. Date calcolate per il tuo luogo (ultima brinata ${fmtMmdd(S.impostazioni.ultimaBrinata)}, prima brinata ${fmtMmdd(S.impostazioni.primaBrinata)}). Tocca una pianta per la scheda: terreno, esposizione, freddo, impollinazione, potatura, concime e malattie.</p>
    <div class="legenda">${FASI_FRUTTI.map(([, n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join("")}</div>
    ${gruppo("🍑 Alberi da frutto", frutti.filter((o) => !o.agrume && !["vite", "kiwi", "kiwi-giallo", "ribes", "lampone", "mora", "mirtillo", "goumi", "noce", "nocciolo"].includes(o.id)))}
    ${gruppo("🌰 Noci e nocciole", frutti.filter((o) => ["noce", "nocciolo"].includes(o.id)))}
    ${gruppo("🍇 Rampicanti e piccoli frutti", frutti.filter((o) => ["vite", "kiwi", "kiwi-giallo", "ribes", "lampone", "mora", "mirtillo", "goumi"].includes(o.id)))}
    ${gruppo("🍋 Agrumi in vaso", frutti.filter((o) => o.agrume))}`;
}

function schedaFrutto(id) {
  const o = PER_ID[id];
  const anno = oggi().getFullYear();
  const periodi = (f) => finestreAnno(o, f, anno).map((x) => `${fmt(x.inizio)} – ${fmt(x.fine)}`).join("<br>");
  const riga = (t, v) => v ? `<tr><th>${t}</th><td>${v}</td></tr>` : "";
  const malattie = problemiDi(id).filter((p) => !p.colpisce.includes("*"));
  apriFinestra(`
    <div class="riga" style="display:flex;justify-content:space-between;align-items:center">
      <h2>${icona(o)} ${esc(o.nome)}</h2>
      <button class="stella" id="stella" aria-label="Preferito">${preferito(id) ? "★" : "☆"}</button>
    </div>
    <p class="tenue">${o.latino ? `<i>${esc(o.latino)}</i> · ` : ""}${esc(FAMIGLIE[o.fam])}${o.forma ? ` · ${esc(o.forma)}` : ""}</p>
    ${htmlFotoScheda(o)}
    <table>
      ${riga("Messa a dimora", periodi("tra"))}
      ${riga("Potatura", periodi("pot"))}
      ${riga("Raccolta", periodi("rac"))}
      ${riga("Produce", esc(o.produzione))}
      ${riga("Distanze", esc(o.dist))}
      ${riga("Terreno", esc(o.terreno))}
      ${riga("Esposizione", esc(o.esposizione))}
      ${riga("Freddo", esc(o.freddo))}
      ${riga("Impollinazione", esc(o.impollinazione))}
      ${riga("Concime", esc(o.concime))}
    </table>
    ${o.potatura ? `<p><b>✂️ Potatura.</b> ${esc(o.potatura)}</p>` : ""}
    <p>${esc(o.note)}</p>
    ${malattie.length ? `<p style="margin-bottom:4px"><b>🩺 Malattie e parassiti più comuni</b> <span class="tenue piccolo">(tocca per riconoscerli e curarli)</span></p>
      <div>${malattie.map((p) => `<button type="button" class="chip" data-malattia-frutto="${p.id}">${esc(p.nome)}</button>`).join("")}</div>
      <p class="tenue piccolo" style="margin-top:4px">Su tutte le piante anche afidi, bruchi e mancanza di nutrienti: li trovi in 🩺 Malattie.</p>` : ""}
    ${htmlLunaScheda(o)}
    <p class="tenue piccolo">Date calcolate per il tuo luogo (ultima brinata ${fmtMmdd(S.impostazioni.ultimaBrinata)}, prima brinata ${fmtMmdd(S.impostazioni.primaBrinata)}).</p>
    <div class="riga-bottoni">
      <button id="aggiungi">＋ Aggiungi all'orto</button>
      <button class="secondario" id="malattie-ortaggio">🩺 Malattie</button>
      <button class="secondario" data-chiudi>Chiudi</button>
    </div>`, (f) => {
    f.querySelector("#stella").addEventListener("click", (e) => {
      const p = S.impostazioni.preferiti;
      if (preferito(id)) p.splice(p.indexOf(id), 1); else p.push(id);
      e.target.textContent = preferito(id) ? "★" : "☆";
      salva_e_ridisegna();
    });
    f.querySelector("#malattie-ortaggio").addEventListener("click", () => apriDiagnosi({ ortaggioId: id }));
    caricaGalleria(f);
    f.querySelectorAll("[data-malattia-frutto]").forEach((b) => b.addEventListener("click", () => {
      apriDiagnosi({ ortaggioId: id });
      // apro subito la scheda di quel problema
      setTimeout(() => {
        const d = [...document.querySelectorAll("details.problema")].find((x) => x.querySelector(`[data-tratta="${b.dataset.malattiaFrutto}"]`));
        if (d) { d.open = true; d.scrollIntoView({ block: "start" }); }
      }, 50);
    }));
    f.querySelector("[data-luna-ortaggio]")?.addEventListener("click", (e) => apriLunaOrtaggio(id, e.currentTarget.dataset.lunaAtt));
    f.querySelector("#aggiungi").addEventListener("click", () => moduloImpianto({ ortaggioId: id }));
  });
}
