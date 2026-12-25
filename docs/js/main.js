/* APEX SCALE — static site scripts */
(function () {
  "use strict";

  var BRAND = "APEX SCALE";
  var FORMS = {
    enquiry: "https://formspree.io/f/xaejlakd",
    reviews: "https://formspree.io/f/xrpkorwg",
  };

  /* ---------- Data (mirrors src/lib/data.ts) ---------- */
  var projects = [
    {
      id: "restaurant", title: "Local Restaurant Website", category: "Restaurant", status: "Concept",
      summary: "A warm, inviting digital home for a neighbourhood restaurant.",
      description: "An original concept exploring how a restaurant can introduce its food, atmosphere and menu through a clear, welcoming website. This is a design concept, not a client commission.",
      goal: "Help visitors explore the menu and make a reservation enquiry.",
      features: ["Mobile-friendly menu", "Atmosphere gallery", "Reservation enquiry", "Opening-hours section"],
      tech: ["HTML5", "CSS3", "JavaScript"], theme: "restaurant", featured: true, liveUrl: "",
    },
    {
      id: "creative", title: "Creative Portfolio", category: "Portfolio", status: "Concept",
      summary: "An editorial portfolio that puts creative work centre stage.",
      description: "A portfolio concept for an independent creative, with thoughtful typography and a flexible project layout. All identity and preview content is fictional and used only to illustrate the design.",
      goal: "Present a creative practice clearly and invite project enquiries.",
      features: ["Selected-work gallery", "Project case studies", "Personal introduction", "Contact section"],
      tech: ["HTML5", "CSS3", "JavaScript"], theme: "studio", featured: true, liveUrl: "",
    },
    {
      id: "business", title: "Professional Services", category: "Business", status: "Concept",
      summary: "A confident, clear website for a service-led business.",
      description: "A business website concept built around straightforward service information and a clear next step. The illustrated business is fictional; this is not a delivered client project.",
      goal: "Make services easier to understand and encourage qualified enquiries.",
      features: ["Service overview", "Simple enquiry journey", "FAQ section", "Mobile-first layout"],
      tech: ["HTML5", "CSS3", "JavaScript"], theme: "business", featured: true, liveUrl: "",
    },
    {
      id: "launch", title: "Startup Landing Page", category: "Landing Page", status: "Concept",
      summary: "A focused launch page that makes a new idea easy to understand.",
      description: "A product-launch concept with a concise value proposition, feature sections and a direct enquiry action. No product performance or customer claims are implied.",
      goal: "Explain a new offering and guide visitors to get in touch.",
      features: ["Benefit-led introduction", "Feature sections", "FAQ accordion", "Enquiry action"],
      tech: ["HTML5", "CSS3", "JavaScript"], theme: "business", featured: false, liveUrl: "",
    },
    {
      id: "learning", title: "Coaching Website", category: "Education", status: "Concept",
      summary: "A welcoming foundation for an independent educator.",
      description: "A concept for presenting coaching programmes and learning opportunities. It includes no invented educator credentials or student outcomes.",
      goal: "Help visitors compare learning options and enquire.",
      features: ["Programme overview", "Learning approach", "Course information", "Enquiry section"],
      tech: ["HTML5", "CSS3", "JavaScript"], theme: "studio", featured: false, liveUrl: "",
    },
    {
      id: "local", title: "Local Services Website", category: "Local Services", status: "Concept",
      summary: "A practical online presence for a local service business.",
      description: "A local-services concept featuring clear information and contact options. Service areas and business details would be supplied by the actual owner.",
      goal: "Help potential customers understand and request a service.",
      features: ["Services grid", "Process overview", "Service-area section", "Contact options"],
      tech: ["HTML5", "CSS3", "JavaScript"], theme: "business", featured: false, liveUrl: "",
    },
  ];

  var templateCategories = [
    "Restaurant & Café", "Salon & Beauty", "Education & Coaching", "Portfolio & Creative",
    "Local Services", "Retail & Small Shop", "Professional Services", "Startup / Landing",
  ];
  var templateNames = ["The Table", "The Beauty Edit", "Learn & Grow", "The Creative", "Neighbourhood", "The Small Shop", "Clear Practice", "Launchpad"];
  var templates = templateCategories.map(function (category, index) {
    return {
      id: "foundation-" + index, name: templateNames[index], category: category,
      bestFor: category.toLowerCase(), pages: ["Home", "Services / Offerings", "About", "Contact"],
      features: index === 0
        ? ["Menu section", "Gallery", "Reservation enquiry", "Contact section"]
        : ["Clear offerings", "Flexible gallery", "Mobile-first layout", "Enquiry section"],
      theme: index === 0 ? "restaurant" : index % 2 === 0 ? "business" : "studio",
      customisable: ["Colours & typography", "Your logo & imagery", "Copy & page sections", "Domain & hosting setup"],
    };
  });

  /* Genuine, authorised reviews only — never fabricate testimonials. */
  var reviews = [];

  function filterItems(items, category, query, getText) {
    var q = query.trim().toLowerCase();
    return items.filter(function (item) {
      return (category === "All" || item.category === category) && getText(item).toLowerCase().indexOf(q) !== -1;
    });
  }

  /* ---------- Tiny SVG icon helpers (lucide paths) ---------- */
  function icon(name, size) {
    var s = size || 16;
    var paths = {
      arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      layoutGrid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
      sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
      quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    };
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + "</svg>";
  }

  /* ---------- Concept preview markup (mirrors Preview component) ---------- */
  function preview(theme, large) {
    var copy = {
      restaurant: { brand: "THE TABLE", eyebrow: "GOOD FOOD. GOOD COMPANY.", h: "A little local.<br>A lot to love.", p: "Seasonal plates. Familiar faces. A place at our table.", btn: "Explore the menu", foot: "FRESH, SEASONAL & MADE WITH CARE" },
      studio: { brand: "FORM & FIELD", eyebrow: "INDEPENDENT CREATIVE STUDIO", h: "Ideas into<br><em>something real.</em>", p: "Thoughtful design for a world worth creating.", btn: "Discover our work", foot: "GOOD DESIGN STARTS WITH A CONVERSATION" },
      business: { brand: "NORTHLINE", eyebrow: "A CLEARER WAY FORWARD", h: "Built on trust.<br>Focused on you.", p: "Thoughtful solutions for your next chapter.", btn: "Explore our services", foot: "GOOD DESIGN STARTS WITH A CONVERSATION" },
    }[theme];
    return (
      '<div class="site-preview preview-' + theme + (large ? " preview-large" : "") + '" role="img" aria-label="' + theme + ' website concept preview">' +
      '<div class="preview-nav"><b>' + copy.brand + '</b><span>Our story &nbsp; Work &nbsp; Contact</span><i>Let\u2019s talk \u2197</i></div>' +
      '<div class="preview-content"><div><small>' + copy.eyebrow + "</small><h3>" + copy.h + "</h3><p>" + copy.p + '</p><span class="preview-button">' + copy.btn + " \u2197</span></div>" +
      '<div class="preview-art"><div class="art-shape"></div><div class="art-shape second"></div><div class="art-shape third"></div></div></div>' +
      '<div class="preview-bottom"><span>' + copy.foot + "</span><span>01 \u2014 03</span></div></div>"
    );
  }

  /* ---------- Dialog plumbing ---------- */
  var openDialogs = [];
  function openDialog(html, className) {
    var overlay = document.createElement("div");
    overlay.className = "dialog-overlay";
    overlay.innerHTML = '<div class="dialog-content ' + (className || "") + '" role="dialog" aria-modal="true">' +
      '<button class="dialog-close" aria-label="Close dialog">' + icon("close", 18) + "</button>" + html + "</div>";
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    var lastFocus = document.activeElement;
    function close() {
      var i = openDialogs.indexOf(close);
      if (i !== -1) openDialogs.splice(i, 1);
      overlay.remove();
      if (!openDialogs.length) document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    openDialogs.push(close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    overlay.querySelector(".dialog-close").addEventListener("click", close);
    var focusable = overlay.querySelector("button, a, input, select, textarea");
    if (focusable) focusable.focus();
    return { overlay: overlay, close: close };
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openDialogs.length) openDialogs[openDialogs.length - 1]();
  });

  /* ---------- Header: scrolled state, mobile menu, about dialog ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var mobileMenu = document.querySelector(".mobile-menu-root");
  if (mobileMenu) {
    var openBtn = document.querySelector(".menu-button");
    var closeBtn = mobileMenu.querySelector(".dialog-close");
    var setMenu = function (open) {
      mobileMenu.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      if (open) { mobileMenu.classList.add("open"); var f = mobileMenu.querySelector("a, button"); if (f) f.focus(); }
      else mobileMenu.classList.remove("open");
    };
    if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
    mobileMenu.addEventListener("click", function (e) { if (e.target === mobileMenu) setMenu(false); });
    mobileMenu.querySelectorAll("a, button:not(.dialog-close)").forEach(function (el) {
      el.addEventListener("click", function () { setMenu(false); });
    });
    window.apexCloseMenu = function () { setMenu(false); };
  }

  /* About Us dialog (every page) */
  document.querySelectorAll("[data-about-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (window.apexCloseMenu) window.apexCloseMenu();
      var steps = [
        ["Discovery", "Understand your business, audience and goals."],
        ["Planning & design", "Agree on the content, structure and visual direction."],
        ["Development", "Build a responsive website with care."],
        ["Review & refinement", "Test together and refine the details."],
        ["Launch", "Prepare your domain, hosting and final checks."],
        ["Ongoing support", "Discuss updates and maintenance that fit your needs."],
      ];
      var values = ["Quality", "Reliability", "Clear communication", "Innovation", "Client success"];
      var html =
        '<span class="eyebrow"><span></span>THE STUDIO BEHIND THE SCREEN</span>' +
        "<h2>Small studio. Thoughtful ambition.</h2>" +
        "<p>" + BRAND + " is a new web design and development studio helping small and growing businesses, professionals and startups build a clear, considered online presence.</p>" +
        '<div class="feature-list" style="margin-top:16px">' +
        '<div><h3>Our vision</h3><p style="font-size:.88rem;color:rgb(255 255 255/.8)">A web where every business can show up with clarity and confidence.</p></div>' +
        '<div><h3>Our mission</h3><p style="font-size:.88rem;color:rgb(255 255 255/.8)">Turn business needs into purposeful, accessible websites that are easy to use and maintain.</p></div>' +
        "</div>" +
        "<h3>What we stand for</h3>" +
        '<ul class="feature-list">' + values.map(function (v) { return "<li>" + icon("check") + v + "</li>"; }).join("") + "</ul>" +
        "<h3>A clear path from idea to online</h3>" +
        '<ul class="feature-list">' + steps.map(function (st, i) { return "<li>" + icon("check") + "0" + (i + 1) + " " + st[0] + " \u2014 " + st[1] + "</li>"; }).join("") + "</ul>" +
        '<a href="/#contact" class="button button-primary" data-close-self>' + "Start a Project" + icon("arrowRight", 17) + "</a>";
      openDialog(html, "about-dialog");
      var selfLink = document.querySelector(".about-dialog [data-close-self]");
      if (selfLink) selfLink.addEventListener("click", function () { openDialogs[openDialogs.length - 1](); });
    });
  });

  /* ---------- Reveal-on-scroll ---------- */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".service-card,.capability,.process-grid article").forEach(function (el) {
      el.setAttribute("data-reveal", "");
      observer.observe(el);
    });
  }

  /* ---------- Concept dialog (home) ---------- */
  var explore = document.querySelector(".studio-explore");
  if (explore) {
    explore.addEventListener("click", function () {
      var html =
        '<span class="eyebrow"><span></span>THE ART OF A FIRST IMPRESSION</span>' +
        "<h2>Thoughtful design, brought to life.</h2>" +
        "<p>An original creative portfolio concept. This is a design exploration, not a paid client project.</p>" +
        preview("studio", true) +
        '<p>Considered typography, intentional space and a clear path to the next conversation. Explore our catalogue to see more.</p>' +
        '<a href="/catalogue" class="button button-primary">Explore the catalogue' + icon("arrowUpRight", 17) + "</a>";
      openDialog(html);
    });
  }

  /* ---------- Project & template cards ---------- */
  function projectDialogHtml(p, largeOnly) {
    return (
      '<span class="eyebrow"><span></span>' + p.status + " project \u00B7 " + p.category + "</span>" +
      "<h2>" + p.title + "</h2><p>" + p.description + "</p>" +
      preview(p.theme, true) +
      "<h3>The goal</h3><p>" + p.goal + "</p>" +
      "<h3>Features & capabilities</h3>" +
      '<ul class="feature-list">' + p.features.map(function (f) { return "<li>" + icon("check") + f + "</li>"; }).join("") + "</ul>" +
      '<div class="tech-tags">' + p.tech.join(" \u00B7 ") + "</div>" +
      "<h3>Request something like this</h3>" +
      '<a href="/#contact" class="button button-primary">Request something like this' + icon("arrowUpRight", 17) + "</a>"
    );
  }

  function templateDialogHtml(t, mode) {
    var html =
      '<span class="eyebrow"><span></span>' + t.category + " \u00B7 Concept foundation</span>" +
      "<h2>" + (mode === "customise" ? "Make " + t.name + " yours" : t.name) + "</h2>" +
      "<p>A customisable design foundation, not a delivered client website. Request a quote for your requirements.</p>" +
      preview(t.theme, true) +
      "<h3>What can be personalised</h3>" +
      '<ul class="feature-list">' + t.customisable.map(function (c) { return "<li>" + icon("check") + c + "</li>"; }).join("") + "</ul>" +
      '<a href="/#contact" class="button button-primary">Customise this template' + icon("arrowUpRight", 17) + "</a>";
    return html;
  }

  function buildProjectCard(p) {
    var card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML =
      '<button class="preview-trigger" aria-label="View details of ' + p.title + '">' + preview(p.theme) +
      '<span class="preview-open">' + icon("arrowUpRight", 18) + "</span></button>" +
      '<div class="project-card-body"><div class="card-meta"><span>' + p.category + '</span><span class="badge">' + p.status + ' project</span></div>' +
      "<h3>" + p.title + "</h3><p>" + p.summary + "</p>" +
      '<div class="card-end"><span class="tech-tags">' + p.tech.join(" / ") + '</span>' +
      '<button class="text-link">View Details ' + icon("arrowUpRight") + "</button></div></div>";
    var open = function () { openDialog(projectDialogHtml(p)); };
    card.querySelector(".preview-trigger").addEventListener("click", open);
    card.querySelector(".text-link").addEventListener("click", open);
    return card;
  }

  function buildTemplateCard(t) {
    var card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML =
      '<button class="preview-trigger" aria-label="Preview ' + t.name + '">' + preview(t.theme) + "</button>" +
      '<div class="project-card-body"><div class="card-meta"><span>' + t.category + '</span><span class="badge">Concept foundation</span></div>' +
      "<h3>" + t.name + "</h3><p>Best for " + t.bestFor + '.</p>' +
      '<ul class="feature-list">' + t.features.map(function (f) { return "<li>" + icon("check", 14) + f + "</li>"; }).join("") + "</ul>" +
      "<small>Includes: " + t.pages.join(", ") + "</small>" +
      '<div class="template-actions"><button class="text-link">Preview ' + icon("arrowUpRight") + '</button>' +
      '<button class="text-link">Customise this template ' + icon("arrowRight") + "</button></div></div>";
    var buttons = card.querySelectorAll(".text-link");
    buttons[0].addEventListener("click", function () { openDialog(templateDialogHtml(t, "preview")); });
    buttons[1].addEventListener("click", function () { openDialog(templateDialogHtml(t, "customise")); });
    return card;
  }

  /* ---------- Featured projects (home) ---------- */
  var featuredGrid = document.getElementById("featured-projects");
  if (featuredGrid) {
    projects.filter(function (p) { return p.featured; }).forEach(function (p) {
      featuredGrid.appendChild(buildProjectCard(p));
    });
  }

  /* ---------- Catalogue page ---------- */
  var catalogueGrid = document.getElementById("catalogue-grid");
  if (catalogueGrid) {
    var cPills = document.getElementById("catalogue-pills");
    var cSearch = document.getElementById("catalogue-search");
    var cResults = document.getElementById("catalogue-results");
    var cEmpty = document.getElementById("catalogue-empty");
    var categories = ["All"].concat(projects.map(function (p) { return p.category; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));

    categories.forEach(function (cat) {
      var b = document.createElement("button");
      b.textContent = cat;
      b.setAttribute("aria-pressed", String(cat === "All"));
      b.addEventListener("click", function () {
        selectedCategory = cat;
        cPills.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.textContent === cat)); });
        renderCatalogue();
      });
      cPills.appendChild(b);
    });

    var selectedCategory = "All";
    function renderCatalogue() {
      var q = cSearch.value || "";
      var filtered = filterItems(projects, selectedCategory, q, function (p) { return p.title + " " + p.summary + " " + p.category; });
      cResults.textContent = "Showing " + filtered.length + " of " + projects.length + " projects";
      catalogueGrid.innerHTML = "";
      filtered.forEach(function (p) { catalogueGrid.appendChild(buildProjectCard(p)); });
      var empty = filtered.length === 0;
      cEmpty.hidden = !empty;
      catalogueGrid.hidden = empty;
      if (empty) {
        cEmpty.querySelector("h2").textContent = projects.length ? "No projects match your filter" : "Portfolio in progress";
        cEmpty.querySelector("p").textContent = projects.length ? "Try another category or a different search." : "New projects are on the way.";
      }
      if ("replaceState" in history) {
        var params = new URLSearchParams();
        if (selectedCategory !== "All") params.set("category", selectedCategory);
        if (q) params.set("q", q);
        var qs = params.toString();
        history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
      }
    }
    cSearch.addEventListener("input", renderCatalogue);
    document.getElementById("catalogue-reset").addEventListener("click", function () {
      selectedCategory = "All";
      cSearch.value = "";
      cPills.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.textContent === "All")); });
      renderCatalogue();
    });
    var params = new URLSearchParams(location.search);
    var initial = params.get("category");
    if (initial && categories.indexOf(initial) !== -1) {
      selectedCategory = initial;
      cPills.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.textContent === initial)); });
    }
    if (params.get("q")) cSearch.value = params.get("q");
    renderCatalogue();
  }

  /* ---------- Templates page ---------- */
  var templatesGrid = document.getElementById("templates-grid");
  if (templatesGrid) {
    var tPills = document.getElementById("templates-pills");
    var tSearch = document.getElementById("templates-search");
    var tResults = document.getElementById("templates-results");
    var tEmpty = document.getElementById("templates-empty");
    var tCategories = ["All"].concat(templateCategories);

    tCategories.forEach(function (cat) {
      var b = document.createElement("button");
      b.textContent = cat;
      b.setAttribute("aria-pressed", String(cat === "All"));
      b.addEventListener("click", function () {
        selectedT = cat;
        tPills.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.textContent === cat)); });
        renderTemplates();
      });
      tPills.appendChild(b);
    });

    var selectedT = "All";
    function renderTemplates() {
      var q = tSearch.value || "";
      var filtered = filterItems(templates, selectedT, q, function (t) { return t.name + " " + t.category + " " + t.bestFor; });
      tResults.textContent = "Showing " + filtered.length + " of " + templates.length + " templates";
      templatesGrid.innerHTML = "";
      filtered.forEach(function (t) { templatesGrid.appendChild(buildTemplateCard(t)); });
      var empty = filtered.length === 0;
      tEmpty.hidden = !empty;
      templatesGrid.hidden = empty;
      if ("replaceState" in history) {
        var ps = new URLSearchParams();
        if (selectedT !== "All") ps.set("category", selectedT);
        if (q) ps.set("q", q);
        var s = ps.toString();
        history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
      }
    }
    tSearch.addEventListener("input", renderTemplates);
    document.getElementById("templates-reset").addEventListener("click", function () {
      selectedT = "All";
      tSearch.value = "";
      tPills.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.textContent === "All")); });
      renderTemplates();
    });
    var tp = new URLSearchParams(location.search);
    var tInit = tp.get("category");
    if (tInit && tCategories.indexOf(tInit) !== -1) {
      selectedT = tInit;
      tPills.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.textContent === tInit)); });
    }
    if (tp.get("q")) tSearch.value = tp.get("q");
    renderTemplates();
  }

  /* ---------- Reviews page ---------- */
  var reviewsWrap = document.getElementById("reviews-list");
  if (reviewsWrap) {
    var emptyReviews = document.getElementById("reviews-empty");
    if (reviews.length) {
      emptyReviews.hidden = true;
      reviews.forEach(function (r) {
        var el = document.createElement("article");
        el.className = "review-card";
        el.innerHTML = icon("quote", 24) + "<blockquote>" + r.quote + "</blockquote><h2>" + r.name + "</h2><p>" + r.business + "</p>" +
          (r.rating !== undefined ? "<p>Rating: " + r.rating + " / 5</p>" : "") + '<time datetime="' + r.date + '">' + r.date + "</time>";
        reviewsWrap.appendChild(el);
      });
    }
  }

  /* ---------- Formspree forms ---------- */
  function wireForm(formId, endpoint, opts) {
    var form = document.getElementById(formId);
    if (!form) return;
    var status = form.querySelector(".form-status-slot");
    var submitBtn = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      if (data.get("_gotcha")) return;

      /* Client-side validation */
      var errors = [];
      form.querySelectorAll("[data-required]").forEach(function (input) {
        var msg = input.getAttribute("data-required");
        var value = String(data.get(input.name) || "").trim();
        var bad = !value;
        if (!bad && input.type === "email") bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        input.setAttribute("aria-invalid", String(bad));
        if (bad) errors.push(msg);
      });
      var summary = form.querySelector(".error-summary");
      if (errors.length) {
        if (!summary) {
          summary = document.createElement("div");
          summary.className = "error-summary";
          summary.setAttribute("role", "alert");
          form.prepend(summary);
        }
        summary.hidden = false;
        summary.innerHTML = "<strong>Please check the following:</strong>" + errors.map(function (m) { return "<p>" + m + "</p>"; }).join("");
        summary.focus();
        return;
      }
      if (summary) summary.hidden = true;

      submitBtn.disabled = true;
      var label = submitBtn.innerHTML;
      submitBtn.textContent = opts.sendingMessage;
      data.set("_subject", opts.subject(data));

      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) { if (!res.ok) throw new Error("Request failed"); return res; })
        .then(function () {
          form.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = label;
          status.innerHTML = '<p class="form-status success" role="status">' + opts.successMessage + "</p>";
          if (opts.onSuccess) opts.onSuccess(data);
        })
        .catch(function () {
          submitBtn.disabled = false;
          submitBtn.innerHTML = label;
          status.innerHTML = '<p class="form-status error" role="alert">' + opts.errorMessage + "</p>";
        });
    });
  }

  wireForm("enquiry-form", FORMS.enquiry, {
    sendingMessage: "Sending enquiry…",
    successMessage: "Thank you — your project enquiry has been submitted.",
    errorMessage: "We couldn’t send your enquiry. Please try again.",
    subject: function (data) { return "New project enquiry from " + String(data.get("name") || "").trim(); },
  });

  wireForm("review-form", FORMS.reviews, {
    sendingMessage: "Sending review…",
    successMessage: "Thank you — your feedback has been submitted.",
    errorMessage: "We couldn’t send your feedback. Please try again.",
    subject: function (data) { return "Client review from " + String(data.get("name") || "").trim(); },
    onSuccess: function () {
      var html =
        '<span class="eyebrow"><span></span>THANK YOU</span>' +
        "<h2>Your review has been received.</h2>" +
        "<p>Thank you for taking the time to share your feedback and rating with APEX SCALE. We read every submission, and we\u2019ll ask your permission before publishing anything.</p>" +
        '<button class="button button-primary" data-close-self>Close</button>';
      openDialog(html, "confirmation-dialog");
      var btn = document.querySelector(".confirmation-dialog [data-close-self]");
      if (btn) btn.addEventListener("click", function () { openDialogs[openDialogs.length - 1](); });
    },
  });
})();
