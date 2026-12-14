/* Destinations page: Sri Lanka explorer + international destinations */
(function () {
  var TD = window.TD;
  TD.initExplorer(document.getElementById("explorer"));
  var list = TD.worldDestinations || [];
  document.getElementById("world-grid").innerHTML = list.map(function (d, i) {
    var n = TD.packagesFor ? TD.packagesFor(d).length : 0;
    return '<a class="dest-tile reveal' + (i === 0 || i === 8 ? " dest-tile--wide" : "") + '" style="--delay:' + (i % 3) * 0.08 + 's" href="destination.html?id=' + d.id + '">' +
      TD.img(d.image, d.imageAlt || d.name, { sizes: "(max-width: 640px) 100vw, 33vw" }) +
      '<span class="dest-tile__arrow">' + TD.icon("arrow-ur") + "</span>" +
      '<div class="dest-tile__body"><span class="dest-tile__tag">' + TD.esc(d.region) + (n ? " · " + n + " package" + (n > 1 ? "s" : "") : "") + "</span><h3>" + TD.esc(d.name) + "</h3><p>" + TD.esc(d.summary) + "</p></div></a>";
  }).join("");
})();
