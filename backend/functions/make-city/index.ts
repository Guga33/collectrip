// Collectrip: builds a city guide with Gemini the first time someone asks for that city, then saves it.
// Supabase Edge Function. Secrets needed: GEMINI_API_KEY (and optionally GEMINI_MODEL).
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const CATS = [
  { id: "sights", name: "Sights", icon: "🏛️" },
  { id: "museums", name: "Museums", icon: "🖼️" },
  { id: "views", name: "Views & Parks", icon: "🌳" },
  { id: "eat", name: "Restaurants", icon: "🍽️" },
  { id: "street", name: "Street Food", icon: "🌮" },
  { id: "sweet", name: "Coffee & Sweets", icon: "☕" },
  { id: "drink", name: "Bars & Drinks", icon: "🍹" },
  { id: "do", name: "Experiences", icon: "✨" },
];
const slug = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
const clean = (v: unknown, max: number) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);

const RULES = `Rules for places:
- Only real, well-known, long-established places that are open today. Never invent a place. If unsure a restaurant or bar still exists, leave it out.
- "s": 1 for the must-dos (about a third), otherwise 0.
- "k": 1 only if the place is a real collectible: it has history or lasting impact (a landmark, monument, museum, historic square, old church, famous viewpoint, a cafe, pub or restaurant that is itself historic or legendary). 0 for ordinary restaurants, bars, street food, shops and modern venues.
- "size": how big the place is on the ground: "s" a single building or spot, "m" a large complex, park or square, "l" a whole district or very long site, "xl" a separate town or day trip.
- "t": one or two short practical sentences in plain English, at most 160 characters: when to go, what to order, how to skip the queue.
- "z": "out" if it is not walkable from the centre (needs transport), otherwise "".
- "w": the exact title of the place's English Wikipedia article, only if you are confident it exists, otherwise "".
No markdown. Return ONLY JSON.`;
const PLACE = `{"c":"category id","s":1,"e":"one emoji","n":"Place name","a":"Neighbourhood or area","t":"Tip","z":"","w":"","k":0,"size":"s"}`;
// Part A: what to see and do. Also decides whether the place exists at all.
const PROMPT_A = (q: string) => `You are writing a travel "collection" guide for the place: "${q}".
Return JSON: {"valid":true,"name":"City name in English","country":"Country in English","cc":"ISO 3166-1 alpha-2 code","places":[${PLACE}]}
If "${q}" is not a real city, town or travel destination, return {"valid":false}. If it is misspelled but clearly means a real place, use that place.
List 22 to 30 places for a big city, 10 to 18 for a small one. "c" must be one of: sights, museums, views, do.
"views" = viewpoints and parks, "do" = experiences (markets, boat trips, baths, shows, day trips).
${RULES}`;
// Part B: food and drink, plus the Good to know page.
const PROMPT_B = (q: string) => `You are writing the food and drink part of a travel guide for the place: "${q}".
Return JSON: {"places":[${PLACE}],"good":{"quick":[{"e":"one emoji","k":"Label","v":"Short value"}],"facts":[{"e":"one emoji","t":"Fact"}],"say":[{"k":"English meaning","v":"Local phrase","p":"how to pronounce it"}],"tips":[{"e":"one emoji","t":"Tip"}]}}
List 20 to 28 places for a big city, 8 to 15 for a small one. "c" must be one of: eat, street, sweet, drink.
"eat" = restaurants, "street" = street food and cheap local bites, "sweet" = cafes, bakeries, desserts, "drink" = bars and pubs.
"good.quick": exactly these 6 labels in this order, each value at most 30 characters: Money (currency and code), Language, Tap water (safe or not), Tipping (the usual amount), Plugs (type and voltage), Emergency (the number).
"good.facts": 6 to 8 surprising, true fun facts about the place, one or two sentences each, each with a fitting emoji.
"good.say": 4 useful phrases in the main local language (hello, thank you, cheers, and one more that fits the place), with a simple English pronunciation like "DOH-bree den". If English is the main everyday language of the place, return "say": [] and nothing else for it. Never invent slang or dialect words.
"good.tips": 6 to 9 practical tips (money, transport, scams, customs, safety, food habits), one or two sentences each, each with a fitting emoji.
Plain English.
${RULES}`;

