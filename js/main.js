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

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '" /></svg>'; }

  // Link that renders disabled until a real URL is provided.
  // An empty URL means there is no link to show.
  function textLink(url, label) {
    if (!url) return "";
    var inner = label + icon("external");
    if (hasLink(url)) {
      var external = /^https?:/i.test(url);
      return '<a class="text-link" href="' + escapeHTML(url) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + inner + "</a>";
    }
    return '<span class="text-link is-disabled" aria-disabled="true" title="[ADD link in content.js]">' + inner + "</span>";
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
    // An optional fact left empty takes its label with it
    var fact = el.closest(".facts > div");
    if (fact) fact.hidden = !p[key];
  });
  var sections = data.sections || {};
  $all("[data-heading]").forEach(function (el) {
    el.innerHTML = t(sections[el.getAttribute("data-heading")] || "");
  });

  $("#heroRole").innerHTML = t((p.roles || [])[0] || "");

  /* ---------- Render: source panel ----------
     Prints the profile from content.js and folds the rest, so the panel always
     matches the real data. Lines about something further down link to it. */
  (function renderSource() {
    function count(list, one, many) {
      var n = (list || []).length;
      return n + " " + (n === 1 ? one : many);
    }
    function str(v) { return '<span class="src__string">"' + t(v) + '"</span>'; }
    function key(k) { return '<span class="src__key">' + k + "</span>: "; }
    function line(depth, html, dataKey, href) {
      var attrs = ' class="src" style="--depth:' + depth + '"' + (dataKey ? ' data-key="' + dataKey + '"' : "");
      return href ? "<a" + attrs + ' href="' + href + '">' + html + "</a>" : "<div" + attrs + ">" + html + "</div>";
    }
    function fold(k, open, close, summary) {
      return line(1, icon("chevron") + key(k) + open + " " + summary + " " + close + ",", k, "#" + k);
    }

    var roles = p.roles || [];
    var lead = ((data.projects || [])[0] || {}).title;
    $("#sourceCode").innerHTML = [
      line(0, "window.PORTFOLIO = {"),
      line(1, key("profile") + "{"),
      line(2, key("name") + str(p.name) + ",", "name"),
      line(2, key("alias") + str(p.alias) + ",", "alias"),
      line(2, key("roles") + "[")
    ].concat(roles.map(function (r, i) {
      return line(3, str(r) + (i < roles.length - 1 ? "," : ""), i === 0 ? "role" : "");
    }), [
      line(2, "],"),
      line(2, key("tagline") + str(p.tagline) + ",", "tagline"),
      line(2, key("location") + str(p.location) + ",", "location", "#about"),
      p.availability ? line(2, key("availability") + str(p.availability) + ",", "availability", "#about") : "",
      line(2, key("email") + str(p.email), "email", "#contact"),
      line(1, "},"),
      fold("about", "{", "}", count((data.about || {}).paragraphs, "paragraph", "paragraphs")),
      fold("skills", "[", "]", count(data.skills, "group", "groups")),
      fold("experience", "[", "]", count(data.experience, "role", "roles")),
      fold("projects", "[", "]", lead && !isPlaceholder(lead)
        ? str(lead) + (data.projects.length > 1 ? ", " + (data.projects.length - 1) + " more" : "")
        : count(data.projects, "project", "projects")),
      fold("education", "[", "]", count(data.education, "degree", "degrees")),
      fold("certifications", "[", "]", count(data.certifications, "certification", "certifications")),
      fold("contact", "{", "}", str((data.contact || {}).heading)),
      line(0, "};")
    ]).join("");
  })();

  /* ---------- Render: about ---------- */
  var about = data.about || {};
  $("#aboutBio").innerHTML = (about.paragraphs || []).map(function (para) { return "<p>" + t(para) + "</p>"; }).join("");
  $("#learningList").innerHTML = (about.learning || []).map(function (l) { return "<li>" + t(l) + "</li>"; }).join("");
  $("#learningList").parentNode.hidden = !(about.learning || []).length;
  if (p.photo && !isPlaceholder(p.photo)) {
    var photoEl = $("#aboutPhoto");
    photoEl.innerHTML = '<img src="' + escapeHTML(p.photo) + '" alt="Photo of ' + escapeHTML(p.name) + '" />';
    photoEl.hidden = false;
  }

  /* ---------- Render: skills ---------- */
  $("#skillsGrid").innerHTML = (data.skills || []).map(function (group) {
    var items = (group.items || []).map(function (s) {
      var img = s.icon && !isPlaceholder(s.icon)
        ? '<img src="' + escapeHTML(s.icon) + '" alt="" loading="lazy" onerror="this.remove()" />' : "";
      return '<li class="skill">' + img + "<span>" + t(s.name) + "</span></li>";
    }).join("");
    return '<div class="skills__row"><dt>' + t(group.category) + '</dt><dd><ul class="skills__items">' + items + "</ul></dd></div>";
  }).join("");

  /* ---------- Render: experience ---------- */
  function bulletsHTML(bullets) {
    return '<ul class="bullets">' + (bullets || []).map(function (b) { return "<li>" + t(b) + "</li>"; }).join("") + "</ul>";
  }
  $("#experienceList").innerHTML = (data.experience || []).map(function (job) {
    return '<li class="entry"><div class="entry__top"><h3 class="entry__title">' + t(job.role) + "</h3>" +
      '<span class="entry__meta">' + t(job.period) + "</span></div>" +
      '<p class="entry__org">' + t(job.company) + "</p>" +
      (job.projects || []).map(function (proj) {
        return '<h4 class="entry__project">' + t(proj.name) + "</h4>" + bulletsHTML(proj.bullets);
      }).join("") +
      (job.bullets ? bulletsHTML(job.bullets) : "") + "</li>";
  }).join("");

  /* ---------- Render: projects ---------- */
  function mediaHTML(proj, cls) {
    if (!proj.image) return "";
    return '<div class="' + cls + '">' + (isPlaceholder(proj.image)
      ? t(proj.image)
      : '<img src="' + escapeHTML(proj.image) + '" alt="Screenshot of ' + escapeHTML(proj.title) + '" loading="lazy" />') + "</div>";
  }
  function tagsHTML(tags) {
    return '<ul class="tags">' + (tags || []).map(function (tag) { return "<li>" + t(tag) + "</li>"; }).join("") + "</ul>";
  }

  var projects = data.projects || [];
  // The title button covers the whole card; Live and Repo sit above it.
  $("#projectsGrid").innerHTML = projects.map(function (proj, i) {
    var links = textLink(proj.live, "Live site") + textLink(proj.repo, "Code");
    return '<article class="project-card' + (proj.image ? "" : " project-card--text") + '">' +
      mediaHTML(proj, "project-card__media") +
      '<div class="project-card__body">' +
      '<h3 class="project-card__title"><button class="project-card__open" type="button" aria-haspopup="dialog" data-project="' + i + '">' + t(proj.title) + "</button></h3>" +
      '<p class="project-card__summary">' + t(proj.summary) + "</p>" +
      tagsHTML(proj.tags) +
      '<p class="project-card__hint">Open for the problem, approach and outcome</p>' +
      (links ? '<div class="project-card__links">' + links + "</div>" : "") +
      "</div></article>";
  }).join("");

  /* ---------- Render: education and certifications ---------- */
  function credentialHTML(e) {
    return '<li class="entry"><div class="entry__top"><h3 class="entry__title">' + t(e.title) + "</h3>" +
      (e.period ? '<span class="entry__meta">' + t(e.period) + "</span>" : "") + "</div>" +
      '<p class="entry__org">' + t(e.institution) + "</p>" +
      (e.details ? '<p class="entry__detail">' + t(e.details) + "</p>" : "") + "</li>";
  }
  $("#educationGrid").innerHTML = (data.education || []).map(credentialHTML).join("");
  $("#certificationsGrid").innerHTML = (data.certifications || []).map(credentialHTML).join("");

  /* ---------- Render: contact ---------- */
  var contact = data.contact || {};
  $("#contactHeading").innerHTML = t(contact.heading || "Get in touch");
  $("#contactText").innerHTML = t(contact.text || "");

  var emailReady = !isPlaceholder(p.email);
  var links = [
    { key: "email", label: "Email", value: p.email, href: emailReady ? "mailto:" + p.email : "#" },
    { label: "LinkedIn", value: p.linkedinLabel, href: p.linkedin },
    { label: "GitHub", value: p.githubLabel, href: p.github },
    { label: "Resume", value: p.resumeLabel, href: p.resume, download: true }
  ].filter(function (l) { return l.value; });
  $("#contactLinks").innerHTML = links.map(function (l) {
    var inner = "<span" + (l.key ? ' data-key="' + l.key + '"' : "") + '><span class="contact-link__label">' + l.label + "</span>" + t(l.value) + "</span>";
    if (!hasLink(l.href)) return '<li><div class="contact-link" title="[ADD link in content.js]">' + inner + "</div></li>";
    var external = /^https?:/i.test(l.href);
    return '<li><a class="contact-link" href="' + escapeHTML(l.href) + '"' +
      (external ? ' target="_blank" rel="noopener noreferrer"' : "") + (l.download ? " download" : "") + ">" +
      inner + icon(l.download ? "download" : "external") + "</a></li>";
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

  /* ---------- Source panel: a line and what it controls light up together ---------- */
  function setLinked(key) {
    $all("[data-key]").forEach(function (el) { el.classList.toggle("is-linked", !!key && el.getAttribute("data-key") === key); });
  }
  function keyOf(e) {
    var el = e.target.closest && e.target.closest("[data-key]");
    return el ? el.getAttribute("data-key") : "";
  }
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointerover", function (e) { setLinked(keyOf(e)); });
  }

  /* ---------- Navigation: active section ---------- */
  var navLinks = $all("#navLinks a");
  var mobileLinks = $all("#mobileMenu a");
  function setActive(id) {
    navLinks.concat(mobileLinks).forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $all("main section[id]").forEach(function (s) { sectionObs.observe(s); });
  }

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
      '<h3 class="modal__title" id="modalTitle">' + t(proj.title) + "</h3>" +
      '<p class="secondary">' + t(proj.summary) + "</p>" +
      mediaHTML(proj, "modal__media project-card__media") +
      tagsHTML(proj.tags) +
      "<h4>Problem</h4><p>" + t(proj.problem) + "</p>" +
      "<h4>Approach</h4><p>" + t(proj.approach) + "</p>" +
      "<h4>Outcome</h4><p>" + t(proj.outcome) + "</p>" +
      '<div class="modal__actions">' +
      textLink(proj.live, "Live site") +
      textLink(proj.repo, "Code") + "</div>";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    // next frame so the fade-and-rise transition runs
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { modal.classList.add("is-open"); });
    });
    modalPanel.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    closeTimer = setTimeout(function () { modal.hidden = true; }, reduceMotion ? 0 : 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $("#projectsGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-project]");
    if (btn) openModal(Number(btn.getAttribute("data-project")));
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
      status.textContent = "Add your name, a valid email and a message";
      status.classList.add("is-error");
      return;
    }
    if (!emailReady) {
      status.innerHTML = 'The site owner\'s email isn\'t set yet <span class="ph">[ADD email in js/content.js]</span>';
      status.classList.add("is-error");
      return;
    }

    var subject = "Portfolio contact from " + fields.name.value.trim();
    var body = fields.message.value.trim() + "\n\n— " + fields.name.value.trim() + " (" + fields.email.value.trim() + ")";
    window.location.href = "mailto:" + p.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Opening your email app…";
  });
})();
