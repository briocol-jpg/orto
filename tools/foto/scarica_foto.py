# Prepara le foto delle schede dalle scelte fatte a mano (scelte.json):
# - ../../foto/<id>.jpg: la prima foto scelta, piccola e compressa (360 px, qualità 50),
#   per vederla anche senza internet;
# - ../../foto/foto.js: per ogni pianta la foto dentro l'app (file, autore, licenza,
#   pagina di Commons) e «galleria», i nomi dei file che galleria.js chiede a
#   Wikimedia Commons quando c'è internet.
# Per cambiare una foto: candidati.py + fogli.py (miniature da guardare), poi
# modificare scelte.json e rilanciare questo script.
# Uso: python3 tools/foto/scarica_foto.py [id ...]   (senza id: tutte)
import html, io, json, re, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image

UA = {"User-Agent": "OrtoApp/1.0 (app personale per l'orto)"}
QUI = Path(__file__).resolve().parent
CARTELLA = QUI.parents[1] / "foto"
# Disegni, tavole botaniche, mappe, loghi: non sono foto della pianta (usato da candidati.py).
SCARTA = re.compile(r"k[öo]hler|thom[ée]|risso|woodville|blackwell|curtis|sturm|lindman|redout|bauer_|plate|tavola|illustr|drawing|disegno|herbar|erbario|map|mappa|distribu|range|areale|logo|icon|flag|stamp|francobollo|collage|diagram|schema|\.svg|\.png|\.gif|\.tif", re.I)

def leggi(url):
    # Wikimedia limita le richieste: se risponde 429 aspetto e riprovo.
    for attesa in (5, 15, 45, 90, 0):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or not attesa: raise
            time.sleep(attesa)

def testo(x):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", x or ""))).strip()

def miniatura(nome):
    p = dict(action="query", format="json", formatversion=2, titles="File:" + nome,
             prop="imageinfo", iiprop="url", iiurlwidth=500)
    d = json.loads(leggi("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)))
    return d["query"]["pages"][0]["imageinfo"][0]["thumburl"]

def main():
    CARTELLA.mkdir(exist_ok=True)
    scelte = {k: v for k, v in json.loads((QUI / "scelte.json").read_text()).items() if not k.startswith("_")}
    js = CARTELLA / "foto.js"
    vecchie = {}
    if js.exists():
        m = re.search(r"const FOTO = (\{.*\});", js.read_text(encoding="utf-8"), re.S)
        if m: vecchie = json.loads(m.group(1))
    for id_ in sys.argv[1:] or list(scelte):
        prima = scelte[id_][0]
        im = Image.open(io.BytesIO(leggi(miniatura(prima["file"])))).convert("RGB")
        im.thumbnail((360, 360))
        im.save(CARTELLA / f"{id_}.jpg", "JPEG", quality=50, optimize=True, progressive=True)
        vecchie[id_] = {**prima, "galleria": [f["file"] for f in scelte[id_]]}
        print(id_, "←", prima["file"], (CARTELLA / f"{id_}.jpg").stat().st_size // 1024, "KB", flush=True)
        time.sleep(1)
    tutte = {k: vecchie[k] for k in scelte if k in vecchie}
    for f in CARTELLA.glob("*.jpg"):  # foto di piante senza scelta: via
        if f.stem not in tutte: f.unlink()
    js.write_text("// Generato da tools/foto/scarica_foto.py da tools/foto/scelte.json: per ogni\n"
                  "// pianta la foto dentro l'app (foto/<id>.jpg) e «galleria», le foto chieste a\n"
                  "// Wikimedia Commons quando c'è internet. Autore e licenza di ogni foto.\n"
                  "const FOTO = " + json.dumps(tutte, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")

if __name__ == "__main__":
    main()
