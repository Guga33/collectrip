"""Adds the Film locations category to a city file. Run once per city: python tools/add_film.py
Each entry: id, film title, emoji, place name, area, what was filmed there. Coordinates are added later by fetch_coords.py."""
import io, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOTE = "Places from well-known films shot here, grouped by film. They are counted on their own, not in your main collection."
FILMS = {
 "prague": [
  ("film-mi-bridge", "Mission: Impossible (1996)", "🌉", "Charles Bridge and the Kampa steps", "Old Town ↔ Malá Strana", "The night scene where the mission falls apart and Jim Phelps drops off the bridge into the Vltava."),
  ("film-mi-liechtenstein", "Mission: Impossible (1996)", "🏛️", "Liechtenstein Palace on Kampa", "Malá Strana", "The outside of the “American embassy”, seen from the river before the team goes in."),
  ("film-mi-museum", "Mission: Impossible (1996)", "🏛️", "National Museum staircase", "Wenceslas Square", "The embassy party. The grand staircase and hall are the museum's own."),
  ("film-mi-square", "Mission: Impossible (1996)", "⛪", "Old Town Square", "Old Town", "Ethan Hunt walks out here alone after the mission goes wrong. The exploding aquarium restaurant was set on the square."),
  ("film-am-estates", "Amadeus (1984)", "🎭", "Estates Theatre", "Old Town", "The opera scenes. Mozart really did conduct the first night of Don Giovanni in this theatre in 1787."),
  ("film-am-archbishop", "Amadeus (1984)", "🏰", "Archbishop's Palace", "Hradčany", "Stood in for the Emperor's court in Vienna. It faces the castle gate on Hradčany Square."),
  ("film-am-maltese", "Amadeus (1984)", "🏘️", "Maltese Square", "Malá Strana", "The quiet squares and lanes of Malá Strana played 18th-century Vienna in the street scenes."),
  ("film-cr-danube", "Casino Royale (2006)", "🏢", "Danube House", "Karlín", "The black-and-white opening, where Bond earns his 00 status in a glass office building."),
  ("film-cr-museum", "Casino Royale (2006)", "🏛️", "National Museum", "Wenceslas Square", "Its interior played a grand hotel in Venice near the end of the film."),
  ("film-cr-pupp", "Casino Royale (2006)", "🏨", "Grandhotel Pupp", "Karlovy Vary (day trip)", "The Hotel Splendide in “Montenegro”, where Bond and Vesper stay."),
  ("film-cr-kaiserbad", "Casino Royale (2006)", "🎰", "Kaiserbad Spa", "Karlovy Vary (day trip)", "The outside of the Casino Royale itself. It is a former imperial spa, a short walk from the Pupp."),
  ("film-sm-bridge", "Spider-Man: Far From Home (2019)", "🌉", "Charles Bridge", "Old Town ↔ Malá Strana", "Peter and MJ's night walk across the bridge, where she tells him she has worked out who he is."),
  ("film-sm-carlo", "Spider-Man: Far From Home (2019)", "🏨", "Carlo IV hotel", "New Town", "The class's hotel in Prague. The lobby is a former 19th-century bank hall."),
  ("film-sm-vinohrady", "Spider-Man: Far From Home (2019)", "🎭", "Vinohrady Theatre", "Vinohrady", "The opera house where the class is sent to keep them safe during the carnival."),
 ],
 "rome": [
  ("film-rh-mouth", "Roman Holiday (1953)", "🗿", "Mouth of Truth", "Santa Maria in Cosmedin", "Gregory Peck pretends the stone face has bitten off his hand. Audrey Hepburn's scream was real."),
  ("film-rh-steps", "Roman Holiday (1953)", "🍦", "Spanish Steps", "Piazza di Spagna", "Princess Ann eats her gelato on the steps the morning after her escape."),
  ("film-rh-margutta", "Roman Holiday (1953)", "🚪", "Via Margutta 51", "Near Piazza del Popolo", "Joe Bradley's apartment. The courtyard behind the gate is the one in the film."),
  ("film-rh-colonna", "Roman Holiday (1953)", "🏛️", "Palazzo Colonna gallery", "Near Piazza Venezia", "The final press conference, in the great gallery. It opens to visitors on Saturday mornings."),
  ("film-rh-angelo", "Roman Holiday (1953)", "🏰", "Castel Sant'Angelo riverbank", "Tiber", "The dance on the barge that ends in a fight, on the river below the castle."),
  ("film-dv-trevi", "La Dolce Vita (1960)", "⛲", "Trevi Fountain", "Trevi", "Anita Ekberg wades into the fountain in an evening gown. Do not copy her: it is a fine now."),
  ("film-dv-veneto", "La Dolce Vita (1960)", "☕", "Via Veneto", "Ludovisi", "The street of cafés and paparazzi the film made famous. Fellini rebuilt most of it in a studio, but this is the real one."),
  ("film-rp-navona", "The Talented Mr. Ripley (1999)", "☕", "Piazza Navona", "Centro Storico", "The café where Tom and Dickie run into Freddie Miles."),
  ("film-rp-spagna", "The Talented Mr. Ripley (1999)", "🪜", "Piazza di Spagna", "Spanish Steps", "Tom sets up the meeting at a café by the steps and watches it from above."),
  ("film-ad-pantheon", "Angels & Demons (2009)", "🏛️", "Pantheon", "Centro Storico", "Langdon's first guess for where the trail starts. It is the wrong one."),
  ("film-ad-popolo", "Angels & Demons (2009)", "⛪", "Santa Maria del Popolo", "Piazza del Popolo", "The first marker on the trail: Raphael's Chigi Chapel is inside."),
  ("film-ad-navona", "Angels & Demons (2009)", "⛲", "Fountain of the Four Rivers", "Piazza Navona", "The water marker, where Langdon dives into Bernini's fountain."),
  ("film-ad-angelo", "Angels & Demons (2009)", "🏰", "Castel Sant'Angelo", "Tiber", "The hideout at the end of the trail, joined to the Vatican by a real raised passage."),
  ("film-gb-paola", "The Great Beauty (2013)", "⛲", "Fontana dell'Acqua Paola", "Gianicolo", "The opening scene: a choir sings on the balcony while a tourist takes in the view."),
  ("film-gb-keyhole", "The Great Beauty (2013)", "🔑", "Aventine Keyhole", "Aventine Hill", "The keyhole with St Peter's dome framed perfectly inside it."),
  ("film-sp-eur", "Spectre (2015)", "🏛️", "Museum of Roman Civilization", "EUR", "The funeral where Bond meets Lucia Sciarra, among the huge white colonnades."),
  ("film-sp-sisto", "Spectre (2015)", "🚗", "Ponte Sisto", "Tiber", "The night car chase along the river ends near this bridge."),
 ],
}

for city, rows in FILMS.items():
    f = os.path.join(ROOT, "data", city + ".js")
    s = io.open(f, encoding="utf-8").read()
    if '"film"' in s and 'c: "film"' in s:
        print(city, "already has film locations"); continue
    cat = '    { id: "film", name: "Film locations", icon: "🎬", film: true, note: ' + json.dumps(NOTE, ensure_ascii=False) + ' },\n'
    a = s.index('    { id: "chains"')
    s = s[:a] + cat + s[a:]
    lines = "".join('    { id: %s, c: "film", film: %s, e: %s, n: %s, a: %s, t: %s },\n' % tuple(json.dumps(x, ensure_ascii=False) for x in r) for r in rows)
    a = s.index('    { id: "ch-')              # film locations go just before the chains
    s = s[:a] + "    // ---------- FILM LOCATIONS ----------\n" + lines + s[a:]
    io.open(f, "w", encoding="utf-8", newline="\n").write(s)
    print(city, "added", len(rows))