// Part C: film and TV locations. Optional: a city with none simply gets none.
const PROMPT_C = (q: string) => `List locations in or near "${q}" where widely known films or TV series were actually shot.
Return ONLY JSON: {"english":true,"films":[{"film":"Title (Year)","places":[{"e":"one emoji","n":"Location name","a":"Neighbourhood or area","t":"What was filmed here","w":"","g":[0.0,0.0]}]}]}
"english": true if English is the main everyday language of the place, otherwise false.
Rules: at most 6 titles, the most famous first, with 2 to 5 locations each. Films and TV series both count; for a series give the years it ran, like "Series Title (2009-2017)". Only titles most people have heard of. Only real locations a visitor can walk up to today and that you are confident were used; never guess.
"n": the real name of the place as shown on a map, not the name it had on screen. "g": its latitude and longitude, as precisely as you know them. "w": the exact title of the location's own English Wikipedia article if it has one (not the film's article), otherwise "". "t": one or two plain sentences, at most 150 characters, saying what was shot there and what it was called on screen.
If there are no well-known films or series, return {"english":true,"films":[]} with the right value for "english". No markdown.`;

const UA = { "User-Agent": "Collectrip/1.0 (https://guga33.github.io/collectrip/)" };
const km = (a: number[], b: number[]) => {
  const R = Math.PI / 180, x = (b[1] - a[1]) * R * Math.cos((a[0] + b[0]) / 2 * R), y = (b[0] - a[0]) * R;
  return Math.sqrt(x * x + y * y) * 6371;
};
const mid = (v: number[]) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)];
// The middle of the city, taken from the places we already know the position of.
const centre = (ps: any[]) => { const g = ps.filter((p) => Array.isArray(p?.g)).map((p) => p.g); return g.length ? [mid(g.map((x) => x[0])), mid(g.map((x) => x[1]))] : null; };
// Look a place up on OpenStreetMap by name. One request a second at most.
async function geocode(q: string) {
  try {
    const r = await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(q), { signal: AbortSignal.timeout(6000), headers: UA });
    if (!r.ok) return null;
    const d = (await r.json())?.[0];
    const g = [Math.round(Number(d?.lat) * 1e5) / 1e5, Math.round(Number(d?.lon) * 1e5) / 1e5];
    return Number.isFinite(g[0]) && Number.isFinite(g[1]) ? g : null;
  } catch { return null; }
}
// Turn the model's answer into place rows, one nest per film.
function filmRows(films: unknown, seen: Set<string>, wiki: Record<string, string>) {
  const rows: any[] = [];
  for (const f of (Array.isArray(films) ? films : []).slice(0, 6)) {
    const film = clean(f?.film, 60);
    for (const p of (Array.isArray(f?.places) ? f.places : []).slice(0, 5)) {
      const n = clean(p?.n, 70), w = clean(p?.w, 120).replace(/\|/g, ""), pid = "film-" + slug(film).slice(0, 18) + "-" + slug(n).slice(0, 24);
      if (!film || !n || seen.has(pid)) continue;
      seen.add(pid);
      const g = Array.isArray(p?.g) && p.g.length === 2 ? [Math.round(Number(p.g[0]) * 1e5) / 1e5, Math.round(Number(p.g[1]) * 1e5) / 1e5] : null;
      rows.push({ id: pid, c: "film", film, e: clean(p.e, 8) || "🎬", n, a: clean(p.a, 50), t: clean(p.t, 220), _g: g && Number.isFinite(g[0]) && Number.isFinite(g[1]) && (g[0] || g[1]) ? g : null });
      if (w) wiki[pid] = w;
    }
  }
  return rows;
}
// Find where each film location is: its Wikipedia article first, then OpenStreetMap by name, then the model's own coordinates.
// Anything further than 80 km from the city is thrown away as a mistake. Returns the photos found on the way.
async function locateFilms(rows: any[], wiki: Record<string, string>, city: string, country: string, ctr: number[] | null, t0: number) {
  const photos: Record<string, unknown[]> = {};
  if (!rows.length) return photos;
  const near = (g: number[] | null | undefined) => !!g && (!ctr || km(ctr, g) < 80);
  try {
    const titles = [...new Set(rows.map((p) => wiki[p.id]).filter(Boolean))];
    if (titles.length) {
      const [small, large, coords] = await Promise.all([wikiPhotos(titles, 330), wikiPhotos(titles, 960), wikiCoords(titles)]);
      for (const p of rows) {
        const w = wiki[p.id];
        if (!w) continue;
        if (small[w]) photos[p.id] = [{ t: small[w].src, u: (large[w] ?? small[w]).src, p: "https://en.wikipedia.org/wiki/" + encodeURIComponent(small[w].title.replace(/ /g, "_")) }];
        if (near(coords[w])) { p.g = coords[w]; p.r = 300; }
      }
    }
    for (const p of rows) {
      if (p.g || Date.now() - t0 > 138000) continue;
      const g = await geocode(p.n + ", " + city + ", " + country);
      if (near(g)) { p.g = g; p.r = 300; }
      await new Promise((ok) => setTimeout(ok, 1050));
    }
  } catch (e) { console.error("make-city: film lookup failed", String(e)); }
  for (const p of rows) {
    if (!p.g && near(p._g)) { p.g = p._g; p.r = 500; }      // the model's own position is rougher, so the circle is wider
    delete p._g;
  }
  return photos;
}
const FILMCAT = { id: "film", name: "Film locations", icon: "🎬", film: true,
  note: "Places from well-known films and series shot here, grouped by title. They are counted on their own, not in your main collection." };

