# Raccoglie le foto candidate di ogni pianta (pagine it/en di Wikipedia e ricerca
# su Commons) e fa fogli di miniature numerate per sceglierle a vista.
# Uscita (in una cartella di lavoro, non nell'app): candidati.json, miniature/, fogli/.
# Uso: python3 candidati.py <cartella di lavoro> [id ...]
import json, re, sys, time, io
from pathlib import Path
from PIL import Image, ImageDraw
sys.path.insert(0, str(Path(__file__).parent))
from pagine import PAGINE, INGLESE, LATINO
from scarica_foto import SCARTA, testo, leggi
import urllib.parse

def api(sito, **p):
    p.update(format="json", formatversion=2)
    return json.loads(leggi(f"https://{sito}/w/api.php?" + urllib.parse.urlencode(p)))

def info(d):
    out = []
    for p in d.get("query", {}).get("pages", []):
        ii = (p.get("imageinfo") or [{}])[0]
        nome = p["title"].split(":", 1)[1]
        meta = ii.get("extmetadata", {})
        lic = testo(meta.get("LicenseShortName", {}).get("value"))
        if ii.get("mime") != "image/jpeg" or SCARTA.search(nome) or ii.get("width", 0) < 500 or not lic:
            continue
        out.append({"file": nome, "thumb": ii["thumburl"], "url": ii["descriptionurl"],
                    "autore": testo(meta.get("Artist", {}).get("value"))[:80] or "sconosciuto", "licenza": lic})
    return out

def raccogli(id_):
    pag = PAGINE[id_]
    fonti = []
    if pag.startswith("en:"): fonti.append(("en.wikipedia.org", pag[3:]))
    else: fonti.append(("it.wikipedia.org", pag))
    fonti.append(("en.wikipedia.org", INGLESE.get(id_) or LATINO.get(id_) or pag))
    visti, out = set(), []
    for sito, titolo in fonti:
        try:
            d = api(sito, action="query", titles=titolo, redirects=1, generator="images", gimlimit=50,
                    prop="imageinfo", iiprop="url|mime|size|extmetadata", iiurlwidth=250)
        except Exception as e:
            print("errore", id_, sito, e); continue
        for x in info(d):
            if x["file"] not in visti: visti.add(x["file"]); out.append(x)
        time.sleep(1)
    q = f'{LATINO.get(id_, pag)} plant garden'
    d = api("commons.wikimedia.org", action="query", generator="search", gsrnamespace=6, gsrsearch=q, gsrlimit=12,
            prop="imageinfo", iiprop="url|mime|size|extmetadata", iiurlwidth=250)
    for x in info(d):
        if x["file"] not in visti: visti.add(x["file"]); out.append(x)
    return out[:18]

def main():
    lavoro = Path(sys.argv[1]); (lavoro / "miniature").mkdir(parents=True, exist_ok=True)
    js = lavoro / "candidati.json"
    tutti = json.loads(js.read_text()) if js.exists() else {}
    for id_ in sys.argv[2:] or list(PAGINE):
        if id_ in tutti: continue
        c = raccogli(id_)
        for k, x in enumerate(c):
            f = lavoro / "miniature" / f"{id_}_{k}.jpg"
            if not f.exists():
                try:
                    im = Image.open(io.BytesIO(leggi(x["thumb"]))).convert("RGB"); im.thumbnail((200, 200)); im.save(f, quality=70)
                except Exception as e: print("miniatura", id_, k, e)
                time.sleep(0.4)
        tutti[id_] = c
        js.write_text(json.dumps(tutti, ensure_ascii=False, indent=1))
        print(id_, len(c), flush=True)

main()
