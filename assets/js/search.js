/* ============================================================
   search.js — client-side search over search-index.json
   Path-aware (works at site root and in /pages/x/). Loaded `defer`.
   ============================================================ */
(function () {
  "use strict";

  var BASE = document.documentElement.getAttribute("data-base") || "";
  var index = [];
  var loaded = false;

  var input = document.querySelector(".search input");
  var box = document.querySelector(".search-results");
  if (!input || !box) return;

  function load() {
    if (loaded) return;
    loaded = true;
    fetch(BASE + "assets/js/search-index.json")
      .then(function (r) { return r.json(); })
      .then(function (data) { index = data; render(input.value); })
      .catch(function () { loaded = false; });
  }

  // normalize: lowercase + strip Thai tone/diacritics for looser match
  function norm(s) {
    return (s || "").toLowerCase().replace(/[็-๎ั]/g, "").trim();
  }

  function search(q) {
    var nq = norm(q);
    if (!nq) return [];
    var terms = nq.split(/\s+/).filter(Boolean);
    var scored = [];
    index.forEach(function (item) {
      var hay = norm(item.title + " " + (item.keywords || "") + " " + (item.cat || ""));
      var score = 0;
      terms.forEach(function (t) {
        var i = hay.indexOf(t);
        if (i === -1) { score = -999; return; }
        score += 10 - Math.min(i, 9);
        if (norm(item.title).indexOf(t) !== -1) score += 8;
      });
      if (score > 0) scored.push({ item: item, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 8).map(function (s) { return s.item; });
  }

  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  function render(q) {
    var results = search(q);
    if (!norm(q)) { box.classList.remove("open"); box.innerHTML = ""; return; }
    if (!results.length) {
      box.innerHTML = '<div class="sr-empty">ไม่พบหัวข้อที่ตรงกับ “' + esc(q) + '”</div>';
      box.classList.add("open"); return;
    }
    box.innerHTML = results.map(function (it) {
      return '<a class="sr-item" href="' + BASE + it.url + '">' +
        '<span class="sr-cat">' + esc(it.cat || "") + '</span>' +
        '<strong>' + esc(it.title) + '</strong>' +
        (it.desc ? '<span>' + esc(it.desc) + '</span>' : '') +
        '</a>';
    }).join("");
    box.classList.add("open");
  }

  var activeIdx = -1;
  function items() { return Array.prototype.slice.call(box.querySelectorAll(".sr-item")); }
  function setActive(i) {
    var list = items();
    list.forEach(function (el) { el.classList.remove("active"); });
    if (i >= 0 && i < list.length) { list[i].classList.add("active"); list[i].scrollIntoView({ block: "nearest" }); }
    activeIdx = i;
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", function () { activeIdx = -1; render(input.value); });
  input.addEventListener("keydown", function (e) {
    var list = items();
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(Math.min(activeIdx + 1, list.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(activeIdx - 1, 0)); }
    else if (e.key === "Enter") { if (activeIdx >= 0 && list[activeIdx]) { window.location.href = list[activeIdx].getAttribute("href"); } }
    else if (e.key === "Escape") { box.classList.remove("open"); input.blur(); }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search")) box.classList.remove("open");
  });
})();
