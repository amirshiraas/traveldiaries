/* Visa page: country cards from data/visa.js */
(function () {
  var TD = window.TD, $ = function (id) { return document.getElementById(id); };
  var set = TD.visaSettings || {};
  var list = (TD.visas || []).slice().sort(function (a, b) { return (a.status !== "available") - (b.status !== "available"); });
  var TBC = '<span class="tbc">Awaiting confirmation</span>';
  var val = function (v) { return v ? TD.esc(v) : TBC; };
  if (set.lastReviewed) $("visa-reviewed").textContent = "Information last reviewed " + TD.fmtDate(set.lastReviewed) + ".";

  function card(v) {
    var head = '<div class="visa-card__head">' + TD.img(v.image, "", { sizes: "(max-width: 900px) 100vw, 50vw" }) +
      '<div class="visa-card__title"><div><small>' + TD.esc(v.region || "") + "</small><h3>" + TD.esc(v.country) + "</h3></div>" +
      (v.status === "available" ? '<span class="status-pill">' + TD.icon("check") + " We can assist</span>" : '<span class="status-pill status-pill--pending">Details coming soon</span>') + "</div></div>";
    if (v.status !== "available") {
      return '<article class="visa-card visa-card--pending reveal" id="visa-' + v.code + '">' + head + '<div class="visa-card__body"><p class="muted">Visa information for ' + TD.esc(v.country) +
        " is being confirmed by our team. Contact us to check what we can arrange for your trip.</p>" +
        '<div class="visa-card__actions"><a class="btn btn--ghost btn--sm" href="?visa=' + encodeURIComponent(v.country) + '#visa-form">Ask about ' + TD.esc(v.country) + "</a></div></div></article>";
    }
    var opts = (v.options || []).map(function (o) {
      return '<div class="visa-option"><h4>' + TD.esc(o.category) + "</h4><dl>" +
        "<div><dt>Entry</dt><dd>" + val(o.entry) + "</dd></div><div><dt>Stay</dt><dd>" + val(o.duration) + "</dd></div>" +
        "<div><dt>Validity</dt><dd>" + val(o.validity) + "</dd></div><div><dt>Processing</dt><dd>" + val(o.processing) + "</dd></div>" +
        (set.showFees && o.fee ? "<div><dt>Fee</dt><dd>" + TD.esc(o.fee) + "</dd></div>" : "") + "</dl></div>";
    }).join("");
    var det = function (title, body, open) { return "<details" + (open ? " open" : "") + "><summary>" + title + "</summary><div>" + body + "</div></details>"; };
    var docs = v.documents && v.documents.length ? "<ul>" + v.documents.map(function (d) { return "<li>" + TD.esc(d) + "</li>"; }).join("") + "</ul>" : "<p>" + TBC + " — we will send you the current checklist when you enquire.</p>";
    var proc = v.procedure && v.procedure.length ? "<ol>" + v.procedure.map(function (d) { return "<li>" + TD.esc(d) + "</li>"; }).join("") + "</ol>" : "<p>" + TBC + "</p>";
    var cond = v.conditions && v.conditions.length ? "<ul>" + v.conditions.map(function (d) { return "<li>" + TD.esc(d) + "</li>"; }).join("") + "</ul>" : "";
    var dl = (v.checklists || []).map(function (c) { return '<a class="btn btn--ghost btn--sm" href="' + c.file + '" target="_blank" rel="noopener">' + TD.icon("download") + " " + TD.esc(c.label) + "</a>"; }).join("");
    return '<article class="visa-card reveal" id="visa-' + v.code + '">' + head + '<div class="visa-card__body"><div class="visa-options">' + opts + "</div>" +
      det("Required documents", docs) + det("Application procedure", proc) + (cond ? det("Conditions & notes", cond) : "") +
      '<div class="visa-card__actions"><a class="btn btn--sm" href="?visa=' + encodeURIComponent(v.country) + '#visa-form">Enquire about a ' + TD.esc(v.country) + " visa</a>" + dl + "</div></div></article>";
  }
  var ready = list.filter(function (v) { return v.status === "available"; });
  var pending = list.filter(function (v) { return v.status !== "available"; });
  $("visa-grid").innerHTML = ready.map(card).join("");
  $("visa-pending").innerHTML = pending.map(card).join("");
  $("visa-pending-wrap").hidden = !pending.length;

  var sel = $("vf-country");
  sel.insertAdjacentHTML("beforeend", list.map(function (v) { return "<option>" + TD.esc(v.country) + "</option>"; }).join("") + "<option>Other country</option>");
  // when a card's enquiry link is used on the same page, preselect the country
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="?visa="]');
    if (!a) return;
    e.preventDefault();
    var c = decodeURIComponent(a.getAttribute("href").split("=")[1].split("#")[0]);
    sel.value = c;
    history.replaceState(null, "", "?visa=" + encodeURIComponent(c) + "#visa-form");
    $("visa-form").scrollIntoView({ behavior: "smooth" });
    setTimeout(function () { $("vf-name").focus({ preventScroll: true }); }, 600);
  });
})();
