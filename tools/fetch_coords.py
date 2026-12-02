"""Adds coordinates (g: [lat, lng]) and a collect radius in metres (r) to every collectible and film location.

    python tools/fetch_coords.py prague

Sources, in order: tools/coords/<city>.json (id -> Wikipedia title, "q:search text" for OpenStreetMap, or [lat, lng]),
then the Wikipedia article already listed in tools/photo_queries/<city>.json. Safe to re-run: places that already have g are skipped."""
import io, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "Collectrip/1.0 (https://guga33.github.io/collectrip/)"}

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))

def wiki(titles):
    out = {}
    for i in range(0, len(titles), 40):
        batch = titles[i:i + 40]
        d = get("https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=coordinates&colimit=max&titles=" + urllib.parse.quote("|".join(batch)))
        back = {t: t for t in batch}
        for k in ("normalized", "redirects"):
            for m in d.get("query", {}).get(k, []):
                back[m["to"]] = back.get(m["from"], m["from"])
        for p in d.get("query", {}).get("pages", {}).values():
            c = p.get("coordinates")
            if c and p["title"] in back:
                out[back[p["title"]]] = [round(c[0]["lat"], 5), round(c[0]["lon"], 5)]
        time.sleep(1)
    return out

def osm(q):
    time.sleep(1.2)   # OpenStreetMap asks for at most one request a second
    d = get("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + urllib.parse.quote(q))
    return [round(float(d[0]["lat"]), 5), round(float(d[0]["lon"]), 5)] if d else None

def radius(name, cat):
    if name.startswith("Day trip") or "(day trip)" in name: return 3000
    if cat == "views": return 600
    return 300

def main(city):
    f = os.path.join(ROOT, "data", city + ".js")
    s = io.open(f, encoding="utf-8").read()
    photos = json.load(io.open(os.path.join(ROOT, "tools", "photo_queries", city + ".json"), encoding="utf-8"))
    extra_path = os.path.join(ROOT, "tools", "coords", city + ".json")
    extra = json.load(io.open(extra_path, encoding="utf-8")) if os.path.exists(extra_path) else {}
    rows = re.findall(r'\{ id: "([^"]+)", c: "([^"]+)",( k: 1,)?( film: "[^"]*",)?[^\n]*? n: "([^"]+)", a: "([^"]*)"', s)
    want = [(i, c, n, a) for i, c, k, fm, n, a in rows if (k or c == "film") and not re.search(r'\{ id: "%s",[^\n]* g: \[' % re.escape(i), s)]
    src = {}
    for i, c, n, a in want:
        e = extra.get(i)
        src[i] = e if e is not None else ((photos.get(i) or [None])[0])
    titles = sorted({v for v in src.values() if isinstance(v, str) and not v.startswith("q:")})
    w = wiki(titles) if titles else {}
    found, missing = {}, []
    for i, c, n, a in want:
        v = src[i]
        g = v if isinstance(v, list) else w.get(v) if isinstance(v, str) and not v.startswith("q:") else None
        if g is None and isinstance(v, str) and v.startswith("q:"):
            g = osm(v[2:])
        if g is None: missing.append(i); continue
        r = extra.get(i + ":r") or radius(n + " " + a, c)
        found[i] = (g, r)
    for i, (g, r) in found.items():
        s, k = re.subn(r'(\{ id: "%s", c: "[^"]+",( k: 1,)?)' % re.escape(i), lambda m: m.group(1) + " g: [%s, %s], r: %d," % (g[0], g[1], r), s, count=1)
        assert k == 1, i
    io.open(f, "w", encoding="utf-8", newline="\n").write(s)
    print(city, "added", len(found), "missing", missing)

if __name__ == "__main__":
    main(sys.argv[1])
