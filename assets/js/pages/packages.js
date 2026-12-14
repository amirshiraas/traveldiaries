/* Packages list with filters: packages.html?type=inbound|outbound&category=<id>&q=<text> */
(function () {
  var TD = window.TD, $ = function (id) { return document.getElementById(id); };
  var all = (TD.packages || []).slice();
  var cats = TD.packageCategories || {};
  var state = { type: TD.qs("type") || "all", cat: TD.qs("category") || "all", q: TD.qs("q") || "" };

  // current packages first, then seasonal (validity passed); featured first within each group
  all.sort(function (a, b) { return (TD.pkgExpired(a) - TD.pkgExpired(b)) || ((b.featured ? 1 : 0) - (a.featured ? 1 : 0)); });

  function chip(group, id, label, n) {
    return '<button type="button" class="chip" data-group="' + group + '" data-id="' + id + '" aria-pressed="false">' + TD.esc(label) + (n != null ? ' <span class="count">' + n + "</span>" : "") + "</button>";
  }
  var types = [["all", "All packages"], ["inbound", "Inbound · Sri Lanka"], ["outbound", "Outbound · Abroad"]];
  $("type-filters").innerHTML = types.map(function (t) {
    return chip("type", t[0], t[1], t[0] === "all" ? all.length : all.filter(function (p) { return p.type === t[0]; }).length);
  }).join("");
  // only show holiday styles that have at least one package
  var styles = Object.keys(cats).filter(function (k) { return k !== "inbound" && k !== "outbound" && all.some(function (p) { return (p.categories || []).indexOf(k) > -1; }); });
  if (state.cat !== "all" && styles.indexOf(state.cat) < 0) state.cat = "all";
  $("cat-filters").innerHTML = chip("cat", "all", "Any style") + styles.map(function (k) {
    return chip("cat", k, cats[k].label, all.filter(function (p) { return (p.categories || []).indexOf(k) > -1; }).length);
  }).join("");
  $("pkg-search").value = state.q;

  function render() {
    document.querySelectorAll(".chip").forEach(function (c) {
      var on = c.getAttribute("data-id") === (c.getAttribute("data-group") === "type" ? state.type : state.cat);
      c.setAttribute("aria-pressed", String(on));
    });
    var q = state.q.trim().toLowerCase();
    var list = all.filter(function (p) {
      if (state.type !== "all" && p.type !== state.type) return false;
      if (state.cat !== "all" && (p.categories || []).indexOf(state.cat) < 0) return false;
      if (q) {
        var hay = [p.title, p.subtitle, p.destination, (p.countries || []).join(" "), (p.route || []).join(" ")].join(" ").toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    $("pkg-grid").innerHTML = list.map(TD.pkgCard).join("");
    $("pkg-empty").hidden = list.length > 0;
    $("pkg-count").textContent = list.length + " package" + (list.length === 1 ? "" : "s") + " · Prices on request — enquire for a personalised quotation";
    TD.observe($("pkg-grid"));
    var u = new URL(location.href);
    ["type", "cat"].forEach(function (k) { var key = k === "cat" ? "category" : k; if (state[k] !== "all") u.searchParams.set(key, state[k]); else u.searchParams.delete(key); });
    if (q) u.searchParams.set("q", state.q); else u.searchParams.delete("q");
    history.replaceState(null, "", u.pathname + u.search);
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest(".chip[data-group]");
    if (!c) return;
    state[c.getAttribute("data-group")] = c.getAttribute("data-id");
    render();
  });
  var t;
  $("pkg-search").addEventListener("input", function (e) { clearTimeout(t); t = setTimeout(function () { state.q = e.target.value; render(); }, 150); });
  render();
})();
