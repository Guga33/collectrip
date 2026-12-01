// The list of cities the app offers. To add one: write data/<id>.js (same format as prague.js),
// add its photo queries in tools/photo_queries/<id>.json, run tools/fetch_photos.py <id>, then list it here.
// n = number of collectible places (shown in the city picker).
window.CATALOG = [
  { id: "prague", name: "Prague", country: "Czechia", cc: "CZ", n: 105, file: "data/prague.js", photos: "data/prague-photos.js" },
  { id: "rome", name: "Rome", country: "Italy", cc: "IT", n: 95, file: "data/rome.js", photos: "data/rome-photos.js" }
];
