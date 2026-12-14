/* Services page */
(function () {
  var TD = window.TD;
  var list = TD.services || [];
  document.getElementById("svc-jump").innerHTML = list.map(function (s) { return '<a class="chip" href="#' + s.id + '">' + TD.icon(s.icon) + " " + TD.esc(s.title) + "</a>"; }).join("");
  document.getElementById("svc-rows").innerHTML = list.map(function (s, i) {
    var cta = s.id === "visa" ? '<a class="btn" href="visa.html">Visa information ' + TD.icon("arrow") + "</a>"
      : s.id === "holidays" ? '<a class="btn" href="packages.html">Browse packages ' + TD.icon("arrow") + "</a>"
      : '<a class="btn" href="plan-your-trip.html?service=' + encodeURIComponent(s.title) + '">Enquire ' + TD.icon("arrow") + "</a>";
    return '<article class="service-row" id="' + s.id + '"><div class="service-row__media reveal"><div class="img-cover">' + TD.img(s.image, "", { sizes: "(max-width: 860px) 100vw, 50vw" }) + "</div></div>" +
      '<div class="reveal"><span class="service-row__num">0' + (i + 1) + ' — </span><span class="value__icon" style="display:inline-grid;vertical-align:middle;margin:0 0 0 8px;width:46px;height:46px;font-size:20px">' + TD.icon(s.icon) + "</span>" +
      '<h2 class="h2" style="margin:18px 0 16px">' + TD.esc(s.title) + '</h2><p class="lead" style="color:var(--forest-3)">' + TD.esc(s.short) + "</p><p class=\"muted\">" + TD.esc(s.description) + "</p>" +
      '<ul class="check-list check-list--2" style="margin:24px 0 32px">' + (s.points || []).map(function (p) { return "<li>" + TD.icon("check-circle") + "<span>" + TD.esc(p) + "</span></li>"; }).join("") + "</ul>" + cta + "</div></article>";
  }).join("");
})();
