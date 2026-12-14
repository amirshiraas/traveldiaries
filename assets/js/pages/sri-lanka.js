/* Sri Lanka landing page — content from data/sri-lanka-guide.js and data/destinations.js */
(function () {
  var TD = window.TD, G = TD.slGuide, $ = function (id) { return document.getElementById(id); };
  var mini = function (p) {
    return '<a class="place-mini" href="destination.html?id=' + p.id + '"><div class="img-cover">' + TD.img(p.image, p.imageAlt || p.name, { sizes: "300px" }) +
      '</div><div class="body"><h3>' + TD.esc(p.name) + "</h3><p>" + TD.esc(p.summary) + "</p></div></a>";
  };
  var feature = function (f) {
    return '<div class="feature reveal">' + TD.img(f.image, "", { sizes: "(max-width: 520px) 100vw, 25vw" }) + "<div><h3>" + TD.esc(f.title) + "</h3><p>" + TD.esc(f.text) + "</p></div></div>";
  };

  $("sl-intro").innerHTML = G.intro.map(function (p, i) { return '<p class="' + (i ? "muted" : "lead") + '">' + TD.esc(p) + "</p>"; }).join("") +
    '<div class="stats" style="grid-template-columns:repeat(2,1fr)">' + G.facts.slice(0, 2).map(function (f) { return '<div class="stat"><strong>' + f.value + "</strong><span>" + TD.esc(f.label) + "</span></div>"; }).join("") + "</div>";

  var bg = ["", "section--sand", "", "section--sand"];
  $("sl-sections").innerHTML = G.sections.map(function (s, i) {
    var places = s.places.map(function (id) { return TD.byId(TD.slDestinations, id); }).filter(Boolean);
    var cat = { beaches: "beaches", wildlife: "wildlife", hills: "adventure", heritage: "culture" }[s.id];
    return '<section class="section ' + bg[i] + '" id="' + s.id + '"><div class="container"><div class="section-head"><div class="reveal"><p class="eyebrow">' + TD.esc(s.eyebrow) +
      '</p><h2 class="h2">' + TD.esc(s.title) + '</h2><p class="lead">' + TD.esc(s.text) + "</p></div>" +
      '<a class="link-arrow reveal" href="destinations.html?interest=' + cat + '#explorer">View on the map ' + TD.icon("arrow") + "</a></div>" +
      '<div class="place-row reveal">' + places.map(mini).join("") + "</div></div></section>";
  }).join("");

  $("sl-unesco").innerHTML = G.unesco.map(function (u) {
    return '<li><a href="' + u.url + '" target="_blank" rel="noopener">' + TD.esc(u.name) + "</a><span>" + u.type + " · " + u.year + "</span></li>";
  }).join("");
  $("sl-activities").innerHTML = G.activities.map(feature).join("");
  $("sl-food").innerHTML = G.food.map(feature).join("");
  $("sl-culture").innerHTML = G.culture.map(function (c) { return "<li>" + TD.esc(c) + "</li>"; }).join("");
  $("sl-seasons").innerHTML = G.seasons.map(function (s) { return '<div class="season reveal"><small>' + TD.esc(s.months) + "</small><h3>" + TD.esc(s.coast) + "</h3><p>" + TD.esc(s.text) + "</p></div>"; }).join("");

  // itineraries (tabs)
  var tabs = $("itin-tabs"), panel = $("itin-panel");
  tabs.innerHTML = G.itineraries.map(function (it, i) {
    return '<button type="button" class="chip" role="tab" id="tab-' + it.id + '" aria-controls="itin-panel" aria-selected="' + (i === 0) + '" aria-pressed="' + (i === 0) + '" data-i="' + i + '">' + it.days + " days</button>";
  }).join("");
  function show(i) {
    var it = G.itineraries[i];
    tabs.querySelectorAll(".chip").forEach(function (c, j) { c.setAttribute("aria-selected", String(j === i)); c.setAttribute("aria-pressed", String(j === i)); });
    panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-labelledby", "tab-" + it.id);
    panel.innerHTML = '<div class="itin-panel"><div class="img-cover">' + TD.img(it.image, "", { sizes: "(max-width: 860px) 100vw, 40vw" }) + "</div><div>" +
      '<p class="eyebrow">' + TD.esc(it.subtitle) + '</p><h3 class="h2" style="margin-bottom:24px">' + TD.esc(it.title) + '</h3><ol class="route-list">' +
      it.stops.map(function (s) { return "<li><small>" + TD.esc(s.day) + "</small><div><strong>" + TD.esc(s.place) + "</strong><span>" + TD.esc(s.text) + "</span></div></li>"; }).join("") +
      '</ol><div class="btn-row" style="margin-top:28px"><a class="btn" href="plan-your-trip.html?destination=Sri%20Lanka&amp;itinerary=' + encodeURIComponent(it.title) + '">Plan this route ' + TD.icon("arrow") + "</a></div></div></div>";
  }
  tabs.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (c) show(+c.getAttribute("data-i")); });
  tabs.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var cur = [].indexOf.call(tabs.children, document.activeElement); if (cur < 0) return;
    var n = (cur + (e.key === "ArrowRight" ? 1 : -1) + tabs.children.length) % tabs.children.length;
    tabs.children[n].focus(); show(n);
  });
  show(1);

  $("sl-packages").innerHTML = (TD.packages || []).filter(function (p) { return p.type === "inbound"; }).slice(0, 3).map(TD.pkgCard).join("");

  // sub-navigation highlight
  if ("IntersectionObserver" in window) {
    var links = document.querySelectorAll("#sl-subnav a");
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === "heritage-unesco" ? "heritage" : e.target.id;
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["discover", "beaches", "wildlife", "hills", "heritage", "heritage-unesco", "adventure", "food", "seasons", "itineraries"].forEach(function (id) { var el = $(id); if (el) io.observe(el); });
  }
})();
