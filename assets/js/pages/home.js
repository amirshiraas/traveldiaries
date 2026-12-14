/* Homepage: renders services, destinations, packages, values, moments and journal from /data */
(function () {
  var TD = window.TD, $ = function (id) { return document.getElementById(id); };

  // Services
  $("home-services").innerHTML = (TD.services || []).map(function (s, i) {
    return '<article class="service-card reveal" style="--delay:' + (i % 3) * 0.1 + 's" id="svc-' + s.id + '">' +
      '<div class="img-cover">' + TD.img(s.image, "", { sizes: "(max-width: 640px) 100vw, 33vw" }) + "</div>" +
      '<div class="service-card__body"><span class="service-card__icon">' + TD.icon(s.icon) + "</span>" +
      "<h3>" + TD.esc(s.title) + "</h3><p>" + TD.esc(s.short) + "</p>" +
      '<a class="link-arrow" href="' + (s.id === "visa" ? "visa.html" : "services.html#" + s.id) + '">Learn more<span class="sr-only"> about ' + TD.esc(s.title) + "</span> " + TD.icon("arrow") + "</a></div></article>";
  }).join("");

  // Marquee of place names
  var names = ["Sigiriya", "Ella", "Mirissa", "Kandy", "Yala", "Galle", "Trincomalee", "Bangkok", "Halong Bay", "Dubai", "Baku", "Singapore", "Kuala Lumpur", "Phuket", "Maldives"];
  var track = names.map(function (n) { return "<span>" + n + "</span>"; }).join("");
  $("home-marquee").innerHTML = track + track;

  // Featured destinations: Sri Lanka first, then international
  var SL = { id: "sri-lanka", name: "Sri Lanka", href: "sri-lanka.html", tag: "Our island home", image: "assets/images/sri-lanka/nine-arch-bridge-ella",
    summary: "Golden beaches, misty mountains, ancient kingdoms and extraordinary wildlife — all on one island." };
  var picks = ["maldives", "thailand", "vietnam", "singapore", "dubai", "azerbaijan"].map(function (id) { return TD.byId(TD.worldDestinations, id); }).filter(Boolean);
  var tiles = [SL].concat(picks).slice(0, 7);
  $("home-destinations").innerHTML = tiles.map(function (d, i) {
    var wide = i === 0 || i === 5;
    return '<a class="dest-tile reveal' + (wide ? " dest-tile--wide" : "") + '" style="--delay:' + (i % 3) * 0.08 + 's" href="' + (d.href || "destination.html?id=" + d.id) + '">' +
      TD.img(d.image, d.imageAlt || d.name, { sizes: wide ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, 33vw" }) +
      '<span class="dest-tile__arrow">' + TD.icon("arrow-ur") + "</span>" +
      '<div class="dest-tile__body"><span class="dest-tile__tag">' + TD.esc(d.tag || d.region) + "</span><h3>" + TD.esc(d.name) + "</h3><p>" + TD.esc(d.summary) + "</p></div></a>";
  }).join("");

  // Featured packages (current offers first)
  var feat = (TD.packages || []).filter(function (p) { return p.featured; });
  feat.sort(function (a, b) { return TD.pkgExpired(a) - TD.pkgExpired(b); });
  $("home-packages").innerHTML = feat.slice(0, 6).map(TD.pkgCard).join("");

  // Values
  $("home-values").innerHTML = (TD.site.values || []).map(function (v, i) {
    return '<div class="value reveal" style="--delay:' + i * 0.12 + 's"><div class="value__icon">' + TD.icon(v.icon) + "</div><h3>" + TD.esc(v.title) + "</h3><p>" + TD.esc(v.text) + "</p></div>";
  }).join("");

  // Traveller moments (anonymous, no names or quotes)
  var m = [];
  for (var i = 1; i <= 9; i++) m.push('<figure><img src="assets/images/travellers/europe-journey-' + (i < 10 ? "0" : "") + i + '.webp" alt="Travel Diaries travellers on a journey in Europe" loading="lazy" width="880" height="1100"></figure>');
  $("home-moments").innerHTML = m.join("");

  // Journal
  $("home-journal").innerHTML = (TD.articles || []).slice(0, 3).map(TD.postCard || function () { return ""; }).join("");
})();
