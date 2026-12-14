/* Article page: article.html?id=<id> */
(function () {
  var TD = window.TD, $ = function (id) { return document.getElementById(id); };
  var a = TD.byId(TD.articles, TD.qs("id"));
  if (!a) {
    $("a-title").textContent = "Article not found";
    $("a-excerpt").innerHTML = '<a href="journal.html" style="text-decoration:underline">Browse the travel journal</a>';
    $("a-hero").innerHTML = TD.img("assets/images/sri-lanka/hill-country-dawn", "", { eager: true, sizes: "100vw" });
    return;
  }
  document.title = a.title + " | Travel Diaries";
  var meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = a.excerpt;
  var canon = document.querySelector('link[rel="canonical"]'); if (canon) canon.href = "https://traveldiaries.lk/article.html?id=" + a.id;
  $("a-hero").innerHTML = TD.img(a.image, "", { eager: true, sizes: "100vw" });
  $("a-crumb").textContent = a.title;
  $("a-meta").textContent = a.category + " · " + TD.fmtDate(a.date) + " · " + a.readMinutes + " min read";
  $("a-title").textContent = a.title;
  $("a-excerpt").textContent = a.excerpt;
  $("a-body").innerHTML = a.body.map(function (b) {
    if (b.h) return "<h2>" + TD.esc(b.h) + "</h2>";
    if (b.list) return "<ul>" + b.list.map(function (l) { return "<li>" + TD.esc(l) + "</li>"; }).join("") + "</ul>";
    if (b.tip) return '<p class="tip">' + TD.esc(b.tip) + "</p>";
    return "<p>" + TD.esc(b.p) + "</p>";
  }).join("") + '<div class="btn-row" style="margin-top:48px"><a class="btn" href="plan-your-trip.html">Plan your trip ' + TD.icon("arrow") + '</a><a class="btn btn--ghost" href="journal.html">More guides</a></div>';

  var r = a.related || {};
  var cards = (r.packages || []).map(function (id) { return TD.byId(TD.packages, id); }).filter(Boolean).slice(0, 3).map(TD.pkgCard);
  if (cards.length < 3) cards = cards.concat((r.destinations || []).map(function (id) { return TD.byId(TD.slDestinations, id) || TD.byId(TD.worldDestinations, id); }).filter(Boolean).slice(0, 3 - cards.length).map(function (d) {
    return '<a class="place-mini reveal" href="destination.html?id=' + d.id + '"><div class="img-cover">' + TD.img(d.image, d.imageAlt || d.name, { sizes: "33vw" }) + '</div><div class="body"><h3>' + TD.esc(d.name) + "</h3><p>" + TD.esc(d.summary) + "</p></div></a>";
  }));
  if (cards.length < 3) cards = cards.concat(TD.articles.filter(function (x) { return x.id !== a.id; }).slice(0, 3 - cards.length).map(TD.postCard));
  $("a-related").innerHTML = cards.join("");
  $("a-related-wrap").hidden = false;
})();
