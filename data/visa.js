/* ==========================================================================
   VISA INFORMATION
   Only details confirmed by Travel Diaries' own visa posters and requirement
   documents are filled in. Everything else is marked as awaiting confirmation.

   HOW TO EDIT
   - status: "available"  → the card shows the visa options and an enquiry button
             "pending"    → the card shows "Details coming soon" (no service is claimed)
   - Leave a field as null to show "Awaiting confirmation".
   - fee: stored for internal reference only. Fees are NOT displayed while
          TD.visaSettings.showFees is false.
   - documents: list of strings. checklist: optional downloadable PDF.
   ========================================================================== */
window.TD = window.TD || {};

TD.visaSettings = {
  showFees: false,          // set to true to display the "fee" field on each visa option
  lastReviewed: "2026-12-14" // update whenever you review this information
};

TD.visas = [
  {
    country: "India", code: "in", region: "South Asia",
    status: "available",
    image: "assets/images/services/travel-documents",
    options: [
      { category: "India visa", entry: "Single entry", duration: "30 days", validity: null, processing: null, fee: "LKR 10,500 (poster, Nov 2026)" },
      { category: "India visa", entry: "Multiple entry", duration: "1 year", validity: null, processing: null, fee: "LKR 12,500 (poster, Nov 2026)" },
      { category: "e-Visa and sticker visa applications", entry: null, duration: null, validity: null, processing: null, fee: null }
    ],
    documents: [
      "Passport bio-page scan copy",
      "Father's name and place of birth",
      "Mother's name and place of birth",
      "Spouse's name and place of birth (if applicable)",
      "Applicant's company name and address",
      "Residential address and contact number",
      "Emergency contact name and number",
      "Details of school / college / university",
      "For sticker visas also: 2 photos (2×2 in, white background), ID copy, children's names and dates of birth, countries travelled to in the last 10 years, all original passports, and a police report for any lost passport"
    ],
    checklists: [
      { label: "India e-Visa requirements (PDF)", file: "assets/docs/india-evisa-requirements.pdf" },
      { label: "India sticker visa requirements (PDF)", file: "assets/docs/india-sticker-visa-requirements.pdf" }
    ],
    procedure: [
      "Send us the completed requirements checklist and your passport bio-page.",
      "Our team prepares and reviews the application form with you.",
      "We submit the application and keep you updated until a decision is issued."
    ],
    conditions: ["Please let us know if you have experienced any Indian visa refusals in the past."]
  },
  {
    country: "Thailand", code: "th", region: "South-East Asia",
    status: "available",
    image: "assets/images/destinations/wat-arun-sunset",
    options: [
      { category: "Thailand visa (e-Visa)", entry: "Single entry", duration: "3 months", validity: null, processing: null, fee: "LKR 15,000 (poster, Nov 2026)" }
    ],
    documents: [
      "Biodata page of passport or travel document",
      "Photograph taken within the last six months",
      "Document indicating current location (e.g. valid visa, receipts / proof of payment of airline tickets or accommodation)",
      "Travel booking confirmation",
      "Proof of accommodation in Thailand (e.g. hotel bookings or an invitation letter from family / friends in Thailand)",
      "Financial evidence of no less than 20,000 THB (e.g. bank statements for the last three months, or a sponsorship letter)"
    ],
    checklists: [{ label: "Thailand e-Visa requirements (PDF)", file: "assets/docs/thailand-evisa-requirements.pdf" }],
    procedure: [
      "Share the documents on the checklist with our team.",
      "We complete the e-Visa application with you and check every upload.",
      "We follow up until your e-Visa is issued."
    ],
    conditions: []
  },
  {
    country: "Malaysia", code: "my", region: "South-East Asia",
    status: "available",
    image: "assets/images/destinations/petronas-towers",
    options: [
      { category: "Visa — normal service", entry: "Single entry", duration: "30 days", validity: null, processing: null, fee: "LKR 12,500 (poster, Nov 2026)" },
      { category: "Visa — one-day service", entry: "Single entry", duration: "30 days", validity: null, processing: "One-day service", fee: "LKR 31,000 (poster, Nov 2026)" }
    ],
    documents: null, checklists: [], procedure: null, conditions: []
  },
  {
    country: "United Arab Emirates", code: "ae", region: "Middle East", label: "UAE (Dubai)",
    status: "available",
    image: "assets/images/destinations/dubai-burj-khalifa-skyline",
    options: [
      { category: "Dubai visit visa", entry: null, duration: "30 days", validity: null, processing: null, fee: "LKR 32,000 (poster, Nov 2026)" }
    ],
    documents: null, checklists: [], procedure: null, conditions: []
  },
  {
    country: "China", code: "cn", region: "East Asia",
    status: "available",
    image: "assets/images/destinations/great-wall-of-china",
    options: [
      { category: "Visa", entry: "Single entry", duration: "15 days", validity: null, processing: null, fee: "LKR 27,000 (poster, Nov 2026)" }
    ],
    documents: null, checklists: [], procedure: null, conditions: []
  },
  /* ---- Structure ready — awaiting confirmation from Travel Diaries ---- */
  { country: "Saudi Arabia", code: "sa", region: "Middle East", status: "pending", image: "assets/images/services/airport-terminal", options: [], documents: null, checklists: [], procedure: null, conditions: [] },
  { country: "Oman", code: "om", region: "Middle East", status: "pending", image: "assets/images/services/flight-above-clouds", options: [], documents: null, checklists: [], procedure: null, conditions: [] },
  { country: "Singapore", code: "sg", region: "South-East Asia", status: "pending", image: "assets/images/destinations/singapore-supertrees", options: [], documents: null, checklists: [], procedure: null, conditions: [] },
  { country: "Vietnam", code: "vn", region: "South-East Asia", status: "pending", image: "assets/images/destinations/halong-bay-cruise", options: [], documents: null, checklists: [], procedure: null, conditions: [] }
];
