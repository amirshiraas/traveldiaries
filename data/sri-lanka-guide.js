/* ==========================================================================
   SRI LANKA GUIDE — content for sri-lanka.html
   Facts are drawn from official sources (UNESCO World Heritage Centre,
   Sri Lanka Tourism). See docs/RESEARCH-SOURCES.md for references.
   Sample itineraries are inspirational routes, not fixed packages.
   ========================================================================== */
window.TD = window.TD || {};

TD.slGuide = {
  intro: [
    "Sri Lanka packs an astonishing range of experiences into an island you can cross in a day. In the morning you can climb a 5th-century rock citadel; by afternoon you can be riding a blue train through tea country; and the next day you can be watching leopards at dawn or whales off the southern coast.",
    "The island holds eight UNESCO World Heritage Sites — six cultural and two natural — alongside wildlife-rich national parks, misty highlands and more than a thousand kilometres of coastline. Thanks to two monsoon seasons that affect different coasts at different times, there is almost always a sunny shore somewhere on the island."
  ],
  facts: [
    { value: "8", label: "UNESCO World Heritage Sites" },
    { value: "2", label: "monsoons — a beach in season all year" },
    { value: "1", label: "island, endless experiences" }
  ],
  unesco: [
    { name: "Sacred City of Anuradhapura", year: 1982, type: "Cultural", url: "https://whc.unesco.org/en/list/200/" },
    { name: "Ancient City of Polonnaruwa", year: 1982, type: "Cultural", url: "https://whc.unesco.org/en/list/201/" },
    { name: "Ancient City of Sigiriya", year: 1982, type: "Cultural", url: "https://whc.unesco.org/en/list/202/" },
    { name: "Sacred City of Kandy", year: 1988, type: "Cultural", url: "https://whc.unesco.org/en/list/450/" },
    { name: "Old Town of Galle and its Fortifications", year: 1988, type: "Cultural", url: "https://whc.unesco.org/en/list/451/" },
    { name: "Sinharaja Forest Reserve", year: 1988, type: "Natural", url: "https://whc.unesco.org/en/list/405/" },
    { name: "Rangiri Dambulla Cave Temple", year: 1991, type: "Cultural", url: "https://whc.unesco.org/en/list/561/" },
    { name: "Central Highlands of Sri Lanka", year: 2010, type: "Natural", url: "https://whc.unesco.org/en/list/1203/" }
  ],
  seasons: [
    { coast: "West & South coasts", months: "December – April", text: "Peak season for Colombo, Bentota, Galle, Mirissa and the south: calm seas and sunshine." },
    { coast: "East coast & Cultural Triangle", months: "May – September", text: "Dry and sunny in Trincomalee, Pasikudah and Arugam Bay while the south-west monsoon waters the west." },
    { coast: "Hill Country", months: "January – April", text: "Clearest views and driest trails; cool evenings all year round." },
    { coast: "Whale watching", months: "November – April", text: "Best from Mirissa and the south coast; Trincomalee is an alternative in the east-coast season." }
  ],
  sections: [
    {
      id: "beaches", eyebrow: "Beaches & Coastal Escapes", title: "Golden Shores on Every Coast",
      text: "From the surf breaks of Weligama and Arugam Bay to the calm shallows of Pasikudah and the reefs of Pigeon Island, Sri Lanka's beaches change character with every bay.",
      places: ["mirissa", "bentota", "unawatuna", "arugam-bay", "trincomalee", "hiriketiya", "kalpitiya"]
    },
    {
      id: "wildlife", eyebrow: "Wildlife & Nature", title: "Leopards, Elephants and Rainforest",
      text: "Few places pack so much wildlife into such short distances. Track leopards in Yala, watch herds gather at Minneriya, and walk beneath the canopy of Sinharaja.",
      places: ["yala", "udawalawe", "wilpattu", "minneriya", "sinharaja"]
    },
    {
      id: "hills", eyebrow: "Mountains & Hill Country", title: "Misty Peaks and Tea-Covered Hills",
      text: "Cool air, emerald tea estates and one of the world's most scenic train journeys. The highlands — much of them protected as the Central Highlands World Heritage Site — reward slow travel.",
      places: ["ella", "nuwara-eliya", "horton-plains", "knuckles", "haputale", "adams-peak"]
    },
    {
      id: "heritage", eyebrow: "History & Heritage", title: "Two and a Half Thousand Years of Stories",
      text: "Ancient capitals, rock fortresses, cave temples and a colonial fort town — the island's heritage spans more than two millennia.",
      places: ["sigiriya", "anuradhapura", "polonnaruwa", "dambulla", "kandy", "galle"]
    }
  ],
  activities: [
    { title: "Hiking", text: "Little Adam's Peak, Ella Rock, Horton Plains and the Knuckles Range.", image: "assets/images/sri-lanka/horton-plains-trail" },
    { title: "Surfing", text: "Weligama for beginners, Hiriketiya and Arugam Bay for experienced surfers.", image: "assets/images/beaches/weligama-surfer-sunset" },
    { title: "Whale watching", text: "Blue whales and dolphins off Mirissa, roughly November to April.", image: "assets/images/wildlife/blue-whale-tail-sri-lanka" },
    { title: "Scuba diving & snorkelling", text: "Pigeon Island, Hikkaduwa and Unawatuna reefs.", image: "assets/images/wildlife/scuba-divers-reef" },
    { title: "Wildlife safaris", text: "Jeep safaris in Yala, Udawalawe, Wilpattu and Minneriya.", image: "assets/images/wildlife/elephants-on-safari-track" },
    { title: "Scenic train journeys", text: "Kandy to Ella through tea country and over the Nine Arch Bridge.", image: "assets/images/sri-lanka/hill-country-train-journey" },
    { title: "White-water rafting", text: "Rapids on the Kelani River at Kitulgala.", image: "assets/images/services/white-water-rafting" },
    { title: "Zip-lining", text: "The Flying Ravana zip line above the tea estates of Ella.", image: "assets/images/sri-lanka/misty-mountain-valley" }
  ],
  food: [
    { title: "Rice & curry", text: "The everyday feast: rice with a spread of curries, sambols and mallum — every household's version is different.", image: "assets/images/culture/sri-lankan-breakfast-banana-leaf" },
    { title: "Hoppers", text: "Bowl-shaped crisp-edged pancakes of fermented rice flour and coconut milk, often with an egg cooked inside.", image: "assets/images/culture/sri-lankan-roti-and-curry" },
    { title: "Kottu", text: "Chopped flatbread stir-fried on a griddle with vegetables, egg or meat — listen for the rhythmic clatter of the blades.", image: "assets/images/culture/fresh-roti" },
    { title: "Traditional sweets", text: "Kavum, kokis, aluwa and creamy watalappan, especially around the Sinhala and Tamil New Year.", image: "assets/images/culture/fruit-market-stand" },
    { title: "Ceylon tea", text: "Visit a working tea factory, learn how leaves are withered, rolled and fired, then taste a fresh cup in the hills.", image: "assets/images/sri-lanka/tea-plantation-hills" },
    { title: "Markets & spice gardens", text: "Tropical fruit stalls, Colombo's Pettah bazaars and spice gardens around Matale.", image: "assets/images/culture/tropical-fruit-stall" }
  ],
  culture: [
    "Kandyan dance performances with drummers and elaborate costumes",
    "The Esala Perahera procession in Kandy, usually held in July or August",
    "Hindu kovils of the north and east, and colourful festivals",
    "Traditional crafts: masks, batik, lacquerwork and handloom"
  ],
  itineraries: [
    {
      id: "5-days", days: 5, title: "5 Days in Sri Lanka", subtitle: "Culture & tea country",
      image: "assets/images/sri-lanka/sigiriya-rock-fortress",
      stops: [
        { day: "Day 1", place: "Sigiriya", text: "Arrive and transfer to the Cultural Triangle; sunset at Pidurangala." },
        { day: "Day 2", place: "Sigiriya & Dambulla", text: "Climb Sigiriya at dawn, then the Dambulla cave temples." },
        { day: "Day 3", place: "Kandy", text: "Spice garden en route, Temple of the Tooth and a Kandyan dance show." },
        { day: "Day 4", place: "Nuwara Eliya", text: "Tea factory, Ramboda Falls and Gregory Lake." },
        { day: "Day 5", place: "Colombo", text: "Return via the hill country for your onward flight." }
      ]
    },
    {
      id: "7-days", days: 7, title: "7 Days in Sri Lanka", subtitle: "Heritage, hills & safari",
      image: "assets/images/sri-lanka/nine-arch-bridge-ella",
      stops: [
        { day: "Days 1–2", place: "Sigiriya & Dambulla", text: "The rock fortress and cave temples." },
        { day: "Day 3", place: "Kandy", text: "The last royal capital and its sacred temple." },
        { day: "Day 4", place: "Train to Ella", text: "The classic hill-country train ride." },
        { day: "Day 5", place: "Ella", text: "Nine Arch Bridge and Little Adam's Peak." },
        { day: "Day 6", place: "Yala", text: "Afternoon leopard safari." },
        { day: "Day 7", place: "Galle", text: "Fort walk at sunset before your departure." }
      ]
    },
    {
      id: "10-days", days: 10, title: "10 Days in Sri Lanka", subtitle: "The classic island circuit",
      image: "assets/images/beaches/mirissa-coconut-tree-hill",
      stops: [
        { day: "Days 1–3", place: "Cultural Triangle", text: "Sigiriya, Dambulla and cycling around Polonnaruwa." },
        { day: "Day 4", place: "Kandy", text: "Temple of the Tooth and Peradeniya gardens." },
        { day: "Day 5", place: "Nuwara Eliya", text: "Tea estates and colonial charm." },
        { day: "Days 6–7", place: "Ella", text: "Train ride, hikes and waterfalls." },
        { day: "Day 8", place: "Yala", text: "Morning safari." },
        { day: "Days 9–10", place: "Mirissa & Galle", text: "Beach time, whale watching in season and Galle Fort." }
      ]
    },
    {
      id: "14-days", days: 14, title: "14 Days in Sri Lanka", subtitle: "The island in depth",
      image: "assets/images/wildlife/elephants-bathing-river",
      stops: [
        { day: "Days 1–2", place: "Anuradhapura", text: "The first ancient capital and Sri Maha Bodhi." },
        { day: "Days 3–4", place: "Sigiriya & Polonnaruwa", text: "Rock fortress, medieval ruins and Minneriya's elephants (in season)." },
        { day: "Day 5", place: "Dambulla & Kandy", text: "Cave temples and the hill capital." },
        { day: "Day 6", place: "Kandy", text: "Botanic gardens and a cultural show." },
        { day: "Days 7–8", place: "Nuwara Eliya & Horton Plains", text: "Tea country and the World's End trail." },
        { day: "Days 9–10", place: "Ella", text: "Train ride, hikes and the zip line." },
        { day: "Day 11", place: "Udawalawe or Yala", text: "Safari among elephants or leopards." },
        { day: "Days 12–13", place: "South coast", text: "Tangalle, Mirissa and whale watching in season." },
        { day: "Day 14", place: "Galle", text: "A final sunset on the ramparts before departure." }
      ]
    }
  ]
};
