/* ==========================================================================
   TOUR PACKAGES — extracted from the Travel Diaries package posters.
   Prices are intentionally NOT stored or shown. The site displays
   "Enquire for pricing" / "Contact us for a personalised quotation".

   HOW TO ADD A PACKAGE: copy any block below, give it a unique "id"
   (lowercase-with-dashes — it becomes the page address package.html?id=...),
   and fill in the fields. Fields you don't have can be left out.

   Fields
   - type:        "inbound" (Sri Lanka tours for visitors) or "outbound" (holidays abroad)
   - categories:  any of "beach", "adventure", "family", "cultural", "luxury", "honeymoon"
   - nights/days: numbers
   - validUntil:  "YYYY-MM-DD" (optional). After this date the site automatically labels the
                  package "Seasonal — ask for new dates" instead of hiding it.
   - travelDates: free text as published (optional)
   - image / gallery: image paths WITHOUT the "-lg.webp" / "-md.webp" ending
   - itinerary:   [{ day: 1, title: "...", text: "...", stay: "..." }]
   ========================================================================== */
window.TD = window.TD || {};

TD.packageCategories = {
  inbound:   { label: "Inbound Holidays",  blurb: "Sri Lanka journeys for international travellers" },
  outbound:  { label: "Outbound Holidays", blurb: "Holidays abroad from Sri Lanka" },
  beach:     { label: "Beach Holidays",    blurb: "Sun, sand and island time" },
  adventure: { label: "Adventure Holidays", blurb: "Zip lines, rapids and mountain trails" },
  family:    { label: "Family Holidays",   blurb: "Theme parks, safaris and easy pacing" },
  cultural:  { label: "Cultural Tours",    blurb: "Heritage, temples and living traditions" },
  luxury:    { label: "Luxury Holidays",   blurb: "Five-star stays and premium touches" },
  honeymoon: { label: "Honeymoon Packages", blurb: "Romantic escapes for two" }
};

