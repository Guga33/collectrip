"""Builds data/prague-photos.js: a few free photos per place from Wikipedia / Wikimedia Commons.
Run:  python tools/fetch_photos.py
Each entry: t = small thumbnail, u = large image, p = credit page on Wikimedia Commons.
"""
import json, os, sys, time, urllib.parse, urllib.request

UA = "CollectripPhotoFetch/1.0 (personal travel guide app)"
MAX = 5

# id: (English Wikipedia article or None, Commons search text or None)
PLACES = {
    "orloj": ("Prague astronomical clock", "Prague astronomical clock Orloj"),
    "charles-bridge": ("Charles Bridge", "Charles Bridge Prague"),
    "castle": ("Prague Castle", "Prague Castle panorama Hradčany"),
    "st-vitus": ("St. Vitus Cathedral", "St. Vitus Cathedral Prague interior"),
    "golden-lane": ("Golden Lane", "Zlatá ulička Prague"),
    "old-town-hall-tower": ("Old Town Hall (Prague)", "Old Town Hall tower Prague"),
    "tyn": ("Church of Our Lady before Týn", "Týn Church Prague"),
    "josefov": ("Old Jewish Cemetery, Prague", "Spanish Synagogue Prague interior"),
    "municipal-house": ("Municipal House", "Obecní dům Prague"),
    "wenceslas": ("Wenceslas Square", "Wenceslas Square Prague"),
    "klementinum": ("Clementinum", "Klementinum baroque library hall"),
    "strahov-library": ("Strahov Monastery", "Strahov library hall"),
    "lennon-wall": ("Lennon Wall", "Lennon Wall Prague"),
    "st-nicholas": ("St. Nicholas Church (Malá Strana)", "St. Nicholas Church Malá Strana"),
    "nerudova": (None, "Nerudova ulice Praha"),
    "dancing-house": ("Dancing House", "Dancing House Prague"),
    "vysehrad": ("Vyšehrad", "Vyšehrad Prague basilica"),
    "national-theatre": ("National Theatre (Prague)", "National Theatre Prague"),
    "loreta": ("Loreta (Prague)", "Loreta Praha"),
    "tv-tower": ("Žižkov Television Tower", "Žižkov Television Tower"),
    "letna": ("Letná Park", "Prague bridges view from Letná"),
    "petrin": ("Petřín Lookout Tower", "Petřín lookout tower"),
    "riegrovy": ("Riegrovy sady", "Riegrovy sady Praha"),
    "kampa": ("Kampa Island", "Kampa Čertovka Prague"),
    "strahov-view": (None, "Prague view from Strahov monastery"),
    "bridge-tower": ("Old Town Bridge Tower", "Old Town Bridge Tower Prague"),
    "naplavka": (None, "Náplavka Praha Rašínovo nábřeží"),
    "strelecky": ("Střelecký Island", "Střelecký ostrov Praha"),
    "grebovka": ("Havlíčkovy sady", "Havlíčkovy sady Grébovka"),
    "wallenstein": ("Wallenstein Palace", "Wallenstein Garden Prague"),
    "lokal": ("Svíčková", "svíčková na smetaně"),
    "kantyna": ("Steak tartare", "tatarák topinky"),
    "savoy": (None, "Café Savoy Praha"),
    "louvre": ("Café Louvre", "Café Louvre Praha"),
    "imperial": (None, "Café Imperial Praha"),
    "eska": (None, None),  # no good free photo; app falls back to the emoji
    "u-medvidku": ("U Medvídků", "U Medvídků Praha"),
    "mysak": (None, "Myšák Vodičkova Praha"),
    "svetozor": (None, "Světozor pasáž Praha"),
    "slavia": ("Café Slavia", "Café Slavia Praha"),
    "orient": ("House of the Black Madonna", "Grand Café Orient Praha"),
    "tygr": ("U Zlatého Tygra", "U Zlatého tygra Praha"),
    "u-fleku": ("U Fleků", "U Fleků Praha"),
    "strahov-brewery": (None, "Klášterní pivovar Strahov"),
    "vinohradsky": (None, "Vinohradský pivovar Praha"),
    "letna-beer-garden": (None, "Letenské sady zahradní restaurace"),
    "xmas-markets": (None, "Christmas market Old Town Square Prague"),
    "river-cruise": (None, "Vltava boat Charles Bridge Prague"),
    "tram-22": ("Trams in Prague", "tram Malostranské náměstí Praha"),
    "kafka-head": ("Head of Franz Kafka", "Head of Franz Kafka Prague"),
    "idiom": (None, "Idiom Matej Kren Prague library"),
    "lucerna": (None, "Kůň Lucerna David Černý"),
    "narrowest": (None, "nejužší ulička Praha semafor"),
    "concert": ("Rudolfinum", "Rudolfinum Dvořák Hall"),
    "mucha": ("Mucha Museum", "Mucha Museum Prague"),
    "kafka-museum": ("Franz Kafka Museum", "Piss David Černý Prague"),
    "havelske": (None, "Havelské tržiště Praha"),
    "kutna-hora": ("Sedlec Ossuary", "Sedlec Ossuary"),
    "karlstejn": ("Karlštejn", "Karlštejn castle"),
    "klobasa": ("Klobása", "klobása gril"),
    "parek": ("Párek v rohlíku", "párek v rohlíku"),
    "smazak": ("Smažený sýr", "smažený sýr hranolky"),
    "langos": ("Lángos", "langoš"),
    "bramborak": (None, "bramborák"),
    "ham": ("Prague Ham", "Prague ham Old Town Square"),
    "trdelnik": ("Trdelník", "trdelník"),
    "nase-maso": (None, "sekaná v housce"),
    "sisters": ("Obložené chlebíčky", "chlebíčky"),
    "svarak": ("Mulled wine", "svařené víno"),
    "u-kroka": ("Goulash", "hovězí guláš knedlík"),
    "mlejnice": (None, "pečená žebra"),
    "kuchyn": (None, "Hradčanské náměstí Praha"),
    "skala": (None, "větrník zákusek"),
    "ema": ("Espresso", "espresso cup cafe"),
    "artic": ("Croissant", "croissants bakery"),
    "dva-kohouti": (None, "Karlín Praha Křižíkova"),
    "hemingway": ("Absinthe", "absinthe glass spoon"),
    "anonymous": ("Cocktail", "cocktail bar smoke"),
    "black-angels": (None, "Hotel U Prince Praha Staroměstské náměstí"),
    "beer-spa": (None, "pivní lázně"),
    "banh-mi": ("Bánh mì", "bánh mì sandwich"),
    "mr-hotdog": ("Hot dog", "hot dog bun"),
    "havelska-koruna": (None, "ovocné knedlíky"),
    "field": (None, None),  # no good free photo; app falls back to the emoji
    "maitrea": (None, "Týnská ulička Praha"),
    "troja": ("Troja Palace", "Troja Château Prague"),
    "krumlov": ("Český Krumlov", "Český Krumlov castle view"),
    "karlovy-vary": ("Karlovy Vary", "Karlovy Vary Mlýnská kolonáda"),
    "terezin": ("Theresienstadt Ghetto", "Terezín Malá pevnost"),
    "konopiste": ("Konopiště", "Konopiště castle"),
    "pilsen": ("Pilsner Urquell Brewery", "Plzeňský Prazdroj brewery gate"),
    "bohemian-switzerland": ("Pravčická brána", "Pravčická brána"),
    "pruhonice": ("Průhonice Park", "Průhonice park zámek"),
    "divoka-sarka": ("Divoká Šárka", "Divoká Šárka Praha"),
    "zoo": ("Prague Zoo", "Zoo Praha Troja"),
    "national-museum": ("National Museum (Prague)", "Národní muzeum Praha interior"),
    "communism": ("Museum of Communism, Prague", "Museum of Communism Prague"),
    "lobkowicz": ("Lobkowicz Palace", "Lobkowicz Palace Prague Castle"),
    "technical": ("National Technical Museum (Prague)", "Národní technické muzeum dopravní hala"),
    "kampa-museum": ("Museum Kampa", "Museum Kampa Praha"),
    "upm": ("Museum of Decorative Arts in Prague", "Uměleckoprůmyslové museum Praha"),
    "st-agnes": ("Convent of Saint Agnes (Prague)", "Anežský klášter Praha"),
    "illusion": (None, "Illusion Art Museum Prague"),
    "trade-fair": ("Trade Fair Palace", "Veletržní palác Praha"),
    "dox": ("DOX (art centre)", "DOX Praha Gulliver airship"),
}


