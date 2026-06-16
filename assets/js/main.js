/* ============================================================
   main.js — theme, mobile nav, scrollspy, anchors, accordion, back-to-top
   Vanilla ES6, no dependencies. Loaded with `defer`.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1) Theme (dark/light) ---------- */
  function initTheme() {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem("tlkb-theme"); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved || (prefersDark ? "dark" : "light");
    root.setAttribute("data-theme", theme);

    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("tlkb-theme", next); } catch (e) {}
        btn.setAttribute("aria-label", next === "dark" ? "สลับเป็นโหมดสว่าง" : "สลับเป็นโหมดมืด");
      });
    }
  }

  /* ---------- 2) Mobile sidebar drawer ---------- */
  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var sidebar = document.querySelector(".sidebar");
    if (!toggle || !sidebar) return;

    var overlay = document.querySelector(".sidebar-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "sidebar-overlay";
      document.body.appendChild(overlay);
    }
    function open() { sidebar.classList.add("open"); overlay.classList.add("open"); toggle.setAttribute("aria-expanded", "true"); }
    function close() { sidebar.classList.remove("open"); overlay.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    toggle.addEventListener("click", function () {
      sidebar.classList.contains("open") ? close() : open();
    });
    overlay.addEventListener("click", close);
    sidebar.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- 3) Heading anchor links + collect sections ---------- */
  function initAnchors() {
    var heads = document.querySelectorAll(".content section[id] > h2, .content section[id] > h3");
    heads.forEach(function (h) {
      var sec = h.closest("section");
      if (!sec || !sec.id) return;
      var a = document.createElement("a");
      a.className = "h-anchor";
      a.href = "#" + sec.id;
      a.textContent = "¶";
      a.setAttribute("aria-label", "ลิงก์ไปยังหัวข้อนี้");
      h.appendChild(a);
    });
  }

  /* ---------- 4) Scrollspy (highlight sidebar link of active section) ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.sidebar nav a[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (l) {
      var id = l.getAttribute("href").slice(1);
      if (id) map[id] = l;
    });
    var visible = new Set();
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) visible.add(en.target.id);
        else visible.delete(en.target.id);
      });
      // pick the topmost visible section
      var ids = Object.keys(map).filter(function (id) { return visible.has(id); });
      links.forEach(function (l) { l.classList.remove("active"); });
      if (ids.length) {
        var first = ids[0];
        if (map[first]) map[first].classList.add("active");
      }
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  /* ---------- 5) Accordion: close siblings on open (optional UX) ---------- */
  function initAccordion() {
    document.querySelectorAll(".accordion").forEach(function (acc) {
      var items = acc.querySelectorAll("details");
      items.forEach(function (d) {
        d.addEventListener("toggle", function () {
          if (d.open && acc.hasAttribute("data-single")) {
            items.forEach(function (o) { if (o !== d) o.open = false; });
          }
        });
      });
    });
  }

  /* ---------- 6) Back to top ---------- */
  function initBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      if (window.scrollY > 480) btn.classList.add("show");
      else btn.classList.remove("show");
    }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- 7) Footer year ---------- */
  function initYear() {
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear() + 543; // พ.ศ.
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMobileNav();
    initAnchors();
    initScrollSpy();
    initAccordion();
    initBackToTop();
    initYear();
  });

  // apply theme ASAP to avoid flash
  initTheme();
})();
