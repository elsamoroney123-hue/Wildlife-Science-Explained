"""Download real, openly licensed photos from Wikimedia Commons for the post sidebar photo deck.
Writes public/species-photos/<slug>/<n>.jpg and src/data/speciesPhotoCredits.json (photographer, licence, source)."""
import json, re, io, html, os, urllib.request, urllib.parse
from PIL import Image

UA = {"User-Agent": "OxonWildlifeBlogStaging/1.0 (personal wildlife blog; Commons API)"}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PICKS = {
    "otmoor-starling-murmuration": [
        "A starling murmuration - geograph.org.uk - 6389346.jpg",
        "Common starling (Sturnus vulgaris) non breeding Drenthe 2.jpg",
        "Starlings Settling to Roost - geograph.org.uk - 2261741.jpg",
    ],
    "why-red-kites-rule-the-oxfordshire-sky": [
        "Princes Risborough Red Kite 18th January 2020.jpg",
        "Rotmilan (Milvus milvus) im Flug-20260711-RM-154454.jpg",
        "A Red Kite hunts over Broxted, Essex, October 2020 - 5052",
    ],
    "chatham-island-black-robin-recovery": [
        "Black Robin on Rangatira Island.jpg",
        "Nz Black Robin (108600329).jpeg",
        "Petroica traversi 2305008.jpg",
    ],
    "peacock-mantis-shrimp-coral-reef-food-web": [
        "Camarón mantis (Odontodactylus scyllarus), Anilao",
        "Odontodactylus scyllarus Réunion.jpg",
        "Curious mantis shrimp from Gilli Banta reef.JPG",
    ],
    "wytham-woods-great-tits-and-climate": [
        "Great tit - Parus major.jpg",
        "Eurasian blue tit Lancashire.jpg",
        "Bluebells in Wytham Woods (32746160670).jpg",
    ],
    "where-to-see-birds-near-oxford-this-winter": [
        "Northern lapwing (Vanellus vanellus) female display Marken.jpg",
        "Pluvialis apricaria in flight.jpg",
        "Eurasian wigeon in Sakai, Osaka, February 2016.jpg",
    ],
    "birds-of-kennington-and-oxfordshire": [
        "Common Kingfisher Alcedo atthis.jpg",
        "Tyto alba tylluan wen.jpg",
        "Eurasian Blue Tit 2025 04 07.jpg",
    ],
}

def api(**p):
    p["format"] = "json"
    u = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))

def resolve(name):
    if name.lower().endswith((".jpg", ".jpeg")):
        return "File:" + name
    r = api(action="query", list="allimages", aiprefix=name, ailimit=1)
    return "File:" + r["query"]["allimages"][0]["name"].replace("_", " ")

def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()

import sys
credits = json.load(open(f"{ROOT}/src/data/speciesPhotoCredits.json")) if os.path.exists(f"{ROOT}/src/data/speciesPhotoCredits.json") else {}
ONLY = sys.argv[1:]  # optional: only (re)fetch these slugs
for slug, names in PICKS.items():
    if ONLY and slug not in ONLY: continue
    os.makedirs(f"{ROOT}/public/species-photos/{slug}", exist_ok=True)
    credits[slug] = []
    for i, name in enumerate(names, 1):
        title = resolve(name)
        r = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1000)
        page = next(iter(r["query"]["pages"].values()))
        ii = page["imageinfo"][0]
        m = ii["extmetadata"]
        g = lambda k: m.get(k, {}).get("value", "")
        data = urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers=UA), timeout=60).read()
        im = Image.open(io.BytesIO(data)).convert("RGB")
        if im.width > 900:
            im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
        out = f"/species-photos/{slug}/{i}.jpg"
        im.save(ROOT + "/public" + out, quality=80, optimize=True, progressive=True)
        credits[slug].append({
            "src": out, "width": im.width, "height": im.height,
            "file": title, "source": ii["descriptionurl"],
            "artist": strip(g("Artist")) or "Unknown", "licence": strip(g("LicenseShortName")),
            "licenceUrl": strip(g("LicenseUrl")), "description": strip(g("ImageDescription"))[:200],
        })
        print(slug, i, title, im.size, credits[slug][-1]["artist"], credits[slug][-1]["licence"])
with open(f"{ROOT}/src/data/speciesPhotoCredits.json", "w") as f:
    json.dump(credits, f, indent=2, ensure_ascii=False)