// Coordinates of Wikipedia articles: used to check that someone is really at a place before they can collect it.
async function wikiCoords(titles: string[]) {
  const out: Record<string, number[]> = {};
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50);
    const u = "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=coordinates&colimit=max&titles=" + encodeURIComponent(batch.join("|"));
    const r = await fetch(u, { headers: { "User-Agent": "Collectrip/1.0 (https://guga33.github.io/collectrip/)" } });
    if (!r.ok) continue;
    const d = await r.json();
    const back: Record<string, string[]> = {};   // final page title -> the titles we asked for
    const link = (to: string, from: string) => { (back[to] = back[to] ?? []).push(...(back[from] ?? [from])); };
    batch.forEach((t) => (back[t] = [t]));
    for (const k of ["normalized", "redirects"]) for (const m of d?.query?.[k] ?? []) link(m.to, m.from);
    for (const pg of Object.values(d?.query?.pages ?? {}) as any[]) {
      const c = pg?.coordinates?.[0];
      if (c && back[pg.title]) for (const t of back[pg.title]) out[t] = [Math.round(c.lat * 1e5) / 1e5, Math.round(c.lon * 1e5) / 1e5];
    }
  }
  return out;
}
const SIZE: Record<string, number> = { s: 300, m: 600, l: 1500, xl: 3000 };

async function wikiPhotos(titles: string[], size: number) {
  const out: Record<string, { src: string; title: string }> = {};
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50);
    const u = "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail&pilimit=50&pithumbsize=" +
      size + "&titles=" + encodeURIComponent(batch.join("|"));
    const r = await fetch(u, { headers: { "User-Agent": "Collectrip/1.0 (https://guga33.github.io/collectrip/)" } });
    if (!r.ok) continue;
    const d = await r.json();
    const back: Record<string, string> = {};   // final page title -> title we asked for
    batch.forEach((t) => (back[t] = t));
    for (const k of ["normalized", "redirects"]) {
      for (const m of d?.query?.[k] ?? []) { back[m.to] = back[m.from] ?? m.from; }
    }
    for (const p of Object.values(d?.query?.pages ?? {}) as any[]) {
      if (p?.thumbnail?.source && back[p.title]) out[back[p.title]] = { src: p.thumbnail.source, title: p.title };
    }
  }
  return out;
}

