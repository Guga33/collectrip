"""Builds data/world.js (country outlines for the map tab) from Natural Earth data
packaged as world-atlas countries-110m.json (public domain).
Run:  python tools/build_world.py path/to/countries-110m.json
"""
import json, math, os, sys

W = 1000.0
TOP, BOTTOM = 84.0, -58.0

NUM2ISO = """004 AF,008 AL,012 DZ,024 AO,032 AR,051 AM,036 AU,040 AT,031 AZ,044 BS,050 BD,112 BY,056 BE,084 BZ,204 BJ,064 BT,
068 BO,070 BA,072 BW,076 BR,096 BN,100 BG,854 BF,108 BI,116 KH,120 CM,124 CA,140 CF,148 TD,152 CL,156 CN,170 CO,178 CG,180 CD,
188 CR,384 CI,191 HR,192 CU,196 CY,203 CZ,208 DK,262 DJ,214 DO,218 EC,818 EG,222 SV,226 GQ,232 ER,233 EE,748 SZ,231 ET,238 FK,
242 FJ,246 FI,250 FR,266 GA,270 GM,268 GE,276 DE,288 GH,300 GR,304 GL,320 GT,324 GN,624 GW,328 GY,332 HT,340 HN,348 HU,352 IS,
356 IN,360 ID,364 IR,368 IQ,372 IE,376 IL,380 IT,388 JM,392 JP,400 JO,398 KZ,404 KE,408 KP,410 KR,414 KW,417 KG,418 LA,428 LV,
422 LB,426 LS,430 LR,434 LY,440 LT,442 LU,450 MG,454 MW,458 MY,466 ML,478 MR,484 MX,498 MD,496 MN,499 ME,504 MA,508 MZ,104 MM,
516 NA,524 NP,528 NL,540 NC,554 NZ,558 NI,562 NE,566 NG,807 MK,578 NO,512 OM,586 PK,275 PS,591 PA,598 PG,600 PY,604 PE,608 PH,
616 PL,620 PT,630 PR,634 QA,642 RO,643 RU,646 RW,682 SA,686 SN,688 RS,694 SL,703 SK,705 SI,090 SB,706 SO,710 ZA,728 SS,724 ES,
144 LK,729 SD,740 SR,752 SE,756 CH,760 SY,158 TW,762 TJ,834 TZ,764 TH,626 TL,768 TG,780 TT,788 TN,792 TR,795 TM,800 UG,804 UA,
784 AE,826 GB,840 US,858 UY,860 UZ,548 VU,862 VE,704 VN,732 EH,887 YE,894 ZM,716 ZW"""
NUM2ISO = dict(x.split() for x in NUM2ISO.replace("\n", "").split(","))
BY_NAME = {"Kosovo": "XK", "N. Cyprus": "CY", "Somaliland": "SO"}  # shapes without a numeric code
SKIP = {"010", "260"}  # Antarctica, French Southern Lands

NAMES = {"US": "United States", "CD": "DR Congo", "DO": "Dominican Republic", "BA": "Bosnia and Herzegovina",
         "CF": "Central African Republic", "GQ": "Equatorial Guinea", "SZ": "Eswatini", "SS": "South Sudan",
         "SB": "Solomon Islands", "FK": "Falkland Islands", "EH": "Western Sahara", "MK": "North Macedonia",
         "CZ": "Czechia", "GB": "United Kingdom", "KR": "South Korea", "KP": "North Korea", "LA": "Laos",
         "CG": "Congo", "RU": "Russia", "SY": "Syria", "TR": "Turkey", "CY": "Cyprus", "SO": "Somalia",
         "CI": "Côte d'Ivoire", "TL": "Timor-Leste", "PS": "Palestine", "XK": "Kosovo", "TW": "Taiwan",
         "VN": "Vietnam", "IR": "Iran", "BO": "Bolivia", "VE": "Venezuela", "TZ": "Tanzania", "MD": "Moldova",
         "BN": "Brunei", "NC": "New Caledonia", "PR": "Puerto Rico", "GL": "Greenland"}

