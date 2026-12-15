/* Destination detail: destination?id=<id> (Sri Lanka place or international destination) */
(function () {
  var TD = window.TD, $ = function (id) { return document.getElementById(id); };
  var id = TD.qs("id");
  var d = TD.byId(TD.slDestinations, id), isSL = !!d;
  if (!d) d = TD.byId(TD.worldDestinations, id);

  if (!d) {
    $("d-title").textContent = "Destination not found";
    $("d-lead").innerHTML = 'We couldn\'t find that destination. <a href="destinations" style="text-decoration:underline">Browse all destinations</a>.';
    $("d-hero-media").innerHTML = TD.img("assets/images/beaches/golden-beach-coast", "", { eager: true, sizes: "100vw" });
    document.querySelectorAll(".section:not(.cta-band)").forEach(function (s) { s.hidden = true; });
    return;
  }

  var regions = TD.slRegions || {};
  var regionName = isSL ? regions[d.region] : d.region;
  var full = isSL ? d.name + ", Sri Lanka" : d.name;
  document.title = d.name + (isSL ? " — Sri Lanka" : "") + " | Travel Diaries";
  var meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = d.summary;
  var canon = document.querySelector('link[rel="canonical"]'); if (canon) canon.href = "https://traveldiaries.lk/destination?id=" + d.id;

  $("d-hero-media").innerHTML = TD.img(d.image, d.imageAlt || d.name, { eager: true, sizes: "100vw" });
  $("d-crumb").textContent = d.name;
  $("d-eyebrow").textContent = isSL ? "Sri Lanka · " + regionName : regionName;
  $("d-title").textContent = d.name;
  $("d-lead").textContent = d.summary;
  $("d-plan").href = $("d-plan-2").href = "plan-your-trip?destination=" + encodeURIComponent(full);
  if (TD.setWhatsAppMessage) TD.setWhatsAppMessage("Hello Travel Diaries! I'd like to plan a trip to " + full + ".");

  $("d-hl-title").innerHTML = "What to experience in <em>" + TD.esc(d.name) + "</em>";
  $("d-highlights").innerHTML = (d.highlights || []).map(function (h) { return "<li>" + TD.icon("check-circle") + "<span>" + TD.esc(h) + "</span></li>"; }).join("");

  if (isSL) {
    var catLabel = function (c) { var x = (TD.slCategories || []).filter(function (k) { return k.id === c; })[0]; return x ? x.label : c; };
    $("d-tags").innerHTML = d.categories.map(function (c) { return '<a class="badge" href="destinations?interest=' + c + '#explorer">' + TD.esc(catLabel(c)) + "</a>"; }).join("");
    // mini map
    var M = window.TD_MAP;
    var x = (d.lon - M.lon0) * M.k * M.scale, y = (M.lat1 - d.lat) * M.scale;
    $("d-aside").innerHTML = '<div class="map-wrap" style="max-width:420px;margin-left:auto"><svg class="map-svg" viewBox="-10 -10 620 982" role="img" aria-label="Location of ' + TD.esc(d.name) + ' on a map of Sri Lanka">' +
      '<path class="map-land" d="' + M.path + '"/><g class="map-marker is-match is-active"><circle class="m-pulse" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="12"/><circle class="m-dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="12"/></g></svg>' +
      '<div class="map-legend"><i></i><span>' + TD.esc(d.name) + " · " + TD.esc(regionName) + "</span></div></div>" +
      '<p class="center small muted" style="margin-top:16px"><a class="link-arrow" href="destinations?place=' + d.id + '#explorer">Open the interactive map ' + TD.icon("arrow") + "</a></p>";
  } else {
    var wLabel = function (c) { var x = TD.byId(TD.worldCategories || [], c); return x ? x.label : c; };
    $("d-tags").innerHTML = (d.categories || []).map(function (c) { return '<a class="badge" href="destinations?wi=' + c + "&wp=" + d.id + '#world">' + TD.esc(wLabel(c)) + "</a>"; }).join("");
    var visa = (TD.visas || []).filter(function (v) { return v.status === "available" && (d.name.indexOf(v.country) > -1 || (v.country === "UAE" && d.id === "dubai")); })[0];
    $("d-aside").innerHTML = '<div class="enquire-card" style="position:static"><h2>Plan your ' + TD.esc(d.name) + " holiday</h2><p>Flights, hotels, transfers and sightseeing arranged by our team, with a personalised quotation.</p>" +
      '<ul><li>' + TD.icon("plane") + "Flight bookings</li><li>" + TD.icon("bed") + "Hotel reservations</li><li>" + TD.icon("car") + "Airport transfers</li><li>" + TD.icon("passport") + "Visa assistance" + (visa ? "" : " — ask us") + "</li></ul><hr>" +
      '<a class="btn btn--gold" href="plan-your-trip?destination=' + encodeURIComponent(full) + '">Enquire now</a>' +
      '<a class="btn btn--light" href="' + TD.waLink("Hello Travel Diaries! I'd like to plan a holiday to " + d.name + ".") + '" target="_blank" rel="noopener">' + TD.icon("whatsapp") + " WhatsApp us</a></div>";
  }

  var pk = TD.packagesFor(d);
  if (pk.length) {
    $("d-packages-wrap").hidden = false;
    $("d-pk-name").textContent = d.name;
    $("d-packages").innerHTML = pk.slice(0, 6).map(TD.pkgCard).join("");
  }

  var more;
  if (isSL) {
    more = TD.slDestinations.filter(function (x) { return x.region === d.region && x.id !== d.id; });
    if (more.length < 3) more = more.concat(TD.slDestinations.filter(function (x) { return x.region !== d.region && x.categories.some(function (c) { return d.categories.indexOf(c) > -1; }); }));
    $("d-more-eyebrow").textContent = "Nearby & similar";
    $("d-more-title").textContent = "More to discover in Sri Lanka";
  } else {
    more = TD.worldDestinations.filter(function (x) { return x.id !== d.id && x.region === d.region; }).concat(TD.worldDestinations.filter(function (x) { return x.id !== d.id && x.region !== d.region; }));
  }
  $("d-more").innerHTML = more.slice(0, 3).map(function (x) {
    return '<a class="place-mini reveal" href="destination?id=' + x.id + '"><div class="img-cover">' + TD.img(x.image, x.imageAlt || x.name, { sizes: "(max-width: 640px) 100vw, 33vw" }) +
      '</div><div class="body"><h3>' + TD.esc(x.name) + "</h3><p>" + TD.esc(x.summary) + "</p></div></a>";
  }).join("");
})();