const GEM = "https://generativelanguage.googleapis.com/v1beta/";
// Ask Google which models this key can use and prefer the newest Flash, so a renamed model never breaks the app.
async function pickModels(key: string) {
  const info: any = {};
  let names: string[] = [];
  const r = await fetch(GEM + "models?pageSize=200", { headers: { "x-goog-api-key": key } });
  info.listStatus = r.status;
  if (r.ok) {
    const d = await r.json();
    names = (d.models ?? []).filter((m: any) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
      .map((m: any) => String(m.name).replace(/^models\//, ""));
  } else info.listDetail = (await r.text()).slice(0, 300);
  const rank = (n: string) => {
    const m = n.match(/^gemini-(\d+(?:\.\d+)?)-flash(-lite)?$/);
    return m ? parseFloat(m[1]) - (m[2] ? 100 : 0) : -1000;
  };
  const good = names.filter((n) => rank(n) > -1000).sort((a, b) => rank(b) - rank(a));
  const full = good.filter((n) => !/lite/.test(n)), lite = good.filter((n) => /lite/.test(n));
  const env = Deno.env.get("GEMINI_MODEL");
  // newest Flash first, then a Lite model (faster and rarely overloaded), then the previous Flash
  const picks = [...new Set([...(env ? [env] : []), full[0], lite[0], full[1], "gemini-flash-latest"].filter(Boolean) as string[])].slice(0, 4);
  info.models = names.filter((n) => /flash|pro/.test(n)).slice(0, 40);
  info.picks = picks;
  return { picks, info };
}
async function gen(key: string, model: string, prompt: string, maxTokens: number, ms = 55000) {
  let r: Response;
  try { r = await fetch(GEM + "models/" + model + ":generateContent", {
    signal: AbortSignal.timeout(ms),
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.4, maxOutputTokens: maxTokens },
    }),
  }); } catch (e) { return { ok: false, status: 0, text: "", detail: "timeout or network: " + String(e).slice(0, 80) }; }
  if (!r.ok) return { ok: false, status: r.status, text: "", detail: (await r.text()).slice(0, 300) };
  const d = await r.json();
  const text = (d?.candidates?.[0]?.content?.parts ?? []).filter((p: any) => !p.thought).map((p: any) => p.text ?? "").join("");
  return { ok: true, status: 200, text, detail: String(d?.candidates?.[0]?.finishReason ?? "") };
}

// Models sometimes wrap the JSON in a code fence, an array, or add a stray word: take the outermost {...}.
const parse = (t: string) => {
  const i = t.indexOf("{"), j = t.lastIndexOf("}");
  if (i < 0 || j <= i) return null;
  try { const v = JSON.parse(t.slice(i, j + 1)); return v && typeof v === "object" ? v : null; } catch { return null; }
};
// Try the models in order until one answers with usable JSON, inside a time budget (the server stops us at about 150 s).
// Models do not always use the exact category ids: map the common variants.
const CMAP: Record<string, string> = {
  sight: "sights", sights: "sights", landmark: "sights", landmarks: "sights", attraction: "sights", attractions: "sights",
  museum: "museums", museums: "museums", gallery: "museums", galleries: "museums",
  view: "views", views: "views", viewpoint: "views", viewpoints: "views", park: "views", parks: "views",
  do: "do", experience: "do", experiences: "do", activity: "do", activities: "do",
  eat: "eat", restaurant: "eat", restaurants: "eat", food: "eat",
  street: "street", "street food": "street", streetfood: "street",
  sweet: "sweet", sweets: "sweet", cafe: "sweet", cafes: "sweet", coffee: "sweet", dessert: "sweet", desserts: "sweet", bakery: "sweet",
  drink: "drink", drinks: "drink", bar: "drink", bars: "drink", pub: "drink", pubs: "drink",
};
const cat = (v: unknown) => CMAP[String(v ?? "").toLowerCase().trim()] ?? "";
const SEE = ["sights", "museums", "views", "do"], FOOD = ["eat", "street", "sweet", "drink"];
const countIn = (places: unknown, set: string[]) => (Array.isArray(places) ? places : []).filter((p: any) => set.includes(cat(p?.c) || p?.c)).length;
// A saved guide counts as complete when it has both things to see and places to eat.
// It must also have the newer Good to know format (quick-fact tiles); older guides are written again.
const complete = (d: any) => countIn(d?.city?.places, SEE) >= 5 && countIn(d?.city?.places, FOOD) >= 5 &&
  (d.city.places as any[]).some((p) => Array.isArray(p?.g)) &&      // has coordinates, so the "be there to collect" rule works
  Array.isArray(d?.city?.good?.quick) && d.city.good.quick.length >= 4 &&
  (d.city.v >= 3 || (d.city.places as any[]).filter((p) => p?.k).length >= 3);

