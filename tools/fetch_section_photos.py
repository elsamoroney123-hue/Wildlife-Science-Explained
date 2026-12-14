"""Download real, openly licensed Wikimedia Commons photos for the in-article photo cards.
Writes public/section-photos/<id>.jpg and src/data/sectionPhotos.json (photographer, licence, source link)."""
import json, re, io, html, os, urllib.request, urllib.parse
from PIL import Image

UA = {"User-Agent": "OxonWildlifeBlogStaging/1.0 (personal wildlife blog; Commons API)"}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PICKS = {
    "blue-ringed-octopus": "Greater blue-ringed octopus (Hapalochlaena lunulata) (16219454856).jpg",
    "yellowfin-tuna-school": "Banc de thons albacores (Thunnus albacares) (Ifremer 00568-68027 - 25201).jpg",
    "reefscape": "Reefscape in the Bird's Head Seascape.jpg",
    "chatham-tomtit": "Petroica macrocephala chathamensis 122326540.jpg",
    "mangere-island": "Tarawhenua Pt, Rabbit Is, Sugar Loaf and Mangere Islands.jpg",
    "rangatira-pyramid": "Pyramid & Rangatira Islands Chatham Islands New Zealand Aotearoa.jpg",
    "chathams-from-space": "Chatham Islands from space ISS005-E-15265.jpg",
    "chilterns-beech": "Chilterns beech wood - geograph.org.uk - 2403528.jpg",
    "wytham-bluebells": "Bluebells in Wytham Woods (32972052672).jpg",
    "wytham-woodland": "Bluebells in Wytham Woods (32746170500).jpg",
    "winter-moth-caterpillar": "Operophtera brumata 71487219.jpg",
    "port-meadow": "Port Meadow in Oxford - geograph.org.uk - 6789701.jpg",
    "farmoor": "Farmoor Reservoir - geograph.org.uk - 3651666.jpg",
    "otmoor": "Wetlands at RSPB Otmoor - geograph.org.uk - 5048879.jpg",
    "starling-sparrowhawk": "Eurasian sparrowhawk (Accipiter nisus nisus) male.jpg",
    "starling-roost-reeds": "Starlings Settling to Roost - geograph.org.uk - 2262223.jpg",
    "starling-flock-dense": "Murmuration 11-2025.jpg",
    "radley-lakes": "Reeds and Seeds, Radley Lakes - geograph.org.uk - 2436463.jpg",
}

def api(**p):
    p["format"] = "json"
    u = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))

def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()

os.makedirs(f"{ROOT}/public/section-photos", exist_ok=True)
out = {}
for pid, name in PICKS.items():
    title = "File:" + name
    r = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1000)
    page = next(iter(r["query"]["pages"].values()))
    ii = page["imageinfo"][0]
    m = ii["extmetadata"]
    g = lambda k: m.get(k, {}).get("value", "")
    data = urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers=UA), timeout=60).read()
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if im.width > 900:
        im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
    im.save(f"{ROOT}/public/section-photos/{pid}.jpg", quality=80, optimize=True, progressive=True)
    out[pid] = {
        "src": f"/section-photos/{pid}.jpg", "width": im.width, "height": im.height,
        "file": title, "source": ii["descriptionurl"],
        "artist": strip(g("Artist")) or "Unknown", "licence": strip(g("LicenseShortName")),
        "licenceUrl": strip(g("LicenseUrl")), "description": strip(g("ImageDescription"))[:240],
    }
    print(pid, im.size, "|", out[pid]["artist"], "|", out[pid]["licence"], "|", out[pid]["description"][:110])
with open(f"{ROOT}/src/data/sectionPhotos.json", "w") as f:
    json.dump(out, f, indent=2, ensure_ascii=False)
