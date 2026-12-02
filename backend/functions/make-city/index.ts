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

const PROMPT = (q: string) => `You are writing a travel "collection" guide for the place: "${q}".
Return ONLY JSON with this shape:
{"valid":true,"name":"City name in English","country":"Country in English","cc":"ISO 3166-1 alpha-2 code",
 "places":[{"c":"category id","s":1,"e":"one emoji","n":"Place name","a":"Neighbourhood or area","t":"Tip","z":"","w":""}],
 "good":{"facts":["..."],"tips":["..."],"basics":["..."]}}
If "${q}" is not a real city, town or travel destination, return {"valid":false}.

Rules for places:
- 45 to 60 places for a big city, 20 to 40 for a small one. Quality over quantity.
- Only real, well-known, long-established places that are open today. Never invent a place. If unsure a restaurant or bar still exists, leave it out.
- "c" must be one of: sights, museums, views, eat, street, sweet, drink, do. Use every category that makes sense. "street" = street food and cheap local bites, "sweet" = cafes, bakeries, desserts, "do" = experiences (markets, boat trips, baths, shows, day trips).
- "s": 1 for the must-dos (about a third), otherwise 0.
- "t": one or two short practical sentences in plain English, at most 160 characters: when to go, what to order, how to skip the queue.
- "z": "out" if it is not walkable from the centre (needs transport), otherwise "".
- "w": the exact title of the place's English Wikipedia article, only if you are confident it exists, otherwise "".
Rules for "good": 6 to 8 surprising, true fun facts; 7 to 10 practical tips (money, transport, scams, customs, tipping, safety); 3 to 4 basics (hello / thank you in the local language, emergency number, plug type). Plain English, one or two sentences each. No markdown.`;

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
  const env = Deno.env.get("GEMINI_MODEL");
  const picks = [...new Set([...(env ? [env] : []), ...good, "gemini-flash-latest"])].slice(0, 4);
  info.models = names.filter((n) => /flash|pro/.test(n)).slice(0, 40);
  info.picks = picks;
  return { picks, info };
}
async function gen(key: string, model: string, prompt: string, maxTokens: number) {
  const r = await fetch(GEM + "models/" + model + ":generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.4, maxOutputTokens: maxTokens },
    }),
  });
  if (!r.ok) return { ok: false, status: r.status, text: "", detail: (await r.text()).slice(0, 300) };
  const d = await r.json();
  const text = (d?.candidates?.[0]?.content?.parts ?? []).filter((p: any) => !p.thought).map((p: any) => p.text ?? "").join("");
  return { ok: true, status: 200, text, detail: String(d?.candidates?.[0]?.finishReason ?? "") };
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
      const t = await gen(k, picks[0], 'Return the JSON {"ok":true}', 2000);
      return json({ ...info, test: { model: picks[0], status: t.status, text: t.text.slice(0, 80), detail: t.detail } });
    }
    if (u.user.is_anonymous) return json({ error: "guest" }, 403);

    const q = clean(body.query, 60).replace(/["\\`]/g, "");
    if (q.length < 2) return json({ error: "empty" }, 400);

    const since = new Date(Date.now() - 864e5).toISOString();
    const { count } = await admin.from("cities").select("id", { count: "exact", head: true }).eq("created_by", u.user.id).gte("created_at", since);
    if ((count ?? 0) >= 3) return json({ error: "limit" }, 429);

    const key = Deno.env.get("GEMINI_API_KEY");
    if (!key) return json({ error: "nokey" }, 500);
    const { picks, info } = await pickModels(key);
    let text = "", last: any = null;
    for (const model of picks) {
      last = await gen(key, model, PROMPT(q), 40000);
      if (last.ok && last.text) { text = last.text; break; }
      console.error("make-city: model failed", model, last.status, last.detail);
    }
    if (!text) { console.error("make-city: no model worked", JSON.stringify(info)); return json({ error: "ai", status: last?.status, detail: last?.detail }, 502); }
    let g: any;
    try { g = JSON.parse(text.replace(/^```(json)?/i, "").replace(/```\s*$/, "")); } catch { console.error("make-city: bad json", last?.detail, text.length, text.slice(-120)); return json({ error: "ai", detail: "bad json" }, 502); }
    if (!g?.valid) return json({ error: "notfound" }, 404);

    const name = clean(g.name, 40), country = clean(g.country, 40), cc = clean(g.cc, 2).toUpperCase();
    if (!name || !country || !/^[A-Z]{2}$/.test(cc)) return json({ error: "ai", detail: "bad city" }, 502);
    const id = slug(name) + "-" + cc.toLowerCase();

    const existing = await admin.from("cities").select("id,data").eq("id", id).maybeSingle();
    if (existing.data) return json({ id, data: existing.data.data });

    const okCat = new Set(CATS.map((c) => c.id)), seen = new Set<string>(), places: any[] = [], wiki: Record<string, string> = {};
    for (const p of Array.isArray(g.places) ? g.places.slice(0, 80) : []) {
      const n = clean(p?.n, 70), pid = slug(n);
      if (!n || !pid || seen.has(pid) || !okCat.has(p?.c)) continue;
      seen.add(pid);
      const row: any = { id: pid, c: p.c, s: p.s ? 1 : 0, e: clean(p.e, 8) || "📍", n, a: clean(p.a, 50), t: clean(p.t, 220) };
      if (p.z === "out") row.z = "out";
      places.push(row);
      const w = clean(p.w, 120).replace(/\|/g, "");
      if (w) wiki[pid] = w;
    }
    if (places.length < 10) console.error("make-city: too few places", places.length);
    if (places.length < 10) return json({ error: "ai", detail: "too few places" }, 502);
    const used = new Set(places.map((p) => p.c));
    const list = (a: unknown, max: number) => (Array.isArray(a) ? a : []).map((x) => clean(x, 320)).filter(Boolean).slice(0, max);
    const city = {
      id, name, country, cc, gen: true,
      good: { facts: list(g.good?.facts, 8), tips: list(g.good?.tips, 10), basics: list(g.good?.basics, 5) },
      categories: CATS.filter((c) => used.has(c.id)),
      places,
    };

    const photos: Record<string, unknown[]> = {};
    try {
      const titles = [...new Set(Object.values(wiki))];
      const [small, large] = await Promise.all([wikiPhotos(titles, 330), wikiPhotos(titles, 960)]);
      for (const [pid, w] of Object.entries(wiki)) {
        if (small[w]) photos[pid] = [{ t: small[w].src, u: (large[w] ?? small[w]).src, p: "https://en.wikipedia.org/wiki/" + encodeURIComponent(small[w].title.replace(/ /g, "_")) }];
      }
    } catch (_) { /* photos are optional */ }

    const data = { city, photos };
    const ins = await admin.from("cities").insert({ id, name, country, cc, n: places.length, data, created_by: u.user.id });
    if (ins.error && ins.error.code !== "23505") return json({ error: "save", detail: ins.error.message }, 500);
    return json({ id, data });
  } catch (e) {
    return json({ error: "server", detail: String(e).slice(0, 300) }, 500);
  }
});