// Find a Wikipedia article for a place the model gave no title for. Only accepted when the title really matches the name.
const words = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 4);
async function wikiFind(name: string, city: string) {
  try {
    const u = "https://en.wikipedia.org/w/api.php?action=query&format=json&list=search&srlimit=1&srsearch=" + encodeURIComponent(name + " " + city);
    const r = await fetch(u, { signal: AbortSignal.timeout(6000), headers: UA });
    if (!r.ok) return "";
    const title = String((await r.json())?.query?.search?.[0]?.title ?? "");
    const want = words(name), got = new Set(words(title));
    if (!title || !want.length || title.toLowerCase() === city.toLowerCase()) return "";
    return want.filter((w) => got.has(w)).length / want.length >= 0.6 ? title : "";
  } catch { return ""; }
}

async function ask(key: string, picks: string[], prompt: string, t0: number, tag: string, good: (g: any) => boolean) {
  let last: any = null;
  for (const model of picks) {
    const left = 125000 - (Date.now() - t0);
    if (left < 20000) break;
    last = await gen(key, model, prompt, 30000, Math.min(55000, left));
    const g = last.ok ? parse(last.text) : null;
    if (g && good(g)) return { g, last };
    console.error("make-city:", tag, "failed on", model, last.status, last.ok ? (g ? "too few usable places " : "bad json ") + last.detail + " len " + last.text.length + " start " + last.text.slice(0, 80) + " end " + last.text.slice(-80) : last.detail);
  }
  return { g: null, last };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const jwt = (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "");
    const { data: u } = await admin.auth.getUser(jwt);
    if (!u?.user) return json({ error: "signin" }, 401);
    const body = await req.json().catch(() => ({}));
    if (body.diag) {   // health check: no guide is written, nothing secret is returned
      const k = Deno.env.get("GEMINI_API_KEY");
      if (!k) return json({ error: "nokey" }, 500);
      const { picks, info } = await pickModels(k);
      const test = await Promise.all(picks.map(async (m) => {
        const t = await gen(k, m, 'Return the JSON {"ok":true}', 2000, 20000);
        return { model: m, status: t.status, text: t.text.slice(0, 40), detail: t.detail.slice(0, 60) };
      }));
      return json({ picks, test });
    }
    if (u.user.is_anonymous) return json({ error: "guest" }, 403);

    // "fix": bring an existing older guide up to date, keeping its id so everyone's phones keep pointing at it.
    let forced: any = null;
    if (body.fix) {
      const r = await admin.from("cities").select("id,name,country,cc,data").eq("id", clean(body.fix, 60)).maybeSingle();
      if (!r.data) return json({ error: "notfound" }, 404);
      if (complete(r.data.data)) {
        const d = r.data.data, city = d.city;
        if (city.v >= 2 || !city.gen) return json({ id: r.data.id, data: d, changed: false });
        const key = Deno.env.get("GEMINI_API_KEY");
        if (!key) return json({ error: "nokey" }, 500);
        const t0 = Date.now(), { picks } = await pickModels(key);
        const C = await ask(key, picks.slice(0, 2), PROMPT_C(r.data.name + ", " + r.data.country), t0, "films", (x) => Array.isArray(x.films));
        if (!C.g) return json({ id: r.data.id, data: d, changed: false });       // try again another day
        const wiki: Record<string, string> = {}, rows = filmRows(C.g.films, new Set<string>(city.places.map((p: any) => p.id)), wiki);
        const ph = await locateFilms(rows, wiki, r.data.name, r.data.country, centre(city.places), t0);
        const add = rows.filter((p) => p.g);
        city.places = [...city.places, ...add];
        if (add.length && !city.categories.some((c: any) => c.id === "film")) city.categories = [...city.categories, FILMCAT];
        for (const p of add) if (ph[p.id]) d.photos[p.id] = ph[p.id];
        const hadSay = !!city.good?.say?.length;
        if (C.g.english === true && city.good) city.good.say = [];
        city.v = 2;
        const up = await admin.from("cities").update({ n: city.places.length, data: d }).eq("id", r.data.id);
        if (up.error) console.error("make-city: upgrade save failed", up.error.message);
        console.log("make-city: upgraded", r.data.id, "new film locations", add.length, "of", rows.length);
        return json({ id: r.data.id, data: d, changed: add.length > 0 || (hadSay && C.g.english === true) });
      }
      forced = r.data;
    }
    const q = (forced ? forced.name + ", " + forced.country : clean(body.query, 60)).replace(/["\\`]/g, "");
    if (q.length < 2) return json({ error: "empty" }, 400);

    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await admin.from("cities").select("id", { count: "exact", head: true }).eq("created_by", u.user.id).gte("created_at", since);
    if (!forced && (count ?? 0) >= 5) return json({ error: "limit" }, 429);

    const key = Deno.env.get("GEMINI_API_KEY");
    if (!key) return json({ error: "nokey" }, 500);
    const t0 = Date.now();
    const { picks, info } = await pickModels(key);
    const [A, B, C] = await Promise.all([ask(key, picks, PROMPT_A(q), t0, "sights", (x) => x.valid === false || countIn(x.places, SEE) >= 6),
      ask(key, picks, PROMPT_B(q), t0, "food", (x) => countIn(x.places, FOOD) >= 6),
      ask(key, picks.slice(0, 2), PROMPT_C(q), t0, "films", (x) => Array.isArray(x.films))]);
    const g: any = A.g;
    if (!g) { console.error("make-city: no model worked", JSON.stringify(info.picks)); return json({ error: "busy", status: A.last?.status, detail: A.last?.detail }, 502); }
    if (!g?.valid) return json({ error: "notfound" }, 404);
    if (!B.g) { console.error("make-city: food half failed"); return json({ error: "busy", status: B.last?.status, detail: B.last?.detail }, 502); }

    const name = forced ? forced.name : clean(g.name, 40), country = forced ? forced.country : clean(g.country, 40), cc = forced ? forced.cc : clean(g.cc, 2).toUpperCase();
    if (!name || !country || !/^[A-Z]{2}$/.test(cc)) return json({ error: "ai", detail: "bad city" }, 502);
    const id = forced ? forced.id : slug(name) + "-" + cc.toLowerCase();

    const existing = await admin.from("cities").select("id,data").eq("id", id).maybeSingle();
    if (existing.data && complete(existing.data.data)) return json({ id, data: existing.data.data });   // an incomplete older guide is written again

    const okCat = new Set(CATS.map((c) => c.id)), seen = new Set<string>(), places: any[] = [], wiki: Record<string, string> = {};
    const all = [...(Array.isArray(g.places) ? g.places : []), ...(Array.isArray(B.g?.places) ? B.g.places : [])].slice(0, 80);
    for (const p of all) {
      const n = clean(p?.n, 70), pid = slug(n);
      const c = cat(p?.c);
      if (!n || !pid || seen.has(pid) || !okCat.has(c)) continue;
      seen.add(pid);
      const row: any = { id: pid, c, s: p.s ? 1 : 0, e: clean(p.e, 8) || "📍", n, a: clean(p.a, 50), t: clean(p.t, 220), _k: p.k ? 1 : 0, _size: String(p.size ?? "") };
      if (p.z === "out") row.z = "out";
      places.push(row);
      const w = clean(p.w, 120).replace(/\|/g, "");
      if (w) wiki[pid] = w;
    }
    if (places.length < 10) console.error("make-city: too few places", places.length);
    if (places.length < 10) return json({ error: "ai", detail: "too few places" }, 502);
    const used = new Set(places.map((p) => p.c));
    const arr = (a: unknown) => (Array.isArray(a) ? a : []);
    const items = (a: unknown, max: number) => arr(a).map((x: any) => (typeof x === "string" ? { e: "", t: clean(x, 320) } : { e: clean(x?.e, 8), t: clean(x?.t, 320) })).filter((x) => x.t).slice(0, max);
    const list = (a: unknown, max: number) => (Array.isArray(a) ? a : []).map((x) => clean(x, 320)).filter(Boolean).slice(0, max);
    const city: any = {
      id, name, country, cc, gen: true, v: 3,
      good: !B.g?.good ? undefined : {
        quick: arr(B.g.good.quick).map((x: any) => ({ e: clean(x?.e, 8), k: clean(x?.k, 20), v: clean(x?.v, 40) })).filter((x: any) => x.k && x.v).slice(0, 6),
        facts: items(B.g.good.facts, 8),
        say: C.g?.english === true ? [] : arr(B.g.good.say).map((x: any) => ({ k: clean(x?.k, 30), v: clean(x?.v, 50), p: clean(x?.p, 60) })).filter((x: any) => x.k && x.v).slice(0, 4),
        tips: items(B.g.good.tips, 10),
        basics: list(B.g.good.basics, 5),
      },
      categories: CATS.filter((c) => used.has(c.id)),
      places,
    };

    let ctr: number[] | null = null;
    const photos: Record<string, unknown[]> = {};
    try {
      const missing = places.filter((p) => !wiki[p.id]);
      for (let i = 0; i < missing.length; i += 6) {   // six lookups at a time
        if (Date.now() - t0 > 135000) break;
        await Promise.all(missing.slice(i, i + 6).map(async (p) => { const t = await wikiFind(p.n, name); if (t) wiki[p.id] = t; }));
      }
      const titles = [...new Set(Object.values(wiki))];
      const [small, large] = await Promise.all([wikiPhotos(titles, 330), wikiPhotos(titles, 960)]);
      for (const [pid, w] of Object.entries(wiki)) {
        if (small[w]) photos[pid] = [{ t: small[w].src, u: (large[w] ?? small[w]).src, p: "https://en.wikipedia.org/wiki/" + encodeURIComponent(small[w].title.replace(/ /g, "_")) }];
      }
      // where each place is: needed for the "you have to be there" rule. A place only becomes collectible if we know where it is.
      const coords = await wikiCoords(titles);
      for (const p of places) {
        const g = wiki[p.id] ? coords[wiki[p.id]] : undefined;
        if (g) { p.g = g; p.r = /^day trip/i.test(p.n) ? 3000 : SIZE[p._size] ?? (p.c === "views" ? 600 : 300); if (p._k) p.k = 1; }
      }
      // collectibles Wikipedia could not place: look them up on OpenStreetMap by name, one a second
      ctr = centre(places) ?? await geocode(name + ", " + country);
      for (const p of places) {
        if (p.g || !p._k || Date.now() - t0 > 128000) continue;
        const g = await geocode(p.n + ", " + name + ", " + country);
        if (g && (!ctr || km(ctr, g) < (p.z === "out" ? 150 : 60))) { p.g = g; p.r = /^day trip/i.test(p.n) ? 3000 : SIZE[p._size] ?? (p.c === "views" ? 600 : 300); p.k = 1; }
        await new Promise((ok) => setTimeout(ok, 1050));
      }
    } catch (e) { console.error("make-city: photo or coordinate lookup failed", String(e)); }
    for (const p of places) { delete p._k; delete p._size; }
    const fwiki: Record<string, string> = {}, films = filmRows(C.g?.films, seen, fwiki);
    Object.assign(photos, await locateFilms(films, fwiki, name, country, ctr ?? centre(places), t0));
    console.log("make-city: film locations found", films.filter((p) => p.g).length, "of", films.length);
    city.places = [...places, ...films.filter((p) => p.g)];             // a film location without a known position is dropped
    if (city.places.some((p: any) => p.c === "film")) city.categories = [...city.categories, FILMCAT];
    console.log("make-city:", id, "collectibles", city.places.filter((p: any) => p.k).length, "with position", city.places.filter((p: any) => p.g).length, "film", city.places.filter((p: any) => p.c === "film").length);

    const data = { city, photos };
    const ins = await admin.from("cities").upsert({ id, name, country, cc, n: city.places.length, data, created_by: u.user.id });
    console.log("make-city: saved", id, places.length, "places,", Object.keys(photos).length, "photos");
    if (ins.error && ins.error.code !== "23505") console.error("make-city: save failed", ins.error.code, ins.error.message);
    if (ins.error && ins.error.code !== "23505") return json({ error: "save", detail: ins.error.message }, 500);
    return json({ id, data });
  } catch (e) {
    console.error("make-city: crashed", String(e));
    return json({ error: "server", detail: String(e).slice(0, 300) }, 500);
  }
});
