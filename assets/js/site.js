/* ==========================================================================
   Travel Diaries — shared site script
   - renders header, mobile menu, footer and floating WhatsApp button
   - image helper, icons, reveal/parallax animations, lazy hero video
   - enquiry forms: validation, spam protection, delivery via WhatsApp / email
   Requires data/site.js to be loaded first.
   ========================================================================== */
(function () {
  "use strict";
  var TD = (window.TD = window.TD || {});
  var S = TD.site || {};
  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  doc.documentElement.classList.remove("no-js");
  doc.documentElement.classList.add("js");

  /* ------------------------------------------------------------ helpers */
  TD.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  TD.qs = function (name) { return new URLSearchParams(location.search).get(name); };
  TD.byId = function (list, id) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i]; return null; };

  /* Responsive image. `path` has no suffix: we serve path-md.webp / path-lg.webp */
  TD.img = function (path, alt, opts) {
    opts = opts || {};
    if (!path) return "";
    var sizes = opts.sizes || "(max-width: 760px) 100vw, 50vw";
    var lazy = opts.eager ? 'fetchpriority="high"' : 'loading="lazy"';
    return '<img src="' + path + '-md.webp" srcset="' + path + "-md.webp 820w, " + path + '-lg.webp 1920w" sizes="' + sizes +
      '" alt="' + TD.esc(alt || "") + '" width="' + (opts.w || 820) + '" height="' + (opts.h || 547) + '" decoding="async" ' + lazy +
      (opts.cls ? ' class="' + opts.cls + '"' : "") + ">";
  };

  /* ------------------------------------------------------------ icons */
  var P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "arrow-ur": '<path d="M7 17 17 7M8 7h9v9"/>',
    plane: '<path d="M10.2 13.8 3 11l1.4-1.4 8.4 1.1 4.6-4.6a2 2 0 0 1 2.8 2.8l-4.6 4.6 1.1 8.4L15.3 23l-2.8-7.2"/><path d="m6 18-3 1 1-3"/>',
    suitcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    car: '<path d="M5 17h14M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M3 17v-4l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v4"/><path d="M3 13h18"/>',
    bed: '<path d="M3 18V6M21 18v-5a3 3 0 0 0-3-3h-8v8M3 14h18"/><circle cx="7" cy="11" r="2"/>',
    passport: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M9 17h6"/>',
    briefcase: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M9 7V5h6v2M2.5 12.5c6 2.5 13 2.5 19 0"/>',
    compass: '<circle cx="12" cy="12" r="9.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    shield: '<path d="M12 2.8 4.5 5.6v5.6c0 4.8 3.2 8.6 7.5 10 4.3-1.4 7.5-5.2 7.5-10V5.6z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9.5"/><path d="m8 12.4 2.7 2.7L16 9.6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    "x-circle": '<circle cx="12" cy="12" r="9.5"/><path d="m9 9 6 6M15 9l-6 6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    phone: '<path d="M5 3.5h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.8 6.8l1.4-2.2 4.3 1.7V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/>',
    clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3.5 2"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.5"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.8 6 3.8 9.5s-1.2 6.7-3.8 9.5c-2.6-2.8-3.8-6-3.8-9.5S9.4 5.3 12 2.5z"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    map: '<path d="m9 4-6 2.5v14L9 18l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v14M15 6.5v14"/>',
    leaf: '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19 13 11"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    play: '<circle cx="12" cy="12" r="9.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
    camera: '<path d="M3 8.5a2 2 0 0 1 2-2h2.2L9 4h6l1.8 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.8"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    "chevron-l": '<path d="m15 6-6 6 6 6"/>'
  };
  var BRAND = {
    whatsapp: '<path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2.1 22l5.16-1.35A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.06.8.82-2.98-.2-.31a8.22 8.22 0 1 1 6.92 3.82zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.56c.13.16 1.75 2.67 4.24 3.75 1.58.68 2.2.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/>',
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>',
    facebook: '<path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/>',
    tiktok: '<path d="M16.6 0h-4v16.3a3.4 3.4 0 1 1-2.4-3.3V8.9a7.5 7.5 0 1 0 6.4 7.4V8a9.5 9.5 0 0 0 5.4 1.7v-4A5.5 5.5 0 0 1 16.6 0z"/>'
  };
  TD.icon = function (name, cls) {
    if (BRAND[name]) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : "") + ">" + BRAND[name] + "</svg>";
    return '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || P.sparkle) + "</svg>";
  };
  // hydrate <i data-icon="name"></i> placeholders in static HTML
  TD.hydrateIcons = function (root) {
    (root || doc).querySelectorAll("[data-icon]").forEach(function (el) {
      el.outerHTML = TD.icon(el.getAttribute("data-icon"), el.getAttribute("data-icon-class"));
    });
  };

  /* ------------------------------------------------------------ WhatsApp / email */
  TD.waLink = function (msg) {
    return "https://wa.me/" + (S.whatsapp || "") + (msg ? "?text=" + encodeURIComponent(msg) : "");
  };
  TD.mailLink = function (subject, body) {
    return "mailto:" + (S.email || "") + "?subject=" + encodeURIComponent(subject || "Travel enquiry") + (body ? "&body=" + encodeURIComponent(body) : "");
  };

  /* ------------------------------------------------------------ packages helpers */
  TD.today = function () { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  TD.pkgExpired = function (p) {
    if (!p || !p.validUntil) return false;
    var parts = p.validUntil.split("-");
    return new Date(+parts[0], +parts[1] - 1, +parts[2]) < TD.today();
  };
  TD.pkgDuration = function (p) { return p.nights ? p.nights + " Nights / " + p.days + " Days" : p.days ? p.days + " Days" : ""; };
  TD.pkgCard = function (p) {
    var cats = TD.packageCategories || {};
    var badges = '<span class="badge ' + (p.type === "inbound" ? "badge--forest" : "") + '">' + (p.type === "inbound" ? "Sri Lanka" : TD.esc(p.destination)) + "</span>";
    if (TD.pkgExpired(p)) badges += '<span class="badge badge--muted">Seasonal — ask for new dates</span>';
    var route = (p.route || []).slice(0, 6).join(" · ");
    return '<article class="pkg-card reveal">' +
      '<a href="package?id=' + encodeURIComponent(p.id) + '" class="img-cover" aria-hidden="true" tabindex="-1">' + TD.img(p.image, "", { sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" }) +
      '<div class="pkg-card__badges">' + badges + "</div></a>" +
      '<div class="pkg-card__body"><div class="pkg-card__meta"><span>' + TD.icon("moon") + TD.esc(TD.pkgDuration(p)) + "</span>" +
      ((p.categories || []).length ? "<span>" + TD.icon("compass") + TD.esc((p.categories || []).map(function (c) { return (cats[c] && cats[c].label.replace(/ (Holidays|Tours|Packages)$/, "")) || c; }).slice(0, 2).join(", ")) + "</span>" : "") +
      "</div><h3><a href=\"package?id=" + encodeURIComponent(p.id) + '">' + TD.esc(p.title) + "</a></h3>" +
      (p.subtitle ? '<p class="pkg-card__sub">' + TD.esc(p.subtitle) + "</p>" : "") +
      (route ? '<p class="pkg-card__route">' + TD.esc(route) + "</p>" : "") +
      '<div class="pkg-card__foot"><span class="pkg-card__price"><strong>Enquire for pricing</strong>Personalised quotation</span>' +
      '<a class="btn btn--ghost btn--sm" href="package?id=' + encodeURIComponent(p.id) + '" aria-label="View details: ' + TD.esc(p.title) + '">Details</a></div></div></article>';
  };

  /* Packages that visit a destination (Sri Lanka place or international destination) */
  var COUNTRY_ALIAS = { dubai: ["United Arab Emirates"], bali: ["Indonesia"], europe: ["France", "Switzerland", "Germany", "Italy", "Europe"] };
  TD.packagesFor = function (d) {
    var pk = TD.packages || [];
    if (d.lat != null) {
      var n = d.name.toLowerCase();
      return pk.filter(function (p) {
        if (p.type !== "inbound") return false;
        var hay = (p.route || []).join(" ") + " " + (p.itinerary || []).map(function (x) { return x.title + " " + x.text; }).join(" ");
        return hay.toLowerCase().indexOf(n) > -1;
      });
    }
    var names = COUNTRY_ALIAS[d.id] || [d.name];
    return pk.filter(function (p) { return (p.countries || []).some(function (c) { return names.indexOf(c) > -1; }); });
  };

  TD.fmtDate = function (iso) {
    var p = (iso || "").split("-");
    if (p.length < 3) return iso || "";
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  };
  TD.postCard = function (a) {
    return '<a class="post-card reveal" href="article?id=' + encodeURIComponent(a.id) + '"><div class="img-cover">' +
      TD.img(a.image, "", { sizes: "(max-width: 640px) 100vw, 33vw" }) + '</div><div class="post-card__meta"><span>' + TD.esc(a.category) +
      "</span><span>" + a.readMinutes + " min read</span></div><h3>" + TD.esc(a.title) + "</h3><p>" + TD.esc(a.excerpt) + "</p></a>";
  };

  /* ------------------------------------------------------------ header / footer */
  var NAV = [
    { href: "home", label: "Home", key: "home" },
    { href: "destinations", label: "Destinations", key: "destinations" },
    { href: "packages", label: "Tour Packages", key: "packages" },
    { href: "visa", label: "Visa Assistance", key: "visa" },
    { href: "services", label: "Our Services", key: "services" },
    { href: "about", label: "About Us", key: "about" },
    { href: "contact", label: "Contact Us", key: "contact" }
  ];
  var page = doc.body.getAttribute("data-page") || "";
  var navKey = doc.body.getAttribute("data-nav") || page;

  function brand(light) {
    return '<a class="brand" href="home" aria-label="Travel Diaries — home">' +
      '<img class="brand-light" src="assets/images/brand/td-mark-ivory.png" alt="" width="46" height="46">' +
      (light ? "" : '<img class="brand-dark" src="assets/images/brand/td-mark-green.png" alt="" width="46" height="46">') +
      '<span class="brand__text"><span class="brand__name">Travel Diaries</span><span class="brand__sub">Pvt Ltd · Sri Lanka</span></span></a>';
  }

  function renderHeader() {
    var mount = doc.getElementById("site-header");
    if (!mount) return;
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.key === navKey ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");
    mount.outerHTML =
      '<header class="site-header" id="top-header"><div class="container">' + brand() +
      '<nav class="main-nav" aria-label="Main"><ul>' + links + "</ul></nav>" +
      '<div class="header-cta"><a class="btn btn--sm" href="plan-your-trip">Plan Your Trip</a>' +
      '<button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav"><span></span></button></div>' +
      "</div></header>" +
      '<div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu" hidden>' +
      '<div class="mobile-nav__top">' + brand(true) + '<button class="mobile-nav__close" type="button" aria-label="Close menu">' + TD.icon("x") + "</button></div>" +
      '<nav aria-label="Mobile"><ul>' + links + '<li><a href="sri-lanka"' + (navKey === "sri-lanka" ? ' aria-current="page"' : "") + '>Discover Sri Lanka</a></li><li><a href="journal"' + (navKey === "journal" ? ' aria-current="page"' : "") + ">Travel Journal</a></li></ul></nav>" +
      '<div class="mobile-nav__foot"><a href="mailto:' + S.email + '">' + S.email + "</a>" +
      (S.phones || []).slice(0, 2).map(function (p) { return '<a href="tel:' + p.tel + '">' + p.label + "</a>"; }).join("") +
      '<a class="btn btn--gold" href="plan-your-trip">Plan Your Trip</a></div></div>';
  }

  function renderFooter() {
    var mount = doc.getElementById("site-footer");
    if (!mount) return;
    var social = (S.social || []).map(function (s) {
      return '<a href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + s.name + " " + s.handle + '">' + TD.icon(s.icon) + "</a>";
    }).join("");
    var services = (TD.services || [
      { id: "flights", title: "Flight Bookings" }, { id: "holidays", title: "Holiday Packages" }, { id: "transfers", title: "Airport Transfers" },
      { id: "hotels", title: "Hotel Reservations" }, { id: "visa", title: "Visa Assistance" }, { id: "corporate", title: "Corporate Travel" }
    ]).map(function (s) { return '<li><a href="' + (s.id === "visa" ? "visa" : "services#" + s.id) + '">' + TD.esc(s.title) + "</a></li>"; }).join("");
    mount.outerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div class="footer-brand">' + brand(true) + '<p class="footer-tagline">' + TD.esc(S.tagline) + "</p><p>" + TD.esc(S.description) + '</p><div class="socials">' + social + "</div></div>" +
      '<div><h3>Explore</h3><ul><li><a href="sri-lanka">Discover Sri Lanka</a></li><li><a href="destinations">Destinations</a></li><li><a href="packages">Tour Packages</a></li><li><a href="journal">Travel Journal</a></li><li><a href="plan-your-trip">Plan Your Trip</a></li><li><a href="about">About Us</a></li></ul></div>' +
      "<div><h3>Services</h3><ul>" + services + "</ul></div>" +
      '<div><h3>Contact</h3><ul class="footer-contact">' +
      "<li>" + TD.icon("pin") + '<a href="' + S.mapUrl + '" target="_blank" rel="noopener">' + TD.esc(S.address) + "</a></li>" +
      (S.phones || []).map(function (p) { return "<li>" + TD.icon("phone") + '<a href="tel:' + p.tel + '">' + p.label + "</a></li>"; }).join("") +
      "<li>" + TD.icon("mail") + '<a href="mailto:' + S.email + '">' + S.email + "</a></li>" +
      "<li>" + TD.icon("clock") + "<span>24/7 support for travellers</span></li></ul></div>" +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + TD.esc(S.legalName) + '. All rights reserved.</span><nav aria-label="Footer"><a href="credits">Photo &amp; video credits</a><a href="sitemap.xml">Sitemap</a><a href="contact">Contact</a></nav></div>' +
      "</div></footer>";
    appendAaaCredit();
  }

  /* ------------------------------------------------------------ AAA Digital Labs credit (added after the existing footer content) */
  var AAA_INSTAGRAM = "https://www.instagram.com/aaadigital.labs";
  var AAA_FACEBOOK = "https://www.facebook.com/share/1JWTVLeErs/?mibextid=wwXIfr";
  var AAA_LOGO_PATH = "M0 113.5C0 112.9 55.5 8.9 58.1 4.6L59.8 1.8 L61.3 4.1C62.7 6.4 78.8 35.8 93.9 63.8C100.9 76.8 101 77.1 99.5 80C97.5 83.8 95.9 84.6 88 85.4C66 87.8 30.9 98.9 6.3 111.4C1 114.1 -0 114.4 0 113.5ZM88 108C89.6 105.3 95.7 94.8 101.6 84.8C115.1 61.8 142.4 15.6 147.6 7.1C149.7 3.6 151.9 0.8 152.5 0.8C153.3 0.8 187.9 61.5 188 63.2C188 64 184.4 64.7 174.9 65.5L168.3 66.1 L160.3 51.3C155.9 43.2 151.9 36.5 151.5 36.5C150.5 36.5 125.6 79 126.3 79.6C126.5 79.8 131.8 78.7 138.1 77C153.7 72.9 170.5 70.2 184.8 69.4L196.8 68.7 L201 61.1C223.7 20.3 235.4 0 236 0.7C236.9 1.7 270.6 63.3 274.9 71.9C276.7 75.3 277.9 78.4 277.7 78.6C277.5 78.9 274.2 77.9 270.4 76.6C266.6 75.2 261.6 73.6 259.3 73C255.1 72 255 71.8 245.4 54.4C237.5 40 235.5 37.1 234.5 38.2C232.8 39.9 218 67.3 218 68.6C218 69.1 222.2 70.1 227.3 70.8C248.3 73.4 272.9 81.8 288.6 91.5C296 96.1 313.5 110.8 312.7 111.7C312.4 111.9 309.6 110.6 306.6 108.6C278.1 90.4 248.7 82.3 207.5 81.3C155.4 80 125.9 86.7 95.9 106.6C90.6 110.1 86 113 85.7 113C85.3 113 86.4 110.8 88 108ZM49.5 80.6C55 79.3 62.4 77.6 66 77.1C69.6 76.5 74 75.7 75.8 75.4L79.1 74.9 L69.8 56.9C64.7 47.1 60.3 39 59.9 39C58.8 39 36 81.6 36 83.5C36 83.9 36.8 83.9 37.8 83.6C38.7 83.3 44 82 49.5 80.6Z";
  function appendAaaCredit() {
    var box = doc.querySelector(".site-footer > .container");
    if (!box || box.querySelector(".aaa-credit")) return;
    var ext = ' target="_blank" rel="noopener noreferrer"';
    var logo = '<svg class="aaa-credit__logo" aria-hidden="true" focusable="false" viewBox="0 0 313 114"><path fill="currentColor" fill-rule="evenodd" d="' + AAA_LOGO_PATH + '"/></svg>';
    var ig = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>';
    var fb = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';
    box.insertAdjacentHTML("beforeend",
      '<div class="aaa-credit">' +
      '<span class="aaa-credit__by">Designed &amp; developed by</span>' +
      '<a class="aaa-credit__brand" href="' + AAA_INSTAGRAM + '"' + ext + ">" + logo + "<span>AAA Digital Labs</span></a>" +
      '<span class="aaa-credit__icons">' +
      '<a href="' + AAA_INSTAGRAM + '"' + ext + ' aria-label="AAA Digital Labs on Instagram">' + ig + "</a>" +
      '<a href="' + AAA_FACEBOOK + '"' + ext + ' aria-label="AAA Digital Labs on Facebook">' + fb + "</a>" +
      "</span></div>");
  }

  function renderWhatsApp() {
    if (!S.whatsapp || doc.body.hasAttribute("data-no-wa")) return;
    var msg = doc.body.getAttribute("data-wa") || "Hello Travel Diaries! I'd like some help planning a trip.";
    var el = doc.createElement("div");
    el.className = "wa-float";
    el.innerHTML = '<span class="wa-float__label">Chat with us on WhatsApp</span><a class="wa-float__btn" href="' + TD.waLink(msg) +
      '" target="_blank" rel="noopener" aria-label="Chat with Travel Diaries on WhatsApp">' + TD.icon("whatsapp") + "</a>";
    doc.body.appendChild(el);
    TD.setWhatsAppMessage = function (m) { el.querySelector("a").href = TD.waLink(m); };
  }

  /* ------------------------------------------------------------ nav behaviour */
  function initNav() {
    var header = doc.getElementById("top-header");
    var menu = doc.getElementById("mobile-nav");
    var toggle = header && header.querySelector(".nav-toggle");
    if (!header) return;
    var hasHero = !doc.body.classList.contains("no-hero");
    function onScroll() { header.classList.toggle("is-solid", !hasHero || window.scrollY > 40); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var lastFocus;
    function open() {
      lastFocus = doc.activeElement;
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
      doc.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      menu.querySelector(".mobile-nav__close").focus();
    }
    function close() {
      menu.classList.remove("is-open");
      doc.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      setTimeout(function () { menu.hidden = true; }, 400);
      if (lastFocus) lastFocus.focus();
    }
    toggle.addEventListener("click", open);
    menu.querySelector(".mobile-nav__close").addEventListener("click", close);
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) close();
      if (e.key === "Tab" && menu.classList.contains("is-open")) {
        var f = menu.querySelectorAll("a, button");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ------------------------------------------------------------ reveal + parallax */
  var io = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  TD.observe = function (root) {
    (root || doc).querySelectorAll(".reveal:not(.is-visible), .reveal-img:not(.is-visible)").forEach(function (el) {
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  };

  function initParallax() {
    if (reduceMotion) return;
    var items = [].slice.call(doc.querySelectorAll("[data-parallax]"));
    if (!items.length) return;
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
        var offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* Split a heading's words for the staggered entrance */
  function splitWords() {
    doc.querySelectorAll("[data-split]").forEach(function (el) {
      var i = 0;
      function walk(node) {
        [].slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = doc.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(" ")); return; }
              var w = doc.createElement("span"); w.className = "w";
              var inner = doc.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
              w.appendChild(inner); frag.appendChild(w);
            });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
        });
      }
      walk(el);
      el.classList.add("split-words");
    });
  }

  /* ------------------------------------------------------------ lazy background videos
     <video data-lazy-video data-mp4="..." data-webm="..." data-mobile="..." muted loop playsinline poster="...">
     Starts after the page has loaded, never on reduced-motion or data-saver connections. */
  function initVideos() {
    var vids = doc.querySelectorAll("video[data-lazy-video]");
    if (!vids.length) return;
    var conn = navigator.connection || {};
    if (reduceMotion || conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "")) return;
    function start(v) {
      if (v.dataset.started) return;
      v.dataset.started = "1";
      // Portrait phone screens get a portrait-cropped encode so the visible area stays sharp.
      var box = v.getBoundingClientRect();
      var portrait = window.matchMedia("(max-width: 900px)").matches && box.height > box.width;
      if (portrait && v.dataset.mobile) {
        v.insertAdjacentHTML("beforeend", '<source src="' + v.dataset.mobile + '" type="video/mp4">');
      } else {
        if (v.dataset.webm) v.insertAdjacentHTML("beforeend", '<source src="' + v.dataset.webm + '" type="video/webm">');
        if (v.dataset.mp4) v.insertAdjacentHTML("beforeend", '<source src="' + v.dataset.mp4 + '" type="video/mp4">');
      }
      v.muted = true;
      v.addEventListener("playing", function () { v.classList.add("is-playing"); }, { once: true });
      v.load();
      var p = v.play();
      if (p && p.catch) p.catch(function () { /* autoplay blocked: poster image stays visible */ });
    }
    var vio = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { start(e.target); vio.unobserve(e.target); } });
    }, { rootMargin: "200px" }) : null;
    function go() { vids.forEach(function (v) { if (vio) vio.observe(v); else start(v); }); }
    if (doc.readyState === "complete") setTimeout(go, 300); else window.addEventListener("load", function () { setTimeout(go, 300); });
  }

  /* ------------------------------------------------------------ lightbox */
  TD.lightbox = function (images, index) {
    var lb = doc.querySelector(".lightbox");
    if (!lb) {
      lb = doc.createElement("div");
      lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image viewer");
      lb.innerHTML = '<img alt=""><button class="lb-close" type="button" aria-label="Close">' + TD.icon("x") + '</button><button class="lb-prev" type="button" aria-label="Previous image">' + TD.icon("chevron-l") +
        '</button><button class="lb-next" type="button" aria-label="Next image">' + TD.icon("chevron") + '</button><div class="lb-count"></div>';
      doc.body.appendChild(lb);
    }
    var i = index || 0, img = lb.querySelector("img"), prevFocus = doc.activeElement;
    function show() { img.src = images[i].src + "-lg.webp"; img.alt = images[i].alt || ""; lb.querySelector(".lb-count").textContent = (i + 1) + " / " + images.length; }
    function close() { lb.classList.remove("is-open"); doc.removeEventListener("keydown", key); doc.body.classList.remove("nav-open"); if (prevFocus) prevFocus.focus(); }
    function step(d) { i = (i + d + images.length) % images.length; show(); }
    function key(e) { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = function () { step(-1); };
    lb.querySelector(".lb-next").onclick = function () { step(1); };
    lb.onclick = function (e) { if (e.target === lb) close(); };
    lb.querySelector(".lb-prev").hidden = lb.querySelector(".lb-next").hidden = images.length < 2;
    doc.addEventListener("keydown", key);
    show();
    lb.classList.add("is-open"); doc.body.classList.add("nav-open");
    lb.querySelector(".lb-close").focus();
  };

  /* ------------------------------------------------------------ forms
     <form data-enquiry="Trip enquiry"> with fields that have a name and a data-label.
     Delivery: TD.site.formEndpoint (if set) + WhatsApp or e-mail with the details prefilled. */
  var loadedAt = Date.now();
  function fieldLabel(el) {
    if (el.dataset.label) return el.dataset.label;
    var l = el.id && doc.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace(/\(optional\)/i, "").trim() : el.name;
  }
  function setError(el, msg) {
    var wrap = el.closest(".field");
    if (!wrap) return;
    wrap.classList.toggle("has-error", !!msg);
    var err = wrap.querySelector(".field-error");
    if (!err) { err = doc.createElement("span"); err.className = "field-error"; err.setAttribute("aria-live", "polite"); wrap.appendChild(err); }
    err.id = err.id || (el.id || el.name) + "-error";
    err.textContent = msg || "";
    if (msg) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", err.id); } else { el.removeAttribute("aria-invalid"); }
  }
  function validate(el) {
    if (el.type === "hidden" || el.closest(".hp-field") || el.disabled) return true;
    var v = (el.value || "").trim(), msg = "";
    if (el.type === "radio" || el.type === "checkbox") {
      if (el.required) {
        var group = el.form.querySelectorAll('[name="' + el.name + '"]');
        var any = [].some.call(group, function (g) { return g.checked; });
        if (!any) msg = "Please choose an option.";
        var wrap = el.closest("fieldset");
        if (wrap) { wrap.classList.toggle("has-error", !!msg); var e = wrap.querySelector(".field-error"); if (e) e.textContent = msg; }
      }
      return !msg;
    }
    if (el.required && !v) msg = "This field is required.";
    else if (v && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Please enter a valid email address.";
    else if (v && el.type === "tel" && !/^\+?[\d\s()-]{7,20}$/.test(v)) msg = "Please enter a valid phone number, including country code.";
    else if (v && el.type === "date" && el.min && v < el.min) msg = "Please choose a date from today onwards.";
    else if (v && el.dataset.after) {
      var other = el.form.querySelector('[name="' + el.dataset.after + '"]');
      if (other && other.value && v < other.value) msg = "This date must be after the departure date.";
    } else if (v && el.maxLength > 0 && v.length > el.maxLength) msg = "Please keep this shorter.";
    setError(el, msg);
    return !msg;
  }
  function collect(form) {
    var lines = [], seen = {};
    [].forEach.call(form.elements, function (el) {
      if (!el.name || el.type === "submit" || el.type === "button" || el.closest(".hp-field") || el.name === "_ts") return;
      if ((el.type === "radio" || el.type === "checkbox") && !el.checked) return;
      var v = (el.value || "").trim();
      if (!v) return;
      var legend = (el.type === "radio" || el.type === "checkbox") && el.closest("fieldset") && el.closest("fieldset").querySelector("legend");
      var label = el.dataset.label || (legend ? legend.textContent.replace(/\(optional\)/i, "").trim() : fieldLabel(el));
      if (seen[label]) { seen[label].value += ", " + v; return; }
      var item = { label: label, value: v }; seen[label] = item; lines.push(item);
    });
    return lines;
  }
  function initForms() {
    // prefill from the address bar, e.g. plan-your-trip?package=best-of-dubai
    var params = new URLSearchParams(location.search);
    params.forEach(function (val, key) {
      doc.querySelectorAll('form [data-prefill="' + key + '"]').forEach(function (el) {
        if (el.tagName === "SELECT") {
          var opt = [].find.call(el.options, function (o) { return o.value === val || o.textContent === val; });
          if (opt) el.value = opt.value;
          else { el.insertAdjacentHTML("beforeend", '<option value="' + TD.esc(val) + '">' + TD.esc(val) + "</option>"); el.value = val; }
        } else el.value = val;
      });
    });
    doc.querySelectorAll('input[type="date"][data-min-today]').forEach(function (el) {
      var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
      el.min = t.toISOString().slice(0, 10);
    });

    doc.querySelectorAll("form[data-enquiry]").forEach(function (form) {
      form.setAttribute("novalidate", "");
      if (!form.querySelector(".hp-field")) {
        form.insertAdjacentHTML("afterbegin", '<div class="hp-field" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>');
      }
      form.addEventListener("blur", function (e) { if (e.target.name && e.target.value) validate(e.target); }, true);
      form.addEventListener("change", function (e) { if (e.target.closest(".has-error")) validate(e.target); });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var status = form.querySelector(".form-status");
        if (!status) { status = doc.createElement("div"); status.className = "form-status"; status.setAttribute("role", "status"); form.appendChild(status); }
        var ok = true, firstBad = null;
        [].forEach.call(form.elements, function (el) { if (el.name && !validate(el)) { ok = false; firstBad = firstBad || el; } });
        if (!ok) {
          status.className = "form-status is-visible is-error"; status.textContent = "Please check the highlighted fields.";
          if (firstBad) firstBad.focus();
          return;
        }
        // spam protection: hidden honeypot must be empty and a human takes > 3 s to fill a form
        var hp = form.querySelector('.hp-field input');
        if ((hp && hp.value) || Date.now() - loadedAt < 3000) {
          status.className = "form-status is-visible is-success"; status.textContent = "Thank you — your enquiry has been prepared.";
          return;
        }
        var kind = form.getAttribute("data-enquiry") || "Travel enquiry";
        var lines = collect(form);
        var text = kind + " — via traveldiaries.lk\n\n" + lines.map(function (l) { return l.label + ": " + l.value; }).join("\n");
        var via = (e.submitter && e.submitter.value) || "whatsapp";
        var nameField = form.querySelector('[name="name"]');
        var subject = kind + (nameField && nameField.value ? " — " + nameField.value.trim() : "");

        if (S.formEndpoint) {
          var data = {}; lines.forEach(function (l) { data[l.label] = l.value; }); data._subject = subject;
          fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
            .then(function (r) { if (!r.ok) throw new Error(r.status); status.className = "form-status is-visible is-success"; status.textContent = "Thank you! Your enquiry has been sent. Our team will get back to you shortly."; form.reset(); })
            .catch(function () { status.className = "form-status is-visible is-error"; status.innerHTML = "Sorry, we couldn't send your enquiry just now. Please <a href=\"" + TD.mailLink(subject, text) + "\">email us</a> or message us on <a href=\"" + TD.waLink(text) + "\" target=\"_blank\" rel=\"noopener\">WhatsApp</a>."; });
          return;
        }
        var href = via === "email" ? TD.mailLink(subject, text) : TD.waLink(text);
        if (via === "email") location.href = href; else window.open(href, "_blank", "noopener");
        status.className = "form-status is-visible is-success";
        status.innerHTML = via === "email"
          ? "Your email app has opened with your enquiry ready to send. If nothing happened, email us at <a href=\"" + TD.mailLink(subject, text) + "\">" + S.email + "</a>."
          : "WhatsApp has opened with your enquiry ready to send — just tap send. If it didn't open, <a href=\"" + href + "\" target=\"_blank\" rel=\"noopener\">click here</a> or email us at <a href=\"" + TD.mailLink(subject, text) + "\">" + S.email + "</a>.";
      });
    });
  }

  /* ------------------------------------------------------------ clean URLs
     Old links such as /packages.html still work; show them as /packages in the address bar. */
  if (/\/[\w-]+\.html$/.test(location.pathname) && !/\/(index|404)\.html$/.test(location.pathname) && history.replaceState) {
    try { history.replaceState(history.state, "", location.pathname.replace(/\.html$/, "") + location.search + location.hash); } catch (e) { /* file:// preview */ }
  }

  /* ------------------------------------------------------------ boot */
  renderHeader();
  renderFooter();
  renderWhatsApp();
  TD.hydrateIcons();
  initNav();
  splitWords();
  TD.ready = function (fn) { fn(); TD.hydrateIcons(); TD.observe(); };
  doc.addEventListener("DOMContentLoaded", function () {
    TD.hydrateIcons();
    initForms();
    TD.observe();
    initParallax();
    initVideos();
    runIntro(function () { doc.documentElement.classList.add("is-loaded"); });
  });

  /* ------------------------------------------------------------ intro loader
     Shown once per tab session. Stays at least MIN ms so the logo animation can finish,
     leaves as soon as the page has loaded after that, and never waits longer than MAX ms. */
  function runIntro(done) {
    var root = doc.documentElement, el = doc.querySelector(".intro");
    if (!root.classList.contains("td-intro") || !el) { requestAnimationFrame(done); return; }
    var MIN = 2500, MAX = 6000, t0 = Date.now(), finished = false;
    try { sessionStorage.setItem("td-intro", "1"); } catch (e) { /* private mode: intro may replay */ }
    function finish() {
      if (finished) return; finished = true;
      root.classList.add("intro-done");
      setTimeout(function () {
        root.classList.add("intro-out");
        setTimeout(done, 450); // hero text starts rising as the curtain lifts
        setTimeout(function () { root.classList.remove("td-intro", "intro-done", "intro-out"); el.remove(); }, 1400);
      }, 320);
    }
    function whenLoaded() { setTimeout(finish, Math.max(0, MIN - (Date.now() - t0))); }
    if (doc.readyState === "complete") whenLoaded(); else window.addEventListener("load", whenLoaded);
    setTimeout(finish, MAX);
  }
})();
