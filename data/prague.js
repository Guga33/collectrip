// One file per city. To add a city later, copy this file and change the content.
// Categories with finder: true are a quick finder only (no check marks, not counted).
// z: "out" = outside the walkable centre (needs a tram, bus or train). No z = centre.
// k: 1 = collectible (real history or impact; counts toward the collection and rank). Others only get a plain "been here" tick.
// s: 1 = must-do, 0 = nice if you have time. season: optional note shown as a tag.
(window.CITIES = window.CITIES || {}).prague = {
  id: "prague",
  name: "Prague",
  country: "Czechia",
  cc: "CZ",
  flag: "🇨🇿",
  good: {
    "quick": [
      {
        "e": "💰",
        "k": "Money",
        "v": "Czech koruna (CZK)"
      },
      {
        "e": "🗣️",
        "k": "Language",
        "v": "Czech"
      },
      {
        "e": "🚰",
        "k": "Tap water",
        "v": "Safe to drink"
      },
      {
        "e": "💁",
        "k": "Tipping",
        "v": "About 10%"
      },
      {
        "e": "🔌",
        "k": "Plugs",
        "v": "Type E, 230 V"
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
        "v": "Dobrý den",
        "p": "DOH-bree den"
      },
      {
        "k": "Thank you",
        "v": "Děkuji",
        "p": "DYEH-koo-yi"
      },
      {
        "k": "Cheers",
        "v": "Na zdraví",
        "p": "nah ZDRAH-vee"
      },
      {
        "k": "A beer, please",
        "v": "Pivo, prosím",
        "p": "PIH-voh PRO-seem"
      }
    ],
    "facts": [
      {
        "e": "🏰",
        "t": "Prague Castle is the largest ancient castle complex in the world. It is closer to a small town than a single building."
      },
      {
        "e": "🕰️",
        "t": "The Astronomical Clock has been running since 1410. It is the oldest one in the world that still works."
      },
      {
        "e": "🍺",
        "t": "Czechs drink more beer per person than any other country. A beer often costs less than a bottle of water."
      },
      {
        "e": "🌉",
        "t": "Tradition says the first stone of Charles Bridge was laid in 1357, on 9 July at 5:31. Written out, 1-3-5-7-9-7-5-3-1 reads the same both ways."
      },
      {
        "e": "⛪",
        "t": "Prague is called the City of a Hundred Spires. People who counted found more than 500."
      },
      {
        "e": "🚦",
        "t": "The narrowest street in Prague is about 50 cm wide and has its own traffic light, so two people do not get stuck in the middle."
      },
      {
        "e": "💃",
        "t": "The Dancing House is nicknamed Fred and Ginger, after the dancers Fred Astaire and Ginger Rogers."
      }
    ],
    "tips": [
      {
        "e": "💳",
        "t": "Cards work almost everywhere. If a card machine asks, choose to pay in CZK."
      },
      {
        "e": "🚫",
        "t": "Never change money on the street, and skip the exchange offices around Old Town Square."
      },
      {
        "e": "🚋",
        "t": "Trams and metro use one ticket, sold by time: 30 or 90 minutes, 24 or 72 hours. You can pay by card on the tram."
      },
      {
        "e": "🚕",
        "t": "Use Bolt or Uber instead of taxis waiting on the street."
      },
      {
        "e": "🍽️",
        "t": "Restaurants right on Old Town Square charge a lot for the view. Two streets away the prices drop."
      },
      {
        "e": "🥐",
        "t": "Trdelník, the chimney cake sold everywhere, is tasty but not an old Czech tradition. Try it once, then move on to the real pastries."
      }
    ]
  },
  categories: [
    { id: "sights", name: "Sights", icon: "🏰" },
    { id: "museums", name: "Museums", icon: "🖼️" },
    { id: "views", name: "Views & Parks", icon: "🌳" },
    { id: "eat", name: "Restaurants", icon: "🍽️" },
    { id: "street", name: "Street Food", icon: "🌭" },
    { id: "sweet", name: "Coffee & Sweets", icon: "☕" },
    { id: "drink", name: "Beer & Bars", icon: "🍺" },
    { id: "do", name: "Experiences", icon: "✨" },
    { id: "film", name: "Film locations", icon: "🎬", film: true, note: "Places from well-known films shot here, grouped by film. They are counted on their own, not in your main collection." },
    { id: "chains", name: "Chains", icon: "🍟", finder: true, note: "Quick finder for the familiar names. Tap one to see every branch on the map. These don't count toward your collection." }
  ],
  places: [
    // ---------- SIGHTS ----------
    { id: "orloj", c: "sights", k: 1, g: [50.08701, 14.42092], r: 300, s: 1, e: "🕰️", n: "Old Town Square & Astronomical Clock", a: "Old Town", t: "The heart of Prague. The clock's little show runs every hour on the hour, 9:00–23:00. Stand back a bit, the crowd in front is a pickpocket spot." },
    { id: "charles-bridge", c: "sights", k: 1, g: [50.08639, 14.41194], r: 300, s: 1, e: "🌉", n: "Charles Bridge", a: "Old Town ↔ Malá Strana", t: "Go at sunrise or late at night. Midday it's shoulder to shoulder. Touch the shiny plaque on the St. John of Nepomuk statue for luck." },
    { id: "castle", c: "sights", k: 1, g: [50.09, 14.4], r: 500, s: 1, e: "🏰", n: "Prague Castle", a: "Hradčany", t: "The largest castle complex in the world. Buy the main circuit ticket, arrive at 9:00, and give it half a day. Guard change with fanfare at 12:00." },
    { id: "st-vitus", c: "sights", k: 1, g: [50.09083, 14.40056], r: 300, s: 1, e: "⛪", n: "St. Vitus Cathedral", a: "Inside Prague Castle", t: "The Gothic giant you see from everywhere. Look for the Mucha stained-glass window on the left side." },
    { id: "golden-lane", c: "sights", k: 1, g: [50.0922, 14.4039], r: 300, s: 1, e: "🏘️", n: "Golden Lane", a: "Inside Prague Castle", t: "Tiny colourful houses built into the castle wall. Kafka wrote at No. 22. Included in the castle ticket." },
    { id: "old-town-hall-tower", c: "sights", k: 1, g: [50.0871, 14.4207], r: 300, s: 1, e: "🗼", n: "Old Town Hall Tower", a: "Old Town", t: "The best view straight down onto the square and Týn Church. There's a lift. Go near sunset." },
    { id: "tyn", c: "sights", k: 1, g: [50.0876, 14.4227], r: 300, s: 1, e: "⛪", n: "Týn Church", a: "Old Town", t: "The twin dark spires over the square. The entrance is hidden through an arcade passage between the houses." },
    { id: "josefov", c: "sights", k: 1, g: [50.08972, 14.41722], r: 300, s: 1, e: "🕍", n: "Jewish Quarter (Josefov)", a: "Old Town", t: "One ticket covers the Old Jewish Cemetery, Pinkas Synagogue and the stunning Spanish Synagogue. Closed Saturdays." },
    { id: "municipal-house", c: "sights", k: 1, g: [50.087, 14.428], r: 300, s: 1, e: "🏛️", n: "Powder Tower & Municipal House", a: "Old Town", t: "A Gothic gate next to Prague's finest Art Nouveau building. Walk in and look at the café even if you don't sit down." },
    { id: "wenceslas", c: "sights", k: 1, g: [50.08139, 14.4275], r: 300, s: 1, e: "🐎", n: "Wenceslas Square & National Museum", a: "New Town", t: "Where the Velvet Revolution happened. The museum's dome has a good view down the whole boulevard." },
    { id: "klementinum", c: "sights", k: 1, g: [50.08667, 14.41639], r: 300, s: 1, e: "📚", n: "Klementinum Library", a: "Old Town", t: "One of the most beautiful Baroque libraries anywhere. Guided tour only, and it ends with a tower view. Book a slot online." },
    { id: "strahov-library", c: "sights", k: 1, g: [50.086, 14.39], r: 300, s: 1, e: "📖", n: "Strahov Monastery Library", a: "Hradčany", t: "Two jaw-dropping library halls. Pair it with the monastery brewery next door and the viewpoint behind it." },
    { id: "lennon-wall", c: "sights", k: 1, g: [50.08624, 14.40695], r: 300, s: 1, e: "🎨", n: "Lennon Wall", a: "Malá Strana", t: "Graffiti wall that started as protest against the communist regime. Five minutes, good photo of the two of you." },
    { id: "st-nicholas", c: "sights", k: 1, g: [50.088, 14.4032], r: 300, s: 0, e: "⛪", n: "St. Nicholas Church", a: "Malá Strana", t: "The big green dome. The inside is the most over-the-top Baroque in the city." },
    { id: "nerudova", c: "sights", k: 1, g: [50.0886, 14.40206], r: 300, s: 1, e: "🚶", n: "Nerudova Street & Malá Strana", a: "Malá Strana", t: "The steep lane up to the castle. Look for the old house signs above the doors (two suns, red lion, three fiddles)." },
    { id: "dancing-house", c: "sights", k: 1, g: [50.07556, 14.41417], r: 300, s: 0, e: "💃", n: "Dancing House", a: "New Town riverside", t: "Frank Gehry's 'Fred and Ginger' building. There's a rooftop bar on top: buy a drink and you get the terrace view." },
    { id: "vysehrad", z: "out", c: "sights", s: 1, e: "🛡️", n: "Vyšehrad Fortress", a: "Vyšehrad", t: "The quieter 'second castle' on a cliff over the river. Walk the walls, see the cemetery where Dvořák and Mucha are buried." },
    { id: "national-theatre", c: "sights", k: 1, g: [50.08111, 14.41361], r: 300, s: 0, e: "🎭", n: "National Theatre", a: "New Town riverside", t: "Golden-roofed theatre on the river. Opera and ballet tickets are far cheaper than in Western Europe: a great evening out." },
    { id: "loreta", c: "sights", k: 1, g: [50.08944, 14.39194], r: 300, s: 0, e: "🔔", n: "Loreta", a: "Hradčany", t: "Pilgrimage site with a carillon that plays every hour and a treasury with a 6,000-diamond monstrance." },
    { id: "tv-tower", z: "out", c: "sights", s: 0, e: "📡", n: "Žižkov TV Tower", a: "Žižkov", t: "The strange rocket-like tower with giant babies crawling up it. Observation deck at 93 m." },

    // ---------- MUSEUMS ----------
    { id: "national-museum", c: "museums", k: 1, g: [50.07883, 14.4308], r: 300, s: 1, e: "🏛️", n: "National Museum", a: "Top of Wenceslas Square", t: "The grand building at the top of the square. Go for the marble staircase hall, the dome view and the natural history rooms. A tunnel links it to the modern building next door." },
    { id: "communism", c: "museums", k: 1, g: [50.0878, 14.4301], r: 300, s: 1, e: "🚩", n: "Museum of Communism", a: "New Town", t: "Life in Czechoslovakia from 1948 to the Velvet Revolution: shop queues, secret police, propaganda. Compact and takes about an hour. Explains a lot of what you see in the city." },
    { id: "lobkowicz", c: "museums", k: 1, g: [50.09158, 14.40491], r: 300, s: 1, e: "🎼", n: "Lobkowicz Palace", a: "Inside Prague Castle", t: "A private family collection with original Beethoven and Mozart scores and Canaletto paintings. The audio guide is narrated by the family and is the best in Prague. Café terrace with a view." },
    { id: "technical", c: "museums", k: 1, g: [50.09725, 14.42473], r: 300, s: 0, e: "🚂", n: "National Technical Museum", a: "Letná", t: "A huge hall of vintage cars, planes hanging from the ceiling, steam trains and motorbikes. Great even if you are not into engineering." },
    { id: "kampa-museum", c: "museums", k: 1, g: [50.084, 14.40849], r: 300, s: 0, e: "🐧", n: "Museum Kampa", a: "Kampa Island", t: "Modern Central European art in an old mill on the river. Outside: the line of yellow penguins and the giant babies." },
    { id: "upm", c: "museums", k: 1, g: [50.08972, 14.41639], r: 300, s: 0, e: "🏺", n: "Museum of Decorative Arts", a: "Old Town", t: "Glass, fashion, posters and furniture, with Bohemian glass as the star. From the upstairs windows you look straight down into the Old Jewish Cemetery." },
    { id: "st-agnes", c: "museums", k: 1, g: [50.0925, 14.4249], r: 300, s: 0, e: "🕊️", n: "Convent of St. Agnes", a: "Old Town", t: "Medieval Bohemian art inside the oldest Gothic building in Prague. Quiet, with a free sculpture garden." },
    { id: "illusion", c: "museums", k: 1, g: [50.08714, 14.42085], r: 300, s: 0, e: "🪄", n: "Illusion Art Museum", a: "Old Town Square", t: "Trick-art rooms made for photos of the two of you: giant chairs, upside-down scenes, hidden pictures. Light fun for a rainy hour." },
    { id: "trade-fair", c: "museums", k: 1, g: [50.1011, 14.4325], r: 300, z: "out", s: 0, e: "🖼️", n: "National Gallery: Trade Fair Palace", a: "Holešovice · 10 min by tram", t: "The biggest art museum in the country, in a 1920s functionalist building. Czech modern art plus Picasso, Klimt, Van Gogh and Monet." },
    { id: "dox", c: "museums", k: 1, g: [50.1069, 14.44685], r: 300, z: "out", s: 0, e: "🎈", n: "DOX Centre for Contemporary Art", a: "Holešovice · 15 min by tram", t: "Edgy contemporary art in a converted factory, with a wooden airship you can walk inside built on the roof." },

    // ---------- VIEWS & PARKS ----------
    { id: "letna", c: "views", k: 1, g: [50.09374, 14.41253], r: 600, s: 1, e: "🌁", n: "Letná Park viewpoint", a: "Letná", t: "The famous photo of all the bridges lined up. Walk to the Hanavský Pavilion and the giant Metronome." },
    { id: "petrin", c: "views", k: 1, g: [50.08354, 14.39505], r: 600, s: 1, e: "🗼", n: "Petřín Hill & Lookout Tower", a: "Malá Strana", t: "Prague's mini Eiffel Tower on a wooded hill. Take the funicular if it's running, otherwise it's a nice 25-minute walk up." },
    { id: "riegrovy", z: "out", c: "views", s: 1, e: "🌇", n: "Riegrovy Sady at sunset", a: "Vinohrady", t: "The grassy slope where locals watch the sun go down behind the castle. Bring a drink." },
    { id: "kampa", c: "views", k: 1, g: [50.085, 14.40833], r: 600, s: 1, e: "🏝️", n: "Kampa Island", a: "Malá Strana", t: "A calm island under Charles Bridge with the Devil's Canal, an old mill wheel and the giant crawling-baby sculptures." },
    { id: "strahov-view", c: "views", s: 1, e: "🍇", n: "Strahov vineyard viewpoint", a: "Hradčany", t: "Just behind the monastery. The whole city over a vineyard, and far fewer people than at the castle." },
    { id: "bridge-tower", c: "views", k: 1, g: [50.08611, 14.41361], r: 600, s: 0, e: "🧱", n: "Old Town Bridge Tower", a: "Old Town", t: "Climb the tower at the end of Charles Bridge for the classic shot of the bridge with the castle behind it." },
    { id: "naplavka", c: "views", s: 0, e: "🦢", n: "Náplavka riverbank", a: "New Town riverside", t: "The riverside walk with swans and bars built into the embankment wall. Farmers' market on Saturday mornings." },
    { id: "strelecky", c: "views", s: 0, e: "🌿", n: "Střelecký Island", a: "On the Vltava", t: "A small island park reached by stairs or lift from Legion Bridge. Nice bench views of the National Theatre." },
    { id: "grebovka", z: "out", c: "views", s: 0, e: "🍷", n: "Havlíčkovy Sady (Grébovka)", a: "Vinohrady", t: "A park with its own vineyard and a wooden gazebo wine bar looking over the valley." },
    { id: "wallenstein", c: "views", k: 1, g: [50.09, 14.40667], r: 600, s: 0, e: "🦚", n: "Wallenstein Garden", a: "Malá Strana", season: "Apr–Oct only", t: "Free Baroque garden with peacocks and a weird dripstone wall. Closed in winter." },

    // ---------- EAT ----------
    { id: "lokal", c: "eat", s: 1, e: "🍻", n: "Lokál Dlouhááá", a: "Old Town", t: "The best first Czech meal. Order svíčková (beef in cream sauce) or fried cheese, with tank Pilsner. Book ahead for dinner." },
    { id: "kantyna", c: "eat", s: 1, e: "🥩", n: "Kantýna", a: "New Town", t: "A butcher-shop canteen in an old bank. Pick your meat at the counter, stand at a shared table. No bookings, come early." },
    { id: "savoy", c: "eat", k: 1, g: [50.08093, 14.40722], r: 300, s: 1, e: "🥐", n: "Café Savoy", a: "Malá Strana", t: "The breakfast spot, under a beautiful 1893 ceiling. Get the French toast. Book a table, the queue is long." },
    { id: "louvre", c: "eat", k: 1, g: [50.08207, 14.41873], r: 300, s: 1, e: "🎩", n: "Café Louvre", a: "New Town", t: "A grand café from 1902 where Kafka and Einstein were regulars. Good for lunch, hot chocolate and a game of billiards." },
    { id: "kuchyn", c: "eat", s: 1, e: "🍲", n: "Kuchyň", a: "Next to Prague Castle", t: "You walk into the kitchen, lift the pot lids and point at what you want. Terrace with a view over the city." },
    { id: "u-kroka", z: "out", c: "eat", s: 1, e: "🥘", n: "U Kroka", a: "Vyšehrad", t: "A local favourite for honest Czech classics at fair prices. Pair with a Vyšehrad walk. Booking is a must." },
    { id: "mlejnice", c: "eat", s: 0, e: "🍖", n: "Mlejnice", a: "Old Town", t: "Cosy little place two minutes from the square. Ribs, goulash in bread, potato pancakes. Book ahead." },
    { id: "imperial", c: "eat", k: 1, g: [50.08982, 14.43265], r: 300, s: 0, e: "🏺", n: "Café Imperial", a: "New Town", t: "Walls and ceiling covered in 1914 ceramic mosaics. Go for breakfast or a dressed-up dinner." },
    { id: "eska", z: "out", c: "eat", s: 0, e: "🍞", n: "Eska", a: "Karlín", t: "Modern Czech cooking and a bakery in an old factory. Famous for potatoes in ash and its sourdough." },
    { id: "field", c: "eat", s: 0, e: "⭐", n: "Field", a: "Old Town", t: "The Michelin-star splurge night. Tasting menu, book weeks ahead." },
    { id: "u-medvidku", c: "eat", k: 1, g: [50.08278, 14.41833], r: 300, s: 0, e: "🐻", n: "U Medvídků", a: "Old Town", t: "A beer hall from 1466 serving Budvar and roast pork knuckle. Loud, wooden, very Czech." },
    { id: "maitrea", c: "eat", s: 0, e: "🥗", n: "Maitrea", a: "Old Town", t: "For a break from meat. Vegetarian food in a beautiful cave-like basement right behind Týn Church." },

    // ---------- STREET FOOD ----------
    { id: "klobasa", c: "street", s: 1, e: "🌭", n: "Grilled klobása from a stand", a: "Wenceslas Square", t: "The classic Prague street snack: a fat grilled sausage on a paper tray with mustard and a slice of bread. Best after a few beers." },
    { id: "parek", c: "street", s: 0, e: "🥖", n: "Párek v rohlíku (Czech hot dog)", a: "Stands & metro kiosks", t: "A sausage pushed into a hollowed-out roll so nothing drips. Costs almost nothing. Ask for mustard, ketchup or both." },
    { id: "smazak", c: "street", s: 1, e: "🧀", n: "Smažený sýr in a bun", a: "Wenceslas Square stands", t: "A slab of deep-fried cheese in a bun with tartar sauce. Czech comfort food and the best late-night bite in town." },
    { id: "nase-maso", c: "street", s: 1, e: "🍔", n: "Naše Maso", a: "Old Town", t: "Tiny butcher counter. Get the meatloaf sandwich or the dry-aged burger and eat it right there. Closed Sundays." },
    { id: "sisters", c: "street", s: 1, e: "🥪", n: "Sisters Bistro", a: "Old Town", t: "Modern take on chlebíčky, the Czech open sandwiches. A perfect cheap lunch. Right across from Naše Maso." },
    { id: "ham", c: "street", s: 0, e: "🍖", n: "Old Prague ham off the spit", a: "Old Town Square", t: "Smoky ham carved from a spit over a wood fire. Careful: it's priced per 100 g, so say how much you want before they cut, or you'll pay for a giant slab." },
    { id: "langos", c: "street", s: 0, e: "🫓", n: "Langoš", a: "Markets & Christmas stalls", t: "Fried dough rubbed with garlic, then ketchup and grated cheese on top. Messy, cheap and very good on a cold day." },
    { id: "bramborak", c: "street", s: 0, e: "🥔", n: "Bramborák (potato pancake)", a: "Markets & Christmas stalls", t: "A crispy garlic and marjoram potato pancake, eaten hot from the pan." },
    { id: "trdelnik", c: "street", s: 0, e: "🥨", n: "Try a trdelník", a: "Any Old Town stand", t: "The chimney cake sold on every corner. Honest note: it's a tourist thing, not really Czech. Still fun to share once." },
    { id: "banh-mi", c: "street", s: 0, e: "🥢", n: "Bánh mì at Banh-mi-ba", a: "Old Town", t: "Prague has a big Vietnamese community, so the bánh mì is the real thing. A fresh, fast break from heavy Czech food." },
    { id: "mr-hotdog", c: "street", s: 0, e: "🌭", n: "Mr. HotDoG", a: "Letná", t: "Proper hot dogs and sliders on buttery buns. Good stop on the way to or from the Letná viewpoint." },
    { id: "havelska-koruna", c: "street", s: 0, e: "🥟", n: "Havelská Koruna", a: "Old Town", t: "An old-school self-service canteen with rock-bottom prices. Try the fruit dumplings. Cash is easiest." },
    { id: "svarak", c: "street", s: 0, e: "🍷", n: "Svařák (hot mulled wine)", a: "Any market stall", season: "Winter", t: "A cup of hot spiced wine to carry around the Christmas markets. Also try medovina, hot honey wine." },

    // ---------- COFFEE & SWEETS ----------
    { id: "skala", c: "sweet", s: 1, e: "🍰", n: "Cukrář Skála", a: "Old Town / New Town", t: "The best pastry shop in town. Order a větrník (caramel cream puff) and watch the chefs work behind glass." },
    { id: "mysak", c: "sweet", k: 1, g: [50.08133, 14.42425], r: 300, s: 1, e: "🍨", n: "Cukrárna Myšák", a: "New Town", t: "A patisserie from 1911. The house caramel sundae and the laskonka are the classics." },
    { id: "svetozor", c: "sweet", s: 0, e: "🍦", n: "Ovocný Světozor", a: "New Town", t: "Where locals queue for ice cream, cake slices and chlebíčky. Cheap and nostalgic, in the Světozor passage." },
    { id: "slavia", c: "sweet", k: 1, g: [50.08167, 14.41333], r: 300, s: 1, e: "🪟", n: "Café Slavia", a: "New Town riverside", t: "Get a window table for the view of the river and the castle. Order the hot chocolate or a slice of cake." },
    { id: "orient", c: "sweet", k: 1, g: [50.08705, 14.42527], r: 300, s: 0, e: "🔷", n: "Grand Café Orient", a: "Old Town", t: "The only Cubist café in the world, upstairs in the House of the Black Madonna. Even the coat hooks are Cubist." },
    { id: "ema", c: "sweet", s: 0, e: "☕", n: "EMA Espresso Bar", a: "New Town", t: "The city's benchmark specialty coffee. Get a buchta (sweet bun) if they have any left." },
    { id: "artic", c: "sweet", s: 0, e: "🥖", n: "Artic Bakehouse", a: "New Town / Malá Strana", t: "Outstanding croissants and cinnamon rolls. Grab and go for a morning walk." },

    // ---------- BEER & BARS ----------
    { id: "tygr", c: "drink", k: 1, g: [50.08579, 14.41791], r: 300, s: 1, e: "🐯", n: "U Zlatého Tygra", a: "Old Town", t: "The most legendary pub in Prague. Havel took Bill Clinton here. Opens at 15:00, be at the door. Cash only." },
    { id: "u-fleku", c: "drink", k: 1, g: [50.0788, 14.4172], r: 300, s: 1, e: "🍺", n: "U Fleků", a: "New Town", t: "Brewing since 1499, and they make just one beer: a dark lager. Touristy and worth it. Politely refuse the shots tray, it's not free." },
    { id: "strahov-brewery", c: "drink", k: 1, g: [50.086, 14.39], r: 300, s: 1, e: "⛪", n: "Strahov Monastery Brewery", a: "Hradčany", t: "The monks' St. Norbert beer, right after the castle. Try the amber or the seasonal special." },
    { id: "dva-kohouti", z: "out", c: "drink", s: 0, e: "🐓", n: "Dva Kohouti", a: "Karlín", t: "A taproom in a courtyard where the cool locals drink. Fresh lager brewed on the spot." },
    { id: "vinohradsky", z: "out", c: "drink", s: 0, e: "🏭", n: "Vinohradský Pivovar", a: "Vinohrady", t: "A neighbourhood brewery with good food. A real local evening away from the centre." },
    { id: "hemingway", c: "drink", s: 1, e: "🍸", n: "Hemingway Bar", a: "Old Town", t: "Among the best cocktail bars in Europe. Reserve a table online, they turn walk-ins away." },
    { id: "anonymous", c: "drink", s: 0, e: "🎭", n: "Anonymous Bar", a: "Old Town", t: "A hidden V for Vendetta themed bar with theatrical cocktails. Ask for the secret menu." },
    { id: "black-angels", c: "drink", s: 0, e: "🕯️", n: "Black Angel's Bar", a: "Old Town Square", t: "A 1930s-style cocktail bar in a Gothic cellar under the square. Reserve ahead." },
    { id: "letna-beer-garden", c: "drink", s: 0, e: "🌳", n: "Letná Beer Garden", a: "Letná", season: "Warm months", t: "Cheap beer in plastic cups under chestnut trees with the whole city below. Mostly shut in winter." },

    // ---------- EXPERIENCES ----------
    { id: "xmas-markets", c: "do", s: 1, e: "🎄", n: "Christmas markets", a: "Old Town Square & Wenceslas Sq.", season: "Late Nov – early Jan", t: "Giant tree, wooden stalls, mulled wine (svařák) and grilled sausages. The tree lights up each evening with music." },
    { id: "river-cruise", c: "do", s: 1, e: "⛵", n: "Vltava river cruise", a: "Docks near Čech Bridge", t: "One hour on the water under Charles Bridge. Pick a small boat rather than the big dinner ships." },
    { id: "tram-22", c: "do", s: 1, e: "🚋", n: "Ride tram 22", a: "Národní třída → Pohořelec", t: "The most scenic tram line, climbing past the castle. Ride it up to Pohořelec and walk downhill through everything." },
    { id: "kafka-head", c: "do", k: 1, g: [50.08166, 14.42082], r: 300, s: 1, e: "🗿", n: "Rotating Kafka Head", a: "New Town (Quadrio)", t: "An 11-metre mirrored head made of 42 spinning layers. It moves on the hour for about 15 minutes." },
    { id: "idiom", c: "do", s: 0, e: "📚", n: "Infinite book tower (Idiom)", a: "Municipal Library, Old Town", t: "A tower of 8,000 books with mirrors inside so it looks bottomless. Free, in the library lobby. Expect a short queue." },
    { id: "lucerna", c: "do", k: 1, g: [50.08113, 14.42604], r: 300, s: 0, e: "🐴", n: "Upside-down horse, Lucerna Passage", a: "New Town", t: "St. Wenceslas riding a dead upside-down horse, hanging from the ceiling of a 1900s arcade. Two minutes off Wenceslas Square." },
    { id: "narrowest", c: "do", s: 0, e: "🚦", n: "Narrowest street in Prague", a: "Malá Strana", t: "A 50 cm wide alley with its own traffic light so people don't get stuck in the middle." },
    { id: "beer-spa", c: "do", s: 0, e: "🛁", n: "Beer spa for two", a: "Several in the centre", t: "Soak in a wooden tub of warm hops with your own unlimited beer tap. Silly, relaxing, good couple thing. Book ahead." },
    { id: "concert", c: "do", s: 0, e: "🎻", n: "Classical concert", a: "Rudolfinum or Municipal House", t: "Prague is Mozart and Dvořák's city. A one-hour evening concert in one of the big halls is easy to book." },
    { id: "mucha", c: "museums", k: 1, g: [50.08418, 14.42772], r: 300, s: 0, e: "🖼️", n: "Mucha Museum", a: "New Town", t: "Alfons Mucha's Art Nouveau posters. Small, takes about 45 minutes." },
    { id: "kafka-museum", c: "museums", k: 1, g: [50.088, 14.41], r: 300, s: 0, e: "🖋️", n: "Kafka Museum & Piss statues", a: "Malá Strana", t: "A moody museum, and in the courtyard two bronze men peeing into a pond shaped like Czechia." },
    { id: "havelske", c: "do", k: 1, g: [50.08477, 14.42099], r: 300, s: 0, e: "🧺", n: "Havel's Market", a: "Old Town", t: "An open-air market running since 1232. Fruit, wooden toys, souvenirs. Good for small gifts." },
    { id: "kutna-hora", z: "out", c: "do", s: 1, e: "💀", n: "Day trip: Kutná Hora", a: "1 hour by train", t: "The Bone Church decorated with 40,000 human skeletons, plus a huge Gothic cathedral. An easy half-day trip." },
    { id: "karlstejn", z: "out", c: "do", s: 0, e: "🏞️", n: "Day trip: Karlštejn Castle", a: "40 minutes by train", t: "A fairy-tale castle on a hill above a village. Check winter opening days before going." },
    { id: "troja", c: "sights", k: 1, g: [50.11643, 14.41287], r: 300, z: "out", s: 0, e: "🏛️", n: "Troja Château", a: "Troja · 25 min by bus", t: "A Baroque summer palace with a grand garden staircase, next to the zoo and the botanical garden. Easy to combine all three in one day." },
    { id: "krumlov", c: "do", k: 1, g: [48.81111, 14.31528], r: 3000, z: "out", s: 1, e: "🏘️", n: "Day trip: Český Krumlov", a: "2.5 hours by bus", t: "A fairy-tale town wrapped in a river bend, with a castle on the rock above. A long day, but the most beautiful trip from Prague. Book the bus ahead." },
    { id: "karlovy-vary", c: "do", k: 1, g: [50.23056, 12.8725], r: 3000, z: "out", s: 0, e: "♨️", n: "Day trip: Karlovy Vary", a: "2 hours by bus", t: "The famous spa town. Walk the colonnades, sip the hot spring water from a porcelain cup and try the warm spa wafers." },
    { id: "terezin", c: "do", k: 1, g: [50.51333, 14.16694], r: 3000, z: "out", s: 0, e: "🕯️", n: "Day trip: Terezín", a: "1 hour by bus", t: "A fortress town that became a WWII ghetto and camp. A heavy but important visit. Allow half a day." },
    { id: "konopiste", c: "do", k: 1, g: [49.77944, 14.65667], r: 3000, z: "out", s: 0, e: "🦌", n: "Day trip: Konopiště Castle", a: "45 minutes by train", t: "The hunting château of Archduke Franz Ferdinand, full of his collections, with a big park and a bear in the moat." },
    { id: "pilsen", c: "drink", k: 1, g: [49.74667, 13.38722], r: 3000, z: "out", s: 0, e: "🍻", n: "Day trip: Pilsner Urquell Brewery", a: "Plzeň · 1 hour by train", t: "Where pilsner was invented in 1842. The tour ends in the cellars with unfiltered beer poured straight from an oak barrel." },
    { id: "bohemian-switzerland", c: "views", k: 1, g: [50.88377, 14.28152], r: 8000, z: "out", s: 0, e: "⛰️", n: "Day trip: Bohemian Switzerland", a: "2 hours by train", t: "A national park of sandstone towers and gorges. The hike to Pravčická brána, the biggest natural rock arch in Europe, is the highlight." },
    { id: "pruhonice", c: "views", k: 1, g: [50.00044, 14.55756], r: 600, z: "out", s: 0, e: "🌸", n: "Průhonice Park", a: "30 minutes by bus", t: "A huge landscaped park around a château, with ponds and winding paths. A quiet half-day away from the crowds." },
    { id: "divoka-sarka", c: "views", z: "out", s: 0, e: "🥾", n: "Divoká Šárka", a: "30 minutes by tram", t: "A wild rocky valley at the edge of the city. An easy nature walk without leaving Prague." },
    { id: "zoo", c: "do", z: "out", s: 0, e: "🦒", n: "Prague Zoo", a: "Troja · 25 min by bus", t: "Regularly ranked among the best zoos in the world, built on a hillside over the river. Takes most of a day." },

    // ---------- CHAINS (finder only, not collectible) ----------
    // ---------- FILM LOCATIONS ----------
    { id: "film-mi-bridge", c: "film", g: [50.08639, 14.41194], r: 300, film: "Mission: Impossible (1996)", e: "🌉", n: "Charles Bridge and the Kampa steps", a: "Old Town ↔ Malá Strana", t: "The night scene where the mission falls apart and Jim Phelps drops off the bridge into the Vltava." },
    { id: "film-mi-liechtenstein", c: "film", g: [50.08548, 14.40908], r: 300, film: "Mission: Impossible (1996)", e: "🏛️", n: "Liechtenstein Palace on Kampa", a: "Malá Strana", t: "The outside of the “American embassy”, seen from the river before the team goes in." },
    { id: "film-mi-museum", c: "film", g: [50.07883, 14.4308], r: 300, film: "Mission: Impossible (1996)", e: "🏛️", n: "National Museum staircase", a: "Wenceslas Square", t: "The embassy party. The grand staircase and hall are the museum's own." },
    { id: "film-mi-square", c: "film", g: [50.0875, 14.4214], r: 300, film: "Mission: Impossible (1996)", e: "⛪", n: "Old Town Square", a: "Old Town", t: "Ethan Hunt walks out here alone after the mission goes wrong. The exploding aquarium restaurant was set on the square." },
    { id: "film-am-estates", c: "film", g: [50.08611, 14.42389], r: 300, film: "Amadeus (1984)", e: "🎭", n: "Estates Theatre", a: "Old Town", t: "The opera scenes. Mozart really did conduct the first night of Don Giovanni in this theatre in 1787." },
    { id: "film-am-archbishop", c: "film", g: [50.09029, 14.39744], r: 300, film: "Amadeus (1984)", e: "🏰", n: "Archbishop's Palace", a: "Hradčany", t: "Stood in for the Emperor's court in Vienna. It faces the castle gate on Hradčany Square." },
    { id: "film-am-maltese", c: "film", g: [50.08592, 14.40531], r: 300, film: "Amadeus (1984)", e: "🏘️", n: "Maltese Square", a: "Malá Strana", t: "The quiet squares and lanes of Malá Strana played 18th-century Vienna in the street scenes." },
    { id: "film-cr-danube", c: "film", g: [50.09445, 14.44357], r: 300, film: "Casino Royale (2006)", e: "🏢", n: "Danube House", a: "Karlín", t: "The black-and-white opening, where Bond earns his 00 status in a glass office building." },
    { id: "film-cr-museum", c: "film", g: [50.07883, 14.4308], r: 300, film: "Casino Royale (2006)", e: "🏛️", n: "National Museum", a: "Wenceslas Square", t: "Its interior played a grand hotel in Venice near the end of the film." },
    { id: "film-cr-pupp", c: "film", g: [50.21944, 12.87889], r: 300, film: "Casino Royale (2006)", e: "🏨", n: "Grandhotel Pupp", a: "Karlovy Vary (day trip)", t: "The Hotel Splendide in “Montenegro”, where Bond and Vesper stay." },
    { id: "film-cr-kaiserbad", c: "film", g: [50.21889, 12.88152], r: 300, film: "Casino Royale (2006)", e: "🎰", n: "Kaiserbad Spa", a: "Karlovy Vary (day trip)", t: "The outside of the Casino Royale itself. It is a former imperial spa, a short walk from the Pupp." },
    { id: "film-sm-bridge", c: "film", g: [50.08639, 14.41194], r: 300, film: "Spider-Man: Far From Home (2019)", e: "🌉", n: "Charles Bridge", a: "Old Town ↔ Malá Strana", t: "Peter and MJ's night walk across the bridge, where she tells him she has worked out who he is." },
    { id: "film-sm-carlo", c: "film", g: [50.08626, 14.43385], r: 300, film: "Spider-Man: Far From Home (2019)", e: "🏨", n: "Carlo IV hotel", a: "New Town", t: "The class's hotel in Prague. The lobby is a former 19th-century bank hall." },
    { id: "film-sm-vinohrady", c: "film", g: [50.07639, 14.43722], r: 300, film: "Spider-Man: Far From Home (2019)", e: "🎭", n: "Vinohrady Theatre", a: "Vinohrady", t: "The opera house where the class is sent to keep them safe during the carnival." },
    { id: "ch-starbucks", c: "chains", e: "☕", n: "Starbucks", a: "All branches", map: "Starbucks", t: "The one with the best view is at Prague Castle, right by the main gate." },
    { id: "ch-mcdonalds", c: "chains", e: "🍟", n: "McDonald's", a: "All branches", map: "McDonald's", t: "Several in the centre, including Wenceslas Square and Můstek. Some stay open very late." },
    { id: "ch-kfc", c: "chains", e: "🍗", n: "KFC", a: "All branches", map: "KFC", t: "Common around Wenceslas Square and in every shopping centre." },
    { id: "ch-burger-king", c: "chains", e: "🍔", n: "Burger King", a: "All branches", map: "Burger King", t: "In the centre and at the main train station." },
    { id: "ch-bageterie", c: "chains", e: "🥖", n: "Bageterie Boulevard", a: "All branches", map: "Bageterie Boulevard", t: "The Czech answer to Subway, and better: warm baguettes with good fillings. Worth trying once." },
    { id: "ch-costa", c: "chains", e: "☕", n: "Costa Coffee", a: "All branches", map: "Costa Coffee", t: "Usually quieter than Starbucks and has plenty of seating." },
    { id: "ch-paul", c: "chains", e: "🥐", n: "Paul bakery", a: "All branches", map: "Paul bakery", t: "French bakery chain. Reliable croissants and sandwiches for a quick breakfast." },
    { id: "ch-subway", c: "chains", e: "🥪", n: "Subway", a: "All branches", map: "Subway", t: "Easy and predictable when you just want a sandwich." }
  ]
};
