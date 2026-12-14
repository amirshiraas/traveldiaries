/* Trip planner: shows the package / itinerary the visitor came from and ticks a requested service */
(function () {
  var TD = window.TD;
  var pid = TD.qs("package"), it = TD.qs("itinerary"), svc = TD.qs("service");
  var p = pid && TD.byId(TD.packages, pid);
  var ctx = document.getElementById("plan-context");
  if (p) {
    ctx.innerHTML = '<div class="notice notice--forest">' + TD.icon("suitcase") + '<div>You\'re enquiring about <strong>' + TD.esc(p.title) + "</strong> (" + TD.esc(TD.pkgDuration(p)) +
      '). <a href="package.html?id=' + encodeURIComponent(p.id) + '" style="text-decoration:underline">View package</a></div></div>';
    document.addEventListener("DOMContentLoaded", function () { var h = document.querySelector('[name="package"]'); if (h) h.value = p.title + " (" + TD.pkgDuration(p) + ")"; });
  } else if (it) {
    ctx.innerHTML = '<div class="notice notice--forest">' + TD.icon("route") + "<div>You're planning around our sample route <strong>" + TD.esc(it) + "</strong>.</div></div>";
  }
  if (svc) document.querySelectorAll("[data-prefill-check]").forEach(function (c) { if (c.getAttribute("data-prefill-check") === svc) c.checked = true; });
})();
