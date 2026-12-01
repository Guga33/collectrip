// One file per city. To add a city later, copy this file and change the content.
// Categories with finder: true are a quick finder only (no check marks, not counted).
// s: 1 = must-do, 0 = nice if you have time. season: optional note shown as a tag.
window.CITY = {
  id: "prague",
  name: "Prague",
  country: "Czechia",
  flag: "🇨🇿",
  categories: [
    { id: "sights", name: "Sights", icon: "🏰" },
    { id: "views", name: "Views & Parks", icon: "🌳" },
    { id: "eat", name: "Restaurants", icon: "🍽️" },
    { id: "street", name: "Street Food", icon: "🌭" },
    { id: "sweet", name: "Coffee & Sweets", icon: "☕" },
    { id: "drink", name: "Beer & Bars", icon: "🍺" },
    { id: "do", name: "Experiences", icon: "✨" },
    { id: "chains", name: "Chains", icon: "🍟", finder: true, note: "Quick finder for the familiar names. Tap one to see every branch on the map. These don't count toward your collection." }
  ],
  places: [
    // ---------- SIGHTS ----------
    { id: "orloj", c: "sights", s: 1, e: "🕰️", n: "Old Town Square & Astronomical Clock", a: "Old Town", t: "The heart of Prague. The clock's little show runs every hour on the hour, 9:00–23:00. Stand back a bit, the crowd in front is a pickpocket spot." },
    { id: "charles-bridge", c: "sights", s: 1, e: "🌉", n: "Charles Bridge", a: "Old Town ↔ Malá Strana", t: "Go at sunrise or late at night. Midday it's shoulder to shoulder. Touch the shiny plaque on the St. John of Nepomuk statue for luck." },
    { id: "castle", c: "sights", s: 1, e: "🏰", n: "Prague Castle", a: "Hradčany", t: "The largest castle complex in the world. Buy the main circuit ticket, arrive at 9:00, and give it half a day. Guard change with fanfare at 12:00." },
    { id: "st-vitus", c: "sights", s: 1, e: "⛪", n: "St. Vitus Cathedral", a: "Inside Prague Castle", t: "The Gothic giant you see from everywhere. Look for the Mucha stained-glass window on the left side." },
    { id: "golden-lane", c: "sights", s: 1, e: "🏘️", n: "Golden Lane", a: "Inside Prague Castle", t: "Tiny colourful houses built into the castle wall. Kafka wrote at No. 22. Included in the castle ticket." },
    { id: "old-town-hall-tower", c: "sights", s: 1, e: "🗼", n: "Old Town Hall Tower", a: "Old Town", t: "The best view straight down onto the square and Týn Church. There's a lift. Go near sunset." },
    { id: "tyn", c: "sights", s: 1, e: "⛪", n: "Týn Church", a: "Old Town", t: "The twin dark spires over the square. The entrance is hidden through an arcade passage between the houses." },
    { id: "josefov", c: "sights", s: 1, e: "🕍", n: "Jewish Quarter (Josefov)", a: "Old Town", t: "One ticket covers the Old Jewish Cemetery, Pinkas Synagogue and the stunning Spanish Synagogue. Closed Saturdays." },
    { id: "municipal-house", c: "sights", s: 1, e: "🏛️", n: "Powder Tower & Municipal House", a: "Old Town", t: "A Gothic gate next to Prague's finest Art Nouveau building. Walk in and look at the café even if you don't sit down." },
    { id: "wenceslas", c: "sights", s: 1, e: "🐎", n: "Wenceslas Square & National Museum", a: "New Town", t: "Where the Velvet Revolution happened. The museum's dome has a good view down the whole boulevard." },
    { id: "klementinum", c: "sights", s: 1, e: "📚", n: "Klementinum Library", a: "Old Town", t: "One of the most beautiful Baroque libraries anywhere. Guided tour only, and it ends with a tower view. Book a slot online." },
    { id: "strahov-library", c: "sights", s: 1, e: "📖", n: "Strahov Monastery Library", a: "Hradčany", t: "Two jaw-dropping library halls. Pair it with the monastery brewery next door and the viewpoint behind it." },
    { id: "lennon-wall", c: "sights", s: 1, e: "🎨", n: "Lennon Wall", a: "Malá Strana", t: "Graffiti wall that started as protest against the communist regime. Five minutes, good photo of the two of you." },
    { id: "st-nicholas", c: "sights", s: 0, e: "⛪", n: "St. Nicholas Church", a: "Malá Strana", t: "The big green dome. The inside is the most over-the-top Baroque in the city." },
    { id: "nerudova", c: "sights", s: 1, e: "🚶", n: "Nerudova Street & Malá Strana", a: "Malá Strana", t: "The steep lane up to the castle. Look for the old house signs above the doors (two suns, red lion, three fiddles)." },
    { id: "dancing-house", c: "sights", s: 0, e: "💃", n: "Dancing House", a: "New Town riverside", t: "Frank Gehry's 'Fred and Ginger' building. There's a rooftop bar on top: buy a drink and you get the terrace view." },
    { id: "vysehrad", c: "sights", s: 1, e: "🛡️", n: "Vyšehrad Fortress", a: "Vyšehrad", t: "The quieter 'second castle' on a cliff over the river. Walk the walls, see the cemetery where Dvořák and Mucha are buried." },
    { id: "national-theatre", c: "sights", s: 0, e: "🎭", n: "National Theatre", a: "New Town riverside", t: "Golden-roofed theatre on the river. Opera and ballet tickets are far cheaper than in Western Europe: a great evening out." },
    { id: "loreta", c: "sights", s: 0, e: "🔔", n: "Loreta", a: "Hradčany", t: "Pilgrimage site with a carillon that plays every hour and a treasury with a 6,000-diamond monstrance." },
    { id: "tv-tower", c: "sights", s: 0, e: "📡", n: "Žižkov TV Tower", a: "Žižkov", t: "The strange rocket-like tower with giant babies crawling up it. Observation deck at 93 m." },

    // ---------- VIEWS & PARKS ----------
    { id: "letna", c: "views", s: 1, e: "🌁", n: "Letná Park viewpoint", a: "Letná", t: "The famous photo of all the bridges lined up. Walk to the Hanavský Pavilion and the giant Metronome." },
    { id: "petrin", c: "views", s: 1, e: "🗼", n: "Petřín Hill & Lookout Tower", a: "Malá Strana", t: "Prague's mini Eiffel Tower on a wooded hill. Take the funicular if it's running, otherwise it's a nice 25-minute walk up." },
    { id: "riegrovy", c: "views", s: 1, e: "🌇", n: "Riegrovy Sady at sunset", a: "Vinohrady", t: "The grassy slope where locals watch the sun go down behind the castle. Bring a drink." },
    { id: "kampa", c: "views", s: 1, e: "🏝️", n: "Kampa Island", a: "Malá Strana", t: "A calm island under Charles Bridge with the Devil's Canal, an old mill wheel and the giant crawling-baby sculptures." },
    { id: "strahov-view", c: "views", s: 1, e: "🍇", n: "Strahov vineyard viewpoint", a: "Hradčany", t: "Just behind the monastery. The whole city over a vineyard, and far fewer people than at the castle." },
    { id: "bridge-tower", c: "views", s: 0, e: "🧱", n: "Old Town Bridge Tower", a: "Old Town", t: "Climb the tower at the end of Charles Bridge for the classic shot of the bridge with the castle behind it." },
    { id: "naplavka", c: "views", s: 0, e: "🦢", n: "Náplavka riverbank", a: "New Town riverside", t: "The riverside walk with swans and bars built into the embankment wall. Farmers' market on Saturday mornings." },
    { id: "strelecky", c: "views", s: 0, e: "🌿", n: "Střelecký Island", a: "On the Vltava", t: "A small island park reached by stairs or lift from Legion Bridge. Nice bench views of the National Theatre." },
    { id: "grebovka", c: "views", s: 0, e: "🍷", n: "Havlíčkovy Sady (Grébovka)", a: "Vinohrady", t: "A park with its own vineyard and a wooden gazebo wine bar looking over the valley." },
    { id: "wallenstein", c: "views", s: 0, e: "🦚", n: "Wallenstein Garden", a: "Malá Strana", season: "Apr–Oct only", t: "Free Baroque garden with peacocks and a weird dripstone wall. Closed in winter." },

    // ---------- EAT ----------
    { id: "lokal", c: "eat", s: 1, e: "🍻", n: "Lokál Dlouhááá", a: "Old Town", t: "The best first Czech meal. Order svíčková (beef in cream sauce) or fried cheese, with tank Pilsner. Book ahead for dinner." },
    { id: "kantyna", c: "eat", s: 1, e: "🥩", n: "Kantýna", a: "New Town", t: "A butcher-shop canteen in an old bank. Pick your meat at the counter, stand at a shared table. No bookings, come early." },
    { id: "savoy", c: "eat", s: 1, e: "🥐", n: "Café Savoy", a: "Malá Strana", t: "The breakfast spot, under a beautiful 1893 ceiling. Get the French toast. Book a table, the queue is long." },
    { id: "louvre", c: "eat", s: 1, e: "🎩", n: "Café Louvre", a: "New Town", t: "A grand café from 1902 where Kafka and Einstein were regulars. Good for lunch, hot chocolate and a game of billiards." },
    { id: "kuchyn", c: "eat", s: 1, e: "🍲", n: "Kuchyň", a: "Next to Prague Castle", t: "You walk into the kitchen, lift the pot lids and point at what you want. Terrace with a view over the city." },
    { id: "u-kroka", c: "eat", s: 1, e: "🥘", n: "U Kroka", a: "Vyšehrad", t: "A local favourite for honest Czech classics at fair prices. Pair with a Vyšehrad walk. Booking is a must." },
    { id: "mlejnice", c: "eat", s: 0, e: "🍖", n: "Mlejnice", a: "Old Town", t: "Cosy little place two minutes from the square. Ribs, goulash in bread, potato pancakes. Book ahead." },
    { id: "imperial", c: "eat", s: 0, e: "🏺", n: "Café Imperial", a: "New Town", t: "Walls and ceiling covered in 1914 ceramic mosaics. Go for breakfast or a dressed-up dinner." },
    { id: "eska", c: "eat", s: 0, e: "🍞", n: "Eska", a: "Karlín", t: "Modern Czech cooking and a bakery in an old factory. Famous for potatoes in ash and its sourdough." },
    { id: "field", c: "eat", s: 0, e: "⭐", n: "Field", a: "Old Town", t: "The Michelin-star splurge night. Tasting menu, book weeks ahead." },
    { id: "u-medvidku", c: "eat", s: 0, e: "🐻", n: "U Medvídků", a: "Old Town", t: "A beer hall from 1466 serving Budvar and roast pork knuckle. Loud, wooden, very Czech." },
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
    { id: "mysak", c: "sweet", s: 1, e: "🍨", n: "Cukrárna Myšák", a: "New Town", t: "A patisserie from 1911. The house caramel sundae and the laskonka are the classics." },
    { id: "svetozor", c: "sweet", s: 0, e: "🍦", n: "Ovocný Světozor", a: "New Town", t: "Where locals queue for ice cream, cake slices and chlebíčky. Cheap and nostalgic, in the Světozor passage." },
    { id: "slavia", c: "sweet", s: 1, e: "🪟", n: "Café Slavia", a: "New Town riverside", t: "Get a window table for the view of the river and the castle. Order the hot chocolate or a slice of cake." },
    { id: "orient", c: "sweet", s: 0, e: "🔷", n: "Grand Café Orient", a: "Old Town", t: "The only Cubist café in the world, upstairs in the House of the Black Madonna. Even the coat hooks are Cubist." },
    { id: "ema", c: "sweet", s: 0, e: "☕", n: "EMA Espresso Bar", a: "New Town", t: "The city's benchmark specialty coffee. Get a buchta (sweet bun) if they have any left." },
    { id: "artic", c: "sweet", s: 0, e: "🥖", n: "Artic Bakehouse", a: "New Town / Malá Strana", t: "Outstanding croissants and cinnamon rolls. Grab and go for a morning walk." },

    // ---------- BEER & BARS ----------
    { id: "tygr", c: "drink", s: 1, e: "🐯", n: "U Zlatého Tygra", a: "Old Town", t: "The most legendary pub in Prague. Havel took Bill Clinton here. Opens at 15:00, be at the door. Cash only." },
    { id: "u-fleku", c: "drink", s: 1, e: "🍺", n: "U Fleků", a: "New Town", t: "Brewing since 1499, and they make just one beer: a dark lager. Touristy and worth it. Politely refuse the shots tray, it's not free." },
    { id: "strahov-brewery", c: "drink", s: 1, e: "⛪", n: "Strahov Monastery Brewery", a: "Hradčany", t: "The monks' St. Norbert beer, right after the castle. Try the amber or the seasonal special." },
    { id: "dva-kohouti", c: "drink", s: 0, e: "🐓", n: "Dva Kohouti", a: "Karlín", t: "A taproom in a courtyard where the cool locals drink. Fresh lager brewed on the spot." },
    { id: "vinohradsky", c: "drink", s: 0, e: "🏭", n: "Vinohradský Pivovar", a: "Vinohrady", t: "A neighbourhood brewery with good food. A real local evening away from the centre." },
    { id: "hemingway", c: "drink", s: 1, e: "🍸", n: "Hemingway Bar", a: "Old Town", t: "Among the best cocktail bars in Europe. Reserve a table online, they turn walk-ins away." },
    { id: "anonymous", c: "drink", s: 0, e: "🎭", n: "Anonymous Bar", a: "Old Town", t: "A hidden V for Vendetta themed bar with theatrical cocktails. Ask for the secret menu." },
    { id: "black-angels", c: "drink", s: 0, e: "🕯️", n: "Black Angel's Bar", a: "Old Town Square", t: "A 1930s-style cocktail bar in a Gothic cellar under the square. Reserve ahead." },
    { id: "letna-beer-garden", c: "drink", s: 0, e: "🌳", n: "Letná Beer Garden", a: "Letná", season: "Warm months", t: "Cheap beer in plastic cups under chestnut trees with the whole city below. Mostly shut in winter." },

    // ---------- EXPERIENCES ----------
    { id: "xmas-markets", c: "do", s: 1, e: "🎄", n: "Christmas markets", a: "Old Town Square & Wenceslas Sq.", season: "Late Nov – early Jan", t: "Giant tree, wooden stalls, mulled wine (svařák) and grilled sausages. The tree lights up each evening with music." },
    { id: "river-cruise", c: "do", s: 1, e: "⛵", n: "Vltava river cruise", a: "Docks near Čech Bridge", t: "One hour on the water under Charles Bridge. Pick a small boat rather than the big dinner ships." },
    { id: "tram-22", c: "do", s: 1, e: "🚋", n: "Ride tram 22", a: "Národní třída → Pohořelec", t: "The most scenic tram line, climbing past the castle. Ride it up to Pohořelec and walk downhill through everything." },
    { id: "kafka-head", c: "do", s: 1, e: "🗿", n: "Rotating Kafka Head", a: "New Town (Quadrio)", t: "An 11-metre mirrored head made of 42 spinning layers. It moves on the hour for about 15 minutes." },
    { id: "idiom", c: "do", s: 0, e: "📚", n: "Infinite book tower (Idiom)", a: "Municipal Library, Old Town", t: "A tower of 8,000 books with mirrors inside so it looks bottomless. Free, in the library lobby. Expect a short queue." },
    { id: "lucerna", c: "do", s: 0, e: "🐴", n: "Upside-down horse, Lucerna Passage", a: "New Town", t: "St. Wenceslas riding a dead upside-down horse, hanging from the ceiling of a 1900s arcade. Two minutes off Wenceslas Square." },
    { id: "narrowest", c: "do", s: 0, e: "🚦", n: "Narrowest street in Prague", a: "Malá Strana", t: "A 50 cm wide alley with its own traffic light so people don't get stuck in the middle." },
    { id: "beer-spa", c: "do", s: 0, e: "🛁", n: "Beer spa for two", a: "Several in the centre", t: "Soak in a wooden tub of warm hops with your own unlimited beer tap. Silly, relaxing, good couple thing. Book ahead." },
    { id: "concert", c: "do", s: 0, e: "🎻", n: "Classical concert", a: "Rudolfinum or Municipal House", t: "Prague is Mozart and Dvořák's city. A one-hour evening concert in one of the big halls is easy to book." },
    { id: "mucha", c: "do", s: 0, e: "🖼️", n: "Mucha Museum", a: "New Town", t: "Alfons Mucha's Art Nouveau posters. Small, takes about 45 minutes." },
    { id: "kafka-museum", c: "do", s: 0, e: "🖋️", n: "Kafka Museum & Piss statues", a: "Malá Strana", t: "A moody museum, and in the courtyard two bronze men peeing into a pond shaped like Czechia." },
    { id: "havelske", c: "do", s: 0, e: "🧺", n: "Havel's Market", a: "Old Town", t: "An open-air market running since 1232. Fruit, wooden toys, souvenirs. Good for small gifts." },
    { id: "kutna-hora", c: "do", s: 1, e: "💀", n: "Day trip: Kutná Hora", a: "1 hour by train", t: "The Bone Church decorated with 40,000 human skeletons, plus a huge Gothic cathedral. An easy half-day trip." },
    { id: "karlstejn", c: "do", s: 0, e: "🏞️", n: "Day trip: Karlštejn Castle", a: "40 minutes by train", t: "A fairy-tale castle on a hill above a village. Check winter opening days before going." },

    // ---------- CHAINS (finder only, not collectible) ----------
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
