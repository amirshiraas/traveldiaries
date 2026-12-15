/* ==========================================================================
   Interactive map explorers (Destinations page)
   - TD.initExplorer(root)       Sri Lanka   — needs data/sri-lanka-map.js (TD_MAP) + data/destinations.js
   - TD.initWorldExplorer(root)  World       — needs data/world-map.js (TD_WORLD) + data/destinations.js
   Both share TD.mapExplorer(root, cfg): interest chips, an SVG map with markers,
   a detail card and a scrollable place list, sized to fit one screen on desktop.
   Address bar: Sri Lanka ?interest=&place=   World ?wi=&wp=
   ========================================================================== */
(function () {
  "use strict";
  var TD = window.TD;
  var NS = "http://www.w3.org/2000/svg";
  var f1 = function (v) { return v.toFixed(1); };

  TD.mapExplorer = function (root, cfg) {
    var places = cfg.places, cats = cfg.cats;
    var P = cfg.params;
    var state = { cat: TD.qs(P.cat) || null, place: TD.qs(P.place) || null };
    if (state.cat && !cats.some(function (c) { return c.id === state.cat; })) state.cat = null;
    var catName = function (id) { var c = TD.byId(cats, id); return c ? c.short : id; };
    var count = function (id) { return places.filter(function (p) { return p.categories.indexOf(id) > -1; }).length; };

    root.classList.add("xp", cfg.cls || "xp--map");
    root.innerHTML =
      '<div class="explorer__cats" role="group" aria-label="Filter by interest">' +
      '<button type="button" class="cat-btn cat-btn--all" data-cat="" aria-pressed="false" aria-label="All interests, ' + places.length + ' places"><span class="cat-btn__label">All</span><span class="cat-btn__count">' + places.length + "</span></button>" +
      cats.map(function (c) {
        return '<button type="button" class="cat-btn" data-cat="' + c.id + '" aria-pressed="false" title="' + TD.esc(c.label) + '" aria-label="' + TD.esc(c.label) + ", " + count(c.id) + ' places">' +
          '<span class="cat-btn__img">' + TD.img(c.image, "", { sizes: "48px", w: 820, h: 820 }) + "</span>" +
          '<span class="cat-btn__label">' + TD.esc(c.short || c.label) + '</span><span class="cat-btn__count">' + count(c.id) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="explorer">' +
      '<div class="map-wrap"><div class="map-hover-card" aria-hidden="true"><img alt="" width="230" height="144" src="' + (places[0] ? places[0].image + "-md.webp" : "") + '" loading="lazy"><div><strong></strong><span></span></div></div>' +
      '<div class="map-legend"><i></i><span>' + TD.esc(cfg.legend || "Select a marker to explore") + "</span></div></div>" +
      '<div class="explorer__panel"><div class="explorer__card" aria-live="polite"></div><div class="explorer__list"></div></div></div>';

    /* ---- SVG map ---- */
    var vb = cfg.map.viewBox;
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", vb.join(" "));
    svg.setAttribute("class", "map-svg");
    svg.setAttribute("preserveAspectRatio", cfg.map.fit || "xMidYMid meet");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", cfg.ariaLabel);
    svg.innerHTML = cfg.map.html;
    var overlay = document.createElementNS(NS, "g"); // flight paths etc. sit under the markers
    overlay.setAttribute("class", "map-overlay");
    svg.appendChild(overlay);

    var markers = {}, R = cfg.markerR || 8;
    places.forEach(function (p, i) {
      var xy = cfg.map.project(p.lat, p.lon);
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "map-marker");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", p.name + " — " + cfg.regionOf(p));
      g.setAttribute("data-id", p.id);
      g.style.setProperty("--pd", ((i * 0.37) % 2.4).toFixed(2) + "s");
      var side = (cfg.labelSide && cfg.labelSide[p.id]) || (xy[0] > vb[0] + vb[2] * 0.72 ? "l" : "r");
      var lx = side === "l" ? xy[0] - R * 2 : side === "r" ? xy[0] + R * 2 : xy[0];
      var ly = side === "t" ? xy[1] - R * 1.8 : side === "b" ? xy[1] + R * 3.2 : xy[1] + R * 0.62;
      var anchor = side === "l" ? "end" : side === "r" ? "start" : "middle";
      g.innerHTML = '<circle class="m-pulse" cx="' + f1(xy[0]) + '" cy="' + f1(xy[1]) + '" r="' + R + '"/>' +
        '<circle class="m-hit" cx="' + f1(xy[0]) + '" cy="' + f1(xy[1]) + '" r="' + R * 2 + '" fill="transparent"/>' +
        '<circle class="m-dot" cx="' + f1(xy[0]) + '" cy="' + f1(xy[1]) + '" r="' + R + '"/>' +
        '<text class="m-label" x="' + f1(lx) + '" y="' + f1(ly) + '" text-anchor="' + anchor + '">' + TD.esc(p.name) + "</text>";
      svg.appendChild(g);
      markers[p.id] = g;
    });
    var wrap = root.querySelector(".map-wrap");
    wrap.insertBefore(svg, wrap.firstChild);

    /* ---- hover preview: always beside the marker, never on top of it ---- */
    var hover = root.querySelector(".map-hover-card");
    function showHover(id) {
      var p = TD.byId(places, id), g = markers[id];
      if (!p || !g) return;
      var img = hover.querySelector("img");
      if (img.getAttribute("src") !== p.image + "-md.webp") img.src = p.image + "-md.webp";
      hover.querySelector("strong").textContent = p.name;
      hover.querySelector("span").textContent = cfg.regionOf(p);
      var wr = wrap.getBoundingClientRect(), dr = g.querySelector(".m-dot").getBoundingClientRect();
      var w = hover.offsetWidth, h = hover.offsetHeight, gap = 14;
      var cx = dr.left - wr.left + dr.width / 2, top = dr.top - wr.top, bottom = dr.bottom - wr.top;
      var left = Math.min(Math.max(cx - w / 2, 8), wr.width - w - 8);
      var y = top - h - gap;                                     // above the marker…
      if (y < 8) y = bottom + gap;                               // …or below it when there is no room above
      if (y + h > wr.height - 8) {                               // neither fits: put it to the side
        y = Math.min(Math.max(top + dr.height / 2 - h / 2, 8), wr.height - h - 8);
        left = cx + w + gap * 2 < wr.width ? cx + gap * 1.5 : cx - w - gap * 1.5;
      }
      hover.style.left = left + "px"; hover.style.top = y + "px";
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
      var id = b.getAttribute("data-cat") || null;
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
        root.querySelector(".explorer__card").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function sync() {
      var u = new URL(location.href);
      if (state.cat) u.searchParams.set(P.cat, state.cat); else u.searchParams.delete(P.cat);
      if (state.place) u.searchParams.set(P.place, state.place); else u.searchParams.delete(P.place);
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    }

    function render() {
      var list = filtered();
      root.querySelectorAll(".cat-btn").forEach(function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-cat") || null) === state.cat)); });
      Object.keys(markers).forEach(function (id) {
        var match = list.some(function (p) { return p.id === id; });
        markers[id].classList.toggle("is-match", match);
        markers[id].classList.toggle("is-dim", !match);
        markers[id].classList.toggle("is-active", id === state.place);
        markers[id].querySelector(".m-label").style.opacity = (state.cat || cfg.alwaysLabels) && match ? 1 : "";
      });
      if (state.place && markers[state.place]) svg.appendChild(markers[state.place]); // active marker on top
      var p = TD.byId(places, state.place);
      if (cfg.onRender) cfg.onRender(p, list, svg, overlay);

      var cat = TD.byId(cats, state.cat);
      root.querySelector(".explorer__card").innerHTML = p
        ? '<article class="place-card"><div class="img-cover">' + TD.img(p.image, p.imageAlt || p.name, { sizes: "(max-width: 960px) 100vw, 40vw" }).replace("<img ", p.focus ? '<img style="object-position:' + p.focus + '" ' : "<img ") + "</div>" +
          '<div class="place-card__body"><span class="place-card__region">' + TD.esc(cfg.regionOf(p)) + "</span><h3>" + TD.esc(p.name) + "</h3>" +
          '<div class="place-card__tags">' + p.categories.map(function (c) { return '<span class="badge">' + TD.esc(catName(c)) + "</span>"; }).join("") + "</div>" +
          "<p>" + TD.esc(p.summary) + "</p><ul>" + (p.highlights || []).slice(0, 4).map(function (h) { return "<li>" + TD.esc(h) + "</li>"; }).join("") + "</ul>" +
          '<div class="btn-row"><a class="btn btn--sm" href="destination?id=' + p.id + '">Explore<span class="sr-only"> ' + TD.esc(p.name) + "</span> " + TD.icon("arrow") + "</a>" +
          '<a class="btn btn--ghost btn--sm" href="plan-your-trip?destination=' + encodeURIComponent(cfg.planName(p)) + '">Plan a visit</a></div></div></article>'
        : '<article class="place-card"><div class="img-cover">' + TD.img((cat || cats[0]).image, "", {}) + '</div><div class="place-card__body"><h3>' +
          TD.esc(cat ? cat.label : cfg.allLabel) + "</h3><p>" + TD.esc(cat ? cat.text : cfg.allText) + "</p></div></article>";
      if (listKey !== (state.cat || "")) buildList(list, cat);
      markActive();
      fitCard();
    }

    /* ---- place strip: one row that drifts slowly sideways; pauses on hover, touch and keyboard focus ---- */
    var listKey = null, strip = null, drift = { paused: 0, visible: true, x: 0 };
    function buildList(list, cat) {
      listKey = state.cat || "";
      var btns = function (clone) {
        return list.map(function (x) {
          return '<button type="button" data-id="' + x.id + '"' + (clone ? ' class="is-clone" tabindex="-1" aria-hidden="true"' : "") + ">" + TD.esc(x.name) + "</button>";
        }).join("");
      };
      root.querySelector(".explorer__list").innerHTML =
        '<p class="explorer__list-head">' + TD.esc(cat ? cat.label : "All interests") + " · " + list.length + " " + (list.length === 1 ? "place" : "places") + "</p>" +
        '<div class="place-list" role="group" aria-label="Places"><div class="place-list__track">' + btns(false) + "</div></div>";
      strip = root.querySelector(".place-list");
      var track = strip.firstChild;
      strip.classList.remove("is-looping");
      if (!reduceMotion && track.scrollWidth > strip.clientWidth + 4) { // long enough to drift: add a copy for a seamless loop
        track.insertAdjacentHTML("beforeend", btns(true));
        strip.classList.add("is-looping");
      }
      drift.x = 0; strip.scrollLeft = 0;
      track.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () { select(b.getAttribute("data-id"), false); });
        b.addEventListener("mouseenter", function () { showHover(b.getAttribute("data-id")); });
        b.addEventListener("mouseleave", hideHover);
      });
      ["mouseenter", "focusin", "pointerdown", "wheel", "touchstart"].forEach(function (ev) { strip.addEventListener(ev, function () { pause(ev === "mouseenter" || ev === "focusin" ? Infinity : 4000); }, { passive: true }); });
      strip.addEventListener("mouseleave", function () { pause(1200); });
      strip.addEventListener("focusout", function () { pause(1200); });
      strip.addEventListener("scroll", function () { if (Date.now() < drift.paused) drift.x = strip.scrollLeft; }, { passive: true });
    }
    function pause(ms) { drift.paused = ms === Infinity ? Infinity : Date.now() + ms; }
    function markActive() {
      if (!strip) return;
      var target = null, best = Infinity, focused = false;
      strip.querySelectorAll("button").forEach(function (b) {
        var on = b.getAttribute("data-id") === state.place;
        b.classList.toggle("is-active", on);
        if (!b.classList.contains("is-clone")) { if (on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }
        if (!on) return;
        if (document.activeElement === b) focused = true;
        // the strip loops, so glide to whichever copy of the name is nearest
        var left = Math.max(0, b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2), d = Math.abs(left - strip.scrollLeft);
        if (d < best) { best = d; target = left; }
      });
      if (target !== null && !focused) { // bring the selected name into view, then keep drifting from there
        pause(4500);
        drift.x = target;
        strip.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { drift.visible = en[0].isIntersecting; }).observe(root);
      var last = 0;
      (function tick(t) {
        var dt = Math.min(64, t - (last || t)); last = t;
        if (strip && strip.classList.contains("is-looping") && drift.visible && !document.hidden && Date.now() >= drift.paused) {
          var half = strip.firstChild.scrollWidth / 2;
          drift.x += dt * 0.028; // about 28px per second
          if (drift.x >= half) drift.x -= half;
          strip.scrollLeft = drift.x;
        }
        requestAnimationFrame(tick);
      })(0);
    }

    /* ---- detail card: never scrolls. The photo gives up space first; on very short screens
       the bullet points, then the tags, step aside so the text and buttons always fit. ---- */
    function fitCard() {
      var box = root.querySelector(".explorer__card"), card = box.querySelector(".place-card");
      if (!card) return;
      card.classList.remove("fit-1", "fit-2", "fit-3", "fit-4", "fit-5");
      if (getComputedStyle(box).overflow !== "hidden") return; // stacked phone layout: natural height
      ["fit-1", "fit-2", "fit-3", "fit-4", "fit-5"].some(function (c) {
        if (card.scrollHeight <= card.clientHeight + 1) return true;
        card.classList.add(c);
        return false;
      });
    }
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(fitCard, 120); });

    if (!state.place || !TD.byId(places, state.place)) {
      var first = filtered()[0], d = TD.byId(places, cfg.defaultPlace);
      state.place = d && (!state.cat || d.categories.indexOf(state.cat) > -1) ? d.id : first && first.id;
    }
    render();
  };

  /* ------------------------------------------------------------ Sri Lanka */
  TD.initExplorer = function (root) {
    var M = window.TD_MAP;
    if (!root || !M) return;
    var project = function (lat, lon) { return [(lon - M.lon0) * M.k * M.scale, (M.lat1 - lat) * M.scale]; };
    var html = '<path class="map-land" d="' + M.path + '"/>';
    // Delft (Neduntheevu) is too small for the Natural Earth outline — approximate shape added here
    var delft = [[9.556, 79.682], [9.549, 79.716], [9.527, 79.737], [9.497, 79.727], [9.481, 79.697], [9.494, 79.661], [9.526, 79.654]];
    html += '<path class="map-land" d="M' + delft.map(function (c) { return project(c[0], c[1]).map(f1).join(","); }).join("L") + 'Z"/>';
    var bob = project(9.55, 81.35), io = project(6.0, 81.55);
    html += '<text class="map-label-sea" x="' + bob[0].toFixed(0) + '" y="' + bob[1].toFixed(0) + '">Bay of Bengal</text>';
    html += '<text class="map-label-sea" x="' + io[0].toFixed(0) + '" y="' + io[1].toFixed(0) + '" text-anchor="middle">Indian Ocean</text>';
    html += '<g transform="translate(560,40)"><circle r="20" fill="none" stroke="rgba(20,56,43,.35)"/><path d="M0,-14 L5,4 L0,0 L-5,4Z" fill="#14382b"/><text class="map-compass" y="-26" text-anchor="middle">N</text></g>';
    var pad = 10, regions = TD.slRegions || {};
    TD.mapExplorer(root, {
      cls: "xp--sl",
      places: TD.slDestinations || [], cats: TD.slCategories || [],
      params: { cat: "interest", place: "place" },
      map: { viewBox: [-pad, -pad, M.width + pad * 2, M.height + pad * 2], html: html, project: project },
      regionOf: function (p) { return regions[p.region] || ""; },
      planName: function (p) { return p.name + ", Sri Lanka"; },
      ariaLabel: "Map of Sri Lanka with " + (TD.slDestinations || []).length + " destinations",
      allLabel: "Explore Sri Lanka", allText: "Choose an interest above, then select a marker on the map.",
      defaultPlace: "sigiriya"
    });
  };

  /* ------------------------------------------------------------ World */
  TD.initWorldExplorer = function (root) {
    var W = window.TD_WORLD;
    if (!root || !W) return;
    var places = TD.worldDestinations || [];
    var mercY = function (lat) { return W.R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)); };
    var Y1 = mercY(W.lat1);
    var project = function (lat, lon) { return [(lon - W.lon0) * Math.PI / 180 * W.R, Y1 - mercY(lat)]; };
    var featured = {};
    places.forEach(function (p) { (p.iso || []).forEach(function (c) { featured[c] = (featured[c] || []).concat(p.id); }); });
    var html = '<g class="map-world">' + Object.keys(W.countries).map(function (c) {
      return '<path class="map-country' + (featured[c] ? " is-dest" : "") + (c === "LKA" ? " is-home" : "") + '" data-iso="' + c + '" d="' + W.countries[c] + '"/>';
    }).join("") + "</g>";
    var sea = [["Indian Ocean", -9, 80], ["Arabian Sea", 15, 63], ["Bay of Bengal", 16, 86.5], ["South China Sea", 8.5, 116], ["Mediterranean", 35, 18]];
    html += sea.map(function (s) { var xy = project(s[1], s[2]); return '<text class="map-label-sea" x="' + f1(xy[0]) + '" y="' + f1(xy[1]) + '" text-anchor="middle">' + s[0] + "</text>"; }).join("");
    var home = project(6.93, 79.85);
    html += '<g class="map-home" aria-hidden="true"><circle cx="' + f1(home[0]) + '" cy="' + f1(home[1]) + '" r="11" class="map-home__ring"/>' +
      '<circle cx="' + f1(home[0]) + '" cy="' + f1(home[1]) + '" r="4.5" class="map-home__dot"/>' +
      '<text x="' + f1(home[0] - 15) + '" y="' + f1(home[1] + 4) + '" text-anchor="end" class="map-home__label">Colombo</text></g>';

    TD.mapExplorer(root, {
      cls: "xp--world",
      places: places, cats: TD.worldCategories || [],
      params: { cat: "wi", place: "wp" },
      map: { viewBox: [0, 0, W.width, W.height], html: html, project: project, fit: "xMinYMid slice" }, // fills the frame; trims the empty Pacific first
      markerR: window.matchMedia("(max-width: 960px)").matches ? 9 : 6.5, alwaysLabels: true, // bigger dots where the map is drawn small
      labelSide: { malaysia: "l", singapore: "r", maldives: "b", vietnam: "r", thailand: "t", europe: "t", bali: "b", dubai: "l", azerbaijan: "r", china: "t" },
      regionOf: function (p) { return p.region + (p.pin && p.pin !== p.name ? " · " + p.pin : ""); },
      planName: function (p) { return p.name; },
      ariaLabel: "World map with " + places.length + " international destinations",
      legend: "Flights from Colombo · select a destination",
      allLabel: "Holidays beyond Sri Lanka", allText: "Choose an interest above, then select a destination on the map.",
      defaultPlace: "thailand",
      onRender: function (p, list, svg, overlay) {
        var ids = list.map(function (x) { return x.id; });
        svg.querySelectorAll(".map-country.is-dest").forEach(function (el) {
          var owners = featured[el.getAttribute("data-iso")] || [];
          el.classList.toggle("is-match", owners.some(function (o) { return ids.indexOf(o) > -1; }));
          el.classList.toggle("is-active", !!p && owners.indexOf(p.id) > -1);
        });
        overlay.innerHTML = "";
        if (!p) return;
        // curved flight path from Colombo to the selected destination
        var to = project(p.lat, p.lon), dx = to[0] - home[0], dy = to[1] - home[1];
        var dist = Math.sqrt(dx * dx + dy * dy) || 1, bend = Math.min(dist * 0.28, 110);
        var nx = -dy / dist, ny = dx / dist;            // unit normal; bow the arc upwards (towards the north)
        if (ny > 0) { nx = -nx; ny = -ny; }
        var mx = (home[0] + to[0]) / 2 + nx * bend, my = (home[1] + to[1]) / 2 + ny * bend;
        var path = document.createElementNS(NS, "path");
        path.setAttribute("class", "map-flight");
        path.setAttribute("pathLength", "1");
        path.setAttribute("d", "M" + f1(home[0]) + "," + f1(home[1]) + " Q" + f1(mx) + "," + f1(my) + " " + f1(to[0]) + "," + f1(to[1]));
        overlay.appendChild(path);
      }
    });
  };
})();
