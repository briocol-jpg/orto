# Fogli di miniature numerate (2 piante per foglio) per scegliere le foto a vista.
# Uso: python3 fogli.py <cartella di lavoro di candidati.py>
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(Path(__file__).parent))
from pagine import PAGINE

lavoro = Path(sys.argv[1]); out = lavoro / "fogli"; out.mkdir(exist_ok=True)
cand = json.loads((lavoro / "candidati.json").read_text())
L, COL = 150, 9
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 16)
except Exception: font = ImageFont.load_default()
ids = [i for i in PAGINE if i in cand]
for n in range(0, len(ids), 2):
    blocchi = []
    for id_ in ids[n:n + 2]:
        k = len(cand[id_]); righe = max(1, (k + COL - 1) // COL)
        b = Image.new("RGB", (COL * (L + 2), 24 + righe * (L + 2)), "white")
        d = ImageDraw.Draw(b); d.text((4, 3), f"{id_}  ({PAGINE[id_]})", fill="black", font=font)
        for j in range(k):
            f = lavoro / "miniature" / f"{id_}_{j}.jpg"
            if not f.exists(): continue
            im = Image.open(f); im.thumbnail((L, L))
            x, y = (j % COL) * (L + 2), 24 + (j // COL) * (L + 2)
            b.paste(im, (x, y))
            d.rectangle([x, y, x + 24, y + 20], fill="yellow"); d.text((x + 3, y + 1), str(j), fill="black", font=font)
        blocchi.append(b)
    h = sum(b.height for b in blocchi) + 6
    foglio = Image.new("RGB", (COL * (L + 2), h), "#888")
    y = 0
    for b in blocchi: foglio.paste(b, (0, y)); y += b.height + 6
    foglio.save(out / f"foglio_{n // 2:02d}.jpg", quality=80)
print(len(ids), "piante,", (len(ids) + 1) // 2, "fogli")
