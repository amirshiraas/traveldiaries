/* Journal list */
(function () {
  var TD = window.TD, all = (TD.articles || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  var cats = [];
  all.forEach(function (a) { if (cats.indexOf(a.category) < 0) cats.push(a.category); });
  var cur = TD.qs("topic") || "all";
  var f = document.getElementById("j-filters");
  f.innerHTML = '<button type="button" class="chip" data-c="all">All</button>' + cats.map(function (c) { return '<button type="button" class="chip" data-c="' + TD.esc(c) + '">' + TD.esc(c) + "</button>"; }).join("");
  function render() {
    f.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-c") === cur)); });
    var list = all.filter(function (a) { return cur === "all" || a.category === cur; });
    var lead = list[0];
    document.getElementById("j-lead").innerHTML = lead ? TD.postCard(lead).replace('class="post-card reveal"', 'class="post-card post-card--lead reveal"').replace("</div><div class=\"post-card__meta\">", "</div><div><div class=\"post-card__meta\">").replace(/<\/p><\/a>$/, '</p><span class="link-arrow">Read the guide ' + TD.icon("arrow") + "</span></div></a>") : "";
    document.getElementById("j-grid").innerHTML = list.slice(1).map(TD.postCard).join("");
    TD.observe();
  }
  f.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (!c) return; cur = c.getAttribute("data-c"); render(); });
  render();
})();