# Small countries the coarse map has no outline for: listed and countable, just not drawn.
EXTRA = """AD Andorra,AG Antigua and Barbuda,BH Bahrain,BB Barbados,CV Cabo Verde,KM Comoros,DM Dominica,GD Grenada,
KI Kiribati,LI Liechtenstein,MV Maldives,MT Malta,MH Marshall Islands,MU Mauritius,FM Micronesia,MC Monaco,NR Nauru,PW Palau,
KN Saint Kitts and Nevis,LC Saint Lucia,VC Saint Vincent and the Grenadines,WS Samoa,SM San Marino,ST São Tomé and Príncipe,
SC Seychelles,SG Singapore,TO Tonga,TV Tuvalu,VA Vatican City"""
EXTRA = [x.strip().split(" ", 1) for x in EXTRA.replace("\n", "").split(",")]


def miller(lat):
    lat = max(min(lat, TOP), BOTTOM)
    return 1.25 * math.log(math.tan(math.pi / 4 + 0.4 * math.radians(lat)))


K = W / (2 * math.pi)
Y0 = miller(TOP)
H = (Y0 - miller(BOTTOM)) * K


def project(lon, lat):
    return ((lon + 180.0) / 360.0 * W, (Y0 - miller(lat)) * K)


def main(src):
    topo = json.load(open(src, encoding="utf-8"))
    sx, sy = topo["transform"]["scale"]
    tx, ty = topo["transform"]["translate"]
    arcs = []
    for arc in topo["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx; y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)

    def ring(idx):
        out = []
        for i in idx:
            pts = arcs[i] if i >= 0 else arcs[~i][::-1]
            out.extend(pts if not out else pts[1:])
        return out

    def unwrap(pts):
        """Keep a ring continuous across the 180th meridian instead of jumping across the whole map."""
        out, shift, prev = [], 0.0, None
        for lon, lat in pts:
            if prev is not None:
                if lon + shift - prev > 180: shift -= 360
                elif lon + shift - prev < -180: shift += 360
            prev = lon + shift
            out.append((prev, lat))
        return out

    def subpath(pts, dx):
        res, last = [], None
        for lon, lat in pts:
            x, y = project(lon + dx, lat)
            q = ("%.1f" % x).rstrip("0").rstrip("."), ("%.1f" % y).rstrip("0").rstrip(".")
            if q != last:
                res.append(q); last = q
        return "M" + "L".join(a + "," + b for a, b in res) + "Z" if len(res) >= 3 else ""

    def path(rings):
        d = []
        for r in rings:
            pts = unwrap(ring(r))
            lons = [p[0] for p in pts]
            d.append(subpath(pts, 0))
            if max(lons) > 180: d.append(subpath(pts, -360))   # the part past the right edge, shown on the left
            if min(lons) < -180: d.append(subpath(pts, 360))
        return "".join(d)

    shapes = {}
    for g in topo["objects"]["countries"]["geometries"]:
        num = str(g.get("id") or "").zfill(3) if g.get("id") is not None else ""
        name = g.get("properties", {}).get("name", "")
        if num in SKIP:
            continue
        iso = NUM2ISO.get(num) or BY_NAME.get(name)
        if not iso:
            print("no code for", num, name); continue
        polys = [g["arcs"]] if g["type"] == "Polygon" else g["arcs"]
        d = "".join(path(p) for p in polys)
        if iso in shapes:
            shapes[iso]["d"] += d
        else:
            shapes[iso] = {"id": iso, "n": NAMES.get(iso, name), "d": d}

    countries = sorted(shapes.values(), key=lambda c: c["n"])
    extra = [{"id": i, "n": n} for i, n in EXTRA if i not in shapes]
    out = {"w": int(W), "h": round(H, 1), "c": countries, "x": extra}
    dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "world.js")
    with open(dst, "w", encoding="utf-8") as f:
        f.write("// Generated by tools/build_world.py from Natural Earth (public domain).\n")
        f.write("window.WORLD = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(countries), "drawn +", len(extra), "list-only; height", round(H, 1), "; bytes", os.path.getsize(dst))


if __name__ == "__main__":
    main(sys.argv[1])
