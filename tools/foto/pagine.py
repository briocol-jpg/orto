# Pagina di it.wikipedia per ogni pianta dell'app (id -> titolo). Serve alla
# galleria (app.js chiede le foto della pagina) e a scarica_foto.py.
PAGINE = {
    "pomodoro": "Solanum lycopersicum", "peperone": "Capsicum annuum", "melanzana": "Solanum melongena",
    "patata": "Solanum tuberosum", "zucchino": "Zucchina", "zucca": "Cucurbita maxima", "cetriolo": "Cucumis sativus",
    "melone": "Cucumis melo", "fagiolo": "Phaseolus vulgaris", "fagiolino": "Fagiolino", "pisello": "Pisum sativum",
    "fava": "Vicia faba", "lattuga": "Lactuca sativa", "lattughino": "Lactuca sativa", "radicchio": "Radicchio",
    "spinacio": "Spinacia oleracea", "bietola": "Bietola", "rucola": "Eruca vesicaria", "carota": "Daucus carota",
    "prezzemolo": "Petroselinum crispum", "finocchio": "Foeniculum vulgare", "sedano": "Apium graveolens",
    "cipolla": "Allium cepa", "aglio": "Allium sativum", "porro": "Porro", "verza": "Cavolo verza",
    "cavolfiore": "Cavolfiore", "ravanello": "Raphanus sativus", "basilico": "Ocimum basilicum", "mais": "Zea mays", "popcorn": "Popcorn",
    "barbabietola": "Barbabietola rossa", "indivia": "Cichorium endivia", "cavolobruxelles": "Cavolo di Bruxelles",
    "cavolorapa": "Cavolo rapa", "rapa": "Brassica rapa", "scalogno": "Allium ascalonicum", "topinambur": "Helianthus tuberosus",
    "sedanorapa": "Sedano rapa", "batata": "Ipomoea batatas", "cece": "Cicer arietinum", "fagiolospagna": "Phaseolus coccineus",
    "noce": "Juglans regia", "nocciolo": "Corylus avellana", "tarassaco": "Taraxacum officinale",
    "luppolo": "Humulus lupulus", "silene": "Silene vulgaris",
    "fragola": "Fragaria × ananassa", "valerianella": "Valerianella locusta", "cavolonero": "Cavolo nero",
    "peperoncino": "Peperoncino", "cicoria": "Cichorium intybus", "asparago": "Asparagus officinalis",
    "carciofo": "Carciofo", "rosmarino": "Salvia rosmarinus", "salvia": "Salvia officinalis",
    "rafano": "Armoracia rusticana", "menta": "Mentha", "timo": "Thymus vulgaris", "origano": "Origanum vulgare",
    "maggiorana": "Origanum majorana", "melissa": "Melissa officinalis", "erbacipollina": "Allium schoenoprasum",
    "aneto": "Anethum graveolens", "coriandolo": "Coriandrum sativum", "dragoncello": "Artemisia dracunculus",
    "alloro": "Laurus nobilis", "lavanda": "Lavandula angustifolia", "canapa": "Cannabis sativa",
    "limone": "Citrus × limon", "arancio": "Citrus × sinensis", "mandarino": "Citrus reticulata",
    "kumquat": "Kumquat", "bergamotto": "Citrus × bergamia", "lime": "Citrus × aurantiifolia",
    "calamondino": "Calamondino", "pompelmo": "Citrus × paradisi", "cedro": "Citrus medica",
    "chinotto": "Citrus myrtifolia", "pesco": "Prunus persica", "ciliegio": "Prunus avium",
    "amarena": "Prunus cerasus", "albicocco": "Prunus armeniaca", "susino": "Prunus domestica",
    "pero": "Pyrus communis", "melo": "Malus domestica", "vite": "Vitis vinifera", "kiwi": "Kiwi (frutto)",
    "kiwi-giallo": "Actinidia chinensis", "caco": "Diospyros kaki", "fico": "Ficus carica", "ribes": "Ribes rubrum",
    "lampone": "Rubus idaeus", "mora": "Mora (rovo)", "mirtillo": "Vaccinium corymbosum",
    "olivo": "Olea europaea", "nespolo": "Mespilus germanica", "nespolo-giappone": "Eriobotrya japonica",
    "melograno": "Punica granatum", "arancio-amaro": "Citrus × aurantium", "corbezzolo": "Arbutus unedo",
    "giuggiolo": "Ziziphus jujuba", "goumi": "en:Elaeagnus multiflora",
}

# Voce della Wikipedia inglese (per avere più foto) quando il titolo italiano non è latino.
INGLESE = {
    "zucchino": "Zucchini", "fagiolino": "Green bean", "radicchio": "Radicchio", "bietola": "Chard", "porro": "Leek",
    "verza": "Savoy cabbage", "cavolfiore": "Cauliflower", "cavolonero": "Lacinato kale", "carciofo": "Artichoke",
    "peperoncino": "Chili pepper", "kiwi": "Kiwifruit", "kiwi-giallo": "Actinidia chinensis", "mora": "Blackberry",
    "calamondino": "Calamansi", "kumquat": "Kumquat", "lattughino": "Lettuce", "mirtillo": "Vaccinium corymbosum",
    "zucca": "Cucurbita maxima", "lime": "Key lime", "menta": "Mentha spicata", "valerianella": "Valerianella locusta",
    "popcorn": "Popcorn", "barbabietola": "Beetroot", "cavolobruxelles": "Brussels sprout",
    "cavolorapa": "Kohlrabi", "rapa": "Turnip", "scalogno": "Shallot", "sedanorapa": "Celeriac", "batata": "Sweet potato",
    "cece": "Chickpea", "fagiolospagna": "Runner bean", "indivia": "Endive", "pisello": "Pea", "cetriolo": "Cucumber", "melone": "Muskmelon", "patata": "Potato", "pomodoro": "Tomato",
}
# Nome latino per la ricerca su Commons.
LATINO = {
    "zucchino": "Cucurbita pepo zucchini", "fagiolino": "Phaseolus vulgaris green bean", "radicchio": "Cichorium intybus radicchio",
    "bietola": "Beta vulgaris chard", "porro": "Allium porrum", "verza": "Brassica oleracea savoy cabbage",
    "cavolfiore": "Brassica oleracea cauliflower", "cavolonero": "Lacinato kale", "carciofo": "Cynara scolymus",
    "peperoncino": "Capsicum chili", "kiwi": "Actinidia deliciosa", "mora": "Rubus fruticosus", "calamondino": "Citrus microcarpa",
    "kumquat": "Citrus japonica kumquat", "lattughino": "Lactuca sativa", "menta": "Mentha", "goumi": "Elaeagnus multiflora", "popcorn": "popcorn maize", "barbabietola": "Beta vulgaris beetroot", "indivia": "Cichorium endivia",
    "cavolobruxelles": "Brussels sprouts", "cavolorapa": "Kohlrabi", "rapa": "Brassica rapa turnip", "scalogno": "shallot",
    "topinambur": "Helianthus tuberosus", "sedanorapa": "Celeriac", "batata": "Ipomoea batatas", "cece": "Cicer arietinum",
    "fagiolospagna": "Phaseolus coccineus",
}
