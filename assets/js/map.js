/* ==========================================================================
   Interactive Sri Lanka explorer
   Needs: data/sri-lanka-map.js (TD_MAP outline), data/destinations.js
   Markup: <div id="explorer" data-explorer></div>
   Address bar: ?interest=<category id>  &place=<destination id>
   ========================================================================== */
(function () {
  "use strict";
  var TD = window.TD, M = window.TD_MAP;
  var NS = "http://www.w3.org/2000/svg";

  function project(lat, lon) {
    return [(lon - M.lon0) * M.k * M.scale, (M.lat1 - lat) * M.scale];
  }

  TD.initExplorer = function (root) {
    if (!root || !M) return;
    var places = TD.slDestinations || [];
    var cats = TD.slCategories || [];
    var regions = TD.slRegions || {};
    var state = { cat: TD.qs("interest") || null, place: TD.qs("place") || null };
    if (state.cat && !cats.some(function (c) { return c.id === state.cat; })) state.cat = null;

    var catName = function (id) { var c = cats.filter(function (x) { return x.id === id; })[0]; return c ? c.short : id; };
    var count = function (id) { return places.filter(function (p) { return p.categories.indexOf(id) > -1; }).length; };

    root.innerHTML =
      '<div class="explorer__cats" role="group" aria-label="Filter by interest">' + cats.map(function (c) {
        return '<button type="button" class="cat-btn" data-cat="' + c.id + '" aria-pressed="false">' +
          '<span class="cat-btn__img">' + TD.img(c.image, "", { sizes: "120px", w: 820, h: 820 }) + "</span>" +
          '<span class="cat-btn__label">' + TD.esc(c.label) + '</span><span class="cat-btn__count">' + count(c.id) + " places</span></button>";
      }).join("") + "</div>" +
      '<div class="explorer">' +
      '<div class="map-wrap"><div class="map-hover-card" aria-hidden="true"><img alt="" width="230" height="144" src="' + (places[0] ? places[0].image + "-md.webp" : "") + '" loading="lazy"><div><strong></strong><span></span></div></div>' +
      '<div class="map-legend"><i></i><span>Select a marker to explore</span></div></div>' +
      '<div class="explorer__panel" aria-live="polite"></div></div>';

    /* ---- SVG map ---- */
    var pad = 10;
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", -pad + " " + -pad + " " + (M.width + pad * 2) + " " + (M.height + pad * 2));
    svg.setAttribute("class", "map-svg");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Map of Sri Lanka with " + places.length + " destinations");
    var html = '<path class="map-land" d="' + M.path + '"/>';
    // Delft (Neduntheevu) is too small for the Natural Earth outline — approximate shape added here
    var delft = [[9.556, 79.682], [9.549, 79.716], [9.527, 79.737], [9.497, 79.727], [9.481, 79.697], [9.494, 79.661], [9.526, 79.654]];
    html += '<path class="map-land" d="M' + delft.map(function (c) { return project(c[0], c[1]).map(function (v) { return v.toFixed(1); }).join(","); }).join("L") + 'Z"/>';
    var bob = project(9.55, 81.35), io = project(6.0, 81.55);
    html += '<text class="map-label-sea" x="' + bob[0].toFixed(0) + '" y="' + bob[1].toFixed(0) + '">Bay of Bengal</text>';
    html += '<text class="map-label-sea" x="' + io[0].toFixed(0) + '" y="' + io[1].toFixed(0) + '" text-anchor="middle">Indian Ocean</text>';
    html += '<g transform="translate(560,40)"><circle r="20" fill="none" stroke="rgba(20,56,43,.35)"/><path d="M0,-14 L5,4 L0,0 L-5,4Z" fill="#14382b"/><text class="map-compass" y="-26" text-anchor="middle">N</text></g>';
    svg.innerHTML = html;

    var markers = {};
    places.forEach(function (p, i) {
      var xy = project(p.lat, p.lon);
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "map-marker");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", p.name + " — " + (regions[p.region] || ""));
      g.setAttribute("data-id", p.id);
      g.style.setProperty("--pd", ((i * 0.37) % 2.4).toFixed(2) + "s");
      var right = xy[0] > M.width * 0.72;
      g.innerHTML = '<circle class="m-pulse" cx="' + xy[0].toFixed(1) + '" cy="' + xy[1].toFixed(1) + '" r="8"/>' +
        '<circle class="m-hit" cx="' + xy[0].toFixed(1) + '" cy="' + xy[1].toFixed(1) + '" r="16" fill="transparent"/>' +
        '<circle class="m-dot" cx="' + xy[0].toFixed(1) + '" cy="' + xy[1].toFixed(1) + '" r="8"/>' +
        '<text class="m-label" x="' + (xy[0] + (right ? -16 : 16)).toFixed(1) + '" y="' + (xy[1] + 5).toFixed(1) + '"' + (right ? ' text-anchor="end"' : "") + ">" + TD.esc(p.name) + "</text>";
      svg.appendChild(g);
      markers[p.id] = g;
    });
    var wrap = root.querySelector(".map-wrap");
    wrap.insertBefore(svg, wrap.firstChild);

    /* ---- interactions ---- */
    var hover = root.querySelector(".map-hover-card");
    function showHover(id) {
      var p = TD.byId(places, id), g = markers[id];
      if (!p || !g) return;
      hover.querySelector("img").src = p.image + "-md.webp";
      hover.querySelector("strong").textContent = p.name;
      hover.querySelector("span").textContent = regions[p.region] || "";
      var wr = wrap.getBoundingClientRect(), dr = g.querySelector(".m-dot").getBoundingClientRect();
      var x = dr.left - wr.left + dr.width / 2, y = dr.top - wr.top;
      var left = Math.min(Math.max(x - 115, 8), wr.width - 238);
      var top = y - 190 < 8 ? y + 30 : y - 190;
      hover.style.left = left + "px"; hover.style.top = top + "px";
      hover.classList.add("is-visible");
    }
    function hideHover() { hover.classList.remove("is-visible"); }

    svg.addEventListener("mouseover", function (e) { var g = e.target.closest(".map-marker"); if (g) showHover(g.getAttribute("data-id")); });
    svg.addEventListener("mouseout", function (e) { var g = e.target.closest(".map-marker"); if (g && !g.contains(e.relatedTarget)) hideHover(); });
    svg.addEventListener("click", function (e) { var g = e.target.closest(".map-marker"); if (g) { hideHover(); select(g.getAttribute("data-id"), true); } });
    svg.addEventListener("keydown", function (e) {
      var g = e.target.closest(".map-marker");
      if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(g.getAttribute("data-id"), true); }
    });
    svg.addEventListener("focusin", function (e) { var g = e.target.closest(".map-marker"); if (g) showHover(g.getAttribute("data-id")); });
    svg.addEventListener("focusout", hideHover);

    root.querySelector(".explorer__cats").addEventListener("click", function (e) {
      var b = e.target.closest(".cat-btn");
      if (!b) return;
      var id = b.getAttribute("data-cat");
      state.cat = state.cat === id ? null : id;
      var list = filtered();
      if (state.place && list.indexOf(TD.byId(places, state.place)) < 0) state.place = list.length ? list[0].id : null;
      render();
      sync();
    });

    function filtered() { return places.filter(function (p) { return !state.cat || p.categories.indexOf(state.cat) > -1; }); }

    function select(id, scroll) {
      state.place = id;
      render();
      sync();
      if (scroll && window.matchMedia("(max-width: 960px)").matches) {
        root.querySelector(".explorer__panel").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function sync() {
      var u = new URL(location.href);
      if (state.cat) u.searchParams.set("interest", state.cat); else u.searchParams.delete("interest");
      if (state.place) u.searchParams.set("place", state.place); else u.searchParams.delete("place");
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    }

    function render() {
      var list = filtered();
      root.querySelectorAll(".cat-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === state.cat)); });
      Object.keys(markers).forEach(function (id) {
        var match = list.some(function (p) { return p.id === id; });
        markers[id].classList.toggle("is-match", match);
        markers[id].classList.toggle("is-dim", !match);
        markers[id].classList.toggle("is-active", id === state.place);
        markers[id].querySelector(".m-label").style.opacity = state.cat && match ? 1 : "";
      });
      // bring active marker to the front
      if (state.place && markers[state.place]) svg.appendChild(markers[state.place]);

      var p = TD.byId(places, state.place);
      var cat = cats.filter(function (c) { return c.id === state.cat; })[0];
      var panel = root.querySelector(".explorer__panel");
      var head = cat
        ? '<p class="eyebrow">' + TD.esc(cat.label) + " · " + list.length + " places</p>"
        : '<p class="eyebrow">All interests · ' + list.length + " places</p>";
      var card = p
        ? '<article class="place-card"><div class="img-cover">' + TD.img(p.image, p.imageAlt || p.name, { sizes: "(max-width: 960px) 100vw, 45vw" }) + "</div>" +
          '<div class="place-card__body"><span class="place-card__region">' + TD.esc(regions[p.region] || "") + "</span><h3>" + TD.esc(p.name) + "</h3>" +
          '<div class="place-card__tags">' + p.categories.map(function (c) { return '<span class="badge">' + TD.esc(catName(c)) + "</span>"; }).join("") + "</div>" +
          "<p>" + TD.esc(p.summary) + "</p><ul>" + (p.highlights || []).slice(0, 4).map(function (h) { return "<li>" + TD.esc(h) + "</li>"; }).join("") + "</ul>" +
          '<div class="btn-row"><a class="btn btn--sm" href="destination.html?id=' + p.id + '">Explore ' + TD.esc(p.name) + " " + TD.icon("arrow") + "</a>" +
          '<a class="btn btn--ghost btn--sm" href="plan-your-trip.html?destination=' + encodeURIComponent(p.name + ", Sri Lanka") + '">Plan a visit</a></div></div></article>'
        : '<article class="place-card"><div class="img-cover">' + TD.img((cat || cats[0]).image, "", {}) + '</div><div class="place-card__body"><h3>' +
          TD.esc(cat ? cat.label : "Explore Sri Lanka") + "</h3><p>" + TD.esc(cat ? cat.text : "Choose an interest above, then select a marker on the map.") + "</p></div></article>";
      panel.innerHTML = head + card + '<div class="place-list" role="group" aria-label="Places">' + list.map(function (x) {
        return '<button type="button" data-id="' + x.id + '"' + (x.id === state.place ? ' class="is-active" aria-current="true"' : "") + ">" + TD.esc(x.name) + "</button>";
      }).join("") + "</div>";
      panel.querySelectorAll(".place-list button").forEach(function (b) {
        b.addEventListener("click", function () { select(b.getAttribute("data-id"), false); });
        b.addEventListener("mouseenter", function () { showHover(b.getAttribute("data-id")); });
        b.addEventListener("mouseleave", hideHover);
      });
    }

    if (!state.place || !TD.byId(places, state.place)) {
      var first = filtered()[0];
      state.place = TD.byId(places, "sigiriya") && (!state.cat || TD.byId(places, "sigiriya").categories.indexOf(state.cat) > -1) ? "sigiriya" : first && first.id;
    }
    render();
  };
})();
