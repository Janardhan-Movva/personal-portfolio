/* =====================================================================
   Portfolio renderer + interactions
   Everything shown on the page comes from window.PORTFOLIO (content.js).
   ===================================================================== */
(function () {
  "use strict";

  var data = window.PORTFOLIO;
  if (!data) {
    console.error("PORTFOLIO data missing: check that js/content.js loads before js/main.js.");
    return;
  }

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var richPointer = finePointer && !reduceMotion;

  /* ---------- Helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Escape text and highlight any "[ADD ...]" placeholder so it stands out in the draft.
  function t(str) {
    return escapeHTML(str).replace(/\[ADD[^\]]*\]/g, function (m) { return '<span class="ph">' + m + "</span>"; });
  }

  function isPlaceholder(str) { return !str || /\[ADD/.test(str); }
  function hasLink(url) { return url && url !== "#" && !isPlaceholder(url); }

  // Button/link that renders disabled until a real URL is provided.
  function linkBtn(url, label, cls, download) {
    if (hasLink(url)) {
      var external = /^https?:/i.test(url);
      return '<a class="' + cls + '" href="' + escapeHTML(url) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") +
        (download ? " download" : "") + ">" + label + "</a>";
    }
    return '<span class="' + cls + ' is-disabled" aria-disabled="true" title="[ADD link in content.js]">' + label + "</span>";
  }

  /* ---------- Render: meta + profile bindings ---------- */
  var p = data.profile || {};
  if (data.meta) {
    document.title = data.meta.title || document.title;
    var md = $('meta[name="description"]');
    if (md && data.meta.description && !isPlaceholder(data.meta.description)) md.setAttribute("content", data.meta.description);
  }
  $all("[data-bind]").forEach(function (el) {
    var key = el.getAttribute("data-bind");
    if (p[key] != null) el.innerHTML = t(p[key]);
  });
  var sections = data.sections || {};
  $all("[data-heading]").forEach(function (el) {
    el.innerHTML = t(sections[el.getAttribute("data-heading")] || "");
  });

  // Hero photo (initials until a photo path is added) and floating tags
  var photoEl = $("#heroPhoto");
  if (p.photo && !isPlaceholder(p.photo)) {
    photoEl.innerHTML = '<img src="' + escapeHTML(p.photo) + '" alt="Photo of ' + escapeHTML(p.name) + '" />';
  } else {
    photoEl.innerHTML = '<span class="profile__initials">' + escapeHTML(p.alias || "") + "</span>";
  }
  $("#profileRole").innerHTML = t((p.roles || [])[0] || "");
  $("#heroRoles").innerHTML = (p.roles || []).map(function (r) { return '<li class="tag">' + t(r) + "</li>"; }).join("");
  /* ---------- Render: about ---------- */
  var about = data.about || {};
  $("#aboutBio").innerHTML = '<h3 class="card__title">Who I am</h3>' +
    (about.paragraphs || []).map(function (para) { return "<p>" + t(para) + "</p>"; }).join("");
  $("#learningList").innerHTML = (about.learning || []).map(function (l) { return "<li>" + t(l) + "</li>"; }).join("");

  /* ---------- Render: skills ---------- */
  function skillIcon(s) {
    if (s.icon && !isPlaceholder(s.icon)) {
      return '<img class="skill-chip__icon" src="' + escapeHTML(s.icon) + '" alt="" loading="lazy" ' +
        'onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'skill-chip__icon\',textContent:\'\u2022\'}))" />';
    }
    var clean = String(s.name || "").replace(/\[ADD[^\]]*\]/g, "").trim();
    var initials = clean ? clean.replace(/[^A-Za-z0-9+#]/g, "").slice(0, 2) : "•";
    return '<span class="skill-chip__icon" aria-hidden="true">' + escapeHTML(initials || "•") + "</span>";
  }

  $("#skillsGrid").innerHTML = (data.skills || []).map(function (group, gi) {
    var items = (group.items || []).map(function (s) {
      return '<li class="skill-chip">' + skillIcon(s) + "<span>" + t(s.name) + "</span></li>";
    }).join("");
    return '<article class="card skill-card' + (gi % 3 === 0 ? " card--blue" : "") + ' reveal">' +
      '<h3 class="card__title skill-card__head">' + t(group.category) + "</h3>" +
      '<ul class="skill-list">' + items + "</ul></article>";
  }).join("");

  /* ---------- Render: experience ---------- */
  $("#timelineList").innerHTML = (data.experience || []).map(function (job) {
    return '<li class="timeline__item"><article class="card reveal">' +
      '<div class="timeline__top"><h3 class="timeline__role">' + t(job.role) + "</h3>" +
      '<span class="timeline__period">' + t(job.period) + "</span></div>" +
      '<p class="timeline__company">' + t(job.company) + "</p>" +
      '<ul class="bullets">' + (job.bullets || []).map(function (b) { return "<li>" + t(b) + "</li>"; }).join("") + "</ul>" +
      "</article></li>";
  }).join("");

  /* ---------- Render: projects ---------- */
  function mediaHTML(proj) {
    return proj.image && !isPlaceholder(proj.image)
      ? '<img src="' + escapeHTML(proj.image) + '" alt="Screenshot of ' + escapeHTML(proj.title) + '" loading="lazy" />'
      : "<span>[ADD project image]</span>";
  }
  function tagsHTML(tags) {
    return '<ul class="tags">' + (tags || []).map(function (tag) { return '<li class="tag">' + t(tag) + "</li>"; }).join("") + "</ul>";
  }

  var projects = data.projects || [];
  $("#projectsGrid").innerHTML = projects.map(function (proj, i) {
    return '<article class="card project-card reveal" tabindex="0" role="button" data-project="' + i + '" aria-label="Open details for ' + escapeHTML(proj.title) + '">' +
      '<div class="project-card__media">' + mediaHTML(proj) + "</div>" +
      '<div class="project-card__body">' +
      '<h3 class="project-card__title">' + t(proj.title) + "</h3>" +
      '<p class="project-card__summary">' + t(proj.summary) + "</p>" +
      tagsHTML(proj.tags) +
      '<span class="project-card__hint">Click for details →</span>' +
      '<div class="project-card__actions">' +
      linkBtn(proj.live, "Live ↗", "btn btn--primary btn--sm") +
      linkBtn(proj.repo, "Repo ↗", "btn btn--ghost btn--sm") +
      "</div></div></article>";
  }).join("");

  /* ---------- Render: education ---------- */
  $("#educationGrid").innerHTML = (data.education || []).map(function (e) {
    return '<article class="card reveal">' +
      '<span class="edu__type">' + t(e.type) + "</span>" +
      '<h3 class="edu__title">' + t(e.title) + "</h3>" +
      '<p class="edu__inst">' + t(e.institution) + "</p>" +
      '<p class="edu__period">' + t(e.period) + "</p>" +
      (e.details ? '<p class="muted">' + t(e.details) + "</p>" : "") +
      "</article>";
  }).join("");

  /* ---------- Render: contact ---------- */
  var contact = data.contact || {};
  $("#contactHeading").innerHTML = t(contact.heading || "Get in touch");
  $("#contactText").innerHTML = t(contact.text || "");

  var emailReady = !isPlaceholder(p.email);
  var links = [
    { icon: "@", label: "Email", value: p.email, href: emailReady ? "mailto:" + p.email : "#" },
    { icon: "in", label: "LinkedIn", value: p.linkedinLabel, href: p.linkedin },
    { icon: "</>", label: "GitHub", value: p.githubLabel, href: p.github },
    { icon: "⇩", label: "Resume", value: p.resumeLabel, href: p.resume, download: true }
  ];
  $("#contactLinks").innerHTML = links.map(function (l) {
    var inner = '<span class="contact-link__icon" aria-hidden="true">' + escapeHTML(l.icon) + "</span>" +
      '<span><span class="contact-link__label">' + l.label + '</span><br><span class="contact-link__value">' + t(l.value) + "</span></span>";
    if (hasLink(l.href)) {
      var external = /^https?:/i.test(l.href);
      return '<a class="card contact-link reveal" href="' + escapeHTML(l.href) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") + (l.download ? " download" : "") + ">" + inner + "</a>";
    }
    return '<div class="card contact-link is-disabled reveal" title="[ADD link in content.js]">' + inner + "</div>";
  }).join("");

  /* ---------- Render: footer ---------- */
  $("#year").textContent = new Date().getFullYear();
  $("#footerNote").innerHTML = t((data.footer || {}).note || "");

  /* =====================================================================
     Interactions
     ===================================================================== */

  /* ---------- Theme toggle (remembers choice) ---------- */
  $("#themeToggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------- Typing effect ---------- */
  (function typing() {
    var el = $("#typed");
    var roles = (p.roles || []).filter(Boolean);
    if (!el || !roles.length) return;
    if (reduceMotion || roles.length === 1) { el.textContent = roles[0]; return; }

    var r = 0, c = 0, deleting = false;
    function tick() {
      var word = roles[r];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      var wait = deleting ? 40 : 85;
      if (!deleting && c === word.length) { deleting = true; wait = 1800; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; wait = 400; }
      setTimeout(tick, wait);
    }
    tick();
  })();

  /* ---------- Scroll reveal with stagger ---------- */
  var reveals = $all(".reveal");
  reveals.forEach(function (el) {
    // stagger among reveal siblings that share a container
    var group = el.parentElement.closest(".container, .timeline__list") || el.parentElement;
    var siblings = $all(".reveal", group);
    var idx = Math.max(0, siblings.indexOf(el));
    el.style.setProperty("--delay", Math.min(idx, 6) * 90 + "ms");
  });

  function finishReveal(el) {
    el.classList.add("is-visible");
    // Once the entrance animation ends, drop .reveal so the card tilt owns transform again.
    var delay = parseInt(el.style.getPropertyValue("--delay"), 10) || 0;
    setTimeout(function () { el.classList.remove("reveal"); el.style.removeProperty("--delay"); }, reduceMotion ? 0 : delay + 850);
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(finishReveal);
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { finishReveal(entry.target); revealObs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Card tilt, glow border, spotlight (desktop, motion allowed) ---------- */
  if (richPointer) {
    root.classList.add("has-pointer");

    var MAX_TILT = 4;
    $all(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        if (card.classList.contains("reveal")) return; // still animating in
        card.classList.add("is-tilting");
        card.style.setProperty("--rx", ((0.5 - y) * MAX_TILT * 2).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((x - 0.5) * MAX_TILT * 2).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });

    var spot = $(".spotlight");
    var sx = 0, sy = 0, spotQueued = false;
    window.addEventListener("pointermove", function (e) {
      sx = e.clientX; sy = e.clientY;
      if (spotQueued) return;
      spotQueued = true;
      requestAnimationFrame(function () {
        spot.style.setProperty("--sx", sx + "px");
        spot.style.setProperty("--sy", sy + "px");
        spotQueued = false;
      });
    }, { passive: true });
  }

  /* ---------- Navigation: active section + sliding underline ---------- */
  var navLinks = $all("#navLinks a");
  var mobileLinks = $all("#mobileMenu a");
  var indicator = $(".nav__indicator");

  function moveIndicator(link) {
    if (!link) { indicator.style.opacity = "0"; return; }
    indicator.style.opacity = "1";
    indicator.style.width = link.offsetWidth - 20 + "px";
    indicator.style.transform = "translateX(" + (link.offsetLeft + 10) + "px)";
  }

  function setActive(id) {
    var activeLink = null;
    navLinks.concat(mobileLinks).forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      if (on && navLinks.indexOf(a) > -1) activeLink = a;
    });
    moveIndicator(activeLink);
  }

  if ("IntersectionObserver" in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $all("main section[id]").forEach(function (s) { sectionObs.observe(s); });
  }
  window.addEventListener("resize", function () { moveIndicator($("#navLinks a.is-active")); });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("#menuToggle");
  var mobileMenu = $("#mobileMenu");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  mobileLinks.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#nav")) setMenu(false);
  });

  /* ---------- Timeline line draws as you scroll ---------- */
  var timeline = $("#timeline");
  var progressEl = $("#timelineProgress");
  if (reduceMotion) {
    progressEl.style.setProperty("--progress", 1);
  } else {
    var tlQueued = false;
    var updateTimeline = function () {
      tlQueued = false;
      var rect = timeline.getBoundingClientRect();
      var start = window.innerHeight * 0.75;
      var pct = (start - rect.top) / rect.height;
      progressEl.style.setProperty("--progress", Math.max(0, Math.min(1, pct)).toFixed(3));
    };
    window.addEventListener("scroll", function () {
      if (!tlQueued) { tlQueued = true; requestAnimationFrame(updateTimeline); }
    }, { passive: true });
    updateTimeline();
  }

  /* ---------- Project modal ---------- */
  var modal = $("#projectModal");
  var modalPanel = $(".modal__panel", modal);
  var modalBody = $("#modalBody");
  var lastFocus = null;
  var closeTimer = null;

  function openModal(i) {
    var proj = projects[i];
    if (!proj) return;
    clearTimeout(closeTimer);
    lastFocus = document.activeElement;
    modalBody.innerHTML =
      '<h3 id="modalTitle">' + t(proj.title) + "</h3>" +
      '<p class="muted" style="margin-top:8px">' + t(proj.summary) + "</p>" +
      '<div class="modal__media project-card__media">' + mediaHTML(proj) + "</div>" +
      tagsHTML(proj.tags) +
      "<h4>Problem</h4><p>" + t(proj.problem) + "</p>" +
      "<h4>Approach</h4><p>" + t(proj.approach) + "</p>" +
      "<h4>Outcome</h4><p>" + t(proj.outcome) + "</p>" +
      '<div class="modal__actions">' +
      linkBtn(proj.live, "View live ↗", "btn btn--primary") +
      linkBtn(proj.repo, "View repo ↗", "btn btn--ghost") + "</div>";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    // next frame so the scale-and-fade transition runs
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { modal.classList.add("is-open"); });
    });
    modalPanel.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    closeTimer = setTimeout(function () { modal.hidden = true; }, reduceMotion ? 0 : 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $("#projectsGrid").addEventListener("click", function (e) {
    if (e.target.closest("a, .is-disabled")) return; // let Live/Repo buttons work on their own
    var card = e.target.closest("[data-project]");
    if (card) openModal(Number(card.getAttribute("data-project")));
  });
  $("#projectsGrid").addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest("[data-project]");
    if (card && e.target === card) { e.preventDefault(); openModal(Number(card.getAttribute("data-project"))); }
  });
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModal(); setMenu(false); return; }
    // keep focus inside the open modal
    if (e.key === "Tab" && !modal.hidden) {
      var focusables = $all('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modalPanel);
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === modalPanel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Contact form → mailto ---------- */
  var form = $("#contactForm");
  var status = $("#formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = {
      name: form.elements.name,
      email: form.elements.email,
      message: form.elements.message
    };
    var ok = true;
    Object.keys(fields).forEach(function (k) {
      var f = fields[k];
      var valid = f.value.trim() !== "" && (k !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.closest(".field").classList.toggle("has-error", !valid);
      f.setAttribute("aria-invalid", String(!valid));
      if (!valid) ok = false;
    });

    status.classList.remove("is-error");
    if (!ok) {
      status.textContent = "Please fill in your name, a valid email, and a message.";
      status.classList.add("is-error");
      return;
    }
    if (!emailReady) {
      status.innerHTML = 'The site owner\'s email isn\'t set yet. <span class="ph">[ADD email in js/content.js]</span>';
      status.classList.add("is-error");
      return;
    }

    var subject = "Portfolio contact from " + fields.name.value.trim();
    var body = fields.message.value.trim() + "\n\n— " + fields.name.value.trim() + " (" + fields.email.value.trim() + ")";
    window.location.href = "mailto:" + p.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Opening your email app…";
  });
})();
