/* ==========================================================================
   SITE SETTINGS — Travel Diaries Pvt Ltd
   Edit company details here once; every page reads from this file.
   ========================================================================== */
window.TD = window.TD || {};

TD.site = {
  name: "Travel Diaries",
  legalName: "Travel Diaries Pvt Ltd",
  tagline: "Your Journey, Our Priority",
  url: "https://traveldiaries.lk",

  /* Short description used in the footer and about sections (from the existing website). */
  description:
    "Travel Diaries Pvt Ltd is a full-service travel company dedicated to creating seamless, stress-free and extraordinary travel experiences. We specialise in personalised travel solutions tailored to your needs and budget.",

  /* ---- Contact details (as published on the existing website) ---- */
  address: "85/1 B, Dutugamunu Street, Kohuwala, Sri Lanka",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=85%2F1+B+Dutugamunu+Street+Kohuwala+Sri+Lanka",
  email: "info@traveldiaries.lk",
  phones: [
    { label: "+94 722 666 800", tel: "+94722666800" },
    { label: "+94 777 666 800", tel: "+94777666800" },
    { label: "+94 777 900 003", tel: "+94777900003" }
  ],

  /* WhatsApp number in international format, digits only.
     ⚠ PLEASE CONFIRM: the old website had no WhatsApp link configured.
     +94 777 666 800 is used here because it is the "Book now" number on the latest package posters. */
  whatsapp: "94777666800",

  social: [
    { name: "Instagram", handle: "@traveldiaries.sl_", url: "https://www.instagram.com/traveldiaries.sl_/", icon: "instagram" },
    { name: "TikTok", handle: "@traveldiaries.sl", url: "https://www.tiktok.com/@traveldiaries.sl?_r=1&_t=ZS-97QVtYCz3kC", icon: "tiktok" },
    { name: "Facebook", handle: "Travel Diaries", url: "https://www.facebook.com/share/1HCBMUeV25/?mibextid=wwXIfr", icon: "facebook" }
  ],

  /* ---- Enquiry delivery ----
     The site is static (GitHub Pages), so enquiries are sent through WhatsApp or the visitor's email app.
     To also receive form submissions by email automatically, create a free form endpoint
     (e.g. Formspree or Getform) and paste its URL below. Leave empty to disable. */
  formEndpoint: "",

  /* Company values (from the existing website) */
  values: [
    { title: "Personalized Planning", text: "Trips built around your dates, budget and travel style — never one-size-fits-all.", icon: "compass" },
    { title: "Trusted Support", text: "Experienced consultants available when you need them, before and during your journey.", icon: "shield" },
    { title: "Easy Booking", text: "Simple, efficient and clear — from first quote to final confirmation.", icon: "check" }
  ]
};