TD.packages = [
  /* ------------------------------------------------------------------ INBOUND */
  {
    id: "ceylon-chronicles",
    title: "Ceylon Chronicles",
    subtitle: "The Ultimate 8-Day Island Escape",
    type: "inbound",
    destination: "Sri Lanka",
    countries: ["Sri Lanka"],
    route: ["Dambulla", "Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Yala", "South Coast", "Bentota"],
    nights: 7, days: 8,
    categories: ["cultural", "adventure", "beach"],
    featured: true,
    image: "assets/images/sri-lanka/sigiriya-rock-fortress",
    gallery: [
      "assets/images/sri-lanka/sigiriya-rock-fortress",
      "assets/images/sri-lanka/nine-arch-bridge-ella",
      "assets/images/wildlife/sri-lankan-leopard",
      "assets/images/sri-lanka/galle-fort-lighthouse",
      "assets/images/beaches/weligama-stilt-fishermen"
    ],
    intro:
      "Ancient heritage, misty mountains, wildlife and tropical beaches in one unforgettable escape — the complete Sri Lanka circuit, from the cave temples of Dambulla to the golden beaches of the south-west coast.",
    highlights: [
      "Dambulla Cave Temple and Sigiriya Rock Fortress",
      "Kandy, the Temple of the Tooth and a Kandyan dance show",
      "Ramboda Falls, a tea factory and Nuwara Eliya",
      "Ella adventures: Nine Arch Bridge, Little Adam's Peak, Flying Ravana Zip Line",
      "Afternoon jeep safari in Yala National Park",
      "Galle Dutch Fort, Mirissa's Coconut Tree Hill and a Madu River boat safari"
    ],
    itinerary: [
      { day: 1, title: "Ancient Caves & Welcome to Paradise", text: "Airport welcome by our representative. Visit Dambulla Cave Temple (the Golden Temple) and explore five sacred sanctuaries with ancient murals and statues.", stay: "Dambulla / Sigiriya / Habarana" },
      { day: 2, title: "Citadel in the Clouds & Cultural Beats", text: "Climb the iconic Sigiriya Rock Fortress, visit a Matale spice garden, then a Kandy city tour — Kandy Lake and the Temple of the Tooth — ending with a Kandyan cultural dance show.", stay: "Kandy" },
      { day: 3, title: "Waterfalls, High Tea & Mythical Gardens", text: "Ramboda Falls and a Ceylon tea factory, then Nuwara Eliya — 'Little England' — with Seetha Amman Kovil, Hakgala Botanical Garden and a boat ride on Gregory Lake.", stay: "Ella" },
      { day: 4, title: "Mountain Adventure & Hidden Gems", text: "Choose your thrill: the Flying Ravana Zip Line, Nine Arch Bridge, the Little Adam's Peak hike, or Ravana Pool Club / Nil Diya Pokuna cave pool.", stay: "Ella" },
      { day: 5, title: "Roaring Cascades & Wild Safari", text: "Stop at Ravana Falls, then an afternoon jeep safari in Yala National Park (3:00–6:00 PM) in search of leopards, elephants, sloth bears and exotic birds.", stay: "Yala" },
      { day: 6, title: "Southern Coasts & Colonial Charm", text: "Hummanaya Blowhole, Hiriketiya Beach and Coconut Tree Hill in Mirissa, the stilt fishermen at Thalpe Beach, and the historic Galle Dutch Fort.", stay: "Bentota / Beruwala / Kalutara / Wadduwa" },
      { day: 7, title: "Mangrove Safaris & Golden Beaches", text: "Visit Brief Garden, cruise the Madu River mangroves, visit a turtle hatchery, with optional water sports in Bentota.", stay: "Beach resort" },
      { day: 8, title: "Golden Sunsets & Farewell", text: "Leisure time by the beach or pool, then a smooth transfer to the airport for your departure flight." }
    ],
    accommodation: [
      { place: "Dambulla / Sigiriya / Habarana", detail: "1 night" },
      { place: "Kandy", detail: "1 night" },
      { place: "Ella", detail: "2 nights" },
      { place: "Yala", detail: "1 night" },
      { place: "South-west coast beach resort", detail: "2 nights" }
    ],
    inclusions: [
      "Private vehicle with an experienced driver and escort (06:00 AM – 07:00 PM daily)",
      "Comfortable hotels",
      "Daily breakfast and dinner",
      "All sightseeing and transfers as per itinerary"
    ],
    conditions: ["Pricing depends on group size (2, 4, 6 or 8+ travellers) — contact us for a personalised quotation."]
  },
  {
    id: "sri-lanka-serendib-escape",
    title: "The Sri Lanka Serendib Escape",
    subtitle: "Journey Through Sri Lanka's Finest Wonders",
    type: "inbound",
    destination: "Sri Lanka",
    countries: ["Sri Lanka"],
    route: ["Kandy", "Nuwara Eliya", "Ella", "Yala", "Beach", "Colombo"],
    nights: 5, days: 6,
    categories: ["cultural", "adventure"],
    featured: true,
    image: "assets/images/sri-lanka/nine-arch-bridge-aerial",
    gallery: [
      "assets/images/sri-lanka/nine-arch-bridge-aerial",
      "assets/images/sri-lanka/temple-of-the-tooth-kandy",
      "assets/images/wildlife/elephants-bathing-river",
      "assets/images/sri-lanka/tea-plantation-hills",
      "assets/images/sri-lanka/lotus-tower-colombo"
    ],
    intro:
      "Six days that capture the island's greatest hits — Kandy's sacred heritage, tea country waterfalls, the thrills of Ella, a dawn leopard safari, the southern coast and a final taste of Colombo.",
    highlights: [
      "Pinnawala Elephant Orphanage and the Temple of the Tooth",
      "Ramboda Waterfall, a working tea factory and Gregory Lake",
      "Nine Arch Bridge and the Flying Ravana Zip Line",
      "Early-morning Yala National Park safari",
      "Galle Dutch Fort at sunset",
      "Colombo's Lotus Tower, Red Mosque and Gangaramaya Temple"
    ],
    itinerary: [
      { day: 1, title: "Welcome to the Cultural Hill Capital", text: "Warm reception at the airport and transfer to Kandy. Visit Pinnawala Elephant Orphanage and a Matale spice garden; explore the Temple of the Tooth Relic, Kandy Lake and the Peradeniya Royal Botanical Garden. Evening Kandyan cultural dance performance.", stay: "Kandy (dinner & overnight)" },
      { day: 2, title: "Waterfalls & 'Little England' Colonial Charm", text: "Scenic Ramboda Waterfall and Sri Baktha Hanuman Temple; tour a tea factory and enjoy a fresh cup of Ceylon tea. Nuwara Eliya highlights — the Post Office, Victoria Park and Seetha Amman Kovil — then sunset at Hakgala Botanical Gardens and Gregory Lake (walk / boat ride).", stay: "Nuwara Eliya (dinner & overnight)" },
      { day: 3, title: "The Thrills of Ella & Legendary Cascades", text: "A 30-minute jungle walk to the Nine Arch Bridge, the Flying Ravana Zip Line over the tea estates (speeds of up to 80 km/h), lunch at Ravana Pool Club (optional) and a view of Ravana Falls.", stay: "Yala (dinner & overnight)" },
      { day: 4, title: "Wild Safari & Stunning Southern Coasts", text: "Yala National Park morning safari (05:00–09:30 AM) to spot leopards, elephants, sloth bears and vibrant birdlife. Coconut Tree Hill, stilt fishing and Thalpe Beach rock pools, then Galle Dutch Fort — UNESCO heritage, boutique shops, cafés and the lighthouse at sunset.", stay: "Beach coast resort (dinner & overnight)" },
      { day: 5, title: "Mangroves, Wildlife & Colombo Nightlife", text: "Madu River boat safari and a turtle hatchery visit; optional high-speed water sports in Bentota. Colombo shopping at ODEL, Spa Ceylon and Barefoot, and Galle Face Green street food, with optional rooftop bars, clubs or casinos.", stay: "Beach coast resort (dinner & overnight)" },
      { day: 6, title: "South Asian Icons & Farewell", text: "Capital sightseeing — Gangaramaya Temple, the Jami Ul-Alfar Mosque and Port City — and the Lotus Tower, then transfer to the airport (about 45 minutes from Colombo)." }
    ],
    accommodation: [
      { place: "Kandy", detail: "1 night, dinner included" },
      { place: "Nuwara Eliya", detail: "1 night, dinner included" },
      { place: "Yala", detail: "1 night, dinner included" },
      { place: "Beach coast resort", detail: "2 nights, dinner included" }
    ],
    inclusions: [
      "Private vehicle and a dedicated travel representative escorting you every step of the way",
      "Experienced driver",
      "Handpicked, comfortable hotels",
      "Daily breakfast; dinner at each overnight stop",
      "All sightseeing and transfers as per itinerary"
    ],
    conditions: [
      "Timed for peak season: ideal weather, clear skies and maximum wildlife visibility.",
      "Guests must arrive at the airport 4 hours prior to departure.",
      "Optional activities (water sports, nightlife, Ravana Pool Club) are at guests' own choice."
    ]
  },
  {
    id: "sri-lanka-splendid-escape",
    title: "Sri Lanka's Splendid Escape",
    subtitle: "6 Nights of Pure Wonder",
    type: "inbound",
    destination: "Sri Lanka",
    countries: ["Sri Lanka"],
    route: ["Dambulla", "Sigiriya", "Nuwara Eliya", "Beach resorts", "Colombo"],
    nights: 6, days: 7,
    categories: ["cultural", "beach"],
    featured: false,
    image: "assets/images/sri-lanka/sigiriya-ancient-stairway",
    gallery: [
      "assets/images/sri-lanka/sigiriya-ancient-stairway",
      "assets/images/wildlife/elephants-bathing-river",
      "assets/images/sri-lanka/tea-plantation-hills",
      "assets/images/hotels/resort-pool-sunset"
    ],
    intro:
      "A balanced week of heritage and relaxation: the Cultural Triangle and cool tea country, followed by two stays at premium beach resorts before your departure from Colombo.",
    highlights: [
      "A warm 'Ayubowan' welcome on arrival",
      "Sigiriya Rock Fortress — UNESCO site, frescoes and the Lion Gate",
      "Dambulla Cave Temple, a Matale spice garden and a tea factory",
      "Nuwara Eliya and the colourful Seetha Amman Kovil",
      "Two premium beach resort stays"
    ],
    itinerary: [
      { day: 1, title: "Welcome to Paradise — Airport to Dambulla", text: "Receive a warm 'Ayubowan' welcome to the island. Optional: visit Pinnawala Elephant Orphanage to see Asian elephants." },
      { day: 2, title: "Citadels & Tea Hills — Dambulla to Nuwara Eliya", text: "Conquer the iconic Sigiriya Rock Fortress (UNESCO site, frescoes and the Lion Gate). Explore the Dambulla Cave Temple's sacred sanctuaries, followed by a Matale spice garden and a local tea factory." },
      { day: 3, title: "'Little England' — Nuwara Eliya", text: "Drive through scenic Nuwara Eliya, visit the colourful and legendary Seetha Amman Kovil, and unwind in the cool mountain climate." },
      { day: 4, title: "Beach resorts & Colombo", text: "The remaining days are spent relaxing at two premium beach resorts before departure from Colombo (CMB). Ask us for the full day-by-day plan." }
    ],
    accommodation: [{ place: "Cultural Triangle, Nuwara Eliya and 2 premium beach resorts", detail: "6 nights" }],
    inclusions: [
      "Private vehicle with a dedicated guide",
      "Two premium beach resort stays"
    ],
    conditions: ["Full day-by-day details for days 4–7 are available on request."]
  },
  {
    id: "misty-hills-sri-lanka-shores",
    title: "Misty Hills & Sri Lanka Shores",
    subtitle: "A Journey Through Sri Lanka's Splendours",
    type: "inbound",
    destination: "Sri Lanka",
    countries: ["Sri Lanka"],
    route: ["Nuwara Eliya", "Kitulgala", "Beruwala"],
    nights: 2, days: 3,
    categories: ["adventure", "beach"],
    featured: true,
    image: "assets/images/sri-lanka/tea-plantation-hills",
    gallery: [
      "assets/images/sri-lanka/tea-plantation-hills",
      "assets/images/services/white-water-rafting",
      "assets/images/beaches/coconut-palms-coast",
      "assets/images/beaches/tropical-lagoon"
    ],
    intro:
      "Mist-covered mountains, rich cultural history, thrilling adventure and golden beaches — all packed into one quick, unforgettable getaway.",
    highlights: [
      "Boat ride on Gregory Lake, Nuwara Eliya",
      "Hakgala Botanical Garden — the legendary Ashoka Vatika of the Ramayana",
      "White-water rafting on the Kelani River, Kitulgala (5 major & 4 minor rapids)",
      "Turtle hatchery and Madu River mangrove safari"
    ],
    itinerary: [
      { day: 1, title: "Misty Hills & Colonial Charm", text: "Scenic drive into the tea country to picturesque Nuwara Eliya and a relaxing boat ride across Gregory Lake.", stay: "Nuwara Eliya (dinner & overnight)" },
      { day: 2, title: "Mythical Gardens & Adrenaline Rushes", text: "Explore Hakgala Botanical Garden (the legendary Ashoka Vatika from the Ramayana), conquer the Kelani River with white-water rafting in Kitulgala (5 major & 4 minor rapids), then head down to the golden coast.", stay: "Beach resort in Beruwala (dinner & overnight)" },
      { day: 3, title: "Wildlife, Mangroves & Farewell", text: "Visit a turtle hatchery to see endangered species and support conservation, embark on a scenic Madu River boat safari through lush mangrove forests, then a smooth transfer to the airport." }
    ],
    accommodation: [
      { place: "Nuwara Eliya", detail: "1 night, dinner included" },
      { place: "Beruwala beach resort", detail: "1 night, dinner included" }
    ],
    inclusions: [
      "Dedicated representative and private vehicle escort from arrival to departure",
      "Dinner and overnight stays as per itinerary",
      "Sightseeing and transfers as per itinerary"
    ],
    conditions: ["Pricing depends on group size (2, 4 or 6 travellers) — contact us for a personalised quotation."]
  },

  /* ----------------------------------------------------------------- OUTBOUND */
  {
    id: "winter-highlights-of-azerbaijan",
    title: "Winter Highlights of Azerbaijan",
    subtitle: "Winter Holiday 2026 · 26 Dec 2026 – 4 Jan 2027",
    type: "outbound",
    destination: "Azerbaijan",
    countries: ["Azerbaijan"],
    route: ["Baku", "Shahdag / Gusar", "Gabala", "Sheki"],
    nights: 9, days: 10,
    categories: ["family"],
    featured: true,
    validUntil: "2027-01-04",
    travelDates: "26 December 2026 – 4 January 2027",
    image: "assets/images/destinations/baku-old-city-flame-towers",
    gallery: [
      "assets/images/destinations/baku-old-city-flame-towers",
      "assets/images/destinations/baku-aerial"
    ],
    intro:
      "Celebrate the New Year in the Land of Fire — Baku's Old City and Flame Towers, snow-dusted Shahdag and the mountain villages of Gabala and Sheki, toured by private sedan.",
    highlights: [
      "Baku: Old City, Funicular, Gobustan, Mud Volcanoes, Ateshgah and Yanar Dag",
      "Shahdag: Gondola Lift and the Candy Cane Mountains",
      "Gabala & Sheki: Shamakhi, Tufandag Cable Car, Sheki Khan Palace and Kish Village",
      "All touring by private sedan"
    ],
    itinerary: [
      { day: 1, title: "Baku — 5 nights", text: "Old City, the Funicular, Gobustan, the Mud Volcanoes, Ateshgah fire temple and Yanar Dag (Burning Mountain)." },
      { day: 6, title: "Shahdag / Gusar — 1 night", text: "Ride the Shahdag gondola lift and see the striped Candy Cane Mountains." },
      { day: 7, title: "Gabala & Sheki — 3 nights", text: "Shamakhi, the Tufandag Cable Car, Sheki Khan Palace and the village of Kish." }
    ],
    accommodation: [
      { place: "Option 1 (best value)", detail: "Parkside Hotel Baku · Deluxe Park Qusar · Gabala Garden Hotel" },
      { place: "Option 2 (city-centre stay)", detail: "Mercure Hotel Baku City · Shahdag Hotel & SPA · Gabala Garden Hotel" }
    ],
    inclusions: [
      "9 nights' hotel accommodation",
      "Daily breakfast",
      "All transfers and sightseeing by private sedan",
      "Tickets: Funicular, Shahdag Gondola, Tufandag Cable Car, Sheki Khan Palace, Ateshgah, Yanar Dag, Gobustan, Mud Volcanoes"
    ],
    exclusions: ["International flights", "Visa", "Lunch and dinner", "Tips and travel insurance", "Kish Church entry"],
    conditions: ["Package based on 2 adults + 1 child (with bed).", "Subject to availability at the time of booking."]
  },
  {
    id: "azerbaijan-family-holiday",
    title: "Azerbaijan Family Holiday",
    subtitle: "Baku · Gabala · Shahdag",
    type: "outbound",
    destination: "Azerbaijan",
    countries: ["Azerbaijan"],
    route: ["Baku", "Gabala", "Shahdag"],
    nights: 9, days: 10,
    categories: ["family", "adventure"],
    featured: false,
    image: "assets/images/destinations/baku-aerial",
    gallery: ["assets/images/destinations/baku-aerial", "assets/images/destinations/baku-old-city-flame-towers"],
    intro:
      "Three cities and ten entry tickets — a relaxed family itinerary that pairs Baku's sights with mountain cable cars, waterfalls and a roller coaster in Shahdag.",
    highlights: [
      "Baku: Funicular, Small Venice, Ateshgah, Yanardag, Mud Volcanoes, Gobustan",
      "Gabala: Cable Car (2 lines), Khal-Khal Waterfall, Sheki Khan's Palace",
      "Shahdag: Mountain Roller Coaster",
      "Option with a Hilton stay in Baku"
    ],
    itinerary: [
      { day: 1, title: "Baku — 5 nights", text: "Funicular, Small Venice, Ateshgah, Yanardag, the Mud Volcanoes and Gobustan." },
      { day: 6, title: "Gabala — 2 nights", text: "Cable Car (2 lines), Khal-Khal Waterfall and Sheki Khan's Palace." },
      { day: 8, title: "Shahdag — 2 nights", text: "Mountain Roller Coaster and alpine scenery." }
    ],
    accommodation: [
      { place: "Option 1", detail: "Baku — Parkside Hotel & Apartments 4★ · Gabala — Hill Chalet Hotel 4★ · Shahdag — Deluxe Park Gusar Hotel" },
      { place: "Option 2 (Hilton stay)", detail: "Baku — Hilton Garden Inn 4★ · Gabala — Hill Chalet Hotel 4★ · Shahdag — Deluxe Park Gusar Hotel" }
    ],
    inclusions: [
      "9 nights' stay (5 Baku · 2 Gabala · 2 Shahdag)",
      "Daily breakfast at the hotel",
      "Tours and transfers by sedan with an English-speaking driver",
      "Entrance fees: Funicular, Small Venice, Gabala Cable Car (2 lines), Khal-Khal Waterfall, Sheki Khan's Palace, Shahdag Roller Coaster, Ateshgah, Yanardag, Mud Volcanoes Complex, Gobustan Museum"
    ],
    exclusions: ["Lunch and dinner", "Early check-in / late check-out", "Visa", "Guide", "Other entrance fees"],
    conditions: ["Quoted for the whole family — contact us for a personalised quotation."]
  },
  {
    id: "ultimate-azerbaijan-experience",
    title: "Ultimate Azerbaijan Experience",
    subtitle: "Baku · Gabala · Sheki · Shahdag",
    type: "outbound",
    destination: "Azerbaijan",
    countries: ["Azerbaijan"],
    route: ["Baku", "Gabala", "Sheki", "Shahdag"],
    nights: 7, days: 8,
    categories: ["luxury", "cultural"],
    featured: false,
    image: "assets/images/destinations/baku-old-city-flame-towers",
    gallery: ["assets/images/destinations/baku-old-city-flame-towers", "assets/images/destinations/baku-aerial"],
    intro:
      "Five-star Baku with private touring — from the Flame Towers and Gobustan's rock art to Sheki's palace and Shahdag's mountain coaster.",
    highlights: [
      "Five-star hotel options in Baku",
      "Private tours and transfers by sedan",
      "Ten entrance tickets included",
      "Burning Mountain (Yanar Dag), Fire Temple and the Mud Volcanoes"
    ],
    accommodation: [
      { place: "Option 1", detail: "Marriott Boulevard + Gabala Garden (5★)" },
      { place: "Option 2", detail: "Parkside + Gabala Garden (5★)" },
      { place: "Room plan", detail: "6 nights in Baku — standard double room; 1 night in Baku — superior double room (as published)" }
    ],
    inclusions: [
      "All tours and transfers on a private basis by sedan",
      "Professional English-speaking driver",
      "Airport transfers",
      "Excursions as per programme",
      "Entrance tickets: Gabala Cable Car, Sheki Khan Palace, Shahdag Coaster, Shahdag Cable Car, Fire Temple, Burning Mountain (Yanar Dag), Gobustan, Mud Volcanoes, Little Venice, Funicular ride"
    ],
    exclusions: [
      "International and domestic flight tickets",
      "Visa fees and processing costs",
      "Early check-in and late check-out",
      "Lunches, dinners and beverages not mentioned",
      "Personal expenses (minibar, laundry, calls, room service, etc.)",
      "Travel and health insurance",
      "Optional tours and activities not mentioned",
      "Tips for driver and service staff",
      "Any services not listed in inclusions"
    ],
    conditions: ["Package for 2 adults."]
  },
  {
    id: "malaysia-langkawi-kuala-lumpur",
    title: "Malaysia — Langkawi & Kuala Lumpur",
    subtitle: "Holiday package with flights · 7 – 10 January 2027",
    type: "outbound",
    destination: "Malaysia",
    countries: ["Malaysia"],
    route: ["Colombo", "Langkawi", "Kuala Lumpur"],
    nights: 3, days: 4,
    categories: ["beach"],
    featured: true,
    validUntil: "2027-01-10",
    travelDates: "7 – 10 January 2027",
    image: "assets/images/destinations/petronas-towers",
    gallery: ["assets/images/destinations/petronas-towers", "assets/images/destinations/kuala-lumpur-night"],
    intro:
      "A short beach-and-city break with return flights included — two nights on Langkawi's Cenang beachfront followed by a night in Kuala Lumpur.",
    highlights: [
      "Return airfare Colombo ⇄ Malaysia with Malaysia Airlines",
      "AirAsia flight Langkawi → Kuala Lumpur",
      "2 nights at Cenang Plaza Beach Hotel, Langkawi",
      "1 night at Hotel Cosmo, Kuala Lumpur"
    ],
    itinerary: [
      { day: 1, title: "Colombo → Langkawi (via Kuala Lumpur)", text: "Thursday 7 January — Malaysia Airlines MH178 + MH1432, 12:40 AM → 10:20 AM." , stay: "Cenang Plaza Beach Hotel, Langkawi" },
      { day: 2, title: "Free day in Langkawi", text: "Friday 8 January — relax and explore at your own pace.", stay: "Cenang Plaza Beach Hotel, Langkawi" },
      { day: 3, title: "Langkawi → Kuala Lumpur", text: "Saturday 9 January — AirAsia AK6335, 11:00 AM → 12:15 PM.", stay: "Hotel Cosmo, Kuala Lumpur" },
      { day: 4, title: "Kuala Lumpur → Colombo", text: "Sunday 10 January — Malaysia Airlines MH497, 09:10 AM → 10:10 AM." }
    ],
    accommodation: [
      { place: "Langkawi", detail: "2 nights — Cenang Plaza Beach Hotel" },
      { place: "Kuala Lumpur", detail: "1 night — Hotel Cosmo" }
    ],
    inclusions: [
      "Return airfare Colombo ⇄ Malaysia (Malaysia Airlines)",
      "AirAsia flight Langkawi → Kuala Lumpur",
      "2 nights Cenang Plaza Beach Hotel",
      "1 night Hotel Cosmo"
    ],
    exclusions: ["Airport transfers", "Local transport", "Meals", "Sightseeing", "Travel insurance"],
    conditions: ["Based on 4 adults.", "Subject to availability. Airfares may change until tickets are issued."]
  },
  {
    id: "best-of-dubai",
    title: "Best of Dubai",
    subtitle: "Desert, skyline and dhow cruise",
    type: "outbound",
    destination: "Dubai, UAE",
    countries: ["United Arab Emirates"],
    route: ["Dubai"],
    nights: 4, days: 5,
    categories: ["family"],
    featured: true,
    image: "assets/images/destinations/dubai-burj-khalifa-skyline",
    gallery: ["assets/images/destinations/dubai-burj-khalifa-skyline", "assets/images/destinations/dubai-skyline", "assets/images/destinations/dubai-downtown"],
    intro: "The essential Dubai — the city's icons by day, dune-bashing and a BBQ dinner in the desert, and an evening dhow cruise.",
    highlights: ["Dubai city tour", "Desert safari with BBQ dinner", "Dhow cruise dinner", "Airport pick-up and drop-off"],
    accommodation: [{ place: "Dubai", detail: "4 nights · 3★ hotel, bed & breakfast" }],
    inclusions: ["Dubai city tour", "Desert safari with BBQ dinner", "Dhow cruise dinner", "Airport pick-up & drop-off", "3-star hotel accommodation with bed & breakfast"]
  },
  {
    id: "best-of-malaysia",
    title: "Best of Malaysia",
    subtitle: "Genting, Sunway Lagoon & Kuala Lumpur",
    type: "outbound",
    destination: "Malaysia",
    countries: ["Malaysia"],
    route: ["Kuala Lumpur", "Genting Highlands", "Batu Caves", "Sunway Lagoon"],
    nights: 4, days: 5,
    categories: ["family", "adventure"],
    featured: false,
    image: "assets/images/destinations/kuala-lumpur-night",
    gallery: ["assets/images/destinations/kuala-lumpur-night", "assets/images/destinations/petronas-towers-fountain"],
    intro: "A family favourite — a full day in the cool Genting Highlands, a full day at Sunway Lagoon's six parks, and Kuala Lumpur's landmarks.",
    highlights: [
      "Full-day Genting Highlands tour with Batu Caves, 2-way cable car & Snow World",
      "Sunway Lagoon — water park, amusement park, wildlife park, extreme park, scream park & Nickelodeon park",
      "City tour: King's Palace, chocolate factory visit, KL Tower"
    ],
    accommodation: [{ place: "Kuala Lumpur", detail: "4 nights · 3★ hotel, bed & breakfast" }],
    inclusions: [
      "Full-day Genting Highlands tour with Batu Caves, 2-way cable car ticket, Snow World ticket and lunch, with return hotel transfer",
      "Sunway Lagoon — all tickets provided, with lunch and return hotel transfer",
      "City tour including the King's Palace, a chocolate factory visit and KL Tower",
      "Airport pick-up & drop-off",
      "3-star hotel accommodation with bed & breakfast"
    ]
  },
  {
    id: "best-of-bangkok",
    title: "Best of Bangkok",
    subtitle: "Markets, ocean world and Dream World",
    type: "outbound",
    destination: "Thailand",
    countries: ["Thailand"],
    route: ["Bangkok"],
    nights: 4, days: 5,
    categories: ["family"],
    featured: false,
    image: "assets/images/destinations/wat-arun-sunset",
    gallery: ["assets/images/destinations/wat-arun-sunset", "assets/images/destinations/bangkok-riverside-temple"],
    intro: "Bangkok with the whole family — a floating market, Sea Life Ocean World and a full day of rides at Dream World.",
    highlights: ["Floating market", "Bangkok Sea Life Ocean World", "Full day at Dream World + rides + Snow Town with buffet lunch"],
    accommodation: [{ place: "Bangkok", detail: "4 nights · 3★ hotel, bed & breakfast" }],
    inclusions: ["Floating market visit", "Bangkok Sea Life Ocean World", "Full-day Dream World + rides + Snow Town, including buffet lunch with return transfer", "Airport pick-up & drop-off", "3-star hotel accommodation with bed & breakfast"]
  },
  {
    id: "china-experience",
    title: "China Experience",
    subtitle: "Shanghai, the Great Wall & the Forbidden City",
    type: "outbound",
    destination: "China",
    countries: ["China"],
    route: ["Shanghai", "Great Wall", "Forbidden City"],
    nights: 4, days: 5,
    categories: ["cultural"],
    featured: true,
    image: "assets/images/destinations/great-wall-of-china",
    gallery: ["assets/images/destinations/great-wall-of-china", "assets/images/destinations/great-wall-mountains"],
    intro: "A first taste of China's contrasts — Shanghai's skyline, the Great Wall winding over the hills and the imperial Forbidden City.",
    highlights: ["Shanghai city tour", "Great Wall & nature trail", "Forbidden City (Palace Museum)", "Airport pick-up and drop-off"],
    accommodation: [{ place: "China", detail: "4 nights · 3★ hotels, bed & breakfast" }],
    inclusions: ["Shanghai city tour", "Great Wall & nature trail travels", "Forbidden City visit", "Airport pick-up & drop-off", "3-star hotel accommodation with bed & breakfast"]
  },
  {
    id: "vietnam-signature-journey",
    title: "Vietnam Signature Journey",
    subtitle: "Hanoi · Halong Bay · Da Nang · Ho Chi Minh City",
    type: "outbound",
    destination: "Vietnam",
    countries: ["Vietnam"],
    route: ["Hanoi", "Halong Bay", "Da Nang", "Ho Chi Minh City"],
    nights: 7, days: 8,
    categories: ["cultural", "luxury"],
    featured: true,
    validUntil: "2026-07-30",
    image: "assets/images/destinations/halong-bay-cruise",
    gallery: ["assets/images/destinations/halong-bay-cruise", "assets/images/destinations/golden-bridge-ba-na-hills", "assets/images/destinations/halong-bay-aerial"],
    intro: "Vietnam from north to south in premium hotels — a Halong Bay cruise, the Golden Bridge at Ba Na Hills, lantern-lit evenings and the Mekong Delta.",
    highlights: ["Halong Bay on a premium cruise", "Ba Na Hills and Ninh Binh", "Boat ride & lantern release experience", "Cu Chi Tunnels and the Mekong Delta"],
    accommodation: [
      { place: "Hanoi", detail: "La Dolce Vita Hotel or similar" },
      { place: "Halong Bay", detail: "Le Journey Premium Cruise or similar" },
      { place: "Da Nang", detail: "Bluesun Danang Hotel or similar" },
      { place: "Ho Chi Minh City", detail: "Elios Hotel or similar" }
    ],
    inclusions: ["Daily breakfast", "All transportation and airport transfers", "Local English-speaking guides", "Mineral water during tours", "Sightseeing: Ba Na Hills, Ninh Binh, boat ride & lantern release, Cu Chi Tunnels, Mekong Delta excursion"],
    exclusions: ["Vietnam visa", "Early check-in / late check-out", "Personal expenses", "Peak season / holiday surcharges (if applicable)", "Travel insurance", "Mandatory tipping (per person, per day)"],
    conditions: ["Minimum 2 adults / 4 adults.", "Twin/double sharing basis.", "Rates subject to change without notice; exchange rate may vary.", "Not valid during blackout / stop-sale dates."]
  },
  {
    id: "hanoi-halong-bay-cruise-discovery",
    title: "Hanoi & Halong Bay Cruise Discovery",
    subtitle: "Explore Hanoi · Cruise Halong Bay · Discover Ninh Binh",
    type: "outbound",
    destination: "Vietnam",
    countries: ["Vietnam"],
    route: ["Hanoi", "Ninh Binh", "Halong Bay"],
    nights: 5, days: 6,
    categories: ["cultural"],
    featured: false,
    validUntil: "2026-10-30",
    image: "assets/images/destinations/halong-bay-aerial",
    gallery: ["assets/images/destinations/halong-bay-aerial", "assets/images/destinations/halong-bay-cruise"],
    intro: "Old Hanoi, the karst landscapes of Ninh Binh by bicycle and boat, and a night aboard a boutique cruise on Halong Bay — with Indian-friendly meals arranged.",
    highlights: ["Hanoi full-day city tour", "Ninh Binh: Hoa Lu, Trang An and Mua Cave with a bicycle ride", "Overnight Halong Bay cruise", "Indian-friendly meals arranged during the programme"],
    accommodation: [
      { place: "Hanoi", detail: "4 nights — Chalcedony Hotel (4★)" },
      { place: "Halong Bay", detail: "1 night — Cosy Boutique Cruise (4★)" }
    ],
    inclusions: [
      "Private airport pick-up & drop (7-seater)",
      "4 nights' hotel in Hanoi — Chalcedony Hotel (4★)",
      "1 night Halong Bay cruise — Cosy Boutique Cruise (4★)",
      "Hanoi full-day city tour (SIC limousine)",
      "Ninh Binh day trip: Hoa Lu – Trang An – Mua Cave with bicycle ride and buffet lunch (SIC limousine)",
      "Halong Bay overnight cruise with round-trip SIC shuttle bus",
      "Indian-friendly meals arranged during the programme",
      "All transfers and sightseeing as mentioned in the itinerary"
    ],
    conditions: ["Minimum 2 travellers.", "Rates based on twin / double sharing.", "Rates subject to change without prior notice; rate of exchange subject to change.", "Not valid during blackout periods / stop-sale dates."]
  },
  {
    id: "coast-to-city-da-nang-ho-chi-minh",
    title: "Coast to City: Da Nang & Ho Chi Minh Highlights",
    subtitle: "Golden Bridge, Hoi An and the Mekong",
    type: "outbound",
    destination: "Vietnam",
    countries: ["Vietnam"],
    route: ["Da Nang", "Hoi An", "Ba Na Hills", "Ho Chi Minh City", "My Tho"],
    nights: 5, days: 6,
    categories: ["cultural"],
    featured: false,
    validUntil: "2026-10-30",
    image: "assets/images/destinations/golden-bridge-ba-na-hills",
    gallery: ["assets/images/destinations/golden-bridge-ba-na-hills", "assets/images/destinations/golden-bridge-mist"],
    intro: "Central Vietnam's coast and heritage — Hoi An Ancient Town and the Golden Bridge at Ba Na Hills — followed by Ho Chi Minh City, the Cu Chi Tunnels and a boat ride in My Tho.",
    highlights: ["Hoi An Ancient Town and Cam Thanh Village", "Ba Na Hills, the Golden Bridge and round-trip cable car", "Cu Chi Tunnels", "Boat ride in My Tho"],
    accommodation: [{ place: "Da Nang & Ho Chi Minh City", detail: "Superior 4★ hotels" }],
    inclusions: [
      "Private transfers throughout the trip",
      "English-speaking guide",
      "Half-day Da Nang city tour",
      "Visit to Cam Thanh Village and Hoi An Ancient Town",
      "Ba Na Hills & Golden Bridge with round-trip cable car (all games included except Wax Museum, Debay Wine Cellar, Roller Coaster, 10D Movie, prized games and indoor mountain climbing)",
      "Half-day Ho Chi Minh City tour",
      "Cu Chi Tunnels",
      "Mineral water: 2 bottles per tour day per person",
      "Boat ride in My Tho"
    ],
    exclusions: ["All international airport taxes", "Early check-in or late check-out", "Travel insurance", "E-visa or visa letter fees", "Optional tours", "Dessert, drinks & beverages during meals", "Personal expenses", "Other services not mentioned", "Compulsory tipping (per person, per day — rate depends on group size)"],
    conditions: ["Group sizes from 4 travellers up to 20+1.", "Rates based on twin/double sharing.", "Rates subject to change without prior notice; exchange rate fluctuations may apply.", "Not valid during blackout or stop-sale dates."]
  },
  {
    id: "phu-quoc-island-escape",
    title: "Phu Quoc Island Escape",
    subtitle: "Unwind in paradise, explore nature",
    type: "outbound",
    destination: "Vietnam",
    countries: ["Vietnam"],
    route: ["Phu Quoc"],
    nights: 4, days: 5,
    categories: ["beach", "family"],
    featured: false,
    validUntil: "2026-10-30",
    image: "assets/images/destinations/tropical-island-aerial",
    gallery: ["assets/images/destinations/tropical-island-aerial", "assets/images/destinations/phu-quoc-beach"],
    intro: "Turquoise water, a cable car over the islands and sunsets at Sunset Town — an easy island holiday in southern Vietnam.",
    highlights: ["VinWonders Safari experience", "4-Island tour by canoe + Hon Thom cable car", "Starfish Beach and Sunset Town"],
    accommodation: [{ place: "Phu Quoc", detail: "4 nights — VinHolidays Fiesta Phu Quoc or similar" }],
    inclusions: ["4 nights at VinHolidays Fiesta Phu Quoc or similar hotel", "Daily breakfast", "Private transfers throughout the trip", "English-speaking guide", "VinWonders Safari experience", "4-Island tour (canoe + Hon Thom cable car)", "Starfish Beach visit + Sunset Town"],
    conditions: ["Rates based on twin / double sharing.", "Rates subject to change without prior notice; rate of exchange subject to change.", "Not valid during blackout periods / stop-sale dates."]
  },
  {
    id: "splendors-of-phuket-krabi",
    title: "Splendors of Phuket & Krabi",
    subtitle: "Two destinations. Endless memories.",
    type: "outbound",
    destination: "Thailand",
    countries: ["Thailand"],
    route: ["Krabi", "Phuket"],
    nights: 4, days: 5,
    categories: ["beach"],
    featured: true,
    validUntil: "2026-10-30",
    travelDates: "May – October 2026",
    image: "assets/images/destinations/krabi-longtail-boats",
    gallery: ["assets/images/destinations/krabi-longtail-boats", "assets/images/destinations/railay-beach-krabi", "assets/images/destinations/phi-phi-lagoon"],
    intro: "Beaches, islands and adventure — two nights among Krabi's limestone cliffs, two nights in Phuket, with island-hopping by long-tail boat and speed boat.",
    highlights: ["Four Islands tour by long-tail boat with lunch", "Phi Phi Island tour by speed boat with lunch", "4★ resorts in Krabi and Phuket"],
    itinerary: [
      { day: 1, title: "Phuket Airport → Krabi", text: "Private transfer to your Krabi hotel.", stay: "Krabi" },
      { day: 2, title: "Four Islands Tour", text: "Four Islands tour by long-tail boat with lunch (national park fees excluded) — SIC basis.", stay: "Krabi" },
      { day: 3, title: "Krabi → Phuket", text: "Private transfer to your Phuket hotel.", stay: "Phuket" },
      { day: 4, title: "Phi Phi Islands", text: "Phi Phi Island tour by speed boat with lunch (national park fees excluded) — SIC basis.", stay: "Phuket" },
      { day: 5, title: "Departure", text: "Private transfer from your Phuket hotel to Phuket Airport." }
    ],
    accommodation: [
      { place: "Krabi", detail: "2 nights — Ananta Burin Resort Krabi or similar (4★, double/twin, breakfast)" },
      { place: "Phuket", detail: "2 nights — Casa Del M Resort Phuket or similar (4★, double/twin, breakfast)" }
    ],
    inclusions: ["4★ hotels, double/twin base category room with breakfast", "Private airport and inter-city transfers", "Four Islands tour with lunch (SIC)", "Phi Phi Island tour with lunch (SIC)"],
    exclusions: ["National park fees"],
    conditions: ["Travel Diaries reserves the right to withdraw this offer without prior notice.", "Rooms and rates are subject to availability.", "Rates are not valid during stop-sale and black-out dates.", "Stop-sale / peak season / black-out date surcharges are applicable."]
  },
  {
    id: "best-of-phuket",
    title: "Best of Phuket",
    subtitle: "Let's make memories in Phuket",
    type: "outbound",
    destination: "Thailand",
    countries: ["Thailand"],
    route: ["Phuket", "Phi Phi Islands"],
    nights: 3, days: 4,
    categories: ["beach"],
    featured: false,
    validUntil: "2026-10-31",
    travelDates: "May – October 2026",
    image: "assets/images/destinations/phi-phi-lagoon",
    gallery: ["assets/images/destinations/phi-phi-lagoon", "assets/images/destinations/phi-phi-longtail", "assets/images/destinations/thai-longtail-boat"],
    intro: "Three nights in Patong with the two Phuket essentials: a speed-boat day around the Phi Phi Islands and a city tour up to the Big Buddha.",
    highlights: ["Phi Phi Island tour by speed boat with lunch", "Phuket city tour with the Big Buddha", "Private airport transfers"],
    itinerary: [
      { day: 1, title: "Arrival", text: "Phuket Airport to Phuket hotel — private transfer.", stay: "Phuket" },
      { day: 2, title: "Phi Phi Islands", text: "Phi Phi Island tour by speed boat with lunch (excluding national park fees) — SIC basis.", stay: "Phuket" },
      { day: 3, title: "Phuket City & Big Buddha", text: "Phuket city tour with the Big Buddha — SIC basis.", stay: "Phuket" },
      { day: 4, title: "Departure", text: "Phuket hotel to Phuket Airport — private transfer." }
    ],
    accommodation: [{ place: "Phuket", detail: "3 nights — Patong Lodge Hotel Phuket or similar (3★, double/twin base category room with breakfast)" }],
    inclusions: ["3★ hotel with breakfast", "Private airport transfers", "Phi Phi Island tour with lunch (SIC)", "Phuket city tour with Big Buddha (SIC)"],
    exclusions: ["National park fees"],
    conditions: ["Travel Diaries has the right to withdraw this offer without prior notice.", "Rooms and rates are subject to availability.", "Rates are not valid during stop-sale and black-out dates.", "Stop-sale / peak season / black-out date surcharges are applicable."]
  },
  {
    id: "best-of-thailand",
    title: "Best of Thailand",
    subtitle: "2 nights Pattaya & 2 nights Bangkok",
    type: "outbound",
    destination: "Thailand",
    countries: ["Thailand"],
    route: ["Pattaya", "Coral Island", "Bangkok"],
    nights: 4, days: 5,
    categories: ["beach", "family"],
    featured: false,
    validUntil: "2026-10-31",
    travelDates: "April – October 2026",
    image: "assets/images/destinations/wat-arun-detail",
    gallery: ["assets/images/destinations/wat-arun-detail", "assets/images/destinations/thai-longtail-boat"],
    intro: "Pattaya's beaches and the Alcazar show, a speed boat to Coral Island, then Bangkok's temples and a dinner cruise on the Chao Phraya.",
    highlights: ["Alcazar Show (standard seat)", "Coral Island by speed boat with Indian lunch", "Chao Phraya Princess dinner cruise with Indian menu", "Bangkok city tour: Golden & Mini Reclining Buddha"],
    itinerary: [
      { day: 1, title: "Bangkok Airport → Pattaya", text: "Private transfer to your Pattaya hotel, then the evening Alcazar Show (standard seat, private transfer).", stay: "Pattaya" },
      { day: 2, title: "Coral Island", text: "Coral Island tour by speed boat with Indian lunch (SIC — seat-in-coach).", stay: "Pattaya" },
      { day: 3, title: "Pattaya → Bangkok", text: "Private transfer to Bangkok, then the Chao Phraya Princess dinner cruise with Indian menu (SIC).", stay: "Bangkok" },
      { day: 4, title: "Bangkok City Tour", text: "Golden & Mini Reclining Buddha, with a gems gallery visit (SIC).", stay: "Bangkok" },
      { day: 5, title: "Departure", text: "Bangkok hotel to Bangkok Airport — private transfer." }
    ],
    accommodation: [
      { place: "Pattaya", detail: "2 nights — Aiyara Grand Hotel Pattaya or similar (double/twin with breakfast)" },
      { place: "Bangkok", detail: "2 nights — Bangkok Palace Hotel or similar (double/twin with breakfast)" }
    ],
    inclusions: ["Hotels with breakfast (double/twin)", "Private airport and inter-city transfers", "Alcazar Show", "Coral Island tour with lunch", "Chao Phraya Princess dinner cruise", "Bangkok city tour"],
    conditions: ["Travel Diaries reserves the right to withdraw this offer without prior notice.", "Rooms and rates are subject to availability.", "Rates are not valid during stop-sale and black-out dates.", "Stop-sale / peak season / black-out date surcharges are applicable."]
  },
  {
    id: "bangkok-city-break",
    title: "Bangkok City Break",
    subtitle: "3 nights in Bangkok",
    type: "outbound",
    destination: "Thailand",
    countries: ["Thailand"],
    route: ["Bangkok"],
    nights: 3, days: 4,
    categories: ["family"],
    featured: false,
    validUntil: "2026-10-31",
    travelDates: "April – October 2026",
    image: "assets/images/destinations/bangkok-riverside-temple",
    gallery: ["assets/images/destinations/bangkok-riverside-temple", "assets/images/destinations/wat-arun-sunset"],
    intro: "A compact Bangkok break with Safari World & Marine Park and the city's great temples — and an optional dinner cruise on the river.",
    highlights: ["Safari World & Marine Park with lunch", "Bangkok City Tour: Golden & Mini Reclining Buddha", "Optional Chao Phraya Princess dinner cruise"],
    itinerary: [
      { day: 1, title: "Arrival", text: "Bangkok Airport to Bangkok hotel — private transfer.", stay: "Bangkok" },
      { day: 2, title: "Safari World & Marine Park", text: "With lunch (SIC basis). Note: closed on Mondays.", stay: "Bangkok" },
      { day: 3, title: "Bangkok City Tour", text: "Golden & Mini Reclining Buddha, with a gems gallery (SIC basis).", stay: "Bangkok" },
      { day: 4, title: "Departure", text: "Bangkok hotel to Bangkok Airport — private transfer." }
    ],
    accommodation: [{ place: "Bangkok", detail: "3 nights — Pratunam Residence Hotel Bangkok / The Platinum Suite Hotel Bangkok or similar (3★, double/twin with breakfast)" }],
    inclusions: ["3★ hotel with breakfast", "Private airport transfers", "Safari World & Marine Park with lunch", "Bangkok city tour"],
    optional: ["Chao Phraya Princess Dinner Cruise (Indian menu) on SIC basis — ask us for the supplement"],
    conditions: ["Travel Diaries reserves the right to withdraw this offer without prior notice.", "Rooms and rates are subject to availability.", "Rates are not valid during stop-sale and black-out dates.", "Stop-sale / peak season / black-out date surcharges are applicable."]
  },
  {
    id: "kuala-lumpur-escapes",
    title: "Kuala Lumpur Escapes",
    subtitle: "Round ticket included",
    type: "outbound",
    destination: "Malaysia",
    countries: ["Malaysia"],
    route: ["Kuala Lumpur", "Batu Caves", "Genting Highlands"],
    nights: 3, days: 4,
    categories: ["family"],
    featured: false,
    validUntil: "2026-10-30",
    image: "assets/images/destinations/petronas-towers-fountain",
    gallery: ["assets/images/destinations/petronas-towers-fountain", "assets/images/destinations/kuala-lumpur-night"],
    intro: "Kuala Lumpur with return air tickets included — a private city tour, Batu Caves and the Genting Highlands by cable car.",
    highlights: ["Round air ticket included", "Half-day Kuala Lumpur city tour (private)", "Genting Highlands with 2-way cable car and Batu Caves photo stop"],
    itinerary: [
      { day: 1, title: "Arrival", text: "Arrival at KLIA airport and private transfer to the hotel.", stay: "Kuala Lumpur" },
      { day: 2, title: "City Tour", text: "Half-day Kuala Lumpur city tour (private basis).", stay: "Kuala Lumpur" },
      { day: 3, title: "Genting Highlands", text: "Genting Highlands tour en route to Batu Caves (20-minute photo stop) and 2-way cable car (private basis).", stay: "Kuala Lumpur" },
      { day: 4, title: "Departure", text: "Transfer to KLIA (private basis)." }
    ],
    inclusions: ["Round air ticket", "Private airport transfers", "Half-day city tour (private)", "Genting Highlands tour with 2-way cable car (private)"],
    optional: ["KL Tower observation deck ticket", "Meals (without transfer)"],
    exclusions: ["Visa fee", "Tourism tax"],
    conditions: ["Travel Diaries reserves the right to withdraw this offer without prior notice.", "Rooms and rates are subject to availability.", "Rates are not valid during stop-sale and black-out dates.", "Stop-sale / peak season / black-out date surcharges are applicable."]
  },
  {
    id: "simply-singapore",
    title: "Simply Singapore",
    subtitle: "Sentosa, cable cars and Wings of Time",
    type: "outbound",
    destination: "Singapore",
    countries: ["Singapore"],
    route: ["Singapore", "Sentosa"],
    nights: 2, days: 3,
    categories: ["family"],
    featured: false,
    validUntil: "2026-07-30",
    image: "assets/images/destinations/singapore-marina-bay-sands",
    gallery: ["assets/images/destinations/singapore-marina-bay-sands", "assets/images/destinations/singapore-supertrees", "assets/images/destinations/singapore-skyline-twilight"],
    intro: "A short, sweet Singapore escape centred on a full day at Sentosa — cable car, Sky Helix and the Wings of Time night show.",
    highlights: ["Sentosa — Mount Faber 4-in-1", "1-way cable car", "Wings of Time show", "Sky Helix (ticket only)"],
    itinerary: [
      { day: 1, title: "Arrival", text: "Arrival at Changi Airport and transfer to the hotel (private basis).", stay: "Singapore" },
      { day: 2, title: "Sentosa", text: "Sentosa — MT 4-in-1 + 1-way cable car + Wings of Time (SIC basis) + Sky Helix (ticket only).", stay: "Singapore" },
      { day: 3, title: "Departure", text: "Check out and transfer to Changi Airport (private basis)." }
    ],
    accommodation: [{ place: "Singapore", detail: "2 nights at a 3★ hotel with daily breakfast" }],
    inclusions: ["2 nights at a 3★ hotel", "Daily breakfast", "Private airport transfers", "Sentosa programme as listed"],
    conditions: ["Rooms and rates are subject to availability.", "Rates are not valid during stop-sale and blackout dates.", "Travel Diaries reserves the right to withdraw the offer without prior notice."]
  },
  {
    id: "malaysia-singapore-combined",
    title: "Malaysia + Singapore",
    subtitle: "Combined package",
    type: "outbound",
    destination: "Malaysia & Singapore",
    countries: ["Malaysia", "Singapore"],
    route: ["Kuala Lumpur", "Singapore"],
    categories: ["family"],
    featured: false,
    image: "assets/images/destinations/singapore-skyline-twilight",
    gallery: ["assets/images/destinations/singapore-skyline-twilight", "assets/images/destinations/kuala-lumpur-night"],
    intro: "Two of Asia's great cities in one journey — Kuala Lumpur's Petronas Towers and Singapore's Marina Bay. Tell us your dates and we will build the itinerary around you.",
    highlights: ["Kuala Lumpur and Singapore in one trip", "Tailored duration and hotel choice"],
    conditions: ["Itinerary, duration and inclusions are tailored on request."]
  },
  {
    id: "canada-usa-combined",
    title: "Canada + USA",
    subtitle: "Combined package",
    type: "outbound",
    destination: "Canada & USA",
    countries: ["Canada", "United States"],
    route: ["Canada", "USA"],
    categories: [],
    featured: false,
    image: "assets/images/services/flight-sunset",
    gallery: ["assets/images/services/flight-sunset", "assets/images/services/flight-above-clouds"],
    intro: "A combined North America holiday across Canada and the United States, planned around your interests, dates and visa requirements.",
    highlights: ["Canada and the USA in one trip", "Tailored duration and hotel choice"],
    conditions: ["Itinerary, duration and inclusions are tailored on request."]
  }
];
