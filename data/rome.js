// Rome guide. Same format as prague.js.
// z: "out" = outside the walkable centre (needs a tram, bus or train). No z = centre.
// k: 1 = collectible (real history or impact; counts toward the collection and rank). Others only get a plain "been here" tick.
// s: 1 = must-do, 0 = nice if you have time. season: optional note shown as a tag.
(window.CITIES = window.CITIES || {}).rome = {
  id: "rome",
  name: "Rome",
  country: "Italy",
  cc: "IT",
  flag: "🇮🇹",
  good: {
    "quick": [
      {
        "e": "💰",
        "k": "Money",
        "v": "Euro (€)"
      },
      {
        "e": "🗣️",
        "k": "Language",
        "v": "Italian"
      },
      {
        "e": "🚰",
        "k": "Tap water",
        "v": "Safe, free at street fountains"
      },
      {
        "e": "💁",
        "k": "Tipping",
        "v": "Not expected"
      },
      {
        "e": "🔌",
        "k": "Plugs",
        "v": "Types C, F, L, 230 V"
      },
      {
        "e": "🚨",
        "k": "Emergency",
        "v": "112"
      }
    ],
    "say": [
      {
        "k": "Hello",
        "v": "Buongiorno",
        "p": "bwon-JOR-no"
      },
      {
        "k": "Thank you",
        "v": "Grazie",
        "p": "GRAHT-syeh"
      },
      {
        "k": "The bill, please",
        "v": "Il conto, per favore",
        "p": "eel KON-toh pehr fah-VOH-reh"
      },
      {
        "k": "Cheers",
        "v": "Salute",
        "p": "sah-LOO-teh"
      }
    ],
    "facts": [
      {
        "e": "🐺",
        "t": "Tradition says Rome was founded in 753 BC. That is why it is called the Eternal City."
      },
      {
        "e": "🏛️",
        "t": "The dome of the Pantheon is almost 2,000 years old and is still the largest concrete dome in the world built without steel inside."
      },
      {
        "e": "⛲",
        "t": "Tourists throw around 3,000 euros into the Trevi Fountain every day. The coins are collected and given to charity."
      },
      {
        "e": "🇻🇦",
        "t": "Vatican City, inside Rome, is the smallest country in the world."
      },
      {
        "e": "🏟️",
        "t": "The Colosseum held about 50,000 people, and the crowd could leave in minutes through 80 entrances."
      },
      {
        "e": "🚰",
        "t": "Rome has about 2,500 small street fountains called nasoni (“big noses”). The water is cold, free and good to drink."
      },
      {
        "e": "🔤",
        "t": "The letters SPQR on manhole covers and bins stand for “the Senate and People of Rome”, the same motto the ancient Romans used."
      },
      {
        "e": "🐈",
        "t": "Cats live among the ruins at Largo di Torre Argentina, the place where Julius Caesar was killed."
      }
    ],
    "tips": [
      {
        "e": "🎟️",
        "t": "Book the Colosseum and the Vatican Museums online before you go. Tickets on the day often sell out."
      },
      {
        "e": "👕",
        "t": "Cover shoulders and knees for St Peter's and other churches, or you can be turned away at the door."
      },
      {
        "e": "☕",
        "t": "Coffee costs less standing at the bar than sitting at a table. Cappuccino is a morning drink for Italians."
      },
      {
        "e": "🍝",
        "t": "Dinner starts around 8 pm. Many good restaurants close between lunch and dinner."
      },
      {
        "e": "🧾",
        "t": "The bill often has a small cover charge called coperto. Rounding up is kind, a tip is not expected."
      },
      {
        "e": "🎒",
        "t": "Watch your pockets on the metro, on bus 64 and around Termini station."
      },
      {
        "e": "💳",
        "t": "You can tap a bank card to pay on the metro and buses. Paper tickets must be stamped in the machine."
      },
      {
        "e": "📅",
        "t": "The Vatican Museums are closed on most Sundays, and many other museums on Mondays."
      },
      {
        "e": "🚫",
        "t": "Sitting on the Spanish Steps or stepping into a fountain can get you a fine."
      }
    ]
  },
  categories: [
    { id: "sights", name: "Sights", icon: "🏛️" },
    { id: "museums", name: "Museums", icon: "🖼️" },
    { id: "views", name: "Views & Parks", icon: "🌳" },
    { id: "eat", name: "Restaurants", icon: "🍝" },
    { id: "street", name: "Street Food", icon: "🍕" },
    { id: "sweet", name: "Coffee & Gelato", icon: "🍦" },
    { id: "drink", name: "Wine & Bars", icon: "🍷" },
    { id: "do", name: "Experiences", icon: "✨" },
    { id: "film", name: "Film locations", icon: "🎬", film: true, note: "Places from well-known films shot here, grouped by film. They are counted on their own, not in your main collection." },
    { id: "chains", name: "Chains", icon: "🍟", finder: true, note: "Quick finder for the familiar names. Tap one to see every branch on the map. These don't count toward your collection." }
  ],
  places: [
    // ---------- SIGHTS ----------
    { id: "colosseum", c: "sights", k: 1, g: [41.8903, 12.4922], r: 300, s: 1, e: "🏟️", n: "Colosseum", a: "Ancient centre", t: "Book a timed ticket online days ahead; the same ticket covers the Forum and Palatine. First slot of the morning is the calmest. The arena-floor option is worth the extra." },
    { id: "forum", c: "sights", k: 1, g: [41.8922, 12.4852], r: 300, s: 1, e: "🏛️", n: "Roman Forum & Palatine Hill", a: "Ancient centre", t: "The heart of ancient Rome. Enter from the Palatine side, where the queue is shorter, and walk down into the Forum. Bring water, there is little shade." },
    { id: "pantheon", c: "sights", k: 1, g: [41.8986, 12.4768], r: 300, s: 1, e: "⭕", n: "Pantheon", a: "Centro Storico", t: "A 2,000-year-old dome with an open hole in the roof. There is a small entry fee now; buy it online to skip the line. Magical when it rains." },
    { id: "trevi", c: "sights", k: 1, g: [41.90083, 12.48306], r: 300, s: 1, e: "⛲", n: "Trevi Fountain", a: "Centro Storico", t: "Go before 8:00 or after midnight; midday it is a wall of people. Coin over the left shoulder with the right hand means you come back to Rome." },
    { id: "spanish-steps", c: "sights", k: 1, g: [41.9061, 12.4828], r: 300, s: 1, e: "🪜", n: "Spanish Steps", a: "Piazza di Spagna", t: "Climb to the church at the top for the view down Via Condotti. Sitting on the steps is banned and fined." },
    { id: "navona", c: "sights", k: 1, g: [41.899, 12.4731], r: 300, s: 1, e: "⛲", n: "Piazza Navona", a: "Centro Storico", t: "A long Baroque square built on a Roman stadium, with Bernini's Fountain of the Four Rivers in the middle. Best in the evening. Skip the restaurants on the square itself." },
    { id: "st-peters", c: "sights", k: 1, g: [41.90222, 12.45333], r: 300, s: 1, e: "⛪", n: "St. Peter's Basilica & Dome", a: "Vatican", t: "Free to enter, but the security line is long: arrive by 7:30. Climb the dome (lift plus 320 steps) for the best view in Rome. Shoulders and knees covered." },
    { id: "castel-santangelo", c: "sights", k: 1, g: [41.9031, 12.4663], r: 300, s: 1, e: "🏰", n: "Castel Sant'Angelo", a: "Vatican side of the river", t: "Emperor Hadrian's tomb turned papal fortress. The rooftop terrace looks straight at St. Peter's, and the angel bridge in front is lovely at sunset." },
    { id: "campo-de-fiori", c: "sights", k: 1, g: [41.8957, 12.472], r: 300, s: 0, e: "🌷", n: "Campo de' Fiori", a: "Centro Storico", t: "A morning market of flowers, fruit and spices under the statue of Giordano Bruno. At night it turns into a square of bars." },
    { id: "vittoriano", c: "sights", k: 1, g: [41.8947, 12.4831], r: 300, s: 0, e: "🏛️", n: "Altare della Patria terrace", a: "Piazza Venezia", t: "The giant white 'wedding cake' monument. Walking up is free; the glass lift to the very top costs a little and gives a full view over the Forum." },
    { id: "trastevere", c: "sights", k: 1, g: [41.88722, 12.46556], r: 300, s: 1, e: "🏘️", n: "Wander Trastevere", a: "Trastevere", t: "Ivy-covered lanes, laundry lines and the golden mosaics of Santa Maria in Trastevere. Come late afternoon and stay for dinner." },
    { id: "largo-argentina", c: "sights", k: 1, g: [41.89528, 12.47694], r: 300, s: 0, e: "🐈", n: "Largo di Torre Argentina", a: "Centro Storico", t: "Sunken temple ruins where Julius Caesar was killed, now home to a colony of rescued cats. Two minutes, right on the way to the Pantheon." },
    { id: "bocca", c: "sights", k: 1, g: [41.88806, 12.48167], r: 300, s: 0, e: "🗿", n: "Mouth of Truth", a: "Near Circus Maximus", t: "The stone face from Roman Holiday. Put your hand in; legend says it bites liars. Expect a short queue for the photo." },
    { id: "san-clemente", c: "sights", k: 1, g: [41.88944, 12.4975], r: 300, s: 0, e: "⛏️", n: "Basilica of San Clemente", a: "Near the Colosseum", t: "Three layers of Rome in one building: a 12th-century church, a 4th-century church below it, and a Roman street and temple below that." },
    { id: "ghetto", c: "sights", k: 1, g: [41.8924, 12.4775], r: 300, s: 0, e: "🕍", n: "Jewish Ghetto", a: "Centro Storico", t: "One of the oldest Jewish quarters in Europe. See the Portico d'Ottavia and the Turtle Fountain, then eat a fried artichoke." },
    { id: "popolo", c: "sights", k: 1, g: [41.9107, 12.4763], r: 300, s: 0, e: "🗼", n: "Piazza del Popolo", a: "North centre", t: "A grand oval square with an Egyptian obelisk. The church of Santa Maria del Popolo by the gate has two Caravaggios, free to see." },
    { id: "caravaggio", c: "sights", k: 1, g: [41.89972, 12.47472], r: 300, s: 1, e: "🎨", n: "Caravaggios at San Luigi dei Francesi", a: "Near Piazza Navona", t: "Three Caravaggio masterpieces in a side chapel, free. Bring a coin to switch on the lights." },
    { id: "sant-ignazio", c: "sights", k: 1, g: [41.899, 12.47978], r: 300, s: 0, e: "🪞", n: "Sant'Ignazio fake dome", a: "Near the Pantheon", t: "The church could not afford a dome, so one was painted on the flat ceiling. Stand on the marble disc and it looks real. There is a mirror for the ceiling photo." },
    { id: "caracalla", c: "sights", k: 1, g: [41.87944, 12.49306], r: 300, s: 0, e: "🛁", n: "Baths of Caracalla", a: "South of the centre", t: "Enormous ruins of a Roman bath complex, far quieter than the Forum. In summer, operas are staged inside." },
    { id: "maria-maggiore", c: "sights", k: 1, g: [41.8975, 12.49861], r: 300, s: 0, e: "⛪", n: "Santa Maria Maggiore", a: "Esquilino", t: "One of the four great basilicas, with 5th-century mosaics and a gilded ceiling. Free, and near Termini station." },
    { id: "coppede", c: "sights", k: 1, g: [41.91869, 12.50238], r: 300, z: "out", s: 0, e: "🧚", n: "Quartiere Coppedè", a: "Trieste · 15 min by tram", t: "A tiny fairy-tale neighbourhood of fantasy architecture: a chandelier hanging under an arch, a frog fountain, villas covered in creatures." },
    { id: "eur", c: "sights", k: 1, g: [41.83668, 12.46531], r: 1000, z: "out", s: 0, e: "🏢", n: "EUR & the Square Colosseum", a: "EUR · 20 min by metro", t: "Mussolini-era district of stark white marble. The Palazzo della Civiltà, six rows of arches, is the photo to get." },

    // ---------- MUSEUMS ----------
    { id: "vatican-museums", c: "museums", k: 1, g: [41.9064, 12.4544], r: 300, s: 1, e: "🖼️", n: "Vatican Museums & Sistine Chapel", a: "Vatican", t: "Book online weeks ahead and take the earliest entry. The route is long; the Raphael Rooms and the Sistine Chapel come at the end. No photos in the chapel. Closed most Sundays." },
    { id: "borghese", c: "museums", k: 1, g: [41.9142, 12.4922], r: 300, s: 1, e: "🗿", n: "Borghese Gallery", a: "Villa Borghese", t: "Bernini's sculptures and Caravaggio's paintings in a villa. Entry is by two-hour time slot only and sells out, so reserve early." },
    { id: "capitoline", c: "museums", k: 1, g: [41.89267, 12.4822], r: 300, s: 1, e: "🐺", n: "Capitoline Museums", a: "Capitoline Hill", t: "The oldest public museum in the world, on a square designed by Michelangelo. See the bronze she-wolf, and the terrace overlooking the Forum." },
    { id: "doria-pamphilj", c: "museums", k: 1, g: [41.89767, 12.48114], r: 300, s: 0, e: "🪞", n: "Galleria Doria Pamphilj", a: "Via del Corso", t: "A private palace still owned by the family, with a hall of mirrors and Velázquez's portrait of Pope Innocent X. The audio guide is read by the prince." },
    { id: "palazzo-massimo", c: "museums", k: 1, g: [41.90131, 12.49836], r: 300, s: 0, e: "🏺", n: "Palazzo Massimo", a: "Near Termini", t: "The best ancient Roman art in the city and rarely crowded: the Boxer at Rest bronze and whole painted garden rooms from Livia's villa." },
    { id: "barberini", c: "museums", k: 1, g: [41.90361, 12.49028], r: 300, s: 0, e: "🎨", n: "Palazzo Barberini", a: "Near Trevi", t: "Raphael, Caravaggio and a huge ceiling fresco, plus a spiral staircase by Borromini. Usually quiet." },
    { id: "capuchin", c: "museums", k: 1, g: [41.90464, 12.48867], r: 300, s: 0, e: "💀", n: "Capuchin Crypt", a: "Via Veneto", t: "Small chapels decorated with the bones of 3,700 monks. Strange and moving. Shoulders and knees covered." },
    { id: "montemartini", c: "museums", k: 1, g: [41.8931, 12.4828], r: 300, z: "out", s: 0, e: "⚙️", n: "Centrale Montemartini", a: "Ostiense · 15 min by metro", t: "Roman statues displayed among the giant engines of an old power station. One of the most striking museums in Rome, and almost empty." },
    { id: "maxxi", c: "museums", k: 1, g: [41.929, 12.466], r: 300, z: "out", s: 0, e: "🏗️", n: "MAXXI", a: "Flaminio · 15 min by tram", t: "Contemporary art and architecture in a swooping Zaha Hadid building. Worth it for the building alone." },

    // ---------- VIEWS & PARKS ----------
    { id: "gianicolo", c: "views", k: 1, g: [41.89167, 12.46111], r: 600, s: 1, e: "🌇", n: "Gianicolo Hill", a: "Above Trastevere", t: "The widest panorama of Rome's domes. A cannon fires every day at noon. Walk up from Trastevere before sunset." },
    { id: "orange-garden", c: "views", k: 1, g: [41.8851, 12.4804], r: 600, s: 1, e: "🍊", n: "Orange Garden & Aventine Keyhole", a: "Aventine Hill", t: "A quiet garden with a view to St. Peter's. A minute further, look through the keyhole of the Knights of Malta door: the dome sits perfectly framed by hedges." },
    { id: "pincio", c: "views", k: 1, g: [41.91167, 12.47972], r: 600, s: 1, e: "🌅", n: "Pincio Terrace", a: "Above Piazza del Popolo", t: "The classic sunset spot, looking over the square to St. Peter's dome. Walk up the ramps from the piazza." },
    { id: "villa-borghese", c: "views", k: 1, g: [41.91417, 12.49222], r: 600, s: 0, e: "🚣", n: "Villa Borghese gardens", a: "North centre", t: "Rome's central park. Rent a rowing boat on the little lake with the temple, or a pedal cart for two." },
    { id: "tiber-island", c: "views", k: 1, g: [41.89083, 12.47722], r: 600, s: 0, e: "🏝️", n: "Tiber Island", a: "Between the Ghetto and Trastevere", t: "A boat-shaped island reached by Rome's oldest bridge, built in 62 BC. A nice crossing on the way to Trastevere." },
    { id: "circus-maximus", c: "views", k: 1, g: [41.8859, 12.4857], r: 600, s: 0, e: "🐎", n: "Circus Maximus", a: "Ancient centre", t: "The chariot-racing stadium, now a long grassy valley under the Palatine ruins. Free, and good for a sit-down at dusk." },
    { id: "appia", c: "views", k: 1, g: [41.84139, 12.5325], r: 1500, z: "out", s: 1, e: "🚲", n: "Appian Way", a: "South · 20 min by bus", t: "The ancient Roman road, with original paving stones, tombs and umbrella pines. Rent a bike at the start. Sundays it is closed to cars." },
    { id: "acquedotti", c: "views", k: 1, g: [41.847, 12.562], r: 600, z: "out", s: 0, e: "🌉", n: "Park of the Aqueducts", a: "South-east · 25 min by metro", t: "Huge Roman aqueducts marching across open fields. Golden at sunset and almost no tourists." },
    { id: "doria-park", c: "views", z: "out", s: 0, e: "🌲", n: "Villa Doria Pamphilj park", a: "West · 15 min by bus", t: "The biggest park in Rome, where locals jog and picnic. Fountains, a villa and long pine avenues." },

    // ---------- RESTAURANTS ----------
    { id: "roscioli", c: "eat", s: 1, e: "🍝", n: "Roscioli Salumeria", a: "Near Campo de' Fiori", t: "A deli with tables, famous for its carbonara and its burrata. Book two or three weeks ahead; lunch is easier than dinner." },
    { id: "da-enzo", c: "eat", s: 1, e: "🍅", n: "Da Enzo al 29", a: "Trastevere", t: "Tiny trattoria, classic Roman pasta done right: carbonara, amatriciana, cacio e pepe. No bookings for lunch, so queue 30 minutes before opening." },
    { id: "armando", c: "eat", s: 1, e: "🍷", n: "Armando al Pantheon", a: "Next to the Pantheon", t: "A family trattoria since 1961, honest prices for the location. Reservations open a month ahead and go fast." },
    { id: "felice", c: "eat", s: 1, e: "🧀", n: "Felice a Testaccio", a: "Testaccio", t: "The cacio e pepe is tossed at your table. Roman classics change by day of the week. Book ahead." },
    { id: "flavio", c: "eat", s: 0, e: "🍖", n: "Flavio al Velavevodetto", a: "Testaccio", t: "Built into a hill made of ancient broken amphorae; you can see them through glass in the wall. Great rigatoni alla gricia and meatballs." },
    { id: "da-remo", c: "eat", s: 1, e: "🍕", n: "Pizzeria Da Remo", a: "Testaccio", t: "Roman pizza is paper-thin and crisp, and this is the benchmark. Loud, fast and cheap. You tick your order on a paper slip. Evenings only." },
    { id: "ai-marmi", c: "eat", s: 0, e: "🍕", n: "Pizzeria Ai Marmi", a: "Trastevere", t: "Marble tables, thin pizza, and fried starters like supplì and stuffed courgette flowers. Locals call it 'the morgue' for the tables. No bookings." },
    { id: "emma", c: "eat", s: 0, e: "🍕", n: "Emma Pizzeria", a: "Near Campo de' Fiori", t: "Thin Roman pizza with top ingredients from the Roscioli family's suppliers. A comfortable sit-down option that takes bookings." },
    { id: "nonna-betta", c: "eat", s: 0, e: "🌿", n: "Nonna Betta", a: "Jewish Ghetto", t: "The place for carciofi alla giudia, a whole artichoke fried until the leaves are like crisps. Roman-Jewish cooking, kosher." },
    { id: "fortunata", c: "eat", s: 0, e: "👵", n: "Osteria da Fortunata", a: "Near Campo de' Fiori", t: "Women roll fresh pasta by hand in the window. Touristy, but the pasta is good and it is fun to watch." },
    { id: "tonnarello", c: "eat", s: 0, e: "🍳", n: "Tonnarello", a: "Trastevere", t: "Big, lively and always queued. Pasta served in the pan. Not the best in town, but easy, open all day and good value." },
    { id: "pierluigi", c: "eat", s: 0, e: "🦞", n: "Pierluigi", a: "Near Via Giulia", t: "The seafood splurge, on a pretty cobbled square. Raw fish platters and pasta with lobster. Dress up a little and book." },
    { id: "la-pergola", c: "eat", z: "out", s: 0, e: "⭐", n: "La Pergola", a: "Monte Mario · 20 min by taxi", t: "Rome's only three-Michelin-star restaurant, with the whole city below. The big anniversary dinner. Book months ahead; jacket required." },
    { id: "cesare", c: "eat", z: "out", s: 0, e: "🚋", n: "Da Cesare al Casaletto", a: "End of tram 8 · 25 min", t: "Where Roman food lovers actually eat. Fried starters, perfect pastas and a great wine list at neighbourhood prices. Worth the tram ride." },

    // ---------- STREET FOOD ----------
    { id: "suppli", c: "street", s: 1, e: "🍙", n: "Supplì", a: "Supplizio or I Supplì", t: "Rome's street snack: a fried rice ball with tomato sauce and a melting mozzarella heart. Eat it hot, standing up." },
    { id: "pizzarium", c: "street", s: 1, e: "🍕", n: "Pizza by the slice at Pizzarium", a: "Near the Vatican Museums", t: "Gabriele Bonci's famous pizza al taglio, cut with scissors and sold by weight. Point at what you want. Perfect after the Vatican." },
    { id: "trapizzino", c: "street", s: 1, e: "🥙", n: "Trapizzino", a: "Testaccio / Trastevere", t: "A triangle of pizza bread stuffed with Roman stews such as chicken cacciatore or meatballs in sauce. Invented in Testaccio." },
    { id: "forno-roscioli", c: "street", s: 0, e: "🥖", n: "Antico Forno Roscioli", a: "Near Campo de' Fiori", t: "The bakery of the Roscioli family. Get pizza rossa (just tomato) or pizza bianca, by the slice at the counter." },
    { id: "forno-campo", c: "street", s: 0, e: "🫓", n: "Forno Campo de' Fiori", a: "Campo de' Fiori", t: "Pizza bianca straight from the oven, salty and oily in the best way. Ask for it filled with mortadella." },
    { id: "mordi-e-vai", c: "street", s: 0, e: "🥪", n: "Mordi e Vai", a: "Testaccio Market", t: "A market stall serving sandwiches of slow-cooked Roman beef (allesso), the bread dipped in the juices. Mornings and lunch only, closed Sunday." },
    { id: "testaccio-market", c: "street", s: 0, e: "🧺", n: "Testaccio Market", a: "Testaccio", t: "A real neighbourhood market with great food stalls: fresh pasta, pizza, sandwiches, wine by the glass. Closed Sunday." },
    { id: "porchetta", c: "street", s: 0, e: "🐖", n: "Porchetta sandwich", a: "Er Buchetto, near Termini", t: "Herby slow-roast pork with crackling in a crusty roll, from a hole-in-the-wall open since 1890." },
    { id: "baccala", c: "street", s: 0, e: "🐟", n: "Fried cod at Dar Filettaro", a: "Near Campo de' Fiori", t: "One thing on the menu: battered salt-cod fillets, eaten at paper-covered tables. Evenings only." },
    { id: "antico-vinaio", c: "street", s: 0, e: "🥖", n: "All'Antico Vinaio", a: "Near the Pantheon", t: "The famous Florentine sandwich shop: huge schiacciata bread with truffle cream, cured meats and cheese. The queue moves fast." },

    // ---------- COFFEE & GELATO ----------
    { id: "sant-eustachio", c: "sweet", k: 1, g: [41.89825, 12.47543], r: 300, s: 1, e: "☕", n: "Sant'Eustachio Il Caffè", a: "Near the Pantheon", t: "Rome's most famous espresso, served already sweetened and creamy unless you say 'amaro'. Drink it standing at the bar; sitting costs double." },
    { id: "tazza-doro", c: "sweet", s: 0, e: "🧊", n: "Tazza d'Oro", a: "Next to the Pantheon", t: "Order the granita di caffè con panna: frozen espresso layered with whipped cream. Pay at the till first, then show the receipt at the bar." },
    { id: "giolitti", c: "sweet", k: 1, g: [41.90107, 12.47733], r: 300, s: 1, e: "🍨", n: "Giolitti", a: "Near the Pantheon", t: "The classic old-school gelateria, open since 1900. Pay first, then choose flavours. Free whipped cream on top if you ask for panna." },
    { id: "gelateria-teatro", c: "sweet", s: 1, e: "🍦", n: "Gelateria del Teatro", a: "Near Piazza Navona", t: "Small-batch gelato made in view. Try sage and raspberry, or white chocolate and basil." },
    { id: "fatamorgana", c: "sweet", s: 0, e: "🍦", n: "Fatamorgana", a: "Monti / Trastevere", t: "All-natural gelato with inventive flavours. A good rule everywhere in Rome: avoid gelato piled in bright fluffy mountains." },
    { id: "otaleg", c: "sweet", s: 0, e: "🍧", n: "Otaleg", a: "Trastevere", t: "'Gelato' spelled backwards. Many locals call it the best in the city. The pistachio is the test." },
    { id: "maritozzo", c: "sweet", s: 1, e: "🥯", n: "Maritozzo at Regoli", a: "Esquilino", t: "The Roman breakfast: a soft sweet bun split and overfilled with whipped cream. Regoli has made them since 1916. Mornings, closed Tuesday." },
    { id: "pompi", c: "sweet", s: 0, e: "🍰", n: "Pompi tiramisù", a: "Near the Spanish Steps", t: "Take-away tiramisù in a little box, classic or strawberry. Eat it on a bench nearby." },
    { id: "caffe-greco", c: "sweet", k: 1, g: [41.90556, 12.48144], r: 300, s: 0, e: "🎩", n: "Antico Caffè Greco", a: "Via Condotti", t: "Open since 1760; Keats, Byron and Casanova drank here. Table prices are steep, so have your coffee standing at the bar and look around." },

    // ---------- WINE & BARS ----------
    { id: "freni", c: "drink", s: 1, e: "🍹", n: "Aperitivo at Freni e Frizioni", a: "Trastevere", t: "An old mechanic's garage turned bar. From about 19:00 a drink comes with a big buffet of snacks. The crowd spills onto the square." },
    { id: "san-calisto", c: "drink", s: 1, e: "🍺", n: "Bar San Calisto", a: "Trastevere", t: "The cheapest, most loved bar in Rome: plastic chairs, old men playing cards, students, everyone. Beer for a couple of euros." },
    { id: "goccetto", c: "drink", s: 0, e: "🍷", n: "Il Goccetto", a: "Near Via Giulia", t: "A dark wood-lined wine bar with hundreds of bottles and plates of cheese. Ask the owner what to drink." },
    { id: "jerry-thomas", c: "drink", s: 0, e: "🕵️", n: "Jerry Thomas Speakeasy", a: "Near Via Giulia", t: "A hidden 1920s-style cocktail bar. You must book and answer the password question from their website at the door." },
    { id: "drink-kong", c: "drink", s: 0, e: "🍸", n: "Drink Kong", a: "Monti", t: "Neon, Japanese-inspired and regularly on the World's 50 Best Bars list. Inventive cocktails; reserve on weekends." },
    { id: "ma-che-siete", c: "drink", s: 0, e: "🍻", n: "Ma Che Siete Venuti a Fà", a: "Trastevere", t: "A tiny pub that is the temple of Italian craft beer. Sixteen taps, standing room only." },
    { id: "salotto42", c: "drink", s: 0, e: "🛋️", n: "Salotto 42", a: "Piazza di Pietra", t: "A cosy living-room bar facing the columns of Hadrian's Temple, lit up at night. Good for a quiet drink for two." },
    { id: "rooftop", c: "drink", s: 0, e: "🌃", n: "Rooftop drink with a dome view", a: "Les Étoiles, near the Vatican", t: "A hotel roof terrace looking straight at St. Peter's dome. Pricey drinks, but you are paying for the sunset." },

    // ---------- EXPERIENCES ----------
    { id: "night-walk", c: "do", s: 1, e: "🌙", n: "Night walk: Trevi to Navona", a: "Centro Storico", t: "After 23:00 the crowds thin out and everything is lit. Trevi Fountain, then the Pantheon, then Piazza Navona: twenty minutes on foot in total." },
    { id: "nasoni", c: "do", s: 0, e: "🚰", n: "Drink from a nasone", a: "Everywhere", t: "Rome has 2,500 free drinking fountains with cold, clean water. Block the spout with a finger and it shoots up from the small hole on top." },
    { id: "pasta-class", c: "do", s: 0, e: "👩‍🍳", n: "Pasta-making class", a: "Trastevere / centre", t: "Learn to make fettuccine and tiramisù, then eat it with wine. An easy and fun evening for two; book a small group." },
    { id: "porta-portese", c: "do", s: 0, e: "🧥", n: "Porta Portese flea market", a: "Trastevere", season: "Sundays", t: "A huge Sunday-morning market of vintage clothes, antiques and junk. Go before 10:00 and keep a hand on your bag." },
    { id: "colosseum-underground", c: "do", s: 0, e: "⚔️", n: "Colosseum underground tour", a: "Ancient centre", t: "A guided visit to the tunnels and lifts under the arena, where gladiators and animals waited. Limited tickets, released about a month ahead." },
    { id: "papal-audience", c: "do", s: 0, e: "🙏", n: "See the Pope", a: "St. Peter's Square", season: "Wed & Sun", t: "Wednesday morning general audience (free ticket needed) or the Sunday noon blessing from the window (no ticket). Only when the Pope is in Rome." },
    { id: "opera-caracalla", c: "do", s: 0, e: "🎶", n: "Opera at the Baths of Caracalla", a: "South of the centre", season: "Summer", t: "Opera and ballet on a stage inside floodlit Roman ruins, on warm summer nights." },
    { id: "catacombs", c: "do", k: 1, g: [41.85893, 12.51081], r: 300, z: "out", s: 0, e: "🕯️", n: "Catacombs of San Callisto", a: "Appian Way · 20 min by bus", t: "Guided walk through kilometres of underground Christian burial tunnels. Cool in summer. Combine with the Appian Way." },
    { id: "tivoli", c: "do", k: 1, g: [41.96297, 12.79599], r: 3000, z: "out", s: 1, e: "⛲", n: "Day trip: Tivoli", a: "1 hour by train", t: "Two wonders in one day: the hundreds of fountains of Villa d'Este, and the vast ruins of Emperor Hadrian's Villa nearby." },
    { id: "ostia", c: "do", k: 1, g: [41.75583, 12.29167], r: 3000, z: "out", s: 0, e: "🏺", n: "Day trip: Ostia Antica", a: "30 minutes by train", t: "Rome's ancient port, like Pompeii without the crowds. Streets, mosaics, a theatre and even an old tavern counter. Uses a normal metro ticket." },
    { id: "orvieto", c: "do", k: 1, g: [42.7182, 12.10827], r: 3000, z: "out", s: 0, e: "🏔️", n: "Day trip: Orvieto", a: "1 hour 15 by train", t: "A hill town on a cliff with a striped cathedral and a deep spiral well. Try the local white wine." },
    { id: "florence", c: "do", k: 1, g: [43.77139, 11.25417], r: 3000, z: "out", s: 0, e: "🌸", n: "Day trip: Florence", a: "1 hour 30 by fast train", t: "The Duomo, Ponte Vecchio and Michelangelo's David are doable in one long day. Book the fast train and museum slots ahead." },
    { id: "pompeii", c: "do", k: 1, g: [40.75, 14.48611], r: 3000, z: "out", s: 0, e: "🌋", n: "Day trip: Pompeii", a: "2 hours by train via Naples", t: "The Roman city frozen by Vesuvius. A long day: fast train to Naples, then the local train. Start early and eat pizza in Naples on the way back." },
    { id: "castel-gandolfo", c: "do", k: 1, g: [41.74694, 12.65194], r: 3000, z: "out", s: 0, e: "🏞️", n: "Day trip: Castel Gandolfo", a: "45 minutes by train", t: "The Pope's summer village above a volcanic lake. Swim or walk by the lake, and eat porchetta in nearby Ariccia." },

    // ---------- CHAINS (finder only, not collectible) ----------
    // ---------- FILM LOCATIONS ----------
    { id: "film-rh-mouth", c: "film", g: [41.88806, 12.48167], r: 300, film: "Roman Holiday (1953)", e: "🗿", n: "Mouth of Truth", a: "Santa Maria in Cosmedin", t: "Gregory Peck pretends the stone face has bitten off his hand. Audrey Hepburn's scream was real." },
    { id: "film-rh-steps", c: "film", g: [41.9061, 12.4828], r: 300, film: "Roman Holiday (1953)", e: "🍦", n: "Spanish Steps", a: "Piazza di Spagna", t: "Princess Ann eats her gelato on the steps the morning after her escape." },
    { id: "film-rh-margutta", c: "film", g: [41.90854, 12.47982], r: 300, film: "Roman Holiday (1953)", e: "🚪", n: "Via Margutta 51", a: "Near Piazza del Popolo", t: "Joe Bradley's apartment. The courtyard behind the gate is the one in the film." },
    { id: "film-rh-colonna", c: "film", g: [41.89764, 12.48421], r: 300, film: "Roman Holiday (1953)", e: "🏛️", n: "Palazzo Colonna gallery", a: "Near Piazza Venezia", t: "The final press conference, in the great gallery. It opens to visitors on Saturday mornings." },
    { id: "film-rh-angelo", c: "film", g: [41.9031, 12.4663], r: 300, film: "Roman Holiday (1953)", e: "🏰", n: "Castel Sant'Angelo riverbank", a: "Tiber", t: "The dance on the barge that ends in a fight, on the river below the castle." },
    { id: "film-dv-trevi", c: "film", g: [41.90083, 12.48306], r: 300, film: "La Dolce Vita (1960)", e: "⛲", n: "Trevi Fountain", a: "Trevi", t: "Anita Ekberg wades into the fountain in an evening gown. Do not copy her: it is a fine now." },
    { id: "film-dv-veneto", c: "film", g: [41.9061, 12.4897], r: 300, film: "La Dolce Vita (1960)", e: "☕", n: "Via Veneto", a: "Ludovisi", t: "The street of cafés and paparazzi the film made famous. Fellini rebuilt most of it in a studio, but this is the real one." },
    { id: "film-rp-navona", c: "film", g: [41.899, 12.4731], r: 300, film: "The Talented Mr. Ripley (1999)", e: "☕", n: "Piazza Navona", a: "Centro Storico", t: "The café where Tom and Dickie run into Freddie Miles." },
    { id: "film-rp-spagna", c: "film", g: [41.906, 12.4821], r: 300, film: "The Talented Mr. Ripley (1999)", e: "🪜", n: "Piazza di Spagna", a: "Spanish Steps", t: "Tom sets up the meeting at a café by the steps and watches it from above." },
    { id: "film-ad-pantheon", c: "film", g: [41.8986, 12.4768], r: 300, film: "Angels & Demons (2009)", e: "🏛️", n: "Pantheon", a: "Centro Storico", t: "Langdon's first guess for where the trail starts. It is the wrong one." },
    { id: "film-ad-popolo", c: "film", g: [41.91139, 12.47639], r: 300, film: "Angels & Demons (2009)", e: "⛪", n: "Santa Maria del Popolo", a: "Piazza del Popolo", t: "The first marker on the trail: Raphael's Chigi Chapel is inside." },
    { id: "film-ad-navona", c: "film", g: [41.89889, 12.47306], r: 300, film: "Angels & Demons (2009)", e: "⛲", n: "Fountain of the Four Rivers", a: "Piazza Navona", t: "The water marker, where Langdon dives into Bernini's fountain." },
    { id: "film-ad-angelo", c: "film", g: [41.9031, 12.4663], r: 300, film: "Angels & Demons (2009)", e: "🏰", n: "Castel Sant'Angelo", a: "Tiber", t: "The hideout at the end of the trail, joined to the Vatican by a real raised passage." },
    { id: "film-gb-paola", c: "film", g: [41.88875, 12.46417], r: 300, film: "The Great Beauty (2013)", e: "⛲", n: "Fontana dell'Acqua Paola", a: "Gianicolo", t: "The opening scene: a choir sings on the balcony while a tourist takes in the view." },
    { id: "film-gb-keyhole", c: "film", g: [41.88285, 12.47855], r: 300, film: "The Great Beauty (2013)", e: "🔑", n: "Aventine Keyhole", a: "Aventine Hill", t: "The keyhole with St Peter's dome framed perfectly inside it." },
    { id: "film-sp-eur", c: "film", g: [41.83194, 12.47806], r: 300, film: "Spectre (2015)", e: "🏛️", n: "Museum of Roman Civilization", a: "EUR", t: "The funeral where Bond meets Lucia Sciarra, among the huge white colonnades." },
    { id: "film-sp-sisto", c: "film", g: [41.89233, 12.47075], r: 300, film: "Spectre (2015)", e: "🚗", n: "Ponte Sisto", a: "Tiber", t: "The night car chase along the river ends near this bridge." },
    { id: "ch-mcdonalds", c: "chains", e: "🍟", n: "McDonald's", a: "All branches", map: "McDonald's", t: "Several in the centre, including by the Spanish Steps and near the Pantheon." },
    { id: "ch-starbucks", c: "chains", e: "☕", n: "Starbucks", a: "All branches", map: "Starbucks", t: "Only a few in Rome. Italian coffee bars are cheaper and better; use it when you want to sit a long time." },
    { id: "ch-burger-king", c: "chains", e: "🍔", n: "Burger King", a: "All branches", map: "Burger King", t: "In the centre and at Termini station." },
    { id: "ch-kfc", c: "chains", e: "🍗", n: "KFC", a: "All branches", map: "KFC", t: "At Termini and in the shopping centres." },
    { id: "ch-venchi", c: "chains", e: "🍫", n: "Venchi", a: "All branches", map: "Venchi", t: "Italian chocolate and gelato chain. A reliable gelato stop when the famous places have long queues." },
    { id: "ch-grom", c: "chains", e: "🍦", n: "Grom", a: "All branches", map: "Grom gelato", t: "Gelato chain with natural ingredients and the same quality in every shop." },
    { id: "ch-rossopomodoro", c: "chains", e: "🍕", n: "Rossopomodoro", a: "All branches", map: "Rossopomodoro", t: "Naples-style pizza chain: thick soft crust, the opposite of the thin Roman kind. Easy with a group." }
  ]
};
