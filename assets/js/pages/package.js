/* Package detail: package.html?id=<id> */
(function () {
  var TD = window.TD, $ = function (id) { return document.getElementById(id); };
  var p = TD.byId(TD.packages, TD.qs("id"));
  var cats = TD.packageCategories || {};

  if (!p) {
    $("p-title").textContent = "Package not found";
    $("p-sub").innerHTML = 'This package may have been updated or removed. <a href="packages.html" style="text-decoration:underline">See all current packages</a>.';
    $("p-hero-media").innerHTML = TD.img("assets/images/destinations/phi-phi-longtail", "", { eager: true, sizes: "100vw" });
    $("p-body").hidden = true;
    $("p-related").innerHTML = (TD.packages || []).filter(function (x) { return x.featured; }).slice(0, 3).map(TD.pkgCard).join("");
    return;
  }

  var expired = TD.pkgExpired(p);
  var where = p.type === "inbound" ? "Sri Lanka" : p.destination;
  document.title = p.title + " — " + TD.pkgDuration(p) + " | Travel Diaries";
  var meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = (p.intro || "").slice(0, 155);
  var canon = document.querySelector('link[rel="canonical"]'); if (canon) canon.href = "https://traveldiaries.lk/package.html?id=" + p.id;
  var enquiry = "Hello Travel Diaries! I'm interested in the \"" + p.title + "\" package (" + TD.pkgDuration(p) + "). Could you send me a quotation?";
  if (TD.setWhatsAppMessage) TD.setWhatsAppMessage(enquiry);

  $("p-hero-media").innerHTML = TD.img(p.image, "", { eager: true, sizes: "100vw" });
  $("p-crumb").textContent = p.title;
  $("p-eyebrow").textContent = (p.type === "inbound" ? "Inbound · " : "Outbound · ") + where;
  $("p-title").textContent = p.title;
  $("p-sub").textContent = [p.subtitle, TD.pkgDuration(p)].filter(Boolean).join(" · ");

  if (expired) {
    $("p-notice").innerHTML = '<div class="notice">' + TD.icon("info") + "<div><strong>Seasonal package.</strong> The published travel dates for this package have passed. Contact us — we can arrange this itinerary for new dates.</div></div>";
  }

  // gallery
  var gal = (p.gallery && p.gallery.length ? p.gallery : [p.image]).map(function (src, i) { return { src: src, alt: p.title + " — photo " + (i + 1) }; });
  $("p-gallery").innerHTML = gal.slice(0, 5).map(function (g, i) {
    return '<button type="button" data-i="' + i + '" aria-label="View photo ' + (i + 1) + " of " + gal.length + '">' + TD.img(g.src, g.alt, { sizes: i === 0 ? "(max-width: 760px) 100vw, 50vw" : "25vw", eager: i === 0 }) +
      (i === 4 && gal.length > 5 ? '<span class="more">+' + (gal.length - 5) + " photos</span>" : "") + "</button>";
  }).join("");
  if (gal.length === 1) $("p-gallery").style.gridTemplateColumns = "1fr";
  else if (gal.length < 5) { $("p-gallery").style.gridTemplateColumns = gal.length === 2 ? "1fr 1fr" : "2fr 1fr"; }
  $("p-gallery").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) TD.lightbox(gal, +b.getAttribute("data-i")); });

  // facts
  var facts = [["Duration", TD.pkgDuration(p)], ["Destination", (p.countries || [where]).join(", ")],
    [p.travelDates ? "Travel dates" : "Style", p.travelDates || (p.categories || []).map(function (c) { return cats[c] ? cats[c].label.replace(/ (Holidays|Tours|Packages)$/, "") : c; }).join(", ") || "Tailor-made"],
    ["Price", "On request"]];
  $("p-facts").innerHTML = facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + TD.esc(f[1]) + "</dd></div>"; }).join("");

  // sections
  var li = function (arr, ic) { return (arr || []).map(function (x) { return "<li>" + TD.icon(ic) + "<span>" + TD.esc(x) + "</span></li>"; }).join(""); };
  var sec = [];
  sec.push(["overview", "Overview", "<p class=\"lead\" style=\"max-width:none\">" + TD.esc(p.intro) + "</p>" +
    (p.route && p.route.length ? '<p class="pkg-card__route" style="font-size:1rem;margin:20px 0 28px">' + TD.icon("route") + " " + TD.esc(p.route.join(" → ")) + "</p>" : "") +
    (p.highlights && p.highlights.length ? '<h3 class="h4" style="margin:28px 0 16px">Highlights</h3><ul class="check-list check-list--2">' + li(p.highlights, "sparkle") + "</ul>" : "")]);
  if (p.itinerary && p.itinerary.length) sec.push(["itinerary", "Itinerary", '<ol class="timeline">' + p.itinerary.map(function (d) {
    return '<li><div class="timeline__day"><span><small>Day</small><b>' + TD.esc(d.day) + "</b></span></div><div><h3>" + TD.esc(d.title) + "</h3><p>" + TD.esc(d.text) + "</p>" +
      (d.stay ? '<span class="timeline__stay">' + TD.icon("bed") + TD.esc(d.stay) + "</span>" : "") + "</div></li>";
  }).join("") + "</ol>"]);
  if (p.accommodation && p.accommodation.length) sec.push(["accommodation", "Accommodation", '<div class="stay-list">' + p.accommodation.map(function (a) {
    return "<div><strong>" + TD.esc(a.place) + "</strong><span>" + TD.esc(a.detail || "") + "</span></div>";
  }).join("") + '</div><p class="small muted" style="margin-top:14px">Hotels are subject to availability; similar-category alternatives may be offered.</p>']);
  if ((p.inclusions && p.inclusions.length) || (p.exclusions && p.exclusions.length)) sec.push(["inclusions", "Inclusions", (p.inclusions && p.inclusions.length ? '<h3 class="h4" style="margin-bottom:16px">Included</h3><ul class="check-list">' + li(p.inclusions, "check-circle") + "</ul>" : "") +
    (p.exclusions && p.exclusions.length ? '<h3 class="h4" style="margin:32px 0 16px">Not included</h3><ul class="check-list check-list--x">' + li(p.exclusions, "x-circle") + "</ul>" : "")]);
  if (p.optional && p.optional.length) sec.push(["activities", "Optional activities", '<ul class="check-list">' + li(p.optional, "sparkle") + "</ul>"]);
  var cond = (p.conditions || []).slice();
  if (p.validUntil) cond.unshift((expired ? "Published validity ended " : "Valid until ") + TD.fmtDate(p.validUntil) + (expired ? " — new dates on request." : "."));
  cond.push("Prices vary with dates, hotel choice and group size. Contact us for a personalised quotation.");
  sec.push(["conditions", "Validity & conditions", '<ul class="check-list">' + li(cond, "info") + "</ul>"]);

  $("p-tabs").innerHTML = sec.map(function (s, i) { return '<a href="#' + s[0] + '"' + (i === 0 ? ' class="is-active"' : "") + ">" + s[1] + "</a>"; }).join("");
  $("p-sections").innerHTML = sec.map(function (s) { return '<section class="pkg-section" id="' + s[0] + '"><h2>' + s[1] + "</h2>" + s[2] + "</section>"; }).join("");

  // highlight the tab of the section in view
  if ("IntersectionObserver" in window) {
    var tabs = $("p-tabs").querySelectorAll("a");
    var obs = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) tabs.forEach(function (t) { t.classList.toggle("is-active", t.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".pkg-section").forEach(function (s) { obs.observe(s); });
  }

  // enquiry card
  $("p-aside").innerHTML = '<div class="enquire-card"><p class="eyebrow" style="color:var(--gold-light);margin-bottom:10px">Enquire for pricing</p><h2>Contact us for a personalised quotation</h2>' +
    "<p>Tell us your preferred dates and number of travellers — we'll tailor this package and send you a quotation.</p>" +
    '<a class="btn btn--gold" href="plan-your-trip.html?package=' + encodeURIComponent(p.id) + "&destination=" + encodeURIComponent(where) + '">Enquire now</a>' +
    '<a class="btn btn--light" href="' + TD.waLink(enquiry) + '" target="_blank" rel="noopener">' + TD.icon("whatsapp") + " WhatsApp us</a>" +
    "<hr><ul><li>" + TD.icon("moon") + TD.esc(TD.pkgDuration(p)) + "</li><li>" + TD.icon("pin") + TD.esc(where) + "</li><li>" + TD.icon("check") + "Fully customisable</li><li>" + TD.icon("clock") + "24/7 traveller support</li></ul>" +
    '<hr><p class="small" style="margin:0">Call <a href="tel:' + TD.site.phones[0].tel + '" style="color:#fff">' + TD.site.phones[0].label + '</a><br>or email <a href="mailto:' + TD.site.email + '" style="color:#fff">' + TD.site.email + "</a></p></div>";

  // related
  var rel = (TD.packages || []).filter(function (x) { return x.id !== p.id && (x.destination === p.destination || x.type === p.type); });
  rel.sort(function (a, b) { return ((b.destination === p.destination) - (a.destination === p.destination)) || (TD.pkgExpired(a) - TD.pkgExpired(b)); });
  $("p-related").innerHTML = rel.slice(0, 3).map(TD.pkgCard).join("");
})();
