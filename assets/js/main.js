/* Exclusive Car Care — site interactions. Vanilla JS, no dependencies. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var on = function (el, ev, fn, o) { el && el.addEventListener(ev, fn, o); };

  /* ---- Header: solid on scroll --------------------------------------- */
  var header = document.querySelector(".site-header");
  var setScrolled = function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  };
  setScrolled();
  on(window, "scroll", setScrolled, { passive: true });

  /* ---- Mobile menu ---------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");
  var backdrop = document.querySelector(".nav-backdrop");
  var closeMenu = function () {
    if (!menu) return;
    menu.classList.remove("open");
    toggle && toggle.classList.remove("open");
    backdrop && backdrop.classList.remove("open");
    toggle && toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  };
  var openMenu = function () {
    menu.classList.add("open");
    toggle.classList.add("open");
    backdrop && backdrop.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
  };
  on(toggle, "click", function () {
    menu.classList.contains("open") ? closeMenu() : openMenu();
  });
  on(backdrop, "click", closeMenu);
  menu && menu.querySelectorAll("a").forEach(function (a) { on(a, "click", closeMenu); });
  on(document, "keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---- Hero video: force autoplay on mobile --------------------------- */
  /* Runs even with reduced-motion (owner wants the ambient hero to play);
     muted+playsinline is what lets iOS/Android autoplay without a tap. */
  var heroVid = document.querySelector(".hero-media video");
  if (heroVid) {
    heroVid.muted = true; heroVid.defaultMuted = true; heroVid.playsInline = true;
    heroVid.setAttribute("muted", ""); heroVid.setAttribute("playsinline", "");
    var vtries = 0;
    var kickVid = function () {
      if (!heroVid.paused && !heroVid.ended) return;
      var p = heroVid.play();
      if (p && p.catch) p.catch(function () { if (vtries++ < 8) setTimeout(kickVid, 350); });
    };
    kickVid();
    ["loadedmetadata", "loadeddata", "canplay", "canplaythrough"].forEach(function (ev) { on(heroVid, ev, kickVid); });
    on(document, "visibilitychange", function () { if (!document.hidden) kickVid(); });
    // Absolute last resort: start on the very first interaction of any kind.
    ["touchstart", "pointerdown", "click", "scroll", "keydown"].forEach(function (ev) {
      on(document, ev, kickVid, { once: true, passive: true });
    });
  }

  /* ---- Scroll reveal -------------------------------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -10% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- FAQ accordion -------------------------------------------------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    on(q, "click", function () {
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
      a.style.height = open ? a.scrollHeight + "px" : "0px";
    });
  });
  on(window, "resize", function () {
    document.querySelectorAll(".faq-item.open .faq-a").forEach(function (a) {
      a.style.height = a.scrollHeight + "px";
    });
  });

  /* ---- Gallery lightbox ---------------------------------------------- */
  var figures = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox] figure, .gallery figure"));
  if (figures.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    var igLabel = document.documentElement.lang === "el" ? "Δείτε στο Instagram" : "View on Instagram";
    lb.innerHTML =
      '<button class="lightbox-btn lb-close" aria-label="Close">' +
      '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button class="lightbox-btn lb-prev" aria-label="Previous">' +
      '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>' +
      '<button class="lightbox-btn lb-next" aria-label="Next">' +
      '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>' +
      '<a class="lb-ig" href="https://www.instagram.com/exclusive_car_care_cy/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.1a6.7 6.7 0 100 13.4 6.7 6.7 0 000-13.4zm0 11a4.3 4.3 0 110-8.6 4.3 4.3 0 010 8.6zm6.2-11.2a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z"/></svg>' + igLabel + '</a>' +
      '<img alt="">';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var idx = 0, lastFocus = null;
    var sources = figures.map(function (f) {
      var im = f.querySelector("img");
      return { src: im.getAttribute("data-full") || im.src, alt: im.alt };
    });
    var show = function (i) {
      idx = (i + sources.length) % sources.length;
      lbImg.src = sources[idx].src;
      lbImg.alt = sources[idx].alt;
    };
    var open = function (i) {
      lastFocus = document.activeElement;
      show(i); lb.classList.add("open");
      lb.querySelector(".lb-close").focus();
    };
    var close = function () {
      lb.classList.remove("open"); lbImg.src = "";
      lastFocus && lastFocus.focus();
    };
    figures.forEach(function (f, i) {
      f.setAttribute("tabindex", "0");
      f.setAttribute("role", "button");
      on(f, "click", function () { open(i); });
      on(f, "keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
      });
    });
    on(lb.querySelector(".lb-close"), "click", close);
    on(lb.querySelector(".lb-next"), "click", function () { show(idx + 1); });
    on(lb.querySelector(".lb-prev"), "click", function () { show(idx - 1); });
    on(lb, "click", function (e) { if (e.target === lb) close(); });
    on(document, "keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  /* ---- Back to top ---------------------------------------------------- */
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    on(window, "scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 700);
    }, { passive: true });
    on(toTop, "click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---- Footer year ---------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Contact form → compose a WhatsApp message (no backend needed) --- */
  document.querySelectorAll("form[data-contact]").forEach(function (form) {
    on(form, "submit", function (e) {
      e.preventDefault();
      var wa = form.getAttribute("data-wa") || "35799633990";
      var get = function (n) { var f = form.querySelector('[name="' + n + '"]'); return f ? f.value.trim() : ""; };
      var L = form.getAttribute("data-labels");
      L = L ? JSON.parse(L) : { intro: "New enquiry from your website", name: "Name", phone: "Phone", vehicle: "Vehicle", service: "Service", message: "Message" };
      var lines = [L.intro, ""];
      if (get("name")) lines.push(L.name + ": " + get("name"));
      if (get("phone")) lines.push(L.phone + ": " + get("phone"));
      if (get("vehicle")) lines.push(L.vehicle + ": " + get("vehicle"));
      if (get("service")) lines.push(L.service + ": " + get("service"));
      if (get("message")) lines.push(L.message + ": " + get("message"));
      var url = "https://wa.me/" + wa + "?text=" + encodeURIComponent(lines.join("\n"));
      var note = form.querySelector("[data-form-note]");
      if (note) note.hidden = false;
      window.open(url, "_blank", "noopener");
    });
  });
})();