def api(host, **params):
    params.update(format="json", formatversion="2")
    url = "https://%s/w/api.php?%s" % (host, urllib.parse.urlencode(params))
    time.sleep(1.2)
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except Exception as e:  # retry on hiccups; back off hard when rate-limited
            time.sleep(20 * (attempt + 1) if "429" in str(e) else 3)
            err = e
    print("  failed:", err, file=sys.stderr)
    return {}


def wiki_lead(title):
    d = api("en.wikipedia.org", action="query", titles=title, prop="pageimages", piprop="name", redirects="1")
    for p in d.get("query", {}).get("pages", []):
        if p.get("pageimage"):
            return "File:" + p["pageimage"]
    return None


def commons_search(text):
    d = api("commons.wikimedia.org", action="query", list="search", srsearch=text + " filetype:bitmap",
            srnamespace="6", srlimit="10")
    return [h["title"] for h in d.get("query", {}).get("search", [])]


def info(titles, width):
    out = {}
    if not titles:
        return out
    d = api("commons.wikimedia.org", action="query", titles="|".join(titles), prop="imageinfo",
            iiprop="url|mime|size", iiurlwidth=str(width))
    q = d.get("query", {})
    norm = {n["to"]: n["from"] for n in q.get("normalized", [])}
    for p in q.get("pages", []):
        ii = (p.get("imageinfo") or [None])[0]
        if ii:
            out[norm.get(p["title"], p["title"])] = ii
            out[p["title"]] = ii
    return out


