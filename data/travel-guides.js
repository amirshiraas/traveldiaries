/* ==========================================================================
   TRAVEL JOURNAL — guides and stories shown on journal.html / article.html
   Add an article by copying an object below. Fields:
     id (used in article.html?id=...), title, excerpt, category, date (YYYY-MM-DD),
     readMinutes, image (path without -lg/-md suffix), body: array of blocks
       { h: "Heading" } | { p: "Paragraph" } | { list: ["...", "..."] } | { tip: "..." }
     related: { packages: [ids], destinations: [ids] }
   Only publish factual, verified information. No invented reviews or travellers.
   ========================================================================== */
window.TD = window.TD || {};

TD.articles = [
  {
    id: "best-time-to-visit-sri-lanka",
    title: "When to Visit Sri Lanka: A Coast-by-Coast Guide",
    excerpt: "Two monsoons, two beach seasons. Here's how to pick the right coast for your travel month.",
    category: "Sri Lanka Guides",
    date: "2026-12-01",
    readMinutes: 4,
    image: "assets/images/beaches/mirissa-palm-beach",
    body: [
      { p: "Sri Lanka is a year-round destination because its weather is shaped by two monsoons that affect different parts of the island at different times. The trick is simply to follow the sun." },
      { h: "December to April: the south and west" },
      { p: "This is peak season for the west and south coasts — Colombo, Bentota, Hikkaduwa, Galle, Unawatuna and Mirissa. Seas are calmer, skies are clearer, and it is the main season for whale watching off Mirissa." },
      { h: "May to September: the east coast" },
      { p: "While the south-west monsoon brings rain to the west, the east coast enjoys its dry season. Trincomalee, Nilaveli, Pasikudah and the surf town of Arugam Bay are at their best, and the Cultural Triangle is generally dry too." },
      { h: "The hill country" },
      { p: "Kandy, Nuwara Eliya and Ella are pleasant year-round, with cool evenings. The clearest mountain views tend to come in the first months of the year." },
      { tip: "Travelling across seasons? A well-planned route can combine the Cultural Triangle, the hills and whichever coast is in season. Our team can suggest the best combination for your dates." }
    ],
    related: { packages: ["ceylon-chronicles", "sri-lanka-serendib-escape"], destinations: ["mirissa", "trincomalee", "arugam-bay"] }
  },
  {
    id: "kandy-to-ella-train",
    title: "The Kandy to Ella Train: Sri Lanka's Most Scenic Journey",
    excerpt: "Tea estates, waterfalls, tunnels and the Nine Arch Bridge — why the hill-country rail ride belongs on every itinerary.",
    category: "Sri Lanka Guides",
    date: "2026-11-20",
    readMinutes: 4,
    image: "assets/images/sri-lanka/nine-arch-bridge-train-mist",
    body: [
      { p: "The railway line that climbs from Kandy through Nuwara Eliya (Nanu Oya station) to Ella is one of the most celebrated train rides in Asia. The track winds through tea plantations, cloud forest and mountain villages." },
      { h: "What you'll see" },
      { list: [
        "Rolling tea estates with pickers at work on the slopes",
        "Waterfalls and deep valleys around Haputale and Idalgashinna",
        "The Nine Arch Bridge near Ella, a colonial-era viaduct set in jungle",
        "Small hill stations where vendors sell snacks along the platform"
      ] },
      { h: "Tips for the ride" },
      { list: [
        "Reserved seats sell out quickly in peak season — plan ahead.",
        "Sit on the side with the best view for your direction of travel and keep a jacket handy; it gets cool in the hills.",
        "Combine the ride with a stay in Ella to walk to the Nine Arch Bridge and Little Adam's Peak."
      ] },
      { tip: "Many of our Sri Lanka itineraries can include the train ride between the hill-country towns. Ask us to add it to your plan." }
    ],
    related: { packages: ["sri-lanka-serendib-escape", "misty-hills-sri-lanka-shores"], destinations: ["kandy", "nuwara-eliya", "ella"] }
  },
  {
    id: "sri-lanka-unesco-world-heritage-sites",
    title: "Sri Lanka's Eight UNESCO World Heritage Sites",
    excerpt: "Six cultural treasures and two natural wonders, from Anuradhapura to the Central Highlands.",
    category: "Culture & Heritage",
    date: "2026-11-05",
    readMinutes: 5,
    image: "assets/images/sri-lanka/gal-vihara-polonnaruwa",
    body: [
      { p: "Sri Lanka has eight properties on UNESCO's World Heritage List. Several of them are close enough together to visit on a single trip through the Cultural Triangle and hill country." },
      { h: "Cultural sites" },
      { list: [
        "Sacred City of Anuradhapura (1982) — the island's first great capital and home of the sacred Sri Maha Bodhi tree.",
        "Ancient City of Polonnaruwa (1982) — the medieval capital, with the rock-carved Buddhas of Gal Vihara.",
        "Ancient City of Sigiriya (1982) — King Kashyapa's 5th-century palace on a granite rock, with frescoes and the Lion Gate.",
        "Sacred City of Kandy (1988) — the last royal capital and home of the Temple of the Sacred Tooth Relic.",
        "Old Town of Galle and its Fortifications (1988) — a fortified port town on the south coast.",
        "Rangiri Dambulla Cave Temple (1991) — five cave shrines filled with Buddha statues and murals."
      ] },
      { h: "Natural sites" },
      { list: [
        "Sinharaja Forest Reserve (1988) — the country's last viable area of primary tropical rainforest.",
        "Central Highlands of Sri Lanka (2010) — Peak Wilderness, Horton Plains and the Knuckles Conservation Forest."
      ] },
      { tip: "Dates refer to the year of inscription on the UNESCO World Heritage List (whc.unesco.org)." }
    ],
    related: { packages: ["ceylon-chronicles"], destinations: ["sigiriya", "anuradhapura", "polonnaruwa", "dambulla", "kandy", "galle"] }
  },
  {
    id: "sri-lanka-safari-guide",
    title: "Choosing Your Sri Lanka Safari",
    excerpt: "Leopards in Yala, elephants in Udawalawe and Minneriya, and wilderness in Wilpattu — which park suits you?",
    category: "Wildlife",
    date: "2026-10-18",
    readMinutes: 4,
    image: "assets/images/wildlife/sri-lankan-leopard",
    body: [
      { p: "For an island its size, Sri Lanka offers remarkably varied wildlife. Each of the main national parks has its own character." },
      { h: "Yala National Park" },
      { p: "In the south-east, Yala is the best-known park and famous for leopard sightings, along with elephants, crocodiles, sloth bears and abundant birdlife." },
      { h: "Udawalawe National Park" },
      { p: "Open grasslands around a reservoir make Udawalawe one of the most reliable places to see wild elephants year-round." },
      { h: "Minneriya" },
      { p: "Near Sigiriya and Polonnaruwa, Minneriya is known for 'the gathering', when large numbers of elephants come to the receding tank in the dry season, usually in the second half of the year." },
      { h: "Wilpattu National Park" },
      { p: "Sri Lanka's largest national park, in the north-west, is quieter and wilder, with natural lakes known as 'villus'." },
      { tip: "Safaris usually run as early-morning or afternoon jeep drives. Tell us which animals you most hope to see and we'll suggest the right park and season." }
    ],
    related: { packages: ["ceylon-chronicles"], destinations: ["yala", "udawalawe", "minneriya", "wilpattu"] }
  },
  {
    id: "visa-documents-checklist",
    title: "Preparing Your Visa Documents: A Simple Checklist",
    excerpt: "Most visa delays come down to paperwork. Here's what to have ready before you apply.",
    category: "Visa & Travel Tips",
    date: "2026-10-02",
    readMinutes: 3,
    image: "assets/images/services/passport-and-tickets",
    body: [
      { p: "Every country sets its own visa rules and these can change, but most applications ask for a similar core set of documents. Having them ready saves time." },
      { h: "Commonly requested documents" },
      { list: [
        "A passport valid for at least six months beyond your travel dates, with blank pages",
        "A recent passport-size photograph to the required specification",
        "Copies of previous visas, where relevant",
        "Proof of employment or business registration and recent bank statements",
        "Confirmed travel plans, such as flight and hotel reservations"
      ] },
      { h: "Before you apply" },
      { list: [
        "Check the exact requirements for your nationality and destination — they differ.",
        "Make sure names match exactly across your passport, tickets and forms.",
        "Allow enough time for processing before your departure date."
      ] },
      { tip: "Our visa page lists the documents we currently request for each country we assist with. Requirements are set by the issuing authorities and may change without notice." }
    ],
    related: { packages: [], destinations: [] }
  },
  {
    id: "azerbaijan-in-winter",
    title: "Why Azerbaijan Makes a Great Winter Escape",
    excerpt: "Flame Towers, an ancient walled city and snowy mountain resorts — Azerbaijan is a rewarding short-haul winter trip.",
    category: "Destinations",
    date: "2026-09-15",
    readMinutes: 3,
    image: "assets/images/destinations/baku-old-city-flame-towers",
    body: [
      { p: "Azerbaijan combines a modern capital with centuries-old history, and in winter its mountain regions take on a snowy, festive character." },
      { h: "Baku" },
      { p: "The capital blends the walled Old City (Icherisheher) — listed by UNESCO together with the Shirvanshah's Palace and Maiden Tower — with striking modern architecture such as the Flame Towers and the seaside boulevard along the Caspian." },
      { h: "Beyond the capital" },
      { p: "Mountain towns such as Gabala and Shahdag offer cable cars and winter activities, while Gobustan is known for its ancient rock carvings." },
      { tip: "See our Azerbaijan packages for winter itineraries, and contact us for current dates and a personalized quotation." }
    ],
    related: { packages: ["winter-highlights-of-azerbaijan", "ultimate-azerbaijan-experience"], destinations: ["azerbaijan"] }
  }
];
