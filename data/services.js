/* ==========================================================================
   SERVICES — the six core Travel Diaries services (from the existing website).
   To add a service, copy one block and change the fields.
   image: path without the "-lg.webp" / "-md.webp" suffix.
   ========================================================================== */
window.TD = window.TD || {};

TD.services = [
  {
    id: "flights",
    title: "Flight Bookings",
    short: "Affordable domestic and international flights with the best routes and prices.",
    description:
      "We search across carriers to find the routes, connections and fares that suit your plans — whether it is a quick regional hop or a long-haul journey with multiple stops. Our team handles changes and reissues, so you are never left on hold with an airline.",
    points: ["Domestic and international tickets", "Route and connection planning", "Group and family bookings", "Help with date changes"],
    image: "assets/images/services/flight-above-clouds",
    icon: "plane"
  },
  {
    id: "holidays",
    title: "Holiday Packages",
    short: "Customised packages for families, couples, groups and solo travellers.",
    description:
      "From island escapes in Sri Lanka to city breaks across Asia, the Middle East and Europe, our holiday packages bring together stays, sightseeing and transfers in one carefully paced itinerary — and every one can be tailored to your dates and style.",
    points: ["Inbound Sri Lanka tours", "Outbound holidays worldwide", "Tailor-made itineraries", "Families, couples and groups"],
    image: "assets/images/destinations/maldives-island-resort",
    icon: "suitcase"
  },
  {
    id: "transfers",
    title: "Airport Transfers & Tours",
    short: "Reliable pickups and well-organised guided tours for every destination.",
    description:
      "A friendly welcome at arrivals, a comfortable private vehicle and an experienced driver — then guided touring planned around opening hours, travel times and the best light of the day.",
    points: ["Private airport pickups and drops", "Chauffeur-driven touring", "Guided excursions", "Day tours and multi-day circuits"],
    image: "assets/images/sri-lanka/hill-country-railway",
    icon: "car"
  },
  {
    id: "hotels",
    title: "Hotel Reservations",
    short: "Handpicked stays ranging from budget-friendly hotels to luxury resorts.",
    description:
      "City hotels, beach resorts, boutique bungalows in the hills — we match the stay to the trip, and confirm room types, meal plans and special requests directly so there are no surprises at check-in.",
    points: ["Budget to luxury", "Beach resorts and city hotels", "Meal plans confirmed", "Honest recommendations"],
    image: "assets/images/hotels/beachfront-pool-palms",
    icon: "bed"
  },
  {
    id: "visa",
    title: "Visa Assistance",
    short: "Professional guidance and support to make the visa process stress-free.",
    description:
      "Our team guides you through forms, document checklists and submission so your application is complete the first time. We currently assist with visas for destinations including India, Thailand, Malaysia, the UAE and China.",
    points: ["Document checklists", "Form-filling support", "Application submission guidance", "Status follow-up"],
    image: "assets/images/services/travel-documents",
    icon: "passport",
    link: "visa.html"
  },
  {
    id: "corporate",
    title: "Corporate Travel",
    short: "Efficient travel planning solutions for businesses and organisations.",
    description:
      "Meetings, conferences, incentive trips and team travel — we coordinate flights, hotels and ground transport for organisations, with a single point of contact who understands your schedule.",
    points: ["Business flights and hotels", "Conference and event travel", "Incentive and group trips", "One point of contact"],
    image: "assets/images/services/corporate-travellers",
    icon: "briefcase"
  }
];