def main():
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "prague-photos.js")
    result = {}
    if os.path.exists(path):  # resume: keep what we already have
        result = json.loads(open(path, encoding="utf-8").read().split("=", 1)[1].rstrip().rstrip(";"))
    for pid, (w, q) in PLACES.items():
        if result.get(pid):
            continue
        files = []
        lead = wiki_lead(w) if w else None
        if lead:
            files.append(lead)
        if q:
            for f in commons_search(q):
                if f not in files:
                    files.append(f)
        files = files[:10]
        small = info(files, 330)
        photos = []
        for f in files:
            a = small.get(f)
            if not a or a.get("mime") != "image/jpeg":
                continue
            if a.get("width", 0) < 600 or a.get("height", 0) < 400:
                continue
            ratio = a["width"] / a["height"]
            if ratio > 2.6 or ratio < 0.45:  # skip extreme panoramas / strips
                continue
            big = a["thumburl"].replace("/330px-", "/960px-") if a["width"] > 960 and "/330px-" in a["thumburl"] else a["url"]
            photos.append({"t": a["thumburl"], "u": big, "p": a["descriptionurl"]})
            if len(photos) == MAX:
                break
        result[pid] = photos
        print("%-22s %d" % (pid, len(photos)), flush=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write("// Generated by tools/fetch_photos.py. Photos: Wikimedia Commons (credit link per photo).\n")
        f.write("window.PHOTOS = " + json.dumps(result, ensure_ascii=False, indent=1) + ";\n")
    print("places with photos:", sum(1 for v in result.values() if v), "of", len(result))


if __name__ == "__main__":
    main()
